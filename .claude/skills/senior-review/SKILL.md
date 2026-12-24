---
name: senior-review
description: Review my branch like a senior engineer, then ask explain-back questions
disable-model-invocation: true
allowed-tools: Bash(git diff *)
context: fork
background: false
---

## Committed changes on this branch

!`git diff origin/main...HEAD`

## Uncommitted changes

!`git diff HEAD`

## Your task

Review these changes like a senior frontend engineer. Do not edit any files.
Skip type and lint errors, because hooks already check those.

Look for:
1. Logic that is wrong or misses a case
2. Names or structure that are hard to follow
3. Accessibility problems
4. Changes that don't belong in this branch

For each finding give the file and line, why it matters, and a hint for the
fix. Sort by importance. If there are no real problems, say so.

End with 2 questions an interviewer could ask me about these changes.
Do not answer them.
