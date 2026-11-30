import {Link} from 'react-router-dom'
import Scene from '../components/Scene'
import GameCard from '../components/GameCard'
import {games,news} from '../data'
export default function Home(){
 return <>
  <section className="hero"><Scene scrollLink companion/>
   <div className="hero-text"><p className="tag">// NEXT-GEN GAMING</p><h1 className="glitch">ENTER THE<br/>NEONVERSE</h1>
    <p>Dive into immersive worlds, legendary games and the latest news from the digital frontier.</p>
    <div className="row"><Link className="btn" to="/games">Explore Games</Link><Link className="btn ghost" to="/news">Latest News</Link></div></div>
   <div className="scroll">SCROLL ↓</div></section>
  <section className="sec"><h2 className="reveal">Why <em>NeonVerse</em></h2><div className="grid3">
   {[['⚡','Ultra Fast','Zero-lag cloud streaming.'],['🎮','Huge Library','Hundreds of curated titles.'],['🌐','Play Anywhere','Desktop, mobile and VR.']].map(f=><div className="panel reveal" key={f[1]}><span>{f[0]}</span><h3>{f[1]}</h3><p>{f[2]}</p></div>)}</div></section>
  <section className="sec"><h2 className="reveal">Featured <em>Games</em></h2><div className="grid3">{games.slice(0,3).map(g=><GameCard key={g.id} g={g}/>)}</div>
   <div className="center"><Link className="btn" to="/games">View All Games</Link></div></section>
  <section className="sec"><h2 className="reveal">Gaming <em>News</em></h2><div className="grid3">{news.slice(0,3).map(n=><Link to={'/news/'+n.id} className="panel reveal" key={n.id}><small>{n.cat} · {n.date}</small><h3>{n.title}</h3><p>{n.text}</p></Link>)}</div></section>
 </>
}
