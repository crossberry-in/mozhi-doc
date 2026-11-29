---
anchorTitles: {}
title: "Mozhi Performance Benchmark Report C+"
description: "Historical documentation; release-specific behavior · benchmarks/reports/benchmark_report.html"
section: "Archived web pages"
icon: "book"
order: 109
sourcePath: "benchmarks/reports/benchmark_report.html"
scope: "historical"
imported: true
---

**Mozhi v2.0** · Build 37b0750b33b9d03b · Commit cfd3754  
Release (-O3 -march=native) · Binary 62.7 KB · Interpreter Hash 20ba7a1522760a7c  
Machine ID: 803582b32a9c · Env Hash: ddd5baf45ba6 · Config Hash: e562b643c107  
2026-08-01 16:15:18 · Linux 5.10.134-013.8.3.kangaroo.al8.x86\_64 · Intel(R) Xeon(R) Processor  
3200.0 MHz · 2 cores · 4041 MB RAM  
Benchmark Framework v3.0.0 · 10 runs · 2 warmup

[⬇ JSON](/reference/benchmarks/reports/benchmark_report.json)
[⬇ CSV](/reference/benchmarks/reports/benchmark_report.csv)
[⬇ Markdown](/docs/reference-benchmarks-reports-benchmark-report/)

26

Total Benchmarks

25

Passed

1

Failed

96%

Success Rate

76.6

Overall Score /100

C+

Grade

227.0ms

Avg Runtime

5.68s

Total Time

25

Passed

1

Failed

96%

Pass Rate

26

Total Benchmarks

76.6

Overall Score /100

10

Runs Each

## Performance Scores by Category

## Mean Execution Time (ms)

## P95 Latency (ms)

## Throughput (ops/sec)

## Average by Category (ms)

## Benchmark History Trend

Overall score over time. Each run is saved to history/ for trend tracking.

## Detailed Results

| ID | Benchmark | Mean (ms) | Median | P95 | P99 | 95% CI | Throughput (ops/s) | Peak Mem (MB) | Avg Mem (MB) | Heap (MB) | CPU User (s) | CPU Sys (s) | CPU (%) | CPU (s) | Iters | Status | Reg. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Core Runtime | | | | | | | | | | | | |
| BR001 | **startup\_shutdown** Program startup and shutdown time (echo single value) | 0.47 | 0.48 | 0.51 | 0.52 | 0.45–0.49 | 2,125 | 18.3 | 12.8 | 0.0 | 0.004 | 0.004 | 100 | 1 | PASS Mean 0.47 ms within threshold (100 ms) | +7.8% |
| BR002 | **function\_call** Function call overhead: 100,000 calls to add(a,b) | 59.01 | 58.89 | 59.47 | 59.59 | 58.83–59.19 | 1,694,611 | 18.3 | 12.8 | 0.0 | 0.709 | 0.005 | 100 | 100,000 | PASS Mean 59.01 ms within threshold (500 ms) | +5.5% |
| BR003 | **recursive\_fibonacci** Recursive Fibonacci(25): tests function call + recursion | 100.69 | 100.00 | 104.05 | 106.49 | 99.29–102.09 | 2,411,136 | 18.3 | 12.8 | 0.0 | 1.910 | 0.008 | 100 | 242,785 | PASS Mean 100.69 ms within threshold (5000 ms) | +5.1% |
| BR004 | **nested\_calls** Nested function calls (5 levels deep): 100,000 iterations | 160.16 | 159.77 | 162.09 | 163.48 | 159.35–160.96 | 624,379 | 18.3 | 12.8 | 0.0 | 3.824 | 0.015 | 100 | 100,000 | PASS Mean 160.16 ms within threshold (500 ms) | +6.6% |
| BR005 | **loop\_sum** Simple loop: sum 0 to 999,999 | 250.56 | 249.82 | 253.68 | 255.17 | 249.40–251.73 | 3,991,001 | 18.3 | 12.8 | 0.0 | 6.821 | 0.019 | 100 | 1,000,000 | PASS Mean 250.56 ms within threshold (500 ms) | +12.0% |
| BR006 | **conditional\_branching** Conditional if/else branching: 1,000,000 iterations | 386.73 | 373.50 | 443.65 | 485.59 | 362.88–410.57 | 2,585,805 | 18.3 | 12.8 | 0.0 | 11.423 | 0.027 | 100 | 1,000,000 | PASS Mean 386.73 ms within threshold (500 ms) | +16.3% |
| BR007 | **pattern\_matching** Pattern matching (match/case): 100,000 iterations | 35.93 | 35.89 | 36.15 | 36.17 | 35.82–36.04 | 2,783,252 | 18.3 | 12.8 | 0.0 | 11.849 | 0.031 | 100 | 100,000 | PASS Mean 35.93 ms within threshold (500 ms) | +12.8% |
| BR008 | **variable\_access** Variable access speed: 5 variables, 1,000,000 iterations | 534.79 | 534.11 | 539.08 | 540.54 | 533.28–536.29 | 1,869,909 | 18.3 | 12.8 | 0.0 | 18.256 | 0.036 | 100 | 1,000,000 | FAIL Mean exceeded threshold (500 ms). Measured: 534.79 ms | -2.9% |
| BR009 | **constant\_access** Constant access speed: 3 constants, 1,000,000 iterations | 387.85 | 386.10 | 396.00 | 401.03 | 384.63–391.06 | 2,578,333 | 18.3 | 12.8 | 0.0 | 22.896 | 0.043 | 100 | 1,000,000 | PASS Mean 387.85 ms within threshold (500 ms) | +4.3% |
| Collections | | | | | | | | | | | | |
| BR010 | **array\_create** Array creation: 10,000 array literal allocations | 3.53 | 3.53 | 3.55 | 3.56 | 3.51–3.54 | 2,835,351 | 18.3 | 12.8 | 0.0 | 22.933 | 0.048 | 100 | 10,000 | PASS Mean 3.53 ms within threshold (100 ms) | +3.6% |
| BR011 | **array\_push** Array push: 100,000 push operations | 42.70 | 42.72 | 42.98 | 43.03 | 42.58–42.82 | 2,342,063 | 18.3 | 12.8 | 0.0 | 23.407 | 0.086 | 100 | 100,000 | PASS Mean 42.70 ms within threshold (1000 ms) | +2.1% |
| BR012 | **array\_access** Array index access: 10,000 elements, 10,000 reads | 8.31 | 8.28 | 8.47 | 8.51 | 8.25–8.37 | 1,203,283 | 18.3 | 12.8 | 0.0 | 23.501 | 0.090 | 100 | 10,000 | PASS Mean 8.31 ms within threshold (500 ms) | +2.4% |
| BR013 | **array\_iterate** Array for-in iteration: 10,000 elements | 6.36 | 6.35 | 6.50 | 6.52 | 6.31–6.41 | 1,571,462 | 18.3 | 12.8 | 0.0 | 23.572 | 0.094 | 100 | 10,000 | PASS Mean 6.36 ms within threshold (500 ms) | +4.0% |
| Strings | | | | | | | | | | | | |
| BR014 | **string\_create** String creation: 10,000 string assignments | 2.93 | 2.92 | 2.97 | 2.98 | 2.91–2.94 | 3,416,818 | 18.3 | 12.8 | 0.0 | 23.605 | 0.096 | 100 | 10,000 | PASS Mean 2.93 ms within threshold (100 ms) | +7.7% |
| BR015 | **string\_concat** String concatenation: 10,000 appends with + | 8.37 | 8.37 | 8.43 | 8.45 | 8.35–8.39 | 1,194,158 | 18.3 | 12.8 | 0.0 | 23.700 | 0.100 | 100 | 10,000 | PASS Mean 8.37 ms within threshold (500 ms) | +2.4% |
| BR016 | **string\_len** String length: len() called 1,000,000 times | 390.88 | 389.89 | 395.49 | 395.84 | 389.22–392.54 | 2,558,299 | 18.7 | 13.1 | 0.0 | 28.383 | 0.108 | 100 | 1,000,000 | PASS Mean 390.88 ms within threshold (1000 ms) | +4.5% |
| Math | | | | | | | | | | | | |
| BR017 | **integer\_arithmetic** Integer arithmetic (+, -, \*, /): 1,000,000 iterations | 445.91 | 445.74 | 449.11 | 450.91 | 444.61–447.20 | 2,242,628 | 18.7 | 13.1 | 0.0 | 33.718 | 0.117 | 100 | 1,000,000 | PASS Mean 445.91 ms within threshold (1000 ms) | +9.0% |
| BR018 | **float\_arithmetic** Float arithmetic: 1,000,000 iterations | 313.37 | 312.98 | 315.82 | 317.08 | 312.37–314.37 | 3,191,099 | 18.7 | 13.1 | 0.0 | 37.466 | 0.123 | 100 | 1,000,000 | PASS Mean 313.37 ms within threshold (1000 ms) | +14.7% |
| BR019 | **power\_operation** Power operation (\*\*): 100,000 iterations | 27.16 | 27.18 | 27.25 | 27.27 | 27.11–27.21 | 3,682,061 | 18.7 | 13.1 | 0.0 | 37.787 | 0.127 | 100 | 100,000 | PASS Mean 27.16 ms within threshold (500 ms) | +10.1% |
| BR020 | **modulo\_operation** Modulo operation (%): 1,000,000 iterations | 320.00 | 295.71 | 412.90 | 439.94 | 288.72–351.29 | 3,124,952 | 18.7 | 13.1 | 0.0 | 41.566 | 0.134 | 100 | 1,000,000 | PASS Mean 320.00 ms within threshold (1000 ms) | +20.5% |
| Error Handling | | | | | | | | | | | | |
| BR021 | **try\_catch\_overhead** Try/catch block overhead: 100,000 iterations (no throw) | 0.48 | 0.48 | 0.51 | 0.53 | 0.46–0.49 | 209,555,742 | 18.7 | 13.1 | 0.0 | 41.570 | 0.135 | 100 | 100,000 | PASS Mean 0.48 ms within threshold (100 ms) | +1.7% |
| Compiler | | | | | | | | | | | | |
| BR022 | **parse\_large\_program** Parser speed: 10 function definitions + call | 0.48 | 0.48 | 0.51 | 0.52 | 0.47–0.49 | 2,076 | 18.7 | 13.1 | 0.0 | 41.574 | 0.136 | 100 | 1 | PASS Mean 0.48 ms within threshold (10 ms) | +3.8% |
| Stress Test | | | | | | | | | | | | |
| BR023 | **stress\_deep\_recursion** Deep recursion: 500 levels | 0.87 | 0.86 | 0.92 | 0.94 | 0.85–0.89 | 575,573 | 18.7 | 13.1 | 0.0 | 41.580 | 0.140 | 100 | 500 | PASS Mean 0.87 ms within threshold (1000 ms) | +7.1% |
| BR024 | **stress\_large\_array** Large array: 100,000 push operations | 43.25 | 43.22 | 43.72 | 43.75 | 43.07–43.43 | 2,312,176 | 18.7 | 13.1 | 0.0 | 42.072 | 0.166 | 100 | 100,000 | PASS Mean 43.25 ms within threshold (5000 ms) | +3.6% |
| BR025 | **stress\_many\_calls** Many function calls: 1,000,000 noop calls | 439.51 | 439.24 | 442.07 | 442.95 | 438.56–440.46 | 2,275,249 | 18.7 | 13.1 | 0.0 | 47.339 | 0.170 | 100 | 1,000,000 | PASS Mean 439.51 ms within threshold (2000 ms) | +8.7% |
| BR026 | **stress\_large\_loop** Large loop: 10,000,000 iterations | 2239.55 | 2233.25 | 2270.25 | 2285.69 | 2227.51–2251.58 | 4,465,190 | 18.7 | 13.1 | 0.0 | 74.196 | 0.176 | 100 | 10,000,000 | PASS Mean 2239.55 ms within threshold (10000 ms) | +12.9% |

## Environment

OS

Linux 5.10.134-013.8.3.kangaroo.al8.x86\_64

Architecture

x86\_64

CPU Model

Intel(R) Xeon(R) Processor

CPU Frequency

3200.0 MHz

CPU Cache

516096 KB

Physical Cores

2

Logical Cores

2

RAM Total

4041 MB

RAM Available

3492 MB

Disk Type

unknown

Filesystem

17%

Page Size

4096 bytes

NUMA Nodes

0

Locale

unknown

Timezone

UTC

Mozhi Version

Mozhi v2.0

Build Mode

Release (-O3 -march=native)

Build Hash

37b0750b33b9d03b

Git Commit

cfd3754

Interpreter Hash

20ba7a1522760a7c

Binary Size

62.7 KB

## Final Analysis

### Performance Strengths

- Fastest benchmark: **startup\_shutdown** (0.47 ms)
- Pass rate: 96% (25/26)
- Correct output verified for all passing benchmarks
- Low variance (stdev < 5% of mean) for most benchmarks
- Startup time under 1 ms

### Performance Weaknesses

- Slowest benchmark: **stress\_large\_loop** (2239.55 ms)
- BR008 variable\_access: Mean exceeded threshold (500 ms). Measured: 534.79 ms
- Integer overflow on large sums (32-bit int)

### Optimization Suggestions

- Implement bytecode compilation for 3-5x speedup
- Add JIT compilation for hot-path functions
- Optimize array push() with pre-allocation strategy
- Use SIMD instructions for batch array operations
- Cache string length instead of recalculating
- Implement proper 64-bit integer arithmetic

### Known Issues

- Integer overflow on large sums (32-bit int without detection)
- try/catch blocks are parsed but not fully evaluated
- Some benchmarks show output format differences (spacing)

### Future Improvements

- Native code generation (LLVM backend) for near-C performance
- Incremental compilation for faster rebuilds
- Parallel garbage collection
- Async I/O for file and network operations
- Profile-guided optimization (PGO)

## Methodology

- Each benchmark runs **10 times** after **2 warmup** runs
- Statistics: mean, median, min, max, stdev, P50, P90, P95, P99
- 95% confidence interval calculated using normal distribution
- Outlier detection: IQR method (1.5x interquartile range)
- Correctness: each benchmark verifies expected output
- Memory: peak RSS measured via getrusage
- CPU: user time and system time measured via getrusage
- Throughput: operations/sec = iterations / (mean\_ms / 1000)
- Regression: compared with previous run, >5% change flagged
- PASS/FAIL: status based on threshold + correctness
- Benchmark hash: SHA-256 of .mz source code (first 16 chars)

Mozhi Performance Benchmark Framework v3.0.0 · Copyright © 2026 crossberry-in
