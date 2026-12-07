// Nine distinct manipulations; state is ephemeral, with no network or score.
const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
const within=(n,a,b)=>Math.max(a,Math.min(b,n));
export function expectedPoints(m){return m.source.map(([x,y])=>m.transform==='axial'?[10-x,y]:m.transform==='translation'?[x+4,y+2]:m.transform==='rotationCCW'?[10-y,x]:m.transform==='rotationCW'?[y,10-x]:[10-x,10-y]);}
export function initial(w,m){
 switch(w.kind){
 case 'parts':if(m.mode==='recipe')return {grams:m.ingredients.map(()=>0)};if(m.mode==='sum')return {chosen:Array(m.n).fill(false),reserved:null,trials:[]};
 case 'chance':return {chosen:Array(m.n).fill(false),trials:[]};
 case 'program':return {steps:[],trace:[],repeat:1};
 case 'depth':return {position:m.start,moves:[],visited:0};
 case 'proof':return {left:'',right:'',conclusion:'',longest:'',expression:''};
 case 'power':return {coefficient:10,exponent:0};
 case 'city':return {w:1,h:1};
 case 'mirror':return {points:[[0,0],[0,0],[0,0]],selected:0};
 case 'solid':return {w:m.mode==='design'?1:m.w,d:m.mode==='design'?1:m.d,layers:1,azimuth:45,elevation:30,material:'stone',light:'day',effects:true,exploded:false};
 default:throw Error('Atelier inconnu');
 }}
export function action(w,m,s,a,random=Math.random){
 if(!a||typeof a.type!=='string')return s;
 switch(w.kind){
 case 'parts':
  if(m.mode==='recipe'){if(a.type==='weigh'&&int(a.i,0,m.ingredients.length-1)&&int(a.value,0,500)&&a.value%5===0)return {...s,grams:s.grams.map((v,i)=>i===a.i?a.value:v)};return s;}
  if(m.mode==='sum'&&a.type==='reserve'){if(s.reserved||s.chosen.filter(Boolean).length*m.addends[0][1]!==m.n*m.addends[0][0])return s;return {...s,reserved:s.chosen.slice()};}
  if(m.mode==='sum'&&a.type==='toggle'&&s.reserved?.[a.i])return s;
 case 'chance':
  if(a.type==='toggle'&&int(a.i,0,m.n-1))return {...s,chosen:s.chosen.map((v,i)=>i===a.i?!v:v),trials:[]};
  if(w.kind==='chance'&&a.type==='draw'&&s.trials.length<(m.drawCount??20)){const i=within(Math.floor(random()*m.n),0,m.n-1);return {...s,trials:[...s.trials,s.chosen[i]]};}
  break;
 case 'program':
  if(a.type==='append'&&int(a.i,0,m.ops.length-1)&&!s.steps.includes(a.i))return {...s,steps:[...s.steps,a.i],trace:[]};
  if(a.type==='undo')return {...s,steps:s.steps.slice(0,-1),trace:[]};
  if(a.type==='repeat'&&m.mode==='loop'&&int(a.value,1,6))return {...s,repeat:a.value,trace:[]};
  if(a.type==='run'){let v=m.start;const trace=[v];for(let k=0;k<(m.mode==='loop'?s.repeat:1);k++)for(const i of s.steps){const [label,n]=m.ops[i];v=label.startsWith('×')?v*n:v+n;trace.push(v);}return {...s,trace};}
  break;
 case 'depth':
  if(a.type==='move'&&[-5,-1,1,5].includes(a.delta)){const p=s.position+a.delta;if(int(p,-25,0))return {...s,position:p,moves:[...s.moves,a.delta].slice(-30)};}
  if(a.type==='collect'&&m.mode==='route'&&s.visited<m.route.length&&s.position===m.route[s.visited])return {...s,visited:s.visited+1};
  break;
 case 'proof':
  if(m.mode==='dossier'&&a.type==='longest'&&['AB','AC','BC'].includes(a.value))return {...s,longest:a.value,expression:'',left:'',right:'',conclusion:''};
  if(m.mode==='dossier'&&a.type==='expression'&&['AB² + AC² / BC²','AB² + BC² / AC²','AC² + BC² / AB²'].includes(a.value))return {...s,expression:a.value,left:'',right:'',conclusion:''};
  if(a.type==='field'&&['left','right'].includes(a.key)&&typeof a.value==='string'&&/^\d{0,5}$/.test(a.value))return {...s,[a.key]:a.value,conclusion:''};
  if(a.type==='conclusion'&&['reciproque','contraposee'].includes(a.value))return {...s,conclusion:a.value};
  break;
 case 'power':
  if(a.type==='setCoefficient'&&int(a.value,10,99))return {...s,coefficient:a.value};
  if(a.type==='setExponent'&&int(a.value,-6,8))return {...s,exponent:a.value};
  if(a.type==='coefficient'&&int(a.delta,-1,1))return {...s,coefficient:within(s.coefficient+a.delta,10,99)};
  if(a.type==='exponent'&&[-1,1].includes(a.delta))return {...s,exponent:within(s.exponent+a.delta,-6,8)};
  break;
 case 'city':
  if(a.type==='plot'&&int(a.w,1,8)&&int(a.h,1,8))return {...s,w:a.w,h:a.h};
  if(a.type==='size'&&['w','h'].includes(a.key)&&[-1,1].includes(a.delta))return {...s,[a.key]:within(s[a.key]+a.delta,1,8)};
  break;
 case 'mirror':
  if(a.type==='select'&&int(a.i,0,2))return {...s,selected:a.i};
  if(a.type==='point'&&int(a.x,0,10)&&int(a.y,0,10))return {...s,points:s.points.map((p,i)=>i===s.selected?[a.x,a.y]:p)};
  if(a.type==='move'&&int(a.dx,-1,1)&&int(a.dy,-1,1)){const p=s.points[s.selected];return action(w,m,s,{type:'point',x:within(p[0]+a.dx,0,10),y:within(p[1]+a.dy,0,10)});}
  break;
 case 'solid':
  if(m.mode==='design'&&a.type==='baseSize'&&['w','d'].includes(a.key)&&[-1,1].includes(a.delta))return {...s,[a.key]:within(s[a.key]+a.delta,1,8)};
  if(a.type==='layer'&&[-1,1].includes(a.delta))return {...s,layers:within(s.layers+a.delta,1,8)};
  if(a.type==='orbit'&&[-15,15].includes(a.delta))return {...s,azimuth:((s.azimuth+a.delta)%360+360)%360};
  if(a.type==='view'&&Number.isInteger(a.azimuth)&&a.azimuth>=0&&a.azimuth<360&&Number.isInteger(a.elevation)&&a.elevation>=15&&a.elevation<=75)return {...s,azimuth:a.azimuth,elevation:a.elevation};
  if(a.type==='elevate'&&[-15,15].includes(a.delta))return {...s,elevation:within(s.elevation+a.delta,15,75)};
  if(a.type==='material'&&['stone','jade','copper','plain'].includes(a.value))return {...s,material:a.value};
  if(a.type==='light'&&['day','amber','cool'].includes(a.value))return {...s,light:a.value};
  if(a.type==='effects')return {...s,effects:!s.effects};
  if(a.type==='explode')return {...s,exploded:!s.exploded};
  break;
 }return s;
}
export function check(w,m,s){
 const n=s.chosen?.filter(Boolean).length;
 switch(w.kind){
 case 'parts':if(m.mode==='sum'&&!s.reserved)return {ok:false,message:'Réserve d’abord exactement la première fraction.'};if(m.mode==='recipe'){const ok=s.grams.every((g,i)=>g*m.base===m.ingredients[i][1]*m.guests);return {ok,message:ok?'Les trois quantités sont proportionnelles : la recette est prête.':'Ajuste chaque balance en conservant les proportions de la recette.'};}return n*m.den===m.n*m.num?{ok:true,message:'La portion est exacte.'}:{ok:false,message:'Le nombre de parts ne correspond pas à la fraction demandée.'};
 case 'chance':if(n*m.den!==m.n*m.num)return {ok:false,message:'Ajuste les secteurs favorables.'};return s.trials.length===(m.drawCount??20)?{ok:true,message:'Roue correcte. La fréquence observée peut différer de la probabilité théorique.'}:{ok:false,message:'La roue est correcte : effectue les '+(m.drawCount??20)+' tirages.'};
 case 'program':return s.steps.length===m.ops.length&&s.trace.length===m.ops.length*(m.mode==='loop'?s.repeat:1)+1&&s.trace.at(-1)===m.target?{ok:true,message:'Le robot atteint la valeur prévue.'}:{ok:false,message:'Utilise chaque instruction une fois, lance le programme et observe le résultat.'};
 case 'depth':if(m.mode==='route'&&s.visited!==m.route.length)return {ok:false,message:'Relève les balises dans l’ordre demandé.'};return s.position===m.target?{ok:true,message:'Le sous-marin a atteint la balise.'}:{ok:false,message:'Compare la profondeur actuelle à la cible.'};
 case 'proof':{if(m.mode==='dossier'&&(s.longest!=='BC'||s.expression!=='AB² + AC² / BC²'))return {ok:false,message:'Identifie le plus grand côté et les deux expressions en lettres.'};const left=m.a*m.a+m.b*m.b,right=m.c*m.c;if(s.left===''||Number(s.left)!==left||s.right===''||Number(s.right)!==right)return {ok:false,message:'Vérifie les deux calculs séparément.'};return s.conclusion===(left===right?'reciproque':'contraposee')?{ok:true,message:left===right?'Par la réciproque de Pythagore, le triangle est rectangle.':'Par la contraposée de Pythagore, le triangle n’est pas rectangle.'}:{ok:false,message:'Choisis la propriété correspondant à l’égalité ou à l’inégalité obtenue.'};}
 case 'power':return Math.abs(s.coefficient/10*10**s.exponent-m.target)<=Math.abs(m.target)*1e-12?{ok:true,message:'Le signal est réglé à la bonne valeur.'}:{ok:false,message:'Le coefficient et l’exposant doivent restituer exactement la valeur demandée.'};
 case 'city':return s.w*s.h===m.area&&2*(s.w+s.h)===m.perimeter?{ok:true,message:'Le terrain respecte les deux contraintes.'}:{ok:false,message:'Vérifie simultanément l’aire et le périmètre.'};
 case 'mirror':return s.points.every((p,i)=>p.every((v,j)=>v===expectedPoints(m)[i][j]))?{ok:true,message:'Les trois sommets sont correctement transformés.'}:{ok:false,message:'Vérifie chaque sommet en appliquant la transformation.'};
 case 'solid':if(m.mode==='design'&&s.w*s.d!==m.baseArea)return {ok:false,message:'Vérifie d’abord l’aire de la base.'};return s.w*s.d*s.layers===m.volume?{ok:true,message:'Le nombre de cubes unités est exact.'}:{ok:false,message:'Compte les cubes de chaque couche et le nombre de couches.'};
 }throw Error('Atelier inconnu');
}
export const french=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:8});
