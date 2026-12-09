[![Deploy Eleventy site to GitHub Pages](https://github.com/dwashington62/dwashington62.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/dwashington62/dwashington62.github.io/actions/workflows/deploy.yml)
# Daryl M. Washington - Portfolio (Eleventy)

Faith. Justice. Memory. Belonging.

## Run locally
```
npm install @11ty/eleventy@canary --save-exact
npm install
npm run dev
```
Then open http://localhost:8080. Every build also creates the Pagefind search index in `_site/pagefind/`.
Open search with the magnifier icon or Ctrl/Cmd + K.

## Folder layout
```
src/                 all site source files
  _data/site.json    site settings (editable in Pages CMS)
  _includes/         layouts, header, footer, search dialog
  assets/            css, images, one small search script
  blog/              all blog posts from Humanities Commons (editable in Pages CMS)
  pages/             all portfolio pages from Humanities Commons (editable in Pages CMS)
  index.njk          one-page home
.pages.yml           Pages CMS setup
eleventy.config.js   Eleventy setup (source folder = src)
```

## Edit content with Pages CMS
Push this repo to GitHub, sign in at https://app.pagescms.org with GitHub, and open the repo.
Blog posts and site settings appear as editable forms; saving commits to GitHub.

## Publish to GitHub
```
git init
git add .
git commit -m "Eleventy portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## Accessibility (WCAG 2.1 AA)
Skip link, labelled landmarks and navigation, visible focus outlines, keyboard-accessible search dialog,
text alternatives, decorative icons hidden from screen readers, reduced-motion support,
and text colors checked at 4.5:1 contrast or better.

## Content from Humanities Commons
Every post and portfolio page was brought over from https://dwashington62.hcommons.org/.
Each one keeps a `canonical` link back to its original address, so search engines treat
Humanities Commons as the original source. Pages left out: sample-page (WordPress sample page); 55-2 (code test page (raw HTML code)); digital-humanities-portfolio-by-daryl-washington (HTML copy of this same design); about-resisting-nationalism-and-christian-hegemony (duplicate of About).
