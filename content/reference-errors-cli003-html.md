---
anchorTitles: {}
title: "CLI003 — missing required argument"
description: "Historical documentation; release-specific behavior · errors/CLI003.html"
section: "Error reference"
icon: "help"
order: 128
sourcePath: "errors/CLI003.html"
scope: "historical"
imported: true
---

CLI003

# missing required argument

error

verified on v3.7.0
cli
stable code

## What it means

Some commands need an operand; `run` requires the script path.

## Trigger condition

A required argument is missing — currently `mozhi run` without a file.

## Minimal failing example

```text
$ mozhi run
```

## Verified fix

```text
$ mozhi run app.mz
```

The usage line is printed together with the diagnostic.

## What the interpreter prints

```text
error[CLI003]: missing required argument
  --> app.mz:1:16
 1 | $ mozhi run
   |                 ^
   |
reason: (the exact problem, with positions)
help:   (a suggested fix appears here)
docs:   https://crossberry-in.github.io/mozhi-doc/errors/CLI003
```

Run `mozhi --json run app.mz` to get the same information as
machine-readable JSON (schema `mozhi.diagnostics.v1`), or `--verbose` to
also show grouped related diagnostics. See the [CLI reference](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md).

## Suggested fix

Provide the missing argument as shown in the usage line.

## Related syntax

CLI: run

## Related diagnostics

[CLI001](/docs/reference-errors-cli001-html/)[CLI002](/docs/reference-errors-cli002-html/)

## Reference links

- [All error codes](/docs/reference-errors-index-html/)
- [CLI reference — output flags and JSON schema](https://github.com/crossberry-in/mozhi/blob/main/docs/CLI.md)
- [Free AI Diagnosis for this error](/docs/reference-errors-ai-diagnosis-html/)

## Limitations

Only `mozhi run` validates this way in v3.2.0; other commands keep their previous argument handling.
