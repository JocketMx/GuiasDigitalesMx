import Link from "next/link"
import type { BlogPost } from "@/lib/blog-data"

export function PortadaPerfumeria({ post, principal = false }: { post: BlogPost; principal?: boolean }) {
  return (
    <img
      src={post.image}
      srcSet={post.image.replace(".webp", "-800.webp") + " 800w, " + post.image + " 1600w"}
      sizes={principal ? "(max-width: 896px) 100vw, 832px" : "(max-width: 767px) 100vw, 50vw"}
      width={1600}
      height={900}
      loading={principal ? "eager" : "lazy"}
      alt={principal ? post.imageAlt : ""}
      className="block h-auto w-full"
    />
  )
}

export function TarjetaPerfumeria({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#0F7A7E]/20 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:ring-2 focus-visible:ring-teal-700"
    >
      <PortadaPerfumeria post={post} />
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <p className="text-sm font-semibold text-[#08686a]">Freyja te guía · Perfumería · {post.readTime}</p>
        <h3 className="text-xl font-bold leading-tight text-slate-900">{post.title}</h3>
        <p className="text-base text-slate-700">{post.excerpt}</p>
        <span className="mt-auto pt-1 font-semibold text-[#08686a] group-hover:underline">Leer artículo →</span>
      </div>
    </Link>
  )
}
