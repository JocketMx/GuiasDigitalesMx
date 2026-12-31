import { readFileSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

const root = resolve(process.argv[2] || 'out')
const get = name => readFileSync(join(root, name), 'utf8')
const origin = 'https://guiasdigitales.mx'
const source = readFileSync(new URL('./cloudfront-viewer-request.js',import.meta.url),'utf8')
const handle = runInNewContext(source + '\nhandler')
function request(uri, querystring = {}, host = 'guiasdigitales.mx',method = 'GET') {
  return handle({request:{uri,querystring,method,headers:{host:{value:host}}}})
}
const robots = get('robots.txt')
assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
assert(!/Disallow:\s*\/(?:_next.*)?$/mi.test(robots))
const urls = Array.from(get('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), m => m[1])
assert.equal(new Set(urls).size,urls.length)
for(const path of ['/','/academia','/blog','/blog/alianza-pamex-oficial','/blog/como-enviar-perfumes-en-mexico','/blog/como-empacar-perfumes','/guias-dhl-baratas','/guias-fedex-baratas','/guias-estafeta-baratas','/envios-baratos-para-emprendedores','/documentacion','/envios-de-perfumes'])
  assert(urls.includes(origin+path))
const errors = new Set()
for(const url of urls) {
  const {pathname} = new URL(url)
  const file = request(pathname).uri
  const html = get(file)
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)]
  assert.equal(canonicals.length,1,url)
  assert.equal(new URL(canonicals[0][1]).href,url)
  assert(!/<meta name="robots" content="[^"]*noindex/i.test(html),url)
  assert.equal(request(file).headers.location.value,url)
  assert.equal(request(pathname,{},'www.guiasdigitales.mx').headers.location.value,url)
  const tags = {gclid:{value:'example'},utm_campaign:{value:'abc%20def'}}
  for(const variant of [pathname,file,pathname==='/'?'/':pathname+'/']) {
    const tagged = request(variant,tags)
    assert.equal(tagged.uri,file)
    assert.equal(tagged.querystring,tags)
  }
  for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const link = new URL(ref,url)
    if(link.origin !== origin) continue
    const path = request(decodeURI(link.pathname)).uri
    if (!path || !existsSync(join(root,path))) errors.add(link.pathname)
  }
}
for(const path of ['/dashboard','/api/test','/_next/static/file.js','/sitemap.xml','/robots.txt','/blog/a.txt','/404.html'])
  assert.equal(request(path).uri,path)
assert.equal(request('/blog',{},'dashboard.guiasdigitales.mx').uri,'/blog')
assert.equal(request('/blog',{},'guiasdigitales.mx','POST').uri,'/blog')
assert(!existsSync(join(root,request('/blog/post-inexistente-qa').uri)))
assert.deepEqual([...errors],[])
console.log(urls.length,'URLs verificadas, incluidos canonical, archivos y enlaces locales.')

const perfumeGuide = get("blog/como-enviar-perfumes-en-mexico.html")
const packingGuide = get("blog/como-empacar-perfumes.html")
for (const html of [perfumeGuide, packingGuide]) {
  assert(html.includes('href="https://dashboard.guiasdigitales.mx/sign-up"'))
  assert(html.includes('href="/envios-de-perfumes"'))
  assert(html.includes('Mo-Fr 09:30-19:30'))
  assert(!html.includes('Mo-Su 00:00-23:59'))
}
assert.equal((packingGuide.match(/type="checkbox"/g) ?? []).length, 5)
assert(perfumeGuide.includes('href="/envios-de-perfumes#mayoreo"'))
assert(packingGuide.includes('href="/blog/como-enviar-perfumes-en-mexico"'))
assert(perfumeGuide.includes('href="/blog/como-empacar-perfumes"'))

// The educational page shares its name with a directory of static assets.
assert.equal(request('/academia', {}, 'guiasdigitales.mx', 'HEAD').uri, '/academia.html')
assert.equal(request('/academia/', {}).headers.location.value, origin + '/academia')
assert.equal(request('/academia', {}, 'dashboard.guiasdigitales.mx').uri, '/academia')
assert.equal(request('/academia/otra-leccion').uri, '/academia/otra-leccion')
assert(packingGuide.includes('href="/academia#perfumes"'))
assert(perfumeGuide.includes('href="/academia#medidas"'))
const academy = get('academia.html')
assert(academy.includes('preload="none"'))
assert(!academy.includes('autoplay=""'))
for (const name of ['peso.mp4', 'peso.webp', 'medidas.mp4', 'perfumes.mp4', 'perfumes.webp', 'medidas.webp',
  'profe.webp', 'cuerpo.webp', 'cara.webp', 'lentes.webp', 'ojos.webp', 'panuelo.webp', 'regla.webp',
  ...['base','abajo','feliz','frente','pata','tecla','caja'].map(part => 'calculadora-' + part + '.webp')]) {
  const path = '/academia/' + name
  assert.equal(request(path).uri, path)
  assert(existsSync(join(root, path)), path)
}
