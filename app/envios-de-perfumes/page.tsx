import type { Metadata } from "next"
import Wholesale from "@/components/wholesale"
import { DashboardLink } from "@/components/dashboard-link"
import Consulta from "./consulta"
import "./perfumeria.css"

const title = "Envíos de perfumes en México | Guías Digitales MX y PAMEX"
const description = "Consulta opciones de envío para perfumes, seguro contra robo y extravío y recolección para tu negocio. Atención a vendedores de PAMEX y perfumerías en México."
const url = "/envios-de-perfumes"
export const metadata: Metadata = {
  title, description, keywords: null, alternates: { canonical: url },
  openGraph: { title, description, url, locale: "es_MX", type: "website", images: ["/opengraph-image.png"] },
  twitter: { title, description, card: "summary_large_image", images: ["/opengraph-image.png"] },
}

export default function Perfumeria() {
  return (
    <main className="perfumeria">
      <header>
        <div className="pair">
          <a href="/">
          <img src="/images/clients/gdmx-pamex.png" alt="Guías Digitales MX" /></a><span>×</span>
          <img src="/images/clients/pamex-174.webp" width="174" height="174" style={{height:"auto"}} alt="Perfume Adictos México" />
        </div>
        <nav>
          <a href="#seguro">Seguro de envío</a>
          <a href="#consulta">Pedir asesoría ↗</a>
        </nav>
      </header>
      <div className="sky">
        <div className="portada">
          <div className="hero">
            <small>Alianza con Perfume Adictos México</small>
            <h1>¿Vendes perfumes?<br /><em>Cotiza el envío y protege tu pedido.</em></h1>
            <p className="lead">Tenemos 12 años de experiencia enviando perfumes en México. Cotiza tu envío, consulta el seguro contra robo y extravío y solicita recolección en tu negocio.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-up" className="cta">Crear cuenta para cotizar →</DashboardLink>
              <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-in">Ya tengo cuenta</DashboardLink>
            </div>
            <p className="tiny">Antes de generar tu guía, <a href="#consulta">confirma que el servicio acepte tu producto y ruta</a>.</p>
            <Wholesale perfumes />
          </div>
          <div className="card">
            <div className="row">
              <img src="/images/freyja/paquete.webp" alt="Freyja con tu pedido" />
              <div>
                <small>Freyja te ayuda</small>
                <h2>Ten estos datos a la mano</h2>
              </div>
            </div>
            <div className="line"><b>01</b>
              <div>
                <strong>Producto y presentación</strong>
                <p>Indica si es una botella, una muestra o un set. Incluye cuántas piezas son y el contenido de cada una.</p>
              </div>
            </div>
            <div className="line"><b>02</b>
              <div>
                <strong>Origen y destino</strong>
                <p>Empieza con los dos códigos postales. Guarda las direcciones completas para tu guía.</p>
              </div>
            </div>
            <div className="line"><b>03</b>
              <div>
                <strong>Valor y dimensiones</strong>
                <p>Prepara el valor comprobable del pedido, el peso y las medidas de la caja cerrada.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="brand">
        <img src="/images/clients/framora.jpg" alt="FRAMORA" />
        <div>
          <small>Clientes de Guías Digitales MX</small><h3>FRAMORA envía con nosotros</h3>
          <p>De la venta por Instagram a la entrega del pedido, acompañamos a negocios de perfumería como FRAMORA.</p>
        </div>
      </section>
      <div className="deep" id="seguro">
        <section>
          <small>Transporte y seguro para perfumes</small>
          <h2>¿Qué protege el seguro de tu envío?</h2>
          <p>Para envíos de perfumería elegibles puedes contratar cobertura contra robo y extravío. Los daños por embalaje inadecuado quedan fuera de la cobertura.</p>
          <div className="cols">
            <div><b>Transporte autorizado</b>
              <p>Tenemos acuerdos con las paqueterías con las que trabajamos para el manejo de mercancías peligrosas. Antes de emitir tu guía, revisamos la presentación, la cantidad y la ruta para confirmar qué servicio admite tu pedido.</p>
            </div>
            <div><b>Seguro para tu pedido</b>
              <p>Compártenos el valor comprobable de la mercancía. Antes de contratar, confirma el monto cubierto y las condiciones para tu producto. Si te preocupa una rotura o un derrame, consúltalo por separado.</p>
            </div>
            <div><b>Recolección en tu negocio</b>
              <p>¿Tienes varios pedidos listos? Dinos desde qué código postal salen y cuántas cajas son. Te ayudamos a revisar la disponibilidad de recolección para tu dirección y servicio.</p>
            </div>
          </div>
        </section>
      </div>
      <Consulta />
      <section className="contact">
        <details>
          <summary>¿Puedo enviar muestras o decants?</summary>
          <p>Indica si el frasco es original o reenvasado, los mililitros por pieza y la cantidad. Te ayudamos a revisar por separado la aceptación del envío y la disponibilidad del seguro para esa presentación.</p>
        </details>
        <details>
          <summary>¿Cómo reporto un robo o extravío?</summary>
          <p>Abre las acciones de tu guía en el historial y elige Generar Incidencia. Conserva el folio y el comprobante de valor. Consulta enseguida con el equipo los plazos y los documentos para tu reporte.</p>
        </details>
        <details>
          <summary>¿Qué beneficios tengo si pertenezco a PAMEX?</summary>
          <p>Menciona tu membresía para que el equipo te indique cómo acreditarla y qué condiciones de la alianza aplican a tu cuenta.</p>
        </details>
        <details>
          <summary>¿Puedo enviar cosméticos o skincare junto con perfumes?</summary>
          <p>Indica cada producto y su presentación al solicitar asesoría. Confirma con el equipo si el servicio admite la combinación y qué cobertura aplica a cada artículo.</p>
        </details>
        <details>
          <summary>¿Ya puedo comprar mi guía?</summary>
          <p>Primero confirma la aceptación del contenido y las condiciones de transporte y cobertura. Después entra al cotizador con el peso, las medidas y los dos códigos postales.</p>
        </details>
      </section>
      <section className="pb-6">
        <h2>Freyja te guía</h2>
        <div className="mb-6 flex flex-wrap gap-5 font-semibold text-teal-800 underline underline-offset-4">
          <a href="/blog/como-enviar-perfumes-en-mexico">Cómo cotizar un envío de perfumes</a>
          <a href="/blog/como-empacar-perfumes">Cómo empacar frascos de vidrio</a>
        </div>
      </section>
      <section className="registro flex flex-wrap gap-5">
        <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-up">Crear cuenta para cotizar →</DashboardLink>
        <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-in">Ya tengo cuenta</DashboardLink>
        <a href="/">Volver a Guías Digitales MX</a>
      </section>
      <footer>
        <strong>Tú encárgate de vender, nosotros de la logística</strong>
      </footer>
    </main>
  )
}
