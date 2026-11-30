import {useState} from 'react'
import {useParams,Link} from 'react-router-dom'
import Scene from '../components/Scene'
import {games} from '../data'
export default function GameDetail(){
 const {id}=useParams(),g=games.find(x=>x.id===id)
 const [wish,setWish]=useState(()=>JSON.parse(localStorage.getItem('wish')||'[]').includes(id))
 const [launch,setLaunch]=useState(false)
 if(!g)return <section className="sec top"><h2>Game not found</h2><Link className="btn" to="/games">Back</Link></section>
 const toggle=()=>{let w=JSON.parse(localStorage.getItem('wish')||'[]');w=w.includes(id)?w.filter(x=>x!==id):[...w,id];localStorage.setItem('wish',JSON.stringify(w));setWish(!wish)}
 const more=games.filter(x=>x.id!==id).slice(0,3)
 return <section className="sec top detail"><div className="d-scene"><Scene color={g.color} shape={g.shape}/></div>
  <div className="d-info"><Link to="/games" className="back">← All Games</Link><h1>{g.title}</h1>
   <p className="tag">{g.genre} · ★ {g.rating}</p><p>{g.desc}</p>
   <div className="row">{g.tags.map(t=><span className="chip on" key={t}>{t}</span>)}</div>
   <h2 className="price">{g.price}</h2>
   <div className="row"><button className="btn" onClick={()=>setLaunch(true)}>▶ Play Now</button><button className="btn ghost" onClick={toggle}>{wish?'♥ In Wishlist':'♡ Add to Wishlist'}</button></div>
   <h3>You may also like</h3><div className="row">{more.map(m=><Link key={m.id} className="chip" to={'/games/'+m.id}>{m.title}</Link>)}</div></div>
  {launch&&<div className="modal" onClick={()=>setLaunch(false)}><div className="panel"><h2>Launching {g.title}...</h2><div className="bar"><span style={{width:'100%',transition:'width 2.5s'}}/></div><p>Initializing neural link. Click anywhere to close.</p></div></div>}
 </section>
}
