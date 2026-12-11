# Arnel Agusdan — Portfolio

A minimalist, interactive single-page portfolio. No build step, no
dependencies, no frameworks — just HTML, CSS, and vanilla JavaScript, ready to
host on **GitHub Pages** for free.

## Features

- Minimalist design with a single sharp accent and mono/sans type pairing
- **Interactive:** ⌘K / Ctrl-K command palette, mouse spotlight, scroll-progress
  bar, typewriter role text, count-up stats, filterable project grid, magnetic
  buttons, 3D card tilt, animated flagship pipeline canvas, and animated
  per-project SVG mini-diagrams
- Light / dark mode toggle (remembers your choice)
- Scroll-spy navigation + mobile menu
- Accessible (skip link, keyboard focus, `prefers-reduced-motion` support)
- Sections: Hero, Stats, About, Experience, Selected work, Stack, Contact

> **Edit the Experience** entries directly in `index.html` (the `.timeline`
> list) — update roles, dates, and bullets to match your history.

> **Note on content:** projects are described by engineering *capability* —
> reverse engineering, simulation, QA/security, automation, tooling — without
> naming specific titles or exposing any extracted data. Edit freely.

## File structure

```
.
├── index.html        # structure / content
├── css/styles.css    # styling + theming
├── js/main.js         # all interactivity + the project list
├── .nojekyll          # tells GitHub Pages to serve files as-is
└── README.md
```

## Make it yours

- **Projects** live in the `PROJECTS` array at the top of `js/main.js` —
  add, remove, or reorder entries (each has `title`, `cat`, `catLabel`,
  `desc`, `tags`). Filter categories: `web`, `data`, `auto`, `tool`.
- **Flagship** project is the `.featured` block in `index.html`.
- **Links** — update the GitHub `href="#"` in the Contact section and footer.
- **Accent colour** — change `--accent` in `css/styles.css` (one value per theme).

## Run it locally

Just open `index.html` in your browser. Or, for a local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Host it on GitHub Pages

### 1. Create a repository on GitHub

Go to <https://github.com/new>, give it a name, and create it.

> **Tip:** If you name the repo `your-username.github.io`, your site will be
> served at `https://your-username.github.io`. Any other name serves it at
> `https://your-username.github.io/repo-name/`.

### 2. Push these files (run in this folder)

```powershell
git init
git add .
git commit -m "Add personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO` with your own.

### 3. Turn on GitHub Pages

1. On GitHub, open your repo → **Settings** → **Pages**
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**
3. Select branch **`main`** and folder **`/ (root)`**, then **Save**
4. Wait ~1 minute, then refresh — the page shows your live URL

That's it. Every time you `git push`, the site updates automatically.

---

Designed & built as a starting template — customize freely.
