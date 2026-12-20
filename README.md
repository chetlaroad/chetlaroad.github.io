# 7/2 Chetla Road — sale website (GitHub Pages copy)

A single-page website for the sale of 7/2 Chetla Road, Kolkata 700027. This is the same page as https://chetlaroad.in/ (updated 20 December 2026), set up to run on GitHub Pages at https://chetlaroad.github.io/.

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

Fonts (Manrope, Noto Sans Bengali and Kalam) load from Google Fonts. Everything else is inside `index.html`.

## Updating chetlaroad.github.io

1. Sign in at github.com and open the repository that serves chetlaroad.github.io.
2. Click **Add file → Upload files**, drag in all the files in this folder, and click **Commit changes**. Keep them at the top level, not inside a folder. Files with the same names are replaced.
3. Keep `google50652be44f8f385a.html` (it proves ownership to Google Search Console). The older `site.css`, `site.js`, `plan.svg`, `hero.webp`, `og-image.webp` and `fonts` folder are not used by this version and can be deleted.
4. The site updates within a minute or two. If you still see the old page, reload it with Shift held down.

To start a new GitHub site instead: create a **Public** repository, upload these files, then in **Settings → Pages** set **Source** to **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.

## How this copy relates to chetlaroad.in

The page tells search engines that https://chetlaroad.in/ is the main address (`<link rel="canonical" href="https://chetlaroad.in/">`). Google then shows chetlaroad.in in its results rather than two competing copies. The GitHub address still works for anyone you send it to.

If you would rather this copy stood on its own, change that line in `index.html` to `https://chetlaroad.github.io/`, and do the same in the `og:url` line.

## The enquiry form

GitHub Pages cannot send email, so on this copy the form writes the buyer's message and opens their own email app, addressed to **ayobi.bru@gmail.com**, with the subject "Expression of interest: 7/2 Chetla Road". The buyer presses send there. If their device has no email app set up, they can copy the message and email it themselves. (On chetlaroad.in the form sends the message directly.)

To change the address, search `index.html` for `ayobi.bru@gmail.com` and replace every occurrence, including `const EMAIL = "ayobi.bru@gmail.com";` near the end of the file.
