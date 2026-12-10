import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {questions} from '../arcades/question-bank-v53.mjs';
import {variantQuestion} from '../arcades/replay-variants.mjs';
const source=await readFile('_worker.js','utf8');
const tmp=await mkdtemp(join(tmpdir(),'qp02-'));
let serverVariant;
const boundary='return {games,createAttempt,freshState,answerQuestion,executeRobot,parseAnswer,nextIndex};';
assert.equal(source.split(boundary).length,2,'Frontière du moteur serveur introuvable');
try{const file=join(tmp,'worker.mjs');const instrumented=source.replace(boundary,'return {games,createAttempt,freshState,answerQuestion,executeRobot,parseAnswer,nextIndex,variantQuestion};');await writeFile(file,instrumented+'\nexport const serverVariant=ARCADE_R12.variantQuestion;\n');({serverVariant}=await import(pathToFileURL(file).href));}finally{await rm(tmp,{recursive:true,force:true});}
const makeRng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const cases=[
 {game:'pythagore',s:0,i:4,pattern:/^Une échelle de ([\d,]+) m .*Son sommet est à ([\d,]+) m du sol/,check:([c,a],b)=>{assert.ok(c>a&&c>b&&a>0&&b>0);assert.equal(Math.round(c*10)**2-Math.round(a*10)**2,Math.round(b*10)**2);assert.equal(b,Math.round(b*10)/10);}},
 {game:'pythagore',s:1,i:1,pattern:/^Un triangle rectangle a une hypoténuse de (\d+) cm et un côté de (\d+) cm/,check:([c,a],b)=>assert.equal(c*c-a*a,b*b)},
 {game:'pythagore',s:1,i:3,pattern:/^Une cour rectangulaire mesure (\d+) m sur (\d+) m\. Calcule sa diagonale/,check:([a,b],c)=>assert.equal(a*a+b*b,c*c)},
 {game:'pythagore',s:2,i:2,pattern:/^Un rectangle de diagonale (\d+) m a une largeur de (\d+) m/,check:([c,a],b)=>{assert.ok(c>b&&b>a);assert.equal(c*c-a*a,b*b);}},
 {game:'decimaux',s:2,i:4,pattern:/avance de ([\d,]+) km puis de ([\d,]+) km, et recule de ([\d,]+) km/,check:([a,b,c],answer)=>{assert.equal(answer,(Math.round(a*100)+Math.round(b*100)-Math.round(c*100))/100);assert.ok(answer>0);}}
];
let count=0;
for(const test of cases){
 const base=questions(test.game,test.s)[test.i],seen=new Set();
 for(let seed=1;seed<=256;seed++){
  const a=variantQuestion(test.game,test.s,test.i,base,makeRng(seed*7919));
  const b=serverVariant(test.game,test.s,test.i,base,makeRng(seed*7919));
  assert.deepEqual(b,a,'Serveur et mode libre doivent générer la même variante');
  assert.equal(a.id,base.id);assert.equal(a.type,base.type);assert.equal(a.skill,base.skill);
  const match=a.prompt.match(test.pattern);assert.ok(match,a.prompt);
  test.check(match.slice(1).map(x=>Number(x.replace(',','.'))),a.answer);
  assert.ok(a.help.includes(String(a.answer).replace('.',',')),a.help);
  seen.add(a.prompt);count++;
 }
 assert.ok(seen.size>=15,test.game+' '+test.s+':'+test.i+' : diversité insuffisante');
}
assert.equal(count,1280);
console.log('QP02_OK : '+count+' variantes vérifiées dans chaque mode, maintien du contexte, calcul exact et parité serveur/client.');
