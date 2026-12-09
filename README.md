# Mozhi Docs

The official documentation site for **Mozhi**, built with **Next.js 16**, React, and a Markdown-driven, Docus-inspired three-column layout.

This repository contains the documentation website and release installer—not the Mozhi compiler source code. The requested Docus default starter is Nuxt-based; this project implements a similar documentation experience in Next.js and does not use the Docus runtime.

## Install Mozhi

The installer detects the operating system, libc, and CPU architecture; resolves the latest GitHub release; verifies the downloaded binary with the release's SHA-256 checksum; installs it; and runs a smoke test.

**Recommended installer URL:**

```sh
curl -fsSL https://mozhi-doc.enzonic.dev/install.sh | sh
```

**GitHub fallback:**

```sh
curl -fsSL https://github.com/crossberry-in/mozhi-doc/raw/main/install.sh | sh
```

The custom-domain URL requires `mozhi-doc.enzonic.dev` to be attached to the deployed documentation site. Both URLs are intended to serve the canonical root `install.sh`.

By default, the installer places `mozhi` and the `mz` shortcut in `~/.local/bin`. It supports Linux, macOS, and Windows/MSYS environments for supported x86_64 and ARM64 assets. Linux builds are selected for glibc or musl. Use `--help` to see all options.

Examples:

```sh
# Pin a release
curl -fsSL https://mozhi-doc.enzonic.dev/install.sh | sh -s -- --version vX.Y.Z

# Also install the TUI companion, when published for your platform
curl -fsSL https://mozhi-doc.enzonic.dev/install.sh | sh -s -- --with-tui

# Install system-wide (requires suitable permissions)
curl -fsSL https://mozhi-doc.enzonic.dev/install.sh | sh -s -- --system

# Verify the commands
hash -r
mozhi --version
mz --version
```

The installer never runs a repository-provided install hook. It downloads the executable and checksum file, rejects missing or mismatched checksums, and smoke-tests the installed binary.

### Keep the public installer synchronized

The canonical installer is `install.sh` at the repository root. Do not edit `public/install.sh` independently. The sync script copies the root file to the public directory:

```sh
npm run sync
```

The `prebuild` lifecycle runs this synchronization automatically before a production build.

## Documentation

Documentation pages are Markdown files in `content/` and are discovered automatically.

- [Installation](content/installation.md)
- [Imports and modules](content/imports.md)
- [Package manager](content/package-manager.md)
- [Native toolchain](content/native-toolchain.md)
- [Quick start](content/quick-start.md)

The package-manager and imports guides clearly distinguish planned workflows from implemented CLI/compiler features. In particular, do not advertise `mz install`, Git package installation, or native imports as available unless the relevant release implements and tests them.

## Develop locally

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The development server binds to `0.0.0.0` for hosted previews.

## Test and build

```sh
npm test
npm run build
```

The site uses Next.js static export. Production files are written to `out/`; no application server, database, credentials, or external API calls are required to build or serve the documentation. Serve `out/` with any static web server. `next start` does not serve static exports.

## Deploy to Netlify

Connect this repository in Netlify and select the deploy branch. `netlify.toml` configures:

- Base directory: repository root (leave blank).
- Build command: `npm run build`.
- Publish directory: `out`.
- Node.js version: 22.

If the site previously used `site/` as its base directory, clear that override in Netlify's UI. No API keys or Netlify plugins are required for this static export. A Git push triggers a deployment only when the repository and branch are configured in Netlify. Repository configuration alone does not create or publish a Netlify site.

The custom installer domain must also be configured as a domain/alias for the same deployed site. The static export must contain `/install.sh`, generated from `public/install.sh`.

Optionally set `NEXT_PUBLIC_DOCS_BRANCH` to the branch used by “Edit this page” links (defaults to `main`).

## Add or edit documentation

Create or update a Markdown file in `content/` with frontmatter:

```yaml
---
title: Your page
description: A short introduction.
section: Getting started
icon: book
order: 10
---
```

The filename determines the URL. For example, `content/installation.md` becomes `/docs/installation/`. `introduction.md` is also the homepage. Supported sections are defined in `lib/docs.mjs`.

Navigation, full-text search, headings, and previous/next links are generated from the content. Raw HTML in Markdown is not executed.

## Features

- Responsive three-column documentation layout and collapsible sidebar sections.
- Client-side full-text search with Ctrl/Cmd+K, arrow keys, and Enter.
- Persistent light/dark mode and local page-helpfulness preferences.
- Markdown and GFM tables, syntax highlighting, and code-copy buttons.
- Per-page outlines, edit links, feedback links, and previous/next navigation.
- Static export and automated documentation/build checks.

Helpfulness votes stay in the visitor's browser; no analytics or server-side feedback collection is implied. Negative feedback links to GitHub issues.

## Toolchain and documentation accuracy

The experimental native **3.11.0** toolchain is distinct from the historical npm interpreter (**3.1.1**). Their capabilities and release assets are not interchangeable. The native toolchain documentation describes its experimental scalar scope; the imports and package-manager pages describe design goals and current limitations rather than promising unsupported commands.

Check the relevant release notes and CLI help for the exact capabilities of the version you install.
