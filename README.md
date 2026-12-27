# Moosefox Consulting

A fast, static one-page site for GitHub Pages. No build step, no npm dependencies — just HTML, CSS, and a tiny bit of JavaScript.

## Publish to GitHub Pages

1. Create a new GitHub repository and push this folder.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder.
5. Save. Your site will be live at `https://<username>.github.io/<repo-name>/`.

## Before you go live

- Optionally add a custom domain under **Settings → Pages → Custom domain**.

## Local preview

Open `index.html` in a browser, or run a simple local server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Structure

```
index.html      Page content
css/styles.css  Styles
js/main.js      Copy-address button + footer year
assets/fonts/   Figtree, self-hosted
favicon.svg     Tab icon
```
