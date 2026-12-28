# Abid Azmain — Portfolio Website

Static site for GitHub Pages. No build step.

## Files
- `index.html` — main portfolio page
- `resume.html` — resume page
- `style.css`, `script.js` — styles and animations
- `assets/` — portrait, AA logo, resume PDF, work cover images

## Deploy on GitHub Pages (beginner steps)
1. Log in to GitHub and create a new repository named exactly `YOUR-USERNAME.github.io`
   (replace YOUR-USERNAME with your GitHub username). Keep it Public.
2. On the repo page, click **Add file → Upload files**.
3. Upload only the launch files: `index.html`, `resume.html`, `style.css`,
   `script.js`, `README.md` and the `assets` folder. Do NOT upload `preview.html`
   (the 6.9MB self-contained preview) or `BRIEF.md`. Click **Commit changes**.
   A ready-made clean upload pack is at
   `workspace/proactivity/portfolio-launch-2026-12-28/abid-portfolio-github-upload.zip`.
   Before publishing, change the relative `og:image` path in `index.html`
   to the absolute live URL (e.g. `https://YOUR-USERNAME.github.io/assets/og-share.jpg`).
4. Go to **Settings → Pages**. Under "Build and deployment", Source = **Deploy from a branch**,
   Branch = **main**, folder = **/ (root)**. Save.
5. Wait 1–2 minutes, then open `https://YOUR-USERNAME.github.io` — your site is live.
6. To update later: upload the changed files again (Add file → Upload files) and commit.

## Custom domain (optional, later)
Buy a domain (e.g. from Namecheap/Cloudflare), then in **Settings → Pages → Custom domain**
enter it and follow GitHub's DNS instructions at your registrar. Enable "Enforce HTTPS".

## Notes
- Works cards use real Behance covers and link to their exact Behance projects.
- Gilroy is self-hosted in `assets/fonts/` and used throughout.
- `assets/logo.png` is Abid's exact supplied AA logo file; do not redraw it.
- The downloadable resume PDF is the file Abid supplied, used as-is.
- Share-preview image: `assets/og-share.jpg` (1200x630), wired via og/twitter tags.
