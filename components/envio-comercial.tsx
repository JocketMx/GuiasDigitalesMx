import type { Metadata } from "next"
import { ArrowRight, PackageCheck, ChevronDown, CircleCheck } from "lucide-react"
import { DashboardLink } from "./dashboard-link"
import Navbar from "./navbar"
import Footer from "./footer"
import { whatsappUrl } from "@/lib/contact"
import { envios, type Ruta } from "@/lib/envios"

export function metaEnvio(ruta: Ruta): Metadata {
  const p = envios[ruta]
  const url = "/" + p.slug
  const title = p.titulo, description = p.descripcion
  return { title, description, keywords: null, alternates: {canonical: url},
    openGraph: {url, title, description, locale:"es_MX", type:"website", images:["/opengraph-image.png"]},
    twitter: {card:"summary_large_image", title, description, images:["/opengraph-image.png"]} }
}
function Registro(){
  return <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-up" className="inline-flex items-center justify-center rounded-xl bg-[#0F7A7E] hover:bg-[#0b6063] px-5 py-3 gap-2 text-white font-semibold">Crear cuenta para cotizar <ArrowRight size={18}/></DashboardLink>
}
export default function EnvioComercial({ruta}:{ruta:Ruta}) {
  const p = envios[ruta]
  const faq = {"@context":"https://schema.org","@type":"FAQPage",mainEntity:p.preguntas.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}
  return <><Navbar/><main className="text-[#0B0A16]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,"\\u003c")}}/>
    <section className="bg-gradient-to-br from-white via-[#0F7A7E]/5 to-[#59C5B3]/10">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 py-10 md:py-16 items-center">
        <div>
          <p className="inline-flex gap-2 items-center text-sm font-semibold text-[#0b676b]"><PackageCheck size={19}/>{p.tema}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.55rem] leading-[1.08] font-bold tracking-tight">{p.nombre} <span className="block text-[#0F7A7E]">{p.acento}</span></h1>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">{p.descripcion}</p>
          <div className="mt-6 flex gap-4 flex-wrap items-center"><Registro/><DashboardLink href="https://dashboard.guiasdigitales.mx/sign-in" className="font-semibold text-[#0b676b] hover:underline">Ya tengo cuenta</DashboardLink></div>
          <p className="mt-4 text-sm text-slate-600">Sin renta mensual. Cada envío tiene costo.</p>
        </div>
        <div className="bg-white border border-teal-100 rounded-3xl p-5 sm:p-7 shadow-xl shadow-teal-900/5">
          <div className="flex items-center gap-4">
            <img src="/images/freyja/paquete.webp" alt="Freyja con un paquete" width="88" height="88" className="w-20 sm:w-24"/>
            <div><p className="font-bold text-sm text-[#0F7A7E]">Freyja te ayuda</p><h2 className="text-2xl font-bold tracking-tight">Antes de cotizar</h2></div>
          </div>
          <fieldset className="my-4"><legend className="sr-only">Marca lo que ya tienes</legend>
            {p.lista.map(s=><label className="flex items-center gap-3 py-3 border-b border-slate-100 cursor-pointer" key={s}><input type="checkbox" className="h-5 w-5 shrink-0 accent-[#0F7A7E]"/>{s}</label>)}
          </fieldset>
          <p className="rounded-xl bg-orange-50 p-4 text-sm text-slate-800 leading-relaxed">{p.tip}</p>
        </div>
      </div>
    </section>
    <section className="max-w-6xl px-5 mx-auto py-12 md:py-16">
      <h2 className="font-bold text-3xl tracking-tight">{p.caso}</h2>
      <p className="text-slate-700 mt-4 max-w-3xl leading-relaxed">{p.ejemplo}</p>
      <div className="grid md:grid-cols-3 gap-6 mt-8">{p.pasos.map(([titulo,desc],i)=><div key={titulo} className="border-t border-teal-200 pt-5"><span className="text-[#0F7A7E] font-bold">0{i+1}</span><h3 className="text-xl font-bold mt-2">{titulo}</h3><p className="mt-2 text-slate-700 leading-relaxed">{desc}</p></div>)}</div>
    </section>
    <section className="bg-slate-50 py-12 px-5"><div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold tracking-tight mb-6">Preguntas frecuentes</h2>
      {p.preguntas.map(([name,text])=><details key={name} className="group rounded-xl border border-slate-200 p-5 bg-white mb-3"><summary className="flex justify-between gap-3 cursor-pointer font-semibold">{name}<ChevronDown size={19} className="shrink-0 group-open:rotate-180"/></summary><p className="mt-3 text-slate-700 leading-relaxed">{text}</p></details>)}
      <div className="flex items-center flex-wrap gap-5 mt-7"><Registro/><a className="text-[#0b676b] underline" href={whatsappUrl}>Pedir ayuda por WhatsApp</a></div>
    </div></section>
    <nav aria-label="Otras guías de envío" className="flex flex-wrap justify-center gap-x-7 gap-y-4 py-8 px-5">{Object.values(envios).filter(x=>x.slug!==p.slug).map(x=><a className="inline-flex items-center gap-2 text-[#0b676b] font-semibold hover:underline" href={"/"+x.slug} key={x.slug}><CircleCheck size={17}/>{x===envios.negocio?"Envíos para emprendedores":x.nombre}</a>)}</nav>
  </main><Footer/></>
}
