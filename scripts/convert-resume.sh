#!/usr/bin/env bash
set -euo pipefail

# Converts the latest resume .docx to PDF and places it in public/resume/.
# Requires LibreOffice (brew install --cask libreoffice).

SOURCE="${1:-/Users/PERLA/Desktop/WILBER PERLA RESUME 2026.docx}"
DEST_DIR="public/resume"
DEST_FILE="$DEST_DIR/WilberPerla_Resume_2026.pdf"

if [[ ! -f "$SOURCE" ]]; then
  echo "Resume not found at: $SOURCE" >&2
  exit 1
fi

mkdir -p "$DEST_DIR"

SOFFICE_BIN=""
if command -v soffice >/dev/null 2>&1; then
  SOFFICE_BIN="soffice"
elif [[ -x "/Applications/LibreOffice.app/Contents/MacOS/soffice" ]]; then
  SOFFICE_BIN="/Applications/LibreOffice.app/Contents/MacOS/soffice"
else
  echo "LibreOffice (soffice) not found. Install with: brew install --cask libreoffice" >&2
  exit 1
fi

TMPDIR="$(mktemp -d)"
"$SOFFICE_BIN" --headless --convert-to pdf --outdir "$TMPDIR" "$SOURCE" >/dev/null
GENERATED="$(find "$TMPDIR" -maxdepth 1 -name '*.pdf' -print -quit)"

if [[ -z "$GENERATED" ]]; then
  echo "Conversion failed (no PDF produced)" >&2
  exit 1
fi

mv "$GENERATED" "$DEST_FILE"
rm -rf "$TMPDIR"
echo "Wrote $DEST_FILE"
