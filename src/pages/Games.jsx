import {useState} from 'react'
import GameCard from '../components/GameCard'
import {games} from '../data'
export default function Games(){
 const [f,setF]=useState('All'),[q,setQ]=useState('')
 const genres=['All',...new Set(games.map(g=>g.genre))]
 const list=games.filter(g=>(f==='All'||g.genre===f)&&g.title.toLowerCase().includes(q.toLowerCase()))
 return <section className="sec top"><h2>Game <em>Collection</em></h2>
  <div className="row filters"><input placeholder="Search games..." value={q} onChange={e=>setQ(e.target.value)}/>
   {genres.map(x=><button key={x} className={'chip '+(f===x?'on':'')} onClick={()=>setF(x)}>{x}</button>)}</div>
  <div className="grid3">{list.map(g=><GameCard key={f+g.id} g={g}/>)}</div>{!list.length&&<p className="center">No games found.</p>}</section>
}
