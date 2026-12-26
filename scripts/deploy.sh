#!/usr/bin/env bash
set -euo pipefail

# Deploy the built static Astro site (dist/) to the gh-pages branch.
if [ ! -d "dist" ]; then
  echo "Error: dist/ does not exist. Run 'npm run build' first." >&2
  exit 1
fi

REMOTE_URL=$(git remote get-url origin)
USER_NAME=$(git config user.name)
USER_EMAIL=$(git config user.email)
TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT

if git clone --depth 1 --branch gh-pages --single-branch "$REMOTE_URL" "$TMP_DIR" 2>/dev/null; then
  find "$TMP_DIR" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
else
  git init -b gh-pages "$TMP_DIR"
fi

cp -R dist/. "$TMP_DIR"/
touch "$TMP_DIR/.nojekyll"

cd "$TMP_DIR"
git config user.name "$USER_NAME"
git config user.email "$USER_EMAIL"
git add -A
if git diff --cached --quiet; then
  echo "No changes to deploy."
  exit 0
fi
git commit -m "Deploy site to GitHub Pages"
git push "$REMOTE_URL" gh-pages
