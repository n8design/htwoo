# Legacy redirects

Old URLs that Pattern Dump's `redirectFrom` can't take: routes that don't end in `/` (finding F-49), and targets
that aren't a page of the site. Each file is a redirect page written like Pattern Dump's own: a meta refresh to the page, relative
so it works under a fork's base path, `noindex`, and a canonical on htwoo.io. `pattern-dump.config.ts` publishes
the folder with `site.mounts`, outside the sitemap.

| Old URL | Goes to |
|---|---|
| `/how-to/how-to-spfx-react.html` | `/how-to/how-to-spfx-react/` |
| `/how-to/how-to-spfx-angular-elements.html` | `/how-to/how-to-spfx-angular-elements/` |

Both are linked from old pages elsewhere (lab.n8d.studio/htwoo/… forwards to the same path on htwoo.io) and were
404 on the Hugo site too. When Pattern Dump takes such routes, they become `redirectFrom` lines and this folder goes.

The Hugo site's component pages (`/components/`) are gone: their text promised behaviour the components don't have.
Five of their URLs redirect to the same pattern's page in hTWOo Core's workbench, which is a mount and so not a
page `redirectFrom` can name. They are the three that other sites link to and the two with the most visits. Every
other `/components/` URL is a 404.

| Old URL | Goes to |
|---|---|
| `/components/atoms/buttons/button-icon/` | `/htwoo-core/atoms/buttons/button-icon/` |
| `/components/atoms/grid/grid/` | `/htwoo-core/atoms/grid/` |
| `/components/molecules/quick-links/ql-tiles-large/` | `/htwoo-core/molecules/quick-links/ql-tiles-large/` |
| `/components/templates/teams/teams-dashboard/` | `/htwoo-core/templates/teams/teams-dashboard/` |
| `/components/organism/quick-links-grid/quick-links-tiles-grid/` | `/htwoo-core/organism/quick-links-grid/quick-links-tiles-grid/` |

hTWOo Core's own old addresses (Pattern Lab's `/htwoo-core/patterns/…` pages and `/htwoo-core/?p=<id>`) are kept by
htwoo-core's `pd:build` (`htwoo-core/scripts/workbench-build.mjs`), inside the workbench it builds.
