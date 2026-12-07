/* A1-A2: use the same articulated renderer as DNB, Pyramides and Alchimiste.
 * Delta retains its spell staff and armor; the original renderer remains an offline fallback. */
(function(root){'use strict';
const old=root.MicroHeroes,shared=root.AstreonHero120;if(!old||!shared?.hero)return;
const roles=['ranger','scout','knight','mage'],defaults={...old.defaults};for(const role of roles)defaults[role+'-f']={...defaults[role]};
function options(o={}){return {...o,character:Object.hasOwn(defaults,o.character)?o.character:'ranger',personalPreview:true,universe:'delta',scale:(o.scale||1)*.86,headItem:o.headItem||'',capeColor:o.capeColor||o.outfit};}
function draw(c,o={}){const rig=o.rigPose??(o.pose==='victory'?root.DeltaAvatarMotion?.victory(o.time||0):undefined);return shared.hero(c,options({...o,rigPose:rig}));}
function portrait(kind,colors,accessory,armor,magic){const cv=root.document?.createElement('canvas');if(!cv||typeof cv.toDataURL!=='function')return null;cv.width=480;cv.height=560;const c=cv.getContext('2d');if(!c)return null;const g=c.createLinearGradient(0,0,480,560);g.addColorStop(0,'#1b2b45');g.addColorStop(1,'#465472');c.fillStyle=g;c.fillRect(0,0,480,560);c.beginPath();c.ellipse(240,264,165,204,0,0,Math.PI*2);c.fillStyle='#b9c9ed15';c.fill();c.strokeStyle='#dfd8bb40';c.lineWidth=3;c.stroke();draw(c,{character:kind,...colors,accessory,armor,magic,x:214,y:490,scale:4.7,time:120,pose:'idle',actorCue:{front:.55,expression:.24}});return cv.toDataURL('image/png');}
root.MicroHeroes={...old,defaults,draw,portrait,sharedAvatarRevision:'A1-A2'};
})(globalThis);
