# Krutika Gadge — Personal Portfolio

A single-page personal portfolio built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step.

## Run locally

Just open `index.html` in a browser, or serve the folder so relative paths behave correctly:

```powershell
# from inside the portfolio folder
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

### Option A — Netlify (drag & drop, no Git needed)

1. Go to https://app.netlify.com
2. Drag the entire `portfolio` folder onto the dashboard
3. Netlify gives you a live URL within seconds

### Option B — Netlify or Vercel via Git (auto-deploy on every push)

```powershell
# create a GitHub repo first, then:
git remote add origin https://github.com/<your-username>/portfolio.git
git branch -M main
git push -u origin main
```

Then connect the repo on [Netlify](https://app.netlify.com) or [Vercel](https://vercel.com). No build settings needed — publish directory is `.`.

## Before going live — placeholders to update

Search the codebase for `TODO` and replace these:

- **LinkedIn URL** in `index.html` (`<!-- TODO: replace # with actual LinkedIn profile URL -->`)
- **GitHub URL** in `index.html` (`<!-- TODO: replace # with actual GitHub profile URL -->`)

Optional polish:
- Replace the decorative monogram in the hero with a real headshot (`assets/profile.jpg`) — add an `<img>` inside `.hero-art` and remove `.orb-*` and `.monogram`.
- Point Netlify at a custom domain (e.g. `krutikagadge.com`).
- Update `assets/Krutika_Gadge_Resume.pdf` when the resume changes.

## File map

```
portfolio/
├── index.html              single-page site
├── styles.css              theme tokens + layout
├── script.js               mobile nav, scroll-reveal, active-link
├── netlify.toml            Netlify config (publish dir + security headers)
├── .gitignore
├── README.md
└── assets/
    ├── Krutika_Gadge_Resume.pdf
    └── favicon.svg
```

## Stack

- HTML5 (semantic), CSS3 (custom properties, grid, flex), vanilla JS
- Google Fonts: Inter + JetBrains Mono
- `IntersectionObserver` for scroll-reveal and active-link highlighting
- `prefers-reduced-motion` respected
