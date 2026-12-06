import assert from 'node:assert/strict';
import {chapterFor,chapters,filledGroups,feedbackKind} from '../dnb/mission-presentation.mjs';
import {readFile} from 'node:fs/promises';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
for(let p of Object.keys(chapters)){eq(chapterFor('/libre/dnb/'+p+'.html'),chapters[p]);eq(chapterFor('/dnb/'+p+'.html'),chapters[p]);}
eq(chapterFor('/arcades/index.html'),null);
eq(filledGroups([{type:'text',value:'0'},{type:'select-one',value:''},{type:'hidden',value:'answer'},{type:'radio',name:'test',checked:false},{type:'radio',name:'test',checked:true},{type:'text',value:'-2',disabled:true}]),{filled:2,total:3});
eq(filledGroups([{type:'text',value:' '},{type:'text',value:'−5'},{type:'checkbox',checked:false}]),{filled:1,total:3});
eq(feedbackKind('Réussi ! 17 cm'), 'success');eq(feedbackKind('Indice : compare les carrés.'),'guide');eq(feedbackKind('Réessaie.'),'guide');eq(feedbackKind('Un personnage te parle.'),'neutral');eq(feedbackKind('Un conseil.',true),'guide');eq(feedbackKind(''),'empty');
let css=await readFile('shared/dnb-mission.css','utf8');for(let s of ['max-height:calc(100dvh','min-height:44px','prefers-reduced-motion','data-feedback=success','data-feedback=guide','data-proof-step'])eq(css.includes(s),true);
let common=await readFile('dnb/temporal-common-ui.mjs','utf8');eq(common.includes('attachMissionPresentation();'),true);
let bilan=await readFile('shared/bilan.mjs','utf8');eq(bilan.includes("String(value*18)+'deg'"),true);eq(bilan.includes("if(complete)medal.style"),true);
console.log(n+' contrôles : douze scènes, progression de saisie sans notation, messages, accessibilité et médaille de bilan');
