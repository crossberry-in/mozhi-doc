---
title: Installation
description: Install Mozhi on supported Linux and Android environments.
section: Getting started
icon: download
order: 2
---
Use the installer to install the current Mozhi ARM64 release on Linux or Termux.

## Install Mozhi

Run the following command:

```bash
curl -fsSL https://cbjs.vercel.app/mz/install.sh | sh
```

The installer downloads the ARM64 archive, extracts the `mz` executable, and installs it to `/usr/local/bin/mz` on Linux or `$PREFIX/bin/mz` on Termux.

Verify the installation:

```bash
hash -r
mz --version
```

The current installer reports **Mozhi 3.12.0 (experimental native)**.

## Manual download

The ARM64 archive is also available at:

[Download mz-arm64.zip](https://cbjs.vercel.app/mz-arm64.zip)

After extracting the archive, make the `mz` binary executable and place it in a directory on your PATH.

## Troubleshooting

- If the shell cannot find `mz`, refresh its command cache with `hash -r` and check that the installation directory is on PATH.
- The installer currently targets ARM64. Do not use this archive on x86_64 or another CPU architecture.
- If installation fails during download, check that the installer and archive URLs are reachable.

## Next steps

Read the [quick start](/docs/quick-start/) to explore Mozhi programs, functions, and stdin execution.
