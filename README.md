# Neumo UI

Neumorphism CSS toolkit with light/dark mode, utilities and theming.

## Demo / Landing

The public demo (GitHub Pages) showcases features, themes, and native styles. It includes controls to switch theme, mode (auto/light/dark), and light direction, plus usage examples and code snippets.

Once published, the URL will look like `https://jsanchez91.github.io/neumo-ui/`.

### Deploy to GitHub Pages

1. Enable GitHub Pages: Settings → Pages → Build and deployment → Source: GitHub Actions.
2. Ensure the workflow exists at `.github/workflows/deploy.yml` (included).
3. Push to `main`. The workflow builds with Vite and publishes `dist/`.
4. If your default branch is different, update the workflow `branches`.

Notes:
- `vite.config.js` sets `base` dynamically for Pages during CI.
- The demo root is `demo/` and outputs to `dist/`.

## Install

```bash
npm install neumo-ui
# or
pnpm add neumo-ui
# or
bun add neumo-ui
```

## Usage

- Base styles only:

```html
<link rel="stylesheet" href="node_modules/neumo-ui/dist/styles.css">
```

- Apply styles to native elements (optional):

```html
<link rel="stylesheet" href="node_modules/neumo-ui/dist/native.css">
```

- Load a theme (load after styles.css/native.css):

```html
<link rel="stylesheet" href="node_modules/neumo-ui/dist/themes/default.css">
```

Or via module exports if your bundler resolves package exports:

```js
import 'neumo-ui'; // dist/styles.css
import 'neumo-ui/native.css';
import 'neumo-ui/themes/ocean.css';
```

## Features
- Light/Dark mode via light-dark() and `[data-nui-theme]`
- Directional light via `[data-nui-light-direction]`
- Utilities: `.nui-neuromorphic`, `.nui-neuromorphic-inset`, optional `.nui-clickable`
- Theming using CSS variables; one CSS per theme

## Authoring a theme
Create a CSS file with the variables:

```css
:root {
  --nui-light-bg-color: #ebecf0;
  --nui-dark-bg-color: #14130f;
  --nui-light-text-color: #8993a2;
  --nui-dark-text-color: #a0aec0;
  --nui-light-lights: #ffffff;
  --nui-dark-lights: #000000;
  --nui-light-shadows: #bebebe;
  --nui-dark-shadows: #414141;
  /* optional: */
  --nui-primary: #5e72e4;
  --nui-secondary: #8392ab;
}
```

## Development

```bash
npm run dev       # demo server
npm run build     # build demo + css
npm run build:css # build css only
```

## License
MIT



