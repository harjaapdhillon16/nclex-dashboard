/**
 * Whitelist cleaner for study-note HTML. Notes are stored and rendered as HTML, so nothing outside
 * this list may ever reach the page: no scripts, no event handlers, no inline styles, no external files.
 */
const TAGS = new Set("div span p b strong i em u small br hr h3 h4 h5 ul ol li a table thead tbody tr th td details summary sup sub svg g defs pattern rect line path polyline polygon circle ellipse text tspan".split(" "));
const DROP_WITH_CONTENT = /<(script|style|iframe|object|embed|noscript|template|form|math|foreignObject)\b[\s\S]*?(<\/\1\s*>|$)/gi;
const ATTRS = new Set("class id role colspan rowspan aria-label aria-hidden viewbox width height x y x1 y1 x2 y2 cx cy r rx ry d points fill stroke stroke-width stroke-linejoin stroke-linecap stroke-dasharray font-size font-weight text-anchor patternunits preserveaspectratio transform opacity".split(" "));
const SVG_CASE: Record<string, string> = { viewbox: "viewBox", patternunits: "patternUnits", preserveaspectratio: "preserveAspectRatio" };

const escapeAttr = (v: string) => v.replace(/&(?!#?\w+;)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function cleanNoteHtml(input: string): string {
  const html = input.replace(/<!--[\s\S]*?(-->|$)/g, "").replace(DROP_WITH_CONTENT, "");
  return html.replace(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|</g, (m, close: string, rawTag?: string, rawAttrs = "") => {
    if (!rawTag) return "&lt;";
    const tag = rawTag.toLowerCase();
    if (!TAGS.has(tag)) return "";
    if (close) return `</${tag}>`;
    let out = "";
    let section: string | undefined;
    for (const a of (rawAttrs as string).matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
      const name = a[1].toLowerCase();
      const value = a[2] ?? a[3] ?? a[4] ?? "";
      if (name === "data-n" && /^\d+$/.test(value)) section = value;
      if (!ATTRS.has(name)) continue;
      // Paint values may point at a pattern inside the same drawing, never at another file.
      if (/url\s*\(/i.test(value) && !/^url\(#[\w-]+\)$/.test(value)) continue;
      out += ` ${SVG_CASE[name] ?? name}="${escapeAttr(value)}"`;
    }
    // Section chips jump to their section with a plain link.
    if (tag === "a" && section) out += ` href="#ns${section}"`;
    return `<${tag}${out}${/\/\s*$/.test(rawAttrs) ? "/" : ""}>`;
  });
}
