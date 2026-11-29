---
anchorTitles: {"mz1xxx": "Parse Errors (MZ1xxx)", "mz2xxx": "Type Errors (MZ2xxx)", "mz3xxx": "Runtime Errors (MZ3xxx)", "mz4xxx": "I/O Errors (MZ4xxx)"}
title: "Error Code Reference"
description: "Historical documentation; release-specific behavior · errors/mz-legacy-index.html"
section: "Error reference"
icon: "help"
order: 198
sourcePath: "errors/mz-legacy-index.html"
scope: "historical"
imported: true
---

This page lists all error codes defined by the Mozhi specification. Click a code for detailed documentation including cause, examples, and fixes.

**URL format:** `https://crossberry-in.github.io/mozhi-doc/errors/MZxxxx`

## Parse Errors (MZ1xxx)

| Code | Error | Summary | Severity |
| --- | --- | --- | --- |
| [`MZ1001`](/docs/reference-errors-mz1001-html/) | Unknown Variable | A variable was used before it was declared, or it does not exist in the current ... | error |
| [`MZ1002`](/docs/reference-errors-mz1002-html/) | Unexpected Token | The parser encountered a token that does not fit the expected grammar at this po... | error |
| [`MZ1003`](/docs/reference-errors-mz1003-html/) | Type Mismatch | The value assigned to a variable does not match the declared type. | error |
| [`MZ1004`](/docs/reference-errors-mz1004-html/) | Cannot Reassign Constant | An attempt was made to modify a value declared with the const keyword. | error |
| [`MZ1005`](/docs/reference-errors-mz1005-html/) | Break Outside Loop | The break statement was used outside of a loop construct. | error |
| [`MZ1006`](/docs/reference-errors-mz1006-html/) | Return Outside Function | The return statement was used outside of a function body. | error |
| [`MZ1007`](/docs/reference-errors-mz1007-html/) | Missing Semicolon | A semicolon was expected between statements in a for loop header. | error |
| [`MZ1008`](/docs/reference-errors-mz1008-html/) | Integer Overflow | An integer literal exceeds the range of the target integer type. | error |
| [`MZ1009`](/docs/reference-errors-mz1009-html/) | Invalid Escape Sequence | An unknown escape sequence was used in a string literal. | error |
| [`MZ1010`](/docs/reference-errors-mz1010-html/) | Unterminated String | A string literal was not closed with a matching double quote. | error |
| [`MZ1011`](/docs/reference-errors-mz1011-html/) | Unterminated Comment | A multi-line comment was opened but never closed. | error |
| [`MZ1012`](/docs/reference-errors-mz1012-html/) | Expected Opening Brace | An opening brace { was expected but not found. | error |
| [`MZ1013`](/docs/reference-errors-mz1013-html/) | Expected Closing Brace | A closing brace } was expected but not found. | error |
| [`MZ1014`](/docs/reference-errors-mz1014-html/) | Expected Opening Parenthesis | An opening parenthesis ( was expected but not found. | error |
| [`MZ1015`](/docs/reference-errors-mz1015-html/) | Expected Closing Parenthesis | A closing parenthesis ) was expected but not found. | error |

## Type Errors (MZ2xxx)

| Code | Error | Summary | Severity |
| --- | --- | --- | --- |
| [`MZ2001`](/docs/reference-errors-mz2001-html/) | Type Inference Failure | The compiler could not infer the type of an expression from its context. | error |
| [`MZ2002`](/docs/reference-errors-mz2002-html/) | Variable Shadowing | A variable was declared with the same name as an existing variable in the same s... | warning |
| [`MZ2003`](/docs/reference-errors-mz2003-html/) | Narrowing Cast | A type cast may lose data (e.g., int64 to int8, float to int). | warning |
| [`MZ2004`](/docs/reference-errors-mz2004-html/) | Non-Exhaustive Match | A match expression does not cover all possible values of the scrutinee type. | warning |
| [`MZ2005`](/docs/reference-errors-mz2005-html/) | Undefined Function | A function was called but has not been defined. | error |
| [`MZ2006`](/docs/reference-errors-mz2006-html/) | Argument Count Mismatch | A function was called with the wrong number of arguments. | error |
| [`MZ2007`](/docs/reference-errors-mz2007-html/) | Undefined Type | A type name was used that has not been defined. | error |
| [`MZ2008`](/docs/reference-errors-mz2008-html/) | Undefined Trait | A trait name was used in an impl block but has not been defined. | error |
| [`MZ2009`](/docs/reference-errors-mz2009-html/) | Trait Not Implemented | A type was used where a trait was expected, but the type does not implement that... | error |
| [`MZ2010`](/docs/reference-errors-mz2010-html/) | Field Not Found | A struct field was accessed that does not exist on the struct type. | error |

## Runtime Errors (MZ3xxx)

| Code | Error | Summary | Severity |
| --- | --- | --- | --- |
| [`MZ3001`](/docs/reference-errors-mz3001-html/) | Null Dereference | An attempt was made to access a member of a null value. | error |
| [`MZ3002`](/docs/reference-errors-mz3002-html/) | Index Out of Bounds | An array index was accessed that is outside the valid range. | error |
| [`MZ3003`](/docs/reference-errors-mz3003-html/) | Division by Zero | An integer division or modulo operation was performed with a divisor of zero. | error |
| [`MZ3004`](/docs/reference-errors-mz3004-html/) | Stack Overflow | The call stack exceeded its maximum depth, usually due to unbounded recursion. | error |
| [`MZ3005`](/docs/reference-errors-mz3005-html/) | Out of Memory | The runtime failed to allocate memory on the heap. | error |
| [`MZ3006`](/docs/reference-errors-mz3006-html/) | Invalid Cast | A runtime type cast failed because the value was not of the expected type. | error |
| [`MZ3007`](/docs/reference-errors-mz3007-html/) | Uncaught Error | An error was thrown but no catch block was found to handle it. | error |
| [`MZ3008`](/docs/reference-errors-mz3008-html/) | Channel Closed | An attempt was made to send or receive on a closed channel. | error |

## I/O Errors (MZ4xxx)

| Code | Error | Summary | Severity |
| --- | --- | --- | --- |
| [`MZ4001`](/docs/reference-errors-mz4001-html/) | File Not Found | An attempt was made to open a file that does not exist. | error |
| [`MZ4002`](/docs/reference-errors-mz4002-html/) | Permission Denied | The program does not have permission to access the specified file. | error |
| [`MZ4003`](/docs/reference-errors-mz4003-html/) | Network Error | A network operation failed. | error |
| [`MZ4004`](/docs/reference-errors-mz4004-html/) | Connection Refused | A connection attempt was rejected by the remote host. | error |
| [`MZ4005`](/docs/reference-errors-mz4005-html/) | Timeout | An operation did not complete within the allowed time limit. | error |
| [`MZ4006`](/docs/reference-errors-mz4006-html/) | Disk Full | A write operation failed because the disk has no available space. | error |

Copyright © 2026 crossberry-in.
