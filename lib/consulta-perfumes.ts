export const productos = {
  perfumes: ["Perfumes", "Tipo de frasco, piezas y mililitros por pieza"],
  cosméticos: ["Cosméticos", "Producto, presentación y número de piezas"],
  "productos para el cuidado de la piel": ["Skincare", "Tipo de producto, envase y contenido por pieza"],
} as const

export type Producto = keyof typeof productos

export function consulta(producto: Producto, socio: boolean, recoger: boolean) {
  return [
    "¡Hola! Vendo " + producto + ".",
    socio ? "Soy parte de PAMEX y quiero conocer los beneficios de la alianza." : "",
    "¿Me ayudan a cotizar el envío y revisar si tiene cobertura contra robo y extravío?",
    recoger ? "También necesito recolección. ¿Hay disponibilidad en mi zona?" : "",
  ].filter(Boolean).join(" ") + "\n\n" + [
    productos[producto][1], "CP de origen y destino", "Peso y medidas de la caja", "Valor del pedido en MXN",
  ].map(dato => dato + " · ___").join("\n")
}
