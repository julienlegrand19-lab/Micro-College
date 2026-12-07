/* Astréon RPM — sculpted hero, articulated local material lighting; existing pose/equipment API. */
(function(root){
'use strict';
const defaults={knight:['#42658e','#e1b68c','#514039'],mage:['#765697','#ad795b','#30283c'],ranger:['#577151','#d9ae87','#594036'],scout:['#397b85','#c39170','#332f35']};
// A3: individual head morphology in neck-local coordinates, independent of the body rig.
const facialProfiles=Object.freeze({
 ranger:[.96,1.03,-.7,.4,1.04,-.2,'#416762','short'],knight:[1.08,1.02,1.1,.55,.92,-.55,'#536c83','swept'],mage:[.93,1.07,-1.2,.8,.94,.25,'#78614e','waves'],scout:[1.01,.95,.1,-.35,1.12,.1,'#42635b','cropped'],
 'ranger-f':[.97,1.02,-.8,.05,1.1,.2,'#5d7354','braid'],'knight-f':[1.035,1.04,.5,.25,.98,-.25,'#546d83','braid'],'mage-f':[.94,1.06,-.9,.55,1.04,.35,'#755f73','waves'],'scout-f':[1.02,.96,-.3,-.25,1.12,.3,'#4e7875','bob']});
// Eight independent landmarks, not a hair-only variant. All coordinates remain neck-local.
const faceShapes=Object.freeze({
 ranger:[9.6,10.1,7.2,4.8,1.2,1.02,1.02,.92,1.08],
 knight:[10.7,11,8.5,5.6,1.55,.93,1.12,1.06,1.12],
 mage:[9.1,9.3,6.6,3.8,1.4,.94,.88,.86,.95],
 scout:[9.9,10.4,7.5,4.7,.95,1.04,1.03,1,.97],
 'ranger-f':[10.2,10.7,5.8,2.4,.65,1.18,.83,.72,.93],
 'knight-f':[10.1,10.5,6.8,3.5,.9,1.09,.92,.84,1.03],
 'mage-f':[9.8,10.4,5.2,2.2,.7,1.21,.86,.75,.9],
 'scout-f':[10.4,10.9,6.1,2.8,.55,1.16,.94,.79,.96]
});
function facialProfile(character){const id=Object.hasOwn(faceShapes,character)?character:'ranger';const [width,height,jaw,nose,eye,brow,iris,haircut]=facialProfiles[id];const [temple,cheek,jawWidth,chin,noseDepth,eyeOpen,browWeight,neckWidth,mouthWidth]=faceShapes[id];return {width,height,jaw,nose,eye,brow,iris,haircut,temple,cheek,jawWidth,chin,noseDepth,eyeOpen,browWeight,neckWidth,mouthWidth};}
// A11: independently authored features, in the same calibrated head-local units.
const portraitLandmarks=Object.freeze({
 ranger:[4.45,-72.6,2.1,1.02,0.12,2.7,-64.1,1.1,.4],
 knight:[4.9,-72.9,1.95,.85,-.25,2.9,-64.4,1.45,.15],
 mage:[3.85,-72.2,1.8,.93,.35,2.35,-63.7,.9,.65],
 scout:[4.65,-72.5,2.2,1.04,-.1,2.5,-64.2,1.05,.25],
 'ranger-f':[4.3,-72.8,2.15,1.18,.38,2.45,-63.9,.85,.85],
 'knight-f':[4.65,-72.6,2.05,1.03,-.12,2.75,-64.1,1.2,.35],
 'mage-f':[3.95,-72.4,2.2,1.22,.55,2.3,-63.6,.72,1.05],
 'scout-f':[4.85,-72.8,2.25,1.12,.14,2.6,-64,.9,.7]
});
// A13: deterministic, time-based facial motion. All channels remain optional and
// existing rig/actorCue values take precedence. No state or randomness in the renderer.
const faceClamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const finite=(v,f=0)=>Number.isFinite(v)?v:f;
const smoothFace=v=>{v=faceClamp(v,0,1);return v*v*(3-2*v)};
function faceDynamics({time=0,character='ranger',cue={},rig={},pose='idle'}={}){
 cue=cue||{};rig=rig||{};time=finite(time);
 const i=Math.max(0,Object.keys(portraitLandmarks).indexOf(character)),period=3650+i*137;
 const phase=((time+137+i*431)%period+period)%period;
 const autoBlink=phase>period-185?(phase<period-110?smoothFace((phase-(period-185))/75):1-smoothFace((phase-(period-110))/110)):0;
 const blink=faceClamp(finite(cue.blink,autoBlink),0,1);
 const cycle=((time+i*211)%2200+2200)%2200;
 const shift=smoothFace((cycle-480)/140)*(1-smoothFace((cycle-1550)/160));
 const autoX=(i%2?-.12:.12)*shift,autoY=-.045*shift;
 const mood=pose==='hurt'?{brow:-.2,pinch:.65,expression:-.55,squint:.3}:pose==='victory'?{brow:.28,pinch:0,expression:.78,squint:.12}:pose==='cast'?{brow:-.25,pinch:.36,expression:0,squint:.15}:{brow:0,pinch:0,expression:0,squint:0};
 return {blink,open:faceClamp((1-blink)*(1-faceClamp(finite(cue.squint,mood.squint),0,.55)),0,1),
 gazeX:faceClamp(finite(rig.gaze,finite(cue.gaze,autoX)),-1,1),
 gazeY:faceClamp(finite(rig.gazeY,finite(cue.gazeY,autoY)),-1,1),
 browLift:faceClamp(finite(cue.browLift,finite(cue.expression,mood.expression)*.4+mood.brow),-1,1),
 browPinch:faceClamp(finite(cue.browPinch,mood.pinch),0,1),
 expression:faceClamp(finite(cue.expression,mood.expression),-1,1)};
}
function portraitProfile(id){const [eyeSpacing,eyeY,eyeWidth,eyeHeight,eyeTilt,lipWidth,lipY,noseWidth,lipCurve]=portraitLandmarks[id]||portraitLandmarks.ranger;return {eyeSpacing,eyeY,eyeWidth,eyeHeight,eyeTilt,lipWidth,lipY,noseWidth,lipCurve};}
// Separate silhouette paths for eight hairstyles. Later variants can reuse these anchors.
const hairPaths=Object.freeze({
 ranger:[['M',-11,-70],['Q',-16,-80,-9,-85],['Q',-4,-90,2,-86],['Q',10,-88,13,-80],['L',7,-79],['Q',5,-84,1,-79],['L',-3,-82],['L',-7,-75],['Z']],
 knight:[['M',-11,-71],['Q',-15,-80,-8,-86],['Q',-1,-91,9,-86],['Q',14,-84,12,-79],['Q',4,-86,-2,-81],['L',-7,-76],['Z']],
 mage:[['M',-11,-70],['Q',-17,-75,-12,-81],['Q',-17,-86,-9,-87],['Q',-7,-93,-1,-89],['Q',5,-93,9,-87],['Q',16,-86,12,-79],['Q',9,-84,5,-80],['Q',0,-85,-5,-79],['Z']],
 scout:[['M',-11,-73],['Q',-14,-83,-7,-85],['Q',0,-88,8,-85],['Q',12,-83,12,-79],['L',6,-81],['L',-4,-80],['L',-8,-74],['Z']],
 'ranger-f':[['M',-11,-70],['Q',-16,-83,-7,-87],['Q',0,-92,9,-86],['Q',15,-82,12,-76],['Q',7,-79,3,-84],['Q',-1,-78,-8,-76],['L',-9,-70],['Z']],
 'knight-f':[['M',-11,-70],['Q',-16,-81,-7,-87],['Q',-1,-91,8,-87],['Q',14,-83,12,-77],['Q',4,-83,0,-85],['Q',-3,-80,-8,-77],['Z']],
 'mage-f':[['M',-12,-70],['Q',-18,-77,-12,-85],['Q',-9,-92,-2,-89],['Q',4,-94,11,-88],['Q',17,-81,12,-72],['Q',8,-78,5,-83],['Q',1,-87,-1,-81],['Q',-6,-78,-8,-72],['Z']],
 'scout-f':[['M',-12,-68],['Q',-16,-81,-9,-86],['Q',-2,-92,8,-87],['Q',15,-82,13,-68],['L',9,-71],['L',9,-78],['Q',2,-80,-2,-83],['Q',-7,-78,-8,-70],['Z']]
});
function hairOutline(id){return (hairPaths[id]||hairPaths.ranger).map(p=>p.slice());}
// A12: 24 freely selectable designs; role and facial landmarks stay independent.
const salon=Object.freeze({"crop":["crop",0],"crew":["crop",1],"undercut":["crop",2],"sidepart":["sweep",0],"quiff":["sweep",1],"slick":["sweep",2],"curly":["curl",0],"ringlets":["curl",1],"afro":["curl",2],"twists":["loc",0],"locs":["loc",1],"cornrows":["loc",2],"bob":["bob",0],"lob":["bob",1],"asymbob":["bob",2],"longstraight":["long",0],"longwaves":["long",1],"layered":["long",2],"braid":["braid",0],"twinbraids":["braid",1],"sidebraid":["braid",2],"bun":["tie",0],"lowbun":["tie",1],"ponytail":["tie",2]});
function salonProfile(id){const spec=salon[id];return Array.isArray(spec)?{kind:spec[0],variant:spec[1]}:null;}
function salonOutline(id){
 const h=salonProfile(id);if(!h)return null;const v=h.variant;
 switch(h.kind){
 case 'crop':return [['M',-11,-72],['Q',-14,-80,-9,-84-v],['Q',0,-87-v*1.5,9,-84-v],['Q',13,-82,12,-78+v],['L',6,-81-v*.4],['L',-5,-80],['L',-9,-74+v],['Z']];
 case 'sweep':return [['M',-11,-71],['Q',-17,-81,-7,-87],['Q',1,-91-v*2,11+v,-86],['Q',16,-81,11,-77],['Q',5-v*2,-87,-2,-81-v],['L',-8,-74],['Z']];
 case 'curl':{const r=1+v*.65;return [['M',-11-r,-70],['Q',-17-r,-73,-13-r,-78],['Q',-18-r,-83,-10-r,-85],['Q',-12,-92-r,-5,-89],['Q',0,-96-r,5,-90],['Q',12,-94-r,13+r,-86],['Q',19+r,-81,13+r,-76],['Q',15+r,-70,9,-73],['Q',9,-82,4,-80],['Q',0,-84,-4,-80],['Q',-9,-81,-10,-72],['Z']];}
 case 'loc':return [['M',-12,-70],['Q',-17,-82,-8,-88],['Q',0,-92+v,9,-88],['Q',15,-84,13,-73-v],['L',8,-75-v],['Q',4,-86,-1,-83],['Q',-8,-84,-8,-75],['Z']];
 case 'bob':return [['M',-14,-67+v],['Q',-19,-81,-10,-87],['Q',0,-93,10,-87],['Q',16,-80,15,-67-v*2],['L',9,-64-v*2],['L',9,-77],['Q',3+v,-79,-2+v,-84],['Q',-8,-78,-8,-67],['Z']];
 case 'long':return [['M',-12,-69],['Q',-17,-83,-8,-88],['Q',0,-92-v,10,-87],['Q',15,-82,12,-70],['Q',8,-77,4,-83-v],['Q',0,-86,-2,-81],['Q',-7,-78,-8,-71],['Z']];
 case 'braid':return [['M',-11,-70],['Q',-16,-82,-7,-88],['Q',0,-92,9,-87],['Q',14,-82,12,-75],['Q',6,-79,1+v*2,-85],['Q',-2,-81,-8,-76],['Z']];
 case 'tie':return [['M',-11,-72],['Q',-16,-83,-7,-88],['Q',1,-92,10,-86],['Q',14,-82,12,-77],['Q',4,-86-v,-2,-82],['L',-8,-75],['Z']];
 }return null;
}
// S02: crown flow follows each haircut family rather than identical decorative strokes.
function crownStrand(kind,variant,j,count=7,shift=0){
 const u=count>1?j/(count-1):.5,x=-9+18*u,v=faceClamp(finite(variant),0,2),h=faceClamp(finite(shift),-2,2);
 const y=-80-4*Math.sin(Math.PI*u),arc=2.2+1.4*Math.sin(Math.PI*u);
 if(kind==='curl'||kind==='waves')return [['M',x,y],['C',x-2.2,y-arc,x+2.7,y-arc,x+1.2,y-.8]];
 if(kind==='loc')return [['M',x,y-1],['Q',x-1.6+v*.35,y-arc,x+1.7,y+1.2]];
 if(kind==='crop'||kind==='cropped')return [['M',x,y-.8],['Q',x+.6,y-2.3,x+1.1,y-.2]];
 if(kind==='sweep'||kind==='swept')return [['M',x-1.1,y+.3],['Q',x+3.1+v*.3,y-arc,x+3.2+h*.15,y-1]];
 if(kind==='braid'||kind==='tie')return [['M',x,y-1],['Q',x*(.6-v*.05),y-arc,x*.55+h*.15,y-2.2]];
 return [['M',x,y],['Q',x+1.2+h*.15,y-arc,x+2.2+h*.18,y-.4]];
}
function faceOutline(character,front=0){const f=facialProfile(character),v=Math.max(0,Math.min(1,front)),s=1-v;
 const left=-f.temple-v*.7,right=f.temple,tip=right+s*(2.2+f.noseDepth),chinX=s*3.1,chinY=-60+(5-f.chin)*.17;
 return [['M',left,-72],['Q',left-1,-82,0,-84],['Q',right,-82,right,-73],['L',tip,-69.4],['Q',right+.4,-68.3,right,-67],['Q',f.jawWidth+s*1.1,-62.2,chinX+f.chin*.52,chinY],['Q',chinX,chinY+.65,chinX-f.chin*.52,chinY],['Q',-f.jawWidth-v*.55,-62.5,-f.cheek,-67],['Q',left-.5,-69,left,-72],['Z']];
}
// A4: silhouettes alter the garment envelope, not the solved skeleton or collision model.
const bodyProfiles=Object.freeze({ranger:[13.6,17.1,10.8,5.7,4.7],knight:[15.1,19.1,12.4,6.2,5.1],mage:[12.8,16.3,10.1,5.4,4.6],scout:[13.5,17.4,11.4,5.8,4.9],'ranger-f':[12.4,16.1,11.2,5.5,4.5],'knight-f':[14.1,18.1,12.1,6,4.9],'mage-f':[12.1,15.7,10.8,5.2,4.4],'scout-f':[12.9,16.5,11.8,5.6,4.7]});
// A14: anatomical envelope, independent of solved joints and collision dimensions.
const anatomyProfiles=Object.freeze({
 ranger:[12.0,4.35,3.55,3.65,3.0,4.55],knight:[13.0,4.65,3.85,4.05,3.2,5.0],
 mage:[11.5,4.05,3.4,3.45,2.85,4.35],scout:[12.3,4.4,3.65,3.75,3.05,4.6],
 'ranger-f':[12.5,4.2,3.45,3.5,2.9,4.15],'knight-f':[13.0,4.5,3.7,3.85,3.1,4.55],
 'mage-f':[12.0,4.0,3.3,3.35,2.75,4.05],'scout-f':[12.8,4.3,3.55,3.6,2.95,4.25]
});
function bodyProfile(id){const [shoulder,chest,waist,thigh,sleeve]=bodyProfiles[id]||bodyProfiles.ranger;
 const [pelvis,knee,calf,forearm,wrist,neck]=anatomyProfiles[id]||anatomyProfiles.ranger;
 return {shoulder,chest,waist,thigh,sleeve,pelvis,knee,calf,forearm,wrist,neck};}
// A16: role-independent wardrobe construction; rear hems, underlayer, outerwear, closure.
const wardrobeLayers=Object.freeze({
 classic:[5,9,0,'tunic'],traveler:[7,11,1,'wrap'],scholar:[10,9,2,'robe'],artisan:[4,10,3,'apron']
});
function wardrobeProfile(id,character){const [length,width,split,style]=wardrobeLayers[id]||wardrobeLayers.classic,p=bodyProfile(character);
 return {length,width:width*p.waist/11,split,style,collar:p.neck,waist:p.waist};}
// S03: scale visible garment construction to each anatomy, leaving solved joints alone.
function silhouetteFinish(id){
 const p=bodyProfile(id);
 return {chestScale:p.chest/17.1,waistScale:p.waist/10.8,shoulderWidth:p.sleeve*1.12,shoulderHeight:p.sleeve*.84,bootWidth:p.calf*1.12,bootToe:p.calf*2.65};
}
function torsoOutline(id){const p=bodyProfile(id);
 return [['M',-p.shoulder,-58],['Q',-p.shoulder*.60,-61,-p.neck,-61],['Q',0,-60,p.neck,-61],['Q',p.shoulder*.60,-61,p.shoulder,-58],['Q',p.chest,-55,p.chest*.91,-48],['Q',p.waist+1,-41,p.waist,-37],['Q',p.pelvis,-33,p.pelvis,-31],['Q',0,-27,-p.pelvis,-31],['Q',-p.pelvis,-33,-p.waist,-37],['Q',-p.waist-1,-41,-p.chest*.91,-48],['Q',-p.chest,-55,-p.shoulder,-58],['Z']];}
// A7: each earned armor has its own forged silhouette and emblem, not a tint swap.
const armorDesigns=Object.freeze({
 basic:[0,0,0,'plain'],phoenix:[2.5,2,1.5,'flame'],ocean:[1.2,-1,2.4,'wave'],titan:[3.8,1,3,'mountain'],tempest:[2.8,-1.7,.7,'bolt'],aurora:[1.5,2.8,1.2,'sun'],eclipse:[3.1,2.1,2.7,'eclipse'],insulator:[2,-.8,1.8,'circuit'],prism:[1.8,3.2,1.1,'prism'],alloy:[3.6,.2,2.2,'gear'],night:[1.1,1.7,2.6,'moon'],scribe:[.8,-1.4,1,'rune']
});
function armorDesign(id){const [shoulder,crest,hem,emblem]=armorDesigns[id]||armorDesigns.basic;return {shoulder,crest,hem,emblem};}
// A17: rigid plates use the solved segment axes; hinge limits keep shoulders readable.
function armorJointFrame(x,y,X,Y,side=1){
 const dx=X-x,dy=Y-y,length=Math.hypot(dx,dy),angle=length>.001?(Math.atan2(-dx,dy)||0):0;
 return {length,angle,shoulderAngle:Math.max(-.72,Math.min(.72,angle*.65)),side:side<0?-1:1};
}
const valid=(s,f)=>/^#[0-9a-f]{6}$/i.test(s||'')?s:f;
const SHADE_LIMIT=2048,shadeCache=new Map();let shadeHits=0,shadeMisses=0;
function shade(s,f){const key=s+'|'+f;if(shadeCache.has(key)){shadeHits++;return shadeCache.get(key);}shadeMisses++;let n=parseInt(s.slice(1),16);const value='#'+[16,8,0].map(k=>Math.round(Math.max(0,Math.min(255,((n>>k)&255)*f+(f>1?(f-1)*25:0)))).toString(16).padStart(2,'0')).join('');if(shadeCache.size>=SHADE_LIMIT)shadeCache.delete(shadeCache.keys().next().value);shadeCache.set(key,value);return value;}
// A15: deterministic surface detail, anchored to local geometry, no texture image allocations.
function materialDetail(scale=1,override){if([0,1,2].includes(override))return override;return Math.abs(finite(scale,1))>=2.5?2:Math.abs(finite(scale,1))>=1.35?1:0;}
// A18: normalized light in world-facing coordinates. Legacy tint remains supported.
const lightingPresets=Object.freeze({
 daylight:['#ffe6b4',.16,-.55,-.84,.96],torch:['#ffad62',.38,-.88,-.47,.72],
 moonlight:['#91b8ff',.30,.65,-.76,.66],crystal:['#8de6ed',.34,.85,-.52,.83],
 neutral:['#ffffff',0,-.55,-.84,1]
});
function lightingFrame(input,face=1,time=0){
 const preset=typeof input==='string'?input:input?.preset;
 const p=lightingPresets[preset]||lightingPresets.neutral;
 const cfg=typeof input==='object'&&input?input:{};
 let x=finite(cfg.x,p[2]),y=finite(cfg.y,p[3]),len=Math.hypot(x,y);
 if(len<.001){x=p[2];y=p[3];len=Math.hypot(x,y);}
 const flicker=preset==='torch'&&cfg.flicker!==false?.025*Math.sin(finite(time)/93)+.015*Math.sin(finite(time)/47):0;
 return {color:valid(cfg.color,p[0]),amount:faceClamp(finite(cfg.amount,p[1])+flicker,0,.65),ambient:faceClamp(finite(cfg.ambient,p[4]),.45,1.15),x:x/len*(face===-1?-1:1),y:y/len};
}
function cacheMetrics(){return {hits:shadeHits,misses:shadeMisses,size:shadeCache.size,limit:SHADE_LIMIT};}
function hero(c,o={}){
 if(!o.personalPreview && globalThis.__RPM_AVATAR__)o={...o,...globalThis.__RPM_AVATAR__};
 const expressive=o.actorCue||null,delta=o.universe==='delta',victory=o.pose==='victory',bare=o.headwear==='none',shape=bodyProfile(o.character),garment=['classic','traveler','scholar','artisan'].includes(o.garment)?o.garment:'classic',trim=valid(o.trim,'#c6a575');
 const lighting=o.sceneLighting??o.localLighting,lit=lighting!=null;
 const illumination=lightingFrame(lighting,rigFacing(),o.time||0);
 function rigFacing(){return (o.rigPose?.face??expressive?.face??o.face)===-1?-1:1;}
 const tint=hex=>{if(!lit||!/^#[0-9a-f]{6}$/i.test(hex))return hex;const k=illumination.amount*.55;return '#'+[1,3,5].map(i=>Math.round(faceClamp((parseInt(hex.slice(i,i+2),16)*(1-k)+parseInt(illumination.color.slice(i,i+2),16)*k)*illumination.ambient,0,255)).toString(16).padStart(2,'0')).join('')};

 const feminine=['ranger-f','knight-f','mage-f','scout-f'].includes(o.character),faceProfile=facialProfile(o.character);const role=feminine?o.character.slice(0,-2):o.character;
 let kind=Object.hasOwn(defaults,role)?role:'knight',[base,sk,ha]=defaults[kind],col=tint(valid(o.outfit,base)),skin=tint(valid(o.skin,sk)),hair=tint(valid(o.hair,ha)),metal=tint(valid(o.armor?.color,'#a9b5c5')),magic=delta?valid(o.magic,'#b3dcf0'):'#b3dcf0',ornament=valid(o.ornamentColor,valid(o.magic,'#b3dcf0')),t=o.time||0,run=o.pose==='run',air=o.pose==='jump'||o.pose==='fall',cast=o.pose==='cast',hurt=o.pose==='hurt',rig=o.rigPose,swing=rig?rig.swing:run?Math.sin(t/85)*11:air?5:0;
 const G=(x,y,X,Y,...stops)=>{let g=c.createLinearGradient(x,y,X,Y);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
 const P=(d,fill,stroke='#182633',w=.55)=>{c.beginPath();for(let [op,...a] of d){if(op==='M')c.moveTo(...a);else if(op==='L')c.lineTo(...a);else if(op==='Q')c.quadraticCurveTo(...a);else if(op==='C')c.bezierCurveTo(...a);else c.closePath()}if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}};
 const line=(x,y,X,Y,s,w=.65)=>P([['M',x,y],['L',X,Y]],null,s,w);
 const detail=materialDetail(o.scale||1,o.materialDetail);
 // Fine detail is intentionally sparse at gameplay resolution. No per-frame randomness.
 function grain(x,y,X,Y,a,b,col,kind){
  if(!detail)return;const l=Math.hypot(X-x,Y-y);if(l<.001)return;
  const ux=(X-x)/l,uy=(Y-y)/l,nx=-uy,ny=ux,count=detail===2?9:4;
  const light=shade(col,1.35)+'55',dark=shade(col,.55)+'45';
  for(let i=0;i<count;i++){const k=.18+.64*(i+.5)/count,w=a+(b-a)*k,q=((i*5)%9-4)*.12*w,px=x+ux*l*k+nx*q,py=y+uy*l*k+ny*q;
   const len=kind==='metal'?1.5:kind==='leather'?.72:.9;
   line(px,py,px+ux*len+nx*(kind==='cloth'?.6:.16),py+uy*len+ny*(kind==='cloth'?.6:.16),i%2?light:dark,kind==='metal'?.27:.22);
  }
 }
 const E=(x,y,a,b,f,s=null)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=.55;c.stroke()}};
 // Local cross-section lighting, independent of limb rotation. Rounded silhouettes,
 // dark occlusion edges and broad highlights remain legible at actual gameplay size.
 const R=(x,y,r,...stops)=>{let g=c.createRadialGradient(x+r*(lit?illumination.x*.43:-.28),y+r*(lit?illumination.y*.43:-.35),0,x,y,r);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g};
 const material=(x,y,X,Y,r,col,sh=.55)=>{let len=Math.hypot(X-x,Y-y)||1,nx=-(Y-y)/len,ny=(X-x)/len;
 const mx=(x+X)/2,my=(y+Y)/2,dot=nx*illumination.x+ny*illumination.y;
 if(lit){const k=faceClamp(dot,-1,1),high=1.22+.24*Math.abs(k);
 return G(mx+nx*r,my+ny*r,mx-nx*r,my-ny*r,shade(col,.76+k*.26),shade(col,k>=0?high:1.04),shade(col,1.12),shade(col,k<0?high:1.04),shade(col,.76-k*.26));}
 return G(mx+nx*r,my+ny*r,mx-nx*r,my-ny*r,shade(col,sh),shade(col,1.08),shade(col,1.42),shade(col,.82),shade(col,.47))};
 function limb(x,y,X,Y,a,b,col,edge='#23313d',seam=false){
  let l=Math.hypot(X-x,Y-y);if(l<.001)return;
  let ux=(X-x)/l,uy=(Y-y)/l,nx=-uy,ny=ux,A=[x+nx*a,y+ny*a],B=[X+nx*b,Y+ny*b],C=[X-nx*b,Y-ny*b],D=[x-nx*a,y-ny*a];
  P([['M',...A],['C',A[0]+ux*l*.34,A[1]+uy*l*.34,B[0]-ux*l*.27,B[1]-uy*l*.27,...B],['Q',X+ux*b*.55,Y+uy*b*.55,...C],['C',C[0]-ux*l*.27,C[1]-uy*l*.27,D[0]+ux*l*.34,D[1]+uy*l*.34,...D],['Q',x-ux*a*.42,y-uy*a*.42,...A],['Z']],material(x,y,X,Y,Math.max(a,b),col),edge,.55);
  grain(x,y,X,Y,a,b,col,seam?'leather':'cloth');
  // Rim lighting, cut short at the joints so it follows the actual segment.
  P([['M',x-nx*a*.63+ux*1.6,y-ny*a*.63+uy*1.6],['Q',(x+X)/2-nx*(a+b)*.34,(y+Y)/2-ny*(a+b)*.34,X-nx*b*.55-ux,Y-ny*b*.55-uy]],null,shade(col,1.52)+'99',.7);
  if(seam)for(let k of [.28,.58,.82]){let cx=x+ux*l*k,cy=y+uy*l*k,w=a+(b-a)*k;P([['M',cx+nx*w*.8,cy+ny*w*.8],['Q',cx+ux*1.2,cy+uy*1.2,cx-nx*w*.8,cy-ny*w*.8]],null,shade(col,.56)+'bb',.65)}
 }
 const equipped=delta&&o.armor?.id&&o.armor.id!=='basic',design=armorDesign(equipped?o.armor.id:'basic');
 // Plates overlap but never extend to the wrist or ankle; joints remain independently solved.
 function jointPlate(x,y,X,Y,r,style){
  const f=armorJointFrame(x,y,X,Y),l=f.length;if(l<3)return;
  c.save();c.translate(x,y);c.rotate(f.angle);
  const a=l*.20,b=l*.82,w=r*(1+design.shoulder*.035),tip=style==='shin'?.78:.86;
  P([['M',-w,a],['Q',0,a-1.6,w,a],['L',w*tip,b],['Q',0,b+1.3,-w*tip,b],['Z']],G(-w,a,w,b,shade(metal,.48),shade(metal,1.52),metal,shade(metal,.56)),'#34414d',.54);
  P([['M',-w*.68,a+.45],['Q',0,a-.55,w*.68,a+.45],['M',-w*.58,b-.4],['Q',0,b+.45,w*.58,b-.4]],null,'#d7c295',.52);
  line(-w*.24,a+1,-w*.19,b-.75,shade(metal,1.48),.43);
  if(detail)for(let k=0;k<3;k++)line(w*.22,a+(b-a)*(.25+k*.22),w*.55,a+(b-a)*(.29+k*.22),shade(metal,.48)+'77',.23);
  c.restore();
 }
 function articulatedShoulder(x,y,X,Y,side){
  const f=armorJointFrame(x,y,X,Y,side),w=5.8+design.shoulder*.55,h=5.8+design.crest*.30;
  c.save();c.translate(x,y);c.rotate(f.shoulderAngle);
  P([['M',-side*w*.7,-h*.55],['Q',0,-h-1,side*w,-h*.55],['Q',side*(w+1.7),.3,side*w*.7,3.8],['Q',0,5,-side*w*.7,2],['Z']],G(-w,-h,w,4,shade(metal,.58),shade(metal,1.52),metal,shade(metal,.43)),'#d7c295',.7);
  for(let k=0;k<2;k++){const y=2.2+k*2.15,ww=w*(.78-k*.17);P([['M',-ww,y-1],['Q',0,y+.2,ww,y-1],['L',ww*.88,y+1.6],['Q',0,y+3,-ww*.88,y+1.6],['Z']],G(-ww,y,ww,y+2,shade(metal,.52),shade(metal,1.28),shade(metal,.64)),'#34414d',.42);}
  line(-side*w*.42,-h*.58,side*w*.56,-h*.46,'#f1d8a1',.58);stud(side*w*.48,.6);
  c.restore();
 }
 const gold=G(-10,-50,15,-26,'#7f5732','#f1d8a1','#b4894d','#614527'),steel=G(-17,-56,17,-35,'#405365',shade(metal,1.3),'#e2e8eb',shade(metal,.55)),cloth=G(-20,-55,19,-20,shade(col,.45),shade(col,1.35),col,shade(col,.45));
 function gem(x,y,r,color=magic){if(delta){let g=c.createRadialGradient(x,y,0,x,y,r*3);g.addColorStop(0,color+'bb');g.addColorStop(1,color+'00');E(x,y,r*3,r*3,g);}P([['M',x,y-r],['L',x+r,y],['L',x,y+r],['L',x-r,y],['Z']],G(x-r,y-r,x+r,y+r,'#f3f9ff',color,shade(color,.45)),'#e1c892',.6)}
 function stud(x,y){E(x,y,.8,.8,'#d7bd85','#6a563e')}
 c.save();c.translate(o.x||0,o.y||0);c.scale((o.scale||1)*((rig?.face??expressive?.face??o.face)===-1?-1:1)*(rig?.width??1),o.scale||1);
 if(!air){const sx=lit?-illumination.x*6:0,sw=lit?23+Math.abs(illumination.x)*4:23;const shadow=c.createRadialGradient(sx,-1,0,sx,-1,sw);shadow.addColorStop(0,'#060e1c99');shadow.addColorStop(.55,'#060e1c55');shadow.addColorStop(1,'#060e1c00');E(sx,-1,sw,5,shadow);for(let leg of rig?.legs??[{fx:-6,fy:0},{fx:6,fy:0}]){let a=1-Math.min(1,Math.abs(leg.groundY??leg.fy)/6);if(a>.1){const g=c.createRadialGradient(leg.fx+2,1,0,leg.fx+2,1,9);g.addColorStop(0,'#10172299');g.addColorStop(1,'#10172200');c.save();c.globalAlpha=a;E(leg.fx+2,1,9,2.7,g);c.restore()}}}c.translate(0,rig?rig.bob:run?-Math.abs(Math.cos(t/85))*1.6:(expressive?.breath??Math.sin(t/460)*.4));c.rotate(hurt&&!rig?-.12:rig?0:run?.045:0);
 const capeCol=o.capeColor?tint(valid(o.capeColor,col)):col;const capeItem=typeof o.capeItem==='string'?o.capeItem:'';
 // Shared pelvis transform: applied to cape and torso, but not to the solved legs.
 const body=rig?.body;const bodyTransform=()=>{if(body){c.translate(body.shift,-34+body.lower);c.rotate(body.lean);c.translate(0,34)}};
 c.save();bodyTransform();
 // Long, separately lit cloak, embroidered edges and wind-blown hem.
 let secondary=rig?.secondary,mid=secondary?.mid??0,tip=secondary?.tip??0,hairShift=secondary?.hair??0,hem=-25+(secondary?tip:-swing*.6);
 P([['M',-12,-62],['C',-26,-57,-19+mid,-36,hem,-8],['Q',-19+tip,-4,-12+tip,-11],['Q',-6+tip,-3,6+tip,-8],['Q',5+mid,-30,10,-58],['Z']],G(-27,-50,6,-14,shade(capeCol,.27),shade(capeCol,.77),shade(capeCol,1.32),shade(capeCol,.46)));
 for(let j=0;j<5;j++)P([['M',-13+j*3,-58],['C',-15+j*2,-45,-18+j*4+mid,-20,hem+j*6,-9]],null,j%2?'#101b2c65':shade(capeCol,1.25),.65);
 P([['M',-15,-59],['Q',-21+mid,-36,hem,-8],['Q',-19+tip,-4,-12+tip,-11],['Q',-6+tip,-3,6+tip,-8]],null,'#d6b77c',.85);
 // V52.5: embroidered cape border follows existing secondary motion.
 for(let j=0;j<7;j++){let q=j/6,u=q<.5?q*2:(q-.5)*2,v=1-u;let x=q<.5?v*v*hem+2*u*v*(-19+tip)+u*u*(-12+tip):v*v*(-12+tip)+2*u*v*(-6+tip)+u*u*(6+tip),y=(q<.5?v*v*(-8)+2*u*v*(-4)+u*u*(-11):v*v*(-11)+2*u*v*(-3)+u*u*(-8))-1.6;P([['M',x,y-2.6],['L',x+1.5,y],['L',x,y+1.4],['L',x-1.5,y],['Z']],shade(capeCol,1.35),'#d7bd8577',.3)}
 // Embroidered earned-cape insignia, attached to the moving cloth.
 if(capeItem){const mark=capeItem.includes('nil')?'wave':capeItem.includes('solaire')?'sun':capeItem.includes('chronos')?'hourglass':'diamond',mx=-13+mid*.6,my=-34;P([['M',mx-4,my-4],['L',mx+4,my-4],['L',mx+4,my+5],['L',mx-4,my+5],['Z']],null,trim,.65);if(mark==='wave')P([['M',mx-3,my],['Q',mx-1,my-3,mx,my],['Q',mx+2,my+3,mx+3,my]],null,trim,.9);else if(mark==='sun'){E(mx,my,2,2,trim);for(let k=0;k<6;k++){let a=k*Math.PI/3;line(mx+2.6*Math.cos(a),my+2.6*Math.sin(a),mx+3.7*Math.cos(a),my+3.7*Math.sin(a),trim,.55);}}else if(mark==='hourglass')P([['M',mx-3,my-3],['L',mx+3,my-3],['L',mx-3,my+3],['L',mx+3,my+3],['Z']],null,trim,.75);else P([['M',mx,my-4],['L',mx+3,my],['L',mx,my+4],['L',mx-3,my],['Z']],null,trim,.85);}
 // Deep cape folds with alternating lit ridges and occlusion troughs.
 for(let j=0;j<3;j++){let x=-13+j*6,end=hem+5+j*8;P([['M',x,-57],['C',x-5+mid,-41,end-4+mid,-20,end,-10],['Q',end+3,-8,end+5,-10],['C',end+1+mid,-25,x+3,-43,x,-57],['Z']],G(x-5,-45,x+5,-30,shade(capeCol,.36)+'99',shade(capeCol,1.18)+'88',shade(capeCol,.43)+'66'),null)}
 c.restore();
 const finish=silhouetteFinish(o.character);
 // Layered boots, greaves, straps and knee guards.
 for(let side of [-1,1]){
  let leg=rig?.legs.find(l=>l.side===side),x=side*6,fx=leg?leg.fx:x+side*swing,ky=leg?leg.knee[1]:-18-(air?3:0),kx=leg?leg.knee[0]:x+side*swing*.48,fy=leg?leg.fy:air?-5:0;
  // Extend the trouser panel inside the waist, as in Astréon wardrobe.close_hips.
  const hipX=leg?.hip?.[0]??x,hipY=leg?.hip?.[1]??-34;
  limb(hipX-side*2.7,hipY-3.4,hipX,hipY,Math.min(shape.thigh,4.5),shape.thigh,shade(col,.76),shade(col,.63));
  limb(hipX,hipY,kx,ky,shape.thigh,shape.knee,shade(col,.76));E(kx,ky,shape.knee*.96,shape.knee*.97,R(kx,ky,shape.knee+1,shade(col,1.08),shade(col,.76),shade(col,.58)),shade(col,.61));
  limb(kx,ky+1,fx,fy-7,shape.knee*.95,shape.calf,kind==='knight'?shade(metal,.8):'#8e7358','#302c2c',kind!=='knight');
  if(kind==='knight'&&!equipped){P([['M',kx-5,ky-4],['L',kx+5,ky-4],['L',kx+6,ky+1],['L',kx,ky+5],['L',kx-5,ky+1],['Z']],steel);P([['M',kx-3,ky+4],['L',kx+3,ky+4],['L',fx+3,fy-8],['L',fx-3,fy-8],['Z']],steel);line(kx,ky+5,fx,fy-9,'#eff2f5',.7)}
  else{for(let j=0;j<3;j++){line(kx-3,ky+5+j*3,kx+3,ky+6+j*3,'#bc9d76',.8)}}
  if(equipped){jointPlate(kx,ky,fx,fy-7,shape.calf+1,'shin');const w=shape.knee+.65;E(kx,ky,w,w*.82,R(kx,ky,w+1,shade(metal,1.5),metal,shade(metal,.45)),'#d7c295');}
  const bw=finish.bootWidth,bt=finish.bootToe;
  P([['M',fx-bw,fy-9],['L',fx+bw,fy-9],['Q',fx+bw*1.12,fy-5,fx+bw*1.48,fy-4],['Q',fx+bt+1.6,fy-3,fx+bt,fy+1],['L',fx-bw*1.45,fy+1],['Z']],G(fx-bw*1.45,fy-9,fx+bt,fy+1,'#b29573','#70543d','#493a31','#24282d'));line(fx-bw*1.2,fy,fx+bt-.6,fy,'#bd9c6e',.65);line(fx-bw,fy+1.4,fx+bt-.6,fy+1.4,'#182633',.65);for(let j=0;j<3;j++)line(fx-2+j*2,fy-5-j*.35,fx+j*2,fy-5-j*.35,'#c7ab8177',.55);
 }
 c.save();bodyTransform();
 // A16: inner shirt and split lower panels follow the pelvis/secondary motion,
 // behind the outer costume and belt. Existing reward IDs and rig unchanged.
 const wardrobe=wardrobeProfile(garment,o.character),tail=Math.max(-2.2,Math.min(2.2,(secondary?.tip??0)*.13)),hemY=-30+wardrobe.length;
 for(const side of [-1,1]){
  const w=wardrobe.width, x=side*w,edge=side*(w+1)+tail;
  P([['M',side*2,-34],['L',x,-34],['Q',x+tail*.4,-27,edge,hemY],['Q',side*5+tail,hemY+1,side*1.1+tail*.5,hemY-2-wardrobe.split*.45],['Z']],G(side*2,-33,edge,hemY,shade(col,.52),shade(col,.91),shade(col,.62)),shade(col,.42),.46);
  P([['M',side*3,-31],['Q',side*4+tail*.3,-26,side*5+tail,hemY-1]],null,shade(col,1.18)+'88',.55);
 }
 // Sculpted chest, rounded ribs and layered collar; these planes wrap under the belt.
 // Torso, leather undersuit, embroidered tabard and individual equipment.
 P(torsoOutline(o.character),R(-2,-49,19,shade(col,1.5),shade(col,1.03),shade(col,.66),shade(col,.33)));
 c.save();c.scale(finish.chestScale,1);
 P([['M',-11,-57],['Q',0,-61,11,-57],['Q',14,-52,11,-46],['Q',9,-40,0,-38],['Q',-10,-40,-12,-47],['Q',-15,-53,-11,-57],['Z']],kind==='knight'?R(-2,-53,17,'#f1f3eb',shade(metal,1.3),shade(metal,.76),'#34495e'):R(-3,-53,17,shade(col,1.54),shade(col,1.07),shade(col,.63),shade(col,.38)));
 P([['M',-11,-54],['Q',-6,-57,-1,-55],['Q',0,-50,-1,-47],['Q',-7,-45,-11,-49],['Z']],G(-12,-55,0,-46,shade(kind==='knight'?metal:col,1.5)+'bb',shade(kind==='knight'?metal:col,.8)+'00'),null);
 P([['M',1,-55],['Q',7,-57,12,-53],['Q',13,-48,9,-46],['Q',5,-45,1,-47],['Z']],G(0,-55,13,-46,shade(kind==='knight'?metal:col,1.45)+'aa',shade(kind==='knight'?metal:col,.65)+'22'),null);
 P([['M',-13,-43],['Q',0,-35,12,-43],['Q',7,-34,0,-34],['Q',-7,-34,-13,-43],['Z']],G(0,-43,0,-34,'#18263300','#18263388'),null);
 c.restore();
 if(kind==='knight'){
  P([['M',-10,-55],['Q',0,-58,10,-55],['L',7,-42],['L',0,-38],['L',-7,-42],['Z']],null,'#e2c491',.85);line(0,-55,0,-40,'#e9edf0',.7);
  for(let i=0;i<4;i++){P([['M',-9,-44+i*2],['Q',0,-39+i*2,9,-44+i*2]],null,'#253744',.75)}
  P([['M',-6,-34],['L',7,-34],['L',9,-19],['L',0,-23],['L',-8,-19],['Z']],G(-8,-33,9,-20,col,shade(col,.6)));line(0,-33,0,-24,'#e5c28a',.9);
 }else{
  P([['M',-12,-56],['L',-5,-44],['L',0,-36],['L',5,-44],['L',12,-56]],null,'#cfb37c',1);
  P([['M',-8,-34],['L',8,-34],['L',12,-18],['L',0,-22],['L',-12,-18],['Z']],cloth);
  for(let j=0;j<3;j++)line(-8+j*4,-33,-11+j*5,-20,shade(col,1.2),.7);
 }
 c.save();c.scale(finish.waistScale,1);
 P([['M',-13,-36],['L',13,-36],['L',12,-30],['L',-12,-30],['Z']],G(-12,-36,12,-30,'#7b593d','#48362c','#2b2626'));P([['M',-4,-37],['L',4,-37],['L',4,-30],['L',-4,-30],['Z']],null,'#e3c18a',1.1);line(0,-37,0,-30,'#e3c18a',.8);
 for(let i of [-9,-6,6,9])stud(i,-33);
 c.restore();
 if(kind==='ranger'||kind==='scout'){P([['M',-12,-55],['L',-8,-58],['L',12,-34],['L',9,-31],['Z']],G(-11,-55,12,-34,'#af906a','#4c3629'));for(let i=0;i<4;i++)stud(-8+i*5,-53+i*6);c.save();c.translate(-10,-35);c.rotate(secondary?.pouch??0);c.translate(10,35);P([['M',-14,-34],['L',-5,-35],['L',-5,-24],['L',-13,-23],['Z']],G(-14,-35,-5,-23,'#a18158','#473b2d'));c.restore()}
 if(kind==='mage'){gem(0,-48,2.4);for(let i=-1;i<=1;i++)P([['M',i*4,-29],['L',i*4+2,-25],['L',i*4,-21],['L',i*4-2,-25],['Z']],null,'#e3c18a',.6)}
 // V52.5: individual cloth folds, material highlights and role emblems.
 if(kind==='knight'){
  for(let j=0;j<5;j++){let x=-8+j*4;line(x,-53,x*.8,-44,'#eff5f766',.45)}
  for(let j=0;j<3;j++){E(-8+j*8,-49,.65,.65,'#eff1e5','#59636a')}
 }else{
  for(let side of [-1,1])for(let j=0;j<3;j++){let x=side*(4+j*2);P([['M',x,-55],['Q',x+side*2,-47,x*.75,-39]],null,j%2?shade(col,.65):shade(col,1.18),.45)}
  if(kind==='mage'){for(let j=0;j<4;j++){let x=-6+j*4;P([['M',x,-45],['L',x+1,-43],['L',x,-41],['L',x-1,-43],['Z']],null,'#dfc99a88',.45)}}
  if(kind==='scout'){line(-8,-47,8,-47,'#d7bc8888',.8);for(let j=0;j<4;j++)line(-7+j*4,-47,-7+j*4,-45,'#d7bc8888',.5)}
 }
 // A15: brushed steel versus cross-woven cloth on the base chest.
 if(detail){for(let j=0;j<(detail===2?7:3);j++){const x=-6+j*(detail===2?2:6);
  if(kind==='knight'){line(x,-52,x+.35,-45,shade(metal,1.48)+'55',.23);line(x+.55,-51,x+.9,-46,shade(metal,.55)+'44',.2);}
  else for(let k=0;k<(detail===2?5:3);k++){const y=-52+k*1.6;line(x-.42,y,x+.42,y,shade(col,1.32)+'55',.24);line(x,y+.3,x,y+.95,shade(col,.55)+'44',.23);}
 }}
 // Separate textile layers use the same torso transform; they never change rewards.
 if(garment==='traveler'){P([['M',-12,-56],['L',-5,-57],['L',1,-39],['L',-4,-35],['Z']],G(-12,-55,1,-35,shade(col,.58),shade(col,1.22)),trim,.65);P([['M',6,-56],['L',12,-53],['L',8,-37],['L',3,-36],['Z']],G(3,-55,12,-36,shade(col,1.25),shade(col,.62)),trim,.65);for(let n=0;n<3;n++)stud(7,-48+n*4);}
 else if(garment==='scholar'){P([['M',-9,-57],['Q',0,-61,9,-57],['L',8,-37],['L',-8,-37],['Z']],G(-9,-57,9,-37,shade(col,.7),shade(col,1.35),shade(col,.78)),trim,.85);for(let n=0;n<3;n++){P([['M',0,-53+n*5],['L',2.4,-51+n*5],['L',0,-49+n*5],['L',-2.4,-51+n*5],['Z']],null,trim,.65);}}
 else if(garment==='artisan'){P([['M',-9,-53],['L',9,-53],['L',11,-37],['L',-11,-37],['Z']],G(-10,-52,10,-37,shade(trim,.66),trim,shade(trim,.72)),shade(trim,.48),.7);P([['M',-6,-46],['L',6,-46],['L',5,-40],['L',-5,-40],['Z']],shade(trim,.84),shade(trim,.55),.65);line(-7,-57,-7,-53,trim,2);line(7,-57,7,-53,trim,2);}
 else{P([['M',-10,-55],['Q',0,-48,10,-55]],null,trim,.75);}
 // A16: tailored seams and overlapping closures, before the earned armor.
 // Distinct construction for each of the four legacy selectable garments.
 const seamInk=shade(col,.45),edgeInk=shade(trim,1.14),lining=shade(col,.67);
 function stitched(a,b,d,e,n=5){line(a,b,d,e,seamInk,.65);if(detail)for(let j=1;j<=n;j++){const f=j/(n+1),x=a+(d-a)*f,y=b+(e-b)*f;line(x-.38,y-.28,x+.38,y+.28,edgeInk+'bb',.23);}}
 if(garment==='traveler'){
  for(const side of [-1,1]){
   P([['M',side*wardrobe.collar,-59],['L',side*(wardrobe.width+.4),-55],['L',side*5,-43],['L',side*2,-49],['Z']],G(side*2,-58,side*11,-43,lining,shade(col,1.28),shade(col,.69)),seamInk,.5);
   stitched(side*wardrobe.collar,-57,side*5,-43);
  }
  P([['M',-8,-42],['L',-2,-44],['L',2,-40],['L',-6,-38],['Z']],G(-8,-44,2,-38,'#a88761','#694c37'),seamInk,.45);stud(-3,-41);
 }else if(garment==='scholar'){
  P([['M',-wardrobe.collar-1,-59],['Q',0,-55,wardrobe.collar+1,-59],['L',8,-55],['Q',0,-49,-8,-55],['Z']],G(-8,-59,8,-54,shade(trim,.66),trim,shade(trim,.83)),seamInk,.5);
  for(const side of [-1,1]){stitched(side*7,-54,side*6,-38,7);P([['M',side*6,-40],['Q',side*8,-37,side*6,-35]],null,edgeInk,.48);}
 }else if(garment==='artisan'){
  for(const side of [-1,1]){P([['M',side*5,-58],['L',side*8,-58],['L',side*8,-48],['L',side*5,-48],['Z']],G(side*5,-57,side*8,-48,'#bb9971','#684c38'),seamInk,.4);stud(side*6.5,-50);stitched(side*9,-45,side*10,-37);}
  P([['M',-4,-44],['Q',0,-43,4,-44],['L',3,-40],['L',-3,-40],['Z']],shade(trim,.82),seamInk,.42);
 }else{
  P([['M',-wardrobe.collar-1,-59],['Q',0,-55,wardrobe.collar+1,-59],['L',4,-53],['L',0,-51],['L',-4,-53],['Z']],G(-6,-59,6,-52,shade(col,.58),shade(col,1.22),lining),seamInk,.45);
  for(let j=0;j<3;j++){line(-1.5,-54+j*1.6,1.5,-54+j*1.6,edgeInk,.5);}
 }
 // Raised belt edge covers textile seam ends, without changing role accessories.
 P([['M',-wardrobe.waist,-35],['Q',0,-34,wardrobe.waist,-35]],null,'#b8976c',.48);
 // Delta's forged armor overlays the shared garment without changing the skeleton.
 if(equipped){
  const h=design.hem,r=design.crest;
  P([['M',-13,-55],['Q',0,-61-r,13,-55],['L',15,-45],['Q',12,-35-h,0,-33+h],['Q',-12,-35-h,-15,-45],['Z']],R(-2,-49,19,shade(metal,1.55),shade(metal,1.12),shade(metal,.64),shade(metal,.35)));
  P([['M',-11,-53],['L',0,-57-r*.55],['L',11,-53],['M',-10,-42],['Q',0,-35+h*.2,10,-42]],null,'#f1d8a1',.9);
  for(const s of [-1,1]){for(let k=0;k<3;k++)stud(s*(8+k*.7),-49+k*3);line(s*3,-51,s*8,-46,shade(metal,.54),.65);}
  E(0,-45,6.6,6.6,R(0,-45,7.5,shade(metal,.54),shade(metal,.37),shade(metal,.24)),'#dcc598');
  if(detail)for(const side of [-1,1])for(let j=0;j<(detail===2?6:3);j++){const x=side*(7+j*.85),y=-51+j*.7;line(x,y,x+side*1.45,y+2.1,shade(metal,1.44)+'66',.25);line(x,y+.7,x+side*1.1,y+2.5,shade(metal,.45)+'44',.22);}
  const emblem=design.emblem,ink='#f6e8b9';
  if(emblem==='flame')P([['M',0,-39],['Q',-7,-44,-1,-51],['Q',-3,-45,3,-48],['Q',8,-42,0,-39],['Z']],'#ffda91','#724f3c',.4);
  else if(emblem==='wave'){for(let i=0;i<2;i++)P([['M',-5,-46+i*3],['Q',-3,-49+i*3,0,-46+i*3],['Q',3,-43+i*3,5,-46+i*3]],null,'#e6f9ff',1.25);}
  else if(emblem==='mountain')P([['M',-5,-41],['L',-1,-50],['L',2,-45],['L',4,-48],['L',6,-41],['Z']],ink);
  else if(emblem==='bolt')P([['M',1,-51],['L',-5,-44],['L',-1,-44],['L',-2,-39],['L',5,-47],['L',1,-47],['Z']],ink);
  else if(emblem==='sun'){E(0,-45,2.5,2.5,ink);for(let n=0;n<8;n++){const a=n*Math.PI/4;line(3.5*Math.cos(a),-45+3.5*Math.sin(a),5.5*Math.cos(a),-45+5.5*Math.sin(a),ink,1);}}
  else if(emblem==='eclipse'||emblem==='moon'){E(0,-45,4.7,4.7,ink);E(emblem==='moon'?2.4:0,-46,emblem==='moon'?4.1:3.3,emblem==='moon'?4.1:3.3,shade(metal,.4));}
  else if(emblem==='circuit'){for(const s of [-1,1]){line(s*4,-50,s*4,-42,ink,1);line(s*4,-42,0,-42,ink,1);E(s*4,-50,1,1,ink);}E(0,-42,1.5,1.5,ink);}
  else if(emblem==='prism'){P([['M',0,-51],['L',5,-45],['L',0,-39],['L',-5,-45],['Z']],G(-5,-50,5,-39,'#f3fdff',metal,shade(metal,.5)),ink,.8);line(0,-51,0,-39,ink,.65);}
  else if(emblem==='gear'){for(let n=0;n<8;n++){const a=n*Math.PI/4;line(3*Math.cos(a),-45+3*Math.sin(a),5.5*Math.cos(a),-45+5.5*Math.sin(a),ink,2);}E(0,-45,3.8,3.8,ink);E(0,-45,1.6,1.6,shade(metal,.35));}
  else if(emblem==='rune'){P([['M',-3,-50],['L',-3,-40],['M',-3,-50],['L',4,-46],['L',-3,-43],['M',-3,-43],['L',4,-40]],null,ink,1.25);}
 }

 // Shoulder armor, articulated bracers and hands.
 let hx=rig?17+swing*.5+rig.cast*11:cast?28:air?19:17+swing*.5,hy=rig?-30-rig.cast*17:victory?-59:cast?-47:air?-39:-30,lhx=-19-swing*.35+(rig?rig.guard*9:0),lhy=-31-(rig?rig.guard*13:0);
 const arms=rig?.arms??expressive?.arms;
 if(arms?.length===2){[lhx,lhy]=arms[0].wrist;[hx,hy]=arms[1].wrist}
  if(!arms?.length&&expressive?.gesture){const g=Math.max(0,Math.min(1,expressive.gesture));hx+=4*g;hy-=15*g;}
 for(let side of [-1,1]){
  let arm=arms?.find(a=>a.side===side),ex=side===1?hx:lhx,ey=side===1?hy:lhy,el=arm?arm.elbow[0]:side*19,ely=arm?arm.elbow[1]:-40;
  const shoulder=kind==='knight'||equipped?metal:col;
  if(!equipped){const sx=arm?.shoulder?.[0]??side*15,sy=arm?.shoulder?.[1]??-48,w=finish.shoulderWidth*(kind==='knight'?1.17:1),h=finish.shoulderHeight;
  P([['M',sx-side*w,sy-h],['Q',sx,sy-h*2.1,sx+side*w,sy-h],['Q',sx+side*w*1.45,sy-1,sx+side*w*.85,sy+3],['Q',sx,sy+4,sx-side*w*.65,sy+1],['Z']],R(sx,sy-h,w*1.7,shade(shoulder,1.4),shade(shoulder,1.06),shade(shoulder,.78),shade(shoulder,.52)),shade(shoulder,.56),.48);
  P([['M',sx-side*w*.6,sy-h],['Q',sx+side*w*.35,sy-h*1.4,sx+side*w*.8,sy-.8]],null,'#d8bd83',.7);
  stud(sx+side*w*.45,sy-1);}
  // Short, tapered sleeve overlap reaches under the chest without moving the joint.
  const shx=arm?.shoulder?.[0]??side*15,shy=arm?.shoulder?.[1]??-48;
  limb(shx-side*4,shy-1.6,shx,shy,Math.max(3.8,shape.sleeve*.78),shape.sleeve,shade(col,.86),shade(col,.72));
  limb(shx,shy,el,ely,shape.sleeve,shape.forearm*.92,shade(col,.86));
  E(el,ely,shape.forearm*.96,shape.forearm*.92,R(el,ely,shape.forearm+.65,shade(col,1.08),shade(col,.76),shade(col,.57)),shade(col,.61));
  limb(el,ely,ex,ey,shape.forearm,shape.wrist,kind==='knight'?metal:'#987a59','#23303a',kind!=='knight');
  if(equipped){jointPlate(el,ely,ex,ey,shape.forearm+.5,'bracer');E(el,ely,shape.forearm*.77,shape.forearm*.72,R(el,ely,shape.forearm,shade(metal,1.45),metal,shade(metal,.52)),'#d7c295');articulatedShoulder(shx,shy,el,ely,side);}
  const hand=arm&&(rig?.pickupSide===side?arm.hand:side===1||!delta&&kind==='knight'?arm.heldHand:arm.hand);
  if(hand?.digits?.length===5){
   c.save();c.translate(ex,ey);c.rotate(arm.angle-Math.PI/2);
   // Three tapered phalanges per digit. The wrist origin is unchanged.
   for(const digit of hand.digits){
    for(let i=0;i<3;i++){let a=digit.points[i],b=digit.points[i+1],w=digit.radius*2*[1,.88,.68][i];
     line(a[0],a[1],b[0],b[1],'#43332d',w+.34);
     line(a[0],a[1],b[0],b[1],shade(skin,1.03-i*.10),w);
    }
   }
   E(0,-.55,2.65,2.85,R(0,-.7,3.6,shade(skin,1.35),skin,shade(skin,.68),shade(skin,.52)),'#43332d');
   line(-1.5,-.35,.8,.42,shade(skin,.80),.37);c.restore();
  }else{
   E(ex,ey,3.6,4.1,R(ex,ey,4.8,shade(skin,1.35),skin,shade(skin,.68),shade(skin,.52)),'#43332d');
   if(arm){c.save();c.translate(ex,ey);c.rotate(arm.angle-Math.PI/2);for(let i=0;i<4;i++){let x=-2.4+i*1.35;line(x,1.3,x+.45*arm.grip,3.3-.85*arm.grip,shade(skin,.64),.5)}line(-2.8,-.4,-1.7,1.2,shade(skin,.7),.7);c.restore()}
  }
 }
 // Class-specific silhouettes and equipment.
 if(delta){const sx=hx+(victory?3:12),sy=hy-(victory?22:14);line(hx-3,hy+9,sx,sy,'#2b2831',4.6);line(hx-3,hy+9,sx,sy,'#c29d6c',2.4);P([['M',sx-5,sy+3],['Q',sx-7,sy-6,sx,sy-9],['Q',sx+7,sy-6,sx+5,sy+3]],null,'#e4c18a',1.4);gem(sx,sy-2,cast?5.4:3.6);if(cast||victory)for(let k=0;k<5;k++){const a=t/260+k*Math.PI*2/5;E(sx+Math.cos(a)*11,sy+Math.sin(a)*8,1.2,1.2,magic);}}

 else if(kind==='knight'){
  if(rig?.pickupSide!==-1){c.save();c.translate(arms?lhx:lhx-1,arms?lhy:lhy-3);if(rig?.arms)c.rotate(-.16*rig.guard);P([['M',-9,-12],['L',8,-12],['L',10,3],['Q',7,13,0,17],['Q',-8,12,-10,3],['Z']],G(-10,-12,10,17,'#d3d9d8','#627b90','#293e53'),'#e3c18a',1);P([['M',-6,-9],['L',5,-9],['L',7,3],['L',0,12],['L',-6,3],['Z']],cloth,'#bca478');P([['M',0,-7],['L',2,-1],['L',6,1],['L',2,3],['L',0,9],['L',-2,3],['L',-6,1],['L',-2,-1],['Z']],gold);c.restore();}
  c.save();c.translate(hx,hy);c.rotate(rig?.cast!=null?.25+.87*rig.cast:cast?1.12:.25);P([['M',-2,2],['L',-3,-32],['L',0,-43],['L',3,-32],['L',2,2],['Z']],G(-3,-25,3,-25,'#4e677e','#f3f9ff','#a2b9cb','#4c6176'));line(0,-39,0,-2,'#f3f7fa',.7);P([['M',-8,-1],['Q',0,3,8,-1],['L',6,3],['L',-6,3],['Z']],gold);line(0,3,0,11,'#6b4b37',3);E(0,12,2.5,2.5,gold);c.restore()
 }else if(kind==='mage'){
  // An explorer's notebook replaces the non-Delta magic staff.
  c.save();c.translate(hx,hy);c.rotate(-.16);P([['M',-3,-12],['L',13,-12],['L',13,7],['L',-3,7],['Z']],G(-3,-12,13,7,'#78583d','#b79a71','#503c2f'),'#382e28',.8);P([['M',0,-10],['L',10,-10],['L',10,5],['L',0,5],['Z']],'#ede1bd','#997e57',.55);for(let n=0;n<4;n++)line(2,-7+n*2.7,8,-7+n*2.7,'#8a765b',.5);line(-1,-12,-1,7,'#d7bd85',.75);c.restore();
 }else if(kind==='ranger'){
  P([['M',-20,-55],['L',-13,-58],['L',-9,-27],['L',-18,-26],['Z']],G(-20,-57,-9,-27,'#b69569','#493b2d'));for(let i=0;i<3;i++){line(-18+i*3,-58,-17+i*3,-69,'#e3caa2',.75)}
  P([['M',hx+4,hy-19],['Q',hx+26,hy-5,hx+4,hy+20]],null,'#deb88b',2.7);P([['M',hx+4,hy-19],['L',hx+(cast?-8:4),hy],['L',hx+4,hy+20]],null,'#ebdfce',.65);if(cast)line(hx-8,hy,hx+26,hy,'#f2dfbd',1.1)
 }else{
  c.save();c.translate(hx,hy);c.rotate(cast?.8:.1);P([['M',-1,1],['L',4,-17],['L',13,-25],['L',9,-8],['L',3,2],['Z']],G(0,-18,13,-9,'#eef5f7','#7592a6','#32495c'));line(-3,1,7,5,'#dcb87d',2);c.restore();
  P([['M',-18,-35],['L',-8,-38],['L',-4,-29],['L',-15,-25],['Z']],G(-18,-35,-4,-25,'#d4c3a0','#77634d'));line(-14,-31,-7,-33,'#594e41',.6)
 }
 // Torso embroidery must stay in the torso coordinate system.
 for(let j=0;j<5;j++){const y=-30+j*2;line(-5-j*.35,y,-4-j*.35,y+.7,'#e3c18a',.42);line(5+j*.35,y,4+j*.35,y+.7,'#e3c18a',.42);}
 if(kind==='knight'){P([['M',0,-29],['L',2.4,-26],['L',0,-23],['L',-2.4,-26],['Z']],gold,null);}
 else if(kind==='scout'){P([['M',-3,-26],['L',0,-29],['L',3,-26],['M',-3,-23],['L',0,-26],['L',3,-23]],null,'#e3c18a',.65);}
 // Collar inset remains attached to the torso, under the neck rotation.
 P([['M',-7,-59],['Q',-7,-64,0,-64],['Q',7,-64,7,-59],['L',5,-57],['Q',0,-59,-5,-57],['Z']],G(-7,-64,7,-57,shade(col,.55),shade(col,1.08),shade(col,.72)),shade(col,.60),.45);
 // A14: bridge the torso collar to the head before its local rotation; the neckline cannot detach when nodding.
 const neckBase=shape.neck;P([['M',-neckBase,-59],['Q',-neckBase-.4,-62,-neckBase*.87,-67],['L',neckBase*.87,-67],['Q',neckBase+.4,-62,neckBase,-59],['Q',0,-57,-neckBase,-59],['Z']],G(-neckBase,-65,neckBase,-59,shade(skin,.68),skin,shade(skin,.85)),shade(skin,.72),.35);
 // The neck base is the fixed rotation anchor. The 3D yaw is approximated by a small 2D tilt.
 const pitch=Number(rig?.headPitch??expressive?.headPitch)||0,yaw=Number(rig?.headYaw??expressive?.headYaw)||0;
 c.save();c.translate(0,-62);c.rotate(Math.max(-.11,Math.min(.11,Math.max(-1,Math.min(1,expressive?.nod||0))*.05+pitch*Math.PI/180*.55+yaw*Math.PI/180*.20)));c.translate(0,62);
 // Scale around the neck anchor, which remains attached to the collar.
 c.translate(0,-62);c.scale(faceProfile.width,faceProfile.height);c.translate(0,62);
 // V41 — four equally equipped heroines. Hair layers follow the secondary-motion rig.
 const hairLight=shade(hair,1.35),hairDark=shade(hair,.54),hs=hairShift*.7,customHair=salonProfile(o.hairstyle);
 if(customHair){const {kind:k,variant:v}=customHair;
  // Hair back layers are attached to the existing articulated head transform.
  if(k==='long'||k==='bob'){const length=k==='bob'? -61-v*3:-47-v*3;for(const s of [-1,1]){P([['M',s*9,-84],['Q',s*18,-77,s*(14+v),-64],['Q',s*(18+v)+hs,length-6,s*10+hs,length],['Q',s*6+hs,length+2,s*8,-66],['Z']],G(-15,-84,15,length,hairDark,hairLight,hair),hairDark,.35);for(let n=0;n<3;n++)P([['M',s*(10+n*1.2),-77],['Q',s*(14+n)+hs,-65,s*(9+n)+hs,length+2]],null,n===1?hairLight:hairDark,.45);}}
  if(k==='braid'){const sides=v===1?[-1,1]:[v===2?1:-1];for(const s of sides){for(let j=0;j<8;j++){let x=s*(12+(v===2?2:0))+hs*j/7+(j%2?1:-1),y=-70+j*3;E(x,y,3.8-j*.21,3.15,hair,j%2?hairLight:hairDark);}line(s*12+hs-2,-48,s*12+hs+2,-48,'#d7bd85',1.25);}}
  if(k==='loc'&&v!==2){const n=v===1?7:4;for(let j=0;j<n;j++){let x=-14+j*4.6,y=-76+j%2;P([['M',x,y],['Q',x-3+hs,y+9,x+hs,y+(v===1?25:13)]],null,hairDark,3.8);P([['M',x-.5,y],['Q',x-2.5+hs,y+8,x-.5+hs,y+(v===1?25:13)]],null,hairLight,1.25);}}
  if(k==='tie'){if(v===2){P([['M',-11,-83],['Q',-23,-79,-19+hs,-65],['Q',-27+hs,-54,-16+hs,-44],['Q',-12+hs,-54,-13+hs,-65],['Z']],G(-25,-80,-12,-44,hairDark,hairLight,hair),hairDark,.45);line(-16,-77,-11,-78,'#d7bd85',1.3);}else{let x=v===0?-8:-14,y=v===0?-91:-73;E(x,y,6,5,G(x-6,y-5,x+6,y+5,hairDark,hairLight,hair),hairDark);P([['M',x-4,y],['Q',x,y-6,x+4,y]],null,hairLight,.6);}}
 }else if(feminine){
  if(kind==='knight'){ // tied back, articulated braid emerges behind the helmet
   P([['M',-9,-80],['Q',-21,-76,-18,-65],['Q',-20+hs,-56,-16+hs,-46],['L',-11+hs,-49],['Q',-12,-62,-6,-70],['Z']],G(-22,-78,-8,-46,hairLight,hair,hairDark));
   for(let j=0;j<6;j++)E(-16+hs*j/6+(j%2?1.2:-1.2),-67+j*3.1,3.8-j*.23,3.3,hair,j%2?hairLight:hairDark);line(-16+hs,-49,-11+hs,-49,'#d7bd85',1.8);
  }else if(kind==='mage'){ // long waves under the hat
   P([['M',-10,-81],['C',-22,-77,-15,-64,-19+hs,-57],['Q',-22+hs,-50,-15+hs,-43],['Q',-8+hs,-47,-9,-59],['L',1,-77],['Z']],G(-22,-77,-4,-48,hairDark,hairLight,hair));
   for(let j=0;j<3;j++)P([['M',-14+j*3,-76],['C',-19+j*3,-66,-12+j*2+hs,-57,-16+j*3+hs,-47]],null,hairLight,.55);
  }else if(kind==='ranger'){ // braid under the hood
   for(let j=0;j<7;j++)E(-11+hs*j/7+(j%2?1:-1),-67+j*3.1,3.7-j*.18,3.1,hair,j%2?hairLight:hairDark);line(-13+hs,-48,-8+hs,-48,'#d7bd85',1.4);
  }else{ // short bob and side lock
   P([['M',-10,-82],['Q',-19,-76,-15,-59],['Q',-9+hs,-57,-5,-63],['L',-5,-78],['Z']],G(-17,-82,-4,-61,hairDark,hairLight,hair));
  }
 }
 // Cou et tête restent dans le même calque articulé.

 // Face with natural proportions, hair strands, sculpted headgear.
 const front=Math.max(0,Math.min(1,Number(rig?.front??expressive?.front)||0)),sideView=1-front,features=portraitProfile(o.character);
 // A single continuous face geometry replaces the old extreme horizontal squeeze.
 const neck=shape.neck/faceProfile.width;P([['M',-neck,-59],['L',-neck,-66],['L',neck,-66],['L',neck+1,-59],['Z']],G(-neck,-66,neck+1,-59,shade(skin,.72),skin));
 // The far ear belongs behind the face and must never overlap the cheek.
 if(front>.08){c.save();c.globalAlpha=front;E(faceProfile.temple+.4,-71,1.75,2.65,shade(skin,.8),'#6b5344');c.restore();}
 P(faceOutline(o.character,front),R(2,-74,15,shade(skin,1.24),shade(skin,1.06),shade(skin,.88),shade(skin,.68)),shade(skin,.50),.40);
 E(-faceProfile.temple+.7,-71,1.8,2.6,shade(skin,.85),shade(skin,.57));
 P([['M',-faceProfile.temple+.4,-72.2],['Q',-faceProfile.temple+1.6,-71.7,-faceProfile.temple+.65,-69.9]],null,shade(skin,.69),.38);
 P(customHair?salonOutline(o.hairstyle):hairOutline(o.character),G(-12,-89,10,-70,shade(hair,1.45),hair,shade(hair,.56)),shade(hair,.52),.32);
 for(let j=0;j<7;j++){const k=customHair?.kind??faceProfile.haircut;P(crownStrand(k,customHair?.variant??0,j,7,hairShift),null,shade(hair,j%3===0?1.40:1.17),k==='curl'?.58:.42);}
 if(customHair?.kind==='loc'){for(let j=0;j<5;j++)P([['M',-9+j*4,-83],['Q',-6+j*3.4,-89, -4+j*3,-81]],null,hairDark,.9);}
 if((customHair?.kind??faceProfile.haircut)==='cropped'||(customHair?.kind??faceProfile.haircut)==='bob'||customHair?.kind==='crop'){for(let j=0;j<4;j++)line(-8+j*.9,-76,-8+j*.9,-71,shade(hair,.8+j*.11),.38);}
 // A15: individual fine strands nested inside the crown, following hair motion.
 if(detail)for(let j=0;j<(detail===2?8:3);j++){const x=-5.1+j*(detail===2?1.35:4.7),bend=customHair?.kind==='curl'?Math.sin(j)*.85:customHair?.kind==='sweep'?1.1:.35;P([['M',x,-85],['Q',x+bend+hs*.10,-84,x+.6+bend+hs*.15,-82.5]],null,shade(hair,j%3?1.2:.67)+'66',.22);}
 // A13: eyes follow the same target from frontal and profile views.
 const dynamics=faceDynamics({time:t,character:o.character,cue:expressive,rig,pose:o.pose});
 const brow=faceProfile.brow+(hurt?.55:cast?-.25:0)-dynamics.browLift;
 const eyeCenter=6.7*sideView+features.eyeSpacing*front,eyeOpen=.85*faceProfile.eyeOpen*features.eyeHeight,ey=features.eyeY;
 function drawEye(ex,opacity,profile){
  if(opacity<=.005)return;c.save();c.globalAlpha=opacity;
  const w=(features.eyeWidth+.14*front)*faceProfile.eye,tilt=features.eyeTilt*(ex<0?-1:1);
  const inward=ex<0?1:-1, pinch=dynamics.browPinch;
  P([['M',ex-2.8,-75+brow+(inward<0?pinch*.45:0)],['Q',ex,-76.2-dynamics.browLift*.45+(1-faceProfile.browWeight)*.55,ex+2.8,-74.7+brow+(inward>0?pinch*.45:0)]],null,shade(hair,.72),.8*faceProfile.browWeight);
  const h=eyeOpen*dynamics.open, leftY=ey+tilt*.3*dynamics.open,rightY=ey-tilt*.3*dynamics.open;
  if(dynamics.open>.045){
   P([['M',ex-w,leftY],['Q',ex,ey-2*h,ex+w,rightY],['Q',ex,ey+1.6*h,ex-w,leftY],['Z']],'#eee8df',shade(skin,.62),.26);
   // Limit iris travel and size to the visible opening. At partial closure the iris
   // shrinks vertically rather than crossing the eyelid. No canvas clip required.
   if(dynamics.open>.20){
    const ix=faceClamp(.22*profile+dynamics.gazeX*.76,-w*.31,w*.31);
    const iy=faceClamp(dynamics.gazeY*.27*h,-h*.19,h*.13);
    const rx=Math.min(.86,w*.35),ry=Math.min(.76,h*.42);
    E(ex+ix,ey+iy,rx,ry,shade(faceProfile.iris,.57));
    E(ex+ix,ey+iy,rx*.74,ry*.80,shade(faceProfile.iris,1.16));
    E(ex+ix,ey+iy,rx*.45,ry*.65,'#19282c');
    E(ex+ix-rx*.32,ey+iy-ry*.37,rx*.22,ry*.23,'#fff7e5');
   }
   P([['M',ex-w,leftY],['Q',ex,ey-2*h,ex+w,rightY]],null,shade(skin,.48),.46);
  }else P([['M',ex-w,ey],['Q',ex,ey+.22,ex+w,ey]],null,shade(skin,.48),.48);
  c.restore();
 }
 drawEye(-features.eyeSpacing,front,0);drawEye(eyeCenter,1,sideView);
 P([['M',9*sideView,-71],['Q',(10+faceProfile.nose)*sideView-.7*front,-69,(11.4+faceProfile.nose)*sideView+1.4*front,-68],['L',9.4*sideView,-67.6]],null,shade(skin,.74),.48);
 if(front>.15){c.save();c.globalAlpha=front;P([['M',-.45,-71],['Q',-features.noseWidth,-69,-features.noseWidth,-68.5],['Q',0,-67.8,features.noseWidth,-68.5]],null,shade(skin,.73),.42);c.restore();}
 // Rounded cheekbone, jaw plane and reflected light (no flat circular highlights).
 P([['M',-5,-72],['Q',0,-75,4,-72],['Q',1,-68,4,-66],['Q',0,-64,-3,-67],['Z']],G(-6,-73,5,-65,shade(skin,.64)+'88',shade(skin,1.11)+'55',shade(skin,.8)+'00'),null);
 P([['M',-4,-65],['Q',0,-61,5,-61],['L',8,-64],['Q',1,-63,-4,-65],['Z']],G(0,-66,0,-60,shade(skin,.82)+'00',shade(skin,.76)+'88'),null);
 // Subtle cheek plane and reflected light, rather than a hard spot.
 P([['M',1,-69.2],['Q',4,-70.2,6.2,-68.4],['Q',3.6,-67.5,1,-69.2],['Z']],G(1,-70,6,-67,shade(skin,1.08)+'77',skin+'00'),null);
 P([['M',-3,-65],['Q',0,-61.5,4,-61.7]],null,shade(skin,.84),.5);
 line(9.4*sideView,-70,10.8*sideView+1.1*front,-68.7,shade(skin,1.15),.45);
 P([['M',-7,-72],['Q',-5,-74,-5,-70],['L',-6,-69]],null,shade(skin,.66),.48);
 // A15: warm cheek and reflected chin tones, without noise over eyes or mouth.
 if(detail){const cheekX=4.2+sideView*2;P([['M',cheekX-1.6,-68],['Q',cheekX,-69,cheekX+1.5,-68],['Q',cheekX,-66.4,cheekX-1.6,-68],['Z']],R(cheekX,-68,2.4,shade(skin,1.08)+'77',shade(skin,.91)+'22',skin+'00'),null);
 if(detail===2)P([['M',-2,-63],['Q',0,-62.2,2,-63]],null,shade(skin,1.18)+'66',.28);}
 const mouthLevel=Number.isFinite(o.mouth)?o.mouth:Math.max(0,Math.min(1,expressive?.mouth||0));
 const smile=dynamics.expression;
 const aperture=Math.max(0,Math.min(1,mouthLevel)),half=features.lipWidth*faceProfile.mouthWidth*Math.max(.45,Math.min(1,expressive?.mouthWidth??.8));
 const cx=6*sideView,cy=features.lipY,corner=cy-smile*.45,lipMid=cy+smile*(.35+features.lipCurve*.25),gap=2.5*aperture,up=lipMid-.22*gap,low=lipMid+.78*gap;
 if(gap>0.001){
  P([['M',cx-half,corner],['Q',cx,2*up-corner,cx+half,corner],['Q',cx,2*low-corner,cx-half,corner],['Z']],G(cx,up,cx,low,'#4e2d2b','#875349','#5d3430'),shade(skin,.67),.36);
  const teeth=Math.min(.48,gap*.30)*Math.max(0,Math.min(1,expressive?.teeth??0));
  if(teeth>.025)P([['M',cx-half*.52,up+.12],['Q',cx,up-.12,cx+half*.52,up+.12],['Q',cx,up+teeth*1.5,cx-half*.52,up+.12],['Z']],'#e1c4ab',null);
 }else P([['M',cx-half,corner],['Q',cx,2*lipMid-corner,cx+half,corner]],null,shade(skin,.62),.55);
 P([['M',cx-half*.58,lipMid+.48+gap*.6],['Q',cx,lipMid+.8+gap*.85,cx+half*.58,lipMid+.48+gap*.6]],null,shade(skin,1.10),.35);

 if(!bare){if(front>.12&&kind!=='mage'){P([['M',-13,-66],['Q',-17,-82,-8,-88],['Q',0,-93,9,-88],['Q',17,-82,13,-66],['L',10,-69],['L',8,-76],['Q',0,-80,-8,-76],['L',-10,-69],['Z']],kind==='knight'?steel:cloth,kind==='knight'?'#dce4e9':trim,.8);P([['M',-11,-79],['Q',0,-85,11,-79]],null,trim,.85);}
 else if(kind==='knight'){
  P([['M',-13,-65],['L',-14,-78],['Q',-9,-90,2,-89],['Q',14,-86,14,-77],['L',12,-74],['L',-3-7*front,-75],['L',-4-7*front,-65],['Z']],G(-14,-87,14,-66,'#3b4e62','#dbe4e9','#8195a8','#354957'),'#223647',.7);
  P([['M',-13,-77],['Q',-1,-85,13,-77]],null,'#f0d7a2',1);line(-3,-75,12,-74,'#e5e9ec',.9);P([['M',-5,-86],['Q',-14,-94,-21,-88],['Q',-13,-88,-9,-82]],G(-21,-92,-5,-83,shade(col,1.4),col));
 }else if(kind==='mage'){
  P([['M',-15,-77],['Q',-10,-88,-9,-99],['Q',1,-93,4,-88],['L',15,-77],['Z']],G(-12,-99,15,-77,shade(col,.5),shade(col,1.4),col),'#302d40');
  P([['M',-22,-77],['Q',0,-82,23,-77],['L',19,-73],['Q',0,-77,-19,-73],['Z']],cloth,'#d7ba84');line(-12,-81,11,-81,'#d7ba84',.8);gem(1,-82,1.7)
 }else if(kind==='ranger'){
  P([['M',-11,-62],['Q',-22,-80,-8,-89],['Q',4,-95,16,-79],['L',7,-77],['Q',-4,-79,-5,-65],['Z']],G(-18,-89,16,-62,shade(col,.45),shade(col,1.4),col,shade(col,.5)));P([['M',-11,-62],['Q',-17,-80,-8,-87],['Q',4,-92,16,-79]],null,'#c5b07f',.75)
 }else{
  P([['M',-12,-66],['Q',-17,-84,-5,-89],['Q',7,-89,13,-80],['L',8,-77],['L',-4,-78],['L',-6,-65],['Z']],cloth);P([['M',-12,-79],['Q',0,-84,13,-79]],null,'#dfc392',1);P([['M',-10,-65],['L',4,-64],['L',1,-59],['L',-9,-58],['Z']],G(-10,-65,4,-58,shade(col,1.35),shade(col,.55)));
 }
 }
 if(!customHair&&feminine&&front<.45){
  if(kind==='ranger'||kind==='mage'){P([['M',-4,-77],['Q',-9,-70,-6,-63],['Q',-5,-59,-7+hs,-54],['Q',-1+hs,-57,-2,-65],['Q',-4,-71,1,-77],['Z']],G(-9,-75,1,-55,hairDark,hairLight,hair));line(-5,-70,-4+hs,-59,hairLight,.55);}
  else if(kind==='scout'){P([['M',-5,-78],['Q',0,-82,8,-77],['Q',3,-75,-1,-72],['L',-3,-67],['Q',-7,-69,-5,-78],['Z']],G(-6,-79,8,-70,hairDark,hairLight,hair));}
  else{P([['M',-4,-74],['Q',-6,-69,-3,-64],['L',0,-65],['Q',-2,-70,0,-74],['Z']],hair);}
 }
 if(o.headItem==='diademe-or'){P([['M',-12,-77],['L',-13,-85],['L',-5,-81],['L',0,-88],['L',5,-81],['L',13,-85],['L',12,-77],['Z']],gold,'#f8e0a1',.8);gem(0,-81,1.8,'#39b7b3')}

 if(o.headItem==='diademe-batisseur'){P([['M',-12,-77],['L',-12,-83],['L',-4,-83],['L',-4,-86],['L',4,-86],['L',4,-83],['L',12,-83],['L',12,-77],['Z']],gold,'#f8e0a1',.8);gem(0,-82,2,'#f1c57b')}
 if(o.headItem==='diademe-cyber'){P([['M',-13,-78],['L',-9,-84],['L',9,-84],['L',13,-78],['L',7,-76],['L',-7,-76],['Z']],steel,'#e3b5ff',.8);line(-7,-80,7,-80,'#c095ef',1.8);gem(0,-80,2,'#c095ef')}
 // Final material accents on the visible headgear, without changing silhouette.
 if(!bare&&front<=.12){if(kind==='knight'){P([['M',-11,-81],['Q',-7,-87,1,-87]],null,'#edf4f5',.7);for(let j=0;j<3;j++)E(-11,-75+j*3,.65,.65,'#c9d4db')}
 else if(kind==='mage'){for(let j=0;j<3;j++){let x=-9+j*5,y=-80-Math.abs(j-1)*2;P([['M',x,y-1.6],['L',x+1.3,y],['L',x,y+1.6],['L',x-1.3,y],['Z']],null,'#e1cc91',.45)}}
 else{P([['M',-12,-79],['Q',-8,-85,-3,-86]],null,shade(col,1.45),.65);for(let j=0;j<3;j++)line(-10,-73+j*3,-9,-72+j*3,'#e2cb9188',.5)}
 }
 c.restore();
 if(o.headItem==='amulette-valombre'){line(-5,-63,0,-55,'#eed5a0',1);line(0,-55,5,-63,'#eed5a0',1);gem(0,-55,2.4,'#75dfb1')}
 // Legacy earned crystals remain wearable, with no glow or gameplay power.
 if(o.ornamentItem||ornament!=='#b3dcf0'&&!delta){line(4,-54,8,-49,'#b79a71',.7);gem(8,-49,2.2,ornament);}
 // Shared fine leather seams, fasteners and textile edge detail, after the articulated layers.
 for(const side of [-1,1]){P([['M',side*8,-29],['Q',side*10,-25,side*9,-21]],null,shade(col,1.26),.65);for(let n=0;n<3;n++)line(side*(8+n*.4),-28+n*2,side*(9+n*.4),-27+n*2,'#d7bd8577',.5);}
 if(delta&&o.accessory==='scarf'){P([['M',-9,-60],['L',11,-60],['L',9,-56],['L',-8,-56],['L',-16-(secondary?.tip??0)*.3,-47],['L',-14,-58],['Z']],G(-12,-60,11,-48,'#a8e4d1','#4f9d99','#30555a'),'#26343c',.65);}
 if(delta&&o.accessory==='amulet')gem(0,-56,2.3,'#e5c789');
 c.restore(); // torso transform
 c.restore()
}
root.AstreonHero120={hero,portraitFinish:'S02',silhouetteRevision:'S03',silhouetteFinish,crownStrand,artVersion:'52.5',renderStyle:'sculpted-materials',avatarRevision:'A4',anatomyRevision:'A14',materialRevision:'A15',wardrobeRevision:'A16',armorRevision:'A17',lightingRevision:'A18',lightingFrame,armorJointFrame,wardrobeProfile,materialDetail,facialProfile,faceOutline,bodyProfile,torsoOutline,armorDesign,portraitProfile,hairOutline,salonProfile,salonOutline,faceDynamics,cacheMetrics};
})(globalThis);