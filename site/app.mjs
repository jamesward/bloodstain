// Glue between the page and demo.wasm, which is bloodstain: it moves text in and HTML out.
const $ = (id) => document.getElementById(id)
const ui = { example: $('example'), language: $('language'), stain: $('stain'), slide: $('slide'), source: $('source'), paint: $('paint'), markup: $('markup'), size: $('size'), status: $('status') }
const encoder = new TextEncoder()

let w = null

// The text of a handle that demo.wasm gave, read a piece at a time.
const take = (handle) => {
  const size = 65536, buf = w.blood_alloc(size, 16) >>> 0, text = new TextDecoder()
  let out = ''
  for (let from = 0, n; (n = w.demo_read(handle, BigInt(from), buf, size)); from += n) out += text.decode(new Uint8Array(w.memory.buffer, buf, n), { stream: true })
  w.demo_drop(handle)
  w.blood_free(buf, size)
  return out + text.decode()
}
const put = (s) => {
  const data = encoder.encode(s), at = w.blood_alloc(data.length || 1, 16) >>> 0
  new Uint8Array(w.memory.buffer, at, data.length).set(data)
  return [at, data.length]
}
// bloodstain.html(code, language). Its HTML comes from whatwg templates, so the code in it is text.
const stained = (code, language) => {
  const [c, cn] = put(code), [l, ln] = put(language)
  const handle = w.demo_html(c, cn, l, ln)
  w.blood_free(c, cn || 1)
  w.blood_free(l, ln || 1)
  return take(handle)
}

const repaint = () => {
  const code = ui.source.value
  if (w) {
    const html = stained(code, ui.language.value)
    ui.paint.innerHTML = html + '\n'
    ui.markup.textContent = html
    ui.size.textContent = `${encoder.encode(html).length} bytes, from ${encoder.encode(code).length} of code`
  } else ui.paint.textContent = code + '\n'
  ui.paint.scrollTop = ui.source.scrollTop
  ui.paint.scrollLeft = ui.source.scrollLeft
}

const choose = async () => {
  const option = ui.example.selectedOptions[0]
  ui.source.value = await fetch(option.value).then((r) => r.text())
  ui.language.value = option.dataset.language
  repaint()
}

ui.example.addEventListener('change', choose)
ui.language.addEventListener('change', repaint)
ui.stain.addEventListener('change', () => { ui.slide.className = `slide ${ui.stain.value}` })
ui.source.addEventListener('input', repaint)
ui.source.addEventListener('scroll', () => { ui.paint.scrollTop = ui.source.scrollTop; ui.paint.scrollLeft = ui.source.scrollLeft })
ui.source.addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); document.execCommand('insertText', false, '    ') }
})

const shown = choose()
WebAssembly.compileStreaming(fetch('demo.wasm')).then(async (module) => {
  $('imports').textContent = WebAssembly.Module.imports(module).length || 'none'
  w = (await WebAssembly.instantiate(module, {})).exports
  $('bloodstain-css').textContent = take(w.demo_css())
  for (const pre of document.querySelectorAll('pre[data-language]')) pre.innerHTML = stained(pre.textContent, pre.dataset.language)
  await shown
  repaint()
  ui.status.textContent = 'Stained by bloodstain as you type.'
}).catch((e) => { ui.status.textContent = `Couldn't load bloodstain: ${e.message}` })
