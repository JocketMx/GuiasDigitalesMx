"use client"

import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react"

import { controller, PrivacyLink } from "./privacy-notice"
import { Cookie } from "lucide-react"
import { metaEnabled, syncMetaPixel } from "./meta-pixel"
import { configureFreyja, freyjaAvailable, useFreyjaId } from "./freyja-tracking"

import { dashboardUrl, readCampaign } from "./campaign"

const Consent = createContext<(() => void) | null>(null)
const Attribution = createContext({ query: "", metaClick: "" })

// Keep the entry campaign through client-side navigation, without cookies or storage.
export function CampaignProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("")
  const [entryClick, setEntryClick] = useState("")
  const [choice, setChoice] = useState<boolean | null>(null)
  const preferences = useRef<HTMLDialogElement>(null)
  const [freyja, setFreyja] = useState(false)
  const allowed = choice === true
  const visible = !!entryClick && choice === null
  const canReview = freyjaAvailable || !!entryClick
  function changeFreyja(value: boolean) {
    configureFreyja(value)
    setFreyja(value)
  }
  useEffect(() => {
    const campaign = readCampaign(window.location.search)
    if (metaEnabled) setEntryClick(campaign.click)
    setQuery(campaign.query)
    configureFreyja(false)
    return () => configureFreyja(false)
  }, [])
  useEffect(() => {
    if (!allowed || !entryClick) return
    syncMetaPixel(entryClick)
    return () => syncMetaPixel("")
  }, [allowed, entryClick])
  return (
    <Attribution.Provider value={{ query, metaClick: allowed ? entryClick : "" }}>
      <Consent.Provider value={canReview ? () => preferences.current?.showModal() : null}>
        {children}
        {visible && <CookieBar decide={setChoice} />}
        {canReview && (
          <dialog ref={preferences} aria-labelledby="privacy-heading" className="privacy-options">
            <form method="dialog" className="flex items-center justify-between gap-3">
              <h2 id="privacy-heading" className="text-xl font-bold">Preferencias de medición</h2>
              <button aria-label="Cerrar preferencias" className="h-10 w-10 text-2xl">×</button>
            </form>
            <p>Puedes cotizar y crear tu cuenta sin aceptar la medición. Los cambios se aplican al momento en esta página.</p>
            {entryClick && <Preference name="Campañas de Meta" value={allowed} onChange={setChoice}>
              Meta puede recibir tu IP, la dirección de la página y datos del navegador. Al registrarte, podemos asociar el clic con tu cuenta y tu primera guía.
            </Preference>}
            {freyjaAvailable && <Preference name="Interacciones con Freyja" value={freyja} onChange={changeFreyja}>
              Medimos si abres a Freyja y si tocas su botón de registro. Usamos un identificador en esta pestaña por hasta 30 minutos para relacionar esas acciones con tu registro y tu primera guía.
            </Preference>}
            <p>Al desactivar una opción se detiene su medición en esta página. Los datos ya enviados se conservan según el aviso.</p>
            <PrivacyLink />
            <form method="dialog"><button className="mt-4 w-full rounded-full bg-[#0F7A7E] py-3 font-semibold text-white">Listo</button></form>
          </dialog>
        )}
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

function Preference({name, value, onChange, children}: {
  name: string; value: boolean; onChange: (value: boolean) => void; children: string
}) {
  return (
    <section className="mt-4 border-t pt-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold">{name}</h3>
        <button type="button" role="switch" aria-label={name} aria-checked={value}
          onClick={() => onChange(!value)} className="flex min-h-11 items-center">
          <span className={`flex w-12 rounded-full p-1 ${value ? "justify-end bg-[#0F7A7E]" : "bg-slate-500"}`}>
            <span className="h-5 w-5 rounded-full bg-white" />
          </span>
        </button>
      </div>
      <p>{children}</p>
    </section>
  )
}

function CookieBar({decide}: {decide: (allowed:boolean) => void}) {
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
        <button type="button" onClick={() => decide(false)}>Rechazar</button>
        <button type="button" onClick={() => decide(true)}>Aceptar</button>
      </div>
    </aside>
  )
}

export function DashboardLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const { query, metaClick } = useContext(Attribution)
  const id = useFreyjaId()
  return <a {...props} href={dashboardUrl(href, query, metaClick, id)} />
}
