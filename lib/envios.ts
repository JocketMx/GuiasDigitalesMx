export const envios = {
  dhl: {
    slug: "guias-dhl-baratas", nombre: "Guías DHL", titulo: "Guías DHL en México | Cotiza y compara envíos",
    acento: "para tu negocio", tema: "Entrega con fecha límite",
    descripcion: "Cotiza tu envío con DHL y compara el precio y la entrega estimada con otras opciones disponibles para tu ruta en México.",
    tip: "¿Tu cliente lo necesita el viernes? Antes de prometer la fecha, revisa cuándo puedes entregar el paquete a la paquetería.",
    lista: ["Códigos postales de origen y destino", "Peso y medidas de la caja cerrada", "Fecha en que tu cliente necesita el pedido"],
    caso: "¿Vale la pena pagar por una entrega más rápida?",
    ejemplo: "Si vendiste un regalo para el fin de semana, empieza por la fecha. Descarta las opciones que llegarían después y compara el costo de las que sí te sirven.",
    pasos: [
      ["Cotiza la misma caja", "En el cotizador, usa los mismos códigos postales, kilos y centímetros para comparar las opciones en igualdad de condiciones."],
      ["Revisa el plazo", "Si aparece DHL, revisa el servicio y la fecha estimada. Considera también cuánto tardas en preparar el pedido."],
      ["Genera tu guía", "Confirma la dirección y el importe. Después de generar la guía, descarga la etiqueta y comparte el rastreo con tu cliente."]
    ],
    preguntas: [
      ["¿Cómo encuentro guías DHL baratas?", "Compara las tarifas disponibles para tu ruta y elige la que cumpla el plazo de tu cliente. Si cambias el empaque, vuelve a medirlo y cotiza de nuevo."],
      ["¿Cuánto cuesta enviar una caja de un kilo por DHL?", "El peso por sí solo no basta. También necesitas el largo, ancho y alto de la caja y los dos códigos postales. El precio se consulta dentro de tu cuenta."],
      ["¿Qué hago si DHL no aparece?", "Verifica ambos códigos postales, el peso y las medidas. Si los datos son correctos, revisa qué otras paqueterías ofrecen servicio para ese envío."]
    ]
  },
  estafeta: {
    slug: "guias-estafeta-baratas", nombre: "Guías Estafeta", titulo: "Guías Estafeta en México | Revisa tu ruta y cotiza",
    acento: "para envíos en México", tema: "Cobertura por código postal",
    descripcion: "Revisa si Estafeta aparece para tu ruta. Compara las opciones de envío antes de cobrarle el flete a tu cliente.",
    tip: "¿Te dieron solo el nombre de la colonia? Pide el código postal de cinco dígitos y conserva el cero inicial cuando lo tenga.",
    lista: ["Código postal desde donde despachas", "Código postal y colonia de entrega", "Peso en kg y medidas exteriores en cm"],
    caso: "¿Tu cliente cambió la dirección?",
    ejemplo: "Una venta que iba a una oficina ahora va a casa del cliente. Aunque ambas estén en la misma ciudad, cambia el código postal en el cotizador antes de confirmar el precio.",
    pasos: [
      ["Confirma el destino", "Pide por privado el código postal, la colonia y el municipio. Comprueba que correspondan a la misma dirección."],
      ["Busca Estafeta", "Captura los códigos de origen y destino, el peso y las medidas. Revisa si hay servicio de Estafeta para ese paquete."],
      ["Verifica antes de emitir", "Compara el costo y el plazo. Revisa calle, números exterior e interior y datos del destinatario antes de generar la guía."]
    ],
    preguntas: [
      ["¿Cómo puedo cotizar con Estafeta sin la dirección completa?", "Para empezar la cotización ten a la mano ambos códigos postales, peso y dimensiones. Confirma la dirección completa antes de emitir la guía."],
      ["¿Por qué no me aparece Estafeta?", "Revisa que los códigos tengan cinco dígitos y que las medidas estén en centímetros. Las opciones pueden variar según la ruta y el paquete."],
      ["¿Puedo usar la cotización de un pedido anterior?", "Vuelve a cotizar con los datos del pedido actual. Comparar la misma ruta con la caja correcta te ayuda a encontrar una opción económica."]
    ]
  },
  fedex: {
    slug: "guias-fedex-baratas", nombre: "Guías FedEx", titulo: "Guías FedEx en México | Mide tu paquete y cotiza",
    acento: "para tus paquetes", tema: "Peso y dimensiones",
    descripcion: "Prepara tu caja, cotiza con FedEx y compara el costo de envío según el peso, las medidas y la ruta en México.",
    tip: "Pesa la caja con el producto, el relleno y la cinta. Si una parte sobresale, mide hasta el punto más alejado.",
    lista: ["Largo, ancho y alto exteriores en cm", "Peso total del paquete en kg", "Códigos postales de salida y llegada"],
    caso: "Dos cajas del mismo peso pueden costar distinto",
    ejemplo: "Una caja de 40 × 30 × 20 cm ocupa 24 litros. Otra de 30 × 20 × 15 cm ocupa 9 litros. Si ambas protegen igual tu producto, cotiza las dos para ver si cambia la tarifa.",
    pasos: [
      ["Mide por fuera", "Cierra la caja y mide sus tres lados. Multiplica largo × ancho × alto en centímetros y divide entre 1,000 para conocer el volumen en litros."],
      ["Compara los empaques", "Mantén los mismos códigos postales y usa las medidas y el peso real de cada caja. Compara el mismo servicio de FedEx si está disponible en ambas cotizaciones."],
      ["Elige el empaque final", "Asegúrate de que el contenido viaje protegido. Genera la guía con las medidas y el peso de la caja que sí vas a enviar."]
    ],
    preguntas: [
      ["¿Los litros indican el precio de FedEx?", "Los litros sirven para comparar el espacio que ocupa cada caja. Consulta el importe en el cotizador con el peso, las medidas y la ruta reales."],
      ["¿Qué es el peso volumétrico?", "Es una forma de expresar el espacio que ocupa un paquete como un peso de referencia. Su cálculo depende del servicio y puede influir en la tarifa."],
      ["¿Qué pasa si agrego protección al paquete?", "Vuelve a pesar y medir la caja ya cerrada. Si cambió algún dato, actualiza la cotización antes de generar tu guía."]
    ]
  },
  negocio: {
    slug: "envios-baratos-para-emprendedores", nombre: "Envíos baratos", titulo: "Envíos baratos para emprendedores en México | Guías Digitales MX",
    acento: "para emprendedores", tema: "Ventas en línea",
    descripcion: "¿Vendes por Instagram, WhatsApp o tu tienda en línea? Compara paqueterías y calcula cuánto cobrar por enviar cada pedido en México.",
    tip: "Antes de dar envío gratis, suma el costo de la guía y el empaque. Decide cuánto puedes absorber sin perder tu ganancia.",
    lista: ["Códigos postales de tu negocio y tu cliente", "Peso y medidas del pedido empacado", "Costo del empaque y margen disponible"],
    caso: "¿Cuánto le cobro de envío a mi cliente?",
    ejemplo: "Ejemplo hipotético en MXN. Si la guía cuesta $120 y el empaque $15, enviar el pedido te cuesta $135. Si cobras $100 de envío, los $35 restantes salen de tu margen.",
    pasos: [
      ["Antes de cerrar la venta", "Pide el código postal por privado. Cotiza el paquete completo y compara precio y fecha estimada de entrega."],
      ["Al confirmar el pedido", "Comparte con tu cliente el costo del envío y el plazo estimado. Confirma la dirección y genera la guía con el servicio elegido."],
      ["Después de despachar", "Comparte el número de rastreo por privado. Guarda el costo de la guía y del empaque para ajustar el precio de tus próximas ventas."]
    ],
    preguntas: [
      ["¿Puedo empezar con un solo pedido?", "Sí. Puedes crear tu cuenta sin renta mensual y cotizar desde tu primer pedido. Cada envío tiene costo."],
      ["¿Cómo comparo paqueterías?", "Captura una sola vez los datos del paquete en el cotizador. Revisa las opciones disponibles para esa ruta y el plazo que le ofreciste a tu cliente."],
      ["¿Qué le mando a mi cliente?", "Puedes escribirle «¿Me compartes por privado tu código postal? Con eso reviso cuánto cuesta el envío de tu pedido y cuándo podría llegar»."]
    ]
  }
}
export type Ruta = keyof typeof envios
