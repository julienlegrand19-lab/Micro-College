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
// QP03: independently recompute the amounts from the displayed statements.
const calc=([a,d,t],answer)=>assert.equal(t/d*a,answer);
for(const [s,i] of [[0,2],[0,3],[1,1]])cases.push({game:'fractions',s,i,pattern:/^Calcule (\d+)\/(\d+) de (\d+)\.$/,check:calc});
cases.push(
 {game:'fractions',s:0,i:4,pattern:/^Sur (\d+) caisses, (\d+)\/(\d+) sont réservées/,check:([t,a,d],b)=>assert.equal(t-t/d*a,b)},
 {game:'fractions',s:1,i:3,pattern:/^Un équipage consomme (\d+)\/(\d+) de (\d+) litres/,check:calc},
 {game:'fractions',s:1,i:4,pattern:/^Sur (\d+) caisses de provisions, (\d+)\/(\d+) sont données/,check:([t,a,d],b)=>assert.equal(t-t/d*a,b)},
 {game:'fractions',s:2,i:3,pattern:/^Sur (\d+) caisses, on réserve 1\/(\d+) puis 1\/(\d+) du total, sans chevauchement/,check:([t,d,e],b)=>assert.equal(t/d+t/e,b)},
 {game:'fractions',s:2,i:4,pattern:/^On utilise (\d+)\/(\d+) puis 1\/(\d+) de (\d+) litres/,check:([a,d,e,t],b)=>{assert.equal(t-t/d*a-t/e,b);assert.ok(b>0);assert.ok(a>1);assert.equal(e,2*d);}}
);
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
  if(test.game==='fractions')assert.ok(Number.isInteger(a.answer)&&a.answer>0);
  seen.add(a.prompt);count++;
 }
 assert.ok(seen.size>=15,test.game+' '+test.s+':'+test.i+' : diversité insuffisante');
}
assert.equal(count,3328);
console.log('QP02_QP03_OK : '+count+' variantes vérifiées dans chaque mode, maintien du contexte, calcul exact et parité serveur/client.');

// QP04: prove both conclusions independently from the displayed lengths.
let thalesCount=0;
for(const [s,i] of [[0,4],[1,3],[2,4]]){
 const base=questions('thales',s)[i],seen=new Set(),outcomes=new Set(),configurations=new Set();
 for(let seed=1;seed<=256;seed++){
  const q=variantQuestion('thales',s,i,base,makeRng(seed*7919));
  assert.deepEqual(serverVariant('thales',s,i,base,makeRng(seed*7919)),q);
  assert.equal(q.id,base.id);assert.equal(q.skill,base.skill);assert.equal(q.type,base.type);
  const match=q.prompt.match(/AM = (\d+), AB = (\d+), AN = (\d+), AC = (\d+)/);
  assert.ok(match,q.prompt);
  const [a,b,c,d]=match.slice(1).map(Number),equal=a*d===b*c;
  assert.ok(a>0&&c>0&&a<b&&c<d);
  const bow=q.prompt.includes('B, A, M sont alignés dans cet ordre');
  assert.ok(q.prompt.startsWith('ABC est un triangle.'));
  assert.ok(bow?q.prompt.includes('de même que C, A, N'):q.prompt.includes('M et N distincts des extrémités'));
  assert.equal(q.answer,s===2?(equal?'Réciproque de Thalès':'Contraposée de Thalès'):(equal?'Oui':'Non'));
  assert.ok(q.opts.includes(q.answer));assert.equal(new Set(q.opts).size,q.opts.length);
  assert.ok(q.help.includes('AM × AC = '+a+' × '+d+' = '+a*d));
  assert.ok(q.help.includes('AN × AB = '+c+' × '+b+' = '+c*b));
  assert.ok(q.help.includes('AM/AB '+(equal?'=':'≠')+' AN/AC'));
  assert.ok(q.help.includes(equal?'réciproque du théorème de Thalès':'contraposée du théorème de Thalès'));
  assert.ok(q.help.endsWith(equal?'(MN) et (BC) sont parallèles.':'(MN) et (BC) ne sont pas parallèles.'));
  seen.add(q.prompt);outcomes.add(equal);configurations.add(bow);thalesCount++;
 }
 assert.ok(seen.size>=15);assert.equal(outcomes.size,2);assert.equal(configurations.size,s===2?2:1);
}
assert.equal(thalesCount,768);
console.log('QP04_OK : '+thalesCount+' variantes par mode, alignements explicites, comparaison exacte, deux conclusions et deux configurations au dernier défi.');

// QP05: independent validation of every Logikron question slot.
let signCount=0;
const expectedCounts={'0:0':2,'0:1':2,'1:0':3,'1:1':4,'1:4':3,'2:0':3,'2:1':5};
const ints=s=>[...s.replaceAll('−','-').matchAll(/-?\d+/g)].map(m=>Number(m[0]));
const product=xs=>xs.reduce((a,b)=>a*b,1);
for(let s=0;s<3;s++)for(let i=0;i<5;i++){
 const base=questions('signes',s)[i],seen=new Set(),answers=new Set(),zeroPositions=new Set(),parenthesisSigns=new Set(),key=s+':'+i;
 for(let seed=1;seed<=256;seed++){
  const q=variantQuestion('signes',s,i,base,makeRng(seed*7919));
  assert.deepEqual(serverVariant('signes',s,i,base,makeRng(seed*7919)),q);
  assert.equal(q.id,base.id);assert.equal(q.type,base.type);assert.equal(q.skill,base.skill);
  const values=ints(q.prompt);
  if(q.type==='sign'){
   assert.equal(values.length,expectedCounts[key]);
   const p=product(values);
   assert.equal(q.answer,p===0?'0':p<0?'−':'+');
   assert.equal(values.includes(0),key==='1:4');
   if(p===0){zeroPositions.add(values.indexOf(0));assert.ok(q.help.includes('produit est nul'));}
   else assert.ok(q.help.includes(values.filter(v=>v<0).length+' facteur(s) négatif(s)'));
  }else if(q.type==='number'){
   let expected;
   if(key==='0:3')expected=-values[0]*values[1];
   else if(key==='2:2'){assert.notEqual(values[1],0);expected=values[0]/values[1];}
   else if(key==='2:3'){
    // The subtraction separator has surrounding spaces, not a unary sign.
    const m=q.prompt.match(/^Calcule \((−?\d+)\) × \((\d+) − (\d+)\)\.$/);
    assert.ok(m,q.prompt);
    const [a,b,c]=m.slice(1).map(x=>Number(x.replace('−','-')));
    expected=a*(b-c);parenthesisSigns.add(Math.sign(b-c));
   }else expected=product(values);
   assert.equal(q.answer,expected===0?0:expected);assert.ok(!Object.is(q.answer,-0));assert.ok(q.help.includes(String(expected).replace('-','−')));
  }else if(key==='0:4'){
   const correct=q.opts.filter(o=>product(ints(o))<0);assert.equal(correct.length,1);assert.equal(q.answer,correct[0]);
  }else if(key==='2:4'){
   assert.equal(q.answer,values[1]%2?'négatif':'positif');
  }else throw Error('Unexpected slot '+key);
  seen.add(q.prompt+JSON.stringify(q.opts||[]));answers.add(q.answer);signCount++;
 }
 if(key==='0:4')assert.ok(seen.size>=15);
 else assert.ok(seen.size>=8,key+' insufficient diversity');
 if(qSignSlot(key)&&key!=='1:4')assert.equal(answers.size,2,key);
 if(key==='1:4')assert.equal(zeroPositions.size,3);
 if(key==='2:3')assert.equal(parenthesisSigns.size,3);
}
function qSignSlot(key){return Object.hasOwn(expectedCounts,key);}
assert.equal(signCount,3840);
console.log('QP05_OK : '+signCount+' variantes par mode, 15 emplacements, signes, zéro, parenthèses, divisions et corrections contrôlés.');
