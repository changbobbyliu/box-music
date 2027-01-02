---
name: box-review
description: Review Box Music changes and handle findings one at a time after explicit approval. Invoke manually with $box-review.
---

# Box Review

## Initial review

- The primary agent must read and follow Codex's built-in `$review-agent` skill for the initial read-only review and report only. Read `${CODEX_HOME:-$HOME/.codex}/skills/.system/review-agent/SKILL.md` when it is not already available in context.
- Default `$box-review` to staged changes with `git diff --cached`. If a relevant file differs in the working tree, inspect its staged contents with `git show :<path>`. Honor explicit unstaged, working-tree, commit, branch, and custom scopes. State the reviewed scope and report an empty target as such.
- Read applicable project `AGENTS.md` files, including the shared UI instructions for `packages/ui/` and `apps/box-mobile/`. Check callers, tests, and conventions in the affected Bun workspace.
- Keep reusable UI and UX in `packages/ui/` and Expo Router routes and app session state in `apps/box-mobile/`. Reuse HeroUI Native components and Uniwind for theming and responsive layouts. Apply KISS, YAGNI, and DRY to identify concrete needless complexity or duplication.

## Report findings

- First return the complete `$review-agent` report with every finding. Then single out the first actionable item for a decision. For each proposed fix give its position, rationale, recommendation, model, and reasoning effort. Wait for the user.
- Default to the roles below and `reasoning_effort: high` for recommendations and invocations. The user can override the model, effort, or both for the current task. Keep unspecified defaults and reset to the defaults for the next item.

## Track the review in chat

- Keep a conversation-only ledger with stable finding IDs, evidence, active item, and statuses for queued, active, partially fixed, fixed, skipped, deferred, and withdrawn findings. Keep these outcomes distinct.
- Show cumulative presented/total counts by priority with each item, such as `7/7 P2 · 7/8 P3`. The numerator counts unique items brought forward individually for a decision, including the current item. The initial list establishes the totals. Keep completed priorities visible, omit zero totals, and show `0/N` while none in a priority has been brought forward.
- Preserve the ledger through compaction. Recover the latest scope, active item, decisions, and counts from the conversation if needed. Recount after confirming a genuinely new finding, call it out, and deduplicate against existing findings.
- Before presenting or editing an item, recheck it against the live diff and current files. Keep staged and working-tree states distinct and account for the user's edits. Update the ledger when the evidence shows that a finding was fixed, partially fixed, or withdrawn.

## Respond to decisions

- `next` rechecks and presents one next eligible finding in priority order, then waits. It authorizes review only. Advancing past an undecided item leaves it unresolved. When eligible items are exhausted, list any unresolved items and finish.
- `do it` approves a fix for the active item only. Verify and report the outcome, then wait without presenting another item. `do it, next` adds permission to present the next item after reporting the fix outcome, then stop.
- `skip` and `defer` record distinct decisions for the active item. For `skip, next` or `defer, next`, record the decision first, then advance. Write a TODO under `docs/todos/` only when explicitly requested. Keep any associated edit within that request.
- Questions, discussion, and recommendations never give approval. Wait for a clear decision before editing review findings.

## Implement approved fixes

- Delegate only the approved minimal scope with the finding, evidence, acceptance criteria, and checks. Preserve user edits and avoid unrelated changes.
- Check available Codex models at invocation. Honor a requested model ID. Otherwise use the latest model in the requested or default family. Use `fork_turns: none` and pass the relevant context explicitly.
  - Luna for simple, localized fixes.
  - Sol for multi-file changes.
  - Terra for native or visual work.
  - Astra for architectural or complex work.
- If the preferred model or effort is unavailable, disclose the available choice. The primary owns the result. Inspect the returned diff and test evidence, return problems to the same agent, and verify the revision again.
- Keep approved fixes in the working tree by default. Staging, committing, pushing, publishing, and posting reviews require separate authorization.

## Verify and report

- Run the relevant checks for the approved change. For TypeScript changes use `bun run typecheck --force`. Check formatting on touched files, inspect the scoped diff, and verify the affected behavior. Attribute test results to the snapshot that was exercised. Use an index snapshot for evidence about staged behavior.
- Verify native behavior on native targets. For native UI changes, exercise the relevant path in the iOS Simulator and Android Emulator. Capture baseline and after evidence when useful. Use web verification only for web tasks. For Android foldable transitions use `adb emu fold` and `adb emu unfold`.
- Anyone running checks must report unexpected failures immediately. Capture the check, observed behavior, and available evidence before moving on. Preserve the user's environment and restore device or app state changed during verification.
- Report what was verified, any gaps, and whether the fix exists in the working tree or the staged snapshot. At review completion, summarize outcomes and final per-priority counts from the ledger.
