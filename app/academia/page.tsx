import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Lecciones from "./lecciones"
import type { Metadata } from "next"

const title = "Academia GDMX | Aprende a preparar tus envíos con Freyja"
const description = "Videos y ejercicios para empacar perfumes, medir tu caja y distinguir el peso real del volumétrico antes de cotizar un envío en México."
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/academia" },
  openGraph: { title, description, url: "/academia" },
}
export default function Academia() {
  return <><Navbar/><Lecciones/><Footer/></>
}
