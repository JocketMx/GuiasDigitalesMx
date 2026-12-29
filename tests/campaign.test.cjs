const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { runInNewContext } = require('node:vm')
const ts = require('typescript')
const context = { exports: {}, URL, URLSearchParams }
const code = readFileSync(require.resolve('../components/campaign.ts'), 'utf8')
runInNewContext(ts.transpileModule(code, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, context)
const { readCampaign, dashboardUrl } = context.exports
const register = 'https://dashboard.guiasdigitales.mx/sign-up'
const ambiguous = 'utm_source=ambiguous&utm_medium=unattributed'

test('no se atribuyen visitas contradictorias o repetidas', () => {
  for (const input of ['fbclid=a&gclid=b', 'fbclid=a&gbraid=b', 'fbclid=a&wbraid=b',
    'utm_source=IG&gclid=b', 'utm_source=google&fbclid=a', 'utm_source=google&utm_source=fb',
    'fbclid=a&fbclid=b', 'utm_source=facebook&gbraid=b', 'gclid=b&gclid=a']) {
    const { click, query } = readCampaign(input)
    assert.equal(click, '')
    assert.equal(query, ambiguous)
    assert.equal(dashboardUrl(register, query, click), register + '?' + ambiguous)
  }
})

test('los enlaces de Google, orgánicos y directos conservan su origen', () => {
  for (const input of ['', 'utm_source=google&gclid=a', 'gbraid=b', 'wbraid=c',
    'utm_source=facebook&utm_medium=organic_social']) {
    assert.equal(readCampaign(input).query, input)
    assert.equal(readCampaign(input).click, '')
  }
})

test('el clic de Meta solo va al alta con permiso, independientemente de Freyja', () => {
  for (const source of ['ig', 'fb', 'facebook', 'instagram', 'meta']) {
    const tags = 'utm_source=' + source + '&utm_medium=paid_social&utm_campaign=freyja_ene27&utm_content=pedido_v1'
    const { click, query } = readCampaign(tags + '&fbclid=demo&email=private')
    assert.equal(query, tags)
    assert.equal(dashboardUrl(register, query, click), register + '?' + tags + '&fbclid=demo')
    assert.equal(dashboardUrl(register + '?fbclid=old&fy_id=old', query, ''), register + '?' + tags)
    assert.equal(dashboardUrl(register, query, '', 'touch'), register + '?' + tags + '&fy_id=touch')
    assert.equal(dashboardUrl(register + '?utm_source=google', query, click), register + '?utm_source=google')
    assert.equal(dashboardUrl('https://example.com/', query, click, 'touch'), 'https://example.com/')
    assert(!dashboardUrl('https://dashboard.guiasdigitales.mx/', query, click).includes('fbclid'))
  }
})
