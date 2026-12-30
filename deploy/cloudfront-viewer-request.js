// CloudFront Functions, viewer-request. Only for the public landing distribution.
// Leave signed URLs, query strings, other hosts and unknown paths untouched.
function handler(event) {
  var req = event.request
  var host = req.headers.host.value
  if ((host !== 'guiasdigitales.mx' && host !== 'www.guiasdigitales.mx') ||
      (req.method !== 'GET' && req.method !== 'HEAD')) return req

  var route = req.uri.replace(/(\.html|\/)$/, '') || '/'
  if (route === '/index' && req.uri === '/index.html') route = '/'
  if (route !== '/' && route !== '/blog' && route !== '/academia' && route !== '/documentacion' &&
      route !== '/envios-de-perfumes' && route !== '/guias-dhl-baratas' && route !== '/guias-fedex-baratas' &&
      route !== '/guias-estafeta-baratas' && route !== '/envios-baratos-para-emprendedores' && !/^\/blog\/[a-z0-9]+(-[a-z0-9]+)*$/.test(route)) return req
  // Avoid rebuilding or dropping attribution parameters. Tagged visits keep
  // their original URL. The HTML canonical still points at the clean path.
  if ((host !== 'guiasdigitales.mx' || req.uri !== route) &&
      !Object.keys(req.querystring).length) {
    return {
      statusCode: 301,
      headers: { location: { value: 'https://guiasdigitales.mx' + route } }
    }
  }
  req.uri = route === '/' ? '/index.html' : route + '.html'
  return req
}
