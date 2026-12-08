import assert from 'node:assert/strict';
import {arcadeItem,miniItem,parkItem,itemLabels} from '../shared/item-competencies.mjs';
import {questions,questionRows} from '../arcades/question-bank-v53.mjs';
import {variantQuestion} from '../arcades/replay-variants.mjs';
import {miniQuestions,sourceFor,miniRows} from '../pyramides/mini-five.mjs';
import {pyramidVariant} from '../pyramides/replay-variants.mjs';
import {boundedAlchemyVariant} from '../alchimiste/replay-variants.mjs';
import {attractions} from '../remediation/parc/attractions.mjs';
import {variant} from '../remediation/parc/atelier-variantes.mjs';
import {bridges,bisectors,compassMissions} from '../remediation/parc/mecanique.mjs';
let fixed=0,variants=0;
function check(item){assert.ok(item?.objective?.length>10);const labels=itemLabels(item);assert.equal(labels.length,item.codes.length);assert.equal(new Set(item.codes).size,item.codes.length);assert.ok(labels.every(x=>x.family&&x.label));}
for(const id of ['signes','pythagore','thales','decimaux','fractions','scratch']){
 for(let s=0;s<3;s++)for(const [i,q] of questions(id,s).entries()){
  check(arcadeItem(id,q,s,i));fixed++;
  for(let k=0;k<8;k++){check(arcadeItem(id,variantQuestion(id,s,i,q,()=>k/8),s,i));variants++;}
 }
 for(const r of questionRows(id,{},{})){check(r.item);assert.equal(r.points,null);}
}
for(const id of ['pyramides','alchimiste']){
 for(const m of sourceFor(id))for(const [i,q] of miniQuestions(m).entries()){
  check(miniItem(m.id,q,i));fixed++;
  for(let k=0;k<8;k++){const v=id==='pyramides'?pyramidVariant(m.id,i,q,()=>k/8):boundedAlchemyVariant(m.id,i,q,()=>k/8);check(miniItem(m.id,v,i));variants++;}
 }
 for(const r of miniRows(id,{},{})){check(r.item);assert.equal(r.points,null);}
}
for(const w of attractions){for(const m of w.missions){check(parkItem(w.id,m));fixed++;}for(let level=1;level<=3;level++)for(let i=0;i<24;i++){check(parkItem(w.id,variant(w,level,i)));variants++;}}
for(const m of bridges){check(parkItem('bat',m));fixed++;}
for(const m of [...bisectors,...compassMissions()]){check(parkItem('leo',m));fixed++;}
assert.notEqual(miniItem('scribe',{},0).objective,miniItem('scribe',{},4).objective);
assert.notEqual(parkItem('cuisine',{mode:'recipe'}).objective,parkItem('cuisine',{}).objective);
assert.notEqual(arcadeItem('pythagore',{type:'choice'},0,1).objective,arcadeItem('pythagore',{type:'number'},0,3).objective);
console.log('ITEMS_COMPETENCES_OK : '+fixed+' items fixes, '+variants+' variantes contrôlées');
