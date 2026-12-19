// Both ears follow the head to keep the fur continuous.
export function sniff(el: HTMLElement) {
  el.getAnimations({subtree:true}).forEach(animation=>animation.cancel())
  const animate = (selector:string, origin:string, stops: [number,string][]) => {
    el.querySelectorAll<HTMLElement>(selector).forEach(part => {
      part.style.transformOrigin = origin
      part.animate(stops.map(([offset,transform])=>({offset,transform,easing:"ease-in-out"})),3600)
    })
  }
  const rotate = (selector:string, origin:string, stops: [number,number][]) =>
    animate(selector,origin,stops.map(([offset,deg])=>[offset,`rotate(${deg}deg)`]))
  rotate("[data-tail]","16% 43%",[[0,0],[.1,9],[.22,-6],[.33,8],[.44,-5],[.56,6],[.68,-4],[.81,8],[.93,-3],[1,0]])
  rotate("[data-nod]","49% 58%",[[0,0],[.17,-7],[.31,0],[.385,-2.8],[.46,0],[.64,-6],[.76,-1],[.83,-3],[.92,0],[1,0]])
  animate("[data-nose]","69.6% 74.5%",[0,.26,.30,.34,.41,.455,.50,.72,.76,.8,.87,.915,.96,1].map(t=>
    [t,[.30,.455,.76,.915].includes(t)?"translateY(-0.42%) scale(1.10,0.94)":"translateY(0%) scale(1)"]))
}
