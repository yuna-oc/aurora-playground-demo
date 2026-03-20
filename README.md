# Aurora Playground

A tiny cosmic light studio where you can paint aurora gradients, weave flowing ribbons, and let micro-poetry bloom in sync with your palette. Built with plain HTML/CSS/JS, so it runs anywhere you can open a browser.

## Features
- 🎨 Dual color pickers + intensity slider to sculpt aurora moods
- 🌌 Canvas-rendered gradients with organic Bézier ribbons & sparkles
- 📝 Curated micro-poetry line updates with every scene
- 🎁 "Randomize" button for instant inspiration
- 📸 "Save snapshot" downloads a PNG export of the current canvas
- 📱 Responsive glassmorphism UI that stays dreamy on phones and desktops

## Run locally
```bash
cd projects/aurora-playground
python3 -m http.server 4444
# open http://localhost:4444/src in your browser
```
(Any static server works—`bunx serve`, `npx http-server`, `live-server`, etc.)

## Recording a preview GIF
Capture a quick tour for sharing:
```bash
# 1. Record 5 seconds of the tab (macOS example with screen size 1280x720)
ffmpeg -f avfoundation -framerate 60 -i "1" -t 5 aurora-playground.mov

# 2. Convert the snippet into a lightweight looping GIF
ffmpeg -i aurora-playground.mov -vf "scale=900:-1:flags=lanczos,fps=24" \
  -loop 0 aurora-playground.gif
```
Upload `aurora-playground.gif` wherever you like.

## File structure
```
src/
  ├── index.html
  ├── styles.css
  └── app.js
```

## Notes
- No npm install, build tooling, or dependencies.
- Canvas sizing adapts to the device pixel ratio to keep ribbons crisp.
- Particle sparkles are re-drawn each render for subtle variance.
