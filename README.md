##Link🔗  https://portfolio-c0sc.onrender.com/

# Ankush Nandal — Network Security Portfolio

A responsive, dark-purple neon portfolio built with **React, Vite, Three.js, React Three Fiber and CSS**. The hero includes an animated 3D network globe with glowing nodes, orbital rings and a star field.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

This project is configured for the repository path:

`https://ankush-nandal.github.io/Portfolio/`

1. Push the project source to the `Portfolio` repository.
2. In GitHub, open **Settings → Pages**.
3. Choose **GitHub Actions** or deploy the `dist` folder using your preferred Pages workflow.
4. For a simple branch-based deployment, use a Pages workflow that runs `npm ci`, `npm run build`, and publishes `dist`.

### Example GitHub Actions workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy portfolio to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then set **Settings → Pages → Source** to **GitHub Actions**.

## Personal details to verify before publishing

- Email and phone are populated from the supplied resume.
- LinkedIn and GitHub URLs are based on the profile handles in the resume; confirm they point to the intended accounts.
- The resume PDF is included in `public/Ankush-Nandal-Resume.pdf`.
- The experience, skills, certifications and education content are based on the supplied one-page resume. Please verify dates and wording before publishing.

## Project structure

```text
ankush-neon-portfolio/
├── public/
│   └── Ankush-Nandal-Resume.pdf
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Notes

- The 3D scene uses React Three Fiber and Three.js.
- The page is responsive and includes a reduced-motion CSS preference.
- Google Fonts are loaded remotely; system fallbacks are defined.
"# Portfolio" 
