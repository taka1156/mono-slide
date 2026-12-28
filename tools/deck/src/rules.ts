export const roles = ["main", "peer", "link", "good", "bad"] as const;

export const tokens = [
  "bg",
  "surface",
  "fg",
  "fg-2",
  "line",
  "chip",
  "accent",
  "on-accent",
  "accent-soft",
] as const;

export const allowedVariables: ReadonlySet<string> = new Set([
  ...roles.map((role) => `--role-${role}`),
  ...tokens.map((token) => `--${token}`),
]);

export const htmlElements: ReadonlySet<string> = new Set([
  "section",
  "div",
  "span",
  "p",
  "h1",
  "h2",
  "h3",
  "ul",
  "ol",
  "li",
  "strong",
  "em",
  "code",
  "small",
  "br",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "figure",
  "figcaption",
]);

export const svgElements: ReadonlySet<string> = new Set([
  "svg",
  "g",
  "defs",
  "marker",
  "title",
  "desc",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "path",
  "text",
  "tspan",
]);

export const forbiddenAttributes: ReadonlySet<string> = new Set([
  "href",
  "xlink:href",
  "src",
  "srcset",
  "action",
  "formaction",
]);

export const colorAttributes: ReadonlySet<string> = new Set([
  "fill",
  "stroke",
  "color",
  "stop-color",
  "flood-color",
  "lighting-color",
  "bgcolor",
]);

export const colorProperty = (property: string): boolean =>
  property === "color" ||
  property === "fill" ||
  property === "stroke" ||
  property === "box-shadow" ||
  property === "text-shadow" ||
  property.startsWith("background") ||
  property.startsWith("border") ||
  property.startsWith("outline") ||
  property.startsWith("text-decoration") ||
  property.startsWith("column-rule") ||
  property.endsWith("-color");

export const colorKeywords: ReadonlySet<string> = new Set([
  "transparent",
  "currentcolor",
  "inherit",
  "initial",
  "unset",
  "none",
]);

export const minSvgFontSize = 16;

export const namedColors: ReadonlySet<string> = new Set(
  (
    "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue " +
    "blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk " +
    "crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki " +
    "darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen " +
    "darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue " +
    "dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite " +
    "gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki " +
    "lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan " +
    "lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen " +
    "lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen " +
    "magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen " +
    "mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream " +
    "mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid " +
    "palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum " +
    "powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown " +
    "seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen " +
    "steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen " +
    "canvas canvastext linktext visitedtext activetext buttonface buttontext buttonborder field " +
    "fieldtext highlight highlighttext selecteditem selecteditemtext mark marktext graytext " +
    "accentcolor accentcolortext"
  ).split(" "),
);
