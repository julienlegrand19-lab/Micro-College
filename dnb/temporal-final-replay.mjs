/* R04: final replay separate from the original adventure and its first score.
 * The score remains formative, as in the original Vesper game. */
import {restoreAssessment,assessmentReport,exerciseAt} from './temporal-final-assessment.mjs';
export const replayFinalKey='astreon-vesper-replay-r04';
export function restoreReplay(raw){
 const history=Array.isArray(raw?.history)?raw.history.filter(h=>h&&Number.isSafeInteger(h.seed)&&Number.isFinite(h.points)&&h.points>=0&&h.points<=20&&Array.isArray(h.rows)).slice():[];
 const active=raw?.active?.format==='mixed-v53'?restoreAssessment(raw.active):null;
 if(active)active.variations=true;
 return {history,active};
}
export function archiveFinal(state){
 if(!state?.defeated)return null;
 const r=assessmentReport(state);if(!r.complete)return null;
 return {seed:state.seed||0,points:r.points,rows:r.rows.map(x=>({id:x.id,points:x.points,max:x.max})),endedAt:new Date().toISOString()};
}
export function startFinalReplay(raw,original,rng=Math.random){
 const s=restoreReplay(raw);
 if(s.active&&!s.active.defeated)return s; // resume, not discard an unfinished assessment
 const old=archiveFinal(s.active);
 if(old)s.history.push(old);
 const excluded=new Set(s.history.slice(-12).map(x=>((x.seed%60)+60)%60));
 if(original?.format==='mixed-v53'&&(original.anti||original.variations))excluded.add(((original.seed%60)+60)%60);
 const possible=Array.from({length:60},(_,i)=>i).filter(i=>!excluded.has(i));
 const seed=possible[Math.min(possible.length-1,Math.floor(rng()*possible.length))];
 s.active=restoreAssessment({format:'mixed-v53',variations:true,seed,stage:0,first:{},defeated:false});
 return s;
}
export function replayHistoryScores(raw,original){
 const originalRow=archiveFinal(original);
 return [...(originalRow?[originalRow.points]:[]),...restoreReplay(raw).history.map(h=>h.points)];
}
