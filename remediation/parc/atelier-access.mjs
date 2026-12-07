// Exact pointer mapping in SVG model coordinates, and truthful local progress.
export function gridAction(kind,x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y))return null;
 if(kind==='city'){const w=Math.floor((x-304)/39)+1,h=Math.floor((y-91)/39)+1;return w>=1&&w<=8&&h>=1&&h<=8?{type:'plot',w,h}:null;}
 if(kind==='mirror'){if(x<287||x>661||y<72||y>446)return null;const a=Math.max(0,Math.min(10,Math.round((x-304)/34))),b=Math.max(0,Math.min(10,Math.round((429-y)/34)));return {type:'point',x:a,y:b};}
 return null;
}
export function localProgress(total){
 if(!Number.isInteger(total)||total<1)throw Error('Nombre de missions invalide');
 const completed=new Set();
 return {mark(i){if(Number.isInteger(i)&&i>=0&&i<total)completed.add(i);return completed.size;},count(){return completed.size;},has(i){return completed.has(i);},next(i){for(let step=1;step<=total;step++){const j=(i+step)%total;if(!completed.has(j))return j;}return null;},clear(){completed.clear();}};
}
export function accessibleFacts(w,m){
 switch(w.kind){
 case 'mirror':return 'Sommets de départ : '+m.source.map((p,i)=>'ABC'[i]+' ('+p.join(' ; ')+')').join(' ; ')+'. '+m.story;
 case 'proof':return 'Longueurs : AB = '+m.b+' cm ; AC = '+m.a+' cm ; BC = '+m.c+' cm.';
 case 'city':return 'Aire demandée : '+m.area+' unités² ; périmètre demandé : '+m.perimeter+' unités.';
 default:return m.story;
 }
}
