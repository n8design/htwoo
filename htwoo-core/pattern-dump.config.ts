import { defineConfig } from "pattern-dump";

// htwoo-core's patterns on Pattern Dump, beside Pattern Lab. Both read the same sources: the templates and their
// data in src/_patterns, the global data in src/_data, the Handlebars helpers in helpers/hbs and the SCSS in
// src/styles. Pattern Lab's build is unchanged.

export default defineConfig({
  sourceDir: "./src",
  patternsDir: "./src/_patterns",
  outDir: "./pd-dist",
  // The workbench is published on htwoo.io at /htwoo-core/ (the website mounts pd-dist there).
  build: { basePath: "/htwoo-core/" },
  dataDir: "./src/_data",
  helpers: "./helpers/hbs",
  // Render by Pattern Lab's rules, as its Handlebars engine did: an include gets only the data its caller passes,
  // and a preview puts its data's bodyClass on <body>. `pd audit` lists every place that still relies on it.
  compat: "pattern-lab-handlebars",
  // The layers: htwoo.scss is the components, htwoo-document.scss the page's body rule, 00-base/colors the :root
  // defaults every theme builds on, the form samples' own styles (not part of htwoo.scss), and pattern-scaffolding.scss
  // the workbench's demo styles. The whole tree stays one global layer, as Pattern Lab's single stylesheet was:
  // htwoo's rules rely on their source order, and component stylesheets loaded after the base would change it.
  styles: {
    strategy: "parallel",
    dir: "./src/styles",
    entry: ["htwoo.scss", "htwoo-document.scss", "00-base/colors/_index.scss", "03-organism/form-sample/_index.scss", "pattern-scaffolding.scss"],
  },
  documentBase: ["."],
  // The themes, switched as a stylesheet: each one sets the colour properties on :root. Teal is htwoo's default,
  // SharePoint's default theme.
  themes: { dir: "./themes", default: "teal", switch: "stylesheet" },
  assets: { strategy: "central", dir: ["./src/images"] },
  // htwoo's behaviour (tables, pivots, menus, select, file upload, dialogs) in every preview: main.ts imports the
  // other modules and wires them up once the page has loaded.
  scriptsDir: "./src/ts",
  globalScripts: ["main"],
  shell: { brand: { title: "hTWOo Core" } },
});
