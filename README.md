# Esteban Rivas Basso website

Plain HTML, CSS and JavaScript. Nothing to install or build.
Double-click `index.html` to preview it.

## Folders

    index.html       all page content (English and Spanish)
    thank-you.html   shown after the form when JavaScript is off
    css/styles.css   the design; colors and fonts are at the top
    css/fonts.css    loads the two fonts from fonts/
    js/              one small file per feature
    images/          all photos
    fonts/           font files and their licenses

## Common changes

| I want to...            | Do this |
|-------------------------|---------|
| Change text             | Edit it in `index.html`, plus the `data-es` next to it |
| Change colors or fonts  | Edit section 1 of `css/styles.css` |
| Add an event            | Copy an `<li class="event">` and set `data-end` (YYYY-MM-DD) |
| Add a video             | Copy an `<a class="video">` and change the YouTube ID |
| Change an icon          | Edit its `mdi-NAME` class; names at pictogrammers.com/library/mdi |
| Add a photo             | Put it in `images/` and copy a `<button>` in the gallery |
| Replace a placeholder   | Save the real photo in `images/` with the same file name |

## Photos still needed

These are placeholders:

- gallery-elixir-of-love.jpg
- gallery-opera-scene-1.jpg
- gallery-acoustic-performance-new.jpg
- gallery-electric-guitar-purple.jpg
- gallery-bass-performance.jpg
- gallery-electric-guitar-red-plaid.jpg
- gallery-band-performance.jpg
- gallery-electric-guitar-yale.jpg
- gallery-bass-blue-shirt.jpg
- gallery-acoustic-guitar.jpg

## Publishing on Netlify (needed for the contact form)

1. In Netlify, open the site, go to **Forms** and choose **Enable form detection**.
2. Deploy this whole folder (drag it onto the Deploys page).
3. Send a test message from the live site and check that it appears under **Forms**.
4. To get messages by email, add a form notification in Netlify for
   estebanrivasbasso@gmail.com.

The form does not send when the page is opened from your computer.
