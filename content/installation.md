---
title: Installation
description: Choose the right toolchain for your next idea.
section: Getting started
icon: download
order: 2
---
Mozhi is distributed through the official repository's releases. Choose a release and platform deliberately: the legacy interpreter and experimental native toolchain do not have identical capabilities.

## Choose a release

Visit [official GitHub releases](https://github.com/crossberry-in/mozhi-doc/releases) and read the release notes before downloading a binary. Check the supported operating system, CPU architecture, and included execution engine.

The native **3.11.0** roadmap describes a limited scalar implementation. The historical npm package is **3.1.1**, not the native 3.11.0 compiler.

## Install the legacy interpreter

For Linux x86_64 and ARM64, the historical npm distribution bundles the legacy interpreter:

```bash
npm install -g @crossberryweb/mozhi@3.1.1
mozhi --version
```

This package installs `mozhi`. Do not assume an `mz` alias is installed by npm. Use `mozhi` in place of `mz` in examples when that is the command available on your machine.

## Install a release binary

Download the asset appropriate to your platform from the releases page. On Unix-like systems, make the downloaded file executable and place it in a directory on your PATH:

```bash
# Replace the placeholder with your downloaded asset's actual filename.
chmod +x ./downloaded-mozhi-binary
mkdir -p "$HOME/.local/bin"
mv ./downloaded-mozhi-binary "$HOME/.local/bin/mozhi"
mozhi --version
```

Verify any published checksums before running a downloaded executable. Do not run an asset built for a different architecture.

## Verify your setup

Create `hello.mz` with `echo("Hello, world!")`, then run:

```bash
mozhi hello.mz
```

If the shell cannot find the command, ensure your installation directory is on PATH. If execution fails, check the platform and release requirements.

## Next steps

Read the [quick start](/docs/quick-start/) to explore scalar values, functions, and stdin execution.
