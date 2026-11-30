import {useState} from 'react'
import {Link} from 'react-router-dom'
import {news} from '../data'
export default function News(){
 const [f,setF]=useState('All')
 const cats=['All',...new Set(news.map(n=>n.cat))]
 return <section className="sec top"><h2>Gaming <em>News</em></h2>
  <div className="row filters">{cats.map(c=><button key={c} className={'chip '+(f===c?'on':'')} onClick={()=>setF(c)}>{c}</button>)}</div>
  <div className="grid3">{news.filter(n=>f==='All'||n.cat===f).map(n=><Link key={f+n.id} to={'/news/'+n.id} className="panel hover">
   <small>{n.cat} · {n.date}</small><h3>{n.title}</h3><p>{n.text}</p><b>Read story →</b></Link>)}</div></section>
}
