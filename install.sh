#!/bin/sh
set -eu

VERSION="3.12.0"
URL="https://anondrop.net/63pygqklohipwlapa5ia/mz.zip?download=true&token=a6b08b9b-8085-460e-872f-a6d5c337904a"
TMP="$(mktemp -d)"

cleanup() {
    rm -rf "$TMP"
}
trap cleanup EXIT INT TERM

echo "[info] Installing Mozhi v${VERSION}..."

# Select an installation directory for Linux or Termux.
if [ -n "${PREFIX:-}" ] && [ -d "$PREFIX/bin" ]; then
    DEST="$PREFIX/bin"
else
    DEST="/usr/local/bin"
fi

if ! command -v unzip >/dev/null 2>&1; then
    echo "[error] unzip is required. Install it and retry." >&2
    exit 1
fi

echo "[info] Downloading Mozhi v${VERSION}..."
if command -v curl >/dev/null 2>&1; then
    curl -fL --retry 3 --retry-delay 2 "$URL" -o "$TMP/mz.zip"
elif command -v wget >/dev/null 2>&1; then
    wget -O "$TMP/mz.zip" "$URL"
else
    echo "[error] curl or wget is required." >&2
    exit 1
fi

echo "[info] Extracting archive..."
mkdir -p "$TMP/extracted"
unzip -q "$TMP/mz.zip" -d "$TMP/extracted"

BINARY="$(find "$TMP/extracted" -type f -name mz -print -quit)"
if [ -z "$BINARY" ]; then
    echo "[error] The archive does not contain an 'mz' executable." >&2
    echo "[info] Archive contents:" >&2
    unzip -l "$TMP/mz.zip" >&2
    exit 1
fi

mkdir -p "$DEST"
if [ ! -w "$DEST" ]; then
    echo "[error] Cannot write to $DEST. Re-run with appropriate permissions." >&2
    exit 1
fi

chmod 755 "$BINARY"
install -m 755 "$BINARY" "$DEST/mz"

echo "[success] Mozhi v${VERSION} installed to $DEST/mz"

if command -v mz >/dev/null 2>&1; then
    mz --version
else
    echo "[warning] Installation succeeded, but $DEST is not in PATH."
    echo "[info] Add $DEST to PATH, then run: mz --version"
fi
