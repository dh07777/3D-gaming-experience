import {useEffect,useRef,useState} from 'react'
import {HashRouter,Routes,Route,NavLink,Link,useLocation} from 'react-router-dom'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import Home from './pages/Home'
import Games from './pages/Games'
import GameDetail from './pages/GameDetail'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
gsap.registerPlugin(ScrollTrigger)
function Shell(){
 const loc=useLocation(),page=useRef(),[open,setOpen]=useState(false)
 useEffect(()=>{window.scrollTo(0,0);setOpen(false)
  const ctx=gsap.context(()=>{
   gsap.fromTo(page.current,{opacity:0,y:30},{opacity:1,y:0,duration:.7,ease:'power3.out'})
   gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{opacity:0,y:80,rotateX:45,transformPerspective:800},{opacity:1,y:0,rotateX:0,duration:1,scrollTrigger:{trigger:el,start:'top 90%',toggleActions:'play none none reverse'}}))
  },page)
  return()=>ctx.revert()},[loc.pathname])
 return <>
  <nav className="nav"><Link to="/" className="logo">NEON<em>VERSE</em></Link>
   <button className="burger" onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button>
   <div className={'links '+(open?'show':'')}>{[['/','Home'],['/games','Games'],['/news','News']].map(l=><NavLink key={l[0]} to={l[0]} end={l[0]==='/'}>{l[1]}</NavLink>)}</div></nav>
  <main ref={page}><Routes><Route path="/" element={<Home/>}/><Route path="/games" element={<Games/>}/><Route path="/games/:id" element={<GameDetail/>}/><Route path="/news" element={<News/>}/><Route path="/news/:id" element={<NewsDetail/>}/><Route path="*" element={<section className="sec top"><h2>404</h2><Link className="btn" to="/">Home</Link></section>}/></Routes></main>
  <footer>© 2026 NEONVERSE · Built with React, Three.js & GSAP</footer></>
}
export default function App(){
 const [loading,setLoading]=useState(true)
 return loading?<Loader onDone={()=>setLoading(false)}/>:<HashRouter><Shell/></HashRouter>
}
