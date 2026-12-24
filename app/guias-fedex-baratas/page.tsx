import EnvioComercial, { metaEnvio } from "@/components/envio-comercial"

export const metadata = metaEnvio("fedex")

export default function Page() {
  return <EnvioComercial ruta="fedex" />
}
