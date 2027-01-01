"use client"

import { useState } from "react"
import { Play, RotateCcw } from "lucide-react"

const examples = [
  { name: "Un pedido", question: "Ana compró una sudadera. Quieres que solo pueda enviar una dirección. ¿Qué tipo de liga eliges?", tip: "Una liga de uso único se consume cuando Ana envía sus datos, aunque la orden siga pendiente de aprobación." },
  { name: "Tres pedidos", question: "Vendiste el mismo kit a tres personas. ¿Qué liga puedes compartir con las tres sin volver a configurar el paquete?", tip: "Con uso múltiple, comparte la misma liga por privado. Cada cliente llena su dirección sin registrarse y crea una orden independiente." },
]

export function Ligas() {
  const [scenario, select] = useState(1)
  const [answer, respond] = useState<number | null>(null)
  const item = examples[scenario]
  const choice = "flex-1 rounded-xl border border-[#b3d8d4] px-2 py-3 font-semibold aria-pressed:bg-[#0F7A7E] aria-pressed:text-white"
  return <>
    <div className="flex gap-2 my-4" role="group" aria-label="Elige un ejemplo">
      {examples.map(({name}, i) => <button key={name} aria-pressed={scenario === i}
        className="rounded-lg border px-3 py-2 text-sm font-medium aria-pressed:border-[#0F7A7E] aria-pressed:bg-[#e4f6f2] aria-pressed:text-[#065c60]"
        onClick={() => { select(i); respond(null) }}>{name}</button>)}
    </div>
    <p className="text-slate-700">{item.question}</p>
    <div className="flex gap-2 my-4" role="group" aria-label="Elige el tipo de liga">
      {["Uso único", "Uso múltiple"].map((label, i) => <button key={label} className={choice} aria-pressed={answer === i} onClick={() => respond(i)}>{label}</button>)}
    </div>
    <div className="rounded-xl bg-[#eff9f7] p-4 text-[#075f62]" role="status">
      <p className="font-bold">{answer === null ? "Pista de Freyja" : answer === scenario ? "¡Así es!" : "Inténtalo de nuevo"}</p>
      <p className="mt-1 text-sm">{answer === null ? "Piensa en cuántas direcciones necesitas recibir con la misma liga." : item.tip}</p>
    </div>
    <p className="mt-4 text-sm text-slate-600">En Guías y más → Ligas de guías → Crear liga, también puedes elegir aprobación previa para revisar cada orden. El envío se cobra a tu cuenta de vendedor.</p>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <a href="https://guiasdigitales.mx/tutoriales/ligas.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#0F7A7E] hover:bg-[#085e62] px-5 py-3 text-white font-semibold text-sm"><Play size={16}/>Ver tutorial completo</a>
      {answer !== null && <button className="text-sm text-[#096567] font-semibold inline-flex items-center gap-1" onClick={() => respond(null)}><RotateCcw size={15}/> Reintentar</button>}
    </div>
  </>
}
