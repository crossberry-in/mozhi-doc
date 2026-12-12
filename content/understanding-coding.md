---
title: Understanding Mozhi code
description: How a Mozhi program fits together — values, control flow, functions, modules and errors.
section: Language
icon: blocks
order: 8
---

The [variables](/docs/variables/) and [functions](/docs/functions/) pages introduce values one at a time. This page shows how the pieces fit together when you read or write a real Mozhi program — the language the released CLI executes. Programs stay small on purpose: clear names, visible data, explicit errors.

## Which engine am I using?

Mozhi ships one CLI with more than one execution engine behind it. The released distribution runs the **interpreter** — the full language described here. The experimental native pipeline accepts the smaller scalar subset documented in [variables and values](/docs/variables/). Run `mz --version` to see your distribution, and treat the release notes as the contract for what your build includes.

## Statements and names

A Mozhi program is a list of statements, one per line. `let` declares a name; reassignment and compound updates follow:

```mozhi
let score = 10
score = 25
score += 5

const limit = 100      # names that never move
```

Comments start with `#`. Names are snake_case by convention (`total_price`, not `totalPrice`).

## Values and types

Every value has a type you can ask for with `typeof`:

```mozhi
echo(typeof(42))        # int
echo(typeof(4.5))       # float
echo(typeof("hi"))      # string
echo(typeof(true))      # boolean
echo(typeof(null))      # null
echo(typeof([1, 2]))    # array
echo(typeof({a: 1}))    # map
```

Integers are 64-bit. A number with a decimal point is a float; `7 / 2` is truncating integer division and `7 / 2.0` is float division. Explicit conversion is done with `int(v)`, `float(v)` and `string(v)` — and `+` on a number and a string is a type error, so concatenate with `string(n) + " items"`.

## Strings

Strings are UTF-8 text in double quotes. Escapes cover the essentials: `\n`, `\t`, `\r`, `\"`, `\\`. Join with `+`, measure with `length()`, and use the method set for the rest:

```mozhi
let name = "Mozhi"
echo("Hello, " + name + "!")          # Hello, Mozhi!
echo(name.upper())                    # MOZHI
echo(name.contains("ozh"))            # true
echo("a,b,c".split(","))              # ["a", "b", "c"]
```

Common string methods: `length()`, `upper()`, `lower()`, `trim()`, `reverse()`, `contains(sub)`, `starts_with(p)`, `ends_with(s)`, `replace(old, new)` and `split(sep)`.

## Arrays and maps

Arrays hold ordered values; maps hold key–value pairs with string keys. Both are reference values:

```mozhi
let nums = [3, 1, 2]
nums.push(4)
echo(nums.len())            # 4
echo(nums[0])               # 3

let user = {name: "Ada", level: 3}
echo(user.name)             # Ada
user["level"] = 4
echo(user.has("email"))     # false
```

Map methods: `len()`, `keys()` (insertion order), `values()`, `set(k, v)`, `delete(k)`, `has(k)`. A missing key reads as `null`, which makes optional data easy to handle. Array methods: `len()`, `push(v)`, `pop()`, `reverse()`.

## Control flow

Braces always, no Python-style colons, and `else if` (there is no `elif`):

```mozhi
if score >= limit {
    echo("done")
} else if score > 50 {
    echo("close")
} else {
    echo("keep going")
}

let i = 0
while i < 3 {
    echo(i)
    i += 1
}

for n in [10, 20, 30] {
    echo(n)
}

for k in user {
    echo(k)                 # map keys, insertion order
}
```

C-style counting loops work too: `for i = 0; i < 3; i += 1 { ... }`. `break` and `continue` behave as expected in every loop form.

## Functions

`fn` defines a named function; `return` hands the result back:

```mozhi
fn add(a, b) {
    return a + b
}

echo(add(20, 22))           # 42
```

Parameters can default (`fn f(a, b = 10)`), a trailing `...rest` collects extra arguments, and `fn` expressions create closures you can store and pass:

```mozhi
let double = fn(x) {
    return x * 2
}

echo(double(21))            # 42
```

Two rules matter when you grow beyond one file:

- **Visibility** — `pub fn` marks a function as importable; a plain `fn` is private to its module.
- **Order** — a function must be defined above the code that calls it. Define helpers first.

## Errors are values

There is no `try`/`catch` in the language. Functions that can fail validate their inputs and return a **result map** instead of aborting:

```mozhi
pub fn parse_port(text) {
    if typeof(text) != "string" {
        return {ok: false, error: "parse_port: expected a string, got " + typeof(text)}
    }
    let port = int(text)
    if port <= 0 {
        return {ok: false, error: "parse_port: port must be positive"}
    }
    return {ok: true, value: port}
}

let result = parse_port("8080")
if result.ok {
    echo(result.value)
} else {
    echo(result.error)
}
```

Errors the runtime itself hits — division by zero, an out-of-range index — stop the run with a structured diagnostic carrying a code and a fix. The [error intelligence guide](/docs/errors/) explains the layout, and `mz explain CODE` explains any code.

## Modules

Standard-library modules are imported before use and accessed by name:

```mozhi
import json
import math
import hash

let data = json.parse("{\"n\": 5}")
echo(data.n)                          # 5
echo(math.floor(math.pi * 100))       # 314
echo(hash.sha256("mozhi").length())   # 64 hex characters
```

The core set is `json`, `hash`, `fs`, `math`, `http`, `template` and `db`. Installed packages extend it — `import pkg`, `import pkg as alias` and `from pkg import fn` all work against anything installed with `mz i`; see [imports and modules](/docs/imports/) and the [package manager](/docs/package-manager/). Performance-critical pieces can ship as compiled MZX modules written in C or other languages — see [binary modules](/docs/binary-modules/).

## Keep exploring

Skim the [quick start](/docs/quick-start/) for a five-minute tour, the [user's guide](/docs/user-guide/) for the daily workflow, and the [roadmap](/docs/roadmap/) for what the experimental native toolchain adds next.
