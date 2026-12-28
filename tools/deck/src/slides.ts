import { parseFragment } from "parse5";
import type { DefaultTreeAdapterMap } from "parse5";
import {
  allowedVariables,
  colorAttributes,
  colorKeywords,
  colorProperty,
  forbiddenAttributes,
  htmlElements,
  minSvgFontSize,
  namedColors,
  svgElements,
} from "./rules.ts";

type Node = DefaultTreeAdapterMap["node"];
type Element = DefaultTreeAdapterMap["element"];

const svgNamespace = "http://www.w3.org/2000/svg";

const isElement = (node: Node): node is Element => "tagName" in node;

const lineOf = (node: Node): number => node.sourceCodeLocation?.startLine ?? 0;

const childrenOf = (node: Node): Array<Node> =>
  "childNodes" in node ? node.childNodes : [];

const classesOf = (element: Element): Array<string> =>
  (element.attrs.find((attr) => attr.name === "class")?.value ?? "")
    .split(/\s+/)
    .filter((name) => name !== "");

const isSlide = (node: Node): node is Element =>
  isElement(node) &&
  node.tagName === "section" &&
  classesOf(node).includes("slide");

const colorFunctions =
  /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|light-dark|device-cmyk)\s*\(/i;

export const colorProblem = (value: string): string | undefined => {
  const withoutUrls = value.replaceAll(/url\(\s*#[^)]*\)/gi, "");
  if (/#[0-9a-f]{3,8}\b/i.test(withoutUrls)) {
    return "a hex color";
  }
  const fn = colorFunctions.exec(withoutUrls);
  if (fn) {
    return `the color function ${fn[1]}()`;
  }
  for (const match of withoutUrls.matchAll(/var\(\s*(--[\w-]+)/g)) {
    const name = match[1] ?? "";
    if (!allowedVariables.has(name)) {
      return `the variable ${name}`;
    }
  }
  const words = withoutUrls
    .replaceAll(/var\([^)]*\)/g, " ")
    .toLowerCase()
    .match(/[a-z][a-z-]*/g);
  for (const word of words ?? []) {
    if (namedColors.has(word) && !colorKeywords.has(word)) {
      return `the color name ${word}`;
    }
  }
  return undefined;
};

const declarationsOf = (style: string): Array<[string, string]> =>
  style
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part !== "")
    .map((part) => {
      const colon = part.indexOf(":");
      return colon < 0
        ? [part.toLowerCase(), ""]
        : [
            part.slice(0, colon).trim().toLowerCase(),
            part.slice(colon + 1).trim(),
          ];
    });

export const fontSizeProblem = (value: string): string | undefined => {
  const match = /^(\d+(?:\.\d+)?)(px)?$/.exec(value.trim());
  if (!match) {
    return `font-size "${value}" must be a number or px`;
  }
  if (Number(match[1]) < minSvgFontSize) {
    return `font-size ${value} is smaller than ${minSvgFontSize}`;
  }
  return undefined;
};

const checkAttributes = (element: Element, svg: boolean): Array<string> => {
  const errors: Array<string> = [];
  for (const { name, value } of element.attrs) {
    const lower = name.toLowerCase();
    if (lower.startsWith("on")) {
      errors.push(`the event attribute ${name} is not allowed`);
      continue;
    }
    if (forbiddenAttributes.has(lower)) {
      errors.push(`the attribute ${name} is not allowed`);
      continue;
    }
    if (/javascript:|data:|https?:|\/\//i.test(value)) {
      errors.push(`the attribute ${name} must not point outside the deck`);
      continue;
    }
    if (/url\(\s*(?!#)/i.test(value)) {
      errors.push(`the attribute ${name} may only use url(#id)`);
      continue;
    }
    if (colorAttributes.has(lower)) {
      const problem = colorProblem(value);
      if (problem) {
        errors.push(`${name} uses ${problem}`);
      }
    }
    if (svg && lower === "font-size") {
      const problem = fontSizeProblem(value);
      if (problem) {
        errors.push(problem);
      }
    }
    if (lower === "style") {
      for (const [property, propertyValue] of declarationsOf(value)) {
        if (property.startsWith("--")) {
          errors.push(`style must not set the variable ${property}`);
        } else if (colorProperty(property)) {
          const problem = colorProblem(propertyValue);
          if (problem) {
            errors.push(`style ${property} uses ${problem}`);
          }
        } else if (svg && property === "font-size") {
          const problem = fontSizeProblem(propertyValue);
          if (problem) {
            errors.push(problem);
          }
        }
      }
    }
  }
  return errors;
};

export type SlidesResult = { slides: number; errors: Array<string> };

export const checkSlides = (html: string): SlidesResult => {
  const fragment = parseFragment(html, { sourceCodeLocationInfo: true });
  const errors: Array<string> = [];
  const page = /<\s*(!doctype|html|head|body)\b/i.exec(html);
  if (page) {
    errors.push(`slides.html must not have <${(page[1] ?? "").toLowerCase()}>`);
  }
  let slides = 0;

  const walk = (node: Node): void => {
    for (const child of childrenOf(node)) {
      if (!isElement(child)) {
        continue;
      }
      const at = `line ${lineOf(child)}`;
      const svg = child.namespaceURI === svgNamespace;
      const allowed = svg
        ? svgElements.has(child.tagName)
        : htmlElements.has(child.tagName);
      if (!allowed) {
        errors.push(`${at}: the element <${child.tagName}> is not allowed`);
        continue;
      }
      if (!svg && child.tagName === "section") {
        errors.push(`${at}: <section> may only be a slide at the top level`);
      }
      for (const error of checkAttributes(child, svg)) {
        errors.push(`${at}: ${error}`);
      }
      walk(child);
    }
  };

  for (const node of fragment.childNodes) {
    if (isSlide(node)) {
      slides += 1;
      for (const error of checkAttributes(node, false)) {
        errors.push(`line ${lineOf(node)}: ${error}`);
      }
      walk(node);
    } else if (isElement(node)) {
      errors.push(
        `line ${lineOf(node)}: only <section class="slide"> may be at the top level, found <${node.tagName}>`,
      );
    } else if (
      node.nodeName === "#text" &&
      "value" in node &&
      node.value.trim() !== ""
    ) {
      errors.push(`line ${lineOf(node)}: text must be inside a slide`);
    }
  }
  if (slides === 0) {
    errors.push('slides.html must have at least one <section class="slide">');
  }
  return { slides, errors };
};
