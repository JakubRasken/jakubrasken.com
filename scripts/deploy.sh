#!/usr/bin/env bash
set -euo pipefail

# Deploy the built static Astro site (dist/) to the gh-pages branch.
if [ ! -d "dist" ]; then
  echo "Error: dist/ does not exist. Run 'npm run build' first." >&2
  exit 1
fi

REMOTE_URL=$(git remote get-url origin)
TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT

cp -R dist/. "$TMP_DIR"/
touch "$TMP_DIR/.nojekyll"

cd "$TMP_DIR"
git init -b gh-pages
git config user.name "$(git -C "$OLDPWD" config user.name)"
git config user.email "$(git -C "$OLDPWD" config user.email)"
git add -A
git commit -m "Deploy site to GitHub Pages"
git push --force "$REMOTE_URL" gh-pages
