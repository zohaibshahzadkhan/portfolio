#!/usr/bin/env bash

# Runs after Claude edits a file. Sends lint errors back to Claude.
cd "$CLAUDE_PROJECT_DIR" || exit 1

if ! output=$(npx eslint . --quiet 2>&1); then
  echo "Lint check failed. Fix these errors:" >&2
  echo "$output" >&2
  exit 2
fi

exit 0




