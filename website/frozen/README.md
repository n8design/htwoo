# Frozen component docs

What's left of the `/components/` pages as the Hugo site published them: the files those pages loaded from outside
`/components/`. The pages themselves (250, with their 42 feeds) and `/htwoo-components/` (their scripts and search
index) are removed, because their text promised behaviour the components don't have. Five of their URLs redirect
to hTWOo Core (`legacy/README.md`). No new work goes into this folder.

Built with the steps of the Hugo deploy workflow (`.github/workflows/hugo.yml`, Node 20, Hugo 0.108.0
extended) from htwoo `main` at `2297b8114` and the `docs` branch at `bc889ced5`:

| Folder | Published at | What it is |
|---|---|---|
| `assets/css/` | `/assets/css/` | the Hugo theme's stylesheet the pages link |
| `js/` | `/js/` | the Hugo theme's script the pages load |
| `images/` | `/images/` | the link-preview image the pages name |

`pattern-dump.config.ts` publishes each folder with `site.mounts`.
