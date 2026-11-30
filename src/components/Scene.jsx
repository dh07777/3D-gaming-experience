import {useEffect,useRef} from 'react'
import * as THREE from 'three'
function robot(color){
 const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0x1a1030,metalness:.9,roughness:.3}),e=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1})
 const b=(w,h,d,mat,x,y,z,p=g)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);p.add(o);return o}
 b(1,1.2,.6,m,0,0,0);b(.5,.1,.62,e,0,.2,0)
 const head=new THREE.Group();head.position.y=1;g.add(head)
 b(.8,.6,.6,m,0,.1,0,head);b(.18,.1,.05,e,-.18,.15,.31,head);b(.18,.1,.05,e,.18,.15,.31,head);b(.05,.4,.05,m,0,.55,0,head)
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8),e);ball.position.y=.8;head.add(ball)
 const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.7,.4,0);g.add(a);b(.25,.9,.25,m,0,-.4,0,a);b(.3,.2,.3,e,0,-.9,0,a);return a})
 ;[-1,1].forEach(s=>b(.3,.7,.3,m,s*.28,-.95,0))
 g.userData={head,arms};return g}
const animBot=(r,t)=>{const{head,arms}=r.userData;arms[0].rotation.x=Math.sin(t*3)*.6;arms[1].rotation.x=-Math.sin(t*3)*.6;head.rotation.y=Math.sin(t)*.5}
export default function Scene({color=0xa855f7,shape='knot',scrollLink=false,companion=false}){
 const ref=useRef()
 useEffect(()=>{
  const el=ref.current,W=()=>el.clientWidth||300,H=()=>el.clientHeight||300,small=innerWidth<700
  const r=new THREE.WebGLRenderer({antialias:!small,alpha:true})
  r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(W(),H());el.appendChild(r.domElement)
  const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(60,W()/H(),.1,100);c.position.z=7
  const G={knot:()=>new THREE.TorusKnotGeometry(1.4,.4,100,14),ico:()=>new THREE.IcosahedronGeometry(1.8,1),oct:()=>new THREE.OctahedronGeometry(1.9),tor:()=>new THREE.TorusGeometry(1.5,.5,14,50)}
  const g=new THREE.Group();let geo,bot
  if(shape==='robot'){bot=robot(color);bot.scale.setScalar(1.5);g.add(bot)}
  else{geo=(G[shape]||G.knot)()
   const main=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,metalness:.9,roughness:.25,emissive:color,emissiveIntensity:.3}))
   const wire=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x22d3ee,wireframe:true,transparent:true,opacity:.25}));wire.scale.setScalar(1.3);g.add(main,wire)}
  s.add(g)
  let comp;if(companion){comp=robot(0x22d3ee);comp.position.set(3.4,-1.2,1);comp.scale.setScalar(1.1);s.add(comp)}
  const orb=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.35,.35,.35),new THREE.MeshStandardMaterial({color:i%2?0xec4899:0x3b82f6,emissive:i%2?0xec4899:0x3b82f6,emissiveIntensity:.6}));m.userData.a=i/6*Math.PI*2;s.add(m);orb.push(m)}
  const N=small?250:600,p=new Float32Array(N*3);for(let i=0;i<N*3;i++)p[i]=(Math.random()-.5)*24
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(p,3))
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xc084fc,size:.05}));s.add(pts)
  s.add(new THREE.AmbientLight(0x6633aa,.8))
  const l1=new THREE.PointLight(0xa855f7,60,30);l1.position.set(5,4,5);const l2=new THREE.PointLight(0x22d3ee,60,30);l2.position.set(-5,-3,4);s.add(l1,l2)
  const m={x:0,y:0};const mv=e=>{m.x=e.clientX/innerWidth*2-1;m.y=e.clientY/innerHeight*2-1};addEventListener('mousemove',mv)
  const rs=()=>{r.setSize(W(),H());c.aspect=W()/H();c.updateProjectionMatrix()};addEventListener('resize',rs)
  let vis=true;const io=new IntersectionObserver(([e])=>vis=e.isIntersecting);io.observe(el)
  let id,t=0;const loop=()=>{id=requestAnimationFrame(loop);if(!vis)return;t+=.01
   const sc=scrollLink?scrollY/400:0
   g.rotation.y+=shape==='robot'?0:.008;if(shape==='robot')g.rotation.y=m.x*.8;g.rotation.x=sc+m.y*.5;g.position.x+=(m.x*1.2-g.position.x)*.05;g.position.y=Math.sin(t)*.3-sc*.5
   if(bot)animBot(bot,t);if(comp){animBot(comp,t+1);comp.rotation.y=-.5+m.x*.6;comp.position.y=-1.2+Math.sin(t*2)*.15}
   orb.forEach(o=>{const a=o.userData.a+t;o.position.set(Math.cos(a)*3.2,Math.sin(a*1.3)*1.5,Math.sin(a)*3.2);o.rotation.x+=.03;o.rotation.y+=.02})
   pts.rotation.y=t*.1+m.x*.2;c.position.z=7+sc;r.render(s,c)};loop()
  return()=>{cancelAnimationFrame(id);io.disconnect();removeEventListener('mousemove',mv);removeEventListener('resize',rs);r.dispose();s.traverse(o=>{o.geometry&&o.geometry.dispose()});el.removeChild(r.domElement)}
 },[color,shape,scrollLink,companion])
 return <div ref={ref} className="scene"/>
}
