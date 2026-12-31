"use client"

import { useEffect, useState } from "react"

export default function FreyjaCalculadora({ count }: { count: string }) {
  const [gesture, setGesture] = useState("rest")
  const value = Number(count)
  const valid = Number.isSafeInteger(value) && value > 0
  const wholesale = valid && value >= 100

  useEffect(() => {
    if (!valid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGesture("rest")
      return
    }
    setGesture("lift")
    const tap = setTimeout(() => setGesture("tap"), 150)
    const stop = setTimeout(() => setGesture("rest"), 480)
    return () => { clearTimeout(tap); clearTimeout(stop) }
  }, [count, valid])

  const face = gesture !== "rest" ? "abajo" : wholesale ? "feliz" : "frente"
  const layer = (name: string, motion = "") => (
    <img src={`/academia/calculadora-${name}.webp`} alt="" width={424} height={438} loading="lazy"
      className={`absolute inset-0 size-full motion-safe:transition-transform motion-safe:duration-150 ${motion}`} />
  )
  return (
    <div className="flex items-center gap-3 rounded-xl bg-[#eff9f7] p-3 text-[#075f62]">
      <div aria-hidden="true" className="relative aspect-[424/438] w-[38%] max-w-[160px] shrink-0">
        {layer("base")}
        {layer(face)}
        {layer("tecla", gesture === "tap" ? "translate-y-[0.7%]" : "")}
        {layer("pata", gesture === "lift" ? "-translate-y-[1.5%]" : gesture === "tap" ? "translate-y-[0.7%]" : "")}
        {layer("caja")}
        <span className="absolute left-[53.3%] top-[68.5%] -translate-x-1/2 -translate-y-1/2 text-[clamp(8px,2.2vw,11px)] font-bold leading-none">
          {valid ? value > 9999 ? "10k+" : value : "?"}
        </span>
      </div>
      <div role="status">
        <strong className="block mb-1 text-base">{wholesale ? "¡Revisemos tu tarifa!" : "Freyja te ayuda"}</strong>
        {wholesale ? "Cuéntanos qué envías y tus rutas. Negociamos la tarifa según tu volumen." :
          "Solemos revisar tarifas de mayoreo desde 100 envíos al mes. Evaluamos cada caso por separado."}
      </div>
    </div>
  )
}
