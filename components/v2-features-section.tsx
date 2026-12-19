"use client"

import { ArrowRight, Wallet, ReceiptText, ShieldCheck, MoonStar } from "lucide-react"
import V2Badge from "./v2-badge"

const highlights = [
  { icon: Wallet, title: "CLABE única de STP", id: "billetera", text: "Genera tu CLABE una sola vez. Úsala para recargar por SPEI a cualquier hora, todos los días." },
  { icon: ReceiptText, title: "Facturación 24/7", id: "facturacion", text: "Factura por guía, recarga o pago de crédito. Activa la facturación automática para recargas SPEI con STP." },
  { icon: ShieldCheck, title: "Verifica tu identidad", id: "identidad", text: "Hazlo desde tu celular con un proveedor externo. Al aprobarse, se retiran los límites iniciales de envíos y recargas." },
  { icon: MoonStar, title: "Modo oscuro", id: "cotizaciones", text: "Trabaja en modo claro u oscuro. También puedes dejar que el panel siga la apariencia de tu sistema." },
] as const

export default function V2FeaturesSection({select}: {select:(id:typeof highlights[number]["id"])=>void}) {
  return (
    <section id="novedades" className="scroll-mt-16 py-10 md:py-16 bg-gradient-to-br from-[#0F7A7E]/5 via-white to-[#59C5B3]/10">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <V2Badge />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B0A16]">¿Qué hay de nuevo?</h2>
        </div>
        <div className="grid gap-3 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({icon:Icon,title,text,id}) => (
            <a href="#recorrido" onClick={()=>select(id)} key={id}
              className="group flex flex-col items-start gap-3 rounded-2xl border border-[#0F7A7E]/15 bg-white p-5 hover:border-[#0F7A7E]/50 hover:shadow-lg transition">
              <div className="flex gap-3 items-center">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0F7A7E]/10 text-[#0F7A7E] group-hover:bg-[#0F7A7E] group-hover:text-white"><Icon size={22}/></span>
                <h3 className="font-bold text-lg leading-tight">{title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">{text}</p>
              <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-[#0F7A7E]">Ver pantalla <ArrowRight size={15}/></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
