"use client"

import { useRef, useState } from "react"
import { AppearanceSwitch, captures, useAppearance } from "./dashboard-appearance"
import { ArrowRight, ArrowLeft, Expand, X } from "lucide-react"
import FreyjaRastreo from "./freyja-rastreo"
import V2FeaturesSection from "./v2-features-section"

const modules = [
  ["billetera", "CLABE y SPEI", "Una CLABE para tus recargas", "En Mi billetera y movimientos, elige Generar CLABE. Guárdala en tu app bancaria con STP como banco receptor para usarla en tus siguientes recargas."],
  ["facturacion", "Facturación", "Elige cómo facturar", "Puedes facturar por guía, recarga o pago de crédito. Si recargas por SPEI con STP, activa Facturación automática en Mi perfil para recibir una factura por cada recarga."],
  ["identidad", "Verificación", "Verifica tu identidad desde el celular", "Ve a Mi perfil y elige Verificación de identidad. Ten tu INE a la mano y abre el enlace que recibirás por WhatsApp en tu número verificado."],
  ["cotizaciones", "Cotizador", "Revisa la zona antes de cotizar", "Usa los códigos postales de origen y destino para revisar si aplica un cargo por zona extendida. Si usas la misma caja con frecuencia, guarda sus medidas."],
  ["incidencias", "Incidencias", "Sigue cada reporte por folio", "En el historial, abre las acciones de tu guía y elige Generar Incidencia. Consulta el estado, el asesor y el registro de actividad en Incidencias."],
  ["guias", "Guías", "¿Dónde va tu paquete?", "En Historial de guías, busca el número de seguimiento y abre los detalles del envío. Ahí puedes revisar el último movimiento que reportó la paquetería."],
  ["recolecciones", "Recolecciones", "Prepara tu recolección", "En Recolecciones, elige Programar Recolección. Ten listos el horario y el número de paquetes que vas a entregar."],
  ["notificaciones", "Avisos", "Mantén a tu cliente al tanto", "Revisa la configuración de notificaciones en Mi perfil para conocer las opciones de aviso de tus envíos."],
  ["metricas", "Métricas", "Revisa tu actividad", "Selecciona un periodo en Métricas y revisa tus guías, recolecciones e incidencias. Compara periodos de igual duración para entender los cambios."],
  ["seguros", "Seguros", "Consulta tus seguros", "En Mis seguros, elige un periodo y revisa el estatus y la vigencia de cada cobertura. Si tu producto llegó dañado o no llegó, elige Generar Incidencia."],
] as const
export default function DashboardShowcaseV2() {
  const [index, setIndex] = useState(0)
  const {theme,setTheme} = useAppearance()
  const zoom = useRef<HTMLDialogElement>(null)
  const [key, label, title, tip] = modules[index]
  const src = captures[key][theme]
  const alt = label + " en modo " + theme + " con datos protegidos"
  const change = (step:number) => setIndex(i=>(i+step+modules.length)%modules.length)
  return <>
    <V2FeaturesSection select={id=>{
      setIndex(modules.findIndex(m=>m[0]===id))
      if(id==="cotizaciones") setTheme("oscuro")
    }}/>
    <section id="recorrido" className="scroll-mt-16 bg-white py-6 md:py-14">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl md:text-4xl font-bold tracking-tight">Explora el Dashboard v3.0 con Freyja</h2>
        <a href="/blog/nueva-plataforma-2024" className="block mt-3 text-center text-sm font-semibold text-[#0F7A7E] underline underline-offset-4">Cómo enviar tu primer pedido con Freyja</a>
        <p className="text-center text-slate-600 text-sm md:text-base mt-3 mb-4">Un panel más ágil con tres opciones de apariencia. Elige Claro, Oscuro o Sistema desde tu perfil.</p>
        <select aria-label="Elegir módulo" className="w-full rounded-xl border border-[#0F7A7E]/40 bg-white px-3 py-3 text-[#0F7A7E] font-semibold mb-4 md:hidden" value={index} onChange={e=>setIndex(Number(e.target.value))}>
          {modules.map(([id,name],i)=><option key={id} value={i}>{i+1}. {name}</option>)}
        </select>
        <div className="hidden md:grid md:grid-cols-5 gap-2 mb-7 max-w-3xl mx-auto" role="group" aria-label="Módulos del dashboard">
          {modules.map(([id,name],i)=><button key={id} aria-pressed={index===i} onClick={()=>setIndex(i)}
            className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${index===i?"bg-[#0F7A7E] border-[#0F7A7E] text-white":"bg-white border-[#0F7A7E]/20 hover:border-[#0F7A7E]"}`}>{name}</button>)}
        </div>
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 lg:order-1">
            <div data-tour-guide="" className="flex gap-4 items-center">
              {key==="guias" ? <div className="shrink-0 w-[43%] max-w-[220px]"><FreyjaRastreo /></div> : <img src="/images/freyja/recorrido.webp" alt="Freyja, la husky de Guías Digitales MX" width={136} height={136} className="w-24 sm:w-32 shrink-0 drop-shadow-md"/>}
              <div><span className="text-[#0F7A7E] text-sm font-bold">Freyja te guía · {index+1} de {modules.length}</span>
                <h3 className="text-xl sm:text-2xl font-bold mt-1 leading-tight" aria-live="polite">{title}</h3>
              </div>
            </div>
            <p className="my-4 text-slate-700 leading-relaxed">{tip}</p>
            <div className="flex items-center gap-3">
              <button aria-label="Pantalla anterior" onClick={()=>change(-1)} className="rounded-xl p-3 border border-[#0F7A7E]/40 text-[#0F7A7E]"><ArrowLeft size={18}/></button>
              <button onClick={()=>change(1)} className="inline-flex gap-2 items-center rounded-xl bg-[#0F7A7E] text-white font-semibold text-sm px-4 py-3 hover:bg-[#0b666a]">{index===modules.length-1?"Volver al inicio":"Siguiente pantalla"} <ArrowRight size={18}/></button>
            </div>
          </div>
          <div className="order-1 lg:order-2 min-w-0">
            <div className="flex justify-center mb-3"><AppearanceSwitch label="Apariencia del recorrido" /></div>
            <button aria-label={"Ampliar "+alt} aria-haspopup="dialog" onClick={()=>zoom.current?.showModal()} className="block w-full relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 cursor-zoom-in">
              <img src={src} alt={alt} width={960} height={720} className="w-full h-auto" loading="lazy"/>

            </button>
            <button onClick={()=>zoom.current?.showModal()} className="mx-auto mt-4 flex items-center justify-center gap-2 text-xs text-[#0F7A7E] hover:underline"><Expand size={15}/> Ampliar captura · Datos privados ocultos</button>
          </div>
        </div>
        <dialog ref={zoom} aria-label={alt} onClick={e=>{if(e.target===e.currentTarget) zoom.current?.close()}} className="m-auto w-[96vw] max-w-[1000px] max-h-[95dvh] rounded-2xl backdrop:bg-black/65">
          <div className="flex items-center justify-between px-4 py-2"><strong>{label}</strong><button onClick={()=>zoom.current?.close()} className="p-2" aria-label="Cerrar imagen"><X/></button></div>
          <div className="overflow-auto"><img width={960} height={720} src={src} loading="lazy" alt={alt} className="w-full min-w-[720px] h-auto"/></div>
        </dialog>
      </div>
    </section>
  </>
}
