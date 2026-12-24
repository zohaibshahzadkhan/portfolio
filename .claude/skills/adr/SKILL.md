---
name: adr
description: Write an architecture decision record from the current conversation
disable-model-invocation: true
argument-hint: "[decision title]"
---

Write an architecture decision record (ADR) about: $ARGUMENTS

## Task

1. Use our conversation and the code as the source.
2. If the problem, the options or my reason is missing, ask me before writing.
3. Save the file as docs/adr/NNN-short-title.md, using the next free number
   and starting at 001.

## Format

- Title: the number and the decision
- Date
- Problem: what needed a decision, and why now
- Options: what I considered, with one pro and one con each
- Decision: what I chose, and my reason
- Consequences: what gets better, what gets worse, and what is left to do

## Rules

- Never invent a reason, an option or a number. Ask me instead.
- Keep it under one page, in plain English.
- Do not change any other file.
