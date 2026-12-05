import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {rewardKind,rewardImage,chestImage} from '../shared/victory-art.mjs';
import {scoreReport,observations} from '../shared/bilan.mjs';
import {items} from '../pyramides/rules.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
for(const [label,kind] of [['Cape de Chronos','cape'],['Émeraude, le petit dragon','dragon'],['Diadème du bâtisseur','jewel'],['Amulette de Valombre','jewel'],['Bâton d’émeraude','staff'],['Cristal temporel','crystal'],['Objet inconnu','token']])eq(rewardKind(label),kind);
const files=new Set([chestImage,...Object.values(items).map(i=>rewardImage(i.label)),rewardImage('Objet inconnu')]);
for(const path of files){let s=await readFile('dist-preview'+path,'utf8');eq(s.startsWith('<svg '),true);eq(s.includes('</svg>'),true);eq(/<script|<foreignObject|onload=/i.test(s),false)}
eq(files.size,7);
eq(scoreReport([{points:1,max:4},{points:3,max:4}]),10);
eq(scoreReport([{points:null,max:4}]),null);
eq(observations([{details:[{skill:'CA',points:1,max:2}]}]).find(x=>x.code==='CA').points,1);
let js=await readFile('shared/bilan.mjs','utf8');eq(js.includes('picture.src=rewardImage(item.label)'),true);eq(js.includes('dialog.showModal()'),true);
let css=await readFile('shared/bilan.css','utf8');eq(css.includes('@media(prefers-reduced-motion:no-preference)'),true);
console.log(n+' contrôles des illustrations, récompenses et invariants du bilan réussis');
