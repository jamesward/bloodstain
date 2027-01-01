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

The root is a workspace of the library (`.`) and `demo/`, bloodstain as `demo.wasm` for the demo page. `./site.sh` puts the page, `site/` and `demo.wasm`, in `work/site`: serve that with `python3 -m http.server -d work/site`. Building `demo.wasm` needs wasm-ld 23 (`BLOOD_WASM_LD` names it). CI publishes the page to GitHub Pages from `main`, at https://jamesward.github.io/bloodstain/.

## Maintenance routine

`.factory/MAINTENANCE.md`, run by a scheduled routine.

## Rules

- `syntax`, which comes with Blood, reads the code: what it gets wrong is mended there, not here.
- HTML is written with `whatwg` templates only, so that code can't become markup.
- `tokens` put together are the code, byte for byte, whatever it is.
- No capabilities: `caps: []` for both dependencies.
- The README's examples have their test in `bloodstain_tests.blood`.

## Exceptions

- All of `bloodstain` stays (checked against Blood 0.0.30's `std.sig` and `pkg.sig`): `syntax` gives only `Tone` spans, and neither `html` nor `md` (whose code blocks come out uncoloured) colours code, so nothing in Blood turns `syntax` spans into HTML or CSS classes.
- The tests read the HTML back with `whatwg.parse`, not 0.0.30's `html.parse`: `html.parse` is a tolerant parser, not HTML's tree construction, and the test that code stays text needs what a browser would build.
- `site/app.mjs` is JavaScript: the glue between `demo.wasm` and the DOM (the textarea, the selects, `innerHTML`), which Blood has no binding for.
- The library's `package.blood` has `unloaded: ["site", "work"]`, so that the page's examples in `site/examples/` (and their copies in `work/`) aren't part of it.
- `bloodstain.CSS` stays a `str`, not an `html.Css`: `html.Css` only wraps stylesheet text, and a `str` also goes into a CSS file; a page that writes it with `html.Buffer.style` wraps it with `html.Css.raw_trusted`.

## Hostile input

The `code` given to `tokens`, `code` and `html` is untrusted. Keep:

- HTML only through `whatwg` templates (the first rules above). A `Token.kind` is one of the fixed names in `class_of`, never text from the code.
- Time and memory linear in the length of the code: no rescanning of what's already read.
- There's no size cap here. The HTML can be about 33 times the size of the code, so a server that colours what strangers send caps its size first.

Last review (2026-12): a fuzz run for traps and `tokens` byte for byte, timing of repeated openers and nesting up to 640 kB, and markup in the code. Nothing to fix.
