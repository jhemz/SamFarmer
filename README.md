# Sam Farmer — pottery website

This is the website for Sam Farmer, a potter making reduction-fired stoneware on the edge of Dartmoor. It is a single page with five parts:

1. **Intro** at the top, with the main vase photo
2. **Selected work**, a gallery of photos with captions
3. **About**, with the studio photo and Sam's story
4. **For galleries & shops**, for trade enquiries
5. **Footer** at the bottom

The site is built with two tools you don't need to understand in depth: **React** (which builds the page) and **Vite** (which runs a preview on your computer and packages the site for the web). It is published for free with **GitHub Pages** at https://jhemz.github.io/SamFarmer/.

---

## Running the site on your Mac

### The first time

You only need to do these steps once.

1. **Install Node.js.** Go to https://nodejs.org, download the **LTS** version for macOS and run the installer. (Node is what runs the preview.)
2. **Open Terminal.** Press Cmd + Space, type `Terminal` and press Return.
3. **Get a copy of the site** (skip this if you already have the `~/Projects/SamFarmer` folder):

   ```sh
   mkdir -p ~/Projects
   cd ~/Projects
   git clone https://github.com/jhemz/SamFarmer.git
   ```

   If your Mac asks to install "command line developer tools", say yes, then run the `git clone` line again.
4. **Install the site's building blocks:**

   ```sh
   cd ~/Projects/SamFarmer
   npm install
   ```

   This creates a `node_modules` folder. It's big and you can ignore it.

### Every time you want to see the site

In Terminal:

```sh
cd ~/Projects/SamFarmer
npm run dev
```

Then open **http://localhost:5173** in your web browser. Leave Terminal open while you work. When you save a change to a file, the page in your browser updates by itself.

To stop the preview, click in the Terminal window and press **Ctrl + C**.

---

## Changing the words and pictures

You can edit the files in any text editor. A free, friendly one is Visual Studio Code (https://code.visualstudio.com). In it, use **File → Open Folder** and pick `~/Projects/SamFarmer`.

### Where things live

| What you want to change | File |
| --- | --- |
| All the words on the page, and which photos appear where | `src/App.jsx` |
| Colours, fonts and spacing | `src/App.css` and `src/index.css` |
| The browser tab title and the description search engines show | `index.html` |
| The photos themselves | `public/images/` |
| The little icon in the browser tab | `public/favicon.svg` |

### Editing text

Open `src/App.jsx` and find the sentence you want to change. Edit only the words between the tags, for example the words between `<p>` and `</p>`. Leave the bits in angle brackets `< >` and curly brackets `{ }` alone. Save, and check the browser.

A few things to know:

- Write `&amp;` where you want an "&" in the main text (as in `For galleries &amp; shops`).
- If the page goes blank or shows a red error after a change, you've probably deleted a bracket or quote mark by mistake. Press Cmd + Z to undo until it works again.

### Swapping a photo

The easiest way is to keep the same file name: put your new photo in `public/images/` with exactly the same name as the old one (for example `mug.jpg`), replacing it.

### Adding a new photo

1. Save it as a `.jpg` in `public/images/`, with a short lowercase name and hyphens instead of spaces, such as `tea-bowl.jpg`.
2. In `src/App.jsx`, find the list near the top called `rows`. Each photo looks like this:

   ```js
   { src: 'mug', caption: 'Mug' },
   ```

   `src` is the file name **without** `.jpg`, and `caption` is the text shown under it (also used as the description for people using screen readers). Add a line for your photo next to the others.
3. Each group of photos is one row on the page. `layout: 'thirds'` shows three photos side by side, and `layout: 'wide-narrow'` shows one wide and one narrow photo. Keep the number of photos in a row matching its layout.

Tip: photos under about 500 KB keep the site quick. Exporting at around 2000 pixels on the long side is plenty.

### Still to do: the trade email

The trade email isn't set up yet. There are two placeholders in `src/App.jsx`: one in the "For galleries & shops" section (`[ trade email — not set up yet ]`) and one in the footer (`Trade email: [to come]`). When you have the address, they can be turned into a clickable email link like this:

```html
<a href="mailto:you@example.com">you@example.com</a>
```

---

## Publishing changes to the live website

The live site updates itself whenever changes are pushed to the `main` branch on GitHub. An automatic job (described in `.github/workflows/deploy.yml`) builds the site and publishes it. It usually takes a minute or two.

### Sending your changes

In Terminal:

```sh
cd ~/Projects/SamFarmer
git add .
git commit -m "Describe what you changed"
git push
```

Then you can watch the progress in the **Actions** tab of https://github.com/jhemz/SamFarmer. A green tick means the new version is live.

Before pushing, it's worth checking the finished version works:

```sh
npm run build
npm run preview
```

This shows the packaged site at the address printed in Terminal (usually http://localhost:4173). Press Ctrl + C to stop it.

### One-time GitHub setup

This only needs doing once, by whoever owns the repository on GitHub:

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Source**, choose **GitHub Actions**.

### Notes for whoever maintains this

- The `.github` folder starts with a dot, so the Mac hides it in Finder. Press Cmd + Shift + . in Finder to show hidden files.
- `base: './'` in `vite.config.js` keeps all links relative, so the site works both at `jhemz.github.io/SamFarmer/` and on a custom domain later.
- `npm run build` puts the finished site in a `dist` folder. You never need to edit it.
- `src/assets/` holds leftover files from the Vite starter template. They aren't used by the page.

---

## Quick reference

| I want to... | Type in Terminal |
| --- | --- |
| Go to the site folder | `cd ~/Projects/SamFarmer` |
| Install building blocks (first time, or after a pull that changed `package.json`) | `npm install` |
| Preview while editing | `npm run dev`, then open http://localhost:5173 |
| Stop the preview | Ctrl + C |
| Get the latest version from GitHub | `git pull` |
| Publish my changes | `git add .` then `git commit -m "message"` then `git push` |
