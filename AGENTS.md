This is a Blood package, `bloodstain`: source code as HTML with its words in colour.
Run `blood guide` for syntax/laws, `blood guide std` for typed stdlib signatures, and `blood guide list` for all topics.

## Skills

Follow the `zen-of-projects` Skill (its "Blood Projects" section); this file records only project facts and exceptions. For the Blood language, follow the `blood` Skill; for design, domain modeling, effects and testing strategy, follow `zen-of-james`. They come from the MCP servers in `.mcp.json`. Read the relevant ones before working.

## MCP

`skills` and `blood-skill`, in `.mcp.json` (enabled in `.claude/settings.json`) and `.kiro/settings/mcp.json`. In Claude Code their tools may be deferred: load them with ToolSearch.

## Build and test

```bash
blood pkg fetch && blood check && blood lint && blood test
```

## Maintenance routine

`.factory/MAINTENANCE.md`, run by a scheduled routine.

## Rules

- `syntax`, which comes with Blood, reads the code: what it gets wrong is mended there, not here.
- HTML is written with `whatwg` templates only, so that code can't become markup.
- `tokens` put together are the code, byte for byte, whatever it is.
- No capabilities: `caps: []` for both dependencies.
- The README's examples have their test in `bloodstain_tests.blood`.
