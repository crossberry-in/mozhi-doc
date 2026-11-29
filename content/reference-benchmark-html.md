---
anchorTitles: {}
title: "Benchmarks"
description: "Historical documentation; release-specific behavior · benchmark.html"
section: "Archived web pages"
icon: "book"
order: 108
sourcePath: "benchmark.html"
scope: "historical"
imported: true
---

updated for v3.5.1

# Benchmarks

The v3.5.1 evaluator is ~2.4× faster on loop/call workloads than the previous
release and about 10× faster than the 1056 ms one-million-iteration float-loop
baseline measured at the start of the cycle — see the
[full v3.5.1 table](/docs/reference-v37-html/#perf). Reproduce everything with
`bash bench/run_bench.sh` from the source repository.

# Performance Benchmarks

mozhi-mini vs mozhi-fast

Measured on x86\_64 Linux · August 2026 · median of 3 runs

0

mozhi-fast · Loop Sum 10M

0

mozhi-mini · Loop Sum 10M

0

mozhi-fast speedup

## Execution Time Comparison C Wins

Lower is better. Log scale due to large differences.

## Relative Speed (C = 1× baseline)

How many times slower than C. Log scale.

## Benchmark Race: Fibonacci(30)

Watch the race — bars animate to scale. Shorter = faster.

mozhi-fast

1,767.9ms

1,767.9ms

mozhi-mini

2,209.3ms

2,209.3ms

Click the "Replay Race" button to watch again.

## Benchmark Race: Loop Sum 10M

mozhi-fast

4,269.4ms

4,269.4ms

mozhi-mini

7,066.8ms

7,066.8ms

## Static Benchmark Chart (PNG)

Generated with matplotlib at 200 DPI. Suitable for embedding in documents.

![mozhi-mini vs mozhi-fast benchmark results](/reference/benchmark-results.png)

## Full Results Table

| Benchmark | mozhi-mini | mozhi-fast | Speedup | Winner |
| --- | --- | --- | --- | --- |
| **Fibonacci(28)** Recursive | 911.6 ms | 680.8 ms | ~1.3× | mozhi-fast |
| **Fibonacci(30)** Recursive | 2,209.3 ms | 1,767.9 ms | ~1.25× | mozhi-fast |
| **Loop Sum** 10M iterations | 7,066.8 ms | 4,269.4 ms | ~1.7× | mozhi-fast |

### Analysis

**mozhi-mini** is a tree-walking interpreter. It walks the AST directly
without compiling to bytecode.

**mozhi-fast** is ~1.25–1.7× faster than mozhi-mini by compiling
Mozhi to bytecode and running it on a stack-based VM.

### mozhi-fast vs mozhi-mini

Both run the *identical* Mozhi source.

| Benchmark | mozhi-fast | mozhi-mini | Speedup | Result |
| --- | --- | --- | --- | --- |
| **Fibonacci(28)** Recursive | 680.8 ms | 911.6 ms | ~1.3× | 317811 |
| **Fibonacci(30)** Recursive | 1,767.9 ms | 2,209.3 ms | ~1.25× | 832040 |
| **Loop Sum** 10M iterations | 4,269.4 ms | 7,066.8 ms | ~1.7× | 49999995000000 *(correct)* |

**mozhi-fast** has two engines: a bytecode VM (~1.4–1.8×
faster than mozhi-mini) and a **native codegen (`--native`)** that
compiles to C with gcc -O2 (~13–26× faster, approaching native speed).
Both produce **correct 64-bit results** where mozhi-mini's 32-bit
integers overflow. Full details:
[docs/mozhi-fast.md](/docs/reference-docs-mozhi-fast/).

### Roadmap: Performance Improvements

| Phase | Feature | Expected Speedup | Status |
| --- | --- | --- | --- |
| 1 | Tree-walking interpreter (mozhi-mini) | Baseline | ✓ Done |
| 2 | Bytecode VM (mozhi-fast, Rust) | ~1.3–1.7× faster | ✓ Done |
| 3 | JIT compilation (hot path optimization) | 10–50× faster | Planned |
| 4 | Native code generation (LLVM backend) | Approach C speed | Planned |

## Benchmark Methodology

- **Platform:** x86\_64 Linux
- **mozhi-mini:** `mozhi fib.mz` (tree-walking interpreter)
- **mozhi-fast:** `mozhi-fast fib.mz` (bytecode VM)
- **Measurement:** median of 3 runs (wall-clock, `time.perf_counter`)
- **Correctness:** Both implementations produce identical results: Fib(28)=317811, Fib(30)=832040, Loop Sum=49999995000000

## Benchmark Code

Both implementations run the identical Mozhi source:

### fib.mz

```text
fn fibonacci(n) {
    if n <= 1 {
        return n
    }
    return fibonacci(n - 1) + fibonacci(n - 2)
}

echo("Fib(30) = ", fibonacci(30))
```

Copyright © 2026 crossberry-in.

[View on GitHub](https://github.com/crossberry-in/mozhi-doc)

Mozhi — one language, full-stack development.

[GitHub](https://github.com/crossberry-in)[mozhi](https://github.com/crossberry-in/mozhi)[mozhi-doc](https://github.com/crossberry-in/mozhi-doc)
