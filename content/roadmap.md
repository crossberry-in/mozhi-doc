---
title: Roadmap
description: Where we are, and where we’re heading.
section: Resources
icon: route
order: 8
---
The latest documented Mozhi release is **3.13.2**. The native capability details below describe the recorded experimental **3.11.0** baseline; they are not a verified feature inventory for 3.13.2 or a new release announcement. Check the release notes for changes after that baseline.

## Current baseline

| Area | Recorded status |
| --- | --- |
| Native scalar compiler pipeline | Experimental implementation |
| Number, Bool, literal String | Limited implementation |
| Numeric functions | Limited implementation |
| Stdin source, checking, and build | Implemented |
| UTF-8 validation and 1 MiB limit | Implemented for stdin |
| ARM64 stdin execution | Verification pending |

## What comes next

1. Dynamic strings, arrays, objects, and null.
2. Deterministic modules and structured errors.
3. Safe standard-library foundations.
4. Capability-based filesystem, networking, and process access.
5. Compiler optimization and MZX compatibility work.
6. Reproducible distribution, developer tools, and broader platform validation.

These are plans, not available features or promised delivery dates.

## The acceptance bar

A feature is implemented only when the frontend, MIR, verifier, native lowering, runtime, diagnostics, documentation, and relevant tests agree. Platform claims need execution evidence.

There should be no silent interpreter, JavaScript, Python, or external compiler fallback for unsupported native constructs.

## Release policy

The roadmap does not authorize a version bump, package publication, or release. Always consult the [official releases](https://github.com/crossberry-in/mozhi-doc/releases) for actual distributable artifacts.
