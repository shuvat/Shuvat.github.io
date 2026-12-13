# shuvat.github.io

Course summaries, study aids and Claude skills for Computer Science students.
Live site: https://shuvat.github.io

Built with [Astro Starlight](https://starlight.astro.build) and published automatically to GitHub Pages on every change to `main`.

## Adding content

| What | Where |
|---|---|
| A new course page | `src/content/docs/courses/<year>/<course-name>.md` |
| A new Claude skill page | `src/content/docs/claude-skills/<skill-name>.md` |
| A file to download (PDF, ZIP…) | `public/files/...`, then link to it from a page as `/files/...` |
| Homepage / about me | `src/content/docs/index.mdx` |
| Colours | `src/styles/custom.css` |

New folders and pages appear in the sidebar automatically. Each page needs a small header at the top:

```md
---
title: Data Structures
---
```

The site updates about 1–2 minutes after each commit (see the **Actions** tab).
