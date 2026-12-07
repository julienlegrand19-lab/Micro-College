import assert from 'node:assert/strict';import vm from 'node:vm';import {readFile} from 'node:fs/promises';import {choices,defaultAvatar,validateAvatar,appearance} from '../pyramides/rules.mjs';const box={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),box);const art=box.AstreonHero120;const styles=choices.hairstyle.filter(x=>x!=='role');assert.equal(styles.length,24);const old={...defaultAvatar};delete old.hairstyle;assert.equal(validateAvatar(old,[]).hairstyle,'role');assert.equal(validateAvatar({...old,hairstyle:'invalid'},[]),null);assert.equal(new Set(styles.map(id=>JSON.stringify(art.salonProfile(id)))).size,24);
function draw(opts){let depth=0,ops=[];const g={addColorStop(x,col){assert.ok(Number.isFinite(x));assert.match(col,/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i);ops.push(['color',col])}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return g},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return g}};for(const k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a]);};art.hero(c,{personalPreview:true,time:1000,headwear:'none',...opts});assert.equal(depth,0);return JSON.stringify(ops);}
let n=0;for(const character of choices.character){const variants=new Set();for(const hairstyle of styles){const saved=validateAvatar({...defaultAvatar,character,hairstyle},[]);assert.ok(saved);assert.equal(appearance(saved).hairstyle,hairstyle);for(const front of [0,.5,1]){const v=draw({...appearance(saved),headwear:'none',actorCue:{front}});if(front===1)variants.add(v);n++;}}assert.equal(variants.size,24,'24 different rendered geometries on '+character);}console.log('AVATAR_A12_OK : '+n+' vues, 24 coiffures indépendantes, huit visages et compatibilité');
 // A13 regression matrix: all eight identities, viewpoints, gaze directions and eyelid positions.
 let a13=0;
 for(const character of choices.character){
  const at=(cue,pose='idle',time=1000,rig={})=>art.faceDynamics({character,cue,pose,time,rig});
  assert.equal(at({blink:1}).open,0);
  assert.equal(at({blink:0}).open,1);
  assert.equal(at({gaze:1},'idle',1000,{gaze:-1}).gazeX,-1);
  assert.equal(at({gaze:9,gazeY:-9}).gazeX,1);
  assert.equal(at({gaze:9,gazeY:-9}).gazeY,-1);
  assert.equal(at({expression:0},'victory').expression,0);
  assert.ok(at({},'victory').expression>0);
  assert.ok(at({},'hurt').expression<0);
  assert.ok(at({},'cast').browPinch>0);
  const motion=Array.from({length:500},(_,i)=>at({},'idle',i*10));
  assert.ok(motion.some(f=>f.blink>.9));assert.ok(motion.some(f=>f.blink===0));
  assert.ok(motion.some(f=>Math.abs(f.gazeX)>.05));
  assert.deepEqual(at({},'idle',-100),at({},'idle',-100));
  assert.ok(at({blink:NaN,gaze:Infinity},'idle',NaN).open>=0);
  for(const front of [0,.5,1])for(const blink of [0,.5,1]){
    const results=[];
    for(const gaze of [-1,0,1])for(const gazeY of [-1,0,1]){
      const ops=draw({character,actorCue:{front,blink,gaze,gazeY}});
      results.push(ops);a13++;
    }
    if(blink===0)assert.ok(new Set(results).size>1,'gaze must alter geometry, including frontal views');
    if(blink===1)assert.equal(new Set(results).size,1,'closed eyes hide gaze');
  }
 }
 console.log('AVATAR_A13_OK : '+a13+' vues ; clignements, regards, états et priorité du rig');

 // A14: preserve identities and validate anatomy across motion, garment and armor.
 const bodies=new Set();let a14=0;
 for(const character of choices.character){
  const p=art.bodyProfile(character);bodies.add(JSON.stringify(p));
  assert.ok(p.thigh>p.knee&&p.knee>p.calf);
  assert.ok(p.sleeve>p.forearm&&p.forearm>p.wrist);
  assert.ok(p.pelvis>=p.waist&&p.neck<p.shoulder*.5);
  assert.ok(art.torsoOutline(character).flat().filter(x=>typeof x==='number').every(Number.isFinite));
  for(const pose of ['idle','run','jump','fall','cast','hurt','victory'])
   for(const front of [0,.5,1])for(const garment of choices.garment)
    for(const universe of ['delta','dnb']){
     draw({character,pose,garment,universe,armor:{id:'phoenix',color:'#a9b5c5'},actorCue:{front,headPitch:15,headYaw:-20}});
     a14++;
    }
 }
 assert.equal(bodies.size,8);
 console.log('AVATAR_A14_OK : '+a14+' vues, huit anatomies, sept poses, quatre tenues et deux univers');
