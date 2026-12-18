# 7/2 Chetla Road — sale website

A single-page website for the sale of 7/2 Chetla Road, Kolkata 700027.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole website: text, drawings, styles and the enquiry form |
| `hero.jpg` | The opening photograph of the arched doorways and iron gate |
| `river.svg` | The line drawing of the Kolkata riverfront shown under the opening photograph |
| `sketch-a.jpg` … `sketch-d.jpg` | The four ink-and-watercolour drawings in "The site today, from the sketchbook" |
| `site-a.jpg` … `site-d.jpg` | The matching photographs revealed by the sliders (names and numbers removed) |
| `og-image.jpg` | The preview picture shown when the link is shared on WhatsApp, Facebook, LinkedIn or X |
| `favicon.svg` | The arched-door logo, shown in the browser tab |
| `README.md` | These instructions (not shown on the site) |

Fonts (Manrope, Noto Sans Bengali for the Bengali text, and Kalam for the handwritten labels) load from Google Fonts. The hand-drawn look of the drawings is made in the page itself by the rough.js library, which is included inside `index.html`, so nothing else needs uploading.

## Put it on GitHub Pages

1. Sign in at github.com and click **New repository**. Give it a name, for example `chetla-road`. On a free GitHub account the repository must be **Public** for GitHub Pages to work.
2. In the new repository, click **Add file → Upload files**, drag in all the files in this folder, and click **Commit changes**. Keep the files at the top level, not inside a folder.
3. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the branch **main** and the folder **/ (root)**, and click **Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/chetla-road/` (with your own username and repository name). The address also appears at the top of the Pages settings.

## After it is live

**Link previews.** This copy is already set up for https://chetlaroad.github.io/. If the address ever changes, WhatsApp and Facebook need the full address of the preview picture. In `index.html`, change

```html
<meta property="og:image" content="og-image.jpg">
```

to the full address, for example

```html
<meta property="og:image" content="https://YOUR-USERNAME.github.io/chetla-road/og-image.jpg">
```

**Your own domain (optional).** If you buy a domain such as `72chetlaroad.in`, add it under **Settings → Pages → Custom domain** and follow GitHub's instructions for the DNS records.

**Keeping it out of Google (optional).** A GitHub Pages site can be opened by anyone with the link and may be found by search engines. To keep it to the people you send it to, add this line inside `<head>` in `index.html`:

```html
<meta name="robots" content="noindex">
```

## The enquiry form

The form writes the buyer's message and opens their own email app, addressed to **ayobi.bru@gmail.com**, with the subject "Expression of interest: 7/2 Chetla Road". The buyer presses send in their email app. If their device has no email app set up, they can copy the message and email it to the address shown on the page.

To change the address, search `index.html` for `ayobi.bru@gmail.com` and replace every occurrence, including the line `const EMAIL = "ayobi.bru@gmail.com";` near the end of the file.

## Updating the live site at chetlaroad.github.io

Upload all the files in this folder over the ones already in the repository (**Add file → Upload files**, then **Commit changes**). Keep `google50652be44f8f385a.html` (it proves ownership to Google Search Console) and the sitemap files. The older `site.css`, `site.js`, `plan.svg`, `hero.webp`, `og-image.webp` and `fonts` folder are not used by this version and can stay or be deleted.
