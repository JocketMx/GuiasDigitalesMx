const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
const google = ["gclid", "gbraid", "wbraid"]
const keys = [...utm, ...google, "fbclid"]
const metaSource = /^(facebook|instagram|fb|ig|meta)$/i

// A single landing visit can carry at most one ad network's click identifiers.
// A conflicting visit is still allowed to register, without crediting either network.
export function readCampaign(search: string) {
  const input = new URLSearchParams(search)
  const source = input.get("utm_source") || ""
  const hasGoogle = google.some(key => input.has(key))
  const hasMeta = input.has("fbclid")
  if (keys.some(key => input.getAll(key).length > 1) ||
      (hasGoogle && (hasMeta || metaSource.test(source))) ||
      (hasMeta && input.has("utm_source") && !metaSource.test(source))) {
    return { query: "utm_source=ambiguous&utm_medium=unattributed", click: "" }
  }
  const output = new URLSearchParams()
  for (const key of [...utm, ...google]) {
    const value = input.get(key)
    if (!value || value.length > 512 || /[\u0000-\u001F\u007F@]/u.test(value)) continue
    output.set(key, value)
  }
  const id = input.get("fbclid") || ""
  return { query: output.toString(), click: /^[A-Za-z0-9_-]{1,512}$/.test(id) ? id : "" }
}

export function dashboardUrl(href: string, query: string, metaClick: string, freyjaId?: string) {
  const url = new URL(href, "https://guiasdigitales.mx")
  if (url.origin !== "https://dashboard.guiasdigitales.mx") return href
  url.searchParams.delete("fbclid")
  url.searchParams.delete("fy_id")
  // Preserve a destination's own campaign as a unit, never mix two sets of tags.
  if (!keys.some(key => url.searchParams.has(key))) {
    new URLSearchParams(query).forEach((value, key) => url.searchParams.set(key, value))
    if (metaClick && ["/sign-up", "/sign-up/"].includes(url.pathname)) {
      url.searchParams.set("fbclid", metaClick)
    }
  }
  if (freyjaId) url.searchParams.set("fy_id", freyjaId)
  return url.href
}
