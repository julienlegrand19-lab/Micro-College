// Localized, restrained lighting; no changes to world coordinates or hit testing.
const palettes={signes:['#b68cff','#201132'],pythagore:['#ffd69b','#35251b'],thales:['#b6f5f0','#15333c'],decimaux:['#91d9ff','#111b40'],fractions:['#ffe6a4','#173b40'],scratch:['#ff9fcf','#30152f'],pyramides:['#ffdf9a','#49301c'],alchimiste:['#b9edb1','#16352d'],dnb:['#ffe3ad','#252039']};
export function lightScene(c,world,t,reduced=false,w=960,h=540){
 const [warm,cool]=palettes[world]||palettes.dnb;
 c.save();const sky=c.createRadialGradient(w*.23,h*.12,0,w*.23,h*.12,w*.75);sky.addColorStop(0,warm+'24');sky.addColorStop(.65,warm+'05');sky.addColorStop(1,warm+'00');c.fillStyle=sky;c.fillRect(0,0,w,h);
 const edge=c.createRadialGradient(w*.5,h*.48,h*.32,w*.5,h*.48,w*.59);edge.addColorStop(0,cool+'00');edge.addColorStop(1,cool+'30');c.fillStyle=edge;c.fillRect(0,0,w,h);c.restore();
}
export function groundLight(c,x,y,world,t,reduced=false){const [warm]=palettes[world]||palettes.dnb;const a=reduced?.7:.7+.15*Math.sin(t*.0017+x);c.save();c.translate(x,y);c.scale(1,.36);const g=c.createRadialGradient(0,0,3,0,0,48);g.addColorStop(0,warm+'65');g.addColorStop(1,warm+'00');c.globalAlpha=a;c.fillStyle=g;c.fillRect(-48,-48,96,96);c.restore();}
