import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {candidates,missing,candidateFor,candidateUrl,activeAssociations} from '../remediation/capsules-candidates.mjs';
import {verifiedVideos,youtubeId} from '../remediation/videos.mjs';
assert.equal(candidates.length,43);assert.equal(new Set(candidates.map(v=>v.id)).size,43);
assert.deepEqual([...candidates.map(v=>v.objective),...missing].sort((a,b)=>a-b),Array.from({length:53},(_,i)=>i+1));
let n=0;
for(const v of candidates){assert.equal(candidateFor(v.objective),v);assert.equal(youtubeId(candidateUrl(v)),v.id);assert.equal(v.qrVerified,true);assert.equal(v.playbackVerified,false);assert.equal(v.approved,false);assert.ok(v.source.endsWith('.docx'));assert.deepEqual(activeAssociations(v,[]),[]);assert.deepEqual(activeAssociations(v,[{video_id:v.id,item_code:'CA1',active:0},{video_id:v.id,item_code:'CA2',active:1},{video_id:'not-it',item_code:'CA3',active:1}]),['CA2']);n+=8;}
for(const o of missing){assert.equal(candidateFor(o),null);n++;}
assert.equal(candidateFor(''),null);assert.equal(verifiedVideos.length,0);
const src=await readFile('dist-officiel/college.js','utf8');assert.ok(src.includes("approved.checked=false;item.value=''"));assert.ok(src.includes("!item.value||!approved.checked"));
const built=await readFile('dist-officiel/remediation/capsules-candidates.mjs','utf8');assert.equal(built,await readFile('remediation/capsules-candidates.mjs','utf8'));
console.log('P12_CAPSULES_OK : '+n+' contrôles, aucun lien approuvé implicitement, inventaire présent dans le paquet.');
