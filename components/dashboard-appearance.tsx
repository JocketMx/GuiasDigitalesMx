"use client"
import { createContext, useState, useContext, type ReactNode } from "react"
import { Sun, Moon } from "lucide-react"

export const captures = {
  billetera: { claro: "/images/dashboard/billetera-claro.webp", oscuro: "/images/dashboard/billetera-oscuro.webp" },
  facturacion: { claro: "/images/dashboard/facturacion-claro.webp", oscuro: "/images/dashboard/facturacion-oscuro.webp" },
  identidad: { claro: "/images/dashboard/identidad-claro.webp", oscuro: "/images/dashboard/identidad-oscuro.webp" },
  cotizaciones: { claro: "/images/dashboard/cotizador-claro.webp", oscuro: "/images/dashboard/cotizador-oscuro.webp" },
  incidencias: { claro: "/images/dashboard/incidencias-claro.webp", oscuro: "/images/dashboard/incidencias-oscuro.webp" },
  guias: { claro: "/images/dashboard/guias-claro.webp", oscuro: "/images/dashboard/guias-oscuro.webp" },
  recolecciones: { claro: "/images/dashboard/recolecciones-claro.webp", oscuro: "/images/dashboard/recolecciones-oscuro.webp" },
  notificaciones: { claro: "/images/dashboard/notificaciones-claro.webp", oscuro: "/images/dashboard/notificaciones-oscuro.webp" },
  metricas: { claro: "/images/dashboard/metricas-claro.webp", oscuro: "/images/dashboard/metricas-oscuro.webp" },
  seguros: { claro: "/images/dashboard/seguros-claro.webp", oscuro: "/images/dashboard/seguros-oscuro.webp" },
} as const

type Mode = "claro" | "oscuro"
const Appearance = createContext<{theme: Mode, setTheme:(m:Mode)=>void}>({theme:"claro",setTheme:()=>{}})
export const useAppearance = () => useContext(Appearance)
export function DashboardAppearance({children}:{children:ReactNode}) {
  const [theme,setTheme] = useState<Mode>("claro")
  return <Appearance.Provider value={{theme,setTheme}}>{children}</Appearance.Provider>
}
export function AppearanceSwitch({label}:{label:string}) {
  const {theme,setTheme}=useAppearance()
  return <div role="group" aria-label={label} className="inline-flex items-center gap-1 rounded-full bg-slate-100 p-1">
    {(["claro","oscuro"] as const).map(mode=><button type="button" key={mode} aria-pressed={theme===mode}
      onClick={()=>setTheme(mode)}
      className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs sm:text-sm font-semibold transition ${theme===mode?(mode==="claro"?"bg-white text-[#0F7A7E] shadow-sm":"bg-[#0B0A16] text-white"):"text-slate-600 hover:bg-slate-200"}`}>
      {mode==="claro"?<><Sun size={15}/>Claro</>:<><Moon size={15}/>Oscuro</>}
    </button>)}
  </div>
}
