import {useParams,Link} from 'react-router-dom'
import {news,newsBody} from '../data'
export default function NewsDetail(){
 const {id}=useParams(),i=news.findIndex(n=>String(n.id)===id),n=news[i]
 if(!n)return <section className="sec top"><h2>Story not found</h2><Link className="btn" to="/news">Back</Link></section>
 const prev=news[i-1],next=news[i+1]
 return <section className="sec top article"><Link to="/news" className="back">← All News</Link>
  <p className="tag">{n.cat} · {n.date}</p><h1>{n.title}</h1><p className="lead">{n.text}</p>
  {newsBody[n.id].map((t,k)=><p key={k}>{t}</p>)}
  <div className="row">{prev&&<Link className="btn ghost" to={'/news/'+prev.id}>← Previous</Link>}{next&&<Link className="btn" to={'/news/'+next.id}>Next →</Link>}</div></section>
}
