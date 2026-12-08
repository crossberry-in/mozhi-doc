#!/bin/sh
# =============================================================================
# Mozhi installer — the official installer of the public mozhi-doc repository.
#
#   curl -fsSL https://github.com/crossberry-in/mozhi-doc/raw/main/install.sh | sh
#
# What it does:
#   1. Auto-detects operating system, libc (glibc/musl) and CPU architecture.
#   2. Resolves the latest release tag through GitHub's HTTP redirect (no API
#      calls, no rate limits) — or uses --version / MOZHI_VERSION if pinned.
#   3. Downloads the matching mozhi interpreter binary and the release's
#      checksums-sha256.txt, and FAILS CLOSED on any checksum mismatch.
#   4. Installs `mozhi` (and optionally `mozhi-tui` with --with-tui) into
#      ~/.local/bin by default, then runs a --version smoke test.
#
# The installer downloads data and a checksum-verified executable. It never
# executes another script. Flags (use: curl ... | sh -s -- --system):
#   --version vX.Y.Z   pin a release (default: latest)
#   --system           install into /usr/local/bin instead of ~/.local/bin
#   --prefix DIR       install into DIR/bin (overrides --system)
#   --with-tui         also install the mozhi-tui companion binary
#   --add-path         append the install dir to shell profile files (opt-in)
#   --uninstall        remove installed mozhi binaries
# Environment overrides:
#   MOZHI_VERSION          same as --version
#   MOZHI_INSTALL_DIR      same as --prefix DIR/bin
#   MOZHI_RELEASE_BASE     serve assets from a custom base URL (mirrors/tests)
#   NO_COLOR               disable colored output
# =============================================================================
set -eu
umask 022
LC_ALL=C
export LC_ALL

REPO=crossberry-in/mozhi-doc
RAW_URL="https://github.com/${REPO}/raw/main/install.sh"

# ---- output helpers (stderr only, so piping stays clean) --------------------
if [ -t 2 ] && [ -z "${NO_COLOR:-}" ]; then
  ESC=$(printf '\033')
  C_RESET="${ESC}[0m" C_BOLD="${ESC}[1m" C_GREEN="${ESC}[32m"
  C_RED="${ESC}[31m" C_YELLOW="${ESC}[33m" C_CYAN="${ESC}[36m" C_DIM="${ESC}[2m"
else
  C_RESET='' C_BOLD='' C_GREEN='' C_RED='' C_YELLOW='' C_CYAN='' C_DIM=''
fi
step() { printf '%s\n' "${C_BOLD}${C_CYAN}  > ${C_RESET}$*" >&2; }
ok()   { printf '%s\n' "${C_GREEN}  + ${C_RESET}$*" >&2; }
warn() { printf '%s\n' "${C_YELLOW}  ! ${C_RESET}$*" >&2; }
die()  { printf '%s\n' "${C_RED}  x Mozhi: $*${C_RESET}" >&2; exit 1; }

# ---- flags ------------------------------------------------------------------
DO_TUI=0 DO_SYSTEM=0 DO_ADDPATH=0 DO_UNINSTALL=0 PREFIX='' WANT_VERSION=''
while [ $# -gt 0 ]; do
  case "$1" in
    --version)   [ $# -ge 2 ] || die "--version needs a value"; WANT_VERSION="$2"; shift 2 ;;
    --version=*) WANT_VERSION="${1#--version=}"; shift ;;
    --system)    DO_SYSTEM=1; shift ;;
    --prefix)    [ $# -ge 2 ] || die "--prefix needs a value"; PREFIX="$2"; shift 2 ;;
    --prefix=*)  PREFIX="${1#--prefix=}"; shift ;;
    --with-tui)  DO_TUI=1; shift ;;
    --add-path)  DO_ADDPATH=1; shift ;;
    --uninstall) DO_UNINSTALL=1; shift ;;
    --help|-h)
      sed -n '3,40p' "$0" 2>/dev/null || sed -n '3,40p' "$RAW_URL" 2>/dev/null || true
      exit 0 ;;
    *) die "unknown option '$1' (try --help)" ;;
  esac
done
VERSION="${WANT_VERSION:-${MOZHI_VERSION:-}}"

# ---- download tool ----------------------------------------------------------
fetch() { # fetch <url> <outfile|-> : retries, fails non-zero on HTTP error
  _url="$1" _out="$2" _i=0
  while [ "$_i" -lt 3 ]; do
    if command -v curl >/dev/null 2>&1; then
      if [ "$_out" = '-' ]; then curl -fsSL --retry 2 "$_url" && return 0
      else curl -fsSL --retry 2 -o "$_out" "$_url" && return 0; fi
    elif command -v wget >/dev/null 2>&1; then
      if [ "$_out" = '-' ]; then wget -qO- "$_url" && return 0
      else wget -qO "$_out" "$_url" && return 0; fi
    else
      die "need 'curl' or 'wget' to download Mozhi"
    fi
    _i=$((_i + 1))
    [ "$_i" -lt 3 ] && sleep 1
  done
  return 1
}

resolve_latest_tag() { # echoes e.g. v3.13.0 by following GitHub's redirect
  command -v curl >/dev/null 2>&1 || return 1
  _tag=$(curl -fsSI -o /dev/null -w '%{url_effective}' \
    "https://github.com/${REPO}/releases/latest" 2>/dev/null \
    | sed -n 's#.*/tag/\([^/?#]*\).*#\1#p')
  if [ -z "${_tag:-}" ]; then
    # Some environments (proxies, hardened curl builds) do not follow the
    # redirect on HEAD requests; retry once with a full GET.
    _tag=$(curl -fsSL -o /dev/null -w '%{url_effective}' \
      "https://github.com/${REPO}/releases/latest" 2>/dev/null \
      | sed -n 's#.*/tag/\([^/?#]*\).*#\1#p')
  fi
  [ -n "${_tag:-}" ] && printf '%s\n' "$_tag"
}

# ---- platform auto-detection -------------------------------------------------
OS_NAME=$(uname -s)
ARCH=$(uname -m)
case "$ARCH" in
  x86_64|amd64|AMD64) ARCH_TAG=x86_64 ;;
  aarch64|arm64|ARM64) ARCH_TAG=arm64 ;;
  *) die "unsupported CPU architecture: $ARCH (supported: x86_64, arm64)" ;;
esac

LIBC_TAG=''
case "$OS_NAME" in
  Linux)
    if [ -r /etc/os-release ] && grep -qi '^ID=alpine' /etc/os-release 2>/dev/null; then
      LIBC_TAG=musl
    elif ldd --version 2>/dev/null | head -n 1 | grep -qi musl; then
      LIBC_TAG=musl
    else
      LIBC_TAG=glibc
    fi ;;
  Darwin) ;;
  MINGW*|MSYS*|CYGWIN*|Windows*) LIBC_TAG=windows ;;
  *) die "unsupported operating system: $OS_NAME (supported: Linux, macOS, Windows/MSYS)" ;;
esac

# asset name per platform, with a Linux fallback ladder:
#   glibc build -> musl static build (runs on any Linux, including glibc hosts)
PRIMARY_ASSET=''
FALLBACK_ASSET=''
TUI_ASSET=''
case "${LIBC_TAG}-${ARCH_TAG}" in
  windows-x86_64)
    PRIMARY_ASSET='mozhi-interpreter-windows-x86_64.exe'
    TUI_ASSET='mozhi-tui-windows-amd64.exe' ;;
  glibc-x86_64)
    PRIMARY_ASSET='mozhi-interpreter-linux-x86_64'
    FALLBACK_ASSET='mozhi-interpreter-alpine-x86_64'
    TUI_ASSET='mozhi-tui-linux-amd64' ;;
  glibc-arm64)
    PRIMARY_ASSET='mozhi-interpreter-linux-arm64'
    FALLBACK_ASSET='mozhi-interpreter-alpine-arm64'
    TUI_ASSET='mozhi-tui-linux-arm64' ;;
  musl-x86_64)
    PRIMARY_ASSET='mozhi-interpreter-alpine-x86_64'
    TUI_ASSET='mozhi-tui-linux-amd64' ;;
  musl-arm64)
    PRIMARY_ASSET='mozhi-interpreter-alpine-arm64'
    TUI_ASSET='mozhi-tui-linux-arm64' ;;
  *)
    # macOS: no libc tag
    case "$ARCH_TAG" in
      x86_64) PRIMARY_ASSET='mozhi-interpreter-macos-x86_64'; TUI_ASSET='mozhi-tui-darwin-amd64' ;;
      arm64)  PRIMARY_ASSET='mozhi-interpreter-macos-arm64';  TUI_ASSET='mozhi-tui-darwin-arm64' ;;
    esac ;;
esac
[ -n "$PRIMARY_ASSET" ] || die "no Mozhi release asset for $OS_NAME/$ARCH_TAG"

# ---- install location ---------------------------------------------------------
if [ "$DO_UNINSTALL" = 1 ]; then
  for d in "${MOZHI_INSTALL_DIR:-}" "$HOME/.local/bin" /usr/local/bin; do
    [ -n "$d" ] || continue
    for f in "$d/mozhi" "$d/mozhi-tui"; do
      if [ -f "$f" ]; then rm -f "$f" && ok "removed $f"; fi
    done
  done
  ok "Mozhi uninstalled. Shell PATH entries were left untouched."
  exit 0
fi

if [ -n "$PREFIX" ]; then
  INSTALL_DIR="$PREFIX/bin"
elif [ -n "${MOZHI_INSTALL_DIR:-}" ]; then
  INSTALL_DIR="$MOZHI_INSTALL_DIR"
elif [ "$DO_SYSTEM" = 1 ]; then
  INSTALL_DIR=/usr/local/bin
else
  INSTALL_DIR="$HOME/.local/bin"
fi

# ---- release base URL -----------------------------------------------------------
if [ -n "${MOZHI_RELEASE_BASE:-}" ]; then
  BASE="${MOZHI_RELEASE_BASE%/}"
  step "Using release base override: $BASE"
  TAG=""
elif [ -n "$VERSION" ]; then
  case "$VERSION" in v*) TAG="$VERSION" ;; *) TAG="v$VERSION" ;; esac
  BASE="https://github.com/${REPO}/releases/download/${TAG}"
else
  step "Resolving latest release…"
  TAG=$(resolve_latest_tag || true)
  if [ -n "${TAG:-}" ]; then
    BASE="https://github.com/${REPO}/releases/download/${TAG}"
    ok "Latest release: ${TAG}"
  else
    # curl missing or redirect parse failed: use per-asset redirect endpoints.
    TAG=''
    BASE="https://github.com/${REPO}/releases/latest/download"
    warn "Could not resolve the release tag; using the latest/ endpoint."
  fi
fi

# ---- temporary workspace ----------------------------------------------------------
TMPDIR_MZ=$(mktemp -d 2>/dev/null || mktemp -d -t mozhi)
trap 'rm -rf "$TMPDIR_MZ"' EXIT INT TERM

download_asset() { # download_asset <asset> <dest>
  _asset="$1" _dest="$2"
  fetch "${BASE}/${_asset}" "$_dest" || return 1
}

# ---- checksum verification (fail closed) -------------------------------------------
sha_of() { # sha_of <file> -> hex digest
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1
  elif command -v shasum >/dev/null 2>&1; then shasum -a 256 "$1" | cut -d' ' -f1
  else die "need 'sha256sum' or 'shasum' to verify the download"; fi
}

verify_checksum() { # verify_checksum <file> <asset-name>
  _f="$1" _name="$2"
  step "Verifying SHA-256 of ${_name}…"
  fetch "${BASE}/checksums-sha256.txt" "$TMPDIR_MZ/checksums-sha256.txt" \
    || die "could not download checksums-sha256.txt for this release"
  _want=$(grep "  ${_name}\$" "$TMPDIR_MZ/checksums-sha256.txt" | head -n 1 | cut -d' ' -f1)
  [ -n "$_want" ] || die "asset ${_name} is not listed in checksums-sha256.txt (refusing to install an unlisted file)"
  _got=$(sha_of "$_f")
  if [ "$_got" != "$_want" ]; then
    printf '%s\n' "  expected: $_want" >&2
    printf '%s\n' "  actual:   $_got" >&2
    die "SHA-256 mismatch for ${_name} — refusing to install"
  fi
  ok "Checksum verified"
}

# ---- download the interpreter -----------------------------------------------------
step "Downloading ${PRIMARY_ASSET}…"
BIN_PATH="$TMPDIR_MZ/mozhi"
if ! download_asset "$PRIMARY_ASSET" "$BIN_PATH"; then
  if [ -n "$FALLBACK_ASSET" ]; then
    warn "${PRIMARY_ASSET} not available; trying the static fallback ${FALLBACK_ASSET}…"
    PRIMARY_ASSET="$FALLBACK_ASSET"
    download_asset "$PRIMARY_ASSET" "$BIN_PATH" \
      || die "download failed: ${PRIMARY_ASSET} is missing from ${TAG:-latest}"
  else
    die "download failed: ${PRIMARY_ASSET} is missing from ${TAG:-latest}"
  fi
fi
verify_checksum "$BIN_PATH" "$PRIMARY_ASSET"

# ---- optional TUI -----------------------------------------------------------------
if [ "$DO_TUI" = 1 ]; then
  step "Downloading ${TUI_ASSET}…"
  TUI_PATH="$TMPDIR_MZ/mozhi-tui"
  if download_asset "$TUI_ASSET" "$TUI_PATH"; then
    verify_checksum "$TUI_PATH" "$TUI_ASSET"
  else
    warn "${TUI_ASSET} missing in this release; skipping the TUI."
    TUI_PATH=''
  fi
else
  TUI_PATH=''
fi

# ---- install ------------------------------------------------------------------------
if [ ! -d "$INSTALL_DIR" ]; then
  mkdir -p "$INSTALL_DIR" 2>/dev/null || die "cannot create $INSTALL_DIR (choose another location with --prefix)"
fi
if [ ! -w "$INSTALL_DIR" ]; then
  die "$INSTALL_DIR is not writable. Re-run with --prefix \"\$HOME/.local/bin\" or use sudo for --system."
fi
chmod 755 "$BIN_PATH"
if [ -f "$INSTALL_DIR/mozhi" ] || [ -L "$INSTALL_DIR/mozhi" ]; then
  step "Replacing existing mozhi in $INSTALL_DIR…"
fi
mv -f "$BIN_PATH" "$INSTALL_DIR/mozhi" || cp "$BIN_PATH" "$INSTALL_DIR/mozhi"
ok "Installed $INSTALL_DIR/mozhi"
if [ -n "${TUI_PATH:-}" ]; then
  chmod 755 "$TUI_PATH"
  mv -f "$TUI_PATH" "$INSTALL_DIR/mozhi-tui" || cp "$TUI_PATH" "$INSTALL_DIR/mozhi-tui"
  ok "Installed $INSTALL_DIR/mozhi-tui"
fi

# ---- PATH guidance -------------------------------------------------------------------
case ":$PATH:" in
  *":$INSTALL_DIR:"*) ;;
  *)
    warn "$INSTALL_DIR is not on your PATH."
    printf '%s\n' "    Add it:  export PATH=\"$INSTALL_DIR:\$PATH\"" >&2
    if [ "$DO_ADDPATH" = 1 ]; then
      for rc in "$HOME/.profile" "$HOME/.bashrc" "$HOME/.zshrc"; do
        if [ -f "$rc" ] && ! grep -qF "$INSTALL_DIR" "$rc" 2>/dev/null; then
          printf '\nexport PATH="%s:$PATH"\n' "$INSTALL_DIR" >> "$rc"
          ok "Added PATH entry to $rc"
        fi
      done
    fi ;;
esac

# ---- smoke test ------------------------------------------------------------------------
step "Smoke test: mozhi --version"
if "$INSTALL_DIR/mozhi" --version >&2 2>&2; then
  ok "Mozhi is ready: $INSTALL_DIR/mozhi"
else
  if [ "$OS_NAME" = "Darwin" ]; then
    warn "The binary did not run (macOS Gatekeeper may block unsigned downloads)."
    printf '%s\n' "    Allow it:  xattr -d com.apple.quarantine $INSTALL_DIR/mozhi" >&2
  else
    die "the installed binary failed to run — please report the issue at https://github.com/${REPO}/issues"
  fi
fi

printf '%s\n' "${C_BOLD}  Done. Try:  mozhi --version${C_RESET}" >&2
