import EnvioComercial, { metaEnvio } from "@/components/envio-comercial"

export const metadata = metaEnvio("estafeta")

export default function Page() {
  return <EnvioComercial ruta="estafeta" />
}
