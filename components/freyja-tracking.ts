"use client"

import { useSyncExternalStore } from "react"

type Placement = "hero" | "mobile_header" | "desktop_float"
type Touch = { id: string; placement: Placement; started: number }
type Action = "freyja_open" | "freyja_signup_click"
const key = "gdmx.freyja.v1"
const ttl = 30 * 60 * 1000
const endpoint = process.env.NEXT_PUBLIC_FREYJA_ENDPOINT
const preview = process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_FREYJA_PREVIEW === "1"
export const freyjaAvailable = preview || endpoint === "https://dashboard.guiasdigitales.mx/api/marketing/freyja"
let enabled = false
let current: Touch | null = null
let expiry: number | undefined
const subscribers = new Set<() => void>()
function subscribe(fn: () => void) {
  subscribers.add(fn)
  return () => { subscribers.delete(fn) }
}
export function useFreyjaId() {
  return useSyncExternalStore(subscribe, () => current?.id, () => undefined)
}
function setTouch(next: Touch | null) {
  current = next
  window.clearTimeout(expiry)
  if (next) expiry = window.setTimeout(() => setTouch(null), Math.max(0,next.started + ttl - Date.now()))
  try {
    if (next) sessionStorage.setItem(key,JSON.stringify(next))
    else sessionStorage.removeItem(key)
  } catch { /* Keep in memory if session storage is unavailable. */ }
  subscribers.forEach(fn => fn())
}
export function configureFreyja(allowed: boolean) {
  enabled = allowed && freyjaAvailable
  if (!enabled) { setTouch(null); return }
  if (current) return
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || "null")
    if (saved && typeof saved.id === "string" && /^[a-f0-9]{32}$/.test(saved.id)
      && ["hero","mobile_header","desktop_float"].includes(saved.placement)
      && Number.isFinite(saved.started) && saved.started <= Date.now() && Date.now()-saved.started < ttl) setTouch(saved)
  } catch { /* Invalid data never blocks navigation. */ }
}
function randomId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2,"0")).join("")
}
export function trackFreyja(action: Action, placement: Placement) {
  if (!enabled) return
  try {
    if (!current || Date.now()-current.started >= ttl) {
      if (action !== "freyja_open") return
      setTouch({id:randomId(),placement,started:Date.now()})
    }
    if (!current) return
    const detail = {event:action,event_id:randomId(),fy_id:current.id,placement,first_placement:current.placement}
    if (preview) {
      window.dispatchEvent(new CustomEvent("gdmx:preview",{detail}))
      return
    }
    if (!endpoint) return
    const url = new URL(endpoint)
    if (url.origin !== "https://dashboard.guiasdigitales.mx" || url.pathname !== "/api/marketing/freyja") return
    void fetch(url.origin+url.pathname,{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",
      redirect:"error",keepalive:true,headers:{"Content-Type":"text/plain;charset=UTF-8"},
      body:JSON.stringify(detail)}).catch(()=>{})
  } catch { /* Tracking must never interrupt the assistant or registration. */ }
}
