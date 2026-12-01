# Sherlyn's portfolio

React + Vite site. Deploys to https://shr0914.github.io with GitHub Actions.

## Run it locally
    npm install
    npm run dev

## Edit content
- All text, projects and links: `src/data.js`
- Colors and fonts: the variables at the top of `src/index.css`
- Resume: export your resume as PDF and save it as `public/resume.pdf`

## Files
- `src/Hero.jsx`: the name with the heatmap effect (follows the pointer)
- `src/Work.jsx`: project list, expandable details, embedded bird demo
- `src/App.jsx`: page layout, About and Contact
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`

## Deploy (one-time setup)
1. Create a public GitHub repo named exactly `shr0914.github.io`
2. Push this folder to its `main` branch
3. Repo Settings > Pages > Source: **GitHub Actions**
4. Wait for the Actions run to finish, then open https://shr0914.github.io
