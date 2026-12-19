"use client"

import { useEffect, useRef } from "react"
import { sniff } from "../lib/freyja-motion"
import { RotateCcw } from "lucide-react"

export default function FreyjaRastreo() {
  const stage = useRef<HTMLSpanElement>(null)
  const play = () => {
    const el = stage.current
    if (!el) return
    sniff(el)
  }
  useEffect(()=>{
    const el=stage.current
    if (!el) return
    const reduced=matchMedia("(prefers-reduced-motion: reduce)")
    const stop=()=>el.getAnimations({subtree:true}).forEach(a=>a.cancel())
    let active=true
    const observer=new IntersectionObserver(entries=>{
      if (!entries.some(e=>e.intersectionRatio>=.55)) return
      observer.disconnect()
      Promise.all(Array.from(el.querySelectorAll("img"),i=>i.decode())).then(()=>{
        if(active && !reduced.matches && !el.getAnimations({subtree:true}).length) play()
      }).catch(()=>{})
    },{threshold:.55})
    observer.observe(el)
    reduced.addEventListener("change",stop)
    return ()=>{active=false;observer.disconnect();stop();reduced.removeEventListener("change",stop)}
  },[])
  return <button type="button" aria-label="Repetir el olfateo de Freyja" onClick={play}
    className="group relative block w-full rounded-2xl focus-visible:ring-2 focus-visible:ring-teal-600">
    <span ref={stage} data-sniff="" className="relative block aspect-[3/2] w-full drop-shadow-sm pointer-events-none" aria-hidden="true">
      <img data-tail="" className="absolute inset-0 w-full" alt="" src="/images/freyja/cola.webp"/>
      <img className="absolute inset-0 w-full" alt="" src="/images/freyja/cuerpo.webp"/>
      <span data-nod="" className="absolute inset-0">
        <img className="absolute inset-0 w-full" alt="" src="/images/freyja/oreja-izquierda.webp"/>
        <img className="absolute inset-0 w-full" alt="" src="/images/freyja/oreja-derecha.webp"/>
      </span>
      <img className="absolute inset-0 w-full" alt="" src="/images/freyja/caja.webp"/>
      <span data-nod="" className="absolute inset-0">
        <img className="absolute inset-0 w-full" alt="" src="/images/freyja/cabeza.webp"/>
        <img data-nose="" className="absolute inset-0 w-full" alt="" src="/images/freyja/nariz.webp"/>
      </span>
    </span>
    <span className="absolute top-0 right-0 rounded-full p-2 text-[#0F7A7E] bg-white border border-teal-100 group-hover:bg-teal-50"><RotateCcw size={14}/></span>
  </button>
}
