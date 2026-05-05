# my-repos-hub

A single landing page that indexes every repository on my GitHub — study dashboards, exam prep sites, research pipelines, tutoring resources, and tools.

**Live site:** https://aidanjmeyers.github.io/my-repos-hub/

## How it works

- `index.html` — page structure
- `styles.css` — styling (light/dark theme, responsive grid)
- `repos.js` — curated list of repositories with descriptions and categories
- `app.js` — search, filtering, and rendering

To add a new repo, append an entry to the `window.REPOS` array in `repos.js`, commit, and push. GitHub Pages will rebuild automatically.
