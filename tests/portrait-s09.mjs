import assert from 'node:assert/strict';
import {portraitComposition,drawCinematicPortrait} from '../shared/cinematic-portrait.mjs';
import {choices,defaultAvatar,appearance,validateAvatar} from '../pyramides/rules.mjs';
let cases=0,painted=0;
const grad={addColorStop:()=>{}};
const c=new Proxy({canvas:{width:240,height:260},createLinearGradient:()=>grad,createRadialGradient:()=>grad},{get:(o,k)=>k in o?o[k]:(...a)=>{for(const n of a)if(typeof n==='number')assert.ok(Number.isFinite(n));}});
for(const character of choices.character)for(const mode of ['bust','full'])for(const light of ['daylight','torch','moonlight','crystal'])for(const garment of choices.garment){
 const original={...defaultAvatar,character,garment,headwear:'none'};
 const avatar=validateAvatar(original,[]),a=appearance(avatar),before=JSON.stringify(a);
 const p=portraitComposition(character,{width:240,height:260,mode,light});
 assert.ok(p.y-99*p.scale>=0&&p.x===120);
 if(mode==='bust')assert.ok(p.y>260);else assert.ok(p.y<260);
 assert.equal(drawCinematicPortrait(c,{hero:(ctx,opts)=>{painted++;assert.equal(opts.character,character);assert.equal(opts.garment,garment);assert.equal(opts.personalPreview,true);assert.equal(opts.sceneLighting.preset,light);assert.equal(opts.scale,p.scale);}},a,{mode,light}),true);
 assert.equal(JSON.stringify(a),before);cases++;
}
assert.equal(drawCinematicPortrait(null,null,{}),false);
assert.equal(painted,cases);
console.log('S09_PORTRAITS_OK : '+cases+' configurations, cadrage, intégrité avatar et éclairages');
