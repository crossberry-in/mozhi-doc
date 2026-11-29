---
title: Complete Markdown docs
description: The full old documentation, readable here and downloadable as Markdown.
section: Resources
icon: book
order: 10
---
The full documentation from the saved repository is already part of this site—not just a list of links or a short summary. Every one of the backup's **60 Markdown files and 98 HTML documents** has a readable Markdown page in the new documentation library.

## Download the complete documentation

[Download the complete Markdown document](/mozhi-complete-docs.md).

This single `.md` file contains every documentation page on the site, including the full imported article bodies and the new getting-started guides. Nothing is shortened to fit a search excerpt. Each chapter includes its title, category, version context, online page, and original source path where available.

The exported document is regenerated during every build, so it stays aligned with the Markdown pages used by the site.

## Read the full pages in the sidebar

Open a documentation category in the left sidebar to see its pages. The [full documentation library](/docs/) also lists every page and lets you filter by category, title, package, error code, or original path.

Restored categories include:

- Native 3.11 reference: recorded roadmap and future plan.
- Language reference: complete specifications, syntax, and language guides.
- Build, web & apps: native builds, HTTP/web development, app workflows, and packages.
- Developer and user handbooks: the previous site's full guide pages.
- Package library: the package README documentation, including physics, charts, OS, React-like helpers, and JS interoperability.
- Examples & templates: example and starter documentation.
- Error reference: all diagnostic code pages and category guides.
- Legacy guides & tooling: installation, usage, FAQs, changelogs, and registry tooling.
- Archived web pages: Markdown versions of the former HTML documentation.

## Get an individual Markdown file

Every article has a **Markdown** download beside **Copy page**. The documentation library also provides a Markdown download for each listed page, including pages originally written as HTML.

[Browse the Markdown file index](/markdown/index.json) for every filename, original source path, byte count, and SHA-256 hash. This index is suitable for tools that need to read all documentation without scraping HTML.

## Verify the original data

The [migration manifest](/reference/migration-manifest.json) lists all **443 unchanged source files and image assets** preserved from the old repository. Imported pages link to their unchanged originals. These originals include the source Markdown/HTML, library and example code, registries, and supporting assets.

The combined Markdown document contains documentation text; it does not embed binary images or turn every supporting source file into a chapter. Those assets remain available through the original-source links. The backup archive itself and four compiled executables are not published.

## Keep release context

Historical interpreter documentation is preserved for completeness, not reverified or rewritten as native 3.11.0 support. Imported pages and exported Markdown chapters carry the same distinction. The recorded native future plan is a plan, not an implementation claim.
