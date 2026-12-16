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
Five of their URLs redirect to the same pattern in hTWOo Core's Pattern Lab, `/htwoo-core/?p=<pattern>`, which
`redirectFrom` can't name. They are the three that other sites link to and the two with the most visits. Every
other `/components/` URL is a 404.

| Old URL | Goes to |
|---|---|
| `/components/atoms/buttons/button-icon/` | `/htwoo-core/?p=atoms-buttons-button-icon` |
| `/components/atoms/grid/grid/` | `/htwoo-core/?p=atoms-grid-grid` |
| `/components/molecules/quick-links/ql-tiles-large/` | `/htwoo-core/?p=molecules-quick-links-ql-tiles-large` |
| `/components/templates/teams/teams-dashboard/` | `/htwoo-core/?p=templates-teams-teams-dashboard` |
| `/components/organism/quick-links-grid/quick-links-tiles-grid/` | `/htwoo-core/?p=organism-quick-links-grid-quick-links-tiles-grid` |
