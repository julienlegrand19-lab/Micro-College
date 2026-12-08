import assert from 'node:assert/strict';
import {codes,classModel,counts,groups,selectRows} from '../shared/class-items.mjs';
assert.equal(codes.length,22);
const item=(code,n,teacher=null)=>({code,niveau:n,niveau_automatique:n,niveau_affiche:teacher??n,source_niveau:teacher===null?'indice-automatique':'professeur'});
const data={eleves:[
 {identifiant:'E01',actif:true,livret_detaille:{sous_competences:[item('CA1',4,2),item('RA3',1),item('CH1',0)]}},
 {identifiant:'E02',actif:true,livret_detaille:{sous_competences:[item('CA1',3),item('RA3',2),item('CH1',0)]}},
 {identifiant:'E03',actif:true,livret_detaille:{sous_competences:[item('RA3',0),item('CA1',1,4)]}},
 {identifiant:'E04',actif:false,livret_detaille:{sous_competences:[item('RA3',1)]}}
]};
const before=JSON.stringify(data),rows=classModel(data);
assert.equal(rows.length,3);assert.equal(classModel(data,{includeInactive:true}).length,4);
assert.deepEqual(rows[0].cells.CA1,{level:2,source:'professeur',automatic:4});
assert.equal(rows[0].cells.CO2.level,null);assert.equal(rows[0].cells.CH1.level,0);
assert.deepEqual(counts(rows,'RA3'),{levels:[1,1,1,0,0],unknown:0,total:3,fragile:2,observed:2,mastered:0});
assert.equal(groups(rows)[0].code,'RA3');assert.deepEqual(groups(rows)[0].students,['E01','E02']);assert.deepEqual(groups(rows)[0].unassessed,['E03']);
assert.deepEqual(selectRows(rows,{item:'CA1',filter:'fragile'}).map(r=>r.id),['E01']);
assert.deepEqual(selectRows(rows,{item:'CA1',filter:'mastered'}).map(r=>r.id),['E02','E03']);
assert.deepEqual(selectRows(rows,{item:'RA3',filter:'unassessed'}).map(r=>r.id),['E03']);
assert.deepEqual(selectRows(rows,{item:'CO2',filter:'unknown',query:'02'}).map(r=>r.id),['E02']);
assert.deepEqual(selectRows(rows,{sort:'need'}).map(r=>r.id),['E01','E02','E03']);
assert.equal(JSON.stringify(data),before);
assert.deepEqual(classModel(null),[]);
console.log('P09_CLASSE_OK : 22 items, décisions prioritaires, données manquantes distinctes, filtres, groupes et aucune modification');
