#!/usr/bin/env node

/**
 * Writes the package's deprecated Teams theme paths.
 *
 * The four Teams colour sets used to live in src/styles/00-base/colors/ and shipped as
 * lib/sass/00-base/colors/<name>.scss. They are themes now (themes/<theme>.theme.scss, shipped as
 * lib/sass/themes/). So that a consumer's @use of an old path keeps compiling, the package gets a file at each old
 * path that forwards to the theme. The old paths are deprecated and go in hTWOo 3.0.
 */

const fs = require('fs');
const path = require('path');

const colors = path.resolve(__dirname, '..', '..', 'packages', 'htwoo-core', 'lib', 'sass', '00-base', 'colors');

// old file name (without .scss) -> theme name
const FORWARDS = {
  TeamsTheme: 'teams-theme',
  TeamsThemeDarkMode: 'teams-theme-dark-mode',
  'TeamsThemeDarkMode-fixed': 'teams-theme-dark-mode-fixed',
  TeamsThemeHighContrast: 'teams-theme-high-contrast'
};

fs.mkdirSync(colors, { recursive: true });
for (const [oldName, theme] of Object.entries(FORWARDS)) {
  const body = `// Deprecated: kept for compatibility, removed in hTWOo 3.0. Use themes/${theme}.theme.scss.\n` +
    `@forward "../../themes/${theme}.theme";\n`;
  fs.writeFileSync(path.join(colors, `${oldName}.scss`), body);
}
console.log(`${Object.keys(FORWARDS).length} deprecated Teams theme paths written to ${path.relative(process.cwd(), colors)}`);
