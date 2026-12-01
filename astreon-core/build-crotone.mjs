import {readFileSync,writeFileSync} from 'node:fs';
function bundle(core,gait,raw,beh,assets,model,aud,scenes,scenery,voice,quests,scene,html){
 const clean=s=>s.replace(/^import[^\n]*\n/gm,"").replace(/^export /gm,"");
 const body=clean(scene).replace("raw=await fetch('./gait_v160.json').then(r=>{if(!r.ok)throw Error('Profil indisponible');return r.json()})",`raw=${JSON.stringify(JSON.parse(raw))}`);
 if(body.includes("await fetch"))throw Error("external profile");
 const js=`(()=>{'use strict';\nconst {solveLeg,targetGaze,footTarget,placement}=(()=>{${clean(core)}\nreturn {solveLeg,targetGaze,footTarget,placement}})();\nconst {footGeometry}=(()=>{${clean(gait)}\nreturn {footGeometry}})();\nconst {behavior}=(()=>{${clean(beh)}\nreturn {behavior}})();\nconst {references,inspectAsset,candidateFor}=(()=>{${clean(assets)}\nreturn {references,inspectAsset,candidateFor}})();\nconst {WORLD,FLOOR,stations,calibrate,pose,closest,answer,gaze}=(()=>{${clean(model)}\nreturn {WORLD,FLOOR,stations,calibrate,pose,closest,answer,gaze}})();\nconst {createAudio,contacts}=(()=>{${clean(aud)}\nreturn {createAudio,contacts}})();\nconst {scenes,sceneAt,lessonGeometry}=(()=>{${clean(scenes)}\nreturn {scenes,sceneAt,lessonGeometry}})();\nconst {createScenery}=(()=>{${clean(scenery)}\nreturn {createScenery}})();\nconst {REST,createVoice,compileMouth,mouthAt}=(()=>{${clean(voice)}\nreturn {REST,createVoice,compileMouth,mouthAt}})();\nconst {objects,newQuest,normalizeQuest,visitQuest,objectAt,collectQuest,puzzleFor,solveQuest,masterQuest,questObjective,inventoryLabels}=(()=>{${clean(quests)}\nreturn {objects,newQuest,normalizeQuest,visitQuest,objectAt,collectQuest,puzzleFor,solveQuest,masterQuest,questObjective,inventoryLabels}})();\n(()=>{${body}\n})();\n})();`;
 new Function(js);
 const result=html.replace('<script type="module" src="./crotone.mjs"></script>',`<script>${js.replace(/<\/script/gi,"<\\/script")}</script>`).replace('<a href="../dnb/index.html">← Astréon DNB</a>','<small>Astréon DNB · laboratoire autonome</small>');
 if(result===html||result.includes('src="./crotone.mjs"'))throw Error("bundle failed");
 return result;
}
const files=["core.mjs","gait_v160.mjs","gait_v160.json","behavior_v161.mjs","crotone-assets.mjs","crotone-model.mjs","rpm-audio.mjs","crotone-scenes.mjs","crotone-scenery.mjs","rpm-voice.mjs","crotone-quests.mjs","crotone.mjs","crotone.html"].map(n=>readFileSync(new URL(n,import.meta.url),'utf8'));
writeFileSync(new URL('crotone-autonome.html',import.meta.url),bundle(...files));
