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

// Per-code detail notes for member codes. The family page renders these
// when a specific code is requested (the CLI's docs: links carry the
// specific code). Grounded in the diagnostics that emit each code.
export const specificDetails = {
  PKG001: {
    meaning: 'The package source could not be parsed or downloaded. Accepted forms: @user/repo, github:<user>/<repo>[@tag|#ref], an https Git URL, a ./local directory or a local .tar.gz archive.',
    fixes: ['Check the exact spelling of the source (the error repeats it).', 'Use one of the documented forms: mz install @user/repo or mz install github:user/repo.', 'For a local directory pass a ./-prefixed path: mz install ./my-package.'],
  },
  PKG002: {
    meaning: 'The package has no valid mozhi.toml (or legacy package.toml). A manifest needs a [package] section with name (lowercase, digits, "-", "_"), a semantic version and an entry; the binary-release sections ([release]/[build]/[mzx]/[mzx.exports]) are validated too.',
    fixes: ['Add the missing [package] fields the reason line names.', 'Match the exact key names and value types shown in the error.', 'For binary modules: format "mzx" requires [release] enabled = true — see the Binary modules guide.'],
  },
  PKG003: {
    meaning: 'The named package directory does not exist locally, or an import referenced a package that is not installed.',
    fixes: ['Install it first: mz install @user/repo — or pass the package directory you meant.', 'Check your current working directory when using ./relative paths.'],
  },
  PKG004: {
    meaning: 'A [dependencies] entry could not be resolved to an installable source.',
    fixes: ['Verify each dependency name and source in mozhi.toml.', 'Run mz install once per missing dependency to see its own error.'],
  },
  PKG005: {
    meaning: 'The requested tag/ref does not exist, or the latest release of the repository could not be resolved (empty release, missing artifact, network).',
    fixes: ['Pin an existing release: mz install github:user/repo@v1.2.0.', 'Check that the GitHub Release carries the .mzx artifact and its .sha256 sidecar.', 'Behind API rate limits set MOZHI_GITHUB_TOKEN or GITHUB_TOKEN — the installer sends it via a private header file, never in argv or logs.'],
  },
  PKG006: {
    meaning: 'Two packages depend on each other (directly or transitively), so no install order exists.',
    fixes: ['Break the cycle by moving the shared code into a third package.'],
  },
  PKG007: {
    meaning: 'A source install needs the git binary and it could not be executed.',
    fixes: ['Install git and make sure it is on the PATH.', 'Prefer binary-only packages — their installs never clone.'],
  },
  PKG008: {
    meaning: 'The same package name and version is already present in the target scope.',
    fixes: ['Run mz update <name> to refresh it.', 'Force a reinstall: mz install <source> --force.', 'Remove it first: mz uninstall <name>.'],
  },
  PKG009: {
    meaning: 'An installed package was found but loading it failed (bad entry path, unreadable file or an error raised while loading).',
    fixes: ['Run the failing import on its own to see the underlying error.', 'Reinstall the package to replace damaged files.'],
  },
  PKG010: {
    meaning: 'A selective import (`from pkg import name`) named a symbol the package does not export.',
    fixes: ['Check the exported names (mz pkg info <name> lists them).', 'Fix the spelling of the imported symbol.'],
  },
  PKG011: {
    meaning: 'A symbol was reached through the module namespace but is not marked pub in the package source.',
    fixes: ['Mark the function pub in the package source, or use the public API instead.'],
  },
  PKG012: {
    meaning: 'An .mzx library container failed verification: wrong magic/version, truncated file, payload or container checksum mismatch, invalid metadata JSON, or the 64 MiB cap exceeded.',
    fixes: ['Re-download the artifact — never hand-edit or re-zip a container.', 'Rebuild it with mz pkg build --format mzx and re-verify with mz pkg verify.', 'Check the .sha256 sidecar matches the artifact you fetched.'],
  },
  PKG013: {
    meaning: 'The artifact was built for a different platform triple (e.g. linux-x86_64 vs linux-aarch64) or a different MZX ABI than this runtime implements. Since 3.15.1 this also fires, before any download, when a release declares [release.platforms] with no entry for this machine and no default artifact.',
    fixes: ['Publish per-platform artifacts and list them in [release.platforms] of mozhi.toml — mz install picks the entry for the running machine automatically.', 'Check the PKG013 reason: it names the declared platforms (e.g. "declares: linux-x86_64 (mz-http.mzx)") and the triple this machine needs.', 'Rebuild the module against the current runtime (ABI 1) if you own it.'],
  },
  PKG014: {
    meaning: 'The container metadata and the compiled module disagree: the identity reported by mz_module_init does not match the container metadata name (the [package] name), or declared exports are missing or mismatched.',
    fixes: ['Make mz_module_init return the container identity name (the [package] name, e.g. "mz-http").', 'Keep [mzx.exports] in mozhi.toml in sync with the real export table.'],
  },
  PKG015: {
    meaning: 'Two packages require the same dependency from different sources or versions, or a package you tried to remove is still required by others.',
    fixes: ['Align the [dependencies] entries so a package comes from one source and version.', 'Uninstall dependent packages first, or drop the stale [dependencies] entries.'],
  },
  PKG016: {
    meaning: 'Integrity checks failed: the artifact SHA-256 does not match its .sha256 sidecar, or the package tree contains symlinks/special files or files above the size limit.',
    fixes: ['Re-download the artifact; compare against the published checksums.', 'Ship regular files only inside package trees.'],
  },
  BLD001: {
    meaning: 'The build pipeline stopped. For mz pkg build --format mzx this includes: a missing compiled library (no [build] section), a toolchain command that failed or is not installed, an unsupported [build] language, missing sources, or an artifact that is not an ELF/Mach-O shared library.',
    fixes: ['Read the reason line — it names the failing step and exit status.', 'Single-command builds: check the [build] section (language, sources, include); supported languages are c, cpp, rust, go — or build_command = [ ... ] for any other toolchain.', 'Precompiled workflow: compile build/<name>.so yourself first, then wrap.'],
  },
  RUNTIME009: {
    meaning: 'A runtime check failed with a specific reason — for MZX modules this includes module identity mismatch (PKG014 surfaced at load) and invalid argument ranges (e.g. a port outside 1..65535).',
    fixes: ['Read the reason line — it names the exact violated check.'],
  },
};

// Resolve any emitted code to the family page that documents it.
export function resolveCode(code) {
  const upper = String(code).toUpperCase();
  const family = families.find(f => f.code === upper);
  if (family) return { family, specificCode: null, title: family.title, detail: null };
  for (const f of families) {
    if (f.members.includes(upper)) {
      const detail = specificDetails[upper] || null;
      return { family: f, specificCode: upper, title: specific[upper] || family.title, detail };
    }
  }
  return null;
}
