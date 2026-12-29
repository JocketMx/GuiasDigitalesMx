import EnvioComercial, { metaEnvio } from "@/components/envio-comercial"

export const metadata = metaEnvio("dhl")

export default function Page() {
  return <EnvioComercial ruta="dhl" />
}
