---
title: Functions
description: Small building blocks for clearer programs.
section: Language
icon: code
order: 5
---
Functions name a reusable computation. The native scalar baseline includes limited numeric function support.

## Define a function

Use `fn`, a name, parameters, and a brace-delimited body:

```mozhi
fn add(a, b) {
    return a + b
}

echo(add(3, 4))
```

The result is `7`. A function declaration does not take a colon after its parameter list.

## Return a value

Use `return` to send the result of a calculation back to the caller:

```mozhi
fn rectangle_area(width, height) {
    return width * height
}

let area = rectangle_area(8, 6)
echo(area)
```

## Compose calculations

A small function should have a clear purpose. Give it a name that describes what it computes, and pass the inputs it needs as parameters.

```mozhi
fn square(n) {
    return n * n
}

fn sum_of_squares(a, b) {
    return square(a) + square(b)
}

echo(sum_of_squares(3, 4))
```

## Runtime differences

Closures, callbacks, dynamic dispatch, default arguments, and variadic functions appear in legacy interpreter documentation. They are not established as part of the experimental native 3.11.0 scalar feature set.
