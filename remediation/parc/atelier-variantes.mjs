// V130–134: bounded reproducible families; no stored learner profile.
const pick=(a,k)=>a[k%a.length];
const fmt=v=>v.toLocaleString('fr-FR',{maximumFractionDigits:8,useGrouping:true});
export function variant(w,level,index){
 if(![1,2,3].includes(level)||!Number.isSafeInteger(index)||index<0)throw Error('Variante invalide');
 const k=index%24,L=level,base={title:'Défi renouvelable · '+(k+1),variant:true,level:L};
 switch(w.kind){
 case 'parts':{
  if(L===3){const guests=pick([3,5,6,7,4,2],k),ingredients=[['Farine',160+40*(k%4)],['Sucre',80+20*(k%4)],['Beurre',40+20*(k%4)]];return {...base,mode:'recipe',base:4,guests,ingredients,story:'Pour 4 personnes : '+ingredients.map(([n,v])=>n+' '+v+' g').join(', ')+'. Prépare pour '+guests+' personnes.',hint:'Calcule d’abord les quantités pour une personne.'};}
  const den=pick(L===1?[2,3,4]:[3,4,5,6],k),n=den*pick([2,3],Math.floor(k/4)),num=1+(Math.floor(k/3)%(den-1));return {...base,n,num,den,story:'Sélectionne '+num+'/'+den+' des '+n+' parts égales.',hint:'Divise le nombre de parts par le dénominateur, puis multiplie par le numérateur.'};}
 case 'program':{
  const start=1+k%8,a=2+Math.floor(k/8),b=2+k%3,ops=[['+'+a,a],['×'+b,b]],reverse=k%2===1,repeat=L===3?2+k%3:1;
  let target=start;for(let i=0;i<repeat;i++)target=reverse?target*b+a:(target+a)*b;
  return {...base,...(L===3?{mode:'loop'}:{}),start,target,ops,story:'Le robot part de '+start+'. Atteins '+target+' avec +'+a+' et ×'+b+(L===3?' dans un bloc à répéter.':' une fois chacun.'),hint:'Observe le résultat après chaque instruction.'};}
 case 'depth':{
  const start=-2-k%20,t=-1-((k*7+5)%24),target=t===start?(t===-24?-23:t-1):t;
  if(L===3){const middle=-1-((k*5+12)%24),last=middle===target?(middle===-24?-23:middle-1):middle;const end=last===start?(start===-24?-23:start-1):start;const route=[target,last,end===last?(last===-24?-23:last-1):end];return {...base,mode:'route',start,target:route[2],route,story:'Depuis '+start+' m, relève les balises à '+route.join(' m, puis ')+' m.',hint:'Calcule chaque déplacement avec la différence entre les profondeurs.'};}
  return {...base,start,target,story:'Depuis '+start+' m, rejoins la balise à '+target+' m.',hint:'Remonter augmente la valeur signée ; descendre la diminue.'};}
 case 'proof':{
  const triple=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[7,24,25],[9,12,15]],k),[a,b,c0]=triple,c=L===1||k%2===0?c0:c0+1;
  return {...base,mode:'dossier',a,b,c,story:'ABC est un triangle tel que AB = '+b+' cm, AC = '+a+' cm et BC = '+c+' cm. Identifie le plus grand côté, puis établis la preuve.',hint:'Écris les deux expressions en lettres avant de comparer leurs valeurs.'};}
 case 'power':{
  const coefficient=10+(k*13+L*7)%90,exponent=pick(L===1?[2,3,4]:L===2?[-1,-2,-3,3,5]:[-6,-5,-4,6,7,8],k),target=coefficient/10*10**exponent;
  return {...base,target,story:'Règle le récepteur sur '+fmt(target)+' en notation scientifique.',hint:'Le coefficient est compris entre 1 inclus et 10 exclu.'};}
 case 'city':{
  const a=2+k%(L===1?3:6),b=2+Math.floor(k/3)%(L===1?3:6),area=a*b,perimeter=2*(a+b);
  return {...base,area,perimeter,story:'Construis un rectangle d’aire '+area+' unités² et de périmètre '+perimeter+' unités.',hint:'Cherche deux dimensions dont le produit et la somme conviennent.'};}
 case 'chance':{
  const den=pick(L===1?[2,3,4]:[3,4,5,6],k),n=den*2,num=1+Math.floor(k/4)%(den-1),drawCount=L===1?20:L===2?30:40;
  return {...base,n,num,den,drawCount,story:'Construis une roue donnant une probabilité de '+num+'/'+den+', puis réalise '+drawCount+' tirages.',hint:'Les secteurs sont équiprobables ; la fréquence peut varier.'};}
 case 'mirror':{
  const transform=pick(L===1?['axial','translation']:L===2?['central','axial','translation']:['rotationCCW','rotationCW','central'],k),x=1+k%3,y=1+Math.floor(k/3)%4,source=[[x,y],[x+2,y],[x+1,y+2]],description={axial:'symétrie axiale d’axe x = 5',translation:'translation de 4 unités vers la droite et 2 vers le haut',central:'symétrie centrale de centre O(5 ; 5)',rotationCCW:'rotation de centre O(5 ; 5) et de 90° dans le sens inverse des aiguilles d’une montre',rotationCW:'rotation de centre O(5 ; 5) et de 90° dans le sens des aiguilles d’une montre'};
  return {...base,transform,source,story:'Construis l’image du triangle par '+description[transform]+'.',hint:'Applique la transformation à chacun des trois sommets.'};}
 case 'solid':{
  const a=2+k%(L===1?3:5),b=2+Math.floor(k/3)%4,h=2+Math.floor(k/5)%5,volume=a*b*h;
  return {...base,w:a,d:b,volume,...(L===3?{mode:'design',baseArea:a*b}:{}),story:L===3?'Construis un pavé droit d’aire de base '+a*b+' unités² et de volume '+volume+' unités³.':'Construis un pavé droit de base '+a+' × '+b+' et de volume '+volume+' unités³.',hint:'Le volume est le produit de l’aire de base par la hauteur.'};}
 default:throw Error('Attraction inconnue');
 }}
export function createVariantSession(){
 const cursors=new Map();
 return {next(w,level){const key=w.id+':'+level,i=cursors.get(key)??0;cursors.set(key,(i+1)%24);return variant(w,level,i);}};
}
