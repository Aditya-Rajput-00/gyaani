## Coding Agent Rules (Ponytail + Gyaani Guardrails)
- Default Ponytail intensity: `full` (never use `ultra` on planned roadmap tasks).
- Approved Gyaani requirements, Phase 2 design tokens (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), WCAG 2.1 AA contrast rules, and security/privacy boundaries always override Ponytail "skip it" or native-widget shortcuts.
- Surgical changes only: modify only the files and lines required for the current task. Do not refactor, reformat, or alter unrelated code or approved documentation.
- Never cut input validation, error handling, security, accessibility, or tests for non-trivial logic.
- End each implementation summary with what was skipped/not checked and any remaining risk.
