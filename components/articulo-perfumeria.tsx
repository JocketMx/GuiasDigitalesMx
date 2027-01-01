import { PortadaPerfumeria } from "./portada-perfumeria"
import Link from "next/link"
import type { BlogPost } from "@/lib/blog-data"
import { DashboardLink } from "./dashboard-link"

// Sólo enlaces internos del blog y referencias de DHL aprobadas por el equipo.
function inline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!match) return part
    const [, label, href] = match
    const style = "font-semibold text-[#07686b] underline underline-offset-4"
    if (href.startsWith("https://www.dhl.com/")) {
      return <a key={index} className={style} href={href} rel="noopener noreferrer" target="_blank">{label}</a>
    }
    if (!/^\/(blog\/|envios-de-perfumes)/.test(href)) return label
    return <Link key={index} className={style} href={href}>{label}</Link>
  })
}

export default function ArticuloPerfumeria({ post }: { post: BlogPost }) {
  const packing = post.id === "como-empacar-perfumes"
  return (
    <article className="mx-auto max-w-4xl px-5 py-8 text-[#162f39] sm:px-8">
      <Link className="font-semibold text-[#07686b] hover:underline" href="/blog">← Volver al blog</Link>
      <header className="mt-6 overflow-hidden rounded-3xl bg-[#084e50] text-white">
        <PortadaPerfumeria post={post} principal />
        <div className="p-6 sm:px-9 sm:py-7">
          <p className="text-sm font-semibold text-teal-100">Freyja te guía · Perfumería · {post.readTime}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
        </div>
      </header>
      <div className="mx-auto max-w-2xl space-y-5 py-7 text-lg leading-relaxed">
        {post.content.split("\n\n").map((block, i) => {
          if (block.startsWith("## ")) return <h2 key={i} className="pt-4 text-2xl font-bold tracking-tight">{block.slice(3)}</h2>
          if (block.startsWith("- ")) {
            const items = block.split("\n").map(item => item.slice(2))
            if (!packing) return <ul key={i} className="list-disc space-y-3 pl-6 marker:text-teal-700">{items.map(item => <li key={item}>{item}</li>)}</ul>
            return (
              <fieldset key={i} className="rounded-2xl bg-teal-50 p-5">
                <legend className="sr-only">Revisión del paquete</legend>
                {items.map(item => (
                  <label key={item} className="flex cursor-pointer items-start gap-3 py-2">
                    <input type="checkbox" className="peer mt-1 size-5 shrink-0 accent-teal-800" />
                    <span className="peer-checked:line-through">{item}</span>
                  </label>
                ))}
              </fieldset>
            )
          }
          if (block.endsWith("](/envios-de-perfumes)")) return (
            <div key={i} className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
              <h2 className="text-xl font-bold">¿Ya tienes el peso y las medidas?</h2>
              <p className="my-3 text-base">Confirma la aceptación del producto y la ruta antes de generar tu guía.</p>
              <DashboardLink className="inline-block rounded-xl bg-[#07686b] px-5 py-3 font-semibold text-white" href="https://dashboard.guiasdigitales.mx/sign-up">Crear cuenta para cotizar →</DashboardLink>
              <div className="mt-4 flex flex-wrap gap-4 text-base">
                <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-in" className="underline">Ya tengo cuenta</DashboardLink>
                {inline(block)}
              </div>
            </div>
          )
          return <p className={block.startsWith("Lectura") ? "text-sm text-slate-600" : ""} key={i}>{inline(block)}</p>
        })}
        <Link className="block rounded-xl bg-[#edf9f6] p-4 text-base font-semibold text-[#07686b]" href={packing ? "/academia#perfumes" : "/academia#medidas"}>
          {packing ? "Revisar mi empaque con Freyja" : "Practicar con las medidas de mi caja"} →
        </Link>
        <Link className="block border-t pt-5 font-semibold text-[#07686b]" href={packing ? "/blog/como-enviar-perfumes-en-mexico" : "/blog/como-empacar-perfumes"}>
          {packing ? "Cómo cotizar el envío de tus perfumes" : "Cómo empacar perfumes de vidrio"} →
        </Link>
      </div>
    </article>
  )
}
