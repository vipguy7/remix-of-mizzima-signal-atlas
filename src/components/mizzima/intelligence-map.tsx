import { useState } from 'react';
import { Plus, Minus, LocateFixed, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { boundaries } from '@/lib/map-boundaries';
import { locationPoints, type Article } from '@/lib/news';
export function IntelligenceMap({articles,onRegion}:{articles:Article[];onRegion?:(region:string)=>void}) {
 const [zoom,setZoom]=useState(1);const [selected,setSelected]=useState('');
 const counts=articles.reduce<Record<string,number>>((out,a)=>{out[a.region]=(out[a.region]??0)+1;return out;},{});
 return <div className="map-stage">
 <svg viewBox={`${200-200/zoom} ${215-215/zoom} ${400/zoom} ${430/zoom}`} role="img" aria-label="Myanmar news locations map">
 <defs><pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" className="map-grid"/></pattern></defs>
 <rect width="1000" height="1000" fill="url(#mapgrid)"/>
 {boundaries.map(b=><path key={b.name} d={b.path} className={b.name==='Myanmar'?'map-country':'map-neighbor'}/>)}
 <text x="56" y="130" className="map-label">INDIA</text><text x="285" y="54" className="map-label">CHINA</text><text x="276" y="315" className="map-label">THAILAND</text><text x="240" y="178" className="map-label">LAOS</text><text x="150" y="182" className="map-label">MYANMAR</text><text x="54" y="320" className="map-label">BAY OF BENGAL</text>
 {locationPoints.filter(p=>(counts[p.name]??0)>0).map(p=>{const x=(p.lon-87)*20,y=(30-p.lat)*20;return <g key={p.name} role="button" tabIndex={0} aria-label={`${p.name}: ${counts[p.name]} articles`} onClick={()=>{setSelected(p.name);onRegion?.(p.name);}} onKeyDown={e=>{if(e.key==='Enter'){setSelected(p.name);onRegion?.(p.name);}}} className="cursor-pointer"><circle cx={x} cy={y} r={12} className="map-marker-ring"/><circle cx={x} cy={y} r={4.5} className="map-marker"/><text x={x+9} y={y+2} className="map-city">{p.name}</text></g>;})}
 </svg>
 <div className="map-controls"><Button variant="ghost" size="icon" title="Zoom in" aria-label="Zoom in" onClick={()=>setZoom(z=>Math.min(2,z+.25))}><Plus/></Button><Button variant="ghost" size="icon" title="Zoom out" aria-label="Zoom out" onClick={()=>setZoom(z=>Math.max(1,z-.25))}><Minus/></Button><Button variant="ghost" size="icon" title="Reset map" aria-label="Reset map" onClick={()=>{setZoom(1);setSelected('');}}><LocateFixed/></Button></div>
 <div className="map-key"><MapPin className="size-3 text-primary"/>{selected?`${selected} · ${counts[selected]} articles`:'Reported article locations'}</div>
 </div>;
}
