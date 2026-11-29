# Mozhi Docs

A fresh Markdown-driven documentation site for Mozhi, built with **Next.js 16**, React, and a Docus-inspired three-column layout.

The requested [Docus default starter](https://github.com/nuxt-content/docus/tree/main/.starters/default) uses Nuxt. This project implements a similar documentation experience in Next.js instead; it is not a copy of the Nuxt starter and does not use the Docus runtime.

## Develop

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open port 3000. The development server binds to `0.0.0.0` for hosted previews.

## Check and build

```sh
npm test
npm run build
npm run check:export
```

The site uses Next.js static export. Production files are written to `out/`; no server, database, credentials, or external API calls are required to build or serve the documentation. Serve `out/` with any static web server. `next start` does not serve static exports.

## Deploy to Netlify

Connect this repository in Netlify and select the desired deploy branch. `netlify.toml` configures:

- Base directory: repository root (leave blank).
- Build command: `npm run build`.
- Publish directory: `out`.
- Node.js version: 22.

If the site previously used `site/` as the base directory, clear that override in Netlify's UI. No API keys or Netlify plugins are needed for this static export. A Git push deploys only if the repository and branch are configured in Netlify. Deployment configuration in this repository does not by itself create or publish a Netlify site.

Optionally set `NEXT_PUBLIC_DOCS_BRANCH` to the branch used by “Edit this page” links (defaults to `main`).

## Edit documentation

Add or update Markdown files in `content/`:

```yaml
---
title: Your page
description: A short introduction.
section: Getting started
icon: book
order: 10
---
```

The filename is the slug, for example `content/installation.md` → `/docs/installation/`. `introduction.md` is also the homepage. The supported sections are defined in `lib/docs.mjs`. Navigation, full-text search, headings, and adjacent-page links are generated from the content. Raw HTML in Markdown is not executed.

## Features

- Responsive three-column docs layout and collapsible sidebar sections.
- Full-text, client-side search with Ctrl/Cmd+K, arrow keys, and Enter.
- Persistent light/dark mode and local page-helpfulness preferences.
- Markdown and GFM tables, code highlighting and copy buttons.
- Per-page outlines, edit links, feedback links, and previous/next navigation.
- Static export and automated build/content checks.

Helpfulness votes stay in the visitor's browser; no analytics or server-side feedback collection is implied. Negative feedback links to GitHub issues.

## Content scope

The initial content distinguishes the experimental **native 3.11.0** scalar toolchain from older interpreter releases. It does not claim that the historical npm interpreter is the native compiler. This repository contains the docs application, not the compiler implementation.

## Complete documentation migration

The original backup archive remains ignored and is **not** committed or deployed. Its documentation has now been imported into the new site:

- **158 imported pages:** all 60 Markdown files and all 98 HTML documents, alongside the new guides and Markdown-download overview.
- **443 unchanged original files:** Markdown/HTML sources, examples, libraries, registry JSON, scripts, stylesheets, and image assets live under `public/reference/`.
- **4 compiled executables excluded:** interpreter/TUI binaries are not documentation and are not republished.
- Each imported page displays its source path, a release-context warning, and a download link to the unchanged original.
- Old Markdown/HTML URLs redirect to their migrated pages through the generated `public/_redirects` file. Legacy heading anchors are retained where they correspond to a migrated heading.
- Historical HTML originals are sandboxed by Netlify's content-security policy. Their scripts, forms, and old interactive dashboards are intentionally not executed. Converted articles are readable in the new docs layout.
- `public/reference/migration-manifest.json` records every file, SHA-256 hash, source-to-page mapping, and exclusion. `npm test` verifies completeness and original-file integrity.

The complete library is at `/docs/`. A prominent sidebar link opens `/docs/complete-markdown/`, which explains the full import. Every page has a Markdown download; `/mozhi-complete-docs.md` contains all complete documentation chapters, and `/markdown/index.json` lists individual downloads with checksums. These are generated at build time and are not copies of the backup archive. Search lazily loads the full, untruncated Markdown index only when opened, rather than embedding every article body in every page. `prebuild` and `predev` generate the search index. Restart the dev server after editing content to refresh search results.

The imported native roadmap and future plan are labeled separately from historical interpreter documentation. Historical claims have not been reverified against a current runtime, and links to external services or source repositories may no longer work.

### Reproduce an import

This is a one-time migration tool, not a build requirement:

```sh
python3 -m venv .venv
.venv/bin/pip install -r scripts/requirements-import.txt
.venv/bin/python scripts/import-backup.py path/to/verified-backup.tar.gz
npm test
npm run build
npm run check:export
```

Reimporting replaces generated `content/reference-*.md` pages. Keep intentional edits to imported pages backed up before reimporting. Normal Netlify builds require only Node.js; they never access the local backup or Python.
