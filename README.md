# Lunascope

A minimalist moon phase viewer. Pick any date and see the Moon's phase, how much
of it is illuminated, and how old it is in the current lunar cycle.

**Live demo:** https://hirabarton.github.io/lunascope/

## Features

- **Accurate lunar math** — phase, illumination and age derived from the Moon's
  position in the synodic month, not a coarse lookup table.
- **Correct rendering** — the drawn terminator follows the true illuminated
  fraction and waxing/waning direction, so crescents and gibbous phases look
  different and face the right way.
- **SVG moon** with a soft light gradient, subtle craters and a slow drift.
- **Any date** — use the picker or jump back to today.
- **Accessible** — live-updating label, keyboard focus styles and reduced-motion
  support.
- **Responsive** — comfortable from phones to desktops.

## Built with

- Vanilla JavaScript (no build step, no dependencies)
- SVG graphics
- CSS gradients, animation and a starfield

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page layout and the moon SVG |
| `style.css` | Visual theme and animation |
| `script.js` | Date handling and phase rendering |
| `moon.js` | Lunar phase math |
| `favicon.svg` | Site icon |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Run locally

Because it is a static site, any static server works:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>.

## How it works

The Moon's age is measured in days since a known new moon (2000-01-06 18:14 UTC)
and folded into the 29.530588853-day synodic month. That gives a continuous
phase angle, from which illumination is `(1 − cos θ) / 2`. The bright limb is
drawn as a half-disc plus an elliptical terminator whose horizontal radius is
`R · |cos θ|`.

## Deployment

Pushed to the `main` branch and served by GitHub Pages.
