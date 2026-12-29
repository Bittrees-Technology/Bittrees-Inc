import { useId, useRef, useState } from "react";
import data from "./canopy-map-data.json";

type Layer = "city" | "region" | "trams";
type Place = typeof data.city[number];
const bounds = {city:520,region:3120,trams:1800};
const spans = { city: 440, region: 1680, trams: 1200 };
export default function CanopyAtlas() {
  const id = useId();
  const [layer, setLayer] = useState<Layer>("city");
  const [query, setQuery] = useState("");
  const [ring, setRing] = useState("places");
  const [selected, select] = useState<Place | null>(data.city.find(p=>p.id==='hq')!);
  const [view, setView] = useState({x:0,z:0,zoom:1});
  const drag = useRef<{x:number;y:number;cx:number;cz:number;moved:boolean}|null>(null);
  const results = useRef<HTMLDivElement>(null);
  const resetList = () => results.current?.scrollTo(0,0);
  const svg = useRef<SVGSVGElement>(null);
  const span = spans[layer]/view.zoom;
  const places: Place[] = data[layer];
  const visible = places.filter(p=>(layer!=='city'||(ring==='places'?!p.ring:p.ring===ring))&&`${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase()));
  function changeLayer(next: Layer) {resetList();setLayer(next);setQuery("");setRing('places');setView({x:next==='trams'?200:0,z:0,zoom:1});select(next==='city'?data.city.find(p=>p.id==='hq')!:null);}
  function zoom(factor:number) {setView(v=>({...v,zoom:Math.min(8,Math.max(1,v.zoom*factor))}));}
  function choose(place:Place) {select(place);setView(v=>({...v,x:place.x,z:place.z,zoom:Math.max(v.zoom,layer==='region'?1.5:1)}));}
  const href=selected?`https://bittrees.world${selected.url}`:'https://bittrees.world';
  return <div className="hq-atlas-app">
    <div className="hq-atlas-toolbar"><div role="group" aria-label="Map area">{(['city','region','trams'] as Layer[]).map(l=><button type="button" key={l} aria-pressed={layer===l} onClick={()=>changeLayer(l)}>{l==='city'?'City':l==='region'?'Region':'Trams'}</button>)}</div><span>Canopy atlas</span></div>
    <div className="hq-atlas-grid">
      <div className="hq-atlas-chart">
        <svg ref={svg} viewBox={`${view.x-span/2} ${view.z-span/2} ${span} ${span}`} role="group" aria-labelledby={`${id}-title ${id}-help`} tabIndex={0}
          onKeyDown={e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const step=span/8;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key))e.preventDefault();if(e.key==='+'||e.key==='=')zoom(1.5);if(e.key==='-')zoom(1/1.5);if(e.key==='Home')setView({x:layer==='trams'?200:0,z:0,zoom:1});if(e.key.startsWith('Arrow'))setView(v=>({...v,x:v.x+(e.key==='ArrowRight'?step:e.key==='ArrowLeft'?-step:0),z:v.z+(e.key==='ArrowDown'?step:e.key==='ArrowUp'?-step:0)}));}}
          onPointerDown={e=>{if(e.button!==0)return;drag.current={x:e.clientX,y:e.clientY,cx:view.x,cz:view.z,moved:false};e.currentTarget.setPointerCapture(e.pointerId);}}
          onPointerMove={e=>{const d=drag.current;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>5)d.moved=true;const matrix=svg.current?.getScreenCTM();if(matrix)setView(v=>({...v,x:d.cx-dx/matrix.a,z:d.cz-dy/matrix.d}));}}
          onPointerUp={e=>{const d=drag.current;if(d&&!d.moved){const matrix=e.currentTarget.getScreenCTM();if(matrix){const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());const nearest=visible.map(p=>({p,distance:Math.hypot(p.x-point.x,p.z-point.y)})).sort((a,b)=>a.distance-b.distance)[0];if(nearest&&nearest.distance<=span/30)choose(nearest.p);}}drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}
          onPointerCancel={()=>{drag.current=null;}}>
          <title id={`${id}-title`}>Interactive Canopy {layer} map</title><desc id={`${id}-help`}>Drag to pan. Use the zoom buttons or plus and minus keys. Arrow keys move the map; Home resets it. Select a destination from the map or the searchable list.</desc>
          <image href={`/hq/${layer}.svg`} x={-bounds[layer]/2} y={-bounds[layer]/2} width={bounds[layer]} height={bounds[layer]}/>
          {visible.map(p=><g key={p.id} className="hq-atlas-marker" data-place={p.id}><title>{p.name}</title><circle cx={p.x} cy={p.z} r={span/30} fill="transparent"/><circle cx={p.x} cy={p.z} r={span/85} fill="none" stroke={selected?.id===p.id?'#ff9900':'#f3dfae'} strokeWidth={span/350}/>{selected?.id===p.id&&<circle cx={p.x} cy={p.z} r={span/45} fill="none" stroke="#fff" strokeWidth={span/260}/>}</g>)}
        </svg>
        <span className="hq-atlas-north" aria-hidden="true">N ↑</span>
        <div className="hq-atlas-zoom" role="group" aria-label="Map controls"><button type="button" onClick={()=>zoom(1.5)} aria-label="Zoom in">+</button><button type="button" onClick={()=>zoom(1/1.5)} aria-label="Zoom out">−</button><button type="button" onClick={()=>setView({x:layer==='trams'?200:0,z:0,zoom:1})}>Reset</button></div>
        <p className="hq-atlas-help">Drag to explore · Select a place</p>
      </div>
      <div className="hq-atlas-directory">
        <label htmlFor={`${id}-search`}>Find a destination</label><input id={`${id}-search`} type="search" value={query} onChange={e=>{setQuery(e.target.value);resetList();}} placeholder="Search places"/>
        {layer==='city'&&<><label className="hq-atlas-filter" htmlFor={`${id}-filter`}>City places</label><select id={`${id}-filter`} value={ring} onChange={e=>{setRing(e.target.value);select(null);resetList();}}><option value="places">Landmarks</option><option value="A">Ring A</option><option value="B">Ring B</option><option value="C">Ring C</option></select></>}
        <div ref={results} className="hq-atlas-results" role="group" aria-label="Destinations">{visible.map(p=><button type="button" key={p.id} aria-pressed={selected?.id===p.id} onClick={()=>choose(p)}>{p.name}</button>)}{!visible.length&&<p>No places match. Try another name or map area.</p>}</div>
        <div className="hq-atlas-detail" aria-live="polite">{selected?<><h3>{selected.name}</h3><p>{selected.description}</p><a className="btn-primary" href={href} target="_blank" rel="noreferrer">Visit {selected.name} ↗</a></>:<p>Select a destination to explore it.</p>}</div>
      </div>
    </div>
  </div>;
}
