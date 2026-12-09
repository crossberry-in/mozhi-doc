---
title: Installation
description: Choose the right toolchain for your next idea.
section: Getting started
icon: download
order: 2
---
Mozhi is distributed through the official repository's releases. Choose a release and platform deliberately: the legacy interpreter and experimental native toolchain do not have identical capabilities.

## One-line install (auto-detect)

The official installer detects your operating system, libc (glibc or musl) and CPU architecture, resolves the latest release, verifies downloads against the release's SHA-256 checksums, installs the binaries into `~/.local/bin` by default, and runs a smoke test.

**Custom documentation domain:**

```bash
curl -fsSL https://mozhi-doc.enzonic.dev/install.sh | sh
```

**GitHub repository:**

```bash
curl -fsSL https://github.com/crossberry-in/mozhi-doc/raw/main/install.sh | sh
```

Both commands are intended to retrieve the canonical root `install.sh`. The custom-domain URL works when `mozhi-doc.enzonic.dev` is configured as a domain/alias for the deployed documentation site and its `/install.sh` path serves the static copy from `public/install.sh`. The GitHub URL retrieves the same canonical installer directly from the repository.

The repository's `npm run sync` script copies the root installer to `public/install.sh`; `npm run prebuild` runs this synchronization before a production build. Do not edit the public copy independently.

## Installer options

Pass options after `sh -s --`:

| Flag | Effect |
| --- | --- |
| `--version vX.Y.Z` | Pin a specific release instead of the latest |
| `--system` | Install into `/usr/local/bin` (requires write permission) |
| `--prefix DIR` | Install into `DIR/bin` |
| `--with-tui` | Also install the `mozhi-tui` companion binary |
| `--add-path` | Append the install directory to supported shell profile files |
| `--no-mz` | Skip the `mz` shortcut, if supported by the selected installer |
| `--uninstall` | Remove installed Mozhi binaries |

For example:

```bash
curl -fsSL https://github.com/crossberry-in/mozhi-doc/raw/main/install.sh | sh -s -- --with-tui
```

The installer also honors documented environment overrides such as `MOZHI_VERSION`, `MOZHI_INSTALL_DIR`, and `NO_COLOR`. Consult `sh -s -- --help` for the exact options in the installer revision you are using.

## Choose a release

Visit [official GitHub releases](https://github.com/crossberry-in/mozhi-doc/releases) and read the release notes before downloading a binary. Check the supported operating system, CPU architecture, and included execution engine.

The latest documented Mozhi release is **3.13.2**. The native **3.11.0** roadmap below is a recorded experimental baseline, not a feature list for 3.13.2. The historical npm package is **3.1.1**, not the native 3.11.0 compiler. Use the release notes and the selected distribution's CLI help to confirm what is included.

## Install the legacy interpreter

For Linux x86_64 and ARM64, the historical npm distribution bundles the legacy interpreter:

```bash
npm install -g @crossberryweb/mozhi@3.1.1
mozhi --version
```

This package installs `mozhi`. Do not assume an `mz` alias is installed by npm. Use `mozhi` in place of `mz` in examples when that is the command available on your machine.

## Install a release binary manually

Download the asset appropriate to your platform from the releases page. On Unix-like systems, make the downloaded file executable and place it in a directory on your PATH:

```bash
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

## Troubleshooting the custom domain

If the custom-domain command returns 404, confirm that the domain is attached to the same Netlify site as the documentation deployment and that `public/install.sh` is included in the published output. If the content is stale, run `npm run sync` and redeploy.

You can inspect the response headers with:

```bash
curl -fI https://mozhi-doc.enzonic.dev/install.sh
curl -fI https://github.com/crossberry-in/mozhi-doc/raw/main/install.sh
```

## Next steps

Read the [quick start](/docs/quick-start/), [imports and modules](/docs/imports/), and [package manager](/docs/package-manager/) guides.
