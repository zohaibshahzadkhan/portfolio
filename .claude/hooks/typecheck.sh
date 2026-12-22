#!/usr/bin/env bash
# Runs after Claude edits a file. Sends type errors back to Claude.

cd "$CLAUDE_PROJECT_DIR" || exit 1

if ! output=$(npx tsc --noEmit 2>&1); then
  echo "Type check failed. Fix these errors:" >&2
  echo "$output" >&2
  exit 2
fi

exit 0
