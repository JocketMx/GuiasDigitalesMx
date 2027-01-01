"use client"

import { useEffect, useRef, useState } from "react"
import FreyjaCalculadora from "./freyja-calculadora"
import { MessageCircle, ChevronDown, Boxes } from "lucide-react"
import { whatsappUrl } from "@/lib/contact"

const field = "mt-1 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base font-normal text-slate-900 focus:border-teal-700 focus:outline-teal-700"

export default function Wholesale({ perfumes = false }: { perfumes?: boolean }) {
  const panel = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    function showRequestedPanel() {
      if (window.location.hash !== "#mayoreo" || !panel.current) return
      panel.current.open = true
      panel.current.scrollIntoView({ block: "start" })
    }
    showRequestedPanel()
    window.addEventListener("hashchange", showRequestedPanel)
    return () => window.removeEventListener("hashchange", showRequestedPanel)
  }, [])

  const [count, setCount] = useState("")
  const [weight, setWeight] = useState("")
  const [routes, setRoutes] = useState("")
  const [product, setProduct] = useState(perfumes ? "Perfumes" : "")

  const message = [
    "Hola, me interesa una tarifa de mayoreo" + (perfumes ? " para mi perfumería." : "."),
    "Envío aproximadamente " + count + " paquetes al mes.",
    product.trim() && "Producto: " + product.trim(),
    weight && "Peso habitual por paquete: " + weight + " kg",
    routes.trim() && "Rutas frecuentes: " + routes.trim(),
  ].filter(Boolean).join("\n")

  return (
    <details id="mayoreo" ref={panel} className="scroll-mt-24 group mx-auto mt-3 max-w-lg rounded-xl border border-[#0F7A7E]/25 bg-white/85 text-left text-sm leading-5 lg:mx-0">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 text-[#086c69] hover:bg-teal-50 [&::-webkit-details-marker]:hidden">
        <Boxes className="size-6 shrink-0" aria-hidden="true" />
        <span className="flex-1">
          <strong className="block text-base">Tarifas de mayoreo</strong>
          <span className="text-slate-700">Si envías más, puedes conseguir mejores tarifas.</span>
        </span>
        <ChevronDown className="size-5 shrink-0 group-open:rotate-180" aria-hidden="true" />
      </summary>
      <form className="space-y-3 border-t border-teal-100 px-4 py-4 text-slate-700"
        onSubmit={event => {
          event.preventDefault()
          window.open(whatsappUrl + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer")
        }}>
        <FreyjaCalculadora count={count} />
        <label className="block font-semibold">¿Cuántos paquetes envías al mes?
          <input className={field} required type="number" min="1" step="1" inputMode="numeric"
            placeholder="Un aproximado está bien" value={count} onChange={e => setCount(e.target.value)} />
        </label>
        <fieldset className="space-y-2">
          <legend className="text-xs">Datos opcionales para afinar tu tarifa</legend>
          <div className="grid grid-cols-1 gap-3 min-[370px]:grid-cols-2">
            <label className="min-w-0 font-semibold">Producto
              <input className={field} maxLength={60} placeholder="Ej. Ropa" value={product} onChange={e => setProduct(e.target.value)} />
            </label>
            <label className="min-w-0 font-semibold">Peso real por caja (kg)
              <input className={field} type="number" min="0.001" step="any" inputMode="decimal" placeholder="Ej. 2"
                value={weight} onChange={e => setWeight(e.target.value)} />
              {Number(weight) > 0 && !Number.isInteger(Number(weight)) && <span className="block mt-1 text-xs font-normal text-teal-800">Al crear tu guía captura {Math.ceil(Number(weight))} kg.</span>}
            </label>
          </div>
          <label className="block font-semibold">Origen y destinos frecuentes
            <input className={field} maxLength={120} placeholder="Ej. Guadalajara a CDMX" value={routes} onChange={e => setRoutes(e.target.value)} />
          </label>
        </fieldset>
        <button type="submit" className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#086c69] px-2 py-2 font-bold text-white hover:bg-[#09595a]">
          <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
          Pedir tarifa por WhatsApp ↗
        </button>
        <span className="block text-xs text-slate-600">Al continuar, los datos pasan a WhatsApp. Revisa el mensaje antes de enviarlo. Te atendemos de lunes a viernes de 9:30 a. m. a 7:30 p. m. (hora de Guadalajara).</span>
      </form>
    </details>
  )
}
