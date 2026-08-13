# Yasser EL Kaouni — personal site

A bilingual French/English technical publication built with Astro and deployed as a static site on GitHub Pages.

## Local development

Requires Node.js 24 or newer.

```sh
npm install
npm run dev
```

Before opening a pull request, run:

```sh
npm run format:check
npm run build
npm run test:smoke
```

## Publishing an article

Every published article must have one French file in `src/content/posts/fr/` and one English file in `src/content/posts/en/`. Both versions must share the same `translationKey` and `slug`. The build fails when only one translation exists.

Use `topic: deep-learning` or `topic: thoughts`. Drafts may be kept with `draft: true`.

## Deployment

Pull requests run formatting, type/content validation, a production build, internal-link checks, and browser smoke tests. Merges to `main` deploy automatically through GitHub Actions to `https://yasserelkaouni.github.io`.
