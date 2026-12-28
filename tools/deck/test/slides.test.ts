import { expect, test } from "vite-plus/test";
import { checkSlides } from "../src/slides.ts";

const slide = (inner: string): string =>
  `<section class="slide">${inner}</section>`;

const errorsOf = (html: string): Array<string> => checkSlides(html).errors;

const rect = (fill: string): string =>
  slide(`<svg viewBox="0 0 10 10"><rect fill="${fill}"/></svg>`);

const text = (size: string): string =>
  slide(`<svg viewBox="0 0 10 10"><text font-size="${size}">A</text></svg>`);

test("counts valid slides", () => {
  expect(checkSlides(slide("<h1>A</h1>") + slide("<p>B</p>"))).toEqual({
    slides: 2,
    errors: [],
  });
});

test("needs at least one slide", () => {
  expect(errorsOf("")).not.toEqual([]);
});

test("allows only slide sections at the top", () => {
  expect(errorsOf("<div></div>")).not.toEqual([]);
});

test("rejects a full document", () => {
  expect(errorsOf(`<html><body>${slide("")}</body></html>`)).not.toEqual([]);
});

test("rejects scripts and event attributes", () => {
  expect(errorsOf(slide("<script></script>"))).not.toEqual([]);
  expect(errorsOf(slide('<p onclick="x()">A</p>'))).not.toEqual([]);
});

test("rejects external references", () => {
  expect(errorsOf(slide('<img src="https://example.com/a.png">'))).not.toEqual(
    [],
  );
  expect(errorsOf(slide('<a href="https://example.com/">A</a>'))).not.toEqual(
    [],
  );
});

test("allows role and token variables for colors", () => {
  const svg =
    '<svg viewBox="0 0 10 10"><rect fill="var(--role-main)" stroke="var(--line)"/></svg>';
  expect(errorsOf(slide(svg))).toEqual([]);
});

test("rejects colors outside the roles and tokens", () => {
  expect(errorsOf(rect("#ff0000"))).not.toEqual([]);
  expect(errorsOf(rect("rgb(255 0 0)"))).not.toEqual([]);
  expect(errorsOf(rect("red"))).not.toEqual([]);
  expect(errorsOf(rect("var(--ok)"))).not.toEqual([]);
  expect(errorsOf(slide('<p style="color: #fff">A</p>'))).not.toEqual([]);
});

test("rejects setting custom properties in style", () => {
  expect(errorsOf(slide('<p style="--role-main: red">A</p>'))).not.toEqual([]);
});

test("allows a url() that points inside the slide", () => {
  const svg =
    '<svg viewBox="0 0 10 10"><defs><marker id="m"><path d="M0 0"/></marker></defs><line marker-end="url(#m)"/></svg>';
  expect(errorsOf(slide(svg))).toEqual([]);
});

test("rejects SVG text smaller than the minimum size", () => {
  expect(errorsOf(text("12"))).not.toEqual([]);
  expect(errorsOf(text("16"))).toEqual([]);
});
