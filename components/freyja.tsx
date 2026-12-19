"use client"

import { createPortal } from "react-dom"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Check, ChevronRight, MapPin, Ruler, Scale, X } from "lucide-react"
import { trackFreyja } from "./freyja-tracking"
import { DashboardLink } from "./dashboard-link"

const steps = [
  { Icon: MapPin, name: "Códigos postales", hint: "Ten a la mano el de origen y el de destino. En el panel puedes revisar si hay cargos por zona extendida." },
  { Icon: Scale, name: "Peso en kilos", hint: "Pesa el paquete cerrado, con todo el material de protección." },
  { Icon: Ruler, name: "Medidas en centímetros", hint: "Mide el largo, el ancho y el alto por fuera de la caja." },
]

export default function Freyja() {
  const dialog = useRef<HTMLDialogElement>(null)
  const openedFrom = useRef<"hero" | "mobile_header" | "desktop_float">("hero")
  const open = (source: typeof openedFrom.current) => {
    dialog.current?.showModal()
    openedFrom.current = source
    trackFreyja("freyja_open",source)
  }
  const [done, setDone] = useState(() => steps.map(() => false))
  const paw = useRef<HTMLImageElement>(null)
  const greeting = useRef<Animation | null>(null)
  const greeted = useRef(false)
  const wave = () => {
    const el = paw.current
    if (!el || !el.complete || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (greeting.current?.playState === "running") return
    greeting.current = el.animate(
      [0,-8,3,-7,2,0].map(degrees => ({ transform: `rotate(${degrees}deg)`, easing: "ease-in-out" })),
      { duration: 1120 }
    )
  }
  const [mobileSlot,setMobileSlot] = useState<HTMLElement | null>(null)
  const [floating,setFloating] = useState(false)
  const [hidden,setHidden] = useState(false)
  useEffect(() => {
    const tour = document.getElementById("recorrido")
    if (!tour) return
    const news = document.getElementById("novedades")
    const guide = tour.querySelector("[data-tour-guide]")
    if (!news || !guide) return
    const mobile = window.matchMedia("(max-width: 1023px)")
    const slot = document.getElementById("freyja-mobile")
    const full = document.getElementById("freyja-completa")
    const update = () => {
      setMobileSlot(mobile.matches ? slot : null)
      const {top,bottom} = tour.getBoundingClientRect()
      const pastCover = news.getBoundingClientRect().top <= 66
      const touring = bottom > 64 && (top < window.innerHeight * .42 ||
        guide.getBoundingClientRect().top < window.innerHeight)
      const portrait = full?.getBoundingClientRect()
      const inView = portrait && portrait.top < window.innerHeight && portrait.bottom > 64
      setFloating(pastCover && !touring && !inView)
    }
    const observer = new ResizeObserver(update)
    observer.observe(tour)
    observer.observe(news)
    update()
    window.addEventListener("scroll",update,{passive:true})
    window.addEventListener("resize",update)
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll",update)
      window.removeEventListener("resize",update)
    }
  },[])
  useEffect(() => {
    if (!floating || hidden) return
    const el = paw.current
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const stop = () => greeting.current?.cancel()
    media.addEventListener("change",stop)
    if (el && !greeted.current) {
      Promise.all(Array.from(el.parentElement!.querySelectorAll("img"), img => img.decode())).then(() => {
        if (!el.isConnected || greeted.current) return
        greeted.current = true
        wave()
      }).catch(() => {})
    }
    return () => {
      media.removeEventListener("change",stop)
      stop()
    }
  },[floating,hidden,mobileSlot])
  const count = done.filter(Boolean).length
  const ready = count === steps.length
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => open("hero")}
        className="group relative flex items-center gap-2 rounded-xl border border-[#0F7A7E]/30 bg-white/90 py-2 pl-[86px] pr-3 text-left shadow-md transition hover:shadow-lg hover:border-[#0F7A7E] focus-visible:outline-[#0F7A7E]">
        <img src="/images/freyja/saludo.webp" width="82" height="82" alt="" className="absolute -left-1 -bottom-1 w-[82px] drop-shadow-md motion-safe:transition-transform motion-safe:group-hover:-rotate-6" />
        <span>
          <span className="block text-sm font-bold text-[#0F7A7E]">¡Hola, soy Freyja!</span>
          <span className="block text-xs text-slate-600">{ready ? "¡Todo listo para cotizar!" : "Prepara tu primer envío"}</span>
        </span>
        <ChevronRight className="h-4 w-4 text-[#0F7A7E]" />
      </button>
      {floating && !hidden && createPortal(
        <div className="relative lg:fixed lg:bottom-6 lg:left-3 xl:left-5 z-40">
          <button type="button" aria-label="Prepara tu primer envío con Freyja" aria-haspopup="dialog"
            onClick={()=>open(mobileSlot ? "mobile_header" : "desktop_float")}
            onPointerEnter={event => { if (event.pointerType === "mouse") wave() }}
            onFocus={event => { if (event.currentTarget.matches(":focus-visible")) wave() }}
            className="group relative flex h-12 w-12 lg:h-16 lg:w-16 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-teal-600">
            <span className="relative block h-full w-full drop-shadow-md">
              <img src="/images/freyja/ayuda-base.webp" alt="" width={64} height={64}/>
              <img ref={paw} src="/images/freyja/ayuda-patita.webp" alt="" width={64} height={64}
                className="absolute inset-0" style={{transformOrigin:"33% 89%"}}/>
            </span>
            <span className="pointer-events-none absolute left-full ml-2 hidden whitespace-nowrap rounded-xl bg-white px-3 py-2 text-sm font-semibold text-[#0F7A7E] shadow-md lg:group-hover:block lg:group-focus-visible:block">¡Hola! Soy Freyja<span className="block text-xs text-slate-600">¿Preparamos tu primer envío?</span></span>
          </button>
          <button type="button" aria-label="Ocultar acceso de Freyja" onClick={()=>setHidden(true)}
            className="absolute -right-4 -top-1 lg:-right-2 lg:-top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-slate-600 shadow"><X size={14}/></button>
        </div>, mobileSlot ?? document.body)}
      <dialog ref={dialog} aria-labelledby="freyja-title" onClick={e => {
        if (e.target === e.currentTarget) dialog.current?.close()
      }} className="m-auto max-h-[90dvh] w-[min(92vw,440px)] rounded-3xl bg-white text-left text-[#0B0A16] shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm">
        <div className="relative p-5 sm:p-6">
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Cerrar ayuda" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"><X size={19}/></button>
          <div className="flex items-center gap-3 pr-6">
            <img src="/images/freyja/paquete.webp" className="shrink-0 drop-shadow-sm" width="76" height="76" alt="Freyja, la husky de Guías Digitales MX" />
            <div><p className="text-sm font-semibold text-[#0F7A7E]">Tu primera guía con Freyja</p>
              <h2 className="text-xl font-bold tracking-tight" id="freyja-title">¿Listo para cotizar?</h2>
            </div>
          </div>
          <div className="my-4 flex items-center justify-between gap-3 text-sm" aria-live="polite">
            <span>{ready ? "¡Ya tienes todo lo necesario!" : "Marca lo que ya tienes."}</span>
            <strong className="text-[#0F7A7E]">{count} de {steps.length}</strong>
          </div>
          <div className="space-y-2">
            {steps.map(({ Icon, name, hint }, i) => (
              <label key={name} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 focus-within:ring-2 focus-within:ring-[#0F7A7E] ${done[i] ? "border-[#59C5B3] bg-[#59C5B3]/10" : "border-slate-200"}`}>
                <Icon size={19} className="mt-0.5 shrink-0 text-[#0F7A7E]" />
                <span className="flex-1 text-sm"><strong>{name}</strong><span className="block text-[13px] leading-5 text-slate-600">{hint}</span></span>
                <input className="sr-only" type="checkbox" checked={done[i]} onChange={() => setDone(prev => prev.map((b,j) => j === i ? !b : b))} />
                <span className={`grid h-5 w-5 place-items-center rounded-md border ${done[i] ? "border-[#0F7A7E] bg-[#0F7A7E]" : "border-slate-300"}`}>{done[i] && <Check size={15} color="white" />}</span>
              </label>
            ))}
          </div>
          <a className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#0F7A7E]" href="#novedades" onClick={() => dialog.current?.close()}>Conoce el Dashboard v3.0 conmigo <ChevronRight size={16}/></a>
          <DashboardLink onClick={()=>trackFreyja("freyja_signup_click",openedFrom.current)} href="https://dashboard.guiasdigitales.mx/sign-up" className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#0F7A7E] px-4 py-3 font-semibold text-white hover:bg-[#0c666a]">Crear cuenta para cotizar <ArrowRight size={17}/></DashboardLink>
          <DashboardLink href="https://dashboard.guiasdigitales.mx" className="mt-3 block text-center text-sm font-semibold text-[#0F7A7E] underline">Ya tengo cuenta</DashboardLink>
        </div>
      </dialog>
    </>
  )
}
