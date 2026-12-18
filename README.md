# Lobe Icons Picker

A Figma and FigJam plugin to browse, search, and insert [LobeHub Icons](https://github.com/lobehub/lobe-icons) (`@lobehub/icons`) as editable vector SVGs.

![Lobe Icons Picker Screenshot](./screenshot.png)

## Features

- **Search providers** by name, ID, or tags.
- **Browse icon variants** for each provider before inserting.
- **Auto-updating catalog** — loads embedded icons immediately, restores any cached catalog from `figma.clientStorage`, and fetches the latest icon list from `@lobehub/icons` (`registry.npmmirror.com` / `unpkg.com`) in the background.
- **One-click SVG insertion** into Figma or FigJam via `figma.createNodeFromSvg`, placed relative to your current selection (or viewport center) and scaled cleanly.

## Installation (Local Development)

1. Clone this repository:
   ```bash
   git clone https://github.com/hirowa/lobe-icons-picker.git
   ```
2. Open the **Figma** desktop app (or **FigJam**).
3. Go to **Plugins** → **Development** → **Import plugin from manifest...**
4. Select the `manifest.json` file in the cloned directory.

## Project Structure

- `manifest.json` — Figma plugin manifest (`figma` & `figjam` support, CDN network access for `unpkg.com` and `registry.npmmirror.com`).
- `code.js` — Plugin main thread code that creates and positions SVG nodes on the canvas.
- `ui.html` — Plugin UI with embedded icon metadata and variant picker.
- `icons.json` — Icon metadata catalog.
- `insert_icons.py` — Helper script to embed `icons.json` into `ui.html`.

### Updating Embedded Icons

If you update `icons.json`, re-embed it into `ui.html` with:

```bash
python insert_icons.py
```

## License

This project is licensed under the [MIT License](./LICENSE).
