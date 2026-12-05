# Sam Farmer website

React + Vite site, deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`.

The site will be at `https://<user>.github.io/<repo>/`.

`vite.config.js` uses `base: './'` so the build works at any path. If you add client-side routing later, set `base` to `'/<repo>/'` instead.
