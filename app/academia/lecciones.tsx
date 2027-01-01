"use client"
import { useState, useEffect, useRef } from "react"
import { ArrowRight, ArrowUpRight, CircleCheck, GraduationCap, Link2, Package, Play, Ruler, RotateCcw, Weight } from "lucide-react"
import { Profe } from "./profe"
import { Ligas } from "./ligas"
import Link from "next/link"
import { DashboardLink } from "@/components/dashboard-link"

const steps = [
  "Confirmé que el servicio acepta los perfumes en mi ruta.",
  "Protegí cada frasco por separado.",
  "Separé los frascos para que no se toquen.",
  "Rellené los huecos para que nada se mueva.",
]
const topics = [
  {id: "perfumes", name: "Empacar perfumes", icon: Package, title: "¿Varios perfumes en una sola caja?"},
  {id: "medidas", name: "Medir mi caja", icon: Ruler, title: "Mismo peso, ¿mismo costo?"},
  {id: "peso", name: "Pesar mi paquete", icon: Weight, title: "¿Qué peso pongo en la guía?"},
  {id: "ligas", name: "Ligas de guías", icon: Link2, title: "¿Una liga por pedido o la misma para varios?"},
]
const cta = "inline-flex justify-center items-center gap-2 rounded-xl bg-[#0F7A7E] hover:bg-[#085e62] px-5 py-3 text-white font-semibold text-sm"
const subtle = "text-sm font-semibold text-[#096567] inline-flex items-center gap-2 hover:underline"

function Player({topic}:{topic:typeof topics[number]}) {
  const video = useRef<HTMLVideoElement>(null)
  const [started,start] = useState(false)
  const [failed,fail] = useState(false)
  return <div className="relative mx-auto w-full max-w-[235px] sm:max-w-[286px] aspect-[9/16] rounded-[22px] overflow-hidden bg-[#dcf3ed] shadow-md">
    <video ref={video} aria-label={topic.title} playsInline controls={started} preload="none" poster={'/academia/'+topic.id+'.webp'} className="h-full w-full object-contain"
      onError={()=>fail(true)} onPlay={()=>start(true)} onEnded={()=>{start(false);video.current?.load()}} src={'/academia/'+topic.id+'.mp4'}/>
    {failed ? <p className="absolute inset-x-3 bottom-4 rounded-xl bg-white p-3 text-sm">El video no cargó. Puedes seguir con la práctica.</p> :
      !started && <button type="button" className="absolute inset-0 flex items-end justify-center pb-[9%] group" onClick={()=>video.current?.play().catch(()=>start(true))} aria-label={'Reproducir '+topic.name}>
        <span className="flex items-center rounded-full gap-2 bg-[#083f42] group-hover:bg-[#0F7A7E] text-white text-sm font-semibold py-3 px-5"><Play size={15} fill="currentColor"/> Ver video</span>
      </button>}
  </div>
}

function Medidas(){
  const [dims,setDims] = useState(["20","15","10"])
  const valid = dims.every(v=>Number(v)>=0.1 && Number(v)<=999)
  const volume = valid ? dims.reduce((a,v)=>a*Number(v),1) : 0
  return <>
    <p className="text-slate-600 mt-2">Si dos paquetes pesan un kilo, el más grande puede costar más por el espacio que ocupa. Compara las cajas o escribe tus medidas exteriores.</p>
    <div className="flex gap-2 mt-4">
    {[["20","15","10"],["40","30","20"]].map((example,i)=><button key={i} aria-pressed={example.join()===dims.join()} onClick={()=>setDims(example)}
      className="rounded-lg border px-3 py-2 text-sm font-medium aria-pressed:border-[#0F7A7E] aria-pressed:bg-[#e4f6f2] aria-pressed:text-[#065c60]">{i?"Caja grande":"Caja chica"}</button>)}
    </div>
    <div className="grid grid-cols-3 gap-2 my-4">
      {["Largo","Ancho","Alto"].map((label,i)=><label className="text-xs sm:text-sm text-slate-700" key={label}>{label} (cm)
        <input className="mt-1 block w-full rounded-lg border border-slate-300 p-2 text-base" type="number" min="0.1" max="999" step="any" inputMode="decimal" value={dims[i]} onChange={e=>setDims(dims.map((v,j)=>j===i?e.target.value:v))}/>
      </label>)}
    </div>
    <div className="rounded-xl bg-[#eff9f7] p-4 text-[#075f62]">
      <output aria-live="polite" className="font-bold text-xl">{valid ? volume.toLocaleString("es-MX",{maximumFractionDigits:3})+" cm³":"Usa medidas de 0.1 a 999 cm."}</output>
      {valid && <div className="mt-2 space-y-2 text-sm">
        {[[3000,"Caja chica"],[volume,"Tu caja"]].map(([v,label])=><div className="flex gap-2 items-center" key={label}><span className="w-20">{label}</span><div className="flex-1"><div className="h-2 rounded-full bg-[#0F7A7E] first:min-w-px" style={{width:100*Number(v)/Math.max(3000,volume)+'%',background:label==="Tu caja"?"#0F7A7E":"#F7A23B"}}/></div></div>)}
        <p>{volume===24000?"Tu caja ocupa 8 veces el espacio de la chica.":"Volumen = largo × ancho × alto."}</p>
      </div>}
    </div>
    <p className="my-4 text-sm text-slate-600">Cada servicio calcula el peso volumétrico con sus propias reglas. Para conocer la tarifa, cotiza con las medidas y ambos códigos postales. Captura el peso en kilos enteros, con un mínimo de 1 kg. Si hay fracción, redondea hacia arriba.</p>
    <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-up" target="_blank" rel="noopener noreferrer" className={cta}>Crear cuenta para cotizar <ArrowUpRight size={17}/></DashboardLink>
  </>
}

function Peso({measure}:{measure:()=>void}) {
  const [answer, setAnswer] = useState("")
  const correct = answer === "2 kg"
  return <>
    <p className="text-slate-600 mt-2">La sudadera pesa 800 g. La caja y el relleno suman 300 g. ¿Qué peso capturas en Guías Digitales MX?</p>
    <div className="grid grid-cols-3 gap-2 my-4" role="group" aria-label="Elige el peso del paquete">
      {["1 kg","1.1 kg","2 kg"].map(value=><button key={value} aria-pressed={answer===value} onClick={()=>setAnswer(value)}
        className="rounded-xl border border-[#b3d8d4] py-3 font-semibold hover:bg-[#eff9f7] aria-pressed:bg-[#0F7A7E] aria-pressed:text-white">{value}</button>)}
    </div>
    <div className="rounded-xl bg-[#eff9f7] p-4 text-[#075f62]" role="status">
      <p className="font-bold">{correct ? "¡Eso! Captura 2 kg" : answer==="1 kg" ? "Faltan 100 gramos" : answer ? "Ese es el peso real" : "Tip de Freyja"}</p>
      <p className="mt-1 text-sm">{answer ? "800 g + 300 g = 1.1 kg. En la plataforma captura 2 kg. Si pesa 2 kg exactos, también captura 2 kg." : "Pesa la caja cerrada. Captura kilos enteros, mínimo 1 kg. Si hay fracción, redondea hacia arriba."}</p>
    </div>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <button className={cta} onClick={measure}>Revisar medidas <ArrowRight size={17}/></button>
      {answer && <button className={subtle} onClick={()=>setAnswer("")}><RotateCcw size={15}/> Reintentar</button>}
    </div>
  </>
}

export default function Lecciones(){
  const [index,select] = useState(0)
  const [done,check] = useState<boolean[]>(steps.map(()=>false))
  const count = done.filter(Boolean).length
  const topic = topics[index]
  const tabs = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const sync = ()=>select(Math.max(0,topics.findIndex(t=>t.id===location.hash.slice(1))))
    sync()
    window.addEventListener("hashchange",sync)
    return ()=>window.removeEventListener("hashchange",sync)
  },[])
  function choose(i:number){
    if(i===index)return
    select(i)
    location.hash=topics[i].id
    if ((tabs.current?.getBoundingClientRect().top ?? 100) < 68) tabs.current?.scrollIntoView({block:"start"})
    tabs.current?.querySelectorAll("button")[i]?.focus({preventScroll:true})
  }
  return <main className="bg-gradient-to-b from-[#edfaf7] via-white to-white text-[#0B0A16]">
    <div className="mx-auto max-w-5xl px-4 pt-6 sm:pt-9 pb-14">
      <div className="flex items-center justify-between gap-2 sm:px-6">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-[#0F7476]"><GraduationCap size={21}/> Academia GDMX</p>
          <h1 className="text-[28px] sm:text-5xl font-bold leading-tight tracking-tight mt-2">Prepara tu envío <span className="text-[#0F7A7E]">con Freyja</span></h1>
          <p className="text-slate-600 mt-2 hidden sm:block">Elige una lección, mira el video y practica con tu paquete.</p>
        </div>
        <Profe lesson={index}/>
      </div>
      <div ref={tabs} role="group" aria-label="Lecciones" className="mt-5 mb-4 grid grid-cols-2 md:grid-cols-4 gap-2 scroll-mt-20">
        {topics.map(({name,icon:Icon},i)=><button key={name} onClick={()=>choose(i)} aria-pressed={index===i}
          className="inline-flex items-center justify-center gap-2 rounded-2xl sm:rounded-full border border-[#b3d8d4] px-1 py-3 text-sm lg:text-base font-semibold bg-white aria-pressed:bg-[#0F7A7E] aria-pressed:text-white aria-pressed:border-[#0F7A7E]"><Icon size={17} className="hidden sm:block"/>{name}</button>)}
      </div>
      <section aria-label={topic.name} className="rounded-3xl bg-white p-4 sm:p-7 md:p-9 shadow-[0_15px_60px_rgba(6,95,97,0.09)] border border-[#dbedeb] grid items-center gap-6 md:gap-9 md:grid-cols-[33%_1fr]">
        <Player key={topic.id} topic={topic}/>
        <div>
          <p className="text-xs font-bold tracking-widest text-[#0F7476]">FREYJA RESUELVE　/　{["EMPAQUE","MEDIDAS","PESO REAL","LIGAS DE GUÍAS"][index]}</p>
          <h2 className="font-bold text-2xl lg:text-3xl tracking-tight mt-2">{topic.title}</h2>
          {topic.id==="ligas"?<Ligas/>:index===2?<Peso measure={()=>choose(1)}/>:index===1?<Medidas/>:<>
            <p className="text-slate-600 mt-2">Antes de cerrar la caja, marca lo que ya revisaste.</p>
            <div className="my-4 divide-y divide-slate-100">
              {steps.map((step,i)=><label className="flex items-start gap-3 py-3 cursor-pointer text-[15px]" key={step}>
                <input type="checkbox" className="mt-0.5 accent-[#0F7A7E] w-5 h-5 shrink-0" checked={done[i]} onChange={()=>check(done.map((v,j)=>i===j?!v:v))}/>{step}
              </label>)}
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <output aria-live="polite" className="text-[#076669] font-semibold inline-flex items-center gap-1">{count===4?<><CircleCheck size={17}/> ¡Lista para medir!</>:count+" de 4 puntos revisados"}</output>
              <button onClick={()=>check(steps.map(()=>false))} className="flex gap-1 items-center text-slate-600"><RotateCcw size={14}/> Reiniciar</button>
            </div>
            <div className="rounded-full bg-slate-100 h-2 mt-2 mb-6 overflow-hidden"><div className="bg-[#0F7A7E] h-full" style={{width:count*25+"%"}}/></div>
            <div className="flex items-center flex-wrap gap-4"><button className={cta} onClick={()=>choose(1)}>Medir mi caja <ArrowRight size={17}/></button>
              <Link className={subtle} href="/blog/como-empacar-perfumes">Ver guía de empaque <ArrowUpRight size={16}/></Link></div>
          </>}
        </div>
      </section>
    </div>
  </main>
}
