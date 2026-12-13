# Alexander Dimitrov — Portfolio

Personal portfolio of Alexander Dimitrov, Senior Product & UI/UX Designer.
A plain static site: HTML pages, one image folder, no build step.

## Structure

```
index.html              Home page
work/                   Case studies, one HTML file each
  zonguru-v2.html
  helix.html
  zonguru-brand.html
  saas-suite.html
  tilstar-brand.html
  tilstar-web.html
  bevvy.html
  skoot.html
  qualkey.html
  whitepeak.html
  percuro.html
images/                 All images, one folder per case study
favicon.svg
404.html                Shown for any missing page
```

## Making a change

- **Text:** open the page on github.com, click the pencil icon, edit, and commit.
  The live site updates within a minute or two.
- **Images:** upload the new file to the right folder in `images/`, keeping the same
  file name to replace an image, or update the `src` in the page for a new one.
  WebP or JPG at about 1920px wide works best.
- **A new case study:** copy an existing file in `work/`, change its text and image paths,
  and add a card or row for it on `index.html`.

## Custom domain

Add a file named `CNAME` containing just the domain (for example `alexanderdimitrov.com`),
then point the domain's DNS at GitHub Pages: see GitHub's guide,
"Managing a custom domain for your GitHub Pages site".
