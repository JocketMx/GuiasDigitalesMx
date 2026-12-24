const { test } = require("node:test")
const assert = require("node:assert/strict")
const { readFileSync } = require("node:fs")
const { runInNewContext } = require("node:vm")
const ts = require("typescript")
const context = { exports: {} }
const source = readFileSync(require.resolve("../lib/consulta-perfumes.ts"), "utf8")
runInNewContext(ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, context)
const { consulta, productos } = context.exports

test("WhatsApp respeta producto, membresía y recolección en las doce combinaciones", () => {
  const mensajes = new Set()
  for (const producto of Object.keys(productos)) {
    for (const socio of [true, false]) {
      for (const recoger of [true, false]) {
        const texto = consulta(producto, socio, recoger)
        assert.ok(texto.includes(productos[producto][1]))
        assert.equal(texto.includes("PAMEX"), socio)
        assert.equal(texto.includes("recolección"), recoger)
        assert.match(texto, /revisar si tiene cobertura/)
        assert.doesNotMatch(texto, /fbclid|gclid|utm_/)
        mensajes.add(texto)
      }
    }
  }
  assert.equal(mensajes.size, 12)
})
