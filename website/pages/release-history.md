---
layout: page
title: Release History
description: Release notes of the early hTWOo Core versions, from v0.4.1 back.
---

## v0.4.1
- Minor state fixes with Radio Buttons and Check Boxes

## v0.4.0
- New component scss file that encapsulate all previous components
```tsx
@import 'node_modules/@n8d/htwoo-core/lib/components/all'
```
- Add new shimmer image placeholders for various ratios - [squared](https://htwoo.io/htwoo-core/atoms/loading/shimmer-squared/), [16:9](https://htwoo.io/htwoo-core/atoms/loading/shimmer-img/variants/), [16:10](https://htwoo.io/htwoo-core/atoms/loading/shimmer-img/variants/) images
- Microsoft Teams [Toolbar](https://htwoo.io/htwoo-core/molecules/menus/teams-toolbar/) and first draft of Microsoft Teams [Dashboard](https://htwoo.io/htwoo-core/templates/teams/teams-dashboard/)
- Template implementation of a responsive [Card Grid](https://htwoo.io/htwoo-core/templates/card.grid/card-grid/)
- Text overlfow fix for card layouts
- Adjustment of image borders
- **EXPERIMENTAL:** JavaScript supports now AMD, CommonJS and UMD in `dist`folder of package. untransformed JavaScript still remains in the `lib` folder.

**Documentation:** [Component Library and Style Guide - v0.4.0](/htwoo-core)

## v0.3.0
- Adds [placeholder loading animation](https://htwoo.io/htwoo-core/atoms/loading/) aka Shimmer effects
- Adds [card layouts](https://htwoo.io/htwoo-core/organism/cards/teams-splash-card/) for Microsoft Teams
- Adds based on card layouts the Micorosoft Teams [splash screens template](https://htwoo.io/htwoo-core/templates/teams/teams-splash-screen-multi/) and [splash screens layouts](https://htwoo.io/htwoo-core/pages/teams/)

**Documentation:** [Component Library and Style Guide](/htwoo-core)

## v0.2.0
- Adds overflow control to [pivotbar](https://htwoo.io/htwoo-core/molecules/menus/pivotbar-overflow/) and [Command Bars](https://htwoo.io/htwoo-core/molecules/menus/cmdbar-overflow/) - Feature Request [#11](https://github.com/n8design/htwoo/issues/11)
- Documentation update
- Fixies on color handling especially on dark theme

**Documentation:** [Component Library and Style Guide](/htwoo-core)

## v0.1.0

Initial release