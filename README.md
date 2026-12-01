# Sherlyn's portfolio

**Live site: https://shr0914.github.io**

![The name with a rainbow heatmap glow following the pointer across the letters](docs/hero.gif)

My personal portfolio as a frontend developer finishing a Computer Science (AI) degree. It's a single-page site that shows my projects, including a bird species classifier you can try right on the page.

## Highlights

- **Heatmap name effect.** The name in the header is styled like a Grad-CAM heatmap: a glowing spot follows your pointer and colours the letters under it. It also sweeps across the name once when the page loads. The pointer position goes into CSS variables, so moving the mouse never re-renders React.
- **Live ML demo on the page.** The bird classifier from my [aml-birdspeciesclas](https://github.com/shr0914/aml-birdspeciesclas) project loads inside the project card. Its model runs in your browser with ONNX Runtime Web, so photos never leave your device. The demo only loads when you click to start it, so it doesn't slow down the page.
- **Accessible motion.** Project details expand with motion/react animations. Motion is turned off for visitors who set "reduce motion" on their device. The site also has a skip link, labelled sections, and buttons that tell screen readers whether a panel is open.
- **Content kept apart from layout.** All text, projects and links live in a single file, `src/data.js`, so updating the site doesn't mean touching components.
- **Automatic deploys.** A GitHub Actions workflow builds the site and publishes it to GitHub Pages on every push to `main`.

## Built with

React 19, Vite, motion/react, plain CSS, oxlint, GitHub Actions and GitHub Pages.

## Run it locally

```sh
npm install
npm run dev
```

## Maintaining

- Text, projects and links: `src/data.js`
- Colours and fonts: the variables at the top of `src/index.css`
- Resume: save it as `public/resume.pdf`
- Deploys: `.github/workflows/deploy.yml` runs on every push to `main` (Pages source is set to GitHub Actions)