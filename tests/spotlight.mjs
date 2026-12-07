import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile('college.js','utf8');
const start=source.indexOf('const schoolGames='),end=source.indexOf('function drawSkillLevels',start);
assert.ok(start>=0&&end>start);
const nodes={};function element(){return {children:[],append(...x){this.children.push(...x)},replaceChildren(){this.children=[]}}}
const ctx=vm.createContext({document:{createElement:element},$:id=>nodes[id]??=element()});
vm.runInContext(source.slice(start,end),ctx);
const p={classe:'4 Sand',pyramides_pilot:true,alchimiste_pilot:true};
function cards(profile,rank){ctx.drawSpotlight(profile,rank);return nodes.studentSpotlight.children.map(x=>x.href)}
assert.deepEqual(cards(p,['thales','pythagore']),['/arcades/?jeu=thales','/arcades/?jeu=pythagore']);
assert.deepEqual(cards(p,[]),['/remediation/royaume/campagne.html?compte=1','/pyramides/index.html']);
assert.deepEqual(cards({...p,pyramides_pilot:false},['pyramides','thales']),['/arcades/?jeu=thales','/remediation/royaume/campagne.html?compte=1']);
assert.deepEqual(cards(p,['thales','thales','unknown']),['/arcades/?jeu=thales','/remediation/royaume/campagne.html?compte=1']);
assert.deepEqual(cards({...p,changement_obligatoire:true},['thales']),[]);
assert.deepEqual(cards({classe:'3 Lyra'},[]),['/dnb/chronolithe.html','/arcades/?jeu=scratch']);
console.log('SPOTLIGHT_OK: 6 fixtures');
