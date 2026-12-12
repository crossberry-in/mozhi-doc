---
title: Performance
description: What the interpreter speed rounds actually measured — workloads, numbers, and the guards that keep them honest.
section: Development
icon: activity
order: 14
---

Mozhi ships one public CLI backed by the C interpreter. Across the 3.16.0 development cycle that interpreter went through three recorded optimization rounds: identifier interning and guarded fast paths, architecture-specific assembly hot-ops, and an exact-integer `pow` path. This page documents what those rounds measured, on which workload, and how the numbers are protected against regressions. Every figure here comes from a commit-recorded measurement run, not a marketing target.

## The workload

The loop benchmark is deliberately boring: a checksum-verified `while` loop counting from 1 to 1,000,000. The checksum makes the timing honest — an optimization cannot pass the benchmark by skipping the work. The same workload scales to 10,000,000 iterations for the second measurement. Timings are 10-run means on the dev container.

![Interpreter loop optimization waterfall: baseline 104.02 ms, interning 100.50 ms, -O3 86.39 ms, guarded fast paths 56.20 ms, assembly hot-ops 55.98 ms, with CPython at about 154 ms](/images/perf-loop-1m.svg)

The stack is cumulative, so each bar shows the whole program cost at that stage:

1. **baseline (-O2)** — 104.02 ms; the shipped 3.13-era build configuration.
2. **+ identifier interning** — 100.50 ms; identifier tokens are interned process-wide, so scope-chain lookups compare canonical pointers before falling back to `strcmp`.
3. **+ -O3 default** — 86.39 ms; the Makefile default moves from -O2 to -O3.
4. **+ guarded fast paths** — 56.20 ms; fused integer assignment, inline operand reads and raw-int64 loop guards, each falling back to the generic evaluator on any deviation so semantics and diagnostics stay identical.
5. **+ fast_ops.S (assembly hot-ops)** — 55.98 ms; hand-written x86_64 and AArch64 comparison and power primitives wired behind a parity gate.

Net effect on this workload: **1.86x faster than its own baseline** — 46.2% off the wall time — and roughly **2.75x faster than CPython** running the same loop on the same machine. The compiled-C reference for the same loop is about 0.4 ms; Mozhi remains a dynamically-typed interpreter, and this page does not claim otherwise.

## Scaling the same loop to 10 million

![The 10,000,000-iteration loop: baseline 984.7 ms versus optimized 543.0 ms](/images/perf-loop-10m.svg)

At 10M iterations the baseline recorded 984.7 ms and the optimized build 543.0 ms — the ratio holds at about 1.81x, which is what you want to see: the speed-up is the loop engine getting faster, not a fixed overhead disappearing.

## What the assembly adds

The final step wires `native/fast_ops.S` into the evaluator: comparison primitives for loop guards on x86_64 and AArch64, and an exact int64 `fast_pow_ov` that replaces a libm `pow()` call on the integer `**` path — recorded at 3.2x faster than Python on the `pow_int` workload in the second round. Assembly is always guarded:

- `MZ_NO_ASM_OPS=1` (or `MOZHI_ASM=0`) builds force the portable C fallback — and the fallback build is itself tested, after a link bug in the first knob was caught and fixed.
- Overflow, negative exponents and the historical promotion window keep the documented double semantics; division by zero semantics are preserved rather than delegated to hardware traps.
- `tests/asm_ops_test.py` runs an assembly-vs-C parity grid over edge values in both backend modes, and CI executes it on both `ubuntu-24.04` and `ubuntu-24.04-arm` before any benchmark job.

## Keeping the numbers honest

`make test-speed` runs a speed regression suite on every build: it verifies program output, guards the optimized/baseline ratio at no worse than 1.25, and fails if the loop exceeds 300 ms. The second and third rounds added a differential harness (`make test-fastops`) that runs the real assembly over a 61x64 grid plus `2^63` and `INT64_MIN` edge cases, and recorded `-16%` int arithmetic, `-18%` float arithmetic and `-12%` loop time against the -O2 baseline.

These measurements come from one specific container and one specific compiler. Treat them as a verified record of what changed, not a promise for your machine — run `make test-speed` locally if wall time matters to you.
