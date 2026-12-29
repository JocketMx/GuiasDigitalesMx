"use client"

import { useState } from "react"
import { whatsappUrl, supportPhone } from "@/lib/contact"
import { consulta, productos, type Producto } from "@/lib/consulta-perfumes"

export default function Consulta() {
  const [producto, setProducto] = useState<Producto>("perfumes")
  const [socio, setSocio] = useState(false)
  const [recoger, setRecoger] = useState(false)
  const texto = consulta(producto, socio, recoger)
  return (
    <section id="consulta">
      <small>Atención personalizada</small>
      <h2>Prepara tu consulta por WhatsApp</h2>
      <p>Elige tu producto y revisa el mensaje. Puedes consultar aunque no formes parte de PAMEX.</p>
      <fieldset>
        <legend>¿Qué vas a enviar?</legend>
        <div className="chips">
          {(Object.keys(productos) as Producto[]).map(key => (
            <label key={key}>
              <input type="radio" name="producto" value={key} checked={producto === key}
                onChange={() => setProducto(key)} />
              <span>{productos[key][0]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label><input type="checkbox" checked={socio} onChange={e => setSocio(e.target.checked)} /> Pertenezco a PAMEX</label>
      <label className="block mt-3"><input type="checkbox" checked={recoger} onChange={e => setRecoger(e.target.checked)} /> Quiero solicitar recolección en mi negocio</label>
      <div className="draft">
        <strong>Tu mensaje para Guías Digitales MX</strong>
        <p aria-live="polite">{texto}</p>
      </div>
      <a className="cta" href={whatsappUrl + "?text=" + encodeURIComponent(texto)} target="_blank"
        rel="noopener noreferrer">Consultar por WhatsApp →</a>
      <p className="tiny">{supportPhone} · Lunes a viernes de 9:30 a. m. a 7:30 p. m. (hora de Guadalajara). Completa los datos de tu pedido en privado antes de enviar el mensaje.</p>
    </section>
  )
}
