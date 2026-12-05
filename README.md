# Sam Farmer website

React + Vite site, deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Push this folder to the `main` branch of https://github.com/jhemz/SamFarmer.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`.

The site will be at https://jhemz.github.io/SamFarmer/. `base: './'` in `vite.config.js` keeps paths relative, so it also works on a custom domain.
