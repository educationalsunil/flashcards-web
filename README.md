# Flashcards Web — Build 43

Static, offline-ready PWA built with Vanilla JavaScript and native ES modules. Designed for GitHub Pages project hosting at `https://educationalsunil.github.io/flashcards-web/`.

## Local development

```sh
nvm use
npm ci
npm run dev
```

## Validation

```sh
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## Deployment

GitHub Actions deploys `main` to GitHub Pages after the CI workflow. Configure Pages to use GitHub Actions in repository settings. Do not merge or deploy unreviewed changes.

## Data

Application data is stored in IndexedDB in this browser profile. Export CSV/backup regularly. Browser data does not automatically sync across devices.
