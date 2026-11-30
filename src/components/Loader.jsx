import {useEffect,useState} from 'react'
export default function Loader({onDone}){
 const [p,setP]=useState(0)
 useEffect(()=>{const i=setInterval(()=>setP(v=>{if(v>=100){clearInterval(i);setTimeout(onDone,400);return 100}return v+2}),40);return()=>clearInterval(i)},[])
 return <div className="loader"><div className="cube"><i/><i/><i/><i/><i/><i/></div><h2 className="glitch">NEONVERSE</h2><div className="bar"><span style={{width:p+'%'}}/></div><p>LOADING {p}%</p></div>
}
