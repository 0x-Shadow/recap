# Για την Μπέσα — ένα γράμμα

A personal copy of the Lunamur galaxy letter page, made for Besa.

It keeps the original page design and animations, but the content is now Besa's:

- intro: **«Μπέσα, ένα γράμμα για εσένα»**
- the full Greek letter from `Flowers/besa-garden.html`
- signed **«Πάντα δικός σου.»**
- envelope and galaxy labels in Greek
- the galaxy forms your flower artwork from `Flowers/assets/garden-fallback.jpg`
- final galaxy text: **«Μπέσα»** and **«Σ' αγαπώ, Μπέσα μου»**
- the “this is a demo” pill is hidden

The page needs no internet connection and makes no outside requests.

## Run it

Needs Node.js 18 or newer. No packages to install.

```bash
cd C:\Users\nikol\Documents\lunamur-demo-galaxy
npm start
```

Open <http://127.0.0.1:4173/l/demo-galaxy>.

To use another port:

```bash
PORT=5000 npm start
```

On Windows PowerShell:

```powershell
$env:PORT=5000; npm start
```

## Page flow

1. The intro shows «Μπέσα, ένα γράμμα για εσένα». Click anywhere to skip it.
2. Click the envelope or «άνοιξέ το».
3. Scroll through the letter. It writes itself in view.
4. At the bottom, click «πάτα εδώ, υπάρχει μια έκπληξη 🤍».
5. Wait for the galaxy to form, then click «Πάτα!» to turn your flower artwork into stars.
6. Swipe or drag sideways on the picture to turn it back into the galaxy.

## Change the picture

The galaxy uses `besa/galaxy.jpg`. Replace that file with another image to use a
different picture. A portrait or square image with a clear subject and good
contrast works best. The title and text stay the same.

## Files

- `index.html` — the page, with Besa's letter and settings inside it
- `_next/` — the original CSS and JavaScript for the design and animations
- `fonts/`, `tex/` — the original page fonts and textures
- `besa/` — your galaxy image, share image, and Greek font (GFS Didot, SIL OFL)
- `server.mjs` — a small static server with the `/l/demo-galaxy` route
