// node --test tests/meta-pixel.test.cjs
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { runInNewContext } = require('node:vm')
const ts = require('typescript')

const source = readFileSync(require.resolve('../components/meta-pixel.ts'), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
})
const entry = 'https://guiasdigitales.mx/?utm_source=facebook&fbclid=test'
const enabled = { NEXT_PUBLIC_GDMX_META_PIXEL: '1', NEXT_PUBLIC_GDMX_META_PIXEL_ID: '1234567890123456' }

// No real DOM, storage, network or credentials.
function fixture(env, href = entry, window = {}) {
  const scripts = []
  const context = {
    exports: {}, process: { env }, URL, location: { href }, window,
    document: { createElement: () => ({}), head: { appendChild: script => scripts.push(script) } },
  }
  runInNewContext(outputText, context)
  return { scripts, window, sync: context.exports.syncMetaPixel }
}

test('requiere activación e identificador válido', () => {
  for (const env of [{}, { ...enabled, NEXT_PUBLIC_GDMX_META_PIXEL: '0' }, { ...enabled, NEXT_PUBLIC_GDMX_META_PIXEL_ID: '' }]) {
    const { sync, scripts } = fixture(env)
    sync('test')
    assert.equal(scripts.length, 0)
  }
})

test('ignora otros dominios, parámetros no admitidos e instalaciones existentes', () => {
  for (const url of [entry + '&email=private', entry + '&fbclid=extra', entry + '#private',
    entry.replace('guiasdigitales.mx', 'localhost'), entry.replace('/?', '/sign-up?')]) {
    const { sync, scripts } = fixture(enabled, url)
    sync('test')
    assert.equal(scripts.length, 0)
  }
  const { sync, scripts } = fixture(enabled, entry, { fbq: () => {} })
  sync('test')
  assert.equal(scripts.length, 0)
})

test('respeta la revocación durante la carga y evita visitas duplicadas', () => {
  const { sync, scripts, window } = fixture(enabled)
  const views = () => window.fbq.queue.filter(cmd => cmd[0] === 'track' && cmd[1] === 'PageView')
  sync('')
  assert.equal(scripts.length, 0)
  sync('test')
  sync('')
  scripts[0].onload()
  assert.equal(views().length, 0)
  sync('test')
  assert.equal(views().length, 1)
  sync('')
  assert.equal(window.fbq.queue.at(-1).join(' '), 'consent revoke')
  sync('test')
  assert.equal(scripts.length, 1)
  assert.equal(views().length, 1)
})
