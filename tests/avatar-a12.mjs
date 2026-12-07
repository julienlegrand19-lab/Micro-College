import assert from 'node:assert/strict';import vm from 'node:vm';import {readFile} from 'node:fs/promises';import {choices,defaultAvatar,validateAvatar,appearance} from '../pyramides/rules.mjs';const box={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),box);const art=box.AstreonHero120;const styles=choices.hairstyle.filter(x=>x!=='role');assert.equal(styles.length,24);const old={...defaultAvatar};delete old.hairstyle;assert.equal(validateAvatar(old,[]).hairstyle,'role');assert.equal(validateAvatar({...old,hairstyle:'invalid'},[]),null);assert.equal(new Set(styles.map(id=>JSON.stringify(art.salonProfile(id)))).size,24);
function draw(opts){let depth=0,ops=[];const g={addColorStop(x,col){assert.ok(Number.isFinite(x));assert.match(col,/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i);ops.push(['color',col])}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));if(opts.sceneLighting)ops.push(['linear',...a]);return g},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));if(opts.sceneLighting)ops.push(['radial',...a]);return g}};for(const k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a]);};art.hero(c,{personalPreview:true,time:1000,headwear:'none',...opts});assert.equal(depth,0);return JSON.stringify(ops);}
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

 // A15: deterministic texture detail, bounded rendering overhead, no schema changes.
 assert.equal(art.materialDetail(.8),0);assert.equal(art.materialDetail(1.7),1);assert.equal(art.materialDetail(3),2);
 assert.equal(art.materialDetail(3,0),0);assert.equal(art.materialDetail(1,2),2);
 let a15=0,maxExtra=0;
 for(const character of choices.character)for(const garment of choices.garment)for(const pose of ['idle','run','cast'])for(const universe of ['dnb','delta']){
  const opts={character,garment,pose,universe,scale:3,actorCue:{front:.8},armor:{id:'phoenix',color:'#a9b5c5'}};
  const low=draw({...opts,materialDetail:0}),mid=draw({...opts,materialDetail:1}),high=draw({...opts,materialDetail:2});
  const l=JSON.parse(low).length,m=JSON.parse(mid).length,h=JSON.parse(high).length;
  assert.ok(l<m&&m<h);assert.equal(high,draw({...opts,materialDetail:2}));
  maxExtra=Math.max(maxExtra,h-l);assert.ok(h-l<1000,'bounded extra path operations');
  a15+=3;
 }
 console.log('AVATAR_A15_OK : '+a15+' vues, trois niveaux déterministes, maximum '+maxExtra+' opérations supplémentaires');

 // A16: validate all legacy garments, identity-specific tailoring and wardrobe overlays.
 let a16=0;
 for(const character of choices.character){
  const designs=new Set(choices.garment.map(g=>JSON.stringify(art.wardrobeProfile(g,character))));
  assert.equal(designs.size,4);assert.equal(JSON.stringify(art.wardrobeProfile('invalid',character)),JSON.stringify(art.wardrobeProfile('classic',character)));
  for(const garment of choices.garment){
   const profile=art.wardrobeProfile(garment,character);
   assert.ok(profile.width>0&&profile.length>=4&&profile.length<=10);
   assert.equal(profile.waist,art.bodyProfile(character).waist);
   for(const pose of ['idle','run','jump','cast'])for(const universe of ['dnb','delta'])for(const materialDetail of [0,2]){
    const opts={character,garment,pose,universe,materialDetail,actorCue:{front:.7},armor:{id:'phoenix',color:'#a9b5c5'}};
    assert.ok(draw(opts).length>0);a16++;
   }
  }
  assert.equal(new Set(choices.garment.map(garment=>draw({character,garment,materialDetail:2}))).size,4);
 }
 console.log('AVATAR_A16_OK : '+a16+' vues, quatre constructions vestimentaires, compatibilité et silhouettes distinctes');

 // A17: segment-local axes, bounded shoulder hinge, all earned armors on all identities.
 const ids=['phoenix','ocean','titan','tempest','aurora','eclipse','insulator','prism','alloy','night','scribe'];
 assert.equal(art.armorJointFrame(0,0,0,10).angle,0);
 assert.equal(art.armorJointFrame(0,0,10,0).angle,-Math.PI/2);
 assert.equal(art.armorJointFrame(1,1,1,1).length,0);
 for(const angle of [-Math.PI,-2,-1,0,1,2,Math.PI]){
  const f=art.armorJointFrame(2,3,2-10*Math.sin(angle),3+10*Math.cos(angle));
  assert.ok(Math.abs(f.length-10)<1e-8);
  assert.ok(Math.abs(f.shoulderAngle)<=.72);
  assert.ok(Math.abs(-Math.sin(f.angle)*f.length+10*Math.sin(angle))<1e-8);
  assert.ok(Math.abs(Math.cos(f.angle)*f.length-10*Math.cos(angle))<1e-8);
 }
 let a17=0;
 for(const character of choices.character){
  const distinct=new Set();
  for(const id of ids)for(const pose of ['idle','run','jump','cast','victory']){
   const opts={character,pose,universe:'delta',armor:{id,color:'#a9b5c5'},actorCue:{front:.7},materialDetail:1};
   const result=draw(opts);assert.notEqual(result,draw({...opts,armor:{id:'basic',color:'#a9b5c5'}}));
   if(pose==='idle')distinct.add(result);
   a17++;
  }
  assert.equal(distinct.size,ids.length);
 }
 console.log('AVATAR_A17_OK : '+a17+' vues, onze armures gagnées, axes et limites articulaires');

 // A18: normalized directions, deterministic torch flicker, four environments and legacy tint.
 for(const preset of ['daylight','torch','moonlight','crystal','neutral']){
  const a=art.lightingFrame(preset,1,1000),b=art.lightingFrame(preset,-1,1000);
  assert.ok(Math.abs(Math.hypot(a.x,a.y)-1)<1e-8);
  assert.equal(a.x,-b.x);assert.equal(a.y,b.y);assert.equal(a.color,b.color);
  assert.equal(JSON.stringify(a),JSON.stringify(art.lightingFrame(preset,1,1000)));
 }
 assert.notEqual(art.lightingFrame('torch',1,1000).amount,art.lightingFrame('torch',1,1200).amount);
 assert.equal(art.lightingFrame({preset:'torch',flicker:false},1,1000).amount,art.lightingFrame({preset:'torch',flicker:false},1,1200).amount);
 assert.equal(art.lightingFrame({amount:100,ambient:-100}).amount,.65);
 assert.equal(art.lightingFrame({amount:100,ambient:-100}).ambient,.45);
 assert.ok(Number.isFinite(art.lightingFrame({x:0,y:0}).x));
 let a18=0;
 for(const character of choices.character)for(const pose of ['idle','run','cast'])for(const face of [-1,1]){
  const opts={character,pose,face,universe:'delta',armor:{id:'phoenix',color:'#a9b5c5'},actorCue:{front:.7}};
  const views=new Set();
  for(const sceneLighting of ['daylight','torch','moonlight','crystal']){
   views.add(draw({...opts,sceneLighting}));a18++;
  }
  assert.equal(views.size,4);
  assert.notEqual(draw({...opts,sceneLighting:{x:1,y:0}}),draw({...opts,sceneLighting:{x:-1,y:0}}));
  assert.notEqual(draw(opts),draw({...opts,localLighting:{color:'#ffad62',amount:.3}}));
 }
 console.log('AVATAR_A18_OK : '+a18+' vues, quatre ambiances, direction, symétrie et compatibilité');

 // A20: positive pedagogical reactions, no movement override in combat or accessibility mode.
 import {CharacterLife,emotionFrame,emotionRig} from '../shared/character-life.mjs';
 import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
 const emotions=['success','retry','thinking','surprise','reward','mastery'];
 let a20=0;
 for(const mood of emotions){
  assert.equal(emotionFrame(mood,-1).weight,0);assert.equal(emotionFrame(mood,3000).weight,0);
  const mid=emotionFrame(mood,500),less=emotionFrame(mood,500,{reduced:true});
  assert.ok(mid.weight>.9&&mid.expression>=0);assert.equal(less.gesture,0);assert.equal(less.headPitch,0);
  for(const character of choices.character){
   const life=new CharacterLife();life.react('hero',mood,1000);
   const motion=new HeroMotion();
   for(let i=0;i<8;i++){
    const t=1000+i*100,rig=motion.sample({world:'a20',zone:'test',t,x:0,y:0,face:1,moving:false});
    const cue=life.sample('hero',t,{rigged:true}),before=JSON.stringify(rig);
    const result=emotionRig(rig,cue);assert.equal(JSON.stringify(rig),before);
    assert.equal(result.legs,rig.legs);assert.equal(result.body,rig.body);
    assert.equal(emotionRig(rig,cue,{blocked:true}),rig);assert.equal(emotionRig(rig,cue,{reduced:true}),rig);
    if(cue.emotion.weight>0){assert.notEqual(result,rig);assert.equal(result.arms[1],rig.arms[1]);}
    draw({character,actorCue:cue,rigPose:result,headwear:'none'});a20++;
   }
  }
 }
 assert.ok(emotionFrame('success',500).expression>emotionFrame('retry',500).expression);
 console.log('AVATAR_A20_OK : '+a20+' poses expressives, six réactions, priorités du rig et accessibilité');

 // A21: six visual species, follow, teleport reset, celebration, reduced motion and balanced Canvas.
 import {CompanionMotion,companionSpecies,companionProfile,drawCompanion} from '../shared/companion-motion.mjs';
 assert.equal(companionSpecies.length,6);assert.equal(new Set(companionSpecies.map(s=>companionProfile(s).name)).size,6);
 let a21=0;const speciesDraws=new Set();
 for(const species of companionSpecies)for(const reduced of [false,true])for(const face of [-1,1]){
  const m=new CompanionMotion();let prev;
  for(let i=0;i<100;i++){
   const input={x:Math.min(i,65)*1.5,y:80,t:i*16.667,face,zone:'a21',species,reduced,celebrate:i>=70};
   const saved=JSON.stringify(input),p=m.sample(input);
   assert.equal(JSON.stringify(input),saved);assert.ok([p.x,p.y,p.bob,p.joy,p.wing].every(Number.isFinite));
   assert.ok(p.joy>=0&&p.joy<=4);if(reduced){assert.equal(p.bob,0);assert.equal(p.joy,0);assert.equal(p.x,input.x-face*32);}
   if(i===99)assert.ok(Math.abs(p.x-(input.x-face*32))<1);
   if(prev&&!reduced)assert.ok(Math.abs(p.x-prev.x)<3);
   let depth=0,ops=[];const gradient={addColorStop(n,color){assert.ok(n>=0&&n<=1);assert.match(color,/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i);ops.push(color);}};
   const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...args){assert.ok(args.every(Number.isFinite));return gradient}};
   for(const k of ['translate','rotate','scale','ellipse','beginPath','closePath','moveTo','lineTo','quadraticCurveTo','fill','stroke'])c[k]=(...args)=>{assert.ok(args.every(Number.isFinite));ops.push([k,...args]);};
   drawCompanion(c,p,1.2);assert.equal(depth,0);if(i===80&&face===1&&!reduced)speciesDraws.add(JSON.stringify(ops));prev=p;a21++;
  }
  assert.equal(m.sample({x:1000,y:80,t:1700,face,zone:'new',species}).x,1000-face*32);
 }
 assert.equal(speciesDraws.size,6);
 console.log('AVATAR_A21_OK : '+a21+' poses, six espèces, suivi, réaction et mouvement réduit');

 // A22: room mapping, acquisition boundaries and finite deterministic mirror options.
 import {workshopRooms,workshopRoom,galleryItems,mirrorOptions} from '../shared/avatar-workshop.mjs';
 assert.equal(workshopRooms.length,5);
 for(const key of Object.keys(choices))assert.equal(workshopRooms.filter(r=>r.keys.includes(key)).length,1);
 assert.equal(workshopRoom('equipment'),'treasure');
 const catalog={a:{label:'Acquis',slot:'head',color:'#112233'},b:{label:'Verrouillé',slot:'cape'},c:{label:'Libre',slot:'pet',description:'mode libre'}};
 assert.equal(galleryItems(catalog,['a']).length,2);
 assert.equal(galleryItems(catalog,['a'],true).length,3);
 assert.equal(galleryItems(catalog,['a']).find(x=>x.id==='b').owned,false);
 let a22=0;
 for(const view of ['front','side','turn'])for(const light of ['daylight','torch','moonlight','crystal'])for(const reduced of [false,true])for(const t of [0,500,2000]){
  const o=mirrorOptions(t,{view,light,reduced});
  assert.ok(o.actorCue.front>=0&&o.actorCue.front<=1);assert.equal(o.sceneLighting,light);
  if(reduced){assert.equal(o.time,0);assert.equal(o.actorCue.breath,0);}
  if(view==='side')assert.equal(o.actorCue.front,0);
  a22++;
 }
 console.log('AVATAR_A22_OK : '+a22+' réglages du miroir, cinq espaces et verrouillage des objets');

 // A23: only authentic account equipment and recorded skill levels, no fabricated data.
 import {characterCardModel} from '../shared/character-card.mjs';
 const cardProfile={identifiant:'Élève test',classe:'4 Test'};
 const emptyCard=characterCardModel(cardProfile,null,null);
 assert.equal(emptyCard.avatar,null);assert.equal(emptyCard.skills,null);assert.equal(emptyCard.collection,null);assert.equal(emptyCard.mastered,null);
 let a23=0;
 for(const character of choices.character)for(const level of [0,1,2,3,4]){
  const account={avatar:{...defaultAvatar,character,pet:'dragon-emeraude'},owned:['dragon-emeraude','dragon-emeraude','not-a-reward'],customized:true};
  const book={competences:[{nom:'Calculer',niveau:level},{nom:'Raisonner',niveau:4},{nom:'Invalid',niveau:7}]};
  const model=characterCardModel(cardProfile,account,book);
  assert.equal(model.avatar.character,character);assert.equal(model.equipment.length,1);assert.equal(model.collection.length,1);
  assert.equal(model.skills.length,2);assert.equal(model.skills[0].level,level);assert.equal(model.mastered,1+Number(level===4));
  assert.equal(characterCardModel(cardProfile,{...account,owned:[]},book).equipment.length,0);a23++;
 }
 console.log('AVATAR_A23_OK : '+a23+' profils, niveaux authentiques, objets acquis, données indisponibles');

 // A24: bounded thumbnails and zero mirror-animation demand when static or hidden.
 import {createThumbnailCache,shouldAnimateWorkshop,thumbnailLimit} from '../shared/avatar-workshop.mjs';
 const cache=createThumbnailCache(3);let paints=0;const paint=()=>++paints;
 assert.equal(cache.get('a',paint),1);assert.equal(cache.get('b',paint),2);assert.equal(cache.get('c',paint),3);
 assert.equal(cache.get('a',paint),1);assert.equal(cache.get('d',paint),4);assert.equal(cache.get('a',paint),1);
 assert.equal(cache.get('b',paint),5);assert.equal(cache.metrics().size,3);
 assert.equal(cache.metrics().hits,2);assert.equal(cache.metrics().misses,5);cache.clear();assert.equal(cache.metrics().size,0);
 const bounded=createThumbnailCache();for(let i=0;i<200;i++)bounded.get(String(i),paint);assert.equal(bounded.metrics().size,thumbnailLimit);
 let a24=0;
 for(const open of [false,true])for(const visible of [false,true])for(const reduced of [false,true])for(const view of ['front','side','turn'])for(const light of ['daylight','torch','moonlight','crystal']){
  assert.equal(shouldAnimateWorkshop({open,visible,reduced,view,light}),open&&visible&&!reduced&&(view==='turn'||light==='torch'));a24++;
 }
 console.log('AVATAR_A24_OK : '+a24+' états du miroir, cache LRU limité à '+thumbnailLimit+' vignettes, réutilisation et libération');

 // S02: artistic stroke flow, finite paths, all identities and eight haircut families.
 assert.equal(art.portraitFinish,'S02');
 const familyPaths=new Set();
 for(const kind of ['crop','sweep','curl','loc','bob','long','braid','tie']){
  const paths=Array.from({length:7},(_,i)=>art.crownStrand(kind,1,i,7,0));
  for(const path of paths)for(const cmd of path)assert.ok(cmd.slice(1).every(Number.isFinite));
  familyPaths.add(JSON.stringify(paths));
 }
 assert.ok(familyPaths.size>=5);
 let s02=0;
 for(const character of choices.character)for(const hairstyle of choices.hairstyle)for(const front of [0,.5,1]){
  const opts={character,hairstyle,headwear:'none',scale:3,actorCue:{front,blink:0,expression:.24},materialDetail:2};
  const frame=draw(opts);assert.equal(frame,draw(opts));s02++;
 }
 console.log('AVATAR_S02_OK : '+s02+' portraits déterministes, huit identités et 25 choix de coiffure');

 // S03: tailored silhouettes, eight anatomies, two universes, seven poses.
 assert.equal(art.silhouetteRevision,'S03');
 assert.equal(new Set(choices.character.map(id=>JSON.stringify(art.silhouetteFinish(id)))).size,8);
 let s03=0;
 for(const character of choices.character){
  const f=art.silhouetteFinish(character),p=art.bodyProfile(character);
  assert.ok(Object.values(f).every(x=>Number.isFinite(x)&&x>0));
  assert.equal(f.chestScale,p.chest/17.1);assert.equal(f.waistScale,p.waist/10.8);
  assert.ok(f.bootToe<11&&f.bootWidth>p.calf);
  for(const garment of choices.garment)for(const pose of ['idle','run','jump','fall','cast','hurt','victory'])for(const universe of ['dnb','delta'])for(const front of [0,1]){
   const opts={character,garment,pose,universe,actorCue:{front},armor:{id:'phoenix',color:'#a9b5c5'},materialDetail:1};
   assert.equal(draw(opts),draw(opts));s03++;
  }
 }
 console.log('AVATAR_S03_OK : '+s03+' silhouettes déterministes, proportions et raccords');
