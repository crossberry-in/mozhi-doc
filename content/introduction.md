---
title: Introduction
description: A small language. A world of possibilities.
section: Getting started
icon: book
order: 1
---
Welcome to **Mozhi** — a programming language built around a simple idea: code should be easy to read, write, and understand. Whether you're exploring your first program or experimenting with native compilation, you're in the right place.

## Meet Mozhi

Mozhi (மொழி) means “language” in Tamil. It's a space for curious minds to turn ideas into programs, one small step at a time.

These docs help you find your way around the language, understand the current toolchain, and build a strong foundation before going further.

Looking for the existing guides, packages, or error codes? The [full documentation library](/docs/) includes every Markdown and HTML page from the saved repository, with release-specific context and unchanged source downloads.

## Your first program

A little code goes a long way. Save the following as `hello.mz`:

```mozhi
# A small beginning.
echo("Hello, world!")

let answer = 6 * 7
echo(answer)
```

Run it with a compatible Mozhi installation:

```bash
mz hello.mz
```

You should see `Hello, world!` followed by `42`. No project scaffolding required.

## Find your path

Start with installation if you're new here. Already have Mozhi on your machine? Jump into the quick start and write something small.

## A note on versions

Mozhi has more than one execution engine. The experimental **native 3.11.0** toolchain currently supports a limited scalar language and stdin source execution. Older interpreter releases have a broader, different feature set.

These docs distinguish verified native functionality from legacy interpreter capabilities. A feature in an older example is not a promise of native 3.11.0 support. See the roadmap before choosing an execution engine.
