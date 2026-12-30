import Link from "next/link"
import { ArrowRight, GraduationCap } from "lucide-react"

export default function AcademiaBanner() {
  return <section id="academia" aria-labelledby="academia-title" className="mx-auto max-w-6xl px-4 py-10 scroll-mt-16">
    <div className="relative isolate overflow-hidden rounded-3xl border border-[#bce3da] bg-gradient-to-r from-[#e1f8ef] via-[#f2fbf9] to-[#fffaeb] px-6 py-7 sm:px-10 md:flex items-center gap-7 text-center md:text-left">
      <div aria-hidden className="absolute -left-12 top-0 -z-10 h-64 w-64 rounded-full border-[30px] border-white/50"/>
      <img src="/academia/profe.webp" alt="Freyja Profe" width="384" height="384" loading="lazy" className="mx-auto w-32 md:w-44 -mb-1 md:-my-3"/>
      <div className="flex-1">
        <p className="flex items-center justify-center md:justify-start gap-2 text-sm font-bold text-[#0F7476]"><GraduationCap size={21}/> Academia GDMX</p>
        <h2 id="academia-title" className="mt-2 text-3xl font-bold tracking-tight text-[#0B0A16] sm:text-4xl">Aprende a enviar con Freyja</h2>
        <p className="mx-auto md:mx-0 mt-3 max-w-lg text-slate-600">Aprende a proteger tus perfumes, medir la caja y pesar el paquete listo para enviar. Practica con Freyja antes de cotizar.</p>
      </div>
      <Link prefetch={false} href="/academia" className="mt-5 md:mt-0 inline-flex items-center gap-3 rounded-xl bg-[#0F7A7E] hover:bg-[#095e62] px-5 py-3 font-semibold text-white">Entrar a la Academia <ArrowRight size={18}/></Link>
    </div>
  </section>
}
