// Browser only. No network until explicit opt-in on the production campaign page.
const pixel = process.env.NEXT_PUBLIC_GDMX_META_PIXEL_ID ?? ""
export const metaEnabled = process.env.NEXT_PUBLIC_GDMX_META_PIXEL === "1" && /^[0-9]{8,24}$/.test(pixel)
type Command = string[]
type FB = ((...args: Command) => void) & {
  callMethod?: (...args: Command) => void
  queue: Command[]
  push?: FB
  loaded: boolean
  version: string
}
type PixelWindow = Window & { fbq?: FB; _fbq?: FB }
let owned: FB | undefined
let sent = false
let active = false
let resume: (() => void) | undefined
function safeEntry(url: URL, click: string) {
  if (url.origin !== "https://guiasdigitales.mx" || url.pathname !== "/" || url.hash ||
      !click || url.searchParams.getAll("fbclid").length !== 1 || url.searchParams.get("fbclid") !== click) return false
  // The pixel can collect the page URL. Skip unknown parameters and free-form values.
  return Array.from(url.searchParams).every(([key, value]) =>
    key === "fbclid" || (/^utm_(source|medium|campaign|content|term)$/.test(key) && /^[a-zA-Z0-9_.-]{1,128}$/.test(value)))
}

export function syncMetaPixel(click: string) {
  if (!metaEnabled) return
  const host = window as PixelWindow
  if (!safeEntry(new URL(location.href), click)) {
    active = false
    owned?.("consent", "revoke")
    return
  }
  if (owned) {
    active = true
    owned("consent", "grant")
    resume?.()
    return
  }
  if (host.fbq || host._fbq) return // Don't override another installation.
  const fbq: FB = Object.assign((...args: Command) => {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  }, { queue: [] as Command[], loaded: true, version: "2.0" })
  fbq.push = fbq
  owned = host.fbq = host._fbq = fbq
  active = true
  const script = document.createElement("script")
  script.async = true
  script.referrerPolicy = "no-referrer"
  script.src = "https://connect.facebook.net/en_US/fbevents.js"
  const start = () => {
    if (!active || sent || !safeEntry(new URL(location.href), click)) return
    fbq("set", "autoConfig", "false", pixel)
    fbq("init", pixel)
    fbq("track", "PageView")
    sent = true
  }
  script.onload = () => { resume = start; start() }
  document.head.appendChild(script)
}
