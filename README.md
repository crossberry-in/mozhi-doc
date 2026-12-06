# Mozhi Docs

Documentation site for Mozhi, built with **Next.js 16**, React, and a Docus-inspired three-column layout.

## Install Mozhi

Install the current ARM64 build on supported Linux or Termux environments:

```sh
curl -fsSL https://cbjs.vercel.app/mz/install.sh | sh
hash -r
mz --version
```

The installer downloads the Mozhi **3.12.0 (experimental native)** ARM64 archive and installs the `mz` executable. Linux installs to `/usr/local/bin`; Termux installs to `$PREFIX/bin`.

Direct ARM64 archive: [mz-arm64.zip](https://cbjs.vercel.app/mz-arm64.zip)

> The installer and archive above target ARM64. Do not use them on x86_64 or other architectures.

For detailed instructions, see the [Installation Guide](https://crossberry-in.github.io/mozhi-doc/docs/installation/).

## Develop the documentation site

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

## Deploy

Connect this repository to the hosting provider and select the desired deploy branch. `netlify.toml` configures:

- Base directory: repository root (leave blank).
- Build command: `npm run build`.
- Publish directory: `out`.
- Node.js version: 22.

If the site previously used `site/` as the base directory, clear that override in the hosting settings. A Git push deploys only if the repository and branch are configured with the provider. Deployment configuration in this repository does not by itself create or publish a site.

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

The documentation describes the current experimental native toolchain and distinguishes verified functionality from legacy interpreter capabilities. This repository contains the docs application, not the compiler implementation.

The previous repository snapshot remains only in an ignored local workspace backup. It is not part of this application, Git commits, or published output.
