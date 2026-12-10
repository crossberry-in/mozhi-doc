// lib/error-codes.mjs — Mirror of the interpreter's error-code registry
// (interpreter/src/mz_diag.cpp + interpreter/src/mz_errors.cpp).
// Keep in sync: the interpreter asserts every emitted code is registered;
// this file documents the same codes for the docs site.

export const families = [
  {
    code: 'SRC001', title: 'Syntax error', family: 'source',
    cause: 'The parser met a structure it cannot understand, usually a missing delimiter, keyword or expression where the grammar expects one.',
    suggestion: 'Read the caret position, compare the line against the Mozhi grammar, and check the opener named in the reason line.',
    fix: 'mozhi check <file>',
    members: ['LEX002', 'LEX003', 'LEX004', 'PARSE001', 'PARSE002', 'PARSE003', 'PARSE004', 'PARSE005', 'PYFR003'],
  },
  {
    code: 'SRC002', title: 'Unknown token', family: 'source',
    cause: 'A character in the source is not part of the Mozhi language, so the lexer cannot turn it into a token.',
    suggestion: "Replace the character with the Mozhi operator; the classic case is '^', which is written '**' in Mozhi.",
    fix: 'mozhi fix <file> --preview',
    members: ['LEX001'],
  },
  {
    code: 'TYP001', title: 'Type mismatch', family: 'type',
    cause: 'A value has a different type than the operation expects (for example arithmetic on strings, or indexing a number).',
    suggestion: 'Convert explicitly with string(), int(), float() or build the value with the right literal syntax.',
    fix: null,
    members: ['RUNTIME001'],
  },
  {
    code: 'IMP001', title: 'Import error', family: 'import',
    cause: 'A module could not be loaded: the file or package was not found, the path was rejected by path safety, or the imported module itself failed.',
    suggestion: 'Check the spelling of the module name, keep import paths relative (no leading \'/\', no \'..\'), and run the imported file on its own to see its own errors.',
    fix: null,
    members: ['IMPORT001', 'IMPORT002', 'IMPORT003', 'IMPORT004', 'MZFR001'],
  },
  {
    code: 'BLD001', title: 'Build error', family: 'build',
    cause: 'The build pipeline stopped: the entry file is missing, the output path is unusable, or the requested mode is not available in this build.',
    suggestion: "Run 'mozhi build --mode interpreter' first to isolate the problem, and verify imports with 'mozhi check'.",
    fix: 'mozhi doctor',
    members: [],
  },
  {
    code: 'RT001', title: 'Runtime error', family: 'runtime',
    cause: 'A runtime operation failed while the program was executing (division by zero, index out of range, calling a non-function, wrong argument count, ...).',
    suggestion: 'Read the reason line for the exact failing operation and fix the value or the call site.',
    fix: null,
    members: ['RUNTIME002', 'RUNTIME003', 'RUNTIME004', 'RUNTIME007', 'RUNTIME009', 'RUNTIME010', 'NAME001', 'NAME002', 'STDLIB001'],
  },
  {
    code: 'RT002', title: 'Execution fuel exhausted', family: 'runtime',
    cause: 'Execution exceeded the configured fuel limit.',
    suggestion: 'Increase the fuel limit.',
    fix: 'mz run <file> --fuel 1000000000',
    members: [],
  },
  {
    code: 'MEM001', title: 'Memory error', family: 'memory',
    cause: 'A memory or resource limit was hit, typically runaway recursion (stack overflow) or an allocation that exceeded the configured maximum.',
    suggestion: 'Reduce recursion depth and data sizes; for deep legitimate recursion restructure the algorithm iteratively.',
    fix: null,
    members: ['RUNTIME006'],
  },
  {
    code: 'ABI001', title: 'ABI compatibility error', family: 'abi',
    cause: 'A compiled artifact or native module was built against a different Mozhi ABI than the running interpreter.',
    suggestion: 'Rebuild the artifact with the current Mozhi version so both sides use the same ABI.',
    fix: 'mozhi build --release',
    members: [],
  },
  {
    code: 'IO001', title: 'File I/O error', family: 'io',
    cause: 'A file could not be opened, read or written: missing file, missing permissions, wrong path or a full disk.',
    suggestion: 'Check that the path exists and is readable/writable by the current user.',
    fix: null,
    members: ['CLI001'],
  },
  {
    code: 'USG001', title: 'Command usage error', family: 'cli',
    cause: 'The command line was used incorrectly: unknown subcommand, missing argument or an option that does not exist.',
    suggestion: "Run 'mozhi help' to list commands and options.",
    fix: 'mozhi help',
    members: ['CLI002', 'CLI003', 'CLI004'],
  },
  {
    code: 'PKG001', title: 'Package error', family: 'package',
    cause: 'A package operation failed: installation, manifest validation, dependency resolution, Git access or package integrity.',
    suggestion: "Read the reason line for the exact failing step; 'mz pkg verify' and 'mz info <pkg>' help diagnose installed packages.",
    fix: 'mz install github:<user>/<repo>',
    members: ['PKG002', 'PKG003', 'PKG004', 'PKG005', 'PKG006', 'PKG007', 'PKG008', 'PKG009', 'PKG010', 'PKG011', 'PKG012', 'PKG013', 'PKG014', 'PKG015', 'PKG016'],
  },
];

// Specific codes with their stable titles (never rename).
export const specific = {
  LEX001:     'illegal character in source',
  LEX002:     'unterminated string literal',
  LEX003:     'unknown escape sequence in string',
  LEX004:     'unterminated block comment',
  PARSE001:   'unexpected token',
  PARSE002:   'unbalanced delimiter',
  PARSE003:   'invalid assignment target',
  PARSE004:   'expected an expression',
  PARSE005:   'unexpected end of input',
  NAME001:    'undefined variable',
  NAME002:    'undefined function',
  RUNTIME001: 'type mismatch',
  RUNTIME002: 'division by zero',
  RUNTIME003: 'index out of range',
  RUNTIME004: 'undefined method',
  RUNTIME006: 'stack overflow',
  RUNTIME007: 'value is not callable',
  RUNTIME009: 'runtime error',
  RUNTIME010: 'wrong number of arguments',
  IMPORT001:  'module not found',
  IMPORT002:  'invalid import syntax',
  IMPORT003:  'imported module contains errors',
  IMPORT004:  'unsafe import path',
  MZFR001:    'language frontend not implemented',
  PYFR003:    'python frontend conversion error',
  STDLIB001:  'invalid argument to built-in function',
  CLI001:     'cannot open file',
  CLI002:     'unknown command',
  CLI003:     'missing required argument',
  CLI004:     'diagnostic output truncated',
  PKG002:     'invalid manifest',
  PKG003:     'package not found',
  PKG004:     'dependency resolution failed',
  PKG005:     'version not found',
  PKG006:     'circular dependency',
  PKG007:     'git unavailable',
  PKG008:     'package already installed',
  PKG009:     'package import failed',
  PKG010:     'exported symbol not found',
  PKG011:     'private symbol access',
  PKG012:     'MZX verification failed',
  PKG013:     'runtime ABI mismatch',
  PKG014:     'invalid library package',
  PKG015:     'dependency conflict',
  PKG016:     'package integrity failure',
};

export function familyOf(code) {
  return families.find(f => f.code === code || f.members.includes(code)) || null;
}

export function allCodes() {
  return [...families.map(f => f.code), ...Object.keys(specific)];
}
