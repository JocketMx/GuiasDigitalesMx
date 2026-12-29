"use client"

import { AppearanceSwitch, captures, useAppearance } from "./dashboard-appearance"
import Freyja from "./freyja"
import Image from "next/image"
import Wholesale from "@/components/wholesale"
import { DashboardLink } from "@/components/dashboard-link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, MapPin, Truck, AlertCircle } from "lucide-react"
import { useState, useEffect } from "react"

const screenshots = [
  {key:"guias",label:"Guías"},
  {key:"metricas",label:"Métricas"},
  {key:"cotizaciones",label:"Cotizador"},
  {key:"billetera",label:"CLABE y SPEI"},
  {key:"facturacion",label:"Facturación"}
] as const

export default function Hero() {
  const {theme}=useAppearance()
  const [paused, setPaused] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused])

  const features = [
    { icon: MapPin, text: "Estatus en tiempo real" },
    { icon: Truck, text: "Recolecciones a domicilio" },
    { icon: AlertCircle, text: "Módulo de incidencias" },
    { icon: Zap, text: "API para tiendas online" },
  ]

  return (
    <section className="relative w-full py-5 md:py-14 overflow-hidden bg-gradient-to-br from-white via-[#0F7A7E]/5 to-[#59C5B3]/10">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#0F7A7E]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-[#59C5B3]/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
            <div className="space-y-4">
              <a href="#novedades" className="inline-flex items-center gap-2 text-sm font-bold text-[#0F7A7E] hover:underline">
                <span className="rounded-full bg-[#0F7A7E]/10 px-3 py-1.5 font-bold">Dashboard v3.0</span> Ver novedades <ArrowRight size={15} />
              </a>
              <h1 className="text-[clamp(1.7rem,8.2vw,2.5rem)] md:text-5xl lg:text-[clamp(2.6rem,4.2vw,3.75rem)] font-bold tracking-tight text-[#0B0A16] leading-[1.1]">
                Compara paqueterías
                <span className="block text-[#0F7A7E]">y crea tu guía de envío</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-[#0B0A16]/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Elige el precio y el plazo que te convengan. Recarga por SPEI con tu CLABE de STP a cualquier hora y descarga tu guía.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-[#0F7A7E] hover:bg-[#0F7A7E]/90 text-white px-4 py-6 text-base rounded-xl shadow-lg shadow-[#0F7A7E]/25 hover:shadow-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto group inline-flex items-center">
                <DashboardLink href="https://dashboard.guiasdigitales.mx/sign-up" target="_blank">
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-white/20 mr-2 flex-shrink-0">
                    <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-30 group-hover:scale-150 transition-all duration-500" style={{ animation: "miniTruckBounce 2.5s ease-in-out infinite" }} />
                    <svg width="12" height="8" viewBox="0 0 44 28" fill="none" aria-hidden="true">
                      <rect x="0" y="4" width="26" height="15" rx="2" fill="white" opacity="0.4" />
                      <rect x="0" y="4" width="26" height="15" rx="2" stroke="white" strokeWidth="2" />
                      <path d="M26 8 L26 19 L38 19 L38 13 L34 8 Z" fill="white" opacity="0.45" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M28 10 L28 16 L36 16 L36 13 L33 10 Z" fill="white" opacity="0.7" />
                      <circle cx="8" cy="22" r="3.5" fill="white" opacity="0.85" />
                      <circle cx="20" cy="22" r="3.5" fill="white" opacity="0.85" />
                      <circle cx="33" cy="22" r="3.5" fill="white" opacity="0.85" />
                    </svg>
                  </span>
                  Crear cuenta para cotizar
                  <ArrowRight className="ml-2 h-5 w-5" />
                </DashboardLink>
              </Button>
              <Button asChild size="lg" className="max-sm:h-10 max-sm:py-2 max-sm:shadow-none bg-[#F7A23B] text-[#0B0A16] hover:bg-[#F7A23B]/90 px-4 py-6 text-base rounded-xl shadow-lg transition-all duration-300 hover:scale-105 w-full sm:w-auto">
                <a href="#beneficios">
                  Ver beneficios
                  <Zap className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>

            <div>
              <p className="max-w-lg mx-auto lg:mx-0 text-sm leading-5 text-slate-600">
                <strong className="text-[#0F7A7E]">Sin renta mensual.</strong> Cada envío se paga por separado.
                <span className="block">Antes de verificar tu identidad puedes hacer hasta 3 envíos al día y recargar hasta $20,000 MXN al mes.</span>
              </p>
              <Wholesale />
            </div>

            <div className="flex flex-wrap max-lg:flex-col-reverse items-center justify-center gap-x-8 gap-y-5 pt-4 lg:justify-start">
              <div className="hidden lg:flex items-center gap-4">
                <Image
                  src="/images/logo-gdmx-transparent.png"
                  alt="GDMX Logistics"
                  width={120}
                  height={80}
                  className="h-10 w-auto"
                />
                <div className="h-8 w-px bg-[#0B0A16]/20" />
                <Image
                  src="/images/logo_guias_hero.png"
                  alt="Guías Digitales MX"
                  width={260}
                  height={303}
                  className="h-8 w-auto"
                />

              </div>
              <Freyja />
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto lg:mx-0">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-xl border border-[#0F7A7E]/20 bg-white px-2 sm:px-4 py-3 text-sm text-[#0B0A16]/80 shadow-sm hover:shadow-md hover:border-[#0F7A7E]/40 transition-all duration-300"
                >
                  <feature.icon className="h-4 w-4 text-[#0F7A7E] flex-shrink-0" />
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>

            <style>{`
              @keyframes miniTruckBounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-1.5px); }
              }
            `}</style>
          </div>

          {/* Right column - Screenshot Carousel */}
          <div className="relative mx-auto w-full max-w-[650px] lg:max-w-none">
            <div className="relative rounded-2xl border border-[#0F7A7E]/20 bg-white p-2 shadow-2xl shadow-[#0F7A7E]/15" role="region" aria-label="Capturas del dashboard">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 sm:px-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F7A7E]">
                  <img src="/images/logo_guias_hero.png" alt="Guías Digitales MX" width={40} height={40} className="w-9 h-9 object-contain"/>
                  <span className="hidden sm:inline">Dashboard v3.0</span>
                </div>
                <AppearanceSwitch label="Apariencia del carrusel" />
              </div>
              <div className={`relative aspect-[3/2] overflow-hidden rounded-xl ${theme==="claro"?"bg-[#f3f5f8]":"bg-[#222524]"}`}>
                {screenshots.map(({key,label},i)=>
                  <Image key={key} src={captures[key][theme]} alt={label+" en modo "+theme} fill priority={i===0}
                    aria-hidden={i!==currentSlide}
                    className={`object-contain transition-opacity duration-500 motion-reduce:transition-none ${i===currentSlide?"opacity-100":"opacity-0"}`}/>)}
              </div>
              <div className="relative flex flex-wrap items-center justify-center pt-7">
                <span className="absolute top-1 text-sm font-semibold text-[#08686b]">{screenshots[currentSlide].label}</span>
                <button type="button" aria-label="Captura anterior" onClick={()=>{setPaused(true);setCurrentSlide(i=>(i+screenshots.length-1)%screenshots.length)}} className="grid size-11 shrink-0 place-items-center rounded-full text-[#0F7A7E] hover:bg-teal-50"><ArrowRight size={18} className="rotate-180"/></button>
                <div className="flex max-[415px]:order-first max-[415px]:w-full items-center justify-center">
                  {screenshots.map(({label},i)=><button key={label} aria-pressed={i===currentSlide} aria-label={"Ver "+label} onClick={()=>{setPaused(true);setCurrentSlide(i)}} className="grid size-11 shrink-0 place-items-center rounded-full focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700">
                    {i===currentSlide?<span className="block size-3 rounded-full bg-[#0F7A7E]"/>:<span className="block w-2 h-2 rounded-full bg-[#0F7A7E]/60"/>}
                  </button>)}
                </div>
                <button type="button" aria-label="Captura siguiente" onClick={()=>{setPaused(true);setCurrentSlide(i=>(i+1)%screenshots.length)}} className="grid size-11 shrink-0 place-items-center rounded-full text-[#0F7A7E] hover:bg-teal-50"><ArrowRight size={18}/></button>
              </div>
              <p className="text-center text-xs text-slate-500 pb-1">Capturas reales con datos privados ocultos</p>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 text-center text-sm text-slate-600">
              <span aria-hidden="true">🇲🇽</span> Empresa 100% mexicana · Orgullosamente tapatía
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
