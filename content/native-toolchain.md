---
title: Native toolchain
description: Understand the experimental native execution pipeline.
section: Development
icon: terminal
order: 9
---
The native 3.11.0 toolchain is experimental. Its reported baseline supports scalar source through the compiler, MIR, verifier, and native execution pipeline.

## The compilation pipeline

Source passes through parsing and semantic analysis into typed MIR, then verification and native lowering. Unsupported constructs should fail clearly rather than silently falling back to another engine.

## Source from stdin

Use `-` to read a program from standard input:

```bash
cat program.mz | mz -
mz - < program.mz
mz check - < program.mz
mz build - -o program.mzx < program.mz
```

These commands require a distribution containing the native 3.11.0 CLI. They are not commands promised by the historical npm package.

## Safety limits

The stdin implementation validates UTF-8 and applies a shared **1 MiB source limit**. Platform support must be backed by execution evidence; ARM64 validation for the stdin phase was still pending in the recorded roadmap.

## MZX compatibility

MZX loading and standalone workflows have compatibility constraints. Do not assume a serialized artifact built by one toolchain is compatible with another without checking its format and ABI requirements.

## Unsupported features

Dynamic strings, general arrays, objects, null, imports, exceptions, filesystem APIs, subprocesses, HTTP, and JSON are not established native 3.11.0 capabilities. Review the [roadmap](/docs/roadmap/) before building on those features.
