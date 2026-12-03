/* RPM V0.30 — six seals and the final confrontation. */
export const finalKey='astreon-vesper-v30';
export const fragmentKeys=['astreon-time-v01','astreon-thales-v07','astreon-alexandrie-v22','astreon-bagdad-v24','astreon-pise-v26','astreon-euclide-v28'];
export function unlocked(read){return fragmentKeys.every((key,i)=>{try{let v=JSON.parse(read(key));return i===0?v===true:v?.rune===true}catch{return false}})}
export const seals=[
{id:'pyth',topic:'Pythagore',weight:3,question:'Un pont forme un triangle rectangle. Les deux côtés de l’angle droit mesurent 12 et 16 m. Quelle est la longueur de l’hypoténuse ?',choices:['28 m','20 m','400 m','14 m'],answer:1,explain:'12² + 16² = 400 ; √400 = 20 m.'},
{id:'thales',topic:'Thalès',weight:3,question:'Dans ABC, M ∈ [AB], N ∈ [AC] et (MN) ∥ (BC). AM = 4, AB = 10 et BC = 15. Calcule MN.',choices:['6','9','37,5','25'],answer:0,explain:'MN/15 = 4/10, donc MN = 6.'},
{id:'trig',topic:'Trigonométrie',weight:4,question:'Un rayon de longueur 10 forme un angle de 30° avec l’horizontale. Quelle est sa hauteur verticale ?',choices:['10 cos(30°)','10 tan(30°)','10 sin(30°) = 5','10/ sin(30°)'],answer:2,explain:'sin(30°) = hauteur/10 ; hauteur = 5.'},
{id:'distrib',topic:'Double distributivité',weight:3,question:'Développe et réduis (2x − 3)(x + 4).',choices:['2x² + 8x − 12','2x² − 5x + 12','2x² + 5x + 12','2x² + 5x − 12'],answer:3,explain:'2x² + 8x − 3x − 12 = 2x² + 5x − 12.'},
{id:'fraction',topic:'Fractions',weight:4,question:'Calcule 2/3 − 1/6 × 3/2.',choices:['3/4','5/12','1/2','1/4'],answer:1,explain:'1/6 × 3/2 = 1/4 ; 2/3 − 1/4 = 5/12.'},
{id:'identity',topic:'Identités remarquables',weight:3,question:'Factorise 9x² − 25.',choices:['(3x − 5)²','(9x − 5)(9x + 5)','(3x − 5)(3x + 5)','(3x + 5)²'],answer:2,explain:'9x² − 25 = (3x)² − 5² = (3x − 5)(3x + 5).'}
];
export function restoreFinal(raw){let stage=Number.isInteger(raw?.stage)?Math.max(0,Math.min(6,raw.stage)):0;let first={};for(let q of seals.slice(0,Math.min(6,stage+1))){let v=raw?.first?.[q.id];if(Number.isInteger(v)&&v>=0&&v<q.choices.length)first[q.id]=v}return {stage,first,defeated:stage===6&&raw?.defeated===true}}
export function answerFinal(s,id,index){let q=seals[s.stage];if(!q||q.id!==id||!Number.isInteger(index)||index<0||index>=q.choices.length)return false;if(!Object.hasOwn(s.first,id))s.first[id]=index;if(index!==q.answer)return false;s.stage++;return true}
export function winFinal(s,armor){if(s.stage!==6||armor!==0||s.defeated)return false;s.defeated=true;return true}

/* V0.31 — formative first-attempt score; retries and combat do not change it. */
export function report(s){const rows=seals.map(q=>{let v=s.first?.[q.id],attempted=Number.isInteger(v)&&v>=0&&v<q.choices.length;return {id:q.id,topic:q.topic,max:q.weight,attempted,points:attempted?(v===q.answer?q.weight:0):null,correct:attempted?v===q.answer:null}});return {rows,points:rows.reduce((n,r)=>n+(r.points??0),0),max:rows.reduce((n,r)=>n+r.max,0),complete:rows.every(r=>r.attempted)}}
