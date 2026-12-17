
"use client";
import {useMemo,useState} from "react";
import data from "./data.json";

function tokens(text){
  return text.split(/\s+/).flatMap(word=>{
    const parts=word.split("-");
    return parts.map((p,i)=>({t:(i===0?"": "")+p, key:word+"-"+i})).filter(x=>x.t);
  });
}
function ImageWitness({witness,transform,onTransform}){
  const [failed,setFailed]=useState(false);
  const [drag,setDrag]=useState(null);
  const onPointerDown=e=>{e.currentTarget.setPointerCapture(e.pointerId);setDrag({x:e.clientX,y:e.clientY,tx:transform.x,ty:transform.y})};
  const onPointerMove=e=>{if(!drag)return;onTransform({...transform,x:drag.tx+(e.clientX-drag.x),y:drag.ty+(e.clientY-drag.y)})};
  const onPointerUp=()=>setDrag(null);
  const onWheel=e=>{e.preventDefault();const factor=e.deltaY<0?1.12:.89;onTransform({...transform,scale:Math.max(.5,Math.min(8,transform.scale*factor))})};
  return <div className="witness">
    <div className="witness-label"><span>{witness.label}</span><span>{witness.kind}</span></div>
    <div className="image-viewport" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onWheel={onWheel}>
      {!failed?<img src={witness.src} draggable="false" onError={()=>setFailed(true)} alt={witness.label} style={{width:"100%",height:"100%",objectFit:"contain",transform:`translate(${transform.x}px,${transform.y}px) scale(${transform.scale})`,transformOrigin:"center center"}}/>:<div className="empty">Image unavailable: {witness.src}</div>}
    </div>
  </div>
}
function Line({line}){
  const [order,setOrder]=useState(line.witnesses.map(w=>w.id));
  const [selected,setSelected]=useState(line.witnesses.map(w=>w.id));
  const [transform,setTransform]=useState({scale:1,x:0,y:0});
  const byId=Object.fromEntries(line.witnesses.map(w=>[w.id,w]));
  const shown=order.filter(id=>selected.includes(id));
  const toggle=id=>setSelected(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  const move=(id,delta)=>setOrder(old=>{const a=[...old],i=a.indexOf(id),j=i+delta;if(j<0||j>=a.length)return old;[a[i],a[j]]=[a[j],a[i]];return a});
  const reset=()=>setTransform({scale:1,x:0,y:0});
  return <details className="line">
    <summary className="line-head">
      <span className="line-no">{String(line.number).padStart(2,"0")}</span>
      <span className="syllables">{tokens(line.text).map((s,i)=><span className="syllable" key={i}>{s.t}</span>)}</span>
      <span className="chevron">⌄</span>
    </summary>
    <div className="panel">
      <div className="selectors">
        {line.witnesses.map(w=><label className="selector" key={w.id}><input type="checkbox" checked={selected.includes(w.id)} onChange={()=>toggle(w.id)}/>{w.label}</label>)}
      </div>
      <div className="witness-tools">
        <span style={{fontSize:11,color:"#777"}}>Order</span>
        {shown.map(id=><span key={id} style={{display:"inline-flex",gap:3}}>
          <button disabled={order.indexOf(id)===0} onClick={()=>move(id,-1)} title="Move up">↑</button>
          <button disabled={order.indexOf(id)===order.length-1} onClick={()=>move(id,1)} title="Move down">↓</button>
        </span>)}
        <div className="zoom-tools">
          <button onClick={()=>setTransform(t=>({...t,scale:Math.min(8,t.scale*1.2)}))}>+</button>
          <span className="zoom-label">{Math.round(transform.scale*100)}%</span>
          <button onClick={()=>setTransform(t=>({...t,scale:Math.max(.5,t.scale/1.2)}))}>−</button>
          <button onClick={reset}>Reset</button>
        </div>
      </div>
      {shown.length?shown.map(id=><ImageWitness key={id} witness={byId[id]} transform={transform} onTransform={setTransform}/>):<div className="empty">Select a witness above.</div>}
    </div>
  </details>
}
export default function Home(){
  return <main className="page">
    <header><h1>{data.title}</h1><span className="catalogue">{data.catalogue}</span></header>
    {data.lines.map(line=><Line key={line.number} line={line}/>)}
  </main>
}
