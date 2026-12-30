#!/bin/sh
# Run from any directory with sh source/build.sh. Uses the Pandoc included in Quarto.
set -eu
cd "$(dirname "$0")/.."
for input in source/*.qmd; do
  output=$(basename "$input" .qmd).html
  quarto pandoc --from markdown --to html5 --standalone --template=source/layout.html \
    --wrap=none "$input" --output "$output"
done
