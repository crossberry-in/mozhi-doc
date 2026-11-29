---
anchorTitles: {}
title: "Learn by running code"
description: "Historical documentation; release-specific behavior · examples.html"
section: "Archived web pages"
icon: "book"
order: 209
sourcePath: "examples.html"
scope: "historical"
imported: true
---

10 verified examples

# Learn by running code

Every program below was executed against the v3.1 interpreter before being
published — servers were curled, databases were queried, assertions were asserted.
Click on a card to
read the full source, or run it yourself:

```text
curl -fsSL https://crossberry-in.github.io/mozhi-doc/install.sh | bash
mozhi run examples/web_hello.mz
```

Server examples (**web\_hello**, **web\_api**) listen until you
press **Ctrl-C**. **http\_client** pairs with them — run the servers
first, then the client with the URLs from its header comment.

## The gallery

Loading examples…

## How verification works

Examples live in the [`examples/` directory of the docs repository](https://github.com/crossberry-in/mozhi-doc/tree/main/examples) and are
re-checked on every interpreter change. The verification pass runs each program, curls every
endpoint it exposes, and confirms assertions pass — an example that stops running is an example
that stops shipping.

Mozhi — one language, full-stack development.

[GitHub](https://github.com/crossberry-in)
[mozhi](https://github.com/crossberry-in/mozhi)
[mozhi-doc](https://github.com/crossberry-in/mozhi-doc)
