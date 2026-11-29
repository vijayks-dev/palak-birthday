# Palak Birthday Surprise

A responsive birthday experience built with semantic HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static file server. For example, from this folder:

```powershell
npx serve .
```

The Google Fonts link is optional; the page falls back to system serif and sans-serif fonts if the font service is unavailable.

## Add your own photos

The four images in `images/` are decorative SVG placeholders, not personal photos. Replace the `src` values on the gallery `<img>` elements in `index.html` with your own local image paths, for example `images/palak-and-me.jpg`, then add those images to `images/`. Keep each photo reasonably compressed and use descriptive `alt` text.

## Add background music

Place an MP3 that you own or are permitted to use at `music/birthday.mp3`. The music toggle starts playback only after it is clicked. The page handles a missing or unplayable file without interrupting the birthday experience.

## Accessibility and interaction notes

- The welcome screen starts the surprise; the separate music control requires its own click.
- The gift, wish, confetti, music, and final-message controls work with keyboard and touch.
- The final message uses a native dialog, and decorative motion is reduced when the visitor prefers reduced motion.
- All gallery placeholder artwork is local, so no image requests are broken or dependent on an external image service.
