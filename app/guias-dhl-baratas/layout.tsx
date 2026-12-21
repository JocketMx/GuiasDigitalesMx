import type { Metadata } from "next"
import type { ReactNode } from "react"

const title = "Guías DHL en México | Guías Digitales MX"
const description = "Cotiza envíos con DHL, compara servicios y genera guías para tu negocio en México."
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/guias-dhl-baratas" },
  openGraph: { url: "/guias-dhl-baratas", title, description },
}

export default function DHLLayout({ children }: { children: ReactNode }) {
  return children
}
