import assert from 'node:assert/strict';
import {gamesForItem,gameRecommendations,validateGameTargets} from '../remediation/item-games.mjs';
import {attractionMap} from '../remediation/parc/attractions.mjs';
import {readLaunch} from '../remediation/parc/atelier-immersion.mjs';
import {parkItem} from '../shared/item-competencies.mjs';
import {skills} from '../dnb/temporal-competencies.mjs';
const coverage=validateGameTargets();assert.equal(coverage.items,11);assert.equal(coverage.missions,19);
let count=0;
for(const code of Object.keys(skills))for(const g of gamesForItem(code)){
 const u=new URL(g.href,'https://test.local'),w=attractionMap[u.searchParams.get('jeu')],launch=readLaunch(u.searchParams);
 assert.equal(launch.mission,g.mission-1);assert.equal(launch.variant,false);assert.equal(w.missions[launch.mission].title,g.missionTitle);assert.ok(parkItem(w.id,w.missions[launch.mission]).codes.includes(code));assert.equal(g.formative,true);count++;
}
assert.equal(count,19);
assert.deepEqual(gamesForItem('RA2'),[]);assert.deepEqual(gamesForItem('CA2'),[]);assert.deepEqual(gamesForItem('__proto__'),[]);
const rows=[{code:'CA1',niveau:4},{code:'RA3',niveau:1,dernier_echec:true},{code:'CA2',niveau:1},{code:'RE2',niveau:2},{code:'MO3',niveau:4,niveau_affiche:1},{code:'RA1',niveau:1,niveau_affiche:4}];
assert.deepEqual(gameRecommendations(rows).map(g=>g.code),['RA3','MO3','RE2']);
assert.deepEqual(gameRecommendations([{code:'CA2',niveau:1},{code:'CA1',niveau:4}]),[]);
console.log('P08_JEUX_CIBLES_OK : '+coverage.items+' items, '+count+' associations précises, sélection par difficulté, liens directs');
