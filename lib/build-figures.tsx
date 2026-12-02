/**
 * Pre-renders every registered medical figure to a static SVG in public/figures.
 * Static files keep the app free of a react-dom/server import at request time and
 * give questions a stable, cacheable `/figures/<key>.svg` URL.
 *
 * Run with: npm run figures:build
 */
import fs from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { MedicalFigure } from "../components/medical-figure";
import { FIGURES } from "../lib/medical-figures/registry";

const outDir = path.join(process.cwd(), "public", "figures");
fs.mkdirSync(outDir, { recursive: true });

for (const figure of FIGURES) {
  const markup = renderToStaticMarkup(<MedicalFigure figureKey={figure.key} />);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n${markup}\n`;
  fs.writeFileSync(path.join(outDir, `${figure.key}.svg`), svg, "utf8");
}
console.log(`Rendered ${FIGURES.length} medical figures to ${outDir}`);
