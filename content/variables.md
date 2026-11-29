---
title: Variables & values
description: Give your ideas a name, and start working with values.
section: Language
icon: variable
order: 4
---
The experimental native toolchain starts with scalar values: Number, Bool, and literal String. General collections and dynamic strings are future work.

## Declare a variable

Use `let` followed by a name and a value:

```mozhi
let count = 10
let price = 4.5
let total = count * price

echo(total)
```

Prefer names that describe the value's role, such as `total`, `width`, or `count`.

## Numbers

Numbers support scalar arithmetic. Use parentheses to make evaluation order clear:

```mozhi
let subtotal = 20 + 5
let doubled = subtotal * 2
let average = (10 + 20) / 2

echo(doubled)
echo(average)
```

Exact overflow, division, and numeric behavior can depend on the execution engine. Consult the notes for your installed release before relying on edge cases.

## Booleans and literal strings

Bool and literal String are part of the reported native scalar baseline. Literal printing is supported:

```mozhi
echo("A literal string")
```

Do not infer support for runtime concatenation, interpolation, or dynamic string APIs from literal printing.

## Current boundaries

General arrays, objects, first-class null, and dynamic strings are not yet supported by the experimental native 3.11.0 pipeline. Older interpreter examples may use them; those examples target a different runtime.
