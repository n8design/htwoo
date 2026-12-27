## Unreleased

hTWOo Core's own style guide and htwoo.io's [`/htwoo-core/`](https://htwoo.io/htwoo-core/) now run on [Pattern Dump](https://pattern-dump.design/). The CSS is unchanged; the patterns package gains JSON schemas for its data and deprecates its Pattern Lab tools.


### @n8d/htwoo-core

#### Changed

* the `patternDump` manifest's default theme is `teal`, the theme Pattern Dump sites using the package now start in

#### Fixed

* collapsible tables: `initTables` (`lib/js/table.js` and the `dist/js` bundles) binds to `is-collapsible` and `collapsible`, the classes the markup and the styles use, so rows open on click. It looked for `is-collapsable` and `collapsable` before.

#### Deprecated (removed in 3.0)

* the Teams colour sets' old paths: `lib/sass/00-base/colors/TeamsTheme.scss`, `TeamsThemeDarkMode.scss`, `TeamsThemeDarkMode-fixed.scss` and `TeamsThemeHighContrast.scss` now forward to `lib/sass/themes/teams-theme.theme.scss`, `teams-theme-dark-mode.theme.scss`, `teams-theme-dark-mode-fixed.theme.scss` and `teams-theme-high-contrast.theme.scss`, which compile to the same CSS. Change your `@use` to the new path.


### @n8d/htwoo-patterns

#### Upgrading

* **Pattern Dump sites set [`compat: "pattern-lab-handlebars"`](https://pattern-dump.design/reference/configuration/#data-and-helpers)** in their config, so the patterns render by Pattern Lab's Handlebars rules. Use `exclude` on the package entry instead of `htwoo-toggle-patterns`; see [the README](https://github.com/n8design/htwoo/blob/main/packages/htwoo-patterns/README.md#using-with-pattern-dump).

#### Added

* a `<name>.schema.json` beside every template that reads data: the names it reads, with the types its sample data uses
* `helpers/hbs/fallbacks.js`: `eq`, `lt`, `isdefined`, `defaultValue`, `ifCond`, `getId`, `getLastId`, `getLastNumericId` and `id`, registered only when the tool has no helper of that name. Pattern Lab gets them as before; Pattern Dump keeps its own.

#### Changed

* labels, inputs, descriptions and validation messages take their ids from `{{id "name"}}`, so the parts of one field share one id and no two fields share one. In Pattern Lab only the id values change; the date, month and week inputs now always carry their id.
* values that templates wrote inline (message bar and dialog icons, split button carets, the breadcrumb separator icon) live in the pattern's data
* the folder docs are `index.md`, with only their title and order; each component doc keeps only its front matter (title, description, status, order, visibility). `hidden: true` is now `visibility: private`.
* the helpers no pattern calls (`test`, `getJsonContext`, `json`, `default`, `avatarWithSize`, `extendObject`, `repeatWithBase`, `inputWithState`, `inputShowcase`) are no longer registered

#### Fixed

* `aria-describedby` on inputs points at the description and validation message ids that exist; the file input's output no longer gets `NaN-content`

#### Deprecated (removed in 3.0)

* `htwoo-toggle-patterns`, which says so when it runs, and `@n8d/htwoo-pattern-export`: with Pattern Dump, the package is used where npm installs it
* the folder docs' Pattern Lab names, `_<folder>.md`: still written as copies of `index.md`

#### Removed

* `_forms-index.md`, `organism/cards/_cards.md` and `atoms/input/INPUT-OPTIMIZATION.md`


## 2.9.2 (2026-09-26)

Fixes found by comparing a Pattern Dump style guide with the same components in Pattern Lab.


### @n8d/htwoo-core

#### Fixed

* `getLastNumericId` returned `NaN` for ids whose prefix contains a dash: `getId("file-upload")` produced `file-upload-47`, and the helper then parsed `"upload"`. Templates rendered `id="NaN-content"`. It now reads the trailing segment.
* `patternDump.styles.documentBase` also lists `01-atoms/typography`. The `h1`–`h3`, `p`, `pre` and link rules carry no class, so nothing outside their own pattern linked them and headings got the wrong line height everywhere. These are the only class-less rules outside `00-base`.
* `patternDump.globalScripts` also lists `main`. The other modules do not initialise themselves; `main.ts` wires up split buttons, overflow, pivots, tables, selects and file inputs on load.


### @n8d/htwoo-patterns

#### Fixed

* Two data files did not parse and were dropped silently, so their patterns rendered without data: `organism/dialogs/generic-dialog.json` (single-quoted strings) and `molecules/menus/pivotbar-overflow.json` (trailing comma).
* `organism/dialogs/dialog-sidebar..json` (double dot) is now `dialog-sidebar.json`, so the template finds its data.

#### Removed

* Data files that were empty or had no template: `atoms/avatar/avatar-tmp.json`, `atoms/input/select-drop-down-debug.json`, `atoms/table/table-new.json`, `atoms/table/table-optimized.json`, `organism/form-sample/details-item.json`, `organism/form-sample/new-item.json`


## 2.9.1 (2026-09-17)


### @n8d/htwoo-core

#### Added

* `lib/sass/themes/teams.dark.theme.scss` and `teams.dark.theme.json`, so all 12 themes register in Pattern Dump
* `lib/sass/htwoo-document.scss`: an opt-in page layer, so the body background, text colour and font follow the active theme. `htwoo.scss` is unchanged and still sets no body styles.

#### Deprecated (removed in 3.0)

* `lib/sass/themes/teams.dark.scss` and `teams.dark.json` (without `.theme`)


### @n8d/htwoo-patterns

#### Fixed

* 2.9.0 was published incomplete (100 of 903 files); 2.9.1 is the full package. The package check that runs before packing now compares the package with the htwoo-core sources, so an incomplete package can no longer be packed.


## 2.9.0 (2026-09-17)

An interim release that makes the hTWOo packages usable in Pattern Dump and fixes the published packages; the larger upgrade (Fluent UI 9) follows in 3.0.


### @n8d/htwoo-core

#### Fixed

* `main` points at a real bundle (`dist/js/cjs/htwoo.js`); 2.7.1 pointed at an `index.js` that was not published
* `dist/js/cjs/*` is real CommonJS (most bundles in that folder were AMD); the bundles are built from the TypeScript sources, and `lib/js/main.d.ts` declares the package API
* the published README is the project README instead of the style guide's development notes
* `package.json` carries a `patternDump` manifest (styles, themes, scripts), so Pattern Dump finds everything without configuration

#### Added

* the `htwoo` UMD global and the package entry export `HOODialog`, `DialogType`, `FileUploadHandler`, `ariaSelect`, `initTables`, `initPivot`, `initMenu` and `overflow`
* `lib/ts`: the TypeScript sources of the behaviour scripts

#### Removed

* Pattern Lab development scripts from `lib/js` (`legacy/`, `prismjs/`, `themeswitch/`, `vendor/`, `pl-icon-finder.js`); they were never part of the design-system API

#### Deprecated (removed in 3.0)

* `legacy/`
* `lib/sass/00-base/fonts/*`
* `lib/sass/03-organism/dialog/_modal-dialog.scss` and `_sidebar.scss` (now forward to `dialog/legacy/`)


### @n8d/htwoo-patterns

#### Changed

* version aligned with `@n8d/htwoo-core`: 2.2.3 → 2.9.0, with an exact peer dependency on `@n8d/htwoo-core` 2.9.0
* built as a clean copy of the htwoo-core sources: stale templates, duplicate handles and orphaned data files that were no longer in the sources are gone. Includes of removed handles map to:

  | Old include | New include |
  |---|---|
  | `atoms-elevation`, `atoms-elevations` | `design-tokens-elevation`, `design-tokens-elevations` |
  | `atoms-add-n-slide`, `atoms-animation-block`, `atoms-delete-n-slide` | `design-tokens-add-n-slide`, `design-tokens-animation-block`, `design-tokens-delete-n-slide` |
  | `atoms-table-collapsable` | `atoms-table-collapsible` |
  | `atoms-error` | `atoms-failed` |
  | `atoms-button-pivot-active`, `atoms-checkbox-disabled`, `atoms-input-text-disabled`, `atoms-label-disabled`, `atoms-label-required` | variants of `atoms-button-pivot`, `atoms-checkbox`, `atoms-input-text`, `atoms-label` (`~active`, `~disabled`, `~required` data) |

* ships the Handlebars helpers (`helpers/hbs`) and declares their `lodash` dependency
* the `postinstall` copy into Pattern Lab projects was removed; copy `_patterns`, `_data` and `images` manually (see the README)
* `atoms/loading/shimmer-theme~*` and `shimmer-theme-inline~*` were renamed to `shimmer-theme-*` / `shimmer-theme-inline-*` (include names are unchanged)
* dialog-iframe loads the hosted splash screen page instead of a Pattern Lab build path
* the inline scripts of generic-dialog and form-flow-1/2 no longer throw when their elements are missing


## 2.7.3 (2025-06-09)


### Bug Fixes

* [@use](https://github.com/use) and [@forward](https://github.com/forward) use ([71519b7](https://github.com/n8design/htwoo/commit/71519b781bd17230968f5e739c0a03413da7233d))
* [CSS] change button behaviour from flex to inline-flex. ([79355db](https://github.com/n8design/htwoo/commit/79355db056b244afeeeb65d42532300af45825a8))
* [CSS] fixes grow input-text of searchbox in flex-boxes ([d89680e](https://github.com/n8design/htwoo/commit/d89680e8312444e984b7c2302435b7a9f56344e5))
* [CSS] fixing color asignments ([94dd8a6](https://github.com/n8design/htwoo/commit/94dd8a6f12cce6942b963e96ab2011b61efeac99))
* [CSS] overflow issues on select drop-down boxes ([407f1d6](https://github.com/n8design/htwoo/commit/407f1d648d6c28bb6e53d82b0cc43aa714ebd130))
* [CSS] Update minor style bugs ([dd1edfd](https://github.com/n8design/htwoo/commit/dd1edfdc4e4c1e76abd4762a53b7f5ff38742df9))
* [misc] update close button for dialog ([43c1504](https://github.com/n8design/htwoo/commit/43c1504a90751026ec17f525b0ae3bcf0df6c502))
* [WAI-ARIA] added hidden-visually global style ([2f845f2](https://github.com/n8design/htwoo/commit/2f845f2af9ebbe3a80d31be4f0bb30c709ece5f5))
* [wai-aria] removed role menu from <menu> ([2e36c1b](https://github.com/n8design/htwoo/commit/2e36c1beec1d95aebd5d4b7ca00f6dcf6b492aa5))
* added images for htwoo-patterns ([c4b774e](https://github.com/n8design/htwoo/commit/c4b774e051fa3af0659aee752113109429a5030b))
* Additional update to issue 104 ([bd459a4](https://github.com/n8design/htwoo/commit/bd459a47b9f71781d9e8803715e725aaf14a971e))
* Avatar, Presences and Persona Status ([a0dbbdd](https://github.com/n8design/htwoo/commit/a0dbbdd760c0a18586cbcc6f31e8f8a11d9bfaad))
* blank npm start behaviour when launched for development from htwoo/htwoo-core ([db09819](https://github.com/n8design/htwoo/commit/db09819b9921ea64360a3c831135900683ce42d2))
* border outline styles for dialogs ([0362d36](https://github.com/n8design/htwoo/commit/0362d36af07c370ec7393e29e55eee73b9b887c6))
* card-grid and card-grid-html ([e721864](https://github.com/n8design/htwoo/commit/e72186444bb10e1e672c529ebfe959db877bec5e))
* Changes in mixing height to use lh (lineheight) unit instead of rem based height ([43702fa](https://github.com/n8design/htwoo/commit/43702fa1223f058d0f0a666376d39025e2447a92))
* color order of buttons and buttons-primary ([ace33d7](https://github.com/n8design/htwoo/commit/ace33d7cb6533ee88e2ceb433e8eef534d49fbbe))
* **config:** replaced gulp with custom ice-build ([356fd7a](https://github.com/n8design/htwoo/commit/356fd7a0ea8dc8ae6430bac9ea5c226d37731bd9))
* ContextMenu and CommandButton Data binding ([1844fce](https://github.com/n8design/htwoo/commit/1844fce3a1301fb97bc3bf6162d4303a10467e51))
* CSS - Update font size for checkbox and radio button label ([fa17d9f](https://github.com/n8design/htwoo/commit/fa17d9f2ed9a4a05f7f9af8a5000aae5c7deed11))
* CSS Height and Width tweak of input datea and time ([e36eaab](https://github.com/n8design/htwoo/commit/e36eaab0397a6fc04438ff178ea157a363d3acfa))
* **CSS:** [#114](https://github.com/n8design/htwoo/issues/114) Style update to support 5 levels of depth ([c792d1c](https://github.com/n8design/htwoo/commit/c792d1c784a956273cc3a7b80f2ca7b7dca4a9b4))
* **CSS:** [#117](https://github.com/n8design/htwoo/issues/117) transparent border over command bar removed ([38be681](https://github.com/n8design/htwoo/commit/38be681f89d894bfd1dd4bc0bdbd045b5567c506))
* **css:** [#124](https://github.com/n8design/htwoo/issues/124) Updated width on cmdbar overflow ([4c00657](https://github.com/n8design/htwoo/commit/4c00657f31ef39530aeab175e5b968823d75f8a0))
* **css:** [#125](https://github.com/n8design/htwoo/issues/125) - Updated font-weight on table headers ([07ba1f7](https://github.com/n8design/htwoo/commit/07ba1f71d3e6db65411b82b7efc7894caddbfa3c))
* **CSS:** [#129](https://github.com/n8design/htwoo/issues/129) added dark mode support for dialogs and input fields ([7bf9c33](https://github.com/n8design/htwoo/commit/7bf9c33f01ad18db0c5d541a23eb67c9d404b5d6))
* **CSS:** [#130](https://github.com/n8design/htwoo/issues/130) fix hover styles for vertical nav ([e87c368](https://github.com/n8design/htwoo/commit/e87c368b06fbec744e105988ced867f66f74e540))
* **CSS:** [#131](https://github.com/n8design/htwoo/issues/131) Update to hover behaviour when radio button and checkbox is disabled ([84447d2](https://github.com/n8design/htwoo/commit/84447d2a63b56439f942363134602c3e2b74474f))
* **css:** [#132](https://github.com/n8design/htwoo/issues/132) - Search box icon misalignment ([65a7853](https://github.com/n8design/htwoo/commit/65a78535ad3a3c44ba7d7063e3863d9970e8714b))
* **CSS:** [#134](https://github.com/n8design/htwoo/issues/134) style update on load indicator ([acb35fe](https://github.com/n8design/htwoo/commit/acb35fe2c2d6e1fcd678fca26ec2871a31467923))
* **css:** [#137](https://github.com/n8design/htwoo/issues/137) Add min-height to hoo-meta-list ([9770e26](https://github.com/n8design/htwoo/commit/9770e26cb91bc92c55ec83f28581296bc9628162))
* **CSS:** [#140](https://github.com/n8design/htwoo/issues/140) fix wrong font on buttons ([19ca4d4](https://github.com/n8design/htwoo/commit/19ca4d498458b53b8637679eb748048165f5b38e))
* **CSS:** [#141](https://github.com/n8design/htwoo/issues/141) disabled button flyout style ([452beae](https://github.com/n8design/htwoo/commit/452beae483f29199e65c942d7a55cc0ccb84313d))
* **CSS:** [#151](https://github.com/n8design/htwoo/issues/151) Color update on hover and documentation ([674e943](https://github.com/n8design/htwoo/commit/674e94326a211760b1dfc5069a3fe1b3e0f6cc06))
* **CSS:** [#92](https://github.com/n8design/htwoo/issues/92) Limit dialog to be not larger than the max viewport height and width of 100% ([f587a22](https://github.com/n8design/htwoo/commit/f587a227cd7a2c39011d1647b72afa195ac251f9))
* **css:** atoms-select-dropdown fixing sticky position overflow sizing ([805ed00](https://github.com/n8design/htwoo/commit/805ed006ca7d0fd68a1c722717cd3f351b79d5c8))
* **CSS:** Designtoken update for molecules-nav ([bd824f7](https://github.com/n8design/htwoo/commit/bd824f77c1d959b337b70378815ddf68efe18a8c))
* **CSS:** Fix extend issue for SharePoint Framework ([072ec48](https://github.com/n8design/htwoo/commit/072ec48084145d8402167ceb97edfaff02adbf6c))
* **CSS:** Fix overflow option on drop down ([6305ffd](https://github.com/n8design/htwoo/commit/6305ffdacdefefafbd90d087128927ab86ba5fad))
* **CSS:** fixes [#145](https://github.com/n8design/htwoo/issues/145) - Added disabled styles for various different buttons ([ee47a76](https://github.com/n8design/htwoo/commit/ee47a769e11d247f4cabd234a4a4da51183cfd38))
* **CSS:** fixes [#157](https://github.com/n8design/htwoo/issues/157) - Upate style for error oand descriptuon ([8e1206c](https://github.com/n8design/htwoo/commit/8e1206cde7806e03f26007ed5b2b7403c0a96267))
* **CSS:** Fixes padding jumping on focus within on number fields ([82b7a37](https://github.com/n8design/htwoo/commit/82b7a374d165238a7c672d9c408d618068f2c014))
* **css:** Height and widht handling optimisation for mobile dialogs ([023759d](https://github.com/n8design/htwoo/commit/023759d0458b03732fece8524c51bc959e64c79a))
* **CSS:** hoo-dialog block content height ([17fdee8](https://github.com/n8design/htwoo/commit/17fdee871f47ea5bb8a9735d1a3aa29da3d66688))
* **CSS:** hoo-nav style fixing ([b9d9035](https://github.com/n8design/htwoo/commit/b9d90358f46cb168141a7bd736089c492a0ff7d0))
* **CSS:** Image resizing in quick links ([ae89688](https://github.com/n8design/htwoo/commit/ae896880c8527bbc2b925d59e394ecb17d4eb559))
* **CSS:** Image resizing in quick links ([2db432d](https://github.com/n8design/htwoo/commit/2db432dc7ab017a1a182b1ee93d2dae0def3fc91))
* **css:** max-height on dialog box fixed ([0079eea](https://github.com/n8design/htwoo/commit/0079eea812e49ddc8d0bff8f63c5d8f4fa494d19))
* **CSS:** Optimisation Quicklinks responsive behavior ([b58dd49](https://github.com/n8design/htwoo/commit/b58dd4951173c0890b4d515ea17aaf31ae8ed5b4))
* **CSS:** Overflow issue in select drop down ([8eba646](https://github.com/n8design/htwoo/commit/8eba646889a2b842db5986cdc604a7241b153803))
* **CSS:** Prevent input fields in hoo-field to grow 100%; ([6ab621e](https://github.com/n8design/htwoo/commit/6ab621eacb879ed68aabc7251935ea89b0088e2a))
* **CSS:** Refactoring specificity on input styles ([3980657](https://github.com/n8design/htwoo/commit/3980657307d1203c04ee101fdff227059fcbb9c1))
* Data restructure card footer and minor style tweaks ([2e23820](https://github.com/n8design/htwoo/commit/2e23820ff23bb547ad5fd0a54199590e5fb6e386))
* Data structure avatars - Added htwoo-avatar.json ([de53995](https://github.com/n8design/htwoo/commit/de53995aac7f5444edb8632b4308931a6b8c58fd))
* data-binding for Teams Splash cards under templates and pages ([69ba892](https://github.com/n8design/htwoo/commit/69ba892b315a838a206a5834285c5064db76101f))
* **data:** changed select options to be alphabetically sorted ([3112afe](https://github.com/n8design/htwoo/commit/3112afe14d9f6742e4f218cf4dc8ee584fbdcf36))
* dialog button icon update ([a9c2300](https://github.com/n8design/htwoo/commit/a9c2300cb2801c170f8caccef333b70681a58b5b))
* Doc - Update on invalid fields ([3463c8d](https://github.com/n8design/htwoo/commit/3463c8da85d927e5f1766fe60b49807eeea3fb03))
* **docs:** fixes partially the atoms-select data model ([91cbc3c](https://github.com/n8design/htwoo/commit/91cbc3cd3097ded3c4a0df527064bfa0a286adbb))
* document card grid ([b6da44f](https://github.com/n8design/htwoo/commit/b6da44f630e9dd895f968f65b42f5fd378df7a0b))
* Facepile update new structure ([872d0ee](https://github.com/n8design/htwoo/commit/872d0ee9b96d81be83c3bfc7af2809c89043986b))
* fix aria-current value from "true" to "page" ([89f1fff](https://github.com/n8design/htwoo/commit/89f1fffb2fcf5d8e36bfb837a9a07ece132990af))
* Fixed references ([463b44e](https://github.com/n8design/htwoo/commit/463b44e85240a0312146b659dc2371cb91b2ef7c))
* Fixes getId and lastId handlebar helper function ([3d35efd](https://github.com/n8design/htwoo/commit/3d35efd01965efaa975f6ff4187c6ec34967b983))
* guicklinks grid media queries fixed ([95c62d0](https://github.com/n8design/htwoo/commit/95c62d00370388c960c7557857eedab4fc812b13))
* **hbs:** Fixed check for getLasId ([2d50e6e](https://github.com/n8design/htwoo/commit/2d50e6ed3cc3634f6a762618e5eae071ed7f8111))
* hoo-icon - removed 100% height/width ([eb2677d](https://github.com/n8design/htwoo/commit/eb2677de9a42a8bf8c8bf4c483b342bff4f8ed80))
* hoo-input-text - line-height adjusted ([18caea9](https://github.com/n8design/htwoo/commit/18caea92446830b2f32623b85c82a73778d0d698))
* **HTML,SVG:** Added <title> field to label svg icons properly ([8becca5](https://github.com/n8design/htwoo/commit/8becca5aaf52a5ac64008e9aed740cd9e20ce47b))
* **HTML:** [#114](https://github.com/n8design/htwoo/issues/114) Current vertial navigation now support up to five levels of depth ([9b8cf0d](https://github.com/n8design/htwoo/commit/9b8cf0d979d69cd719242b3cade9379aa3213771))
* **html:** [#123](https://github.com/n8design/htwoo/issues/123) revert back from menu to regular div and added additional role ([ca034c6](https://github.com/n8design/htwoo/commit/ca034c64586f5da2e42daca30497c75b8bf3e5a7))
* **HTML:** Added dynamic types to prefix and suffixed inputs ([ba3d5f0](https://github.com/n8design/htwoo/commit/ba3d5f0c18cdf3c61a19d175650752ca1958c14a))
* **HTML:** Allow to pass HTML code to the label of radio Buttons and checkbox Button to allow passing in for example <abbr/> abbrivation tags ([ba04156](https://github.com/n8design/htwoo/commit/ba041569326cff588bd17fd6e50e5412c7989d29))
* **HTML:** Allow to pass html markup into field description ([2b244b5](https://github.com/n8design/htwoo/commit/2b244b5e3fcf7245ce667cdda3e6f6681ccf74fd))
* **HTML:** atom-icon-button added to close message bar dialogs ([7f17717](https://github.com/n8design/htwoo/commit/7f17717bc95d8590903fbf6080710e74406ca3f4))
* **HTML:** Breadcrumb aria label added ([a294132](https://github.com/n8design/htwoo/commit/a294132f7c29d353afcd92bb5d69f5fab7d90513))
* **html:** Changed select drop down and group ([d00b664](https://github.com/n8design/htwoo/commit/d00b66445d5a51bd054a30a1ba354b173dd0e5dd))
* **HTML:** Cleanup of atoms-select to remove unused code ([d39af19](https://github.com/n8design/htwoo/commit/d39af19f678e330f41204162f81c1af0f1fa8b6a))
* **HTML:** Refactored Quick Links <div> to <article> ([13d159b](https://github.com/n8design/htwoo/commit/13d159bb68c44f8d52a9f5af66356bcc257ce438))
* htwoo.min.css ([11b13a3](https://github.com/n8design/htwoo/commit/11b13a359470eb622516d28af744c7fe0a69873e))
* **JS:** Fixes removal of empty groups from drop down ([95a6188](https://github.com/n8design/htwoo/commit/95a6188fa440557d54297af12517214d25249462))
* **JS:** Fixing open menu issue on hoo-select drop downs ([6db61b8](https://github.com/n8design/htwoo/commit/6db61b8df69a427ecf51e5935e5faea2981626d9))
* **js:** hoo-nav accessiblity behaviour update ([93aab90](https://github.com/n8design/htwoo/commit/93aab908954d310d0101ce90a5621998eac7854d))
* mispelling in script file ([124b247](https://github.com/n8design/htwoo/commit/124b24790611a9f73e22dcaf90d124a416975ffb))
* molecules-nav - update to use <menu> instead of <ul> ([09fe451](https://github.com/n8design/htwoo/commit/09fe451e428188955a4b125e4b0981b23a6dc928))
* mtag-label ([9f6112a](https://github.com/n8design/htwoo/commit/9f6112a46bebf550a360923f0c9a11fb89f2525a))
* Oveflow Button Flyout data-binding ([0183741](https://github.com/n8design/htwoo/commit/01837414092b9821521077da7f665cd94b3ae485))
* padding issues ([c8b72ab](https://github.com/n8design/htwoo/commit/c8b72ab6b3cdf2f722fd539179de3615c5a97ff0))
* pnp-search-grid CanvasVerticalSection ([2e9d5e0](https://github.com/n8design/htwoo/commit/2e9d5e0f8c8f4a66385e76422a0f8b7db8cd968d))
* pre-start script added for plugin-design ([859cfb1](https://github.com/n8design/htwoo/commit/859cfb12c94f2f522e461c8c814988c84158902e))
* refactoring of form ([ab272b0](https://github.com/n8design/htwoo/commit/ab272b09de3819a5023d9f676ce634ef252a6c41))
* refactoring of form ([346c8cd](https://github.com/n8design/htwoo/commit/346c8cd7054d191b2ef5246e3fbb3e54c0f1a563))
* relative path issue in SPFx ([607fd38](https://github.com/n8design/htwoo/commit/607fd38cd4d6996df36610db46f3a62d309021ac))
* remove debug message ([2fc80d3](https://github.com/n8design/htwoo/commit/2fc80d35146f97054469211a9366a9e92486f596))
* remove legacy support for IE ([0943dc6](https://github.com/n8design/htwoo/commit/0943dc64cb077ae8c4d61acb8d515ea91122ebcf))
* remove mandatory href from quicklinks ([8fb7563](https://github.com/n8design/htwoo/commit/8fb7563cec73e3b1da6288e3f40e7a55a842fbe6))
* removes -webkit-details-marker ([ba9dabc](https://github.com/n8design/htwoo/commit/ba9dabc5b07bd44eabb163c0410a0cb29e8dcbf0))
* Search Icon background updated ([40112d1](https://github.com/n8design/htwoo/commit/40112d10a9329967e2aa3cd59b278339d14cf702))
* task update to add images to pl library ([ffcbd7b](https://github.com/n8design/htwoo/commit/ffcbd7bb53e7fec47f21b80de8bab5b7ffcd60df))
* Teams Splash Screen - new data structure ([1456407](https://github.com/n8design/htwoo/commit/1456407f756d435fe7de012fcb9a94453e190618))
* theme switcher ([9d770f5](https://github.com/n8design/htwoo/commit/9d770f5e80edd5ce82511ba079dda023c67e0f0c))
* theme switcher ([4abc2a1](https://github.com/n8design/htwoo/commit/4abc2a1b331ab008e113473c6e8a0bcf818b9dca))
* update component in htwoo-core ([2b215d9](https://github.com/n8design/htwoo/commit/2b215d9bd17f0fddc8412fe356c031e8d8ffac06))
* Update icon names ([66509a6](https://github.com/n8design/htwoo/commit/66509a6f6f83cc1d58641c40d2a66b2f6da1ae17))
* update molecule-card-image to <figure> ([db32a9a](https://github.com/n8design/htwoo/commit/db32a9a2797096e2496427790edb4f97e5f7bdca))


### Features

* [CSS] Statusbar / Message Bar added ([10fdb67](https://github.com/n8design/htwoo/commit/10fdb67733cf74b948ecd113ec0b9f646c6265d6))
* [HTML] Dialog as bottom bar ([a37245f](https://github.com/n8design/htwoo/commit/a37245fe9b3ff45c7516b1a52884d55ab45bbab6))
* [HTML] Dialog as top bar ([5f96dcc](https://github.com/n8design/htwoo/commit/5f96dcc62a223163d16bd01a85311eb6a8c01c63))
* [HTML] iFrame web parts added ([586b0f6](https://github.com/n8design/htwoo/commit/586b0f66ac18a7297e8327e7909467461871ef06))
* [HTML] Statusbar / Message Bar added ([e3b875a](https://github.com/n8design/htwoo/commit/e3b875a4a043ba77d7a9092c2bbd59af2e61a132))
* Added <h1> title to rendered pages ([6ced6d4](https://github.com/n8design/htwoo/commit/6ced6d47c3bf46c7d24bff5f6250050d2700fca6))
* Added avatar showcase ([191ca4d](https://github.com/n8design/htwoo/commit/191ca4d585b0cdecc9f6512109adc4f23d5767c3))
* added pivot bar tester ([46d60cc](https://github.com/n8design/htwoo/commit/46d60ccc802fc3f74e8beb907aa2dd1086eef796))
* **alpha:** Code for input masking added. currently early alpha version just for testing for now ([142a448](https://github.com/n8design/htwoo/commit/142a4485e4e05f6fb72c6016050a547a243fbd81))
* **Assets:** Media player assets added ([0005e7a](https://github.com/n8design/htwoo/commit/0005e7a091dcead8f7618d808f1aeccd81e7f00c))
* **Core:** Handlebars `dynamicPartial` funtion added to core functionality ([2928577](https://github.com/n8design/htwoo/commit/29285779e803e2aa8a52f78aaaca5bbf6112df5b))
* CSS - make date and time picker icon same between Chrome and Edge ([0d1567d](https://github.com/n8design/htwoo/commit/0d1567d3a98955c05ae88863d244cc79509a125a))
* **CSS:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link styling ([a92c50a](https://github.com/n8design/htwoo/commit/a92c50a2d8a21ea6e0fe318c2846af734d42fcde))
* **css:** Added styles for form field, input description and validation message ([298dba8](https://github.com/n8design/htwoo/commit/298dba83405e5f8a956ff1e1b4b9de2240caeaa0))
* **CSS:** Mediaplayer CSS ([99f7504](https://github.com/n8design/htwoo/commit/99f7504c8f00c676efc23bc1e962adb3c7951ac5))
* **CSS:** Readonly styles added for input fields ([f76ced9](https://github.com/n8design/htwoo/commit/f76ced95276e635ddfc678cced21ac9c5b630854))
* **CSS:** readonly styles for .hoo-input-time and .hoo-input-date ([b3d6a21](https://github.com/n8design/htwoo/commit/b3d6a2118efb2e2f16a9ab4d3e889a23c933b3dc))
* **CSS:** Update for quick link styles ([6dfe80c](https://github.com/n8design/htwoo/commit/6dfe80c4393aeb4f393aafd65b98fdf35f746fb4))
* **CSS:** Updated vertical nav to use CSS variables ([66bc5b8](https://github.com/n8design/htwoo/commit/66bc5b8faa0ab39386f6a33784b56d199f9fdd3e))
* **DATA:** Media player default data added ([a463201](https://github.com/n8design/htwoo/commit/a46320145954be72594949a9de5903efba089568))
* **data:** Update json properties for label, input, description and error message ([34a144d](https://github.com/n8design/htwoo/commit/34a144da9e7b73fde6def7f3ec7326c4f1e3b9f7))
* **demo:** Select mentu with grouped entries ([7b57f6a](https://github.com/n8design/htwoo/commit/7b57f6abd289dafd388398ead23426a29c5c48a2))
* **fieldset:** HTML fieldset support added - style modifier includes default, no-outline and raised ([46e4ad3](https://github.com/n8design/htwoo/commit/46e4ad3e778ec3ad2032c0450ada9dd6003195ba))
* Fluent UI / hTWOo UI icon tool finder and downloader added ([01a8834](https://github.com/n8design/htwoo/commit/01a88346691170e8b22a8679341fe1e5ec1d7103))
* **HTML:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link ([646b5aa](https://github.com/n8design/htwoo/commit/646b5aae76e3ad6aa5f47fb373f9c43291db9c11))
* **HTML:** Added input description and validation message ([604a686](https://github.com/n8design/htwoo/commit/604a686fb2bfa1f3def3d482b51d233c43b76af0))
* **HTML:** Added Molecule for Vimeo Player ([d4f8d9a](https://github.com/n8design/htwoo/commit/d4f8d9a678d0b772ed59b396320143b42351f83c))
* **HTML:** Atoms text-area added ([2073dd1](https://github.com/n8design/htwoo/commit/2073dd163d64128073de0834293abecd9729340d))
* **HTML:** Facility management - New Form ([0353bfc](https://github.com/n8design/htwoo/commit/0353bfcb09e8d4be92d6733338e231d8487c543a))
* **HTML:** HTML legend element support added ([53c70d4](https://github.com/n8design/htwoo/commit/53c70d49b5cd9300326e6fecbd06cb2536d1237a))
* **HTML:** Icon button with menu added ([59aea91](https://github.com/n8design/htwoo/commit/59aea91fcc8e54097c0b56cbaf8be996c04ef630))
* **HTML:** input[type="file"] support added, inclusive drag and drop files ([146f96a](https://github.com/n8design/htwoo/commit/146f96a555d6a194fdd657d363fc47b7f7a18099))
* **HTML:** Molecule form field added ([db548bd](https://github.com/n8design/htwoo/commit/db548bd86af56cfd718b1268444ae25a1f4b1e75))
* **hTML:** New Quick Link styles added: ([3b6380e](https://github.com/n8design/htwoo/commit/3b6380ef4218726fedb40948b2fef6f8e7819801))
* **HTML:** Organism for Viemo Video player added ([60ac856](https://github.com/n8design/htwoo/commit/60ac856e26b9b4ee9efb117608e3dc9adfab27da))
* **HTML:** Quick Links styles for tiles and grid layouts added ([a8cc295](https://github.com/n8design/htwoo/commit/a8cc295b6159bde4b692b7e07841b10d53296900))
* **HTML:** Video Player molecules added ([cbe34db](https://github.com/n8design/htwoo/commit/cbe34db63106ef48a242d2b9d5bd3d689ae2a7fc))
* **HTML:** Video Player organisms added ([9fc969c](https://github.com/n8design/htwoo/commit/9fc969ce1d893a522b92acae45069e0c1b76ad1a))
* hTWOo npm workspace configuration added ([90852ba](https://github.com/n8design/htwoo/commit/90852baf104ce023ba72eeaf24d513ae156b1ca1))
* **htwoo-core:** enhance build pipeline and configuration ([37aa55e](https://github.com/n8design/htwoo/commit/37aa55edd08c9af5490886bedcb9b0459a40761b))
* **htwoo-core:** implement comprehensive Nx-integrated changelog system ([f9d266d](https://github.com/n8design/htwoo/commit/f9d266d4057aeceef9529c9465f46c3537a26561))
* Icon Finder annotation added ([d9102d1](https://github.com/n8design/htwoo/commit/d9102d1044423967d9e14ae92b4e3ef80ca03b4b))
* Icon Search added ([a9aa968](https://github.com/n8design/htwoo/commit/a9aa968a2fc4f7dd9f4b1b017a34b2f577822faa))
* implement comprehensive Nx monorepo build pipeline ([a8786b7](https://github.com/n8design/htwoo/commit/a8786b724e76d57556eec630e5cfae28e274c412))
* implement comprehensive version synchronization and release management system ([c5b17d2](https://github.com/n8design/htwoo/commit/c5b17d2e412ea4ca84482bb180c8999b8b545c01))
* Implementation of auto-generated changelog ([7727048](https://github.com/n8design/htwoo/commit/77270488f2adfa886d927f889de84af0feb9920d))
* Implementation on Quick Links, Quick Links Grid and PnP Search Grid ([93c9ef7](https://github.com/n8design/htwoo/commit/93c9ef7e60493a3a497ae2a42be139602174c5de))
* input color fix ([664e76e](https://github.com/n8design/htwoo/commit/664e76e9689c09a3776db676041e6bde75ec8650))
* Make input field, label, description and validation message connectable via ids ([2c4be98](https://github.com/n8design/htwoo/commit/2c4be9823b12eee89af5f929d140af91e674bb36))
* Month, Week, Date / Time local added ([9ae6f3f](https://github.com/n8design/htwoo/commit/9ae6f3fca022a8cd627001a41b47b47c2d86e7d0))
* No-code accodrion added ([5c2347f](https://github.com/n8design/htwoo/commit/5c2347ff2fb2582c99b541eae9ec78230bc4440f))
* Password, phone, email and URL text fields added ([51edf7e](https://github.com/n8design/htwoo/commit/51edf7e328a8579d0bb5823f53e7af5c134b4167))
* Pattern Labs - added random number generator ([d6e88b4](https://github.com/n8design/htwoo/commit/d6e88b44d5b251396c106c9cf2fde02047ebdb64))
* Tooltips added ([0764f24](https://github.com/n8design/htwoo/commit/0764f24bc8662905b8db545ded70637ff8d471b0))
* Update core dialog component ([56fe83a](https://github.com/n8design/htwoo/commit/56fe83ad338781d424f33706ccb59be27797254e))
* Update design for valiadation and description ([6e0cbd1](https://github.com/n8design/htwoo/commit/6e0cbd19f441d851d0a9d79ab9c92188e3018382))


### Performance Improvements

* Updated to latest htwoo-core dependencies ([e5106cc](https://github.com/n8design/htwoo/commit/e5106cc3b19b515ebe0bd49fe3f21fd1b2a76ba1))



## 2.7.2 (2025-06-09)


### Bug Fixes

* [@use](https://github.com/use) and [@forward](https://github.com/forward) use ([71519b7](https://github.com/n8design/htwoo/commit/71519b781bd17230968f5e739c0a03413da7233d))
* [CSS] change button behaviour from flex to inline-flex. ([79355db](https://github.com/n8design/htwoo/commit/79355db056b244afeeeb65d42532300af45825a8))
* [CSS] fixes grow input-text of searchbox in flex-boxes ([d89680e](https://github.com/n8design/htwoo/commit/d89680e8312444e984b7c2302435b7a9f56344e5))
* [CSS] fixing color asignments ([94dd8a6](https://github.com/n8design/htwoo/commit/94dd8a6f12cce6942b963e96ab2011b61efeac99))
* [CSS] overflow issues on select drop-down boxes ([407f1d6](https://github.com/n8design/htwoo/commit/407f1d648d6c28bb6e53d82b0cc43aa714ebd130))
* [CSS] Update minor style bugs ([dd1edfd](https://github.com/n8design/htwoo/commit/dd1edfdc4e4c1e76abd4762a53b7f5ff38742df9))
* [misc] update close button for dialog ([43c1504](https://github.com/n8design/htwoo/commit/43c1504a90751026ec17f525b0ae3bcf0df6c502))
* [WAI-ARIA] added hidden-visually global style ([2f845f2](https://github.com/n8design/htwoo/commit/2f845f2af9ebbe3a80d31be4f0bb30c709ece5f5))
* [wai-aria] removed role menu from <menu> ([2e36c1b](https://github.com/n8design/htwoo/commit/2e36c1beec1d95aebd5d4b7ca00f6dcf6b492aa5))
* added images for htwoo-patterns ([c4b774e](https://github.com/n8design/htwoo/commit/c4b774e051fa3af0659aee752113109429a5030b))
* Additional update to issue 104 ([bd459a4](https://github.com/n8design/htwoo/commit/bd459a47b9f71781d9e8803715e725aaf14a971e))
* Avatar, Presences and Persona Status ([a0dbbdd](https://github.com/n8design/htwoo/commit/a0dbbdd760c0a18586cbcc6f31e8f8a11d9bfaad))
* blank npm start behaviour when launched for development from htwoo/htwoo-core ([db09819](https://github.com/n8design/htwoo/commit/db09819b9921ea64360a3c831135900683ce42d2))
* border outline styles for dialogs ([0362d36](https://github.com/n8design/htwoo/commit/0362d36af07c370ec7393e29e55eee73b9b887c6))
* card-grid and card-grid-html ([e721864](https://github.com/n8design/htwoo/commit/e72186444bb10e1e672c529ebfe959db877bec5e))
* Changes in mixing height to use lh (lineheight) unit instead of rem based height ([43702fa](https://github.com/n8design/htwoo/commit/43702fa1223f058d0f0a666376d39025e2447a92))
* color order of buttons and buttons-primary ([ace33d7](https://github.com/n8design/htwoo/commit/ace33d7cb6533ee88e2ceb433e8eef534d49fbbe))
* **config:** replaced gulp with custom ice-build ([356fd7a](https://github.com/n8design/htwoo/commit/356fd7a0ea8dc8ae6430bac9ea5c226d37731bd9))
* ContextMenu and CommandButton Data binding ([1844fce](https://github.com/n8design/htwoo/commit/1844fce3a1301fb97bc3bf6162d4303a10467e51))
* CSS - Update font size for checkbox and radio button label ([fa17d9f](https://github.com/n8design/htwoo/commit/fa17d9f2ed9a4a05f7f9af8a5000aae5c7deed11))
* CSS Height and Width tweak of input datea and time ([e36eaab](https://github.com/n8design/htwoo/commit/e36eaab0397a6fc04438ff178ea157a363d3acfa))
* **CSS:** [#114](https://github.com/n8design/htwoo/issues/114) Style update to support 5 levels of depth ([c792d1c](https://github.com/n8design/htwoo/commit/c792d1c784a956273cc3a7b80f2ca7b7dca4a9b4))
* **CSS:** [#117](https://github.com/n8design/htwoo/issues/117) transparent border over command bar removed ([38be681](https://github.com/n8design/htwoo/commit/38be681f89d894bfd1dd4bc0bdbd045b5567c506))
* **css:** [#124](https://github.com/n8design/htwoo/issues/124) Updated width on cmdbar overflow ([4c00657](https://github.com/n8design/htwoo/commit/4c00657f31ef39530aeab175e5b968823d75f8a0))
* **css:** [#125](https://github.com/n8design/htwoo/issues/125) - Updated font-weight on table headers ([07ba1f7](https://github.com/n8design/htwoo/commit/07ba1f71d3e6db65411b82b7efc7894caddbfa3c))
* **CSS:** [#129](https://github.com/n8design/htwoo/issues/129) added dark mode support for dialogs and input fields ([7bf9c33](https://github.com/n8design/htwoo/commit/7bf9c33f01ad18db0c5d541a23eb67c9d404b5d6))
* **CSS:** [#130](https://github.com/n8design/htwoo/issues/130) fix hover styles for vertical nav ([e87c368](https://github.com/n8design/htwoo/commit/e87c368b06fbec744e105988ced867f66f74e540))
* **CSS:** [#131](https://github.com/n8design/htwoo/issues/131) Update to hover behaviour when radio button and checkbox is disabled ([84447d2](https://github.com/n8design/htwoo/commit/84447d2a63b56439f942363134602c3e2b74474f))
* **css:** [#132](https://github.com/n8design/htwoo/issues/132) - Search box icon misalignment ([65a7853](https://github.com/n8design/htwoo/commit/65a78535ad3a3c44ba7d7063e3863d9970e8714b))
* **CSS:** [#134](https://github.com/n8design/htwoo/issues/134) style update on load indicator ([acb35fe](https://github.com/n8design/htwoo/commit/acb35fe2c2d6e1fcd678fca26ec2871a31467923))
* **css:** [#137](https://github.com/n8design/htwoo/issues/137) Add min-height to hoo-meta-list ([9770e26](https://github.com/n8design/htwoo/commit/9770e26cb91bc92c55ec83f28581296bc9628162))
* **CSS:** [#140](https://github.com/n8design/htwoo/issues/140) fix wrong font on buttons ([19ca4d4](https://github.com/n8design/htwoo/commit/19ca4d498458b53b8637679eb748048165f5b38e))
* **CSS:** [#141](https://github.com/n8design/htwoo/issues/141) disabled button flyout style ([452beae](https://github.com/n8design/htwoo/commit/452beae483f29199e65c942d7a55cc0ccb84313d))
* **CSS:** [#151](https://github.com/n8design/htwoo/issues/151) Color update on hover and documentation ([674e943](https://github.com/n8design/htwoo/commit/674e94326a211760b1dfc5069a3fe1b3e0f6cc06))
* **CSS:** [#92](https://github.com/n8design/htwoo/issues/92) Limit dialog to be not larger than the max viewport height and width of 100% ([f587a22](https://github.com/n8design/htwoo/commit/f587a227cd7a2c39011d1647b72afa195ac251f9))
* **css:** atoms-select-dropdown fixing sticky position overflow sizing ([805ed00](https://github.com/n8design/htwoo/commit/805ed006ca7d0fd68a1c722717cd3f351b79d5c8))
* **CSS:** Designtoken update for molecules-nav ([bd824f7](https://github.com/n8design/htwoo/commit/bd824f77c1d959b337b70378815ddf68efe18a8c))
* **CSS:** Fix extend issue for SharePoint Framework ([072ec48](https://github.com/n8design/htwoo/commit/072ec48084145d8402167ceb97edfaff02adbf6c))
* **CSS:** Fix overflow option on drop down ([6305ffd](https://github.com/n8design/htwoo/commit/6305ffdacdefefafbd90d087128927ab86ba5fad))
* **CSS:** fixes [#145](https://github.com/n8design/htwoo/issues/145) - Added disabled styles for various different buttons ([ee47a76](https://github.com/n8design/htwoo/commit/ee47a769e11d247f4cabd234a4a4da51183cfd38))
* **CSS:** fixes [#157](https://github.com/n8design/htwoo/issues/157) - Upate style for error oand descriptuon ([8e1206c](https://github.com/n8design/htwoo/commit/8e1206cde7806e03f26007ed5b2b7403c0a96267))
* **CSS:** Fixes padding jumping on focus within on number fields ([82b7a37](https://github.com/n8design/htwoo/commit/82b7a374d165238a7c672d9c408d618068f2c014))
* **css:** Height and widht handling optimisation for mobile dialogs ([023759d](https://github.com/n8design/htwoo/commit/023759d0458b03732fece8524c51bc959e64c79a))
* **CSS:** hoo-dialog block content height ([17fdee8](https://github.com/n8design/htwoo/commit/17fdee871f47ea5bb8a9735d1a3aa29da3d66688))
* **CSS:** hoo-nav style fixing ([b9d9035](https://github.com/n8design/htwoo/commit/b9d90358f46cb168141a7bd736089c492a0ff7d0))
* **CSS:** Image resizing in quick links ([ae89688](https://github.com/n8design/htwoo/commit/ae896880c8527bbc2b925d59e394ecb17d4eb559))
* **CSS:** Image resizing in quick links ([2db432d](https://github.com/n8design/htwoo/commit/2db432dc7ab017a1a182b1ee93d2dae0def3fc91))
* **css:** max-height on dialog box fixed ([0079eea](https://github.com/n8design/htwoo/commit/0079eea812e49ddc8d0bff8f63c5d8f4fa494d19))
* **CSS:** Optimisation Quicklinks responsive behavior ([b58dd49](https://github.com/n8design/htwoo/commit/b58dd4951173c0890b4d515ea17aaf31ae8ed5b4))
* **CSS:** Overflow issue in select drop down ([8eba646](https://github.com/n8design/htwoo/commit/8eba646889a2b842db5986cdc604a7241b153803))
* **CSS:** Prevent input fields in hoo-field to grow 100%; ([6ab621e](https://github.com/n8design/htwoo/commit/6ab621eacb879ed68aabc7251935ea89b0088e2a))
* **CSS:** Refactoring specificity on input styles ([3980657](https://github.com/n8design/htwoo/commit/3980657307d1203c04ee101fdff227059fcbb9c1))
* Data restructure card footer and minor style tweaks ([2e23820](https://github.com/n8design/htwoo/commit/2e23820ff23bb547ad5fd0a54199590e5fb6e386))
* Data structure avatars - Added htwoo-avatar.json ([de53995](https://github.com/n8design/htwoo/commit/de53995aac7f5444edb8632b4308931a6b8c58fd))
* data-binding for Teams Splash cards under templates and pages ([69ba892](https://github.com/n8design/htwoo/commit/69ba892b315a838a206a5834285c5064db76101f))
* **data:** changed select options to be alphabetically sorted ([3112afe](https://github.com/n8design/htwoo/commit/3112afe14d9f6742e4f218cf4dc8ee584fbdcf36))
* dialog button icon update ([a9c2300](https://github.com/n8design/htwoo/commit/a9c2300cb2801c170f8caccef333b70681a58b5b))
* Doc - Update on invalid fields ([3463c8d](https://github.com/n8design/htwoo/commit/3463c8da85d927e5f1766fe60b49807eeea3fb03))
* **docs:** fixes partially the atoms-select data model ([91cbc3c](https://github.com/n8design/htwoo/commit/91cbc3cd3097ded3c4a0df527064bfa0a286adbb))
* document card grid ([b6da44f](https://github.com/n8design/htwoo/commit/b6da44f630e9dd895f968f65b42f5fd378df7a0b))
* Facepile update new structure ([872d0ee](https://github.com/n8design/htwoo/commit/872d0ee9b96d81be83c3bfc7af2809c89043986b))
* fix aria-current value from "true" to "page" ([89f1fff](https://github.com/n8design/htwoo/commit/89f1fffb2fcf5d8e36bfb837a9a07ece132990af))
* Fixed references ([463b44e](https://github.com/n8design/htwoo/commit/463b44e85240a0312146b659dc2371cb91b2ef7c))
* Fixes getId and lastId handlebar helper function ([3d35efd](https://github.com/n8design/htwoo/commit/3d35efd01965efaa975f6ff4187c6ec34967b983))
* guicklinks grid media queries fixed ([95c62d0](https://github.com/n8design/htwoo/commit/95c62d00370388c960c7557857eedab4fc812b13))
* **hbs:** Fixed check for getLasId ([2d50e6e](https://github.com/n8design/htwoo/commit/2d50e6ed3cc3634f6a762618e5eae071ed7f8111))
* hoo-icon - removed 100% height/width ([eb2677d](https://github.com/n8design/htwoo/commit/eb2677de9a42a8bf8c8bf4c483b342bff4f8ed80))
* hoo-input-text - line-height adjusted ([18caea9](https://github.com/n8design/htwoo/commit/18caea92446830b2f32623b85c82a73778d0d698))
* **HTML,SVG:** Added <title> field to label svg icons properly ([8becca5](https://github.com/n8design/htwoo/commit/8becca5aaf52a5ac64008e9aed740cd9e20ce47b))
* **HTML:** [#114](https://github.com/n8design/htwoo/issues/114) Current vertial navigation now support up to five levels of depth ([9b8cf0d](https://github.com/n8design/htwoo/commit/9b8cf0d979d69cd719242b3cade9379aa3213771))
* **html:** [#123](https://github.com/n8design/htwoo/issues/123) revert back from menu to regular div and added additional role ([ca034c6](https://github.com/n8design/htwoo/commit/ca034c64586f5da2e42daca30497c75b8bf3e5a7))
* **HTML:** Added dynamic types to prefix and suffixed inputs ([ba3d5f0](https://github.com/n8design/htwoo/commit/ba3d5f0c18cdf3c61a19d175650752ca1958c14a))
* **HTML:** Allow to pass HTML code to the label of radio Buttons and checkbox Button to allow passing in for example <abbr/> abbrivation tags ([ba04156](https://github.com/n8design/htwoo/commit/ba041569326cff588bd17fd6e50e5412c7989d29))
* **HTML:** Allow to pass html markup into field description ([2b244b5](https://github.com/n8design/htwoo/commit/2b244b5e3fcf7245ce667cdda3e6f6681ccf74fd))
* **HTML:** atom-icon-button added to close message bar dialogs ([7f17717](https://github.com/n8design/htwoo/commit/7f17717bc95d8590903fbf6080710e74406ca3f4))
* **HTML:** Breadcrumb aria label added ([a294132](https://github.com/n8design/htwoo/commit/a294132f7c29d353afcd92bb5d69f5fab7d90513))
* **html:** Changed select drop down and group ([d00b664](https://github.com/n8design/htwoo/commit/d00b66445d5a51bd054a30a1ba354b173dd0e5dd))
* **HTML:** Cleanup of atoms-select to remove unused code ([d39af19](https://github.com/n8design/htwoo/commit/d39af19f678e330f41204162f81c1af0f1fa8b6a))
* **HTML:** Refactored Quick Links <div> to <article> ([13d159b](https://github.com/n8design/htwoo/commit/13d159bb68c44f8d52a9f5af66356bcc257ce438))
* htwoo.min.css ([11b13a3](https://github.com/n8design/htwoo/commit/11b13a359470eb622516d28af744c7fe0a69873e))
* **JS:** Fixes removal of empty groups from drop down ([95a6188](https://github.com/n8design/htwoo/commit/95a6188fa440557d54297af12517214d25249462))
* **JS:** Fixing open menu issue on hoo-select drop downs ([6db61b8](https://github.com/n8design/htwoo/commit/6db61b8df69a427ecf51e5935e5faea2981626d9))
* **js:** hoo-nav accessiblity behaviour update ([93aab90](https://github.com/n8design/htwoo/commit/93aab908954d310d0101ce90a5621998eac7854d))
* mispelling in script file ([124b247](https://github.com/n8design/htwoo/commit/124b24790611a9f73e22dcaf90d124a416975ffb))
* molecules-nav - update to use <menu> instead of <ul> ([09fe451](https://github.com/n8design/htwoo/commit/09fe451e428188955a4b125e4b0981b23a6dc928))
* mtag-label ([9f6112a](https://github.com/n8design/htwoo/commit/9f6112a46bebf550a360923f0c9a11fb89f2525a))
* Oveflow Button Flyout data-binding ([0183741](https://github.com/n8design/htwoo/commit/01837414092b9821521077da7f665cd94b3ae485))
* padding issues ([c8b72ab](https://github.com/n8design/htwoo/commit/c8b72ab6b3cdf2f722fd539179de3615c5a97ff0))
* pnp-search-grid CanvasVerticalSection ([2e9d5e0](https://github.com/n8design/htwoo/commit/2e9d5e0f8c8f4a66385e76422a0f8b7db8cd968d))
* pre-start script added for plugin-design ([859cfb1](https://github.com/n8design/htwoo/commit/859cfb12c94f2f522e461c8c814988c84158902e))
* refactoring of form ([ab272b0](https://github.com/n8design/htwoo/commit/ab272b09de3819a5023d9f676ce634ef252a6c41))
* refactoring of form ([346c8cd](https://github.com/n8design/htwoo/commit/346c8cd7054d191b2ef5246e3fbb3e54c0f1a563))
* relative path issue in SPFx ([607fd38](https://github.com/n8design/htwoo/commit/607fd38cd4d6996df36610db46f3a62d309021ac))
* remove debug message ([2fc80d3](https://github.com/n8design/htwoo/commit/2fc80d35146f97054469211a9366a9e92486f596))
* remove legacy support for IE ([0943dc6](https://github.com/n8design/htwoo/commit/0943dc64cb077ae8c4d61acb8d515ea91122ebcf))
* remove mandatory href from quicklinks ([8fb7563](https://github.com/n8design/htwoo/commit/8fb7563cec73e3b1da6288e3f40e7a55a842fbe6))
* removes -webkit-details-marker ([ba9dabc](https://github.com/n8design/htwoo/commit/ba9dabc5b07bd44eabb163c0410a0cb29e8dcbf0))
* Search Icon background updated ([40112d1](https://github.com/n8design/htwoo/commit/40112d10a9329967e2aa3cd59b278339d14cf702))
* task update to add images to pl library ([ffcbd7b](https://github.com/n8design/htwoo/commit/ffcbd7bb53e7fec47f21b80de8bab5b7ffcd60df))
* Teams Splash Screen - new data structure ([1456407](https://github.com/n8design/htwoo/commit/1456407f756d435fe7de012fcb9a94453e190618))
* theme switcher ([9d770f5](https://github.com/n8design/htwoo/commit/9d770f5e80edd5ce82511ba079dda023c67e0f0c))
* theme switcher ([4abc2a1](https://github.com/n8design/htwoo/commit/4abc2a1b331ab008e113473c6e8a0bcf818b9dca))
* update component in htwoo-core ([2b215d9](https://github.com/n8design/htwoo/commit/2b215d9bd17f0fddc8412fe356c031e8d8ffac06))
* Update icon names ([66509a6](https://github.com/n8design/htwoo/commit/66509a6f6f83cc1d58641c40d2a66b2f6da1ae17))
* update molecule-card-image to <figure> ([db32a9a](https://github.com/n8design/htwoo/commit/db32a9a2797096e2496427790edb4f97e5f7bdca))


### Features

* [CSS] Statusbar / Message Bar added ([10fdb67](https://github.com/n8design/htwoo/commit/10fdb67733cf74b948ecd113ec0b9f646c6265d6))
* [HTML] Dialog as bottom bar ([a37245f](https://github.com/n8design/htwoo/commit/a37245fe9b3ff45c7516b1a52884d55ab45bbab6))
* [HTML] Dialog as top bar ([5f96dcc](https://github.com/n8design/htwoo/commit/5f96dcc62a223163d16bd01a85311eb6a8c01c63))
* [HTML] iFrame web parts added ([586b0f6](https://github.com/n8design/htwoo/commit/586b0f66ac18a7297e8327e7909467461871ef06))
* [HTML] Statusbar / Message Bar added ([e3b875a](https://github.com/n8design/htwoo/commit/e3b875a4a043ba77d7a9092c2bbd59af2e61a132))
* Added <h1> title to rendered pages ([6ced6d4](https://github.com/n8design/htwoo/commit/6ced6d47c3bf46c7d24bff5f6250050d2700fca6))
* Added avatar showcase ([191ca4d](https://github.com/n8design/htwoo/commit/191ca4d585b0cdecc9f6512109adc4f23d5767c3))
* added pivot bar tester ([46d60cc](https://github.com/n8design/htwoo/commit/46d60ccc802fc3f74e8beb907aa2dd1086eef796))
* **alpha:** Code for input masking added. currently early alpha version just for testing for now ([142a448](https://github.com/n8design/htwoo/commit/142a4485e4e05f6fb72c6016050a547a243fbd81))
* **Assets:** Media player assets added ([0005e7a](https://github.com/n8design/htwoo/commit/0005e7a091dcead8f7618d808f1aeccd81e7f00c))
* **Core:** Handlebars `dynamicPartial` funtion added to core functionality ([2928577](https://github.com/n8design/htwoo/commit/29285779e803e2aa8a52f78aaaca5bbf6112df5b))
* CSS - make date and time picker icon same between Chrome and Edge ([0d1567d](https://github.com/n8design/htwoo/commit/0d1567d3a98955c05ae88863d244cc79509a125a))
* **CSS:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link styling ([a92c50a](https://github.com/n8design/htwoo/commit/a92c50a2d8a21ea6e0fe318c2846af734d42fcde))
* **css:** Added styles for form field, input description and validation message ([298dba8](https://github.com/n8design/htwoo/commit/298dba83405e5f8a956ff1e1b4b9de2240caeaa0))
* **CSS:** Mediaplayer CSS ([99f7504](https://github.com/n8design/htwoo/commit/99f7504c8f00c676efc23bc1e962adb3c7951ac5))
* **CSS:** Readonly styles added for input fields ([f76ced9](https://github.com/n8design/htwoo/commit/f76ced95276e635ddfc678cced21ac9c5b630854))
* **CSS:** readonly styles for .hoo-input-time and .hoo-input-date ([b3d6a21](https://github.com/n8design/htwoo/commit/b3d6a2118efb2e2f16a9ab4d3e889a23c933b3dc))
* **CSS:** Update for quick link styles ([6dfe80c](https://github.com/n8design/htwoo/commit/6dfe80c4393aeb4f393aafd65b98fdf35f746fb4))
* **CSS:** Updated vertical nav to use CSS variables ([66bc5b8](https://github.com/n8design/htwoo/commit/66bc5b8faa0ab39386f6a33784b56d199f9fdd3e))
* **DATA:** Media player default data added ([a463201](https://github.com/n8design/htwoo/commit/a46320145954be72594949a9de5903efba089568))
* **data:** Update json properties for label, input, description and error message ([34a144d](https://github.com/n8design/htwoo/commit/34a144da9e7b73fde6def7f3ec7326c4f1e3b9f7))
* **demo:** Select mentu with grouped entries ([7b57f6a](https://github.com/n8design/htwoo/commit/7b57f6abd289dafd388398ead23426a29c5c48a2))
* **fieldset:** HTML fieldset support added - style modifier includes default, no-outline and raised ([46e4ad3](https://github.com/n8design/htwoo/commit/46e4ad3e778ec3ad2032c0450ada9dd6003195ba))
* Fluent UI / hTWOo UI icon tool finder and downloader added ([01a8834](https://github.com/n8design/htwoo/commit/01a88346691170e8b22a8679341fe1e5ec1d7103))
* **HTML:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link ([646b5aa](https://github.com/n8design/htwoo/commit/646b5aae76e3ad6aa5f47fb373f9c43291db9c11))
* **HTML:** Added input description and validation message ([604a686](https://github.com/n8design/htwoo/commit/604a686fb2bfa1f3def3d482b51d233c43b76af0))
* **HTML:** Added Molecule for Vimeo Player ([d4f8d9a](https://github.com/n8design/htwoo/commit/d4f8d9a678d0b772ed59b396320143b42351f83c))
* **HTML:** Atoms text-area added ([2073dd1](https://github.com/n8design/htwoo/commit/2073dd163d64128073de0834293abecd9729340d))
* **HTML:** Facility management - New Form ([0353bfc](https://github.com/n8design/htwoo/commit/0353bfcb09e8d4be92d6733338e231d8487c543a))
* **HTML:** HTML legend element support added ([53c70d4](https://github.com/n8design/htwoo/commit/53c70d49b5cd9300326e6fecbd06cb2536d1237a))
* **HTML:** Icon button with menu added ([59aea91](https://github.com/n8design/htwoo/commit/59aea91fcc8e54097c0b56cbaf8be996c04ef630))
* **HTML:** input[type="file"] support added, inclusive drag and drop files ([146f96a](https://github.com/n8design/htwoo/commit/146f96a555d6a194fdd657d363fc47b7f7a18099))
* **HTML:** Molecule form field added ([db548bd](https://github.com/n8design/htwoo/commit/db548bd86af56cfd718b1268444ae25a1f4b1e75))
* **hTML:** New Quick Link styles added: ([3b6380e](https://github.com/n8design/htwoo/commit/3b6380ef4218726fedb40948b2fef6f8e7819801))
* **HTML:** Organism for Viemo Video player added ([60ac856](https://github.com/n8design/htwoo/commit/60ac856e26b9b4ee9efb117608e3dc9adfab27da))
* **HTML:** Quick Links styles for tiles and grid layouts added ([a8cc295](https://github.com/n8design/htwoo/commit/a8cc295b6159bde4b692b7e07841b10d53296900))
* **HTML:** Video Player molecules added ([cbe34db](https://github.com/n8design/htwoo/commit/cbe34db63106ef48a242d2b9d5bd3d689ae2a7fc))
* **HTML:** Video Player organisms added ([9fc969c](https://github.com/n8design/htwoo/commit/9fc969ce1d893a522b92acae45069e0c1b76ad1a))
* hTWOo npm workspace configuration added ([90852ba](https://github.com/n8design/htwoo/commit/90852baf104ce023ba72eeaf24d513ae156b1ca1))
* **htwoo-core:** enhance build pipeline and configuration ([37aa55e](https://github.com/n8design/htwoo/commit/37aa55edd08c9af5490886bedcb9b0459a40761b))
* **htwoo-core:** implement comprehensive Nx-integrated changelog system ([f9d266d](https://github.com/n8design/htwoo/commit/f9d266d4057aeceef9529c9465f46c3537a26561))
* Icon Finder annotation added ([d9102d1](https://github.com/n8design/htwoo/commit/d9102d1044423967d9e14ae92b4e3ef80ca03b4b))
* Icon Search added ([a9aa968](https://github.com/n8design/htwoo/commit/a9aa968a2fc4f7dd9f4b1b017a34b2f577822faa))
* implement comprehensive Nx monorepo build pipeline ([a8786b7](https://github.com/n8design/htwoo/commit/a8786b724e76d57556eec630e5cfae28e274c412))
* implement comprehensive version synchronization and release management system ([c5b17d2](https://github.com/n8design/htwoo/commit/c5b17d2e412ea4ca84482bb180c8999b8b545c01))
* Implementation of auto-generated changelog ([7727048](https://github.com/n8design/htwoo/commit/77270488f2adfa886d927f889de84af0feb9920d))
* Implementation on Quick Links, Quick Links Grid and PnP Search Grid ([93c9ef7](https://github.com/n8design/htwoo/commit/93c9ef7e60493a3a497ae2a42be139602174c5de))
* input color fix ([664e76e](https://github.com/n8design/htwoo/commit/664e76e9689c09a3776db676041e6bde75ec8650))
* Make input field, label, description and validation message connectable via ids ([2c4be98](https://github.com/n8design/htwoo/commit/2c4be9823b12eee89af5f929d140af91e674bb36))
* Month, Week, Date / Time local added ([9ae6f3f](https://github.com/n8design/htwoo/commit/9ae6f3fca022a8cd627001a41b47b47c2d86e7d0))
* No-code accodrion added ([5c2347f](https://github.com/n8design/htwoo/commit/5c2347ff2fb2582c99b541eae9ec78230bc4440f))
* Password, phone, email and URL text fields added ([51edf7e](https://github.com/n8design/htwoo/commit/51edf7e328a8579d0bb5823f53e7af5c134b4167))
* Pattern Labs - added random number generator ([d6e88b4](https://github.com/n8design/htwoo/commit/d6e88b44d5b251396c106c9cf2fde02047ebdb64))
* Tooltips added ([0764f24](https://github.com/n8design/htwoo/commit/0764f24bc8662905b8db545ded70637ff8d471b0))
* Update core dialog component ([56fe83a](https://github.com/n8design/htwoo/commit/56fe83ad338781d424f33706ccb59be27797254e))
* Update design for valiadation and description ([6e0cbd1](https://github.com/n8design/htwoo/commit/6e0cbd19f441d851d0a9d79ab9c92188e3018382))


### Performance Improvements

* Updated to latest htwoo-core dependencies ([e5106cc](https://github.com/n8design/htwoo/commit/e5106cc3b19b515ebe0bd49fe3f21fd1b2a76ba1))



# 2.7.0 (2025-06-09)


### Bug Fixes

* [@use](https://github.com/use) and [@forward](https://github.com/forward) use ([71519b7](https://github.com/n8design/htwoo/commit/71519b781bd17230968f5e739c0a03413da7233d))
* [CSS] change button behaviour from flex to inline-flex. ([79355db](https://github.com/n8design/htwoo/commit/79355db056b244afeeeb65d42532300af45825a8))
* [CSS] fixes grow input-text of searchbox in flex-boxes ([d89680e](https://github.com/n8design/htwoo/commit/d89680e8312444e984b7c2302435b7a9f56344e5))
* [CSS] fixing color asignments ([94dd8a6](https://github.com/n8design/htwoo/commit/94dd8a6f12cce6942b963e96ab2011b61efeac99))
* [CSS] overflow issues on select drop-down boxes ([407f1d6](https://github.com/n8design/htwoo/commit/407f1d648d6c28bb6e53d82b0cc43aa714ebd130))
* [CSS] Update minor style bugs ([dd1edfd](https://github.com/n8design/htwoo/commit/dd1edfdc4e4c1e76abd4762a53b7f5ff38742df9))
* [misc] update close button for dialog ([43c1504](https://github.com/n8design/htwoo/commit/43c1504a90751026ec17f525b0ae3bcf0df6c502))
* [WAI-ARIA] added hidden-visually global style ([2f845f2](https://github.com/n8design/htwoo/commit/2f845f2af9ebbe3a80d31be4f0bb30c709ece5f5))
* [wai-aria] removed role menu from <menu> ([2e36c1b](https://github.com/n8design/htwoo/commit/2e36c1beec1d95aebd5d4b7ca00f6dcf6b492aa5))
* added images for htwoo-patterns ([c4b774e](https://github.com/n8design/htwoo/commit/c4b774e051fa3af0659aee752113109429a5030b))
* Additional update to issue 104 ([bd459a4](https://github.com/n8design/htwoo/commit/bd459a47b9f71781d9e8803715e725aaf14a971e))
* Avatar, Presences and Persona Status ([a0dbbdd](https://github.com/n8design/htwoo/commit/a0dbbdd760c0a18586cbcc6f31e8f8a11d9bfaad))
* blank npm start behaviour when launched for development from htwoo/htwoo-core ([db09819](https://github.com/n8design/htwoo/commit/db09819b9921ea64360a3c831135900683ce42d2))
* border outline styles for dialogs ([0362d36](https://github.com/n8design/htwoo/commit/0362d36af07c370ec7393e29e55eee73b9b887c6))
* card-grid and card-grid-html ([e721864](https://github.com/n8design/htwoo/commit/e72186444bb10e1e672c529ebfe959db877bec5e))
* Changes in mixing height to use lh (lineheight) unit instead of rem based height ([43702fa](https://github.com/n8design/htwoo/commit/43702fa1223f058d0f0a666376d39025e2447a92))
* color order of buttons and buttons-primary ([ace33d7](https://github.com/n8design/htwoo/commit/ace33d7cb6533ee88e2ceb433e8eef534d49fbbe))
* **config:** replaced gulp with custom ice-build ([356fd7a](https://github.com/n8design/htwoo/commit/356fd7a0ea8dc8ae6430bac9ea5c226d37731bd9))
* ContextMenu and CommandButton Data binding ([1844fce](https://github.com/n8design/htwoo/commit/1844fce3a1301fb97bc3bf6162d4303a10467e51))
* CSS - Update font size for checkbox and radio button label ([fa17d9f](https://github.com/n8design/htwoo/commit/fa17d9f2ed9a4a05f7f9af8a5000aae5c7deed11))
* CSS Height and Width tweak of input datea and time ([e36eaab](https://github.com/n8design/htwoo/commit/e36eaab0397a6fc04438ff178ea157a363d3acfa))
* **CSS:** [#114](https://github.com/n8design/htwoo/issues/114) Style update to support 5 levels of depth ([c792d1c](https://github.com/n8design/htwoo/commit/c792d1c784a956273cc3a7b80f2ca7b7dca4a9b4))
* **CSS:** [#117](https://github.com/n8design/htwoo/issues/117) transparent border over command bar removed ([38be681](https://github.com/n8design/htwoo/commit/38be681f89d894bfd1dd4bc0bdbd045b5567c506))
* **css:** [#124](https://github.com/n8design/htwoo/issues/124) Updated width on cmdbar overflow ([4c00657](https://github.com/n8design/htwoo/commit/4c00657f31ef39530aeab175e5b968823d75f8a0))
* **css:** [#125](https://github.com/n8design/htwoo/issues/125) - Updated font-weight on table headers ([07ba1f7](https://github.com/n8design/htwoo/commit/07ba1f71d3e6db65411b82b7efc7894caddbfa3c))
* **CSS:** [#129](https://github.com/n8design/htwoo/issues/129) added dark mode support for dialogs and input fields ([7bf9c33](https://github.com/n8design/htwoo/commit/7bf9c33f01ad18db0c5d541a23eb67c9d404b5d6))
* **CSS:** [#130](https://github.com/n8design/htwoo/issues/130) fix hover styles for vertical nav ([e87c368](https://github.com/n8design/htwoo/commit/e87c368b06fbec744e105988ced867f66f74e540))
* **CSS:** [#131](https://github.com/n8design/htwoo/issues/131) Update to hover behaviour when radio button and checkbox is disabled ([84447d2](https://github.com/n8design/htwoo/commit/84447d2a63b56439f942363134602c3e2b74474f))
* **css:** [#132](https://github.com/n8design/htwoo/issues/132) - Search box icon misalignment ([65a7853](https://github.com/n8design/htwoo/commit/65a78535ad3a3c44ba7d7063e3863d9970e8714b))
* **CSS:** [#134](https://github.com/n8design/htwoo/issues/134) style update on load indicator ([acb35fe](https://github.com/n8design/htwoo/commit/acb35fe2c2d6e1fcd678fca26ec2871a31467923))
* **css:** [#137](https://github.com/n8design/htwoo/issues/137) Add min-height to hoo-meta-list ([9770e26](https://github.com/n8design/htwoo/commit/9770e26cb91bc92c55ec83f28581296bc9628162))
* **CSS:** [#140](https://github.com/n8design/htwoo/issues/140) fix wrong font on buttons ([19ca4d4](https://github.com/n8design/htwoo/commit/19ca4d498458b53b8637679eb748048165f5b38e))
* **CSS:** [#141](https://github.com/n8design/htwoo/issues/141) disabled button flyout style ([452beae](https://github.com/n8design/htwoo/commit/452beae483f29199e65c942d7a55cc0ccb84313d))
* **CSS:** [#151](https://github.com/n8design/htwoo/issues/151) Color update on hover and documentation ([674e943](https://github.com/n8design/htwoo/commit/674e94326a211760b1dfc5069a3fe1b3e0f6cc06))
* **CSS:** [#92](https://github.com/n8design/htwoo/issues/92) Limit dialog to be not larger than the max viewport height and width of 100% ([f587a22](https://github.com/n8design/htwoo/commit/f587a227cd7a2c39011d1647b72afa195ac251f9))
* **css:** atoms-select-dropdown fixing sticky position overflow sizing ([805ed00](https://github.com/n8design/htwoo/commit/805ed006ca7d0fd68a1c722717cd3f351b79d5c8))
* **CSS:** Designtoken update for molecules-nav ([bd824f7](https://github.com/n8design/htwoo/commit/bd824f77c1d959b337b70378815ddf68efe18a8c))
* **CSS:** Fix extend issue for SharePoint Framework ([072ec48](https://github.com/n8design/htwoo/commit/072ec48084145d8402167ceb97edfaff02adbf6c))
* **CSS:** Fix overflow option on drop down ([6305ffd](https://github.com/n8design/htwoo/commit/6305ffdacdefefafbd90d087128927ab86ba5fad))
* **CSS:** fixes [#145](https://github.com/n8design/htwoo/issues/145) - Added disabled styles for various different buttons ([ee47a76](https://github.com/n8design/htwoo/commit/ee47a769e11d247f4cabd234a4a4da51183cfd38))
* **CSS:** fixes [#157](https://github.com/n8design/htwoo/issues/157) - Upate style for error oand descriptuon ([8e1206c](https://github.com/n8design/htwoo/commit/8e1206cde7806e03f26007ed5b2b7403c0a96267))
* **CSS:** Fixes padding jumping on focus within on number fields ([82b7a37](https://github.com/n8design/htwoo/commit/82b7a374d165238a7c672d9c408d618068f2c014))
* **css:** Height and widht handling optimisation for mobile dialogs ([023759d](https://github.com/n8design/htwoo/commit/023759d0458b03732fece8524c51bc959e64c79a))
* **CSS:** hoo-dialog block content height ([17fdee8](https://github.com/n8design/htwoo/commit/17fdee871f47ea5bb8a9735d1a3aa29da3d66688))
* **CSS:** hoo-nav style fixing ([b9d9035](https://github.com/n8design/htwoo/commit/b9d90358f46cb168141a7bd736089c492a0ff7d0))
* **CSS:** Image resizing in quick links ([ae89688](https://github.com/n8design/htwoo/commit/ae896880c8527bbc2b925d59e394ecb17d4eb559))
* **CSS:** Image resizing in quick links ([2db432d](https://github.com/n8design/htwoo/commit/2db432dc7ab017a1a182b1ee93d2dae0def3fc91))
* **css:** max-height on dialog box fixed ([0079eea](https://github.com/n8design/htwoo/commit/0079eea812e49ddc8d0bff8f63c5d8f4fa494d19))
* **CSS:** Optimisation Quicklinks responsive behavior ([b58dd49](https://github.com/n8design/htwoo/commit/b58dd4951173c0890b4d515ea17aaf31ae8ed5b4))
* **CSS:** Overflow issue in select drop down ([8eba646](https://github.com/n8design/htwoo/commit/8eba646889a2b842db5986cdc604a7241b153803))
* **CSS:** Prevent input fields in hoo-field to grow 100%; ([6ab621e](https://github.com/n8design/htwoo/commit/6ab621eacb879ed68aabc7251935ea89b0088e2a))
* **CSS:** Refactoring specificity on input styles ([3980657](https://github.com/n8design/htwoo/commit/3980657307d1203c04ee101fdff227059fcbb9c1))
* Data restructure card footer and minor style tweaks ([2e23820](https://github.com/n8design/htwoo/commit/2e23820ff23bb547ad5fd0a54199590e5fb6e386))
* Data structure avatars - Added htwoo-avatar.json ([de53995](https://github.com/n8design/htwoo/commit/de53995aac7f5444edb8632b4308931a6b8c58fd))
* data-binding for Teams Splash cards under templates and pages ([69ba892](https://github.com/n8design/htwoo/commit/69ba892b315a838a206a5834285c5064db76101f))
* **data:** changed select options to be alphabetically sorted ([3112afe](https://github.com/n8design/htwoo/commit/3112afe14d9f6742e4f218cf4dc8ee584fbdcf36))
* dialog button icon update ([a9c2300](https://github.com/n8design/htwoo/commit/a9c2300cb2801c170f8caccef333b70681a58b5b))
* Doc - Update on invalid fields ([3463c8d](https://github.com/n8design/htwoo/commit/3463c8da85d927e5f1766fe60b49807eeea3fb03))
* **docs:** fixes partially the atoms-select data model ([91cbc3c](https://github.com/n8design/htwoo/commit/91cbc3cd3097ded3c4a0df527064bfa0a286adbb))
* document card grid ([b6da44f](https://github.com/n8design/htwoo/commit/b6da44f630e9dd895f968f65b42f5fd378df7a0b))
* Facepile update new structure ([872d0ee](https://github.com/n8design/htwoo/commit/872d0ee9b96d81be83c3bfc7af2809c89043986b))
* fix aria-current value from "true" to "page" ([89f1fff](https://github.com/n8design/htwoo/commit/89f1fffb2fcf5d8e36bfb837a9a07ece132990af))
* Fixed references ([463b44e](https://github.com/n8design/htwoo/commit/463b44e85240a0312146b659dc2371cb91b2ef7c))
* Fixes getId and lastId handlebar helper function ([3d35efd](https://github.com/n8design/htwoo/commit/3d35efd01965efaa975f6ff4187c6ec34967b983))
* guicklinks grid media queries fixed ([95c62d0](https://github.com/n8design/htwoo/commit/95c62d00370388c960c7557857eedab4fc812b13))
* **hbs:** Fixed check for getLasId ([2d50e6e](https://github.com/n8design/htwoo/commit/2d50e6ed3cc3634f6a762618e5eae071ed7f8111))
* hoo-icon - removed 100% height/width ([eb2677d](https://github.com/n8design/htwoo/commit/eb2677de9a42a8bf8c8bf4c483b342bff4f8ed80))
* hoo-input-text - line-height adjusted ([18caea9](https://github.com/n8design/htwoo/commit/18caea92446830b2f32623b85c82a73778d0d698))
* **HTML,SVG:** Added <title> field to label svg icons properly ([8becca5](https://github.com/n8design/htwoo/commit/8becca5aaf52a5ac64008e9aed740cd9e20ce47b))
* **HTML:** [#114](https://github.com/n8design/htwoo/issues/114) Current vertial navigation now support up to five levels of depth ([9b8cf0d](https://github.com/n8design/htwoo/commit/9b8cf0d979d69cd719242b3cade9379aa3213771))
* **html:** [#123](https://github.com/n8design/htwoo/issues/123) revert back from menu to regular div and added additional role ([ca034c6](https://github.com/n8design/htwoo/commit/ca034c64586f5da2e42daca30497c75b8bf3e5a7))
* **HTML:** Added dynamic types to prefix and suffixed inputs ([ba3d5f0](https://github.com/n8design/htwoo/commit/ba3d5f0c18cdf3c61a19d175650752ca1958c14a))
* **HTML:** Allow to pass HTML code to the label of radio Buttons and checkbox Button to allow passing in for example <abbr/> abbrivation tags ([ba04156](https://github.com/n8design/htwoo/commit/ba041569326cff588bd17fd6e50e5412c7989d29))
* **HTML:** Allow to pass html markup into field description ([2b244b5](https://github.com/n8design/htwoo/commit/2b244b5e3fcf7245ce667cdda3e6f6681ccf74fd))
* **HTML:** atom-icon-button added to close message bar dialogs ([7f17717](https://github.com/n8design/htwoo/commit/7f17717bc95d8590903fbf6080710e74406ca3f4))
* **HTML:** Breadcrumb aria label added ([a294132](https://github.com/n8design/htwoo/commit/a294132f7c29d353afcd92bb5d69f5fab7d90513))
* **html:** Changed select drop down and group ([d00b664](https://github.com/n8design/htwoo/commit/d00b66445d5a51bd054a30a1ba354b173dd0e5dd))
* **HTML:** Cleanup of atoms-select to remove unused code ([d39af19](https://github.com/n8design/htwoo/commit/d39af19f678e330f41204162f81c1af0f1fa8b6a))
* **HTML:** Refactored Quick Links <div> to <article> ([13d159b](https://github.com/n8design/htwoo/commit/13d159bb68c44f8d52a9f5af66356bcc257ce438))
* htwoo.min.css ([11b13a3](https://github.com/n8design/htwoo/commit/11b13a359470eb622516d28af744c7fe0a69873e))
* **JS:** Fixes removal of empty groups from drop down ([95a6188](https://github.com/n8design/htwoo/commit/95a6188fa440557d54297af12517214d25249462))
* **JS:** Fixing open menu issue on hoo-select drop downs ([6db61b8](https://github.com/n8design/htwoo/commit/6db61b8df69a427ecf51e5935e5faea2981626d9))
* **js:** hoo-nav accessiblity behaviour update ([93aab90](https://github.com/n8design/htwoo/commit/93aab908954d310d0101ce90a5621998eac7854d))
* mispelling in script file ([124b247](https://github.com/n8design/htwoo/commit/124b24790611a9f73e22dcaf90d124a416975ffb))
* molecules-nav - update to use <menu> instead of <ul> ([09fe451](https://github.com/n8design/htwoo/commit/09fe451e428188955a4b125e4b0981b23a6dc928))
* mtag-label ([9f6112a](https://github.com/n8design/htwoo/commit/9f6112a46bebf550a360923f0c9a11fb89f2525a))
* Oveflow Button Flyout data-binding ([0183741](https://github.com/n8design/htwoo/commit/01837414092b9821521077da7f665cd94b3ae485))
* padding issues ([c8b72ab](https://github.com/n8design/htwoo/commit/c8b72ab6b3cdf2f722fd539179de3615c5a97ff0))
* pnp-search-grid CanvasVerticalSection ([2e9d5e0](https://github.com/n8design/htwoo/commit/2e9d5e0f8c8f4a66385e76422a0f8b7db8cd968d))
* pre-start script added for plugin-design ([859cfb1](https://github.com/n8design/htwoo/commit/859cfb12c94f2f522e461c8c814988c84158902e))
* refactoring of form ([ab272b0](https://github.com/n8design/htwoo/commit/ab272b09de3819a5023d9f676ce634ef252a6c41))
* refactoring of form ([346c8cd](https://github.com/n8design/htwoo/commit/346c8cd7054d191b2ef5246e3fbb3e54c0f1a563))
* relative path issue in SPFx ([607fd38](https://github.com/n8design/htwoo/commit/607fd38cd4d6996df36610db46f3a62d309021ac))
* remove debug message ([2fc80d3](https://github.com/n8design/htwoo/commit/2fc80d35146f97054469211a9366a9e92486f596))
* remove legacy support for IE ([0943dc6](https://github.com/n8design/htwoo/commit/0943dc64cb077ae8c4d61acb8d515ea91122ebcf))
* remove mandatory href from quicklinks ([8fb7563](https://github.com/n8design/htwoo/commit/8fb7563cec73e3b1da6288e3f40e7a55a842fbe6))
* removes -webkit-details-marker ([ba9dabc](https://github.com/n8design/htwoo/commit/ba9dabc5b07bd44eabb163c0410a0cb29e8dcbf0))
* Search Icon background updated ([40112d1](https://github.com/n8design/htwoo/commit/40112d10a9329967e2aa3cd59b278339d14cf702))
* task update to add images to pl library ([ffcbd7b](https://github.com/n8design/htwoo/commit/ffcbd7bb53e7fec47f21b80de8bab5b7ffcd60df))
* Teams Splash Screen - new data structure ([1456407](https://github.com/n8design/htwoo/commit/1456407f756d435fe7de012fcb9a94453e190618))
* theme switcher ([9d770f5](https://github.com/n8design/htwoo/commit/9d770f5e80edd5ce82511ba079dda023c67e0f0c))
* theme switcher ([4abc2a1](https://github.com/n8design/htwoo/commit/4abc2a1b331ab008e113473c6e8a0bcf818b9dca))
* update component in htwoo-core ([2b215d9](https://github.com/n8design/htwoo/commit/2b215d9bd17f0fddc8412fe356c031e8d8ffac06))
* Update icon names ([66509a6](https://github.com/n8design/htwoo/commit/66509a6f6f83cc1d58641c40d2a66b2f6da1ae17))
* update molecule-card-image to <figure> ([db32a9a](https://github.com/n8design/htwoo/commit/db32a9a2797096e2496427790edb4f97e5f7bdca))


### Features

* [CSS] Statusbar / Message Bar added ([10fdb67](https://github.com/n8design/htwoo/commit/10fdb67733cf74b948ecd113ec0b9f646c6265d6))
* [HTML] Dialog as bottom bar ([a37245f](https://github.com/n8design/htwoo/commit/a37245fe9b3ff45c7516b1a52884d55ab45bbab6))
* [HTML] Dialog as top bar ([5f96dcc](https://github.com/n8design/htwoo/commit/5f96dcc62a223163d16bd01a85311eb6a8c01c63))
* [HTML] iFrame web parts added ([586b0f6](https://github.com/n8design/htwoo/commit/586b0f66ac18a7297e8327e7909467461871ef06))
* [HTML] Statusbar / Message Bar added ([e3b875a](https://github.com/n8design/htwoo/commit/e3b875a4a043ba77d7a9092c2bbd59af2e61a132))
* Added <h1> title to rendered pages ([6ced6d4](https://github.com/n8design/htwoo/commit/6ced6d47c3bf46c7d24bff5f6250050d2700fca6))
* Added avatar showcase ([191ca4d](https://github.com/n8design/htwoo/commit/191ca4d585b0cdecc9f6512109adc4f23d5767c3))
* added pivot bar tester ([46d60cc](https://github.com/n8design/htwoo/commit/46d60ccc802fc3f74e8beb907aa2dd1086eef796))
* **alpha:** Code for input masking added. currently early alpha version just for testing for now ([142a448](https://github.com/n8design/htwoo/commit/142a4485e4e05f6fb72c6016050a547a243fbd81))
* **Assets:** Media player assets added ([0005e7a](https://github.com/n8design/htwoo/commit/0005e7a091dcead8f7618d808f1aeccd81e7f00c))
* **Core:** Handlebars `dynamicPartial` funtion added to core functionality ([2928577](https://github.com/n8design/htwoo/commit/29285779e803e2aa8a52f78aaaca5bbf6112df5b))
* CSS - make date and time picker icon same between Chrome and Edge ([0d1567d](https://github.com/n8design/htwoo/commit/0d1567d3a98955c05ae88863d244cc79509a125a))
* **CSS:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link styling ([a92c50a](https://github.com/n8design/htwoo/commit/a92c50a2d8a21ea6e0fe318c2846af734d42fcde))
* **css:** Added styles for form field, input description and validation message ([298dba8](https://github.com/n8design/htwoo/commit/298dba83405e5f8a956ff1e1b4b9de2240caeaa0))
* **CSS:** Mediaplayer CSS ([99f7504](https://github.com/n8design/htwoo/commit/99f7504c8f00c676efc23bc1e962adb3c7951ac5))
* **CSS:** Readonly styles added for input fields ([f76ced9](https://github.com/n8design/htwoo/commit/f76ced95276e635ddfc678cced21ac9c5b630854))
* **CSS:** readonly styles for .hoo-input-time and .hoo-input-date ([b3d6a21](https://github.com/n8design/htwoo/commit/b3d6a2118efb2e2f16a9ab4d3e889a23c933b3dc))
* **CSS:** Update for quick link styles ([6dfe80c](https://github.com/n8design/htwoo/commit/6dfe80c4393aeb4f393aafd65b98fdf35f746fb4))
* **CSS:** Updated vertical nav to use CSS variables ([66bc5b8](https://github.com/n8design/htwoo/commit/66bc5b8faa0ab39386f6a33784b56d199f9fdd3e))
* **DATA:** Media player default data added ([a463201](https://github.com/n8design/htwoo/commit/a46320145954be72594949a9de5903efba089568))
* **data:** Update json properties for label, input, description and error message ([34a144d](https://github.com/n8design/htwoo/commit/34a144da9e7b73fde6def7f3ec7326c4f1e3b9f7))
* **demo:** Select mentu with grouped entries ([7b57f6a](https://github.com/n8design/htwoo/commit/7b57f6abd289dafd388398ead23426a29c5c48a2))
* **fieldset:** HTML fieldset support added - style modifier includes default, no-outline and raised ([46e4ad3](https://github.com/n8design/htwoo/commit/46e4ad3e778ec3ad2032c0450ada9dd6003195ba))
* Fluent UI / hTWOo UI icon tool finder and downloader added ([01a8834](https://github.com/n8design/htwoo/commit/01a88346691170e8b22a8679341fe1e5ec1d7103))
* **HTML:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link ([646b5aa](https://github.com/n8design/htwoo/commit/646b5aae76e3ad6aa5f47fb373f9c43291db9c11))
* **HTML:** Added input description and validation message ([604a686](https://github.com/n8design/htwoo/commit/604a686fb2bfa1f3def3d482b51d233c43b76af0))
* **HTML:** Added Molecule for Vimeo Player ([d4f8d9a](https://github.com/n8design/htwoo/commit/d4f8d9a678d0b772ed59b396320143b42351f83c))
* **HTML:** Atoms text-area added ([2073dd1](https://github.com/n8design/htwoo/commit/2073dd163d64128073de0834293abecd9729340d))
* **HTML:** Facility management - New Form ([0353bfc](https://github.com/n8design/htwoo/commit/0353bfcb09e8d4be92d6733338e231d8487c543a))
* **HTML:** HTML legend element support added ([53c70d4](https://github.com/n8design/htwoo/commit/53c70d49b5cd9300326e6fecbd06cb2536d1237a))
* **HTML:** Icon button with menu added ([59aea91](https://github.com/n8design/htwoo/commit/59aea91fcc8e54097c0b56cbaf8be996c04ef630))
* **HTML:** input[type="file"] support added, inclusive drag and drop files ([146f96a](https://github.com/n8design/htwoo/commit/146f96a555d6a194fdd657d363fc47b7f7a18099))
* **HTML:** Molecule form field added ([db548bd](https://github.com/n8design/htwoo/commit/db548bd86af56cfd718b1268444ae25a1f4b1e75))
* **hTML:** New Quick Link styles added: ([3b6380e](https://github.com/n8design/htwoo/commit/3b6380ef4218726fedb40948b2fef6f8e7819801))
* **HTML:** Organism for Viemo Video player added ([60ac856](https://github.com/n8design/htwoo/commit/60ac856e26b9b4ee9efb117608e3dc9adfab27da))
* **HTML:** Quick Links styles for tiles and grid layouts added ([a8cc295](https://github.com/n8design/htwoo/commit/a8cc295b6159bde4b692b7e07841b10d53296900))
* **HTML:** Video Player molecules added ([cbe34db](https://github.com/n8design/htwoo/commit/cbe34db63106ef48a242d2b9d5bd3d689ae2a7fc))
* **HTML:** Video Player organisms added ([9fc969c](https://github.com/n8design/htwoo/commit/9fc969ce1d893a522b92acae45069e0c1b76ad1a))
* hTWOo npm workspace configuration added ([90852ba](https://github.com/n8design/htwoo/commit/90852baf104ce023ba72eeaf24d513ae156b1ca1))
* **htwoo-core:** enhance build pipeline and configuration ([37aa55e](https://github.com/n8design/htwoo/commit/37aa55edd08c9af5490886bedcb9b0459a40761b))
* Icon Finder annotation added ([d9102d1](https://github.com/n8design/htwoo/commit/d9102d1044423967d9e14ae92b4e3ef80ca03b4b))
* Icon Search added ([a9aa968](https://github.com/n8design/htwoo/commit/a9aa968a2fc4f7dd9f4b1b017a34b2f577822faa))
* implement comprehensive Nx monorepo build pipeline ([a8786b7](https://github.com/n8design/htwoo/commit/a8786b724e76d57556eec630e5cfae28e274c412))
* Implementation of auto-generated changelog ([7727048](https://github.com/n8design/htwoo/commit/77270488f2adfa886d927f889de84af0feb9920d))
* Implementation on Quick Links, Quick Links Grid and PnP Search Grid ([93c9ef7](https://github.com/n8design/htwoo/commit/93c9ef7e60493a3a497ae2a42be139602174c5de))
* input color fix ([664e76e](https://github.com/n8design/htwoo/commit/664e76e9689c09a3776db676041e6bde75ec8650))
* Make input field, label, description and validation message connectable via ids ([2c4be98](https://github.com/n8design/htwoo/commit/2c4be9823b12eee89af5f929d140af91e674bb36))
* Month, Week, Date / Time local added ([9ae6f3f](https://github.com/n8design/htwoo/commit/9ae6f3fca022a8cd627001a41b47b47c2d86e7d0))
* No-code accodrion added ([5c2347f](https://github.com/n8design/htwoo/commit/5c2347ff2fb2582c99b541eae9ec78230bc4440f))
* Password, phone, email and URL text fields added ([51edf7e](https://github.com/n8design/htwoo/commit/51edf7e328a8579d0bb5823f53e7af5c134b4167))
* Pattern Labs - added random number generator ([d6e88b4](https://github.com/n8design/htwoo/commit/d6e88b44d5b251396c106c9cf2fde02047ebdb64))
* Tooltips added ([0764f24](https://github.com/n8design/htwoo/commit/0764f24bc8662905b8db545ded70637ff8d471b0))
* Update core dialog component ([56fe83a](https://github.com/n8design/htwoo/commit/56fe83ad338781d424f33706ccb59be27797254e))
* Update design for valiadation and description ([6e0cbd1](https://github.com/n8design/htwoo/commit/6e0cbd19f441d851d0a9d79ab9c92188e3018382))


### Performance Improvements

* Updated to latest htwoo-core dependencies ([e5106cc](https://github.com/n8design/htwoo/commit/e5106cc3b19b515ebe0bd49fe3f21fd1b2a76ba1))



# 2.7.0 (2025-06-09)


### Bug Fixes

* [CSS] change button behaviour from flex to inline-flex. ([79355db](https://github.com/n8design/htwoo/commit/79355db056b244afeeeb65d42532300af45825a8))
* [CSS] fixes grow input-text of searchbox in flex-boxes ([d89680e](https://github.com/n8design/htwoo/commit/d89680e8312444e984b7c2302435b7a9f56344e5))
* [CSS] fixing color asignments ([94dd8a6](https://github.com/n8design/htwoo/commit/94dd8a6f12cce6942b963e96ab2011b61efeac99))
* [CSS] overflow issues on select drop-down boxes ([407f1d6](https://github.com/n8design/htwoo/commit/407f1d648d6c28bb6e53d82b0cc43aa714ebd130))
* [CSS] Update minor style bugs ([dd1edfd](https://github.com/n8design/htwoo/commit/dd1edfdc4e4c1e76abd4762a53b7f5ff38742df9))
* [misc] update close button for dialog ([43c1504](https://github.com/n8design/htwoo/commit/43c1504a90751026ec17f525b0ae3bcf0df6c502))
* [WAI-ARIA] added hidden-visually global style ([2f845f2](https://github.com/n8design/htwoo/commit/2f845f2af9ebbe3a80d31be4f0bb30c709ece5f5))
* [wai-aria] removed role menu from <menu> ([2e36c1b](https://github.com/n8design/htwoo/commit/2e36c1beec1d95aebd5d4b7ca00f6dcf6b492aa5))
* added images for htwoo-patterns ([c4b774e](https://github.com/n8design/htwoo/commit/c4b774e051fa3af0659aee752113109429a5030b))
* Additional update to issue 104 ([bd459a4](https://github.com/n8design/htwoo/commit/bd459a47b9f71781d9e8803715e725aaf14a971e))
* Avatar, Presences and Persona Status ([a0dbbdd](https://github.com/n8design/htwoo/commit/a0dbbdd760c0a18586cbcc6f31e8f8a11d9bfaad))
* blank npm start behaviour when launched for development from htwoo/htwoo-core ([db09819](https://github.com/n8design/htwoo/commit/db09819b9921ea64360a3c831135900683ce42d2))
* border outline styles for dialogs ([0362d36](https://github.com/n8design/htwoo/commit/0362d36af07c370ec7393e29e55eee73b9b887c6))
* card-grid and card-grid-html ([e721864](https://github.com/n8design/htwoo/commit/e72186444bb10e1e672c529ebfe959db877bec5e))
* Changes in mixing height to use lh (lineheight) unit instead of rem based height ([43702fa](https://github.com/n8design/htwoo/commit/43702fa1223f058d0f0a666376d39025e2447a92))
* color order of buttons and buttons-primary ([ace33d7](https://github.com/n8design/htwoo/commit/ace33d7cb6533ee88e2ceb433e8eef534d49fbbe))
* **config:** replaced gulp with custom ice-build ([356fd7a](https://github.com/n8design/htwoo/commit/356fd7a0ea8dc8ae6430bac9ea5c226d37731bd9))
* ContextMenu and CommandButton Data binding ([1844fce](https://github.com/n8design/htwoo/commit/1844fce3a1301fb97bc3bf6162d4303a10467e51))
* CSS - Update font size for checkbox and radio button label ([fa17d9f](https://github.com/n8design/htwoo/commit/fa17d9f2ed9a4a05f7f9af8a5000aae5c7deed11))
* CSS Height and Width tweak of input datea and time ([e36eaab](https://github.com/n8design/htwoo/commit/e36eaab0397a6fc04438ff178ea157a363d3acfa))
* **CSS:** [#114](https://github.com/n8design/htwoo/issues/114) Style update to support 5 levels of depth ([c792d1c](https://github.com/n8design/htwoo/commit/c792d1c784a956273cc3a7b80f2ca7b7dca4a9b4))
* **CSS:** [#117](https://github.com/n8design/htwoo/issues/117) transparent border over command bar removed ([38be681](https://github.com/n8design/htwoo/commit/38be681f89d894bfd1dd4bc0bdbd045b5567c506))
* **css:** [#124](https://github.com/n8design/htwoo/issues/124) Updated width on cmdbar overflow ([4c00657](https://github.com/n8design/htwoo/commit/4c00657f31ef39530aeab175e5b968823d75f8a0))
* **css:** [#125](https://github.com/n8design/htwoo/issues/125) - Updated font-weight on table headers ([07ba1f7](https://github.com/n8design/htwoo/commit/07ba1f71d3e6db65411b82b7efc7894caddbfa3c))
* **CSS:** [#129](https://github.com/n8design/htwoo/issues/129) added dark mode support for dialogs and input fields ([7bf9c33](https://github.com/n8design/htwoo/commit/7bf9c33f01ad18db0c5d541a23eb67c9d404b5d6))
* **CSS:** [#130](https://github.com/n8design/htwoo/issues/130) fix hover styles for vertical nav ([e87c368](https://github.com/n8design/htwoo/commit/e87c368b06fbec744e105988ced867f66f74e540))
* **CSS:** [#131](https://github.com/n8design/htwoo/issues/131) Update to hover behaviour when radio button and checkbox is disabled ([84447d2](https://github.com/n8design/htwoo/commit/84447d2a63b56439f942363134602c3e2b74474f))
* **css:** [#132](https://github.com/n8design/htwoo/issues/132) - Search box icon misalignment ([65a7853](https://github.com/n8design/htwoo/commit/65a78535ad3a3c44ba7d7063e3863d9970e8714b))
* **CSS:** [#134](https://github.com/n8design/htwoo/issues/134) style update on load indicator ([acb35fe](https://github.com/n8design/htwoo/commit/acb35fe2c2d6e1fcd678fca26ec2871a31467923))
* **css:** [#137](https://github.com/n8design/htwoo/issues/137) Add min-height to hoo-meta-list ([9770e26](https://github.com/n8design/htwoo/commit/9770e26cb91bc92c55ec83f28581296bc9628162))
* **CSS:** [#140](https://github.com/n8design/htwoo/issues/140) fix wrong font on buttons ([19ca4d4](https://github.com/n8design/htwoo/commit/19ca4d498458b53b8637679eb748048165f5b38e))
* **CSS:** [#141](https://github.com/n8design/htwoo/issues/141) disabled button flyout style ([452beae](https://github.com/n8design/htwoo/commit/452beae483f29199e65c942d7a55cc0ccb84313d))
* **CSS:** [#151](https://github.com/n8design/htwoo/issues/151) Color update on hover and documentation ([674e943](https://github.com/n8design/htwoo/commit/674e94326a211760b1dfc5069a3fe1b3e0f6cc06))
* **CSS:** [#92](https://github.com/n8design/htwoo/issues/92) Limit dialog to be not larger than the max viewport height and width of 100% ([f587a22](https://github.com/n8design/htwoo/commit/f587a227cd7a2c39011d1647b72afa195ac251f9))
* **css:** atoms-select-dropdown fixing sticky position overflow sizing ([805ed00](https://github.com/n8design/htwoo/commit/805ed006ca7d0fd68a1c722717cd3f351b79d5c8))
* **CSS:** Designtoken update for molecules-nav ([bd824f7](https://github.com/n8design/htwoo/commit/bd824f77c1d959b337b70378815ddf68efe18a8c))
* **CSS:** Fix extend issue for SharePoint Framework ([072ec48](https://github.com/n8design/htwoo/commit/072ec48084145d8402167ceb97edfaff02adbf6c))
* **CSS:** Fix overflow option on drop down ([6305ffd](https://github.com/n8design/htwoo/commit/6305ffdacdefefafbd90d087128927ab86ba5fad))
* **CSS:** fixes [#145](https://github.com/n8design/htwoo/issues/145) - Added disabled styles for various different buttons ([ee47a76](https://github.com/n8design/htwoo/commit/ee47a769e11d247f4cabd234a4a4da51183cfd38))
* **CSS:** fixes [#157](https://github.com/n8design/htwoo/issues/157) - Upate style for error oand descriptuon ([8e1206c](https://github.com/n8design/htwoo/commit/8e1206cde7806e03f26007ed5b2b7403c0a96267))
* **CSS:** Fixes padding jumping on focus within on number fields ([82b7a37](https://github.com/n8design/htwoo/commit/82b7a374d165238a7c672d9c408d618068f2c014))
* **css:** Height and widht handling optimisation for mobile dialogs ([023759d](https://github.com/n8design/htwoo/commit/023759d0458b03732fece8524c51bc959e64c79a))
* **CSS:** hoo-dialog block content height ([17fdee8](https://github.com/n8design/htwoo/commit/17fdee871f47ea5bb8a9735d1a3aa29da3d66688))
* **CSS:** hoo-nav style fixing ([b9d9035](https://github.com/n8design/htwoo/commit/b9d90358f46cb168141a7bd736089c492a0ff7d0))
* **CSS:** Image resizing in quick links ([ae89688](https://github.com/n8design/htwoo/commit/ae896880c8527bbc2b925d59e394ecb17d4eb559))
* **CSS:** Image resizing in quick links ([2db432d](https://github.com/n8design/htwoo/commit/2db432dc7ab017a1a182b1ee93d2dae0def3fc91))
* **css:** max-height on dialog box fixed ([0079eea](https://github.com/n8design/htwoo/commit/0079eea812e49ddc8d0bff8f63c5d8f4fa494d19))
* **CSS:** Optimisation Quicklinks responsive behavior ([b58dd49](https://github.com/n8design/htwoo/commit/b58dd4951173c0890b4d515ea17aaf31ae8ed5b4))
* **CSS:** Overflow issue in select drop down ([8eba646](https://github.com/n8design/htwoo/commit/8eba646889a2b842db5986cdc604a7241b153803))
* **CSS:** Prevent input fields in hoo-field to grow 100%; ([6ab621e](https://github.com/n8design/htwoo/commit/6ab621eacb879ed68aabc7251935ea89b0088e2a))
* **CSS:** Refactoring specificity on input styles ([3980657](https://github.com/n8design/htwoo/commit/3980657307d1203c04ee101fdff227059fcbb9c1))
* Data restructure card footer and minor style tweaks ([2e23820](https://github.com/n8design/htwoo/commit/2e23820ff23bb547ad5fd0a54199590e5fb6e386))
* Data structure avatars - Added htwoo-avatar.json ([de53995](https://github.com/n8design/htwoo/commit/de53995aac7f5444edb8632b4308931a6b8c58fd))
* data-binding for Teams Splash cards under templates and pages ([69ba892](https://github.com/n8design/htwoo/commit/69ba892b315a838a206a5834285c5064db76101f))
* **data:** changed select options to be alphabetically sorted ([3112afe](https://github.com/n8design/htwoo/commit/3112afe14d9f6742e4f218cf4dc8ee584fbdcf36))
* dialog button icon update ([a9c2300](https://github.com/n8design/htwoo/commit/a9c2300cb2801c170f8caccef333b70681a58b5b))
* Doc - Update on invalid fields ([3463c8d](https://github.com/n8design/htwoo/commit/3463c8da85d927e5f1766fe60b49807eeea3fb03))
* **docs:** fixes partially the atoms-select data model ([91cbc3c](https://github.com/n8design/htwoo/commit/91cbc3cd3097ded3c4a0df527064bfa0a286adbb))
* document card grid ([b6da44f](https://github.com/n8design/htwoo/commit/b6da44f630e9dd895f968f65b42f5fd378df7a0b))
* Facepile update new structure ([872d0ee](https://github.com/n8design/htwoo/commit/872d0ee9b96d81be83c3bfc7af2809c89043986b))
* fix aria-current value from "true" to "page" ([89f1fff](https://github.com/n8design/htwoo/commit/89f1fffb2fcf5d8e36bfb837a9a07ece132990af))
* Fixed references ([463b44e](https://github.com/n8design/htwoo/commit/463b44e85240a0312146b659dc2371cb91b2ef7c))
* Fixes getId and lastId handlebar helper function ([3d35efd](https://github.com/n8design/htwoo/commit/3d35efd01965efaa975f6ff4187c6ec34967b983))
* guicklinks grid media queries fixed ([95c62d0](https://github.com/n8design/htwoo/commit/95c62d00370388c960c7557857eedab4fc812b13))
* **hbs:** Fixed check for getLasId ([2d50e6e](https://github.com/n8design/htwoo/commit/2d50e6ed3cc3634f6a762618e5eae071ed7f8111))
* hoo-icon - removed 100% height/width ([eb2677d](https://github.com/n8design/htwoo/commit/eb2677de9a42a8bf8c8bf4c483b342bff4f8ed80))
* hoo-input-text - line-height adjusted ([18caea9](https://github.com/n8design/htwoo/commit/18caea92446830b2f32623b85c82a73778d0d698))
* **HTML,SVG:** Added <title> field to label svg icons properly ([8becca5](https://github.com/n8design/htwoo/commit/8becca5aaf52a5ac64008e9aed740cd9e20ce47b))
* **HTML:** [#114](https://github.com/n8design/htwoo/issues/114) Current vertial navigation now support up to five levels of depth ([9b8cf0d](https://github.com/n8design/htwoo/commit/9b8cf0d979d69cd719242b3cade9379aa3213771))
* **html:** [#123](https://github.com/n8design/htwoo/issues/123) revert back from menu to regular div and added additional role ([ca034c6](https://github.com/n8design/htwoo/commit/ca034c64586f5da2e42daca30497c75b8bf3e5a7))
* **HTML:** Added dynamic types to prefix and suffixed inputs ([ba3d5f0](https://github.com/n8design/htwoo/commit/ba3d5f0c18cdf3c61a19d175650752ca1958c14a))
* **HTML:** Allow to pass HTML code to the label of radio Buttons and checkbox Button to allow passing in for example <abbr/> abbrivation tags ([ba04156](https://github.com/n8design/htwoo/commit/ba041569326cff588bd17fd6e50e5412c7989d29))
* **HTML:** Allow to pass html markup into field description ([2b244b5](https://github.com/n8design/htwoo/commit/2b244b5e3fcf7245ce667cdda3e6f6681ccf74fd))
* **HTML:** atom-icon-button added to close message bar dialogs ([7f17717](https://github.com/n8design/htwoo/commit/7f17717bc95d8590903fbf6080710e74406ca3f4))
* **HTML:** Breadcrumb aria label added ([a294132](https://github.com/n8design/htwoo/commit/a294132f7c29d353afcd92bb5d69f5fab7d90513))
* **html:** Changed select drop down and group ([d00b664](https://github.com/n8design/htwoo/commit/d00b66445d5a51bd054a30a1ba354b173dd0e5dd))
* **HTML:** Cleanup of atoms-select to remove unused code ([d39af19](https://github.com/n8design/htwoo/commit/d39af19f678e330f41204162f81c1af0f1fa8b6a))
* **HTML:** Refactored Quick Links <div> to <article> ([13d159b](https://github.com/n8design/htwoo/commit/13d159bb68c44f8d52a9f5af66356bcc257ce438))
* htwoo.min.css ([11b13a3](https://github.com/n8design/htwoo/commit/11b13a359470eb622516d28af744c7fe0a69873e))
* **JS:** Fixes removal of empty groups from drop down ([95a6188](https://github.com/n8design/htwoo/commit/95a6188fa440557d54297af12517214d25249462))
* **JS:** Fixing open menu issue on hoo-select drop downs ([6db61b8](https://github.com/n8design/htwoo/commit/6db61b8df69a427ecf51e5935e5faea2981626d9))
* **js:** hoo-nav accessiblity behaviour update ([93aab90](https://github.com/n8design/htwoo/commit/93aab908954d310d0101ce90a5621998eac7854d))
* mispelling in script file ([124b247](https://github.com/n8design/htwoo/commit/124b24790611a9f73e22dcaf90d124a416975ffb))
* molecules-nav - update to use <menu> instead of <ul> ([09fe451](https://github.com/n8design/htwoo/commit/09fe451e428188955a4b125e4b0981b23a6dc928))
* mtag-label ([9f6112a](https://github.com/n8design/htwoo/commit/9f6112a46bebf550a360923f0c9a11fb89f2525a))
* Oveflow Button Flyout data-binding ([0183741](https://github.com/n8design/htwoo/commit/01837414092b9821521077da7f665cd94b3ae485))
* padding issues ([c8b72ab](https://github.com/n8design/htwoo/commit/c8b72ab6b3cdf2f722fd539179de3615c5a97ff0))
* pnp-search-grid CanvasVerticalSection ([2e9d5e0](https://github.com/n8design/htwoo/commit/2e9d5e0f8c8f4a66385e76422a0f8b7db8cd968d))
* pre-start script added for plugin-design ([859cfb1](https://github.com/n8design/htwoo/commit/859cfb12c94f2f522e461c8c814988c84158902e))
* refactoring of form ([ab272b0](https://github.com/n8design/htwoo/commit/ab272b09de3819a5023d9f676ce634ef252a6c41))
* refactoring of form ([346c8cd](https://github.com/n8design/htwoo/commit/346c8cd7054d191b2ef5246e3fbb3e54c0f1a563))
* relative path issue in SPFx ([607fd38](https://github.com/n8design/htwoo/commit/607fd38cd4d6996df36610db46f3a62d309021ac))
* remove debug message ([2fc80d3](https://github.com/n8design/htwoo/commit/2fc80d35146f97054469211a9366a9e92486f596))
* remove legacy support for IE ([0943dc6](https://github.com/n8design/htwoo/commit/0943dc64cb077ae8c4d61acb8d515ea91122ebcf))
* remove mandatory href from quicklinks ([8fb7563](https://github.com/n8design/htwoo/commit/8fb7563cec73e3b1da6288e3f40e7a55a842fbe6))
* removes -webkit-details-marker ([ba9dabc](https://github.com/n8design/htwoo/commit/ba9dabc5b07bd44eabb163c0410a0cb29e8dcbf0))
* Search Icon background updated ([40112d1](https://github.com/n8design/htwoo/commit/40112d10a9329967e2aa3cd59b278339d14cf702))
* task update to add images to pl library ([ffcbd7b](https://github.com/n8design/htwoo/commit/ffcbd7bb53e7fec47f21b80de8bab5b7ffcd60df))
* Teams Splash Screen - new data structure ([1456407](https://github.com/n8design/htwoo/commit/1456407f756d435fe7de012fcb9a94453e190618))
* theme switcher ([9d770f5](https://github.com/n8design/htwoo/commit/9d770f5e80edd5ce82511ba079dda023c67e0f0c))
* theme switcher ([4abc2a1](https://github.com/n8design/htwoo/commit/4abc2a1b331ab008e113473c6e8a0bcf818b9dca))
* update component in htwoo-core ([2b215d9](https://github.com/n8design/htwoo/commit/2b215d9bd17f0fddc8412fe356c031e8d8ffac06))
* Update icon names ([66509a6](https://github.com/n8design/htwoo/commit/66509a6f6f83cc1d58641c40d2a66b2f6da1ae17))
* update molecule-card-image to <figure> ([db32a9a](https://github.com/n8design/htwoo/commit/db32a9a2797096e2496427790edb4f97e5f7bdca))


### Features

* [CSS] Statusbar / Message Bar added ([10fdb67](https://github.com/n8design/htwoo/commit/10fdb67733cf74b948ecd113ec0b9f646c6265d6))
* [HTML] Dialog as bottom bar ([a37245f](https://github.com/n8design/htwoo/commit/a37245fe9b3ff45c7516b1a52884d55ab45bbab6))
* [HTML] Dialog as top bar ([5f96dcc](https://github.com/n8design/htwoo/commit/5f96dcc62a223163d16bd01a85311eb6a8c01c63))
* [HTML] iFrame web parts added ([586b0f6](https://github.com/n8design/htwoo/commit/586b0f66ac18a7297e8327e7909467461871ef06))
* [HTML] Statusbar / Message Bar added ([e3b875a](https://github.com/n8design/htwoo/commit/e3b875a4a043ba77d7a9092c2bbd59af2e61a132))
* Added <h1> title to rendered pages ([6ced6d4](https://github.com/n8design/htwoo/commit/6ced6d47c3bf46c7d24bff5f6250050d2700fca6))
* Added avatar showcase ([191ca4d](https://github.com/n8design/htwoo/commit/191ca4d585b0cdecc9f6512109adc4f23d5767c3))
* added pivot bar tester ([46d60cc](https://github.com/n8design/htwoo/commit/46d60ccc802fc3f74e8beb907aa2dd1086eef796))
* **alpha:** Code for input masking added. currently early alpha version just for testing for now ([142a448](https://github.com/n8design/htwoo/commit/142a4485e4e05f6fb72c6016050a547a243fbd81))
* **Assets:** Media player assets added ([0005e7a](https://github.com/n8design/htwoo/commit/0005e7a091dcead8f7618d808f1aeccd81e7f00c))
* **Core:** Handlebars `dynamicPartial` funtion added to core functionality ([2928577](https://github.com/n8design/htwoo/commit/29285779e803e2aa8a52f78aaaca5bbf6112df5b))
* CSS - make date and time picker icon same between Chrome and Edge ([0d1567d](https://github.com/n8design/htwoo/commit/0d1567d3a98955c05ae88863d244cc79509a125a))
* **CSS:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link styling ([a92c50a](https://github.com/n8design/htwoo/commit/a92c50a2d8a21ea6e0fe318c2846af734d42fcde))
* **css:** Added styles for form field, input description and validation message ([298dba8](https://github.com/n8design/htwoo/commit/298dba83405e5f8a956ff1e1b4b9de2240caeaa0))
* **CSS:** Mediaplayer CSS ([99f7504](https://github.com/n8design/htwoo/commit/99f7504c8f00c676efc23bc1e962adb3c7951ac5))
* **CSS:** Readonly styles added for input fields ([f76ced9](https://github.com/n8design/htwoo/commit/f76ced95276e635ddfc678cced21ac9c5b630854))
* **CSS:** readonly styles for .hoo-input-time and .hoo-input-date ([b3d6a21](https://github.com/n8design/htwoo/commit/b3d6a2118efb2e2f16a9ab4d3e889a23c933b3dc))
* **CSS:** Update for quick link styles ([6dfe80c](https://github.com/n8design/htwoo/commit/6dfe80c4393aeb4f393aafd65b98fdf35f746fb4))
* **CSS:** Updated vertical nav to use CSS variables ([66bc5b8](https://github.com/n8design/htwoo/commit/66bc5b8faa0ab39386f6a33784b56d199f9fdd3e))
* **DATA:** Media player default data added ([a463201](https://github.com/n8design/htwoo/commit/a46320145954be72594949a9de5903efba089568))
* **data:** Update json properties for label, input, description and error message ([34a144d](https://github.com/n8design/htwoo/commit/34a144da9e7b73fde6def7f3ec7326c4f1e3b9f7))
* **demo:** Select mentu with grouped entries ([7b57f6a](https://github.com/n8design/htwoo/commit/7b57f6abd289dafd388398ead23426a29c5c48a2))
* **fieldset:** HTML fieldset support added - style modifier includes default, no-outline and raised ([46e4ad3](https://github.com/n8design/htwoo/commit/46e4ad3e778ec3ad2032c0450ada9dd6003195ba))
* Fluent UI / hTWOo UI icon tool finder and downloader added ([01a8834](https://github.com/n8design/htwoo/commit/01a88346691170e8b22a8679341fe1e5ec1d7103))
* **HTML:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link ([646b5aa](https://github.com/n8design/htwoo/commit/646b5aae76e3ad6aa5f47fb373f9c43291db9c11))
* **HTML:** Added input description and validation message ([604a686](https://github.com/n8design/htwoo/commit/604a686fb2bfa1f3def3d482b51d233c43b76af0))
* **HTML:** Added Molecule for Vimeo Player ([d4f8d9a](https://github.com/n8design/htwoo/commit/d4f8d9a678d0b772ed59b396320143b42351f83c))
* **HTML:** Atoms text-area added ([2073dd1](https://github.com/n8design/htwoo/commit/2073dd163d64128073de0834293abecd9729340d))
* **HTML:** Facility management - New Form ([0353bfc](https://github.com/n8design/htwoo/commit/0353bfcb09e8d4be92d6733338e231d8487c543a))
* **HTML:** HTML legend element support added ([53c70d4](https://github.com/n8design/htwoo/commit/53c70d49b5cd9300326e6fecbd06cb2536d1237a))
* **HTML:** Icon button with menu added ([59aea91](https://github.com/n8design/htwoo/commit/59aea91fcc8e54097c0b56cbaf8be996c04ef630))
* **HTML:** input[type="file"] support added, inclusive drag and drop files ([146f96a](https://github.com/n8design/htwoo/commit/146f96a555d6a194fdd657d363fc47b7f7a18099))
* **HTML:** Molecule form field added ([db548bd](https://github.com/n8design/htwoo/commit/db548bd86af56cfd718b1268444ae25a1f4b1e75))
* **hTML:** New Quick Link styles added: ([3b6380e](https://github.com/n8design/htwoo/commit/3b6380ef4218726fedb40948b2fef6f8e7819801))
* **HTML:** Organism for Viemo Video player added ([60ac856](https://github.com/n8design/htwoo/commit/60ac856e26b9b4ee9efb117608e3dc9adfab27da))
* **HTML:** Quick Links styles for tiles and grid layouts added ([a8cc295](https://github.com/n8design/htwoo/commit/a8cc295b6159bde4b692b7e07841b10d53296900))
* **HTML:** Video Player molecules added ([cbe34db](https://github.com/n8design/htwoo/commit/cbe34db63106ef48a242d2b9d5bd3d689ae2a7fc))
* **HTML:** Video Player organisms added ([9fc969c](https://github.com/n8design/htwoo/commit/9fc969ce1d893a522b92acae45069e0c1b76ad1a))
* hTWOo npm workspace configuration added ([90852ba](https://github.com/n8design/htwoo/commit/90852baf104ce023ba72eeaf24d513ae156b1ca1))
* **htwoo-core:** enhance build pipeline and configuration ([37aa55e](https://github.com/n8design/htwoo/commit/37aa55edd08c9af5490886bedcb9b0459a40761b))
* Icon Finder annotation added ([d9102d1](https://github.com/n8design/htwoo/commit/d9102d1044423967d9e14ae92b4e3ef80ca03b4b))
* Icon Search added ([a9aa968](https://github.com/n8design/htwoo/commit/a9aa968a2fc4f7dd9f4b1b017a34b2f577822faa))
* implement comprehensive Nx monorepo build pipeline ([a8786b7](https://github.com/n8design/htwoo/commit/a8786b724e76d57556eec630e5cfae28e274c412))
* Implementation of auto-generated changelog ([7727048](https://github.com/n8design/htwoo/commit/77270488f2adfa886d927f889de84af0feb9920d))
* Implementation on Quick Links, Quick Links Grid and PnP Search Grid ([93c9ef7](https://github.com/n8design/htwoo/commit/93c9ef7e60493a3a497ae2a42be139602174c5de))
* input color fix ([664e76e](https://github.com/n8design/htwoo/commit/664e76e9689c09a3776db676041e6bde75ec8650))
* Make input field, label, description and validation message connectable via ids ([2c4be98](https://github.com/n8design/htwoo/commit/2c4be9823b12eee89af5f929d140af91e674bb36))
* Month, Week, Date / Time local added ([9ae6f3f](https://github.com/n8design/htwoo/commit/9ae6f3fca022a8cd627001a41b47b47c2d86e7d0))
* No-code accodrion added ([5c2347f](https://github.com/n8design/htwoo/commit/5c2347ff2fb2582c99b541eae9ec78230bc4440f))
* Password, phone, email and URL text fields added ([51edf7e](https://github.com/n8design/htwoo/commit/51edf7e328a8579d0bb5823f53e7af5c134b4167))
* Pattern Labs - added random number generator ([d6e88b4](https://github.com/n8design/htwoo/commit/d6e88b44d5b251396c106c9cf2fde02047ebdb64))
* Tooltips added ([0764f24](https://github.com/n8design/htwoo/commit/0764f24bc8662905b8db545ded70637ff8d471b0))
* Update core dialog component ([56fe83a](https://github.com/n8design/htwoo/commit/56fe83ad338781d424f33706ccb59be27797254e))
* Update design for valiadation and description ([6e0cbd1](https://github.com/n8design/htwoo/commit/6e0cbd19f441d851d0a9d79ab9c92188e3018382))


### Performance Improvements

* Updated to latest htwoo-core dependencies ([e5106cc](https://github.com/n8design/htwoo/commit/e5106cc3b19b515ebe0bd49fe3f21fd1b2a76ba1))



# hTWOo Core - Changelog

Changes in hTWOo core as they happen

## [2.7.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.6.0...htwoo-core-v2.7.0) (2024-11-28)

🍗🍗🍗 Happy thanksgiving 🍗🍗🍗

### Bug Fixes

* **CSS:** fixes [#157](https://github.com/n8design/htwoo/issues/157) - Upate style for error oand descriptuon ([8e1206c](https://github.com/n8design/htwoo/commit/8e1206cde7806e03f26007ed5b2b7403c0a96267))
* **CSS:** Fixes padding jumping on focus within on number fields ([82b7a37](https://github.com/n8design/htwoo/commit/82b7a374d165238a7c672d9c408d618068f2c014))
* **CSS:** Prevent input fields in hoo-field to grow 100%; ([6ab621e](https://github.com/n8design/htwoo/commit/6ab621eacb879ed68aabc7251935ea89b0088e2a))
* **CSS:** Refactoring specificity on input styles ([3980657](https://github.com/n8design/htwoo/commit/3980657307d1203c04ee101fdff227059fcbb9c1))
* **HTML:** Added dynamic types to prefix and suffixed inputs ([ba3d5f0](https://github.com/n8design/htwoo/commit/ba3d5f0c18cdf3c61a19d175650752ca1958c14a))
* **HTML:** Allow to pass HTML code to the label of radio Buttons and checkbox Button to allow passing in for example <abbr/> abbrivation tags ([ba04156](https://github.com/n8design/htwoo/commit/ba041569326cff588bd17fd6e50e5412c7989d29))
* **HTML:** Allow to pass html markup into field description ([2b244b5](https://github.com/n8design/htwoo/commit/2b244b5e3fcf7245ce667cdda3e6f6681ccf74fd))
* **JS:** Fixes removal of empty groups from drop down ([95a6188](https://github.com/n8design/htwoo/commit/95a6188fa440557d54297af12517214d25249462))
* **JS:** Fixing open menu issue on hoo-select drop downs ([6db61b8](https://github.com/n8design/htwoo/commit/6db61b8df69a427ecf51e5935e5faea2981626d9))
* padding issues ([c8b72ab](https://github.com/n8design/htwoo/commit/c8b72ab6b3cdf2f722fd539179de3615c5a97ff0))
* refactoring of form ([ab272b0](https://github.com/n8design/htwoo/commit/ab272b09de3819a5023d9f676ce634ef252a6c41))
* refactoring of form ([346c8cd](https://github.com/n8design/htwoo/commit/346c8cd7054d191b2ef5246e3fbb3e54c0f1a563))


### Features

* **Core:** Handlebars `dynamicPartial` funtion added to core functionality ([2928577](https://github.com/n8design/htwoo/commit/29285779e803e2aa8a52f78aaaca5bbf6112df5b))
* **CSS:** Readonly styles added for input fields ([f76ced9](https://github.com/n8design/htwoo/commit/f76ced95276e635ddfc678cced21ac9c5b630854))
* **CSS:** readonly styles for .hoo-input-time and .hoo-input-date ([b3d6a21](https://github.com/n8design/htwoo/commit/b3d6a2118efb2e2f16a9ab4d3e889a23c933b3dc))
* **demo:** Select mentu with grouped entries ([7b57f6a](https://github.com/n8design/htwoo/commit/7b57f6abd289dafd388398ead23426a29c5c48a2))
* **fieldset:** HTML fieldset support added - style modifier includes default, no-outline and raised ([46e4ad3](https://github.com/n8design/htwoo/commit/46e4ad3e778ec3ad2032c0450ada9dd6003195ba))
* **HTML:** Facility management - New Form ([0353bfc](https://github.com/n8design/htwoo/commit/0353bfcb09e8d4be92d6733338e231d8487c543a))
* **HTML:** HTML legend element support added ([53c70d4](https://github.com/n8design/htwoo/commit/53c70d49b5cd9300326e6fecbd06cb2536d1237a))
* **HTML:** input[type="file"] support added, inclusive drag and drop files ([146f96a](https://github.com/n8design/htwoo/commit/146f96a555d6a194fdd657d363fc47b7f7a18099))



## [2.6.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.5.2...htwoo-core-v2.6.0) (2024-11-07)


### Bug Fixes

* border outline styles for dialogs ([0362d36](https://github.com/n8design/htwoo/commit/0362d36af07c370ec7393e29e55eee73b9b887c6))
* Changes in mixing height to use lh (lineheight) unit instead of rem based height ([43702fa](https://github.com/n8design/htwoo/commit/43702fa1223f058d0f0a666376d39025e2447a92))
* **CSS:** [#151](https://github.com/n8design/htwoo/issues/151) Color update on hover and documentation ([674e943](https://github.com/n8design/htwoo/commit/674e94326a211760b1dfc5069a3fe1b3e0f6cc06))
* **CSS:** Fix extend issue for SharePoint Framework ([072ec48](https://github.com/n8design/htwoo/commit/072ec48084145d8402167ceb97edfaff02adbf6c))
* Fixed references ([463b44e](https://github.com/n8design/htwoo/commit/463b44e85240a0312146b659dc2371cb91b2ef7c))
* Fixes getId and lastId handlebar helper function ([3d35efd](https://github.com/n8design/htwoo/commit/3d35efd01965efaa975f6ff4187c6ec34967b983))
* **hbs:** Fixed check for getLasId ([2d50e6e](https://github.com/n8design/htwoo/commit/2d50e6ed3cc3634f6a762618e5eae071ed7f8111))
* **HTML:** Refactored Quick Links <div> to <article> ([13d159b](https://github.com/n8design/htwoo/commit/13d159bb68c44f8d52a9f5af66356bcc257ce438))


### Features

* added pivot bar tester ([46d60cc](https://github.com/n8design/htwoo/commit/46d60ccc802fc3f74e8beb907aa2dd1086eef796))
* **alpha:** Code for input masking added. currently early alpha version just for testing for now ([142a448](https://github.com/n8design/htwoo/commit/142a4485e4e05f6fb72c6016050a547a243fbd81))
* **CSS:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link styling ([a92c50a](https://github.com/n8design/htwoo/commit/a92c50a2d8a21ea6e0fe318c2846af734d42fcde))
* **css:** Added styles for form field, input description and validation message ([298dba8](https://github.com/n8design/htwoo/commit/298dba83405e5f8a956ff1e1b4b9de2240caeaa0))
* **CSS:** Command Button as link styling ([583018c](https://github.com/n8design/htwoo/commit/583018c848e940d9246d884ece9faaebb5401ad6))
* **data:** Update json properties for label, input, description and error message ([34a144d](https://github.com/n8design/htwoo/commit/34a144da9e7b73fde6def7f3ec7326c4f1e3b9f7))
* **HTML:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link ([646b5aa](https://github.com/n8design/htwoo/commit/646b5aae76e3ad6aa5f47fb373f9c43291db9c11))
* **HTML:** Added input description and validation message ([604a686](https://github.com/n8design/htwoo/commit/604a686fb2bfa1f3def3d482b51d233c43b76af0))
* **HTML:** Command Button as link ([bdd0319](https://github.com/n8design/htwoo/commit/bdd0319f3ecaa877d61651afce0d3c2228ea1e4b))
* **HTML:** Molecule form field added ([db548bd](https://github.com/n8design/htwoo/commit/db548bd86af56cfd718b1268444ae25a1f4b1e75))
* Make input field, label, description and validation message connectable via ids ([2c4be98](https://github.com/n8design/htwoo/commit/2c4be9823b12eee89af5f929d140af91e674bb36))
* Update design for valiadation and description ([6e0cbd1](https://github.com/n8design/htwoo/commit/6e0cbd19f441d851d0a9d79ab9c92188e3018382))



## [2.5.1](https://github.com/n8design/htwoo/compare/htwoo-core-v2.4.1...htwoo-core-v2.5.1) (2024-06-18)



## [2.5.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.4.0...htwoo-core-v2.5.0) (2024-06-14)



## [2.4.1](https://github.com/n8design/htwoo/compare/htwoo-core-v2.5.0...htwoo-core-v2.4.1) (2024-06-17)


### Bug Fixes

* **CSS:** Fix overflow option on drop down ([6305ffd](https://github.com/n8design/htwoo/commit/6305ffdacdefefafbd90d087128927ab86ba5fad))
* **CSS:** fixes [#145](https://github.com/n8design/htwoo/issues/145) - Added disabled styles for various different buttons ([ee47a76](https://github.com/n8design/htwoo/commit/ee47a769e11d247f4cabd234a4a4da51183cfd38))
* fix aria-current value from "true" to "page" ([89f1fff](https://github.com/n8design/htwoo/commit/89f1fffb2fcf5d8e36bfb837a9a07ece132990af))



## [2.5.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.4.0...htwoo-core-v2.5.0) (2024-06-14)


### Bug Fixes

* **CSS:** [#114](https://github.com/n8design/htwoo/issues/114) Style update to support 5 levels of depth ([c792d1c](https://github.com/n8design/htwoo/commit/c792d1c784a956273cc3a7b80f2ca7b7dca4a9b4))
* **CSS:** [#117](https://github.com/n8design/htwoo/issues/117) transparent border over command bar removed ([38be681](https://github.com/n8design/htwoo/commit/38be681f89d894bfd1dd4bc0bdbd045b5567c506))
* **CSS:** [#129](https://github.com/n8design/htwoo/issues/129) added dark mode support for dialogs and input fields ([7bf9c33](https://github.com/n8design/htwoo/commit/7bf9c33f01ad18db0c5d541a23eb67c9d404b5d6))
* **CSS:** [#130](https://github.com/n8design/htwoo/issues/130) fix hover styles for vertical nav ([e87c368](https://github.com/n8design/htwoo/commit/e87c368b06fbec744e105988ced867f66f74e540))
* **CSS:** [#131](https://github.com/n8design/htwoo/issues/131) Update to hover behaviour when radio button and checkbox is disabled ([84447d2](https://github.com/n8design/htwoo/commit/84447d2a63b56439f942363134602c3e2b74474f))
* **css:** [#132](https://github.com/n8design/htwoo/issues/132) - Search box icon misalignment ([65a7853](https://github.com/n8design/htwoo/commit/65a78535ad3a3c44ba7d7063e3863d9970e8714b))
* **CSS:** [#134](https://github.com/n8design/htwoo/issues/134) style update on load indicator ([acb35fe](https://github.com/n8design/htwoo/commit/acb35fe2c2d6e1fcd678fca26ec2871a31467923))
* **css:** [#137](https://github.com/n8design/htwoo/issues/137) Add min-height to hoo-meta-list ([9770e26](https://github.com/n8design/htwoo/commit/9770e26cb91bc92c55ec83f28581296bc9628162))
* **CSS:** [#140](https://github.com/n8design/htwoo/issues/140) fix wrong font on buttons ([19ca4d4](https://github.com/n8design/htwoo/commit/19ca4d498458b53b8637679eb748048165f5b38e))
* **CSS:** [#141](https://github.com/n8design/htwoo/issues/141) disabled button flyout style ([452beae](https://github.com/n8design/htwoo/commit/452beae483f29199e65c942d7a55cc0ccb84313d))
* **CSS:** Designtoken update for molecules-nav ([bd824f7](https://github.com/n8design/htwoo/commit/bd824f77c1d959b337b70378815ddf68efe18a8c))
* **css:** Height and widht handling optimisation for mobile dialogs ([023759d](https://github.com/n8design/htwoo/commit/023759d0458b03732fece8524c51bc959e64c79a))
* **CSS:** hoo-dialog block content height ([17fdee8](https://github.com/n8design/htwoo/commit/17fdee871f47ea5bb8a9735d1a3aa29da3d66688))
* **CSS:** hoo-nav style fixing ([b9d9035](https://github.com/n8design/htwoo/commit/b9d90358f46cb168141a7bd736089c492a0ff7d0))
* **css:** max-height on dialog box fixed ([0079eea](https://github.com/n8design/htwoo/commit/0079eea812e49ddc8d0bff8f63c5d8f4fa494d19))
* **HTML:** [#114](https://github.com/n8design/htwoo/issues/114) Current vertial navigation now support up to five levels of depth ([9b8cf0d](https://github.com/n8design/htwoo/commit/9b8cf0d979d69cd719242b3cade9379aa3213771))
* **HTML:** Breadcrumb aria label added ([a294132](https://github.com/n8design/htwoo/commit/a294132f7c29d353afcd92bb5d69f5fab7d90513))
* **js:** hoo-nav accessiblity behaviour update ([93aab90](https://github.com/n8design/htwoo/commit/93aab908954d310d0101ce90a5621998eac7854d))


### Features

* **CSS:** Updated vertical nav to use CSS variables ([66bc5b8](https://github.com/n8design/htwoo/commit/66bc5b8faa0ab39386f6a33784b56d199f9fdd3e))
* **HTML:** Icon button with menu added ([59aea91](https://github.com/n8design/htwoo/commit/59aea91fcc8e54097c0b56cbaf8be996c04ef630))



## [2.4.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.3.2...htwoo-core-v2.4.0) (2024-04-09)


### Bug Fixes

* **css:** [#124](https://github.com/n8design/htwoo/issues/124) Updated width on cmdbar overflow ([4c00657](https://github.com/n8design/htwoo/commit/4c00657f31ef39530aeab175e5b968823d75f8a0))
* **css:** [#125](https://github.com/n8design/htwoo/issues/125) - Updated font-weight on table headers ([07ba1f7](https://github.com/n8design/htwoo/commit/07ba1f71d3e6db65411b82b7efc7894caddbfa3c))
* **HTML,SVG:** Added <title> field to label svg icons properly ([8becca5](https://github.com/n8design/htwoo/commit/8becca5aaf52a5ac64008e9aed740cd9e20ce47b))
* **html:** [#123](https://github.com/n8design/htwoo/issues/123) revert back from menu to regular div and added additional role ([ca034c6](https://github.com/n8design/htwoo/commit/ca034c64586f5da2e42daca30497c75b8bf3e5a7))
* **html:** Changed select drop down and group ([d00b664](https://github.com/n8design/htwoo/commit/d00b66445d5a51bd054a30a1ba354b173dd0e5dd))



## [2.3.2](https://github.com/n8design/htwoo/compare/htwoo-core-v2.3.0...htwoo-core-v2.3.2) (2024-03-04)


### Bug Fixes

* Additional update to issue 104 ([bd459a4](https://github.com/n8design/htwoo/commit/bd459a47b9f71781d9e8803715e725aaf14a971e))


### Features

* Added <h1> title to rendered pages ([6ced6d4](https://github.com/n8design/htwoo/commit/6ced6d47c3bf46c7d24bff5f6250050d2700fca6))



## [2.3.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.2.1...htwoo-core-v2.3.0) (2024-02-21)


### Bug Fixes

* [CSS] fixing color asignments ([94dd8a6](https://github.com/n8design/htwoo/commit/94dd8a6f12cce6942b963e96ab2011b61efeac99))



## [2.2.1](https://github.com/n8design/htwoo/compare/htwoo-core-v2.1.4...htwoo-core-v2.2.1) (2023-12-20)


### Bug Fixes

* **css:** atoms-select-dropdown fixing sticky position overflow sizing ([805ed00](https://github.com/n8design/htwoo/commit/805ed006ca7d0fd68a1c722717cd3f351b79d5c8))
* **CSS:** Overflow issue in select drop down ([8eba646](https://github.com/n8design/htwoo/commit/8eba646889a2b842db5986cdc604a7241b153803))
* **HTML:** Cleanup of atoms-select to remove unused code ([d39af19](https://github.com/n8design/htwoo/commit/d39af19f678e330f41204162f81c1af0f1fa8b6a))


### Features

* **Assets:** Media player assets added ([0005e7a](https://github.com/n8design/htwoo/commit/0005e7a091dcead8f7618d808f1aeccd81e7f00c))
* **CSS:** Mediaplayer CSS ([99f7504](https://github.com/n8design/htwoo/commit/99f7504c8f00c676efc23bc1e962adb3c7951ac5))
* **DATA:** Media player default data added ([a463201](https://github.com/n8design/htwoo/commit/a46320145954be72594949a9de5903efba089568))
* **HTML:** Added Molecule for Vimeo Player ([d4f8d9a](https://github.com/n8design/htwoo/commit/d4f8d9a678d0b772ed59b396320143b42351f83c))
* **HTML:** Organism for Viemo Video player added ([60ac856](https://github.com/n8design/htwoo/commit/60ac856e26b9b4ee9efb117608e3dc9adfab27da))
* **HTML:** Video Player molecules added ([cbe34db](https://github.com/n8design/htwoo/commit/cbe34db63106ef48a242d2b9d5bd3d689ae2a7fc))
* **HTML:** Video Player organisms added ([9fc969c](https://github.com/n8design/htwoo/commit/9fc969ce1d893a522b92acae45069e0c1b76ad1a))



## [2.1.4](https://github.com/n8design/htwoo/compare/htwoo-core-v2.1.2...htwoo-core-v2.1.4) (2023-12-02)


### Bug Fixes

* **CSS:** Image resizing in quick links ([ae89688](https://github.com/n8design/htwoo/commit/ae896880c8527bbc2b925d59e394ecb17d4eb559))
* **CSS:** Image resizing in quick links ([2db432d](https://github.com/n8design/htwoo/commit/2db432dc7ab017a1a182b1ee93d2dae0def3fc91))
* **CSS:** Optimisation Quicklinks responsive behavior ([b58dd49](https://github.com/n8design/htwoo/commit/b58dd4951173c0890b4d515ea17aaf31ae8ed5b4))
* **docs:** fixes partially the atoms-select data model ([91cbc3c](https://github.com/n8design/htwoo/commit/91cbc3cd3097ded3c4a0df527064bfa0a286adbb))


### Features

* **CSS:** Update for quick link styles ([6dfe80c](https://github.com/n8design/htwoo/commit/6dfe80c4393aeb4f393aafd65b98fdf35f746fb4))
* **hTML:** New Quick Link styles added: ([3b6380e](https://github.com/n8design/htwoo/commit/3b6380ef4218726fedb40948b2fef6f8e7819801))
* **HTML:** Quick Links styles for tiles and grid layouts added ([a8cc295](https://github.com/n8design/htwoo/commit/a8cc295b6159bde4b692b7e07841b10d53296900))


### Performance Improvements

* Updated to latest htwoo-core dependencies ([e5106cc](https://github.com/n8design/htwoo/commit/e5106cc3b19b515ebe0bd49fe3f21fd1b2a76ba1))



## [2.1.2](https://github.com/n8design/htwoo/compare/htwoo-core-v2.1.1...htwoo-core-v2.1.2) (2023-11-24)


### Bug Fixes

* blank npm start behaviour when launched for development from htwoo/htwoo-core ([db09819](https://github.com/n8design/htwoo/commit/db09819b9921ea64360a3c831135900683ce42d2))
* **CSS:** [#92](https://github.com/n8design/htwoo/issues/92) Limit dialog to be not larger than the max viewport height and width of 100% ([f587a22](https://github.com/n8design/htwoo/commit/f587a227cd7a2c39011d1647b72afa195ac251f9))
* **data:** changed select options to be alphabetically sorted ([3112afe](https://github.com/n8design/htwoo/commit/3112afe14d9f6742e4f218cf4dc8ee584fbdcf36))
* **HTML:** atom-icon-button added to close message bar dialogs ([7f17717](https://github.com/n8design/htwoo/commit/7f17717bc95d8590903fbf6080710e74406ca3f4))


### Features

* **HTML:** Atoms text-area added ([2073dd1](https://github.com/n8design/htwoo/commit/2073dd163d64128073de0834293abecd9729340d))
* hTWOo npm workspace configuration added ([90852ba](https://github.com/n8design/htwoo/commit/90852baf104ce023ba72eeaf24d513ae156b1ca1))



## [2.1.1](https://github.com/n8design/htwoo/compare/htwoo-core-v2.1.0...htwoo-core-v2.1.1) (2023-11-21)



## [2.1.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.2...htwoo-core-v2.1.0) (2023-11-21)


### Bug Fixes

* htwoo.min.css ([11b13a3](https://github.com/n8design/htwoo/commit/11b13a359470eb622516d28af744c7fe0a69873e))



## [2.0.2](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.1...htwoo-core-v2.0.2) (2023-11-16)


### Bug Fixes

* [CSS] change button behaviour from flex to inline-flex. ([79355db](https://github.com/n8design/htwoo/commit/79355db056b244afeeeb65d42532300af45825a8))
* [CSS] fixes grow input-text of searchbox in flex-boxes ([d89680e](https://github.com/n8design/htwoo/commit/d89680e8312444e984b7c2302435b7a9f56344e5))
* [CSS] overflow issues on select drop-down boxes ([407f1d6](https://github.com/n8design/htwoo/commit/407f1d648d6c28bb6e53d82b0cc43aa714ebd130))
* [CSS] Update minor style bugs ([dd1edfd](https://github.com/n8design/htwoo/commit/dd1edfdc4e4c1e76abd4762a53b7f5ff38742df9))
* [misc] update close button for dialog ([43c1504](https://github.com/n8design/htwoo/commit/43c1504a90751026ec17f525b0ae3bcf0df6c502))
* mispelling in script file ([124b247](https://github.com/n8design/htwoo/commit/124b24790611a9f73e22dcaf90d124a416975ffb))


### Features

* [CSS] Statusbar / Message Bar added ([10fdb67](https://github.com/n8design/htwoo/commit/10fdb67733cf74b948ecd113ec0b9f646c6265d6))
* [HTML] Dialog as bottom bar ([a37245f](https://github.com/n8design/htwoo/commit/a37245fe9b3ff45c7516b1a52884d55ab45bbab6))
* [HTML] Dialog as top bar ([5f96dcc](https://github.com/n8design/htwoo/commit/5f96dcc62a223163d16bd01a85311eb6a8c01c63))
* [HTML] iFrame web parts added ([586b0f6](https://github.com/n8design/htwoo/commit/586b0f66ac18a7297e8327e7909467461871ef06))
* [HTML] Statusbar / Message Bar added ([e3b875a](https://github.com/n8design/htwoo/commit/e3b875a4a043ba77d7a9092c2bbd59af2e61a132))
* Update core dialog component ([56fe83a](https://github.com/n8design/htwoo/commit/56fe83ad338781d424f33706ccb59be27797254e))



## [2.0.1](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.0...htwoo-core-v2.0.1) (2023-04-19)


### Bug Fixes

* added images for htwoo-patterns ([c4b774e](https://github.com/n8design/htwoo/commit/c4b774e051fa3af0659aee752113109429a5030b))
* guicklinks grid media queries fixed ([95c62d0](https://github.com/n8design/htwoo/commit/95c62d00370388c960c7557857eedab4fc812b13))
* mtag-label ([9f6112a](https://github.com/n8design/htwoo/commit/9f6112a46bebf550a360923f0c9a11fb89f2525a))
* pre-start script added for plugin-design ([859cfb1](https://github.com/n8design/htwoo/commit/859cfb12c94f2f522e461c8c814988c84158902e))
* remove legacy support for IE ([0943dc6](https://github.com/n8design/htwoo/commit/0943dc64cb077ae8c4d61acb8d515ea91122ebcf))
* task update to add images to pl library ([ffcbd7b](https://github.com/n8design/htwoo/commit/ffcbd7bb53e7fec47f21b80de8bab5b7ffcd60df))
* theme switcher ([9d770f5](https://github.com/n8design/htwoo/commit/9d770f5e80edd5ce82511ba079dda023c67e0f0c))
* theme switcher ([4abc2a1](https://github.com/n8design/htwoo/commit/4abc2a1b331ab008e113473c6e8a0bcf818b9dca))
* update component in htwoo-core ([2b215d9](https://github.com/n8design/htwoo/commit/2b215d9bd17f0fddc8412fe356c031e8d8ffac06))



## [2.0.0](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.0-alpha8...htwoo-core-v2.0.0) (2023-04-12)



## [2.0.0-alpha8](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.0-alpha7...htwoo-core-v2.0.0-alpha8) (2023-04-10)



## [2.0.0-alpha7](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.0-alpha4...htwoo-core-v2.0.0-alpha7) (2023-04-06)



## [2.0.0-alpha4](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.0-alpha3...htwoo-core-v2.0.0-alpha4) (2023-04-04)



## [2.0.0-alpha3](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.0-alpha2...htwoo-core-v2.0.0-alpha3) (2023-04-01)



## [2.0.0-alpha2](https://github.com/n8design/htwoo/compare/htwoo-core-v2.0.0-alpha1...htwoo-core-v2.0.0-alpha2) (2023-04-01)



## [2.0.0-alpha1](https://github.com/n8design/htwoo/compare/htwoo-core-v1.2.5...htwoo-core-v2.0.0-alpha1) (2023-04-01)


### Bug Fixes

* relative path issue in SPFx ([607fd38](https://github.com/n8design/htwoo/commit/607fd38cd4d6996df36610db46f3a62d309021ac))



## [1.2.5](https://github.com/n8design/htwoo/compare/htwoo-core-v1.2.4...htwoo-core-v1.2.5) (2023-03-30)


### Bug Fixes

* [WAI-ARIA] added hidden-visually global style ([2f845f2](https://github.com/n8design/htwoo/commit/2f845f2af9ebbe3a80d31be4f0bb30c709ece5f5))
* [wai-aria] removed role menu from <menu> ([2e36c1b](https://github.com/n8design/htwoo/commit/2e36c1beec1d95aebd5d4b7ca00f6dcf6b492aa5))
* Avatar, Presences and Persona Status ([a0dbbdd](https://github.com/n8design/htwoo/commit/a0dbbdd760c0a18586cbcc6f31e8f8a11d9bfaad))
* card-grid and card-grid-html ([e721864](https://github.com/n8design/htwoo/commit/e72186444bb10e1e672c529ebfe959db877bec5e))
* color order of buttons and buttons-primary ([ace33d7](https://github.com/n8design/htwoo/commit/ace33d7cb6533ee88e2ceb433e8eef534d49fbbe))
* ContextMenu and CommandButton Data binding ([1844fce](https://github.com/n8design/htwoo/commit/1844fce3a1301fb97bc3bf6162d4303a10467e51))
* CSS - Update font size for checkbox and radio button label ([fa17d9f](https://github.com/n8design/htwoo/commit/fa17d9f2ed9a4a05f7f9af8a5000aae5c7deed11))
* CSS Height and Width tweak of input datea and time ([e36eaab](https://github.com/n8design/htwoo/commit/e36eaab0397a6fc04438ff178ea157a363d3acfa))
* Data restructure card footer and minor style tweaks ([2e23820](https://github.com/n8design/htwoo/commit/2e23820ff23bb547ad5fd0a54199590e5fb6e386))
* Data structure avatars - Added htwoo-avatar.json ([de53995](https://github.com/n8design/htwoo/commit/de53995aac7f5444edb8632b4308931a6b8c58fd))
* data-binding for Teams Splash cards under templates and pages ([69ba892](https://github.com/n8design/htwoo/commit/69ba892b315a838a206a5834285c5064db76101f))
* dialog button icon update ([a9c2300](https://github.com/n8design/htwoo/commit/a9c2300cb2801c170f8caccef333b70681a58b5b))
* Doc - Update on invalid fields ([3463c8d](https://github.com/n8design/htwoo/commit/3463c8da85d927e5f1766fe60b49807eeea3fb03))
* document card grid ([b6da44f](https://github.com/n8design/htwoo/commit/b6da44f630e9dd895f968f65b42f5fd378df7a0b))
* Facepile update new structure ([872d0ee](https://github.com/n8design/htwoo/commit/872d0ee9b96d81be83c3bfc7af2809c89043986b))
* hoo-icon - removed 100% height/width ([eb2677d](https://github.com/n8design/htwoo/commit/eb2677de9a42a8bf8c8bf4c483b342bff4f8ed80))
* hoo-input-text - line-height adjusted ([18caea9](https://github.com/n8design/htwoo/commit/18caea92446830b2f32623b85c82a73778d0d698))
* molecules-nav - update to use <menu> instead of <ul> ([09fe451](https://github.com/n8design/htwoo/commit/09fe451e428188955a4b125e4b0981b23a6dc928))
* Oveflow Button Flyout data-binding ([0183741](https://github.com/n8design/htwoo/commit/01837414092b9821521077da7f665cd94b3ae485))
* pnp-search-grid CanvasVerticalSection ([2e9d5e0](https://github.com/n8design/htwoo/commit/2e9d5e0f8c8f4a66385e76422a0f8b7db8cd968d))
* remove debug message ([2fc80d3](https://github.com/n8design/htwoo/commit/2fc80d35146f97054469211a9366a9e92486f596))
* remove mandatory href from quicklinks ([8fb7563](https://github.com/n8design/htwoo/commit/8fb7563cec73e3b1da6288e3f40e7a55a842fbe6))
* removes -webkit-details-marker ([ba9dabc](https://github.com/n8design/htwoo/commit/ba9dabc5b07bd44eabb163c0410a0cb29e8dcbf0))
* Search Icon background updated ([40112d1](https://github.com/n8design/htwoo/commit/40112d10a9329967e2aa3cd59b278339d14cf702))
* Teams Splash Screen - new data structure ([1456407](https://github.com/n8design/htwoo/commit/1456407f756d435fe7de012fcb9a94453e190618))
* Update icon names ([66509a6](https://github.com/n8design/htwoo/commit/66509a6f6f83cc1d58641c40d2a66b2f6da1ae17))
* update molecule-card-image to <figure> ([db32a9a](https://github.com/n8design/htwoo/commit/db32a9a2797096e2496427790edb4f97e5f7bdca))


### Features

* Added avatar showcase ([191ca4d](https://github.com/n8design/htwoo/commit/191ca4d585b0cdecc9f6512109adc4f23d5767c3))
* CSS - make date and time picker icon same between Chrome and Edge ([0d1567d](https://github.com/n8design/htwoo/commit/0d1567d3a98955c05ae88863d244cc79509a125a))
* Fluent UI / hTWOo UI icon tool finder and downloader added ([01a8834](https://github.com/n8design/htwoo/commit/01a88346691170e8b22a8679341fe1e5ec1d7103))
* Icon Finder annotation added ([d9102d1](https://github.com/n8design/htwoo/commit/d9102d1044423967d9e14ae92b4e3ef80ca03b4b))
* Icon Search added ([a9aa968](https://github.com/n8design/htwoo/commit/a9aa968a2fc4f7dd9f4b1b017a34b2f577822faa))
* Implementation of auto-generated changelog ([7727048](https://github.com/n8design/htwoo/commit/77270488f2adfa886d927f889de84af0feb9920d))
* Implementation on Quick Links, Quick Links Grid and PnP Search Grid ([93c9ef7](https://github.com/n8design/htwoo/commit/93c9ef7e60493a3a497ae2a42be139602174c5de))
* input color fix ([664e76e](https://github.com/n8design/htwoo/commit/664e76e9689c09a3776db676041e6bde75ec8650))
* Month, Week, Date / Time local added ([9ae6f3f](https://github.com/n8design/htwoo/commit/9ae6f3fca022a8cd627001a41b47b47c2d86e7d0))
* No-code accodrion added ([5c2347f](https://github.com/n8design/htwoo/commit/5c2347ff2fb2582c99b541eae9ec78230bc4440f))
* Password, phone, email and URL text fields added ([51edf7e](https://github.com/n8design/htwoo/commit/51edf7e328a8579d0bb5823f53e7af5c134b4167))
* Pattern Labs - added random number generator ([d6e88b4](https://github.com/n8design/htwoo/commit/d6e88b44d5b251396c106c9cf2fde02047ebdb64))
* Tooltips added ([0764f24](https://github.com/n8design/htwoo/commit/0764f24bc8662905b8db545ded70637ff8d471b0))



## [1.2.4](https://github.com/n8design/htwoo/compare/htwoo-core-v1.2.3...htwoo-core-v1.2.4) (2022-09-15)



## [1.2.3](https://github.com/n8design/htwoo/compare/htwoo-core-v1.2.2...htwoo-core-v1.2.3) (2022-08-25)



## [1.2.2](https://github.com/n8design/htwoo/compare/htwoo-core-v1.2.1...htwoo-core-v1.2.2) (2022-08-01)



## [1.2.1](https://github.com/n8design/htwoo/compare/htwoo-core-v1.2.0...htwoo-core-v1.2.1) (2022-07-28)



## [1.2.0](https://github.com/n8design/htwoo/compare/htwoo-core-v1.1.1...htwoo-core-v1.2.0) (2022-07-27)



## [1.1.1](https://github.com/n8design/htwoo/compare/htwoo-core-v1.1.0...htwoo-core-v1.1.1) (2022-07-15)



## [1.1.0](https://github.com/n8design/htwoo/compare/htwoo-core-v1.0.0...htwoo-core-v1.1.0) (2022-06-21)



## [1.0.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.7.0...htwoo-core-v1.0.0) (2022-06-20)



## [0.7.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.6.0...htwoo-core-v0.7.0) (2022-05-13)



## [0.6.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.6.0-beta1...htwoo-core-v0.6.0) (2022-04-14)



## [0.6.0-beta1](https://github.com/n8design/htwoo/compare/htwoo-core-v0.5.1...htwoo-core-v0.6.0-beta1) (2022-03-14)



## [0.5.1](https://github.com/n8design/htwoo/compare/htwoo-core-v0.5.0...htwoo-core-v0.5.1) (2022-03-14)



## [0.5.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.4.0...htwoo-core-v0.5.0) (2022-03-11)



## [0.4.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.4.0-beta4...htwoo-core-v0.4.0) (2021-12-01)



## [0.4.0-beta4](https://github.com/n8design/htwoo/compare/htwoo-core-v0.4.0-beta3...htwoo-core-v0.4.0-beta4) (2021-06-24)



## [0.4.0-beta3](https://github.com/n8design/htwoo/compare/htwoo-core-v0.4.0-beta2...htwoo-core-v0.4.0-beta3) (2021-06-23)



## [0.4.0-beta2](https://github.com/n8design/htwoo/compare/htwoo-core-v0.3.0...htwoo-core-v0.4.0-beta2) (2021-06-23)



## [0.3.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.2.2...htwoo-core-v0.3.0) (2021-06-22)



## [0.2.2](https://github.com/n8design/htwoo/compare/htwoo-core-v0.2.1...htwoo-core-v0.2.2) (2021-06-14)



## [0.2.1](https://github.com/n8design/htwoo/compare/htwoo-core-v0.2.0...htwoo-core-v0.2.1) (2021-05-27)



## [0.2.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.1.0...htwoo-core-v0.2.0) (2021-05-27)



## [0.1.0](https://github.com/n8design/htwoo/compare/htwoo-core-v0.0.0-alpha.2...htwoo-core-v0.1.0) (2021-05-27)



## [0.0.0-alpha.2](https://github.com/n8design/htwoo/compare/htwoo-core-v0.0.0-alpha.1...htwoo-core-v0.0.0-alpha.2) (2021-04-27)



# 0.0.0-alpha.1 (2021-04-27)



# 2.7.0 (2024-11-28)


### Bug Fixes

* [CSS] change button behaviour from flex to inline-flex. ([79355db](https://github.com/n8design/htwoo/commit/79355db056b244afeeeb65d42532300af45825a8))
* [CSS] fixes grow input-text of searchbox in flex-boxes ([d89680e](https://github.com/n8design/htwoo/commit/d89680e8312444e984b7c2302435b7a9f56344e5))
* [CSS] fixing color asignments ([94dd8a6](https://github.com/n8design/htwoo/commit/94dd8a6f12cce6942b963e96ab2011b61efeac99))
* [CSS] overflow issues on select drop-down boxes ([407f1d6](https://github.com/n8design/htwoo/commit/407f1d648d6c28bb6e53d82b0cc43aa714ebd130))
* [CSS] Update minor style bugs ([dd1edfd](https://github.com/n8design/htwoo/commit/dd1edfdc4e4c1e76abd4762a53b7f5ff38742df9))
* [misc] update close button for dialog ([43c1504](https://github.com/n8design/htwoo/commit/43c1504a90751026ec17f525b0ae3bcf0df6c502))
* [WAI-ARIA] added hidden-visually global style ([2f845f2](https://github.com/n8design/htwoo/commit/2f845f2af9ebbe3a80d31be4f0bb30c709ece5f5))
* [wai-aria] removed role menu from <menu> ([2e36c1b](https://github.com/n8design/htwoo/commit/2e36c1beec1d95aebd5d4b7ca00f6dcf6b492aa5))
* added images for htwoo-patterns ([c4b774e](https://github.com/n8design/htwoo/commit/c4b774e051fa3af0659aee752113109429a5030b))
* Additional update to issue 104 ([bd459a4](https://github.com/n8design/htwoo/commit/bd459a47b9f71781d9e8803715e725aaf14a971e))
* Avatar, Presences and Persona Status ([a0dbbdd](https://github.com/n8design/htwoo/commit/a0dbbdd760c0a18586cbcc6f31e8f8a11d9bfaad))
* blank npm start behaviour when launched for development from htwoo/htwoo-core ([db09819](https://github.com/n8design/htwoo/commit/db09819b9921ea64360a3c831135900683ce42d2))
* border outline styles for dialogs ([0362d36](https://github.com/n8design/htwoo/commit/0362d36af07c370ec7393e29e55eee73b9b887c6))
* card-grid and card-grid-html ([e721864](https://github.com/n8design/htwoo/commit/e72186444bb10e1e672c529ebfe959db877bec5e))
* Changes in mixing height to use lh (lineheight) unit instead of rem based height ([43702fa](https://github.com/n8design/htwoo/commit/43702fa1223f058d0f0a666376d39025e2447a92))
* color order of buttons and buttons-primary ([ace33d7](https://github.com/n8design/htwoo/commit/ace33d7cb6533ee88e2ceb433e8eef534d49fbbe))
* ContextMenu and CommandButton Data binding ([1844fce](https://github.com/n8design/htwoo/commit/1844fce3a1301fb97bc3bf6162d4303a10467e51))
* CSS - Update font size for checkbox and radio button label ([fa17d9f](https://github.com/n8design/htwoo/commit/fa17d9f2ed9a4a05f7f9af8a5000aae5c7deed11))
* CSS Height and Width tweak of input datea and time ([e36eaab](https://github.com/n8design/htwoo/commit/e36eaab0397a6fc04438ff178ea157a363d3acfa))
* **CSS:** [#114](https://github.com/n8design/htwoo/issues/114) Style update to support 5 levels of depth ([c792d1c](https://github.com/n8design/htwoo/commit/c792d1c784a956273cc3a7b80f2ca7b7dca4a9b4))
* **CSS:** [#117](https://github.com/n8design/htwoo/issues/117) transparent border over command bar removed ([38be681](https://github.com/n8design/htwoo/commit/38be681f89d894bfd1dd4bc0bdbd045b5567c506))
* **css:** [#124](https://github.com/n8design/htwoo/issues/124) Updated width on cmdbar overflow ([4c00657](https://github.com/n8design/htwoo/commit/4c00657f31ef39530aeab175e5b968823d75f8a0))
* **css:** [#125](https://github.com/n8design/htwoo/issues/125) - Updated font-weight on table headers ([07ba1f7](https://github.com/n8design/htwoo/commit/07ba1f71d3e6db65411b82b7efc7894caddbfa3c))
* **CSS:** [#129](https://github.com/n8design/htwoo/issues/129) added dark mode support for dialogs and input fields ([7bf9c33](https://github.com/n8design/htwoo/commit/7bf9c33f01ad18db0c5d541a23eb67c9d404b5d6))
* **CSS:** [#130](https://github.com/n8design/htwoo/issues/130) fix hover styles for vertical nav ([e87c368](https://github.com/n8design/htwoo/commit/e87c368b06fbec744e105988ced867f66f74e540))
* **CSS:** [#131](https://github.com/n8design/htwoo/issues/131) Update to hover behaviour when radio button and checkbox is disabled ([84447d2](https://github.com/n8design/htwoo/commit/84447d2a63b56439f942363134602c3e2b74474f))
* **css:** [#132](https://github.com/n8design/htwoo/issues/132) - Search box icon misalignment ([65a7853](https://github.com/n8design/htwoo/commit/65a78535ad3a3c44ba7d7063e3863d9970e8714b))
* **CSS:** [#134](https://github.com/n8design/htwoo/issues/134) style update on load indicator ([acb35fe](https://github.com/n8design/htwoo/commit/acb35fe2c2d6e1fcd678fca26ec2871a31467923))
* **css:** [#137](https://github.com/n8design/htwoo/issues/137) Add min-height to hoo-meta-list ([9770e26](https://github.com/n8design/htwoo/commit/9770e26cb91bc92c55ec83f28581296bc9628162))
* **CSS:** [#140](https://github.com/n8design/htwoo/issues/140) fix wrong font on buttons ([19ca4d4](https://github.com/n8design/htwoo/commit/19ca4d498458b53b8637679eb748048165f5b38e))
* **CSS:** [#141](https://github.com/n8design/htwoo/issues/141) disabled button flyout style ([452beae](https://github.com/n8design/htwoo/commit/452beae483f29199e65c942d7a55cc0ccb84313d))
* **CSS:** [#151](https://github.com/n8design/htwoo/issues/151) Color update on hover and documentation ([674e943](https://github.com/n8design/htwoo/commit/674e94326a211760b1dfc5069a3fe1b3e0f6cc06))
* **CSS:** [#92](https://github.com/n8design/htwoo/issues/92) Limit dialog to be not larger than the max viewport height and width of 100% ([f587a22](https://github.com/n8design/htwoo/commit/f587a227cd7a2c39011d1647b72afa195ac251f9))
* **css:** atoms-select-dropdown fixing sticky position overflow sizing ([805ed00](https://github.com/n8design/htwoo/commit/805ed006ca7d0fd68a1c722717cd3f351b79d5c8))
* **CSS:** Designtoken update for molecules-nav ([bd824f7](https://github.com/n8design/htwoo/commit/bd824f77c1d959b337b70378815ddf68efe18a8c))
* **CSS:** Fix extend issue for SharePoint Framework ([072ec48](https://github.com/n8design/htwoo/commit/072ec48084145d8402167ceb97edfaff02adbf6c))
* **CSS:** Fix overflow option on drop down ([6305ffd](https://github.com/n8design/htwoo/commit/6305ffdacdefefafbd90d087128927ab86ba5fad))
* **CSS:** fixes [#145](https://github.com/n8design/htwoo/issues/145) - Added disabled styles for various different buttons ([ee47a76](https://github.com/n8design/htwoo/commit/ee47a769e11d247f4cabd234a4a4da51183cfd38))
* **CSS:** fixes [#157](https://github.com/n8design/htwoo/issues/157) - Upate style for error oand descriptuon ([8e1206c](https://github.com/n8design/htwoo/commit/8e1206cde7806e03f26007ed5b2b7403c0a96267))
* **CSS:** Fixes padding jumping on focus within on number fields ([82b7a37](https://github.com/n8design/htwoo/commit/82b7a374d165238a7c672d9c408d618068f2c014))
* **css:** Height and widht handling optimisation for mobile dialogs ([023759d](https://github.com/n8design/htwoo/commit/023759d0458b03732fece8524c51bc959e64c79a))
* **CSS:** hoo-dialog block content height ([17fdee8](https://github.com/n8design/htwoo/commit/17fdee871f47ea5bb8a9735d1a3aa29da3d66688))
* **CSS:** hoo-nav style fixing ([b9d9035](https://github.com/n8design/htwoo/commit/b9d90358f46cb168141a7bd736089c492a0ff7d0))
* **CSS:** Image resizing in quick links ([ae89688](https://github.com/n8design/htwoo/commit/ae896880c8527bbc2b925d59e394ecb17d4eb559))
* **CSS:** Image resizing in quick links ([2db432d](https://github.com/n8design/htwoo/commit/2db432dc7ab017a1a182b1ee93d2dae0def3fc91))
* **css:** max-height on dialog box fixed ([0079eea](https://github.com/n8design/htwoo/commit/0079eea812e49ddc8d0bff8f63c5d8f4fa494d19))
* **CSS:** Optimisation Quicklinks responsive behavior ([b58dd49](https://github.com/n8design/htwoo/commit/b58dd4951173c0890b4d515ea17aaf31ae8ed5b4))
* **CSS:** Overflow issue in select drop down ([8eba646](https://github.com/n8design/htwoo/commit/8eba646889a2b842db5986cdc604a7241b153803))
* **CSS:** Prevent input fields in hoo-field to grow 100%; ([6ab621e](https://github.com/n8design/htwoo/commit/6ab621eacb879ed68aabc7251935ea89b0088e2a))
* **CSS:** Refactoring specificity on input styles ([3980657](https://github.com/n8design/htwoo/commit/3980657307d1203c04ee101fdff227059fcbb9c1))
* Data restructure card footer and minor style tweaks ([2e23820](https://github.com/n8design/htwoo/commit/2e23820ff23bb547ad5fd0a54199590e5fb6e386))
* Data structure avatars - Added htwoo-avatar.json ([de53995](https://github.com/n8design/htwoo/commit/de53995aac7f5444edb8632b4308931a6b8c58fd))
* data-binding for Teams Splash cards under templates and pages ([69ba892](https://github.com/n8design/htwoo/commit/69ba892b315a838a206a5834285c5064db76101f))
* **data:** changed select options to be alphabetically sorted ([3112afe](https://github.com/n8design/htwoo/commit/3112afe14d9f6742e4f218cf4dc8ee584fbdcf36))
* dialog button icon update ([a9c2300](https://github.com/n8design/htwoo/commit/a9c2300cb2801c170f8caccef333b70681a58b5b))
* Doc - Update on invalid fields ([3463c8d](https://github.com/n8design/htwoo/commit/3463c8da85d927e5f1766fe60b49807eeea3fb03))
* **docs:** fixes partially the atoms-select data model ([91cbc3c](https://github.com/n8design/htwoo/commit/91cbc3cd3097ded3c4a0df527064bfa0a286adbb))
* document card grid ([b6da44f](https://github.com/n8design/htwoo/commit/b6da44f630e9dd895f968f65b42f5fd378df7a0b))
* Facepile update new structure ([872d0ee](https://github.com/n8design/htwoo/commit/872d0ee9b96d81be83c3bfc7af2809c89043986b))
* fix aria-current value from "true" to "page" ([89f1fff](https://github.com/n8design/htwoo/commit/89f1fffb2fcf5d8e36bfb837a9a07ece132990af))
* Fixed references ([463b44e](https://github.com/n8design/htwoo/commit/463b44e85240a0312146b659dc2371cb91b2ef7c))
* Fixes getId and lastId handlebar helper function ([3d35efd](https://github.com/n8design/htwoo/commit/3d35efd01965efaa975f6ff4187c6ec34967b983))
* guicklinks grid media queries fixed ([95c62d0](https://github.com/n8design/htwoo/commit/95c62d00370388c960c7557857eedab4fc812b13))
* **hbs:** Fixed check for getLasId ([2d50e6e](https://github.com/n8design/htwoo/commit/2d50e6ed3cc3634f6a762618e5eae071ed7f8111))
* hoo-icon - removed 100% height/width ([eb2677d](https://github.com/n8design/htwoo/commit/eb2677de9a42a8bf8c8bf4c483b342bff4f8ed80))
* hoo-input-text - line-height adjusted ([18caea9](https://github.com/n8design/htwoo/commit/18caea92446830b2f32623b85c82a73778d0d698))
* **HTML,SVG:** Added <title> field to label svg icons properly ([8becca5](https://github.com/n8design/htwoo/commit/8becca5aaf52a5ac64008e9aed740cd9e20ce47b))
* **HTML:** [#114](https://github.com/n8design/htwoo/issues/114) Current vertial navigation now support up to five levels of depth ([9b8cf0d](https://github.com/n8design/htwoo/commit/9b8cf0d979d69cd719242b3cade9379aa3213771))
* **html:** [#123](https://github.com/n8design/htwoo/issues/123) revert back from menu to regular div and added additional role ([ca034c6](https://github.com/n8design/htwoo/commit/ca034c64586f5da2e42daca30497c75b8bf3e5a7))
* **HTML:** Added dynamic types to prefix and suffixed inputs ([ba3d5f0](https://github.com/n8design/htwoo/commit/ba3d5f0c18cdf3c61a19d175650752ca1958c14a))
* **HTML:** Allow to pass HTML code to the label of radio Buttons and checkbox Button to allow passing in for example <abbr/> abbrivation tags ([ba04156](https://github.com/n8design/htwoo/commit/ba041569326cff588bd17fd6e50e5412c7989d29))
* **HTML:** Allow to pass html markup into field description ([2b244b5](https://github.com/n8design/htwoo/commit/2b244b5e3fcf7245ce667cdda3e6f6681ccf74fd))
* **HTML:** atom-icon-button added to close message bar dialogs ([7f17717](https://github.com/n8design/htwoo/commit/7f17717bc95d8590903fbf6080710e74406ca3f4))
* **HTML:** Breadcrumb aria label added ([a294132](https://github.com/n8design/htwoo/commit/a294132f7c29d353afcd92bb5d69f5fab7d90513))
* **html:** Changed select drop down and group ([d00b664](https://github.com/n8design/htwoo/commit/d00b66445d5a51bd054a30a1ba354b173dd0e5dd))
* **HTML:** Cleanup of atoms-select to remove unused code ([d39af19](https://github.com/n8design/htwoo/commit/d39af19f678e330f41204162f81c1af0f1fa8b6a))
* **HTML:** Refactored Quick Links <div> to <article> ([13d159b](https://github.com/n8design/htwoo/commit/13d159bb68c44f8d52a9f5af66356bcc257ce438))
* htwoo.min.css ([11b13a3](https://github.com/n8design/htwoo/commit/11b13a359470eb622516d28af744c7fe0a69873e))
* **JS:** Fixes removal of empty groups from drop down ([95a6188](https://github.com/n8design/htwoo/commit/95a6188fa440557d54297af12517214d25249462))
* **JS:** Fixing open menu issue on hoo-select drop downs ([6db61b8](https://github.com/n8design/htwoo/commit/6db61b8df69a427ecf51e5935e5faea2981626d9))
* **js:** hoo-nav accessiblity behaviour update ([93aab90](https://github.com/n8design/htwoo/commit/93aab908954d310d0101ce90a5621998eac7854d))
* mispelling in script file ([124b247](https://github.com/n8design/htwoo/commit/124b24790611a9f73e22dcaf90d124a416975ffb))
* molecules-nav - update to use <menu> instead of <ul> ([09fe451](https://github.com/n8design/htwoo/commit/09fe451e428188955a4b125e4b0981b23a6dc928))
* mtag-label ([9f6112a](https://github.com/n8design/htwoo/commit/9f6112a46bebf550a360923f0c9a11fb89f2525a))
* Oveflow Button Flyout data-binding ([0183741](https://github.com/n8design/htwoo/commit/01837414092b9821521077da7f665cd94b3ae485))
* padding issues ([c8b72ab](https://github.com/n8design/htwoo/commit/c8b72ab6b3cdf2f722fd539179de3615c5a97ff0))
* pnp-search-grid CanvasVerticalSection ([2e9d5e0](https://github.com/n8design/htwoo/commit/2e9d5e0f8c8f4a66385e76422a0f8b7db8cd968d))
* pre-start script added for plugin-design ([859cfb1](https://github.com/n8design/htwoo/commit/859cfb12c94f2f522e461c8c814988c84158902e))
* refactoring of form ([ab272b0](https://github.com/n8design/htwoo/commit/ab272b09de3819a5023d9f676ce634ef252a6c41))
* refactoring of form ([346c8cd](https://github.com/n8design/htwoo/commit/346c8cd7054d191b2ef5246e3fbb3e54c0f1a563))
* relative path issue in SPFx ([607fd38](https://github.com/n8design/htwoo/commit/607fd38cd4d6996df36610db46f3a62d309021ac))
* remove debug message ([2fc80d3](https://github.com/n8design/htwoo/commit/2fc80d35146f97054469211a9366a9e92486f596))
* remove legacy support for IE ([0943dc6](https://github.com/n8design/htwoo/commit/0943dc64cb077ae8c4d61acb8d515ea91122ebcf))
* remove mandatory href from quicklinks ([8fb7563](https://github.com/n8design/htwoo/commit/8fb7563cec73e3b1da6288e3f40e7a55a842fbe6))
* removes -webkit-details-marker ([ba9dabc](https://github.com/n8design/htwoo/commit/ba9dabc5b07bd44eabb163c0410a0cb29e8dcbf0))
* Search Icon background updated ([40112d1](https://github.com/n8design/htwoo/commit/40112d10a9329967e2aa3cd59b278339d14cf702))
* task update to add images to pl library ([ffcbd7b](https://github.com/n8design/htwoo/commit/ffcbd7bb53e7fec47f21b80de8bab5b7ffcd60df))
* Teams Splash Screen - new data structure ([1456407](https://github.com/n8design/htwoo/commit/1456407f756d435fe7de012fcb9a94453e190618))
* theme switcher ([9d770f5](https://github.com/n8design/htwoo/commit/9d770f5e80edd5ce82511ba079dda023c67e0f0c))
* theme switcher ([4abc2a1](https://github.com/n8design/htwoo/commit/4abc2a1b331ab008e113473c6e8a0bcf818b9dca))
* update component in htwoo-core ([2b215d9](https://github.com/n8design/htwoo/commit/2b215d9bd17f0fddc8412fe356c031e8d8ffac06))
* Update icon names ([66509a6](https://github.com/n8design/htwoo/commit/66509a6f6f83cc1d58641c40d2a66b2f6da1ae17))
* update molecule-card-image to <figure> ([db32a9a](https://github.com/n8design/htwoo/commit/db32a9a2797096e2496427790edb4f97e5f7bdca))


### Features

* [CSS] Statusbar / Message Bar added ([10fdb67](https://github.com/n8design/htwoo/commit/10fdb67733cf74b948ecd113ec0b9f646c6265d6))
* [HTML] Dialog as bottom bar ([a37245f](https://github.com/n8design/htwoo/commit/a37245fe9b3ff45c7516b1a52884d55ab45bbab6))
* [HTML] Dialog as top bar ([5f96dcc](https://github.com/n8design/htwoo/commit/5f96dcc62a223163d16bd01a85311eb6a8c01c63))
* [HTML] iFrame web parts added ([586b0f6](https://github.com/n8design/htwoo/commit/586b0f66ac18a7297e8327e7909467461871ef06))
* [HTML] Statusbar / Message Bar added ([e3b875a](https://github.com/n8design/htwoo/commit/e3b875a4a043ba77d7a9092c2bbd59af2e61a132))
* Added <h1> title to rendered pages ([6ced6d4](https://github.com/n8design/htwoo/commit/6ced6d47c3bf46c7d24bff5f6250050d2700fca6))
* Added avatar showcase ([191ca4d](https://github.com/n8design/htwoo/commit/191ca4d585b0cdecc9f6512109adc4f23d5767c3))
* added pivot bar tester ([46d60cc](https://github.com/n8design/htwoo/commit/46d60ccc802fc3f74e8beb907aa2dd1086eef796))
* **alpha:** Code for input masking added. currently early alpha version just for testing for now ([142a448](https://github.com/n8design/htwoo/commit/142a4485e4e05f6fb72c6016050a547a243fbd81))
* **Assets:** Media player assets added ([0005e7a](https://github.com/n8design/htwoo/commit/0005e7a091dcead8f7618d808f1aeccd81e7f00c))
* **Core:** Handlebars `dynamicPartial` funtion added to core functionality ([2928577](https://github.com/n8design/htwoo/commit/29285779e803e2aa8a52f78aaaca5bbf6112df5b))
* CSS - make date and time picker icon same between Chrome and Edge ([0d1567d](https://github.com/n8design/htwoo/commit/0d1567d3a98955c05ae88863d244cc79509a125a))
* **CSS:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link styling ([a92c50a](https://github.com/n8design/htwoo/commit/a92c50a2d8a21ea6e0fe318c2846af734d42fcde))
* **css:** Added styles for form field, input description and validation message ([298dba8](https://github.com/n8design/htwoo/commit/298dba83405e5f8a956ff1e1b4b9de2240caeaa0))
* **CSS:** Command Button as link styling ([583018c](https://github.com/n8design/htwoo/commit/583018c848e940d9246d884ece9faaebb5401ad6))
* **CSS:** Mediaplayer CSS ([99f7504](https://github.com/n8design/htwoo/commit/99f7504c8f00c676efc23bc1e962adb3c7951ac5))
* **CSS:** Readonly styles added for input fields ([f76ced9](https://github.com/n8design/htwoo/commit/f76ced95276e635ddfc678cced21ac9c5b630854))
* **CSS:** readonly styles for .hoo-input-time and .hoo-input-date ([b3d6a21](https://github.com/n8design/htwoo/commit/b3d6a2118efb2e2f16a9ab4d3e889a23c933b3dc))
* **CSS:** Update for quick link styles ([6dfe80c](https://github.com/n8design/htwoo/commit/6dfe80c4393aeb4f393aafd65b98fdf35f746fb4))
* **CSS:** Updated vertical nav to use CSS variables ([66bc5b8](https://github.com/n8design/htwoo/commit/66bc5b8faa0ab39386f6a33784b56d199f9fdd3e))
* **DATA:** Media player default data added ([a463201](https://github.com/n8design/htwoo/commit/a46320145954be72594949a9de5903efba089568))
* **data:** Update json properties for label, input, description and error message ([34a144d](https://github.com/n8design/htwoo/commit/34a144da9e7b73fde6def7f3ec7326c4f1e3b9f7))
* **demo:** Select mentu with grouped entries ([7b57f6a](https://github.com/n8design/htwoo/commit/7b57f6abd289dafd388398ead23426a29c5c48a2))
* **fieldset:** HTML fieldset support added - style modifier includes default, no-outline and raised ([46e4ad3](https://github.com/n8design/htwoo/commit/46e4ad3e778ec3ad2032c0450ada9dd6003195ba))
* Fluent UI / hTWOo UI icon tool finder and downloader added ([01a8834](https://github.com/n8design/htwoo/commit/01a88346691170e8b22a8679341fe1e5ec1d7103))
* **HTML:** [#154](https://github.com/n8design/htwoo/issues/154) Command Button as link ([646b5aa](https://github.com/n8design/htwoo/commit/646b5aae76e3ad6aa5f47fb373f9c43291db9c11))
* **HTML:** Added input description and validation message ([604a686](https://github.com/n8design/htwoo/commit/604a686fb2bfa1f3def3d482b51d233c43b76af0))
* **HTML:** Added Molecule for Vimeo Player ([d4f8d9a](https://github.com/n8design/htwoo/commit/d4f8d9a678d0b772ed59b396320143b42351f83c))
* **HTML:** Atoms text-area added ([2073dd1](https://github.com/n8design/htwoo/commit/2073dd163d64128073de0834293abecd9729340d))
* **HTML:** Command Button as link ([bdd0319](https://github.com/n8design/htwoo/commit/bdd0319f3ecaa877d61651afce0d3c2228ea1e4b))
* **HTML:** Facility management - New Form ([0353bfc](https://github.com/n8design/htwoo/commit/0353bfcb09e8d4be92d6733338e231d8487c543a))
* **HTML:** HTML legend element support added ([53c70d4](https://github.com/n8design/htwoo/commit/53c70d49b5cd9300326e6fecbd06cb2536d1237a))
* **HTML:** Icon button with menu added ([59aea91](https://github.com/n8design/htwoo/commit/59aea91fcc8e54097c0b56cbaf8be996c04ef630))
* **HTML:** input[type="file"] support added, inclusive drag and drop files ([146f96a](https://github.com/n8design/htwoo/commit/146f96a555d6a194fdd657d363fc47b7f7a18099))
* **HTML:** Molecule form field added ([db548bd](https://github.com/n8design/htwoo/commit/db548bd86af56cfd718b1268444ae25a1f4b1e75))
* **hTML:** New Quick Link styles added: ([3b6380e](https://github.com/n8design/htwoo/commit/3b6380ef4218726fedb40948b2fef6f8e7819801))
* **HTML:** Organism for Viemo Video player added ([60ac856](https://github.com/n8design/htwoo/commit/60ac856e26b9b4ee9efb117608e3dc9adfab27da))
* **HTML:** Quick Links styles for tiles and grid layouts added ([a8cc295](https://github.com/n8design/htwoo/commit/a8cc295b6159bde4b692b7e07841b10d53296900))
* **HTML:** Video Player molecules added ([cbe34db](https://github.com/n8design/htwoo/commit/cbe34db63106ef48a242d2b9d5bd3d689ae2a7fc))
* **HTML:** Video Player organisms added ([9fc969c](https://github.com/n8design/htwoo/commit/9fc969ce1d893a522b92acae45069e0c1b76ad1a))
* hTWOo npm workspace configuration added ([90852ba](https://github.com/n8design/htwoo/commit/90852baf104ce023ba72eeaf24d513ae156b1ca1))
* Icon Finder annotation added ([d9102d1](https://github.com/n8design/htwoo/commit/d9102d1044423967d9e14ae92b4e3ef80ca03b4b))
* Icon Search added ([a9aa968](https://github.com/n8design/htwoo/commit/a9aa968a2fc4f7dd9f4b1b017a34b2f577822faa))
* Implementation of auto-generated changelog ([7727048](https://github.com/n8design/htwoo/commit/77270488f2adfa886d927f889de84af0feb9920d))
* Implementation on Quick Links, Quick Links Grid and PnP Search Grid ([93c9ef7](https://github.com/n8design/htwoo/commit/93c9ef7e60493a3a497ae2a42be139602174c5de))
* input color fix ([664e76e](https://github.com/n8design/htwoo/commit/664e76e9689c09a3776db676041e6bde75ec8650))
* Make input field, label, description and validation message connectable via ids ([2c4be98](https://github.com/n8design/htwoo/commit/2c4be9823b12eee89af5f929d140af91e674bb36))
* Month, Week, Date / Time local added ([9ae6f3f](https://github.com/n8design/htwoo/commit/9ae6f3fca022a8cd627001a41b47b47c2d86e7d0))
* No-code accodrion added ([5c2347f](https://github.com/n8design/htwoo/commit/5c2347ff2fb2582c99b541eae9ec78230bc4440f))
* Password, phone, email and URL text fields added ([51edf7e](https://github.com/n8design/htwoo/commit/51edf7e328a8579d0bb5823f53e7af5c134b4167))
* Pattern Labs - added random number generator ([d6e88b4](https://github.com/n8design/htwoo/commit/d6e88b44d5b251396c106c9cf2fde02047ebdb64))
* Tooltips added ([0764f24](https://github.com/n8design/htwoo/commit/0764f24bc8662905b8db545ded70637ff8d471b0))
* Update core dialog component ([56fe83a](https://github.com/n8design/htwoo/commit/56fe83ad338781d424f33706ccb59be27797254e))
* Update design for valiadation and description ([6e0cbd1](https://github.com/n8design/htwoo/commit/6e0cbd19f441d851d0a9d79ab9c92188e3018382))


### Performance Improvements

* Updated to latest htwoo-core dependencies ([e5106cc](https://github.com/n8design/htwoo/commit/e5106cc3b19b515ebe0bd49fe3f21fd1b2a76ba1))



