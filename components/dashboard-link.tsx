"use client"

import { createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react"

import { configureFreyja, useFreyjaId } from "./freyja-tracking"

declare global {
  interface Window { gdmxFreyjaConsent?: boolean }
}
const Attribution = createContext("")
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
  useEffect(() => {
    setQuery(campaignQuery(window.location.search))
    const syncConsent = () => configureFreyja(window.gdmxFreyjaConsent === true)
    syncConsent()
    window.addEventListener("gdmx:consent",syncConsent)
    return () => window.removeEventListener("gdmx:consent",syncConsent)
  }, [])
  return <Attribution.Provider value={query}>{children}</Attribution.Provider>
}

export function DashboardLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const query = useContext(Attribution)
  const id = useFreyjaId()
  const destination = new URL(href, "https://guiasdigitales.mx")
  if ((query || id) && destination.origin === "https://dashboard.guiasdigitales.mx") {
    new URLSearchParams(query).forEach((value, key) => {
      if (!destination.searchParams.has(key)) destination.searchParams.set(key, value)
    })
    if (id) destination.searchParams.set("fy_id",id)
    href = destination.href
  }
  return <a {...props} href={href} />
}
