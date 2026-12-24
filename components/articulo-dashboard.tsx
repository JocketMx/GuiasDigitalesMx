import type { BlogPost } from "@/lib/blog-data"
import { DashboardLink } from "./dashboard-link"
import { ArrowRight, Moon, Sun } from "lucide-react"
import { captures } from "./dashboard-appearance"
import { supportPhone, whatsappUrl } from "@/lib/contact"

function Pantalla({seccion, titulo}: {seccion:"cotizaciones" | "guias", titulo:string}) {
  return <figure className="my-6">
    {(["claro","oscuro"] as const).map(mode => <img key={mode} src={captures[seccion][mode]}
      alt={titulo + " en modo " + mode} loading="lazy"
      className={"vista-" + mode + " rounded-2xl shadow-sm border border-slate-200 w-full"}/>)}
    <figcaption className="mt-2 text-sm text-slate-600">{titulo} · Captura del dashboard con datos ocultos.</figcaption>
  </figure>
}

export default function ArticuloDashboard({post}:{post:BlogPost}) {
  const date = post.updated ?? post.date
  const bloques = post.content.trim().split("\n\n")
  return <article id="articulo-v3" className="text-[#0B0A16]">
    <style>{`
      #articulo-v3 .vista-oscuro, #articulo-v3:has(#v3-oscuro:checked) .vista-claro {display:none}
      #articulo-v3:has(#v3-oscuro:checked) .vista-oscuro {display:block}
      #articulo-v3 input:checked + span {background:#0F7A7E;color:white}
      #articulo-v3 input:focus-visible + span {outline:3px solid #f7a23b}
    `}</style>
    <header className="bg-gradient-to-br from-white via-[#0F7A7E]/5 to-[#59C5B3]/15">
      <div className="mx-auto max-w-5xl px-5 py-9 sm:py-14">
        <a href="/blog" className="font-semibold text-sm text-[#0b676b]">← Volver al blog</a>
        <div className="grid sm:grid-cols-[1fr_26%] gap-4 items-center mt-6">
          <div>
            <p className="text-sm font-semibold text-[#0b676b]">Guías Digitales MX · Tutorial</p>
            <h1 className="mt-3 text-4xl sm:text-5xl tracking-tight font-bold leading-tight">{post.title}</h1>
            <p className="mt-5 text-lg text-slate-700 leading-relaxed">{post.excerpt}</p>
            <p className="mt-4 text-sm text-slate-600">{post.author.name} · Actualizado el <time dateTime={date}>{new Date(date).toLocaleDateString("es-MX",{dateStyle:"long",timeZone:"UTC"})}</time> · {post.readTime} de lectura</p>
          </div>
          <img className="hidden sm:block w-full" width="240" height="240" src="/images/freyja/recorrido.webp" alt="Freyja te da la bienvenida al recorrido"/>
        </div>
      </div>
    </header>
    <div className="mx-auto max-w-3xl px-5 py-9 text-[1.08rem] leading-relaxed text-slate-700">
      <aside className="flex items-center gap-4 bg-orange-50 p-4 rounded-2xl">
        <img src="/images/freyja/saludo.webp" width="76" height="76" className="w-16 sm:w-20" alt="Freyja"/>
        <p><strong className="text-[#0B0A16]">¡Hola, soy Freyja! 🐾</strong><br/>Antes de empezar, ten a la mano los dos códigos postales, el peso en kilos y las tres medidas de la caja cerrada en centímetros.</p>
      </aside>
      <fieldset className="mt-7">
        <legend className="text-sm font-semibold">Elige cómo ver las capturas</legend>
        <div className="inline-flex rounded-full p-1 gap-1 bg-slate-100 mt-2">
        {(["claro","oscuro"] as const).map(mode=><label key={mode} className="cursor-pointer">
          <input id={"v3-"+mode} className="sr-only" type="radio" name="vista" value={mode} defaultChecked={mode==="claro"}/>
          <span className="rounded-full flex gap-2 items-center px-4 py-2 font-semibold text-sm">{mode==="claro"?<><Sun size={16}/>Claro</>:<><Moon size={16}/>Oscuro</>}</span>
        </label>)}</div>
      </fieldset>
      <p className="text-sm text-slate-600 mt-3">En tu perfil también puedes elegir Sistema para que el panel siga la apariencia de tu dispositivo.</p>
      {bloques.map((bloque,i)=>{
        const [titulo,...texto]=bloque.split("\n")
        return <section key={titulo} className="mt-9">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0b676b]">{titulo}</h2>
          {texto.map(linea=><p key={linea} className="mt-4">{linea}</p>)}
          {i===0 && <Pantalla seccion="cotizaciones" titulo="Cotizador y validación de zona"/>}
          {i===3 && <Pantalla seccion="guias" titulo="Historial de guías"/>}
        </section>
      })}
      <aside className="bg-[#0F7A7E]/5 border border-teal-100 p-5 rounded-2xl mt-8">
        <div className="flex items-center gap-4">
          <img width="84" height="84" src="/images/freyja/paquete.webp" alt="Freyja con tu pedido"/>
          <h2 className="text-2xl font-bold tracking-tight text-[#0B0A16]">¿Listo para cotizar tu próximo pedido?</h2>
        </div>
        <p className="mt-3">Crear tu cuenta no tiene renta mensual. Cada envío tiene costo.</p>
        <div className="flex flex-wrap items-center gap-4 mt-5">
          <DashboardLink className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0F7A7E] text-white text-base font-bold" href="https://dashboard.guiasdigitales.mx/sign-up">Crear cuenta para cotizar <ArrowRight size={17}/></DashboardLink>
          <DashboardLink className="font-semibold text-[#0b676b] underline" href="https://dashboard.guiasdigitales.mx/sign-in">Ya tengo cuenta</DashboardLink>
        </div>
        <a className="block mt-5 text-[#0b676b] underline" href="/#recorrido">Explora las 10 pantallas con Freyja</a>
      </aside>
      <p className="mt-7 text-base">¿Te quedó alguna duda? Escríbenos por <a className="text-[#0b676b] underline" href={whatsappUrl}>WhatsApp al {supportPhone}</a>. Te atendemos de lunes a viernes de 9:30 a. m. a 7:30 p. m., hora del centro de México.</p>
      <p className="mt-7 font-semibold text-[#0b676b]">Tú encárgate de vender, nosotros de la logística.</p>
    </div>
  </article>
}
