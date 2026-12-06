# Mozhi Docs

A fresh Markdown-driven documentation site for Mozhi, built with **Next.js 16**, React, and a Docus-inspired three-column layout.

The requested [Docus default starter](https://github.com/nuxt-content/docus/tree/main/.starters/default) uses Nuxt. This project implements a similar documentation experience in Next.js instead; it is not a copy of the Nuxt starter and does not use the Docus runtime.

## Installer

The canonical shell installer lives at the repository root: [`install.sh`](install.sh).
It auto-detects OS/libc/CPU, resolves the latest release via GitHub's HTTP redirect
(no API quota), verifies SHA-256 checksums, installs `mozhi` into `~/.local/bin` and
smoke-tests it. Every release created by CI publishes the assets it needs
(`mozhi-interpreter-*`, `mozhi-tui-*`, `checksums-sha256.txt`).

```sh
curl -fsSL https://github.com/crossberry-in/mozhi-doc/raw/main/install.sh | sh
```

`public/install.sh` is kept byte-identical to the root installer; run `npm run sync`
after editing the root file (`npm run prebuild` does this automatically).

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

The previous repository snapshot remains only in an ignored local workspace backup. It is not part of this application, Git commits, or Netlify's published output.
