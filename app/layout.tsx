import { CampaignProvider } from "@/components/dashboard-link"
import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { OrganizationSchema, LocalBusinessSchema, WebSiteSchema } from "@/lib/schema-components"

export const metadata: Metadata = {
  metadataBase: new URL("https://guiasdigitales.mx"),
  title: "Guías Digitales MX | Cotiza y crea guías de envío",
  description: "Compara tarifas de DHL, FedEx, Estafeta y UPS en México. Crea guías de envío sin renta mensual y solicita precios por volumen para tu negocio.",
  keywords: [
    "guias digitales",
    "guias de envio",
    "guias prepagadas",
    "guias DHL",
    "guias FedEx",
    "guias UPS",
    "guias Estafeta",
    "guias baratas Mexico",
    "guias de envio baratas",
    "guias prepagadas DHL baratas",
    "guias prepagadas FedEx",
    "guias prepagadas Estafeta",
    "cotizar envio Mexico",
    "paqueteria barata Mexico",
    "plataforma envios Mexico",
    "envios baratos para negocios",
    "guias de paqueteria",
    "generar guia de envio",
    "envios DHL baratos",
    "envios FedEx baratos",
    "envios UPS Mexico",
    "logistica ecommerce Mexico",
    "GDMX Logistics",
    "Guías Digitales MX",
  ].join(", "),
  alternates: { canonical: "/" },
  authors: [{ name: "GDMX Logistics", url: "https://guiasdigitales.mx" }],
  openGraph: {
    title: "Guías Digitales MX | Cotiza y crea guías de envío",
    description: "Compara tarifas de DHL, FedEx, Estafeta y UPS en México. Crea guías de envío sin renta mensual y solicita precios por volumen para tu negocio.",
    siteName: "Guías Digitales MX",
    url: "https://guiasdigitales.mx",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Guías Digitales MX — Plataforma de guías de envío baratas en México",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guías Digitales MX | Cotiza y crea guías de envío",
    description: "Compara tarifas de DHL, FedEx, Estafeta y UPS en México. Crea guías de envío sin renta mensual y solicita precios por volumen para tu negocio.",
    images: ["/opengraph-image.png"],
    site: "@guiasdigitalesmx",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    // Add Google Search Console / Bing verification tokens here when available
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <WebSiteSchema />
        <OrganizationSchema />
        <LocalBusinessSchema />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0F7A7E" />
      </head>
      <body><CampaignProvider>{children}</CampaignProvider></body>
    </html>
  )
}
