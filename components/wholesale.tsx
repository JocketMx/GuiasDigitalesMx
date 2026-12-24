import { MessageCircle, ChevronDown } from "lucide-react"
import { whatsappUrl } from "@/lib/contact"

export default function Wholesale({ perfumes = false }: { perfumes?: boolean }) {
  const message = [
    "Hola, me interesa una tarifa de mayoreo.",
    perfumes ? "Mi negocio es una perfumería." : "Mi negocio vende ___.",
    "Envío aproximadamente ___ paquetes al mes, de ___ a ___. Cada paquete pesa cerca de ___ kg.",
  ].join(" ")

  return (
    <details className="group mx-auto max-w-lg text-left text-sm leading-5 lg:mx-0">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 text-[#086c69] lg:justify-start [&::-webkit-details-marker]:hidden">
        <span>¿Envíos frecuentes? <strong className="underline underline-offset-4">Tarifas de mayoreo</strong></span>
        <ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="rounded-xl border border-[#0F7A7E]/20 bg-white px-4 py-3 text-slate-700">
        Además de las tarifas del cotizador, ofrecemos precios de mayoreo según tu volumen mensual. Cuéntanos cuántos paquetes envías, su peso y tus rutas más frecuentes.
        <a href={whatsappUrl + "?text=" + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer"
          className="mt-2 flex min-h-11 items-center gap-2 font-bold text-[#086c69] hover:underline">
          <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
          Solicitar tarifa por WhatsApp ↗
        </a>
        <span className="block text-xs text-slate-600">Lunes a viernes de 9:30 a. m. a 7:30 p. m. (hora de Guadalajara).</span>
      </div>
    </details>
  )
}
