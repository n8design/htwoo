import { defineConfig } from "pattern-dump";

// htwoo-core's patterns on Pattern Dump, beside Pattern Lab. Both read the same sources: the templates and their
// data in src/_patterns, the global data in src/_data, the Handlebars helpers in helpers/hbs and the SCSS in
// src/styles. Pattern Lab's build is unchanged.

export default defineConfig({
  sourceDir: "./src",
  patternsDir: "./src/_patterns",
  outDir: "./pd-dist",
  dataDir: "./src/_data",
  helpers: "./helpers/hbs",
  // Pattern Lab's previews load style.css and pattern-scaffolding.css; the whole tree is global, as there.
  styles: { strategy: "parallel", dir: "./src/styles", entry: ["style.scss", "pattern-scaffolding.scss"] },
  documentBase: ["."],
  assets: { strategy: "central", dir: ["./src/images"] },
  // htwoo's behaviour (tables, pivots, menus, select, file upload, dialogs) in every preview: main.ts imports the
  // other modules and wires them up once the page has loaded.
  scriptsDir: "./src/ts",
  globalScripts: ["main"],
  shell: { brand: { title: "hTWOo Core" } },
});
