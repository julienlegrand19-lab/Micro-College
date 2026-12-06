// Formative proof worksheets: the diagram is not accepted as a proof.
const names={a:'AB',b:'AC',c:'BC'};
export function bridgeProof(m){
 const missing=m.missing,first=missing==='c'?'a':'c',second=missing==='c'?'b':missing==='a'?'b':'a',op=missing==='c'?'+':'−';
 const a=m[first],b=m[second],square=missing==='c'?a*a+b*b:a*a-b*b;
 return {intro:'Je sais que le triangle ABC est rectangle en A.',theorem:'D’après le théorème de Pythagore :',formula:names[missing]+'² = '+names[first]+'² '+op+' '+names[second]+'²',fields:[
  {label:names[missing]+'² = '+a+'² '+op+' '+b+'² =',answer:square,hint:'Calcule d’abord les deux carrés, puis effectue l’opération.'},
  {label:'Donc '+names[missing]+' = … m',answer:m[missing],hint:'Prends la racine carrée du résultat positif.'}
 ],conclusion:names[missing]+' = '+m[missing]+' m'};
}
export function lineProof(compass){
 return compass?{intro:'Les cercles de centres A et B ont le même rayon.',theorem:'P et Q appartiennent aux deux cercles.',fields:[
  {label:'Les distances PA et PB sont…',choices:['différentes','égales'],answer:'égales',hint:'P est à la distance du rayon de chacun des deux centres.'},
  {label:'Les distances QA et QB sont…',choices:['égales','différentes'],answer:'égales',hint:'Q appartient aussi aux deux cercles de même rayon.'},
  {label:'La droite (PQ) est donc…',choices:['la parallèle à (AB)','la médiatrice de [AB]','la droite (AB)'],answer:'la médiatrice de [AB]',hint:'Deux points distincts équidistants de A et B déterminent leur médiatrice.'}
 ],conclusion:'P et Q, distincts et équidistants de A et B, appartiennent à la médiatrice de [AB].'}
 :{intro:'I désigne le milieu de [AB].',theorem:'Pour justifier que (PQ) est la médiatrice de [AB] :',fields:[
  {label:'La droite (PQ) et la droite (AB) sont…',choices:['parallèles','perpendiculaires'],answer:'perpendiculaires',hint:'Observe le codage de l’angle droit en I.'},
  {label:'La droite (PQ) passe par…',choices:['le milieu I de [AB]','le point A','le point B'],answer:'le milieu I de [AB]',hint:'Le milieu partage [AB] en deux segments de même longueur.'}
 ],conclusion:'(PQ) est perpendiculaire à [AB] et passe par son milieu : c’est sa médiatrice.'};
}
export function proofCheck(proof,values){
 if(!Array.isArray(values)||values.length!==proof.fields.length)return {ok:false,details:proof.fields.map(()=>false)};
 const details=proof.fields.map((f,i)=>{const v=String(values[i]??'').trim();return typeof f.answer==='number'?/^\d+$/.test(v)&&Number(v)===f.answer:v===f.answer;});
 return {ok:details.every(Boolean),details};
}
