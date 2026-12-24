import EnvioComercial, { metaEnvio } from "@/components/envio-comercial"

export const metadata = metaEnvio("negocio")

export default function Page() {
  return <EnvioComercial ruta="negocio" />
}
