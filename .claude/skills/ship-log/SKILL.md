---
name: ship-log
description: Draft my five-line weekly ship log from this week's commits
disable-model-invocation: true
allowed-tools: Bash(git log *)
---

## My commits from the last 7 days

!`git log --since="7 days ago" --no-merges --date=short --format="%ad %s"`

## Task

1. Ask me what I did in other repos, what was hard, and why I got stuck.
2. Then draft the ship log and show it to me.
3. When I approve it, save it as docs/ship-log/YYYY-MM-DD.md.

## Format

Exactly five lines, one sentence each:
1. Shipped
2. Number
3. Hard
4. Root cause
5. Decision

## Rules

- Use only the commits and my answers. Never invent a number or a problem.
- Write in plain English, in the first person.
