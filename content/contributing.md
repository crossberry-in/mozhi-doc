---
title: Contributing
description: Help make the documentation a little better.
section: Development
icon: git
order: 15
---
Clear documentation is a community effort. Fix a typo, improve an explanation, or add a small, reproducible example.

## Run the docs locally

This documentation application is built with Next.js and Markdown. It does not require a Mozhi runtime or a database to build.

```bash
npm ci
npm run dev
```

The development server listens on port 3000. Use the terminal's preview link in hosted workspaces.

## Edit a page

Documentation lives in `content/`. Each Markdown file has frontmatter defining its title, description, section, icon, and ordering. The filename becomes the page slug.

Navigation, search, and page outlines are built from these files automatically. The introduction is the home page.

## Check your changes

```bash
npm test
npm run build
```

The production build exports static files to `out/`. Preview the site and test links, search, and mobile navigation before opening a pull request.

## Write with care

Distinguish legacy interpreter behavior from experimental native functionality. Do not label a planned feature as implemented or claim platform support without reproducible evidence.

## Suggest an improvement

[Open an issue](https://github.com/crossberry-in/mozhi-doc/issues/new) with the affected page, the problem, and the expected behavior. For language runtime issues, include the exact release, platform, and a minimal example.
