#!/bin/sh
set -eu

URL="https://github.com/crossberry-in/mozhi-doc/releases/download/untagged-039ac167b56101425ef2/mz.zip"
TMP="$(mktemp -d)"

cleanup() {
rm -rf "$TMP"
}
trap cleanup EXIT INT TERM

echo "Downloading Mozhi..."

if command -v curl >/dev/null 2>&1; then
curl -fL "$URL" -o "$TMP/mz.zip"
elif command -v wget >/dev/null 2>&1; then
wget -O "$TMP/mz.zip" "$URL"
else
echo "Error: curl or wget is required."
exit 1
fi

echo "Extracting mz.zip..."
unzip -q "$TMP/mz.zip" -d "$TMP/extracted"

echo "Installing mz binary..."

BINARY="$(find "$TMP/extracted" -type f -name mz | head -n 1)"

if [ -z "$BINARY" ]; then
echo "Error: mz binary not found in ZIP."
exit 1
fi

chmod +x "$BINARY"

DEST="/usr/local/bin"

if [ ! -w "$DEST" ]; then
echo "Permission required to install into $DEST"
exit 1
fi

install -m 755 "$BINARY" "$DEST/mz"

echo "Installation complete!"
mz --version
