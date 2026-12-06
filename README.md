# Davide Fissore — Personal Website

Source repository for [Davide Fissore's personal website](https://dfissore.github.io), built with Jekyll and the [Chirpy theme](https://github.com/cotes2020/jekyll-theme-chirpy).

The site presents my profile, research, CV, publications, projects, and technical posts.

## Website sections

- **Home:** short introduction and selected projects
- **Posts:** technical articles on Docker, GitHub, LaTeX, Linux, OCaml, and scripts
- **CV:** education, teaching, experience, publications, and projects
- **Archives, categories, and tags:** browsing tools for articles
- **Publications:** research output and conference presentations

## Technology

- Jekyll and Chirpy
- Ruby/Bundler and the Jekyll ecosystem
- HTML, Liquid, SCSS, and JavaScript
- Rollup and PurgeCSS for frontend assets
- GitHub Actions and GitHub Pages for deployment

## Local development

### Prerequisites

- Ruby and Bundler
- Node.js and npm
- Jekyll dependencies from the repository's Gemfile

Install the Ruby and JavaScript dependencies:

```bash
bundle install
npm install
```

Start the local development server:

```bash
./tools/run.sh
```

The site will usually be available at `http://127.0.0.1:4000`.

For live JavaScript rebuilding, run:

```bash
npm run watch:js
```

## Build

Build the complete production site:

```bash
make build-all
```

Alternatively, build and validate the Jekyll output with the repository test script:

```bash
./tools/test.sh
```

The generated site is written to `_site/`.

## Repository layout

- `_tabs/` — top-level pages such as Home, Posts, CV, and Publications
- `_posts/` — dated technical articles
- `_data/` — CV, projects, authors, and social metadata
- `_includes/` — reusable Liquid partials
- `_layouts/` — page and post templates
- `_sass/` — theme and custom styles
- `_javascript/` — source JavaScript files
- `assets/` — images and public static assets
- `tools/` — local server, build, and test scripts
- `.github/workflows/pages-deploy.yml` — GitHub Pages deployment workflow

## Adding content

Create a Markdown file in `_posts/` using Jekyll front matter. For example:

```markdown
---
title: My article title
date: 2026-12-06 12:00:00 +0100
categories: [Computer Science]
tags: [jekyll]
---

Article content.
```

Page metadata and navigation can be updated in `_tabs/`, while personal details and project information are primarily stored in `_data/cv-data.yml` and `_config.yml`.

## Deployment

Pushing changes to the `master` branch triggers the GitHub Actions workflow. The workflow installs dependencies, rebuilds the frontend assets and Jekyll site, and publishes `_site/` to the `github-pages` branch.

## Links

- [Personal website](https://dfissore.github.io)
- [GitHub profile](https://github.com/dfissore)
- [LinkedIn](https://www.linkedin.com/in/davide-fissore/)

## License

The site customization and content remain subject to the repository's license. The underlying Chirpy theme is available under the [MIT License](LICENSE).
