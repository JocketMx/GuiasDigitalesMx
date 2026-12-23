"use client"

import { createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react"

import { controller, PrivacyLink } from "./privacy-notice"
import { Cookie } from "lucide-react"
import { metaEnabled, syncMetaPixel } from "./meta-pixel"
import { configureFreyja, useFreyjaId } from "./freyja-tracking"

declare global {
  interface Window { gdmxFreyjaConsent?: boolean }
}
const Consent = createContext<(() => void) | null>(null)
const Attribution = createContext({ query: "", metaClick: "" })

function eligibleClick(search: string) {
  const input = new URLSearchParams(search)
  const ids = input.getAll("fbclid")
  if (ids.length !== 1 || !/^[A-Za-z0-9_-]{1,512}$/.test(ids[0])) return ""
  if (["gclid", "gbraid", "wbraid"].some(key => input.has(key))) return ""
  const sources = input.getAll("utm_source")
  if (sources.length > 1 || (sources.length && !/^(facebook|instagram|fb|ig|meta)$/i.test(sources[0]))) return ""
  return ids[0]
}
const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid"]

function campaignQuery(search: string) {
  const input = new URLSearchParams(search)
  const output = new URLSearchParams()
  for (const key of keys) {
    const value = input.get(key)
    if (!value || value.length > 512 || /[\u0000-\u001F\u007F@]/u.test(value)) continue
    output.set(key, value)
  }
  return output.toString()
}

// Keep the entry campaign through client-side navigation, without cookies or storage.
export function CampaignProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("")
  const [entryClick, setEntryClick] = useState("")
  const [choice, setChoice] = useState<boolean | null>(null)
  const [review, setReview] = useState(false)
  const allowed = choice === true
  const visible = !!entryClick && (choice === null || review)
  function decide(value: boolean) {
    setChoice(value)
    setReview(false)
  }
  useEffect(() => {
    if (metaEnabled) setEntryClick(eligibleClick(window.location.search))
    setQuery(campaignQuery(window.location.search))
    const syncConsent = () => configureFreyja(window.gdmxFreyjaConsent === true)
    syncConsent()
    window.addEventListener("gdmx:consent",syncConsent)
    return () => window.removeEventListener("gdmx:consent",syncConsent)
  }, [])
  useEffect(() => {
    if (!allowed || !entryClick) return
    syncMetaPixel(entryClick)
    return () => syncMetaPixel("")
  }, [allowed, entryClick])
  return (
    <Attribution.Provider value={{ query, metaClick: allowed ? entryClick : "" }}>
      <Consent.Provider value={entryClick && !visible ? () => setReview(true) : null}>
        {children}
        {visible && <CookieBar choice={choice} decide={decide} />}
      </Consent.Provider>
    </Attribution.Provider>
  )
}

export function CookiePreferences() {
  const reopen = useContext(Consent)
  if (!reopen) return null
  return (
    <button type="button" onClick={reopen} aria-label="Preferencias de cookies"
      title="Preferencias de cookies" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-teal-700">
      <Cookie size={17} aria-hidden="true" />
    </button>
  )
}

export function CookieBar({choice, decide}: {choice: boolean | null; decide: (allowed:boolean) => void}) {
  return (
    <aside id="preferencias-meta" aria-label="Cookies de Meta">
      <Cookie size={21} aria-hidden="true" />
      <div>
        <p>¿Aceptas cookies de Meta para medir nuestras campañas?</p>
        <details>
          <summary>Más información</summary>
          <p>Meta puede recibir tu IP, la dirección de esta página y datos de tu navegador. Guías Digitales MX podrá asociar el clic con tu registro y tu primera guía para evaluar campañas.</p>
          <p>Puedes registrarte aunque rechaces. Para cambiar de opinión, toca la galleta junto al logo. Retirar el permiso detiene la medición en esta página y no borra datos ya enviados.</p>
          <p><strong>Responsable</strong> · {controller}</p>
          <PrivacyLink />
        </details>
      </div>
      <div className="meta-actions">
        <button type="button" onClick={() => decide(false)}>{choice === true ? "Retirar permiso" : "Rechazar"}</button>
        <button type="button" onClick={() => decide(true)}>{choice === true ? "Mantener" : "Aceptar"}</button>
      </div>
    </aside>
  )
}

export function DashboardLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const { query, metaClick } = useContext(Attribution)
  const id = useFreyjaId()
  const destination = new URL(href, "https://guiasdigitales.mx")
  if (destination.origin === "https://dashboard.guiasdigitales.mx") {
    // Never carry a stale click in a hard-coded link, including after revocation.
    destination.searchParams.delete("fbclid")
    const conflict = keys.some(key => destination.searchParams.has(key))
    if (metaClick && !conflict && ["/sign-up", "/sign-up/"].includes(destination.pathname)) {
      destination.searchParams.set("fbclid", metaClick)
    }
    new URLSearchParams(query).forEach((value, key) => {
      if (!destination.searchParams.has(key)) destination.searchParams.set(key, value)
    })
    if (id) destination.searchParams.set("fy_id",id)
    href = destination.href
  }
  return <a {...props} href={href} />
}
