import {Link} from 'react-router-dom'
import {useRef} from 'react'
export default function GameCard({g}){
 const ref=useRef()
 const move=e=>{const b=ref.current.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5
  ref.current.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*18}deg) scale(1.05)`}
 const leave=()=>ref.current.style.transform=''
 const hex='#'+g.color.toString(16).padStart(6,'0')
 return <Link to={'/games/'+g.id} className="card reveal" ref={ref} onMouseMove={move} onMouseLeave={leave} style={{'--c':hex}}>
  <div className="art"><span>{g.title[0]}</span></div><small>{g.genre} · ★ {g.rating}</small><h3>{g.title}</h3><p>{g.desc}</p><b>{g.price} →</b></Link>
}
