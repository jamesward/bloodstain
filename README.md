# bloodstain

Blood source as HTML with its words in colour. A stain is what makes cells visible under a microscope.

[Blood](https://github.com/anomalyco/blood)'s own `syntax` package reads the code, and
[blood-html](https://github.com/jamesward/blood-html) writes the HTML, so whatever the code holds arrives in the page as
text. There's no JavaScript, no I/O and no capability to grant.

Try it on the [demo page](https://jamesward.github.io/bloodstain/), where it runs as a WebAssembly module that imports
nothing.

## Install

In `package.blood`:

```blood
deps: [
    Dep { name: "bloodstain", source: .Git { url: "https://github.com/jamesward/bloodstain", branch: "main" }, caps: [] }
    // For templates and `html.Html`.
    Dep { name: "whatwg", source: .Git { url: "https://github.com/jamesward/blood-html", branch: "main" }, caps: [] }
]
```

Then `blood pkg lock`.

## Use

```blood
let html = bloodstain.html("let hook = 22.0").into_str()
// <code><span class="keyword">let </span><span class="variable">hook </span>…</code>
```

Put the `<code>` in a `<pre>`. In a template it's a field:

```blood
@derive(whatwg.Template)
@whatwg.Template(src: "<figure><figcaption>{{name}}</figcaption><pre>{{code}}</pre></figure>")
struct Listing { name: str, code: bloodstain.Code }

let page = whatwg.render(Listing { name: "hook.blood", code: bloodstain.code("let hook = 22.0") })
```

`bloodstain.tokens(code)` gives the pieces themselves, for something other than HTML. Put together they are the code
again, byte for byte.

## Colours

`bloodstain.CSS` has some for light and dark pages, or write your own for the classes: `keyword`, `string`, `comment`,
`number`, `type`, `function`, `property`, `parameter`, `variable`, `constant`, `operator` and `punctuation`. In a diff
there are `addition`, `deletion` and `info`.

## Other languages

All three functions take a second argument, a name that `syntax` knows: `blood` when it's left out, or `rust`, `swift`,
`kotlin`, `typescript`, `python`, `shell`, `json`, `c`, `sql`, `yaml`, `toml` or `diff`. With another name the code comes
without colours.

## Limits

It reads words, not meaning: a name counts as a type when it looks like one. What stands in a string's `${…}` has the
string's colour.

Apache 2.0, see [LICENSE](LICENSE).
