/* R04: diagram drawn from the actual exercise data, no solution labels. */
export function assessmentDiagram(doc,q){
 const d=q?.diagram;if(!d)return null;
 const ns='http://www.w3.org/2000/svg',svg=doc.createElementNS(ns,'svg');
 const add=(tag,attrs,txt)=>{const e=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;svg.append(e);return e;};
 svg.setAttribute('viewBox','0 0 360 205');svg.setAttribute('role','img');svg.setAttribute('aria-label','Figure de '+q.topic+', non à l’échelle');svg.style.cssText='display:block;width:100%;max-width:380px;margin:10px auto;background:#eadfc8;border-radius:10px';
 const line=(path,stroke='#244454',width=2.2)=>add('path',{d:path,fill:'none',stroke,'stroke-width':width});
 const text=(x,y,t)=>add('text',{x,y,fill:'#183547','font-size':14,'font-family':'system-ui'},t);
 if(d.kind==='thales'){
  const rm=d.am/d.ab,rn=d.an/d.ac,mx=175-110*rm,my=22+150*rm,nx=175+145*rn,ny=22+150*rn;
  line('M175 22L65 172H320Z');line('M'+mx+' '+my+' L'+nx+' '+ny,'#b45f3e',2.4);
  text(168,17,'A');text(50,191,'B');text(326,191,'C');text(mx-16,my+3,'M');text(nx+5,ny+3,'N');
  text(8,24,'AM = '+d.am+' m');text(8,43,'AB = '+d.ab+' m');text(240,24,'AN = '+d.an+' m');text(240,43,'AC = '+d.ac+' m');
 }else{
  line('M63 164H295V33Z');line('M280 164V149H295');
  text(48,183,'B');text(301,182,'A');text(301,31,'C');
  if(d.kind==='pyth'){text(150,183,d.ab+' m');text(301,100,d.ac+' m');text(137,82,'?');}
  else {text(152,82,d.bc+' m');text(302,103,'?');text(95,154,d.angle+'°');line('M96 164 A33 33 0 0 0 92 148','#b45f3e',1.8);}
 }
 text(10,201,'Schéma non à l’échelle');
 return svg;
}
