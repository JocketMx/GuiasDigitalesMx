"use client"
import {useEffect, useRef, useState} from "react"

const partes = ["cuerpo","cara","ojos","lentes","panuelo","regla"]
const archivo = (id:string) => "/academia/"+id+".webp"
const tiempo = 1640
const ease = (x:number) => (1-Math.cos(Math.PI*Math.max(0,Math.min(1,x))))/2

// Coordinates follow the original 1024 px FR-02 artboard. The paw touches the
// outside of the frame just before the glasses rise, then releases it.
export function Gesto({t}:{t:number}) {
  const e=(a:number,b:number)=>ease((t-a)/(b-a))
  const lift=e(220,765)-e(993,1510)
  const slip=e(38,445)-e(772,908)
  const push=e(775,920)-e(1010,1250)
  const nod=e(25,420)-e(645,975)
  const arc=Math.sin(lift*Math.PI)
  const x=692+40*lift+20*arc,y=875-120*lift-5*arc
  const ext=90*lift+25*push-14*slip
  const tilt=81*lift-6*arc
  const blink=t>=787&&t<891
  const ink="#260c11"
  const arm=`M647 688 Q745 670 ${x+56} ${y-16} Q${x+59} ${y+48} ${x-8} ${y+46} C${x-57} ${y+46} 618 810 636 753Z`
  const paw=`M -74 -48 C -41 -72 10 -83 56 -53 L 49 -70 Q 103 -32 84 24 L 76 11 Q 80 46 54 63 L 55 46 Q 29 77 -15 72 L 0 60 Q -25 65 ${-82-ext} 67 C ${-111-ext} 101 ${-143-ext} 95 ${-152-ext} 80 Q ${-176-ext} 86 ${-187-ext} 65 C ${-239-ext} 44 ${-180-ext} -48 ${-74-ext} -48 Z`
  const f=(id:string)=><image href={archivo(id)} width="1024" height="1024"/>
  return <svg viewBox="0 0 1024 1024" aria-hidden="true" className="w-full h-full">
    <defs>
      <linearGradient id="pelito" x1="0" x2="0.65" y1="0" y2="1"><stop stopColor="#fffcfa"/><stop offset="1" stopColor="#f2e5e6"/></linearGradient>
      <clipPath id="chaleco"><path d="M0 0H688V780L670 920L632 956L520 1024H0Z"/></clipPath>
      <clipPath id="bufanda"><rect x="307" y="563" width="495" height="190"/></clipPath>
    </defs>
    <path fill="white" d="M295 545H697L746 816L640 874L282 660Z"/>
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <path d={paw} fill="white" stroke="white" strokeWidth="27" strokeLinejoin="round"/>
    </g>
    <path d={arm} stroke="white" strokeWidth="29" strokeLinejoin="round" fill="white"/>
    <path stroke="white" fill="white" strokeWidth="28" d="M666 706Q649 809 688 912Q684 961 452 970"/>
    <g clipPath="url(#chaleco)">{f("cuerpo")}</g>
    <path fill="#05773b" d="M480 921Q486 859 566 838L624 819L654 917Q543 970 480 935Z"/>
    <path fill="#ff9a00" stroke={ink} strokeWidth="8" d="M675 704Q642 797 687 922Q627 974 450 970L450 940Q587 950 627 910Q601 801 644 715Z"/>
    <path fill="#ff9a00" d="M440 945L490 947L490 965L440 965Z"/>
    <path d={arm} fill="url(#pelito)" stroke={ink} strokeWidth="8"/>
    <g clipPath="url(#bufanda)">{f("panuelo")}</g>
    <g transform={`translate(0 ${10*nod-5*push}) rotate(${2.7*nod-2.6*push} 480 600)`}>
      {f(blink?"ojos":"cara")}
      <g transform={`translate(${-3*slip+push} ${21*slip-8*push}) rotate(${2*slip-1*push} 505 395)`}>{f("lentes")}</g>
    </g>
    {f("regla")}
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>

      <path d={paw} fill="url(#pelito)" stroke={ink} strokeWidth="9" strokeLinejoin="round"/>
      <path fill="#e4d3d7" d={`M${-86-ext} 62 L -19 48 L -34 59 Q 7 49 21 22 L 15 46 Q 44 24 50 -5 L 54 16 L 61 0 Q 65 23 44 39 L 47 25 Q 20 58 1 57 L 14 45 Z`}/>
      <g transform={`translate(${-ext} 0)`} fill={ink}>
        <path d="M-191 66 Q-195 28 -143 -6 Q-187 30 -183 69Z"/>
        <path d="M-156 81 Q-163 51 -118 10 Q-155 52 -147 81Z"/>
        <path d="M-86 68 Q-71 42 -54 28 L-78 69Z"/>
      </g>
    </g>
    {t>922 && t<1320 && <g transform={`translate(365 349) scale(${e(922,1050)-e(1050,1320)})`}>
      <path d="M0 -42 Q4 -4 35 0 Q4 4 0 42 Q-4 4 -35 0 Q-4 -4 0 -42" fill="#ffe5a3" stroke="white" strokeWidth="6"/>
    </g>}
  </svg>
}

export function Profe({lesson}:{lesson:number}){
  const [t,frame]=useState(0)
  const [ready,loaded]=useState(false)
  const [run,replay]=useState(0)
  const button=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    let active=true
    Promise.all(partes.map(name=>{const img=new Image();img.src=archivo(name);return img.decode()}))
      .then(()=>{if(active)loaded(true)}).catch(()=>{})
    return ()=>{active=false}
  },[])
  useEffect(()=>{
    const reduced=matchMedia("(prefers-reduced-motion: reduce)")
    let request=0
    function stop(){cancelAnimationFrame(request);frame(0)}
    frame(0)
    if(!ready||reduced.matches||!button.current||button.current.getBoundingClientRect().bottom<0)return
    let start=0
    function next(now:number){
      if(!start)start=now
      const elapsed=now-start
      if(elapsed<tiempo){frame(elapsed);request=requestAnimationFrame(next)}
      else frame(0)
    }
    request=requestAnimationFrame(next)
    reduced.addEventListener('change',stop)
    return ()=>{cancelAnimationFrame(request);reduced.removeEventListener('change',stop)}
  },[ready,lesson,run])
  return <>
  <img src="/academia/profe.webp" alt="Freyja Profe con su regla y lentes" width="384" height="384" className="hidden motion-reduce:block w-[29%] max-w-[145px] shrink-0"/>
  <button type="button" ref={button} onClick={()=>replay(n=>n+1)} aria-label="Repetir el gesto de Freyja Profe" title="Freyja se acomoda los lentes" className="w-[29%] max-w-[145px] shrink-0 aspect-square rounded-full focus-visible:outline-teal-700 motion-reduce:hidden">
    {ready?<Gesto t={t}/>:<img src="/academia/profe.webp" alt="" width="384" height="384"/>}
  </button></>
}
