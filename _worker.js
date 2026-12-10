// V22: same-origin account portal. No grade or game-state ingestion yet.
const PREFIX='/api/college/', enc=new TextEncoder();
const HEAD={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const json=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{...HEAD,...extra}});
class HttpError extends Error{constructor(status,message){super(message);this.status=status;}}
const fail=(s,m)=>{throw new HttpError(s,m)};
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const unhex=s=>Uint8Array.from(s.match(/../g)||[],v=>parseInt(v,16));
const rand=(n=32)=>hex(crypto.getRandomValues(new Uint8Array(n)));
const digest=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const now=()=>Math.floor(Date.now()/1000), iso=t=>new Date(t*1000).toISOString();
const eq=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};
async function mac(secret,value){const k=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(value)));}
async function derive(secret,pw,salt){const key=await crypto.subtle.importKey('raw',await mac(secret,pw),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:unhex(salt),iterations:100000},key,256));}
async function hashPassword(env,pw){const salt=rand(16);return `v1$100000$${salt}$${await derive(env.COLLEGE_PEPPER,pw,salt)}`;}
async function verify(env,pw,stored){const m=/^v1\$100000\$([a-f0-9]{32})\$([a-f0-9]{64})$/.exec(stored||'');const computed=await derive(env.COLLEGE_PEPPER,pw,m?m[1]:'00000000000000000000000000000000');return !!m&&eq(computed,m[2]);}
function validPassword(p){return typeof p==='string'&&p.length>=12&&p.length<=128;}
function cookie(name,value,age){return `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;}
function token(req,name){const pair=(req.headers.get('Cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='));const v=pair?.slice(name.length+1);return /^[a-f0-9]{64}$/.test(v||'')?v:null;}
const stmt=(env,sql,...args)=>env.DB.prepare(sql).bind(...args);
async function body(req){if(req.headers.get('origin')!==new URL(req.url).origin)fail(403,'Origine refusée.');if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||''))fail(415,'JSON requis.');const reader=req.body?.getReader();if(!reader)fail(400,'Corps manquant.');let n=0,parts=[];while(true){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>([PREFIX+"rpm/save",PREFIX+"delta/save"].includes(new URL(req.url).pathname)?300000:8192)){await reader.cancel();fail(413,'Requête trop grande.');}parts.push(value);}const all=new Uint8Array(n);let i=0;for(const p of parts){all.set(p,i);i+=p.length;}try{const v=JSON.parse(new TextDecoder().decode(all));if(!v||typeof v!=='object'||Array.isArray(v))throw Error();return v;}catch{fail(400,'JSON invalide.');}}
async function limit(env,key,max,seconds){const t=now();const r=await stmt(env,`INSERT INTO auth_limits(cle,compteur,expiration) VALUES(?,1,?) ON CONFLICT(cle) DO UPDATE SET compteur=CASE WHEN expiration<=? THEN 1 ELSE compteur+1 END,expiration=CASE WHEN expiration<=? THEN excluded.expiration ELSE expiration END RETURNING compteur`,key,t+seconds,t,t).first();if(r.compteur>max)fail(429,'Trop de tentatives. Réessaie plus tard.');}
async function admin(req,env){const t=token(req,'college_admin');if(!t)fail(401,'Connexion professeur requise.');const r=await stmt(env,'SELECT token_hash FROM admin_sessions WHERE token_hash=? AND expiration>?',await digest(t),now()).first();if(!r)fail(401,'Session professeur expirée.');return r;}
async function student(req,env){const t=token(req,'college_eleve');if(!t)fail(401,'Connexion élève requise.');const r=await stmt(env,`SELECT c.id AS compte_id,c.mot_de_passe_hash,c.changement_obligatoire,e.id AS eleve_id,e.identifiant,cl.nom AS classe,cl.annee_scolaire,s.token_hash FROM sessions s JOIN comptes c ON c.id=s.compte_id JOIN eleves e ON e.id=c.eleve_id JOIN classes cl ON cl.id=e.classe_id WHERE s.token_hash=? AND s.expiration>? AND e.actif=1`,await digest(t),iso(now())).first();if(!r)fail(401,'Session élève expirée.');return r;}
const profile=(r,env)=>({pyramides_pilot:miniEnabled(env),alchimiste_pilot:alchemyEnabled(env),identifiant:r.identifiant,classe:r.classe,annee_scolaire:r.annee_scolaire,changement_obligatoire:!!r.changement_obligatoire});
// V23-28 pilot: training only; answer keys never served to the browser.
const Q=[
 {world:'Fractionnus',story:'La potion ouvre la route vers Crotone.',text:'Calcule 3/4 − 1/6. Donne la fraction irréductible.',fields:[{label:'Résultat',answer:'7/12'}],skill:'CA',explain:'3/4 = 9/12 et 1/6 = 2/12, donc 7/12.'},
 {world:'Crotone',story:'Pythagore te confie le plan d’une passerelle.',text:'ABC est rectangle en A, AB = 6 cm et AC = 8 cm. Détermine BC.',fields:[{label:'Je sais que le triangle ABC est…',choices:['rectangle en B','rectangle en A','isocèle en A'],answer:'rectangle en A'},{label:'D’après le théorème de Pythagore…',choices:['AB² = AC² + BC²','BC² = AB² + AC²','AC² = AB² + BC²'],answer:'BC² = AB² + AC²'},{label:'BC² = 6² + 8² =',answer:'100'},{label:'Donc BC (en cm) =',answer:'10'}],skill:'RA',explain:'ABC rectangle en A ; BC² = AB² + AC² = 36 + 64 = 100 ; BC = 10 cm.'},
 {world:'Crotone',story:'Le gardien veut une preuve, pas une intuition.',text:'DEF : DE = 9, DF = 12, EF = 15. Le triangle est-il rectangle ?',fields:[{label:'D’une part EF² =',answer:'225'},{label:'D’autre part DE² + DF² =',answer:'225'},{label:'Les deux résultats sont…',choices:['différents','égaux'],answer:'égaux'},{label:'D’après… le triangle DEF est rectangle en D.',choices:['le théorème de Pythagore','la réciproque du théorème de Pythagore','la contraposée du théorème de Pythagore'],answer:'la réciproque du théorème de Pythagore'}],skill:'RA',explain:'EF² = 225 et DE² + DF² = 225. Par la réciproque, DEF est rectangle en D.'},
 {world:'Milet',story:'Thalès doit aligner les deux plateformes.',text:'M ∈ [AB], N ∈ [AC], (MN) // (BC). AM = 2 cm, AB = 5 cm, AC = 15 cm.',fields:[{label:'Je sais que les droites…',choices:['(MN) et (BC) sont perpendiculaires','(MN) et (BC) sont parallèles'],answer:'(MN) et (BC) sont parallèles'},{label:'D’après le théorème de Thalès…',choices:['AM/AB = AN/AC = MN/BC','AM/MB = AN/AC = MN/BC','AB/AM = AN/AC = MN/BC'],answer:'AM/AB = AN/AC = MN/BC'},{label:'AN (en cm) =',answer:'6'}],skill:'RA',explain:'Les points A,M,B et A,N,C sont alignés et (MN)//(BC). AM/AB = AN/AC ; 2/5 = AN/15, donc AN = 6 cm.'},
 {world:'Milet',story:'Une illusion menace les bâtisseurs.',text:'M ∈ [AB], N ∈ [AC]. AM = 3, AB = 6, AN = 4, AC = 10. Les droites (MN) et (BC) sont-elles parallèles ?',fields:[{label:'AM/AB =',choices:['1/2','2/5','3/5'],answer:'1/2'},{label:'AN/AC =',choices:['1/2','2/5','4/5'],answer:'2/5'},{label:'D’après… les droites ne sont pas parallèles.',choices:['la contraposée du théorème de Thalès','la réciproque du théorème de Thalès','le théorème de Pythagore'],answer:'la contraposée du théorème de Thalès'}],skill:'RA',explain:'3/6 = 1/2 et 4/10 = 2/5. Les rapports diffèrent ; par la contraposée de Thalès, les droites ne sont pas parallèles.'},
 {world:'Observatoire',story:'Le capitaine cherche la direction du phare.',text:'ABC est rectangle en A, AB = 8 cm, BC = 10 cm. Calcule le cosinus de l’angle ABC (angle de sommet B).',fields:[{label:'Je sais que ABC est…',choices:['rectangle en A','rectangle en B','rectangle en C'],answer:'rectangle en A'},{label:'cos(∠ABC) =',choices:['AC/BC','AB/BC','BC/AB'],answer:'AB/BC'},{label:'Valeur décimale du cosinus',answer:'0.8'}],skill:'MO',explain:'Dans ABC rectangle en A, cos(∠ABC) = AB/BC = 8/10 = 0,8.'},
 {world:'Forge algébrique',story:'Le forgeron a besoin d’une expression équivalente.',text:'Développe et réduis (x + 3)(x − 3).',fields:[{label:'Expression développée',choices:['x² + 9','x² − 6x + 9','x² − 9','2x − 9'],answer:'x² − 9'}],skill:'CA',explain:'(x + 3)(x − 3) = x² − 3x + 3x − 9 = x² − 9.'},
 {world:'Forge algébrique',story:'Une deuxième serrure résiste.',text:'Développe et réduis 4(2x − 3) − x.',fields:[{label:'Expression réduite',choices:['7x − 12','8x − 3','7x + 12','9x − 12'],answer:'7x − 12'}],skill:'CA',explain:'4 × 2x − 4 × 3 − x = 8x − 12 − x = 7x − 12.'},
 {world:'Citadelle Scratch',story:'Le robot Octet doit ouvrir le portail.',text:'Mettre x à 3 ; répéter 4 fois : ajouter 5 à x ; dire x.',fields:[{label:'Valeur affichée',answer:'23'}],skill:'CH',explain:'La boucle ajoute 5 quatre fois : 3 + 4 × 5 = 23.'},
 {world:'Portail final',story:'Le Conseil attend ton dernier raisonnement.',text:'Un triangle GHI a GH = 5, GI = 7 et HI = 9. Justifie qu’il n’est pas rectangle.',fields:[{label:'D’une part HI² =',answer:'81'},{label:'D’autre part GH² + GI² =',answer:'74'},{label:'Les résultats sont…',choices:['égaux','différents'],answer:'différents'},{label:'On utilise…',choices:['la réciproque du théorème de Pythagore','la contraposée du théorème de Pythagore','le théorème de Thalès'],answer:'la contraposée du théorème de Pythagore'}],skill:'RA',explain:'81 ≠ 74 : par la contraposée du théorème de Pythagore, GHI n’est pas rectangle.'}
];
const qcode=i=>'v23-q'+(i+1), norm=v=>v.trim().replace(/\s+/g,'').replace(/,/g,'.').replace(/−/g,'-');
const matches=(f,v)=>f.choices?v===f.answer:norm(v)===norm(f.answer)||(/^\d+(?:\.\d+)?$/.test(norm(v))&&/^\d+(?:\.\d+)?$/.test(norm(f.answer))&&Number(norm(v))===Number(norm(f.answer)));
async function dnbMission(env){await env.DB.batch([stmt(env,"INSERT OR IGNORE INTO jeux(code,titre,niveau,version) VALUES('rpm-dnb-classe','Les Chroniques du Brevet - classe','3e','23')"),stmt(env,"INSERT OR IGNORE INTO missions(jeu_id,code,titre,chapitre,points_max) SELECT id,'v23','Le Portail des Six Royaumes','Révisions DNB',20 FROM jeux WHERE code='rpm-dnb-classe'")]);return (await stmt(env,"SELECT m.id FROM missions m JOIN jeux j ON j.id=m.jeu_id WHERE j.code='rpm-dnb-classe' AND m.code='v23'").first()).id;}
const AUTH="EXISTS(SELECT 1 FROM sessions s JOIN comptes c ON c.id=s.compte_id JOIN eleves e ON e.id=c.eleve_id WHERE s.token_hash=? AND s.expiration>? AND c.eleve_id=? AND c.changement_obligatoire=0 AND e.actif=1)";
const authArgs=s=>[s.token_hash,iso(now()),s.eleve_id];
async function dnbState(env,s,id,attempt){const n=await stmt(env,'SELECT id,note,statut FROM notes WHERE id=? AND eleve_id=? AND mission_id=?',attempt,s.eleve_id,id).first();if(!n)fail(404,'Partie introuvable.');const r=(await stmt(env,'SELECT question_code,points_obtenus FROM reponses WHERE note_id=? ORDER BY id',n.id).all()).results;const i=r.length;if(i>Q.length)fail(409,'Partie incohérente.');const q=Q[i];return {partie:n.id,terminee:n.statut==='terminee',note:n.note,fait:i,total:Q.length,question:q?{code:qcode(i),world:q.world,story:q.story,text:q.text,fields:q.fields.map(({label,choices})=>({label,...(choices?{choices}:{})}))}:null};}
async function dnbRoute(req,env,path,b){const s=await student(req,env);if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');if(!s.classe.startsWith('3 '))fail(403,'Ce parcours est réservé aux troisièmes.');const m=await dnbMission(env);const method=req.method;
 if(path==='dnb/state'&&method==='GET'){const n=await stmt(env,"SELECT id FROM notes WHERE eleve_id=? AND mission_id=? ORDER BY id DESC LIMIT 1",s.eleve_id,m).first();return json(n?await dnbState(env,s,m,n.id):{partie:null,fait:0,total:Q.length});}
 if(path==='dnb/start'&&method==='POST'){await stmt(env,`INSERT INTO notes(eleve_id,mission_id,mode) SELECT ?,?,'entrainement' WHERE ${AUTH} AND NOT EXISTS(SELECT 1 FROM notes WHERE eleve_id=? AND mission_id=? AND statut='en_cours')`,s.eleve_id,m,...authArgs(s),s.eleve_id,m).run();const n=await stmt(env,"SELECT id FROM notes WHERE eleve_id=? AND mission_id=? AND statut='en_cours' ORDER BY id DESC LIMIT 1",s.eleve_id,m).first();if(!n)fail(409,'Impossible de démarrer.');return json(await dnbState(env,s,m,n.id));}
 if(path==='dnb/answer'&&method==='POST'){if(!Number.isSafeInteger(b.partie))fail(400,'Partie invalide.');const state=await dnbState(env,s,m,b.partie);if(state.terminee||!state.question||b.code!==state.question.code)fail(409,'Question déjà traitée ou périmée. Recharge la partie.');const q=Q[state.fait];if(!Array.isArray(b.reponses)||b.reponses.length!==q.fields.length||b.reponses.some((x,i)=>typeof x!=='string'||x.length>160||(q.fields[i].choices&&!q.fields[i].choices.includes(x))))fail(400,'Réponses invalides.');const good=q.fields.map((f,i)=>matches(f,b.reponses[i])),points=2*good.filter(Boolean).length/good.length;const next=state.fait+1;const result=await env.DB.batch([
 stmt(env,`INSERT INTO reponses(note_id,question_code,competence_id,reponse_eleve,correcte,points_obtenus,points_max) SELECT n.id,?,c.id,NULL,?,?,2 FROM notes n JOIN competences c ON c.code=? WHERE n.id=? AND n.eleve_id=? AND n.mission_id=? AND n.statut='en_cours' AND ${AUTH} AND NOT EXISTS(SELECT 1 FROM reponses WHERE note_id=n.id AND question_code=?) AND (SELECT COUNT(*) FROM reponses WHERE note_id=n.id)=?`,b.code,good.every(Boolean)?1:0,points,q.skill,b.partie,s.eleve_id,m,...authArgs(s),b.code,state.fait),
 stmt(env,`UPDATE notes SET note=CASE WHEN (SELECT COUNT(*) FROM reponses WHERE note_id=notes.id)=? THEN ROUND((SELECT SUM(points_obtenus) FROM reponses WHERE note_id=notes.id),2) ELSE NULL END,statut=CASE WHEN (SELECT COUNT(*) FROM reponses WHERE note_id=notes.id)=? THEN 'terminee' ELSE 'en_cours' END WHERE id=? AND eleve_id=? AND statut='en_cours' AND ${AUTH}`,Q.length,Q.length,b.partie,s.eleve_id,...authArgs(s)),
 stmt(env,`INSERT INTO progression(eleve_id,mission_id,statut,pourcentage,sauvegarde_json) SELECT n.eleve_id,n.mission_id,n.statut,CAST(100*(SELECT COUNT(*) FROM reponses WHERE note_id=n.id)/? AS INTEGER),'{}' FROM notes n WHERE n.id=? AND n.eleve_id=? AND ${AUTH} ON CONFLICT(eleve_id,mission_id) DO UPDATE SET statut=excluded.statut,pourcentage=excluded.pourcentage,date_modification=CURRENT_TIMESTAMP`,Q.length,b.partie,s.eleve_id,...authArgs(s))]);if(result[0].meta.changes!==1)fail(409,'Réponse déjà traitée ou session expirée.');return json({bilan:{points,maximum:2,correct:good,explication:q.explain},etat:await dnbState(env,s,m,b.partie)});}
 fail(404,'Route inconnue.');}
// R10 — versioned, server-corrected Brevet assessment, separate from the RPG.
// Never change R10's generator after release: a note id reconstructs the same question.
function brevetQuestion(attempt,i){
 const base=Q[i];if(!base)return null;
 let seed=Math.imul(attempt>>>0,2654435761)^Math.imul(i+1,1597334677);
 const n=(lo,hi)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return lo+Math.floor(seed/4294967296*(hi-lo+1));};
 const a=n(2,9),b=n(2,9),k=n(2,5),q={...base,fields:base.fields.map(f=>({...f,choices:f.choices?.slice()}))};
 const field=(i,answer,label)=>{q.fields[i].answer=String(answer);if(label)q.fields[i].label=label;};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return Math.abs(a);};
 if(i===0){const d=n(3,10),e=n(2,7),u=d-1,v=1,den=d*e,num=u*e-v*d,g=gcd(num,den);q.text='Calcule '+u+'/'+d+' − '+v+'/'+e+'. Donne la fraction irréductible.';field(0,num/g+'/'+den/g);q.explain='Au dénominateur '+den+' : ('+u*e+' − '+v*d+')/'+den+' = '+num/g+'/'+den/g+'.';}
 if(i===1||i===2||i===9){const t=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]][n(0,4)],A=t[0]*k,B=t[1]*k,C=t[2]*k+(i===9?1:0);
  if(i===1){q.text='ABC est rectangle en A, AB = '+A+' cm et AC = '+B+' cm. Détermine BC.';field(2,C*C,'BC² = '+A+'² + '+B+'² =');field(3,C);q.explain='ABC est rectangle en A. D’après le théorème de Pythagore, BC² = AB² + AC² = '+A*A+' + '+B*B+' = '+C*C+' ; BC = '+C+' cm.';}
  else{const [x,y,z]=i===2?['DE','DF','EF']:['GH','GI','HI'];q.text=(i===2?'DEF':'GHI')+' : '+x+' = '+A+', '+y+' = '+B+', '+z+' = '+C+'. '+(i===2?'Justifie que le triangle est rectangle.':'Justifie qu’il n’est pas rectangle.');field(0,C*C);field(1,A*A+B*B);q.explain=z+'² = '+C*C+' et '+x+'² + '+y+'² = '+(A*A+B*B)+'. '+(i===2?'Les résultats sont égaux : réciproque de Pythagore.':'Les résultats diffèrent : contraposée de Pythagore.');}
 }
 if(i===3){const m=n(2,6),scale=n(2,5),d=m+n(2,5);q.text='M ∈ [AB], N ∈ [AC], (MN) ∥ (BC). AM = '+m+' cm, AB = '+d+' cm, AC = '+d*scale+' cm.';field(2,m*scale);q.explain='Les points A,M,B et A,N,C sont alignés et (MN) ∥ (BC). AM/AB = AN/AC ; '+m+'/'+d+' = AN/'+d*scale+' ; AN = '+m*scale+' cm.';}
 if(i===4){const d=n(3,9),A=d*k,B=(d+1)*k;q.text='M ∈ [AB], N ∈ [AC]. AM = '+k+', AB = '+A+', AN = '+k+', AC = '+B+'. Les droites (MN) et (BC) sont-elles parallèles ?';q.fields[0].choices=['1/'+d,'1/'+(d+1),'1/'+(d+2)];field(0,'1/'+d);q.fields[1].choices=['1/'+d,'1/'+(d+1),'1/'+(d+2)];field(1,'1/'+(d+1));q.explain='AM/AB = 1/'+d+' et AN/AC = 1/'+(d+1)+'. Les rapports diffèrent : contraposée de Thalès.';}
 if(i===5){const x=n(2,9),h=10*k;q.text='ABC est rectangle en A, AB = '+x*k+' cm, BC = '+h+' cm. Calcule le cosinus de l’angle ABC (angle de sommet B).';field(2,x/10);q.explain='Dans ABC rectangle en A, cos(∠ABC) = AB/BC = '+x*k+'/'+h+' = '+String(x/10).replace('.',',')+'.';}
 if(i===6){q.text='Développe et réduis (x + '+a+')(x − '+a+'). Complète les coefficients de ax² + bx + c.';q.fields=[{label:'Coefficient de x²',answer:'1'},{label:'Coefficient de x',answer:'0'},{label:'Constante',answer:String(-a*a)}];q.explain='(x + '+a+')(x − '+a+') = x² − '+a*a+'.';}
 if(i===7){q.text='Développe et réduis ('+a+'x − '+b+')(x + '+k+'). Complète les coefficients de ax² + bx + c.';q.fields=[{label:'Coefficient de x²',answer:String(a)},{label:'Coefficient de x',answer:String(a*k-b)},{label:'Constante',answer:String(-b*k)}];q.explain=a+'x² + '+a*k+'x − '+b+'x − '+b*k+' = '+a+'x² '+(a*k-b<0?'− '+Math.abs(a*k-b):'+ '+(a*k-b))+'x − '+b*k+'.';}
 if(i===8){const repeats=n(2,12);q.text='Mettre x à '+a+' ; répéter '+repeats+' fois : ajouter '+b+' à x ; dire x.';field(0,a+repeats*b);q.explain='La boucle ajoute '+b+' '+repeats+' fois : '+a+' + '+repeats+' × '+b+' = '+(a+repeats*b)+'.';}
 return q;
}
async function brevetMission(env){await env.DB.batch([stmt(env,"INSERT OR IGNORE INTO jeux(code,titre,niveau,version) VALUES('brevet-verifie','Défis du Brevet — correction serveur','3e','R10')"),stmt(env,"INSERT OR IGNORE INTO missions(jeu_id,code,titre,chapitre,points_max) SELECT id,'r10','Dix défis du Brevet','Révisions DNB',20 FROM jeux WHERE code='brevet-verifie'")]);return (await stmt(env,"SELECT m.id FROM missions m JOIN jeux j ON j.id=m.jeu_id WHERE j.code='brevet-verifie' AND m.code='r10'").first()).id;}
const brevetCode=i=>'r10-q'+(i+1);
async function brevetState(env,s,id,attempt){const n=await stmt(env,'SELECT id,note,statut FROM notes WHERE id=? AND eleve_id=? AND mission_id=?',attempt,s.eleve_id,id).first();if(!n)fail(404,'Partie introuvable.');const r=(await stmt(env,'SELECT question_code,points_obtenus FROM reponses WHERE note_id=? ORDER BY id',n.id).all()).results;const i=r.length;if(i>Q.length)fail(409,'Partie incohérente.');const q=brevetQuestion(n.id,i);return {partie:n.id,terminee:n.statut==='terminee',note:n.note,fait:i,total:Q.length,question:q?{code:brevetCode(i),world:q.world,story:q.story,text:q.text,fields:q.fields.map(({label,choices})=>({label,...(choices?{choices}:{})}))}:null};}
// R11: a schema guard prevents losing observations silently on older deployments.
async function brevetEvidenceReady(env){
 const row=await stmt(env,"SELECT sql FROM sqlite_master WHERE type='table' AND name='rpm_competence_evidence'").first();
 if(!row?.sql?.includes("'brevet-competences'")||!row.sql.includes("'brevet-verifie'"))fail(503,'Le suivi du Brevet attend la mise à jour de la base par le professeur.');
}
const R11_SKILLS=['CA','RA','MO'];
function brevetSkillQuestion(skill,n){
 if(!R11_SKILLS.includes(skill)||!Number.isInteger(n)||n<0||n>=128)return null;
 const k=n+2,j=2+n%7,odd=n%2===1,confirmation=n>=64;
 const f=(label,answer,notion)=>({label,answer,notion});
 let text,fields,notion,explain;
 if(skill==='CA'){
  if(odd){notion='developper';text='Développe et réduis ('+j+'x − '+k+')(x + 3). Complète les coefficients de ax² + bx + c.';fields=[f('a',j,notion),f('b',3*j-k,notion),f('c',-3*k,notion)];explain='Les quatre produits donnent '+j+'x² + '+3*j+'x − '+k+'x − '+3*k+'.';}
  else{notion='fractions';const d=2*k+1;text='Calcule 2/'+d+' + '+j+'/'+(2*d)+'.';fields=[f('Dénominateur commun (le plus petit)',2*d,notion),f('Numérateur de la somme avant simplification',4+j,notion)];explain='2/'+d+' = 4/'+(2*d)+' ; somme = '+(4+j)+'/'+(2*d)+'.';}
 }else if(skill==='RA'){
  if(odd){notion='pythagore';const a=3*k,b=4*k,c=5*k+(n%4===1?0:1),yes=n%4===1;text='ABC : AB = '+a+', AC = '+b+', BC = '+c+'. Démontre si ABC est rectangle en A.';fields=[f('D’une part BC²',c*c,notion),f('D’autre part AB² + AC²',a*a+b*b,notion),f('Comparaison : = ou ≠',yes?'=':['≠','!='],notion),f('Propriété utilisée',yes?['réciproque de Pythagore','réciproque du théorème de Pythagore']:['contraposée de Pythagore','contraposée du théorème de Pythagore'],notion),f('ABC est-il rectangle en A ? (oui/non)',yes?'oui':'non',notion)];explain='Compare les carrés : '+c*c+' '+(yes?'=':'≠')+' '+(a*a+b*b)+'. Utilise la '+(yes?'réciproque':'contraposée')+' de Pythagore.';}
  else{notion='thales';const a=k,b=3*k,c=j,d=3*j+(n%4===0?0:1),yes=n%4===0;text='ABC est un triangle. M appartient à [AB] et N à [AC], avec M et N distincts des extrémités. AM = '+a+', AB = '+b+', AN = '+c+', AC = '+d+'. Démontre si (MN) et (BC) sont parallèles.';fields=[f('Produit AM × AC',a*d,notion),f('Produit AN × AB',c*b,notion),f('Comparaison : = ou ≠',yes?'=':['≠','!='],notion),f('Propriété utilisée',yes?['réciproque de Thalès','réciproque du théorème de Thalès']:['contraposée de Thalès','contraposée du théorème de Thalès'],notion),f('Les droites sont-elles parallèles ? (oui/non)',yes?'oui':'non',notion)];explain='Les alignements sont donnés. '+a*d+' '+(yes?'=':'≠')+' '+c*b+' : les rapports '+(yes?'sont égaux':'diffèrent')+'.';}
 }else{
  if(odd){notion='trigo-longueurs';text='Le triangle ABC est rectangle en A. BC = '+2*k+' m et ∠ABC = 30°. Détermine AC en modélisant la situation.';fields=[f('Nom de la fonction (sin, cos ou tan)',['sin','sinus'],notion),f('Rapport de longueurs (lettres)','AC/BC',notion),f('AC en m',k,notion)];explain='AC est opposé à ∠ABC ; BC est l’hypoténuse. sin(30°) = AC/BC = 1/2.';}
  else{notion='fonctions';const fee=j+1,unit=2+j,total=fee+unit*k;text='Un service coûte '+fee+' € de forfait fixe et '+unit+' € par unité. Pour un total de '+total+' €, on note x le nombre d’unités.';fields=[f('Coefficient de x dans le prix ax + b',unit,notion),f('Terme constant b',fee,notion),f('Nombre d’unités',k,notion)];explain='Le prix est '+unit+'x + '+fee+'. Résoudre '+unit+'x + '+fee+' = '+total+' donne x = '+k+'.';}
 }
 return {id:(confirmation?'r11c-':'r11-')+skill+'-'+n,skill,n,text,fields,notion,explain,confirmation,nature:'constructed'};
}
function brevetSkillById(id){const m=/^r11(c?)-(CA|RA|MO)-(\d{1,3})$/.exec(id||'');if(!m)return null;const q=brevetSkillQuestion(m[2],Number(m[3]));return q?.id===id?q:null;}
async function brevetSkillView(env,s){
 const evidence=await fourthReadEvidence(env,s,false);
 const rows=(await stmt(env,"SELECT c.code,c.nom,COALESCE(v.niveau,0) AS niveau FROM competences c LEFT JOIN validations v ON v.competence_id=c.id AND v.eleve_id=?",s.eleve_id).all()).results;
 return Object.entries(FOURTH_SKILLS).map(([code,nom])=>{const level=rows.find(r=>r.code===code)?.niveau||0,obs=evidence.filter(e=>e.code===code);return {code,nom,niveau:level,observees:obs.length,reussies:obs.filter(e=>e.correcte===1).length,...fourthRecent(obs,level),available:R11_SKILLS.includes(code)};});
}
async function brevetSkillRoute(req,env,path,b){
 const s=await student(req,env);if(s.changement_obligatoire||!s.classe.startsWith('3 '))fail(403,'Défis réservés aux troisièmes.');
 await brevetEvidenceReady(env);
 if(path==='brevet/skills'&&req.method==='GET')return json({competences:await brevetSkillView(env,s)});
 const skill=req.method==='GET'?new URL(req.url).searchParams.get('skill'):b.skill;
 if(!R11_SKILLS.includes(skill))fail(400,'Compétence non disponible en correction automatique.');
 const view=await brevetSkillView(env,s),level=view.find(c=>c.code===skill).niveau;
 if(path==='brevet/skills/challenge'&&req.method==='GET'){
  if(level>=4)return json({question:null});
  const seen=new Set((await fourthReadEvidence(env,s,false)).filter(e=>e.jeu==='brevet-competences').map(e=>e.question_code)),start=level===3?64:0,end=level===3?128:64;
  const pool=Array.from({length:end-start},(_,i)=>brevetSkillQuestion(skill,start+i)).filter(q=>!seen.has(q.id));
  const q=pool[crypto.getRandomValues(new Uint32Array(1))[0]%pool.length];
  if(!q)return json({question:null});
  return json({question:{id:q.id,skill:q.skill,text:q.text,fields:q.fields.map(({label})=>({label})),confirmation:q.confirmation,item_detail:publicChallengeItem('brevet-competences',q),ticket:await fourthTicket(env,s,'brevet-competences',q)}});
 }
 if(path==='brevet/skills/answer'&&req.method==='POST'){
  await limit(env,'brevet-skills:'+s.eleve_id,100,3600);const q=brevetSkillById(b.id);
  if(!q||q.skill!==skill||!Array.isArray(b.answer)||b.answer.length!==q.fields.length||!b.answer.every(v=>typeof v==='string'&&v.trim()&&v.length<=180))fail(400,'Réponses invalides.');
  if(!await fourthTicketValid(env,s,'brevet-competences',q,b.ticket))fail(403,'Défi expiré ou non délivré.');
  if(level>=4||q.confirmation!==(level===3))fail(409,'Le niveau a changé. Recharge un défi.');
  const details=q.fields.map((f,i)=>fourthFieldCorrect(f,b.answer[i])),good=details.every(Boolean);
  const result=await env.DB.batch([fourthEvidence(env,s,'brevet-competences',q.id,skill,good,'constructed'),stmt(env,FOURTH_UPSERT,s.eleve_id,...authArgs(s))]);
  if(result[0].meta.changes!==1)fail(409,'Défi déjà évalué.');
  return json({correct:good,details,explain:q.explain,competences:await brevetSkillView(env,s)});
 }
 fail(404,'Route inconnue.');
}

async function brevetRoute(req,env,path,b){const s=await student(req,env);if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');if(!s.classe.startsWith('3 '))fail(403,'Ce parcours est réservé aux troisièmes.');await brevetEvidenceReady(env);const m=await brevetMission(env);const method=req.method;
 if(path==='brevet/history'&&method==='GET'){const rows=(await stmt(env,"SELECT id,note,statut FROM notes WHERE eleve_id=? AND mission_id=? ORDER BY id DESC",s.eleve_id,m).all()).results;return json({attempts:rows.map(r=>({id:r.id,score:r.note,complete:r.statut==='terminee'}))});}
 if(method==='POST')await limit(env,'brevet:'+s.eleve_id,180,3600);
 if(path==='brevet/state'&&method==='GET'){const n=await stmt(env,"SELECT id FROM notes WHERE eleve_id=? AND mission_id=? ORDER BY id DESC LIMIT 1",s.eleve_id,m).first();return json(n?await brevetState(env,s,m,n.id):{partie:null,fait:0,total:Q.length});}
 if(path==='brevet/start'&&method==='POST'){await stmt(env,`INSERT INTO notes(eleve_id,mission_id,mode) SELECT ?,?,'entrainement' WHERE ${AUTH} AND NOT EXISTS(SELECT 1 FROM notes WHERE eleve_id=? AND mission_id=? AND statut='en_cours')`,s.eleve_id,m,...authArgs(s),s.eleve_id,m).run();const n=await stmt(env,"SELECT id FROM notes WHERE eleve_id=? AND mission_id=? AND statut='en_cours' ORDER BY id DESC LIMIT 1",s.eleve_id,m).first();if(!n)fail(409,'Impossible de démarrer.');return json(await brevetState(env,s,m,n.id));}
 if(path==='brevet/answer'&&method==='POST'){if(!Number.isSafeInteger(b.partie))fail(400,'Partie invalide.');const state=await brevetState(env,s,m,b.partie);if(state.terminee||!state.question||b.code!==state.question.code)fail(409,'Question déjà traitée ou périmée. Recharge la partie.');const q=brevetQuestion(b.partie,state.fait);if(!Array.isArray(b.reponses)||b.reponses.length!==q.fields.length||b.reponses.some((x,i)=>typeof x!=='string'||x.length>160||(q.fields[i].choices&&!q.fields[i].choices.includes(x))))fail(400,'Réponses invalides.');const good=q.fields.map((f,i)=>matches(f,b.reponses[i])),points=2*good.filter(Boolean).length/good.length;const next=state.fait+1,observed=q.skill==='CA'&&q.fields.every(f=>!f.choices),evidenceCode='r10:'+await digest(q.text);const result=await env.DB.batch([
 stmt(env,`INSERT INTO reponses(note_id,question_code,competence_id,reponse_eleve,correcte,points_obtenus,points_max) SELECT n.id,?,c.id,NULL,?,?,2 FROM notes n JOIN competences c ON c.code=? WHERE n.id=? AND n.eleve_id=? AND n.mission_id=? AND n.statut='en_cours' AND ${AUTH} AND NOT EXISTS(SELECT 1 FROM reponses WHERE note_id=n.id AND question_code=?) AND (SELECT COUNT(*) FROM reponses WHERE note_id=n.id)=?`,b.code,good.every(Boolean)?1:0,points,q.skill,b.partie,s.eleve_id,m,...authArgs(s),b.code,state.fait),
 ...(observed?[stmt(env,`INSERT OR IGNORE INTO rpm_competence_evidence(eleve_id,jeu,question_code,competence_id,correcte,nature) SELECT ?,?,?,c.id,?,'constructed' FROM competences c WHERE c.code='CA' AND changes()=1 AND ${AUTH}`,s.eleve_id,'brevet-verifie',evidenceCode,good.every(Boolean)?1:0,...authArgs(s))]:[]),
 stmt(env,`UPDATE notes SET note=CASE WHEN (SELECT COUNT(*) FROM reponses WHERE note_id=notes.id)=? THEN ROUND((SELECT SUM(points_obtenus) FROM reponses WHERE note_id=notes.id),2) ELSE NULL END,statut=CASE WHEN (SELECT COUNT(*) FROM reponses WHERE note_id=notes.id)=? THEN 'terminee' ELSE 'en_cours' END WHERE id=? AND eleve_id=? AND statut='en_cours' AND ${AUTH}`,Q.length,Q.length,b.partie,s.eleve_id,...authArgs(s)),
 stmt(env,`INSERT INTO progression(eleve_id,mission_id,statut,pourcentage,sauvegarde_json) SELECT n.eleve_id,n.mission_id,n.statut,CAST(100*(SELECT COUNT(*) FROM reponses WHERE note_id=n.id)/? AS INTEGER),'{}' FROM notes n WHERE n.id=? AND n.eleve_id=? AND ${AUTH} ON CONFLICT(eleve_id,mission_id) DO UPDATE SET statut=excluded.statut,pourcentage=excluded.pourcentage,date_modification=CURRENT_TIMESTAMP`,Q.length,b.partie,s.eleve_id,...authArgs(s)),...(observed?[stmt(env,FOURTH_UPSERT,s.eleve_id,...authArgs(s))]:[])]);if(result[0].meta.changes!==1)fail(409,'Réponse déjà traitée ou session expirée.');return json({bilan:{points,maximum:2,correct:good,explication:q.explain},etat:await brevetState(env,s,m,b.partie)});}
 fail(404,'Route inconnue.');}
async function teacherDnb(req,env){const id=Number(new URL(req.url).searchParams.get('classe'));if(!Number.isSafeInteger(id)||id<1)fail(400,'Classe invalide.');const m=await dnbMission(env);const rows=(await stmt(env,`SELECT e.identifiant,e.actif,n.statut,n.note,(SELECT COUNT(*) FROM reponses WHERE note_id=n.id) AS fait,n.id AS tentative FROM eleves e LEFT JOIN notes n ON n.id=(SELECT MAX(id) FROM notes WHERE eleve_id=e.id AND mission_id=?) WHERE e.classe_id=? ORDER BY e.identifiant`,m,id).all()).results;const evidence=(await stmt(env,`SELECT e.identifiant,c.code,SUM(r.points_obtenus) AS acquis,SUM(r.points_max) AS maximum,COUNT(*) AS nombre FROM eleves e JOIN notes n ON n.id=(SELECT MAX(id) FROM notes WHERE eleve_id=e.id AND mission_id=?) JOIN reponses r ON r.note_id=n.id JOIN competences c ON c.id=r.competence_id WHERE e.classe_id=? GROUP BY e.id,c.id`,m,id).all()).results;return json({eleves:rows,indices:evidence,total:Q.length});}


const RPM_KEYS=new Set(["astreon-alexandrie-donjon-v23", "astreon-alexandrie-v22", "astreon-bagdad-donjon-v25", "astreon-bagdad-v24", "astreon-crotone-explore-v10", "astreon-crotone-rpg-v04", "astreon-crotone-v02", "astreon-egypt-v20", "astreon-euclide-donjon-v29", "astreon-euclide-v28", "astreon-pise-donjon-v27", "astreon-pise-v26", "astreon-pythagore-pilot-v1", "astreon-rpm-evidence-v52", "astreon-rpm-performance-v49", "astreon-rpm-practice-v61", "astreon-rpm-proofs-v54", "astreon-thales-temple-v21", "astreon-thales-v07", "astreon-time-v01", "astreon-vesper-v30", "astreon-vesper-replay-r04", "astreon-campaign-replay-r04", "astreon-voice-fr-v1"]), RPM_PAGES=new Set(["alexandria-rpm.html", "alexandria-temple.html", "baghdad-rpm.html", "baghdad-temple.html", "chronolithe.html", "crotone-rpm.html", "euclid-rpm.html", "euclid-temple.html", "pisa-rpm.html", "pisa-temple.html", "pythagore.html", "temporal-practice.html", "thales-rpm.html", "thales-temple.html", "vesper-rpm.html"]);
const RPM_FRAG=['astreon-time-v01','astreon-thales-v07','astreon-alexandrie-v22','astreon-bagdad-v24','astreon-pise-v26','astreon-euclide-v28'];
function rpmParse(raw){try{return JSON.parse(raw)}catch{return null}}
function rpmSummary(state){let count=0;for(const [i,k] of RPM_FRAG.entries()){let v=rpmParse(state[k]?.v);if(i===0?v===true:v?.rune===true)count++;else break;}return {fragments:count,fini:count===6&&rpmParse(state['astreon-vesper-v30']?.v)?.defeated===true};}
async function rpmMission(env){await env.DB.batch([stmt(env,"INSERT OR IGNORE INTO jeux(code,titre,niveau,version) VALUES('astreon-rpm','Les Gardiens du Temps','3e','0.56')"),stmt(env,"INSERT OR IGNORE INTO missions(jeu_id,code,titre,chapitre,points_max) SELECT id,'chronolithe','Les Gardiens du Temps','DNB',20 FROM jeux WHERE code='astreon-rpm'")]);return (await stmt(env,"SELECT m.id FROM missions m JOIN jeux j ON j.id=m.jeu_id WHERE j.code='astreon-rpm' AND m.code='chronolithe'").first()).id;}
async function rpmStudent(req,env){const s=await student(req,env);if(s.changement_obligatoire||!s.classe.startsWith('3 '))fail(403,'Accès à l’aventure réservé aux comptes de troisième activés.');return s;}
async function rpmRead(env,s){const id=await rpmMission(env);const row=await stmt(env,'SELECT sauvegarde_json FROM progression WHERE eleve_id=? AND mission_id=?',s.eleve_id,id).first();return rpmParse(row?.sauvegarde_json)||{};}
async function rpmSave(req,env,b){const s=await rpmStudent(req,env);if(!RPM_KEYS.has(b.key)||!(b.value===null||typeof b.value==='string'&&b.value.length<=48000)||!Number.isSafeInteger(b.stamp)||Math.abs(b.stamp-Date.now())>86400000*7)fail(400,'Sauvegarde invalide.');const id=await rpmMission(env), path='$."'+b.key+'"', item=JSON.stringify({v:b.value,t:b.stamp});const result=await stmt(env,`INSERT INTO progression(eleve_id,mission_id,statut,sauvegarde_json) SELECT ?,?,'en_cours',json_set('{}',?,json(?)) WHERE ${AUTH} ON CONFLICT(eleve_id,mission_id) DO UPDATE SET sauvegarde_json=json_set(progression.sauvegarde_json,?,json(?)),date_modification=CURRENT_TIMESTAMP WHERE COALESCE(json_extract(progression.sauvegarde_json,?),0)<=? AND ${AUTH}`,s.eleve_id,id,path,item,...authArgs(s),path,item,path+'.t',b.stamp,...authArgs(s)).run();return json({ok:true,applique:result.meta.changes>0});}

// V30 — read-only formative summaries from the existing client-declared RPG state.
const RPM_CHALLENGES = {"crotone:nikos":{"skill":"CA","direct":true},"crotone:daphne":{"skill":"RA","direct":false},"crotone:pyth":{"skill":"RA","direct":false},"crotone:bridge":{"skill":"CA","direct":true},"crotone:gate":{"skill":"RA","direct":false},"crotone:boss":{"skill":"RA","direct":false},"thales:shadow":{"skill":"CA","direct":true},"thales:bridge":{"skill":"CA","direct":true},"thales:gate":{"skill":"RA","direct":false},"thales:falsegate":{"skill":"RA","direct":false},"thales-temple:measure":{"skill":"CA","direct":true},"thales-temple:alignment":{"skill":"RA","direct":false},"thales-temple:guardian":{"skill":"RA","direct":false},"alexandria:sine":{"skill":"CA","direct":true},"alexandria:cosine":{"skill":"CA","direct":true},"alexandria:tangent":{"skill":"CA","direct":true},"alexandria:angle":{"skill":"CA","direct":true},"alexandria-temple:dial":{"skill":"CA","direct":true},"alexandria-temple:constellation":{"skill":"RA","direct":false},"alexandria-temple:guardian":{"skill":"CA","direct":true},"baghdad:courtyard":{"skill":"CA","direct":true},"baghdad:workshop":{"skill":"CA","direct":true},"baghdad:archive":{"skill":"CA","direct":true},"baghdad:seal":{"skill":"CA","direct":true},"baghdad-temple:missing":{"skill":"CA","direct":true},"baghdad-temple:error":{"skill":"CA","direct":false},"baghdad-temple:guardian":{"skill":"CA","direct":true},"pisa:cloth":{"skill":"CA","direct":true},"pisa:grain":{"skill":"CA","direct":true},"pisa:cargo":{"skill":"CA","direct":true},"pisa:oil":{"skill":"CA","direct":true},"pisa-temple:reduce":{"skill":"CA","direct":true},"pisa-temple:priority":{"skill":"CA","direct":true},"pisa-temple:guardian":{"skill":"CA","direct":true},"euclid:sum":{"skill":"CA","direct":true},"euclid:difference":{"skill":"CA","direct":true},"euclid:conjugate":{"skill":"CA","direct":true},"euclid:factor":{"skill":"CA","direct":true},"euclid-temple:missing":{"skill":"CA","direct":true},"euclid-temple:error":{"skill":"CA","direct":false},"euclid-temple:guardian":{"skill":"CA","direct":true},"vesper:pyth":{"skill":"CA","direct":false},"vesper:thales":{"skill":"CA","direct":false},"vesper:trig":{"skill":"CA","direct":false},"vesper:distrib":{"skill":"CA","direct":false},"vesper:fraction":{"skill":"CA","direct":false},"vesper:identity":{"skill":"CA","direct":false}};
const RPM_PRACTICE_FAMILIES = new Set(["pyth-rect","pyth-non","thales-triangle","thales-cross","trig-length","trig-angle","fractions-op","fractions-mix","algebra-expand","algebra-factor"]);
function rpmDetail(state){
  const worlds=RPM_FRAG.map((k,i)=>{const v=rpmParse(state[k]?.v);return i===0?v===true:v?.rune===true;});
  const rows=rpmParse(state['astreon-rpm-evidence-v52']?.v)?.rows||{};
  const skills=Object.fromEntries(['CH','MO','RE','RA','CA','CO'].map(k=>[k,{observations:0,reussies:0,autonomes:0,avec_aide:0,choix:0}]));
  let observations=0,reussies=0,autonomes=0,avec_aide=0,tentatives=0;
  for(const [id,q] of Object.entries(RPM_CHALLENGES)){
    const v=rows[id];if(!v||!Number.isInteger(v.attempts)||v.attempts<1||v.attempts>10000||typeof v.first!=='boolean'||typeof v.correct!=='boolean'||!['none','hint','solution'].includes(v.help))continue;
    if(v.first&&(!v.correct||v.attempts!==1)||!v.first&&v.correct&&v.attempts<2)continue;
    const z=skills[q.skill];z.observations++;observations++;tentatives+=v.attempts;
    if(!q.direct)z.choix++;
    if(v.correct){z.reussies++;reussies++;if(q.direct&&v.first&&v.help==='none'){z.autonomes++;autonomes++;}else if(q.direct){z.avec_aide++;avec_aide++;}}
  }
  const practice=rpmParse(state['astreon-rpm-practice-v61']?.v)||{};let exercices=0,complets=0;
  for(const [id,v] of Object.entries(practice)){
    const [family,i,...rest]=id.split(':');if(rest.length||!RPM_PRACTICE_FAMILIES.has(family)||!/^(?:0|[1-9]\d*)$/.test(i)||Number(i)>=60||!v||!Array.isArray(v.first)||v.first.length!==6||!v.first.every(x=>typeof x==='boolean')||!Number.isInteger(v.attempts)||v.attempts<1||v.attempts>10000)continue;
    exercices++;if(v.complete===true)complets++;
  }
  return {worlds,skills,observations,reussies,autonomes,avec_aide,tentatives,exercices,complets};
}

async function rpmTeacher(req,env){const id=Number(new URL(req.url).searchParams.get('classe'));if(!Number.isSafeInteger(id)||id<1)fail(400,'Classe invalide.');const m=await rpmMission(env);const rows=(await stmt(env,'SELECT e.id,e.identifiant,e.actif,p.sauvegarde_json,p.date_modification FROM eleves e LEFT JOIN progression p ON p.eleve_id=e.id AND p.mission_id=? WHERE e.classe_id=? ORDER BY e.identifiant',m,id).all()).results;return json({eleves:rows.map(e=>{const state=rpmParse(e.sauvegarde_json)||{};return {id:e.id,identifiant:e.identifiant,actif:!!e.actif,date_modification:e.date_modification,...(e.sauvegarde_json?rpmSummary(state):{fragments:null,fini:false}),detail:rpmDetail(state)};})});}
async function rpmPage(req,env,path){try{const s=await rpmStudent(req,env);const state=await rpmRead(env,s);const assetUrl=new URL(req.url);assetUrl.pathname=path.replace(/\.html$/,'');let res=await env.ASSETS.fetch(new Request(assetUrl,req));if(res.status===404)res=await env.ASSETS.fetch(req);if(!res.ok)return res;const markup=(await res.text()).replace(/(<script\s+src=["']college-rpm\.js(?:\?[^"']*)?["'][^>]*>)/,'<script src="campaign-replay-r04.js"></script>$1');const init=JSON.stringify({state,scope:await digest('rpm:'+s.token_hash),keys:[...RPM_KEYS],avatar:await miniState(env,s).then(a=>a.customized?MINI.appearance(a.avatar):null)}).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');if(!markup.includes('/*RPM_BOOTSTRAP*/'))return new Response('Page indisponible.',{status:503});const headers=new Headers(res.headers);headers.delete('Content-Length');headers.delete('Content-Encoding');headers.delete('ETag');headers.set('Cache-Control','no-store');headers.set('Referrer-Policy','no-referrer');headers.set('X-Content-Type-Options','nosniff');headers.set('X-Frame-Options','DENY');headers.set('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; connect-src 'self'; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'");return new Response(markup.replace('/*RPM_BOOTSTRAP*/',()=> 'window.__RPM_INIT__='+init+';'),{status:200,headers});}catch(e){if(e instanceof HttpError&&[401,403].includes(e.status))return Response.redirect(new URL('/college?compte=1',req.url),303);return new Response('Sauvegarde indisponible. Réessaie depuis ton espace collège.',{status:503,headers:{'Cache-Control':'no-store'}});}}


// V31: shared avatar and pyramid pilot. Existing D1 schema, dedicated game/mission ids.
const MINI=(()=>{
// Shared pedagogical data. The classroom server checks numeric answers itself.
const missions=[
{id:'atelier',name:'Le chantier de Mérit',x:270,y:440,person:'Mérit',intro:'La base du monument doit être pavée avant la crue. Aide-moi à commander la bonne quantité de pierre.',text:'La base carrée de la pyramide a un côté de 12 m. Quelle est son aire ?',unit:'m²',answer:144,help:'Aire du carré = côté × côté.',practice:{text:'Un carré a un côté de 7 m. Calcule son aire.',answer:49,unit:'m²'},reward:'cape-nil'},
{id:'rive',name:'Le bateau de Hori',x:385,y:270,person:'Hori',intro:'Le bateau apporte la pierre. Le registre indique une pyramide de base rectangulaire. Retrouve son volume.',text:'Une pyramide a une base de 10 m sur 6 m et une hauteur de 9 m. Calcule son volume.',unit:'m³',answer:180,help:'V = aire de la base × hauteur ÷ 3. Calcule d’abord 10 × 6.',practice:{text:'Une pyramide a une aire de base de 24 m² et une hauteur de 5 m. Quel est son volume ?',answer:40,unit:'m³'},reward:'cristal-ambre'},
{id:'scribe',name:'Les archives de Néfer',x:825,y:255,person:'Néfer',intro:'Le plan est abîmé ! Il ne reste que le volume et l’aire de base. Retrouve la hauteur verticale.',text:'Une pyramide a un volume de 240 m³ et une aire de base de 80 m². Quelle est sa hauteur ?',unit:'m',answer:9,help:'V × 3 = aire de la base × hauteur. Divise ensuite par l’aire de la base.',practice:{text:'V = 60 m³ et aire de base = 30 m². Calcule la hauteur.',answer:6,unit:'m'},reward:'diademe-or'},
{id:'sanctuaire',name:'Le sceau de la pyramide',x:860,y:465,person:'Gardien',intro:'Les trois mécanismes sont restaurés. Le sceau attend le dernier calcul.',text:'Une pyramide a une base carrée de côté 6 m et une hauteur de 4 m. Quel est son volume en litres ? (1 m³ = 1 000 L)',unit:'L',answer:48000,help:'Calcule d’abord 6 × 6 × 4 ÷ 3 en m³, puis convertis en litres.',practice:{text:'Convertis 2,5 m³ en litres.',answer:2500,unit:'L'},reward:'cape-solaire'}];
const alchemyMissions=[{"id": "boutique", "name": "La boutique mystérieuse", "x": 178, "y": 318, "person": "Ysée", "intro": "Le marchand a perdu son registre. Il possédait 12 cristaux, en a prêté 19, puis en a reçu 8. Retrouve son solde pour obtenir la poudre de lune.", "text": "Calcule 12 − 19 + 8.", "unit": "", "answer": 1, "help": "Additionne ou soustrais de gauche à droite. Une dette correspond à un nombre négatif.", "practice": {"text": "Calcule 7 − 12 + 3.", "answer": -2, "unit": ""}, "reward": null}, {"id": "forge", "name": "La forge des températures", "x": 398, "y": 250, "person": "Borin", "intro": "La forge est gelée à −8 °C. Trois cristaux l’élèvent chacun de 6 °C. Mais le dernier sort refroidit la forge de 4 °C.", "text": "Quelle est la température finale ? Calcule −8 + 3 × 6 − 4.", "unit": "°C", "answer": 6, "help": "Effectue la multiplication avant les additions et soustractions.", "practice": {"text": "Calcule −5 + 2 × 4 − 6.", "answer": -3, "unit": ""}, "reward": null}, {"id": "foret", "name": "La forêt des lanternes", "x": 795, "y": 280, "person": "Sylve", "intro": "Une rune indique le numéro de la lanterne qui ouvre le passage. Les parenthèses commandent l’ordre des opérations.", "text": "Calcule 24 ÷ (−2 + 8) − 9.", "unit": "", "answer": -5, "help": "Commence par les parenthèses, puis effectue la division, et enfin la soustraction.", "practice": {"text": "Calcule 18 ÷ (−3 + 9) − 7.", "answer": -4, "unit": ""}, "reward": "cape-alchimiste"}, {"id": "laboratoire", "name": "Le laboratoire secret", "x": 584, "y": 385, "person": "Maître Orin", "intro": "Voici la recette magique : choisir −4, soustraire 3, multiplier le résultat par −2, puis ajouter 5.", "text": "Quel nombre obtient-on à la fin de ce programme de calcul ?", "unit": "", "answer": 19, "help": "Respecte chaque instruction : un produit de deux nombres négatifs est positif.", "practice": {"text": "Pars de −3, soustrais 2, multiplie par −4, ajoute 1.", "answer": 21, "unit": ""}, "reward": "baton-emeraude"}, {"id": "golem", "name": "Le Golem de Valombre", "x": 787, "y": 455, "person": "Golem", "intro": "La brume est presque dissipée. Le gardien de pierre exige le dernier code : respecte les priorités et les signes.", "text": "Calcule (−3) × (7 − 11) + 18 ÷ (−6).", "unit": "", "answer": 9, "help": "Calcule les parenthèses, les produits et les quotients avant l’addition finale.", "practice": {"text": "Calcule (−2) × (5 − 9) + 12 ÷ (−3).", "answer": 4, "unit": ""}, "reward": "amulette-valombre"}, {"id": "secret", "name": "Le familier de la brume", "x": 110, "y": 475, "person": "Émeraude", "intro": "Un petit dragon se cache près du vieux puits. Il te suivra si tu déchiffres sa rune.", "text": "Calcule −(4 − 10) × (−2).", "unit": "", "answer": -12, "help": "Calcule la différence, puis son opposé, avant de multiplier.", "practice": {"text": "Calcule −(3 − 8) × (−3).", "answer": -15, "unit": ""}, "reward": "dragon-emeraude"}];
const items={"cape-alchimiste":{"label": "Cape de l’alchimiste", "slot": "cape", "color": "#25876b", "description": "Trois missions de Valombre"},"baton-emeraude":{"label": "Bâton d’émeraude", "slot": "magic", "color": "#3ae6a1", "description": "Laboratoire restauré"},"amulette-valombre":{"label": "Amulette de Valombre", "slot": "head", "color": "#75dfb1", "description": "Golem apaisé"},"dragon-emeraude":{"label": "Émeraude, le petit dragon", "slot": "pet", "color": "#73c77d", "description": "Quête secrète"},
 'cape-nil':{label:'Cape du Nil',slot:'cape',color:'#208b91',description:'Chantier de Mérit'},
 'cristal-ambre':{label:'Cristal d’ambre',slot:'magic',color:'#ffbb58',description:'Bateau de Hori'},
 'diademe-or':{label:'Diadème du scribe',slot:'head',color:'#f5cf72',description:'Archives de Néfer'},
 'cape-solaire':{label:'Cape solaire',slot:'cape',color:'#a87524',description:'Sceau de la pyramide'},
 'cape-chronos':{label:'Cape de Chronos',slot:'cape',color:'#7854a3',description:'Premier fragment du DNB (progression formative)'},
 'cristal-temps':{label:'Cristal temporel',slot:'magic',color:'#8ce6ff',description:'Six fragments du DNB (progression formative)'}
};
const defaultAvatar={character:'ranger',skin:'#d9ae87',hair:'#594036',base:'#577151',garment:'classic',trim:'#c6a575',headwear:'role',hairstyle:'role',cape:'',magic:'',head:'',pet:''};
const choices={character:['ranger','knight','mage','scout','ranger-f','knight-f','mage-f','scout-f'],skin:['#e1b68c','#d9ae87','#c39170','#ad795b','#85563f','#69432f'],hair:['#514039','#30283c','#594036','#332f35','#c7a46d','#9d5137'],base:['#577151','#42658e','#765697','#397b85','#9b514d','#695644'],garment:['classic','traveler','scholar','artisan'],trim:['#c6a575','#c3d1db','#775e49','#95b3a5'],headwear:['role','none'],hairstyle:["role","crop","crew","undercut","sidepart","quiff","slick","curly","ringlets","afro","twists","locs","cornrows","bob","lob","asymbob","longstraight","longwaves","layered","braid","twinbraids","sidebraid","bun","lowbun","ponytail"]};
function numeric(value){if(typeof value!=='string'||value.length>32||!/^\s*[+-]?\d+(?:[.,]\d+)?\s*$/.test(value))return NaN;return Number(value.trim().replace(',','.'));}
function correct(m,value){const n=numeric(value);return Number.isFinite(n)&&Math.abs(n-m.answer)<1e-8;}
function rewards(done,dnb=0,alchemy=[]){return [...alchemyMissions.filter(m=>m.reward&&alchemy.includes(m.id)).map(m=>m.reward),...missions.filter(m=>done.includes(m.id)).map(m=>m.reward),...(dnb>=1?['cape-chronos']:[]),...(dnb>=6?['cristal-temps']:[])];}
function validateAvatar(input,owned){if(!input||typeof input!=='object'||Array.isArray(input))return null;const p={};for(const [k,v] of Object.entries(choices)){const value=input[k]===undefined&&['garment','trim','headwear','hairstyle'].includes(k)?defaultAvatar[k]:input[k];if(!v.includes(value))return null;p[k]=value;}for(const k of ['cape','magic','head','pet']){const id=input[k]??'';if(id!==''&&(!owned.includes(id)||items[id]?.slot!==k))return null;p[k]=id;}return p;}
function appearance(p){return {character:p.character,skin:p.skin,hair:p.hair,outfit:p.base,garment:p.garment??'classic',trim:p.trim??'#c6a575',headwear:p.headwear??'role',hairstyle:p.hairstyle??'role',capeColor:items[p.cape]?.color||p.base,capeItem:p.cape||'',ornamentItem:p.magic||'',ornamentColor:items[p.magic]?.color||'#b3dcf0',magic:'#b3dcf0',headItem:p.head,pet:p.pet};}

return {missions,alchemyMissions,items,defaultAvatar,choices,correct,rewards,validateAvatar,appearance};})();
// Active by default; an explicit Cloudflare value other than true disables access.
const miniEnabled=env=>(env?.COLLEGE_PYRAMIDES_PILOT??'true')==='true';
const alchemyEnabled=env=>(env?.COLLEGE_ALCHIMISTE_PILOT??'true')==='true';
async function miniMission(env,kind){const games={avatar:['rpm-avatar','Atelier du héros','tous','profil'],pyramides:['rpm-pyramides','Le Secret des pyramides','4e','nil'],alchimiste:['rpm-alchimiste','L’Alchimiste des nombres','4e','valombre'],delta:['rpm-delta','Delta — La quête des cinq cristaux','4e','relatifs']};const arc=kind.startsWith('expedition-')?kind.slice(11):null;if(arc&&Object.hasOwn(ARCADE_R12.games,arc))games[kind]=['rpm-expedition-'+arc,ARCADE_R12.games[arc].title,'tous','r12'];const [code,titre,niveau,mission]=games[kind];await env.DB.batch([stmt(env,'INSERT OR IGNORE INTO jeux(code,titre,niveau,version) VALUES(?,?,?,?)',code,titre,niveau,'31'),stmt(env,'INSERT OR IGNORE INTO missions(jeu_id,code,titre,chapitre,points_max) SELECT id,?,?,?,20 FROM jeux WHERE code=?',mission,titre,kind,code)]);return (await stmt(env,'SELECT m.id FROM missions m JOIN jeux j ON j.id=m.jeu_id WHERE j.code=? AND m.code=?',code,mission).first()).id;}
async function miniStudent(req,env,game=false){const s=await student(req,env);if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');if(game&&(!miniEnabled(env)||!s.classe.startsWith('4 ')))fail(403,'Aventure non activée pour cette classe.');return s;}
async function miniRead(env,s,kind){const id=await miniMission(env,kind);const row=await stmt(env,'SELECT sauvegarde_json FROM progression WHERE eleve_id=? AND mission_id=?',s.eleve_id,id).first();return {id,raw:row?.sauvegarde_json??null,data:rpmParse(row?.sauvegarde_json)||{}};}
async function miniWrite(env,s,row,data,progress=0){const value=JSON.stringify(data);let r;if(row.raw===null)r=await stmt(env,`INSERT OR IGNORE INTO progression(eleve_id,mission_id,statut,pourcentage,sauvegarde_json) SELECT ?,?,?,?,? WHERE ${AUTH}`,s.eleve_id,row.id,progress===100?'terminee':'en_cours',progress,value,...authArgs(s)).run();else r=await stmt(env,`UPDATE progression SET sauvegarde_json=?,pourcentage=?,statut=?,date_modification=CURRENT_TIMESTAMP WHERE eleve_id=? AND mission_id=? AND sauvegarde_json=? AND ${AUTH}`,value,progress,progress===100?'terminee':'en_cours',s.eleve_id,row.id,row.raw,...authArgs(s)).run();if(r.meta.changes!==1)fail(409,'Modification concurrente ou session expirée. Actualise la page.');}
// Independent formative Delta save, never a source of mastery or shared avatar rewards.
function deltaProgress(input){
 if(!input||typeof input!=='object'||Array.isArray(input))return null;
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(!obj(input.records)||!obj(input.runs)||!Number.isInteger(input.lastWorld)||input.lastWorld<0||input.lastWorld>5)return null;
 if(Object.keys(input.records).some(k=>!/^([0-5])$/.test(k))||Object.keys(input.runs).length>18)return null;
 for(const levels of Object.values(input.records)){if(!obj(levels)||Object.keys(levels).some(k=>!(/^[0-2]$/).test(k)||!obj(levels[k])||!Number.isInteger(levels[k].stars)||levels[k].stars<1||levels[k].stars>3))return null;}
 for(const [key,r] of Object.entries(input.runs)){if(!/^[0-5]:[0-2]$/.test(key)||!obj(r)||r.version!==1||key!==r.world+':'+r.level||!obj(r.state)||r.state.level!==r.level||!Array.isArray(r.state.opened)||!Array.isArray(r.state.collected)||!Number.isFinite(r.state.x)||!Number.isFinite(r.state.y))return null;}
 const history={};for(const [k,v] of Object.entries(obj(input.questionHistory)?input.questionHistory:{})){if(/^[0-5]$/.test(k)&&Array.isArray(v))history[k]=v.filter(x=>typeof x==='string'&&/^[a-z0-9]+:[a-z0-9]+$/.test(x)&&x.length<=32).slice(-128);}
 const clean={lastWorld:input.lastWorld,records:input.records,runs:input.runs,questionHistory:history,spells:Array.isArray(input.spells)?input.spells.filter(x=>typeof x==='string'&&/^[a-z-]{1,24}$/.test(x)).slice(0,30):[],armors:Array.isArray(input.armors)?input.armors.filter(x=>typeof x==='string'&&/^[a-z-]{1,24}$/.test(x)).slice(0,30):[],armor:typeof input.armor==='string'&&/^[a-z-]{1,24}$/.test(input.armor)?input.armor:'basic'};
 if(JSON.stringify(clean).length>230000)return null;return clean;
}
// R13 — same mathematical generator as the Delta platform, isolated from combat.
// Frozen for signed runes; no client-supplied result or executable expression is trusted.
function deltaRuneQuestion(world,level,gate,index,operation,seed){
 let x=seed>>>0;
 const r=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
 const rand=(a,b,rng=r)=>a+Math.floor(rng()*(b-a+1)),fmt=n=>n<0?'−'+Math.abs(n):String(n),signed=n=>n>0?'+'+n:fmt(n);
 const opOrders=Array.from({length:4},()=>Array(4).fill(operation));
  function priorityQuestion(level,gate,index,r=Math.random){
  const limit=[5,8,12][level];
  const nz=()=>{const a=rand(1,limit,r);return r()<.5?-a:a};
  const a=nz(),b=nz(),c=nz(),d=nz(),e=nz(),f=nz();
  const term=n=>n<0?'('+fmt(n)+')':String(n);
  const A=term(a),B=term(b),C=term(c),D=term(d),F=term(f),Q=term(c*d);
  const type=opOrders[gate][index],k=['+','−','×','÷'].indexOf(type);
  let label,v,hint,alt=[];
  const multiplication='Commence par la multiplication, puis effectue les additions et soustractions de gauche à droite.';
  const parentheses='Effectue d’abord le calcul entre parenthèses, puis les multiplications ou divisions, avant les additions ou soustractions.';
  const left='Les multiplications et divisions ont la même priorité : effectue-les de gauche à droite.';
  if(level===0&&gate<2){
   if(k===0){label=A+' + '+B+' × '+C;v=a+b*c;alt=[(a+b)*c,a-b*c,a+b+c];hint=multiplication}
   else if(k===1){label=A+' − '+B+' × '+C;v=a-b*c;alt=[(a-b)*c,a+b*c,a-b-c];hint=multiplication}
   else if(k===2){label='('+A+' + '+B+') × '+C;v=(a+b)*c;alt=[a+b*c,(a-b)*c,(a+b)+c];hint=parentheses}
   else{label=A+' + '+Q+' ÷ '+D;v=a+c;alt=[a-c,(a+c*d)/d,a+c*d];hint='Effectue la division avant l’addition.'}
  }else if(level===0||level===1&&gate<2){
   if(k===0){label=A+' + '+B+' × '+C+' − '+D;v=a+b*c-d;alt=[(a+b)*c-d,a+b*(c-d),a-b*c-d];hint=multiplication}
   else if(k===1){label=A+' − ('+B+' + '+C+') × '+D;v=a-(b+c)*d;alt=[(a-b+c)*d,a-b+c*d,a+(b+c)*d];hint=parentheses}
   else if(k===2){label='('+A+' − '+B+') × '+C+' + '+D;v=(a-b)*c+d;alt=[a-b*c+d,(a-b)*(c+d),(a+b)*c+d];hint=parentheses}
   else{label=Q+' ÷ '+D+' × '+B+' − '+A;v=c*b-a;alt=[(c*d)/(d*b)-a,c*(b-a),c*b+a];hint=left+' Termine par la soustraction.'}
  }else{
   if(k===0){label=A+' + '+B+' × '+C+' − '+term(d*e)+' ÷ '+term(e);v=a+b*c-d;alt=[(a+b)*c-d,a+b*c+d,a-b*c-d];hint='Calcule séparément le produit et le quotient, puis termine de gauche à droite.'}
   else if(k===1){label='('+A+' − '+B+') × '+C+' + '+term(d*e)+' ÷ '+term(e);v=(a-b)*c+d;alt=[a-b*c+d,(a-b)*c-d,(a+b)*c+d];hint=parentheses}
   else if(k===2){label=A+' − ('+B+' + '+C+') × '+D+' + '+term(e*f)+' ÷ '+F;v=a-(b+c)*d+e;alt=[a-b+c*d+e,a+(b+c)*d+e,(a-b-c)*d+e];hint=parentheses}
   else{label='('+A+' + '+B+') × '+term(c*d)+' ÷ '+D+' − '+term(e);v=(a+b)*c-e;alt=[a+b*c-e,(a+b)*c+e,(a-b)*c-e];hint=parentheses+' Pour × et ÷, travaille de gauche à droite.'}
  }
  const choices=[v];for(const x of [...alt,-v,v+1,v-1,v+2,v-2])if(Number.isSafeInteger(x)&&!choices.includes(x)&&choices.length<4)choices.push(x);
  for(let i=choices.length-1;i>0;i--){const j=rand(0,i,r);[choices[i],choices[j]]=[choices[j],choices[i]]}
  return {v,op:'priority',choices,label,hint}
 }

 function question(level,gate,index,r=Math.random){
  if(world===5)return priorityQuestion(level,gate,index,r);
  const n=[5,10,20][level],m=[5,9,12][level];const op=world===5?opOrders[gate][index]:world===4?opOrders[Math.floor(gate/2)][(gate%2)*2+index]:['+','−','×','÷'][world];
  let a=rand(-n,n,r),d=rand(-n,n,r),v;
  if(op==='×'||op==='÷'){a=rand(-m,m,r);d=rand(-m,m,r);if(op==='÷'){if(!d)d=1;v=a;a*=d}else v=a*d}
  else{if(index===0)d=Math.abs(d||1);else if(gate===3)d=0;else d=-Math.abs(d||1);v=op==='+'?a+d:a-d}
  const choices=[v],alt=[-v,a+d,a-d,a*d,d?Math.trunc(a/d):0,a,d,v+1,v-1,v+2,v-2,0];for(const x of alt)if(Number.isSafeInteger(x)&&!choices.includes(x)&&choices.length<4)choices.push(x);
  for(let i=choices.length-1;i>0;i--){const j=rand(0,i,r);[choices[i],choices[j]]=[choices[j],choices[i]]}
  return {a,d,v,op,choices,label:'('+signed(a)+') '+op+' ('+signed(d)+')'}
 }

 return question(level,gate,index,r);
}
function deltaRuneParams(b){
 const {world,level,gate,index,operation}=b||{};
 if(![world,level,gate,index].every(Number.isInteger)||world<0||world>5||level<0||level>2||gate<0||gate>3||index<0||index>=(world===5?4:2))return null;
 const op=world<4?['+','−','×','÷'][world]:operation;
 if(!['+','−','×','÷'].includes(op))return null;
 return {world,level,gate,index,operation:op};
}
function deltaRuneKey(q){
 const source=[q.op,q.topic??'',q.label,q.figure||'',q.cards?q.cards[q.v]||'':String(q.v)].join('|');
 let a=2166136261,b=0x9e3779b9;for(let i=0;i<source.length;i++){a=Math.imul(a^source.charCodeAt(i),16777619);b=Math.imul(b^source.charCodeAt(i),2246822519)}
 return (a>>>0).toString(36)+':'+(b>>>0).toString(36);
}
async function deltaRuneSignature(env,s,p,seed){
 return hex(await mac(env.COLLEGE_PEPPER,'delta-r13|'+s.eleve_id+'|'+[p.world,p.level,p.gate,p.index,p.operation,seed].join('|')));
}
async function deltaRuneRoute(req,env,s,scope,path,b){
 if(req.method!=='POST')fail(405,'Méthode refusée.');
 if(b.scope!==scope)fail(403,'Session Delta modifiée. Rouvre le jeu.');
 const p=deltaRuneParams(b);if(!p)fail(400,'Rune invalide.');
 await limit(env,'delta-runes:'+s.eleve_id,360,3600);
 if(path==='delta/rune'){
  const recent=new Set((Array.isArray(b.history)?b.history:[]).filter(k=>typeof k==='string'&&k.length<=32).slice(-128));
  let seed,q;for(let i=0;i<64;i++){seed=crypto.getRandomValues(new Uint32Array(1))[0];q=deltaRuneQuestion(p.world,p.level,p.gate,p.index,p.operation,seed);if(!recent.has(deltaRuneKey(q)))break;}
  return json({question:{...q,r13:{...p,seed,signature:await deltaRuneSignature(env,s,p,seed)}}});
 }
 if(path==='delta/rune-answer'){
  if(!Number.isSafeInteger(b.seed)||b.seed<0||b.seed>4294967295||typeof b.signature!=='string'||!eq(b.signature,await deltaRuneSignature(env,s,p,b.seed)))fail(403,'Rune non délivrée à ce compte.');
  const q=deltaRuneQuestion(p.world,p.level,p.gate,p.index,p.operation,b.seed);
  if(!Number.isSafeInteger(b.answer)||!q.choices.includes(b.answer))fail(400,'Réponse invalide.');
  return json({good:b.answer===q.v,expected:q.v,questionKey:deltaRuneKey(q),formative:true});
 }
 fail(404,'Route inconnue.');
}

// R13 — independent written assessment for each of the six Delta worlds.
function deltaSkillQuestion(world,n){
 if(!Number.isInteger(world)||world<0||world>5||!Number.isInteger(n)||n<0||n>=128)return null;
 const a=2+n%16,b=2+Math.floor(n/16),k=n+2,odd=n%2===1,confirmation=n>=64;
 const fmt=v=>String(v).replace('-','−'),term=v=>'('+fmt(v)+')',f=(label,answer,notion)=>({label,answer,notion});
 const sign=v=>v<0?['−','négatif']:v>0?['+','positif']:['0','nul'];
 let text,fields,notion,explain;
 if(world===0){
  notion='relatifs-add';const x=-a,y=odd?-b:b;
  text='Calcule '+term(x)+' + '+term(y)+'.';fields=[f('Signe du résultat (+, − ou 0)',sign(x+y),notion),f('Somme',x+y,notion)];
  explain=term(x)+' + '+term(y)+' = '+fmt(x+y)+'.';
 }else if(world===1){
  notion='relatifs-add';const x=odd?-a:a,y=-b;
  text='Calcule '+term(x)+' − '+term(y)+'.';fields=[f('Opposé du nombre soustrait',-y,notion),f('Différence',x-y,notion)];
  explain='Soustraire '+fmt(y)+' revient à ajouter '+fmt(-y)+' : résultat '+fmt(x-y)+'.';
 }else if(world===2){
  notion='relatifs-mult';const x=-a,y=odd?-b:b;
  text='Calcule '+term(x)+' × '+term(y)+'.';fields=[f('Signe du produit (+ ou −)',sign(x*y),notion),f('Produit des valeurs absolues',a*b,notion),f('Produit',x*y,notion)];
  explain='Valeurs absolues : '+a+' × '+b+' = '+a*b+'. '+(odd?'Même signe : positif.':'Signes contraires : négatif.');
 }else if(world===3){
  notion='relatifs-mult';const x=-a*b,y=odd?-b:b;
  text='Calcule '+term(x)+' ÷ '+term(y)+'.';fields=[f('Signe du quotient (+ ou −)',sign(x/y),notion),f('Quotient des valeurs absolues',a,notion),f('Quotient',x/y,notion)];
  explain='Valeurs absolues : '+a*b+' ÷ '+b+' = '+a+'. '+(odd?'Même signe : positif.':'Signes contraires : négatif.');
 }else if(world===4){
  notion='priorites';const x=odd?-a:a,y=-b,z=-2,product=y*z,result=x+product;
  text='Le compteur d’énergie indique '+fmt(x)+'. Ajoute le produit '+term(y)+' × '+term(z)+'.';
  fields=[f('Produit',product,'relatifs-mult'),f('Nouvelle valeur du compteur',result,'relatifs-add')];
  explain=term(y)+' × '+term(z)+' = '+product+' ; '+term(x)+' + '+product+' = '+fmt(result)+'.';
 }else{
  notion='priorites';const x=-k,y=b,z=odd?-3:3,d=4,inside=x-y,product=inside*z,result=product+d;
  text='Calcule ['+term(x)+' − '+term(y)+'] × '+term(z)+' + '+d+'.';
  fields=[f('Résultat entre crochets',inside,'relatifs-add'),f('Produit prioritaire',product,'relatifs-mult'),f('Résultat final',result,notion)];
  explain='Crochets : '+fmt(inside)+' ; produit : '+fmt(product)+' ; somme finale : '+fmt(result)+'.';
 }
 return {id:(confirmation?'r13c-':'r13-')+world+'-'+n,world,skill:'CA',text,fields,notion,explain,confirmation,nature:'constructed'};
}
function deltaSkillById(id){const m=/^r13(c?)-([0-5])-(\d{1,3})$/.exec(id||'');if(!m)return null;const q=deltaSkillQuestion(Number(m[2]),Number(m[3]));return q?.id===id?q:null;}
async function deltaSkillRoute(req,env,s,scope,path,b){
 const schema=await stmt(env,"SELECT sql FROM sqlite_master WHERE type='table' AND name='rpm_competence_evidence'").first();
 if(!schema?.sql?.includes("'delta-competences'"))fail(503,'Les défis Delta attendent la migration 009.');
 const url=new URL(req.url),world=req.method==='GET'?Number(url.searchParams.get('world')):b.world;
 if(!Number.isInteger(world)||world<0||world>5||(req.method==='GET'&&!url.searchParams.has('world')))fail(400,'Monde inconnu.');
 if((req.method==='GET'?url.searchParams.get('scope'):b.scope)!==scope)fail(403,'Compte modifié. Rouvre Delta.');
 const view=await brevetSkillView(env,s),level=view.find(c=>c.code==='CA').niveau;
 if(path==='delta/defi'&&req.method==='GET'){
  if(level>=4)return json({question:null,level});
  const seen=new Set((await fourthReadEvidence(env,s,false)).filter(e=>e.jeu==='delta-competences').map(e=>e.question_code)),start=level===3?64:0,end=level===3?128:64;
  const pool=Array.from({length:end-start},(_,i)=>deltaSkillQuestion(world,start+i)).filter(q=>!seen.has(q.id));
  const q=pool[crypto.getRandomValues(new Uint32Array(1))[0]%pool.length];if(!q)return json({question:null,level});
  return json({question:{id:q.id,skill:q.skill,text:q.text,fields:q.fields.map(({label})=>({label})),confirmation:q.confirmation,item_detail:publicChallengeItem('delta-competences',q),ticket:await fourthTicket(env,s,'delta-competences',q)},level});
 }
 if(path==='delta/defi-answer'&&req.method==='POST'){
  await limit(env,'delta-skills:'+s.eleve_id,100,3600);const q=deltaSkillById(b.id);
  if(!q||q.world!==world||!Array.isArray(b.answer)||b.answer.length!==q.fields.length||!b.answer.every(v=>typeof v==='string'&&v.trim()&&v.length<=180))fail(400,'Réponses invalides.');
  if(!await fourthTicketValid(env,s,'delta-competences',q,b.ticket))fail(403,'Défi expiré ou non délivré.');
  if(level>=4||q.confirmation!==(level===3))fail(409,'Le niveau a changé. Recharge un défi.');
  const details=q.fields.map((f,i)=>fourthFieldCorrect(f,b.answer[i])),good=details.every(Boolean);
  const result=await env.DB.batch([fourthEvidence(env,s,'delta-competences',q.id,'CA',good,'constructed'),fourthStepWrite(env,s,'delta-competences',q,details),stmt(env,FOURTH_UPSERT,s.eleve_id,...authArgs(s))]);
  if(result[0].meta.changes!==1)fail(409,'Défi déjà évalué.');
  return json({correct:good,details,explain:q.explain,competences:await brevetSkillView(env,s)});
 }
 fail(404,'Route inconnue.');
}

async function deltaRoute(req,env,path,b){
 const s=await student(req,env);if(s.changement_obligatoire||!s.classe.startsWith('4 '))fail(403,'Delta est réservé aux comptes de quatrième activés.');
 const scope=await digest('delta:'+s.token_hash);
 if(path==='delta/rune'||path==='delta/rune-answer')return deltaRuneRoute(req,env,s,scope,path,b);
 if(path==='delta/defi'||path==='delta/defi-answer')return deltaSkillRoute(req,env,s,scope,path,b);
 if(path==='delta/state'&&req.method==='GET'){const row=await miniRead(env,s,'delta'),a=await miniState(env,s);return json({identifiant:s.identifiant,scope,avatar:a.avatar,appearance:a.appearance,avatarRevision:a.avatarRevision,progress:row.data.progress??null,revision:row.data.revision??0});}
 if(path==='delta/save'&&req.method==='POST'){if(b.scope!==scope)fail(403,'Session Delta modifiée. Rouvre le jeu.');const clean=deltaProgress(b.progress);if(!clean||!Number.isSafeInteger(b.revision)||b.revision<0)fail(400,'Sauvegarde Delta invalide.');const row=await miniRead(env,s,'delta');if((row.data.revision??0)!==b.revision)fail(409,'Une autre partie a été sauvegardée. Rouvre Delta depuis ton compte.');const revision=b.revision+1;await miniWrite(env,s,row,{revision,progress:clean},0);return json({ok:true,revision});}
 fail(404,'Route Delta inconnue.');
}
async function miniState(env,s,kind='pyramides'){const a=await miniRead(env,s,'avatar'),g=await miniRead(env,s,'pyramides'),h=await miniRead(env,s,'alchimiste');const clean=(m,g)=>Array.isArray(g.data.done)?m.map(m=>m.id).filter(k=>g.data.done.includes(k)):[];const pd=clean(MINI.missions,g),ad=clean(MINI.alchemyMissions,h);let dnb=0;if(s.classe.startsWith('3 '))dnb=rpmSummary(await rpmRead(env,s)).fragments;const owned=MINI.rewards(pd,dnb,ad);const avatar=MINI.validateAvatar(a.data.avatar,owned)||{...MINI.defaultAvatar};const data=kind==='alchimiste'?h.data:g.data;return {classe:s.classe,done:kind==='alchimiste'?ad:pd,owned,avatar,appearance:MINI.appearance(avatar),avatarRevision:Number.isSafeInteger(a.data.revision)?a.data.revision:0,customized:!!a.data.avatar,attempts:data.attempts||0,practice:data.practice||0,first:data.first||{}};}
// R02: replay is formative and independent of the original validation evidence.
function pyramidVariant(id,index,base,rng=Math.random){
 const n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1)),a=n(3,19),b=n(2,15),h=3*n(2,9),k=n(2,9),d=n(2,8),fr=x=>String(x).replace('.',',');
 const q=(text,answer,unit,help)=>({...base,text,answer,unit,help,explain:help});
 if(id==='atelier'){
  if(index===0||index===1)return q('Une base carrée a un côté de '+a+' m. Calcule son aire.',a*a,'m²',a+' × '+a+' = '+a*a+'.');
  if(index===2)return q('Une base rectangulaire mesure '+a+' m sur '+b+' m. Calcule son aire.',a*b,'m²',a+' × '+b+' = '+a*b+'.');
  if(index===3)return q('Une base triangulaire a une base de '+(2*a)+' m et une hauteur de '+b+' m. Calcule son aire.',a*b,'m²',2*a+' × '+b+' ÷ 2 = '+a*b+'.');
  return q('La base carrée a une aire de '+a*a+' m². Quelle est la longueur de son côté ?',a,'m',a+'² = '+a*a+'.');
 }
 if(id==='rive'){
  if(index===0)return q('Une pyramide a une base rectangulaire de '+a+' m sur '+b+' m et une hauteur de '+h+' m. Calcule son volume.',a*b*h/3,'m³',a+' × '+b+' × '+h+' ÷ 3 = '+a*b*h/3+'.');
  if(index===1)return q('Une pyramide a une aire de base de '+a*b+' m² et une hauteur de '+h+' m. Calcule son volume.',a*b*h/3,'m³',a*b+' × '+h+' ÷ 3 = '+a*b*h/3+'.');
  if(index===2)return q('La base carrée mesure '+a+' m de côté et la hauteur vaut '+h+' m. Calcule le volume.',a*a*h/3,'m³',a+'² × '+h+' ÷ 3 = '+a*a*h/3+'.');
  if(index===3)return q('La base triangulaire a une aire de '+a*b+' m². La hauteur de la pyramide vaut '+h+' m. Calcule le volume.',a*b*h/3,'m³',a*b+' × '+h+' ÷ 3 = '+a*b*h/3+'.');
  const z=3*k/2;return q('Un monument pyramidal a une base rectangulaire de '+(2*a)+' m sur '+b+' m et une hauteur de '+fr(z)+' m. Calcule son volume.',a*b*k,'m³',2*a+' × '+b+' × '+fr(z)+' ÷ 3 = '+a*b*k+'.');
 }
 if(id==='scribe'){
  if(index===0||index===1)return q('Une pyramide a un volume de '+a*b*k+' m³ et une aire de base de '+a*b+' m². Calcule sa hauteur.',3*k,'m',a*b*k+' × 3 ÷ '+a*b+' = '+3*k+'.');
  if(index===2)return q('Le volume vaut '+a*b*k+' m³ et la hauteur '+3*k+' m. Calcule l’aire de base.',a*b,'m²',a*b*k+' × 3 ÷ '+3*k+' = '+a*b+'.');
  if(index===3)return q('Une pyramide de base carrée de côté '+a+' m a un volume de '+a*a*k+' m³. Calcule sa hauteur.',3*k,'m',a*a*k+' × 3 ÷ '+a*a+' = '+3*k+'.');
  return q('Une pyramide de hauteur '+h+' m a un volume de '+a*a*h/3+' m³. Sa base est un carré. Calcule son côté.',a,'m','Aire = '+a*a+' m² ; '+a+'² = '+a*a+'.');
 }
 if(index===0)return q('Une pyramide a une base carrée de côté '+a+' m et une hauteur de '+h+' m. Quel est son volume en litres ? (1 m³ = 1 000 L)',a*a*h/3*1000,'L',a+'² × '+h+' ÷ 3 × 1 000 = '+a*a*h/3*1000+'.');
 if(index===1){const z=a+k/10;return q('Convertis '+fr(z)+' m³ en litres.',a*1000+k*100,'L','Multiplie par 1 000.');}
 if(index===2){const z=a*1000+b*100;return q('Convertis '+z+' cm³ en litres. Rappel : 1 L = 1 000 cm³.',z/1000,'L','Divise par 1 000.');}
 if(index===3)return q('Une pyramide a une aire de base de '+a*b+' dm² et une hauteur de '+h+' dm. Calcule son volume en litres (1 dm³ = 1 L).',a*b*h/3,'L',a*b+' × '+h+' ÷ 3 = '+a*b*h/3+' dm³.');
 return q(d+' pyramides identiques de base carrée de côté '+a+' m et de hauteur '+h+' m sont construites. Quel est leur volume total en litres ?',d*a*a*h/3*1000,'L',d+' × ('+a+'² × '+h+' ÷ 3) × 1 000.');
}
function pyramidReplayStart(g,rng=Math.random,attemptId=rand(12)){
 const old=g.replay,history=Array.isArray(g.replayHistory)?g.replayHistory.slice():[],recent=Array.isArray(g.replayRecent)?g.replayRecent.slice(-7):[];
 if(old){history.push({id:old.id,done:old.done.slice(),firstQuestions:{...old.firstQuestions},score:old.done.length===4?Object.values(old.firstQuestions).filter(Boolean).length:null});recent.push({generated:old.generated});}
 const used=new Set(),norm=v=>String(v??'').normalize('NFC').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();
 const seen=new Map(recent.flatMap(x=>Object.values(x.generated||{}).flat().map(q=>norm(q.text))).map((k,i)=>[k,i]));
 const generated=Object.fromEntries(MINI.missions.map(m=>[m.id,Array.from({length:5},(_,i)=>{
  const base={key:m.id+':'+i,skill:i===4&&(m.id==='atelier'||m.id==='scribe')?'RA':i===4&&m.id==='sanctuaire'?'MO':'CA'};if(i===0)seen.set(norm(m.text),seen.size);
  let best=null,cost=Infinity;for(let j=0;j<64;j++){const q=pyramidVariant(m.id,i,base,rng),key=norm(q.text),value=(used.has(key)?1000000:0)+(seen.has(key)?seen.get(key)+1:0);if(value<cost){best=q;cost=value;}if(value===0)break;}used.add(norm(best.text));return best;
 })]));
 return {...g,replayHistory:history,replayRecent:recent,replay:{id:attemptId,generated,done:[],passed:[],firstQuestions:{},attempts:0}};
}
function pyramidReplayPublic(g){
 const r=g.replay;if(!r)return null;
 const generated=Object.fromEntries(Object.entries(r.generated).map(([id,qs])=>[id,qs.map(({key,text,unit,skill})=>({key,text,unit,skill}))]));
 const original=MINI.missions.every(m=>typeof g.first?.[m.id]==='boolean')?[MINI.missions.filter(m=>g.first[m.id]).length*5]:[];
 return {id:r.id,generated,done:r.done,passed:r.passed,firstQuestions:r.firstQuestions,attempts:r.attempts,historyScores:[...original,...(g.replayHistory||[]).filter(h=>h.done.length===4).map(h=>h.score)]};
}
function pyramidReplayAnswer(g,b){
 const r=g.replay;if(!r||b.attempt!==r.id)return null;
 const m=MINI.missions[r.done.length],q=m&&r.generated[m.id].find(q=>!r.passed.includes(q.key));if(!q||q.key!==b.key||typeof b.answer!=='string'||b.answer.length>32)return null;
 const good=MINI.correct(q,b.answer);r.attempts++;if(!Object.hasOwn(r.firstQuestions,q.key))r.firstQuestions[q.key]=good;if(good)r.passed.push(q.key);
 const complete=good&&r.generated[m.id].every(x=>r.passed.includes(x.key));if(complete)r.done.push(m.id);
 return {good,complete,question:{key:q.key,...(good?{help:q.help}:{})}};
}
// R07: persist the first response and its evidence in the same D1 transaction.
// Only the observed numerical skill (CA) is credited; these are not final confirmations.
async function replayCommit(env,s,row,g,kind,b,result,first){
 if(!first){await miniWrite(env,s,row,g,100);return;}
 const q=Object.values(g.replay.generated).flat().find(q=>q.key===b.key);
 if(!q||!Number.isFinite(q.answer)){await miniWrite(env,s,row,g,100);return;}
 const code='r07:'+q.key.split(':')[0]+':'+await digest(kind+'|'+q.text.normalize('NFC').replace(/\s+/g,' ').trim());
 const update=stmt(env,`UPDATE progression SET sauvegarde_json=?,pourcentage=100,statut='terminee',date_modification=CURRENT_TIMESTAMP WHERE eleve_id=? AND mission_id=? AND sauvegarde_json=? AND ${AUTH}`,JSON.stringify(g),s.eleve_id,row.id,row.raw,...authArgs(s));
 const evidence=stmt(env,`INSERT OR IGNORE INTO rpm_competence_evidence(eleve_id,jeu,question_code,competence_id,correcte,nature) SELECT ?,?,?,c.id,?,'constructed' FROM competences c WHERE c.code='CA' AND changes()=1 AND ${AUTH}`,s.eleve_id,kind,code,result.good?1:0,...authArgs(s));
 const saved=await env.DB.batch([update,evidence,stmt(env,FOURTH_UPSERT,s.eleve_id,...authArgs(s))]);
 if(saved[0].meta.changes!==1)fail(409,'Modification concurrente ou session expirée. Actualise la page.');
}
async function pyramidReplayRoute(req,env,s,path,b){
 const row=await miniRead(env,s,'pyramides');let g=row.data;
 if(!MINI.missions.every(m=>g.done?.includes(m.id)))fail(409,'Termine d’abord la première aventure.');
 if(path==='pyramides/replay/state'&&req.method==='GET')return json({replay:pyramidReplayPublic(g)});
 if(req.method!=='POST')fail(405,'Méthode refusée.');
 await limit(env,'mini:'+s.eleve_id,180,3600);
 if(path==='pyramides/replay/start'){g=pyramidReplayStart(g);await miniWrite(env,s,row,g,100);return json({replay:pyramidReplayPublic(g)});}
 if(path==='pyramides/replay/answer'){const first=!!g.replay&&!Object.hasOwn(g.replay.firstQuestions,b.key);const result=pyramidReplayAnswer(g,b);if(!result)fail(409,'Question ou tentative modifiée. Actualise la page.');await replayCommit(env,s,row,g,'pyramides',b,result,first);return json({replay:pyramidReplayPublic(g),...result});}
 fail(404,'Route inconnue.');
}

// R07: server-owned formative sessions. A practice response never creates a competence evidence row.
function makePractice(kind,id,rng=Math.random){const n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1));let a,b,h,d,q,k,z;
if(kind==='pyramides'){switch(id){case'atelier':a=n(3,19);return {text:`Une base carrée a un côté de ${a} m. Calcule son aire.`,answer:a*a,unit:'m²',explain:`${a} × ${a} = ${a*a} m².`};case'rive':a=n(3,12);b=n(2,10);h=3*n(2,7);return{text:`Une pyramide a une base rectangulaire de ${a} m sur ${b} m et une hauteur de ${h} m. Calcule son volume.`,answer:a*b*h/3,unit:'m³',explain:`Aire de base : ${a} × ${b} = ${a*b} m². Volume : ${a*b} × ${h} ÷ 3 = ${a*b*h/3} m³.`};case'scribe':a=3*n(4,30);h=n(3,20);return{text:`Une pyramide a un volume de ${a*h/3} m³ et une aire de base de ${a} m². Calcule sa hauteur.`,answer:h,unit:'m',explain:`${a*h/3} × 3 ÷ ${a} = ${h} m.`};default:a=n(2,12);h=3*n(1,5);return{text:`Une pyramide a une base carrée de côté ${a} m et une hauteur de ${h} m. Quel est son volume en litres ? (1 m³ = 1 000 L)`,answer:a*a*h/3*1000,unit:'L',explain:`${a} × ${a} × ${h} ÷ 3 = ${a*a*h/3} m³ ; puis × 1 000 = ${a*a*h/3*1000} L.`}}}
a=n(3,15);b=n(4,18);d=n(2,9);switch(id){case'boutique':return{text:`Calcule ${a} − ${b} + ${d}.`,answer:a-b+d,unit:'',explain:`${a} − ${b} = ${a-b}, puis ${a-b} + ${d} = ${a-b+d}.`};case'forge':h=n(2,6);return{text:`Calcule −${a} + ${h} × ${d} − ${b}.`,answer:-a+h*d-b,unit:'',explain:`${h} × ${d} = ${h*d}, puis −${a} + ${h*d} − ${b} = ${-a+h*d-b}.`};case'foret':q=n(2,8);k=n(2,7);return{text:`Calcule ${q*k} ÷ (−${a} + ${a+k}) − ${d}.`,answer:q-d,unit:'',explain:`−${a} + ${a+k} = ${k}, puis ${q*k} ÷ ${k} − ${d} = ${q-d}.`};case'laboratoire':return{text:`Pars de −${a}, soustrais ${b}, multiplie le résultat par −${d}, puis ajoute 2.`,answer:(a+b)*d+2,unit:'',explain:`−${a} − ${b} = −${a+b} ; multiplié par −${d} : ${(a+b)*d} ; puis + 2 = ${(a+b)*d+2}.`};case'golem':q=n(2,8);z=n(2,5);return{text:`Calcule (−${d}) × (${a} − ${a+b}) + ${q*z} ÷ (−${z}).`,answer:d*b-q,unit:'',explain:`La parenthèse vaut −${b}. Le produit vaut ${d*b} et le quotient vaut −${q}. Résultat : ${d*b-q}.`};default:return{text:`Calcule −(${a} − ${a+b}) × (−${d}).`,answer:-b*d,unit:'',explain:`${a} − ${a+b} = −${b}. Son opposé est ${b}. ${b} × (−${d}) = −${b*d}.`}}}

/* R06 — practice variants for the geometry and signed-number adventures.
 * Same learning target at all three levels; no scored exercise is changed. */

function miniTraining(kind,id,level,rng=Math.random){
 if(level===2)return makePractice(kind,id,rng);
 const easy=level===1,n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1)),a=n(2,easy?5:12),b=n(2,easy?5:12),k=n(2,easy?4:8),h=3*k;
 const f=v=>String(v).replace('-', '−').replace('.',','),q=(text,answer,unit,explain)=>({text,answer,unit,explain});
 if(kind==='pyramides'){
  if(id==='atelier')return easy?q('Une base carrée a un côté de '+a+' m. Calcule son aire.',a*a,'m²','Aire = côté × côté = '+a+' × '+a+' = '+a*a+'.'):q('Une base triangulaire a une base de '+(2*a+1)+' m et une hauteur de '+b+' m. Calcule son aire.',(2*a+1)*b/2,'m²','Aire = base × hauteur ÷ 2 = '+f((2*a+1)*b/2)+'.');
  if(id==='rive')return easy?q('L’aire de base d’une pyramide est '+a*b+' m² et sa hauteur '+h+' m. Calcule son volume.',a*b*k,'m³','V = aire de base × hauteur ÷ 3 = '+a*b*k+'.'):q('Une pyramide a une base triangulaire de base '+(2*a+1)+' m et de hauteur '+b+' m. La hauteur de la pyramide est '+h+' m. Calcule son volume.',(2*a+1)*b*k/2,'m³','Aire de base = '+f((2*a+1)*b/2)+' m² ; multiplie par '+h+' puis divise par 3.');
  if(id==='scribe')return easy?q('Une pyramide a pour volume '+a*k+' m³ et aire de base '+a+' m². Calcule sa hauteur.',h,'m','h = 3V ÷ aire de base = '+h+'.'):q('Une pyramide de base carrée a un volume de '+a*a*k+' m³ et une hauteur de '+h+' m. Calcule le côté de sa base.',a,'m','Aire de base = 3V ÷ h = '+a*a+' m² ; côté = '+a+' m.');
  return easy?q('Le volume d’une pyramide est '+a+' m³. Convertis-le en litres (1 m³ = 1 000 L).',a*1000,'L','Multiplie par 1 000.'):q('Deux pyramides identiques ont chacune une base rectangulaire de '+a+' m sur '+b+' m et une hauteur de '+h+' m. Elles sont remplies à moitié. Quel volume total contiennent-elles en litres ?',a*b*k*1000,'L','Le volume d’une pyramide est '+a*b*k+' m³. Deux moitiés donnent un volume entier. Multiplie par 1 000.');
 }
 if(id==='boutique')return easy?q('Calcule '+a+' − '+b+'.',a-b,'','Compare les deux nombres : '+f(a-b)+'.'):q('Calcule (−'+a+') − (−'+b+') + (−'+k+') − '+h+'.',-a+b-k-h,'','Soustraire un négatif revient à ajouter son opposé. Résultat : '+f(-a+b-k-h)+'.');
 if(id==='forge')return easy?q('Calcule (−'+a+') × '+b+'.',-a*b,'','Signes contraires : résultat négatif.'):q('Calcule '+a+' − (−'+b+') × '+k+' + (−'+h+').',a+b*k-h,'','Effectue le produit en premier : −'+b*k+'.');
 if(id==='foret')return easy?q('Calcule (−'+a*b+') ÷ '+a+'.',-b,'','Signes contraires : résultat négatif.'):q('Calcule '+a*b*k+' ÷ (−'+a+' × '+b+') − (−'+h+').',h-k,'','Le diviseur vaut −'+a*b+' ; le quotient −'+k+'.');
 if(id==='laboratoire')return easy?q('Choisis −'+a+', ajoute '+b+', puis multiplie par '+k+'. Résultat ?',(-a+b)*k,'','Effectue les étapes dans l’ordre.'):q('Un programme retire '+b+' au nombre choisi, multiplie par −'+k+' puis ajoute '+h+'. Il donne '+f(-(a-b)*k+h)+'. Quel nombre a été choisi ?',a,'','Remonte les étapes : retire '+h+', divise par −'+k+' puis ajoute '+b+'.');
 if(id==='golem')return easy?q('Calcule '+a+' + (−'+b+') × '+k+'.',a-b*k,'','La multiplication est prioritaire.'):q('Calcule (−'+a+') × ('+b+' − '+(b+k)+') + (−'+b*h+') ÷ '+b+'.',a*k-h,'','Parenthèse : −'+k+' ; produit : '+a*k+' ; quotient : −'+h+'.');
 return easy?q('Calcule l’opposé de −'+a+'.',a,'','L’opposé a le signe contraire.'):q('Calcule −('+a+' − '+(a+b)+') × (−'+k+') − (−'+h+').',h-b*k,'','La parenthèse vaut −'+b+' ; son opposé vaut '+b+'.');
}

function observePractice(profile,key,ok,{assisted=false}={}){
 const previous=profile[key]||{level:2,success:0,miss:0,seen:[]};
 let {level,success,miss}=previous;
 if(assisted&&ok){success=0;miss=0;}
 else if(ok){miss=0;if(++success===2){level=Math.min(3,level+1);success=0;}}
 else{success=0;if(++miss===2){level=Math.max(1,level-1);miss=0;}}
 profile[key]={...previous,level,success,miss};
 return level;
}

function trainingPublic(g,id){
 const p=g.training?.[id];if(!p)return {level:2,question:null};
 const q=p.current;
 return {level:p.level,question:q?{id:q.id,text:q.text,unit:q.unit,trainingLevel:q.trainingLevel,answered:q.recorded,assisted:q.assisted}:null};
}
function trainingStart(g,kind,id,rng=Math.random,questionId=rand(16)){
 const all=g.training||{},p=all[id]||{level:2,success:0,miss:0,seen:[]};
 let q;for(let i=0;i<64;i++){q=miniTraining(kind,id,p.level,rng);if(!p.seen.includes(q.text))break;}
 g.training={...all,[id]:{...p,seen:[...p.seen,q.text].slice(-8),current:{...q,id:questionId,trainingLevel:p.level,recorded:false,assisted:false}}};
 return trainingPublic(g,id);
}
function trainingRespond(g,id,questionId,answer,help=false){
 const p=g.training?.[id],q=p?.current;
 if(!q||q.id!==questionId)return null;
 if(help){q.assisted=true;return {...trainingPublic(g,id),explain:q.explain};}
 if(typeof answer!=='string'||!answer.trim()||answer.length>80||!Number.isFinite(fourthNumeric(answer)))return null;
 const good=Math.abs(fourthNumeric(answer)-q.answer)<1e-8,first=!q.recorded;
 if(first){q.recorded=true;observePractice(g.training,id,good,{assisted:q.assisted});}
 return {...trainingPublic(g,id),good,first,...(good?{explain:q.explain}:{})};
}
async function trainingRoute(req,env,s,kind,path,b){
 const row=await miniRead(env,s,kind),g=row.data,missions=kind==='pyramides'?MINI.missions:MINI.alchemyMissions;
 const id=req.method==='GET'?new URL(req.url).searchParams.get('mission'):b.mission;
 if(!missions.some(m=>m.id===id))fail(400,'Atelier inconnu.');
 if(path===kind+'/training/state'&&req.method==='GET')return json(trainingPublic(g,id));
 if(req.method!=='POST')fail(405,'Méthode refusée.');
 await limit(env,'training:'+s.eleve_id,240,3600);
 let result;
 if(path===kind+'/training/start')result=trainingStart(g,kind,id);
 else if(path===kind+'/training/answer'||path===kind+'/training/help')result=trainingRespond(g,id,b.id,b.answer,path.endsWith('/help'));
 else fail(404,'Route inconnue.');
 if(!result)fail(409,'Question expirée ou réponse invalide. Recharge un entraînement.');
 const count=(g.done||[]).filter(k=>k!=='secret').length,progress=Math.min(100,count*(kind==='pyramides'?25:20));
 await miniWrite(env,s,row,g,progress);
 return json(result);
}

async function miniRoute(req,env,path,b){const game=path.startsWith('pyramides/'),s=await miniStudent(req,env,game);if(path.startsWith('pyramides/training/'))return trainingRoute(req,env,s,'pyramides',path,b);if(path.startsWith('pyramides/replay/'))return pyramidReplayRoute(req,env,s,path,b);if(path==='avatar/state'&&req.method==='GET')return json(await miniState(env,s));if(path==='avatar/equip'&&req.method==='POST'){let state=await miniState(env,s),avatar=MINI.validateAvatar(b.avatar,state.owned);if(!avatar)fail(400,'Objet non acquis ou avatar invalide.');let row=await miniRead(env,s,'avatar');const revision=Number.isSafeInteger(row.data.revision)?row.data.revision:0;if(b.avatarRevision!==revision)fail(409,'Ton avatar a changé sur un autre écran. Ferme et rouvre l’atelier.');await miniWrite(env,s,row,{avatar,revision:revision+1});return json(await miniState(env,s));}
 if(game&&req.method==='POST'){await limit(env,'mini:'+s.eleve_id,180,3600);const row=await miniRead(env,s,'pyramides'),g={done:[],attempts:0,practice:0,first:{},...row.data};if(path==='pyramides/practice'){g.practice++;await miniWrite(env,s,row,g,g.done.length*25);return json(await miniState(env,s));}if(path==='pyramides/answer'){const m=MINI.missions[g.done.length];if(!m||m.id!==b.id)fail(409,'Mission déjà réussie ou non accessible.');if(typeof b.answer!=='string'||b.answer.length>32)fail(400,'Réponse invalide.');const correct=MINI.correct(m,b.answer);g.attempts++;if(!(m.id in g.first))g.first[m.id]=correct;if(correct)g.done.push(m.id);await miniWrite(env,s,row,g,g.done.length*25);let competenceSaved=true;try{await fourthSync(env,s,'pyramides',g);}catch{competenceSaved=false;}return json({...await miniState(env,s),correct,competenceSaved});}}
 fail(404,'Route inconnue.');}
async function alchemyStudent(req,env){const s=await miniStudent(req,env,false);if(!alchemyEnabled(env)||!s.classe.startsWith('4 '))fail(403,'Aventure non activée pour cette classe.');return s;}
// R03: separate formative replay; the five core missions keep the original mastery evidence.
function alchemyVariant(id,i,base,rng=Math.random){
 const n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1)),a=n(2,9),b=n(2,9),c=n(2,9),d=n(2,5),k=n(2,7);
 const f=x=>String(x).replace('-','−'),q=(text,answer,help)=>({...base,text,answer,unit:id==='forge'&&(i===0||i===3)?'°C':'',help,explain:help});
 const expr=(text,answer,help)=>q('Calcule '+text+'.',answer,help);
 if(id==='boutique'){
  if(i===0)return expr(a+' − '+(a+b)+' + '+c,c-b,'Calcule de gauche à droite : −'+b+' + '+c+' = '+f(c-b)+'.');
  if(i===1)return expr('−'+a+' + '+b,b-a,'Compare les distances à zéro.');
  if(i===2)return expr(a+' − '+(a+b)+' + '+c,c-b,'La première différence vaut −'+b+'.');
  if(i===3)return q('Le solde est de −'+a+' cristaux. On reçoit '+b+' cristaux puis on en prête '+c+'. Quel est le nouveau solde ?',-a+b-c,'−'+a+' + '+b+' − '+c+' = '+f(-a+b-c)+'.');
  return expr('−'+a+' − (−'+b+') + (−'+c+')',-a+b-c,'Soustraire un négatif revient à ajouter son opposé.');
 }
 if(id==='forge'){
  if(i===0||i===3)return q('La forge est à −'+a+' °C. Elle chauffe de '+b+' °C par minute pendant '+d+' minutes puis refroidit de '+c+' °C. Température finale ?',-a+d*b-c,'−'+a+' + '+d+' × '+b+' − '+c+' = '+f(-a+d*b-c)+'.');
  if(i===1)return expr('(−'+a+') × '+b,-a*b,'Signes contraires : résultat négatif.');
  if(i===2)return expr('−'+a+' + '+d+' × '+b,-a+d*b,'Le produit vaut '+d*b+'.');
  return expr(a+' − '+d+' × (−'+b+') + (−'+c+')',a+d*b-c,'Le produit vaut −'+d*b+'.');
 }
 if(id==='foret'){
  if(i===0||i===2)return expr((k*b)+' ÷ (−'+a+' + '+(a+b)+') − '+c,k-c,'Parenthèses : '+b+' ; quotient : '+k+'.');
  if(i===1)return expr((k*(a+b))+' ÷ ('+a+' + '+b+')',k,'Calcule d’abord '+a+' + '+b+' = '+(a+b)+'.');
  if(i===3)return expr('('+a+' − '+(a+b*d)+') ÷ (−'+d+') + '+c,b+c,'La différence vaut −'+b*d+' ; le quotient vaut '+b+'.');
  return expr((k*b*d)+' ÷ ('+b+' × (−'+d+')) − (−'+c+')',c-k,'Le diviseur vaut −'+b*d+' et le quotient vaut −'+k+'.');
 }
 if(id==='laboratoire'){
  if(i===0)return q('Choisis −'+a+', soustrais '+b+', multiplie par −'+d+', puis ajoute '+c+'. Quel est le résultat ?', (a+b)*d+c,'−'+a+' − '+b+' = −'+(a+b)+' ; multiplie puis ajoute '+c+'.');
  if(i===1)return q('Choisis '+a+', ajoute '+b+', puis multiplie le résultat par '+d+'. Quel est le résultat ?', (a+b)*d,'('+a+' + '+b+') × '+d+'.');
  if(i===2)return q('Choisis −'+a+', soustrais '+b+', puis multiplie le résultat par −'+d+'. Résultat ?', (a+b)*d,'−'+(a+b)+' × (−'+d+').');
  if(i===3)return q('Choisis '+(k*d)+', divise par −'+d+', ajoute '+b+', multiplie par '+c+'. Résultat ?', (b-k)*c,'Le quotient vaut −'+k+' ; ajoute '+b+' puis multiplie par '+c+'.');
  return q('Un programme multiplie le nombre choisi par '+d+' puis retire '+b+'. Le résultat est '+f(d*a-b)+'. Quel nombre a été choisi ?',a,'Ajoute '+b+' puis divise par '+d+'.');
 }
 if(id==='golem'){
  if(i===0)return expr('(−'+d+') × ('+a+' − '+(a+b)+') + '+k*c+' ÷ (−'+c+')',d*b-k,'La parenthèse vaut −'+b+' ; le quotient vaut −'+k+'.');
  if(i===1)return expr('(−'+d+') × ('+a+' − '+(a+b)+')',d*b,'Deux facteurs négatifs donnent un produit positif.');
  if(i===2)return expr(k*c+' ÷ (−'+c+') − '+d+' × (−'+b+')',d*b-k,'Quotient : −'+k+' ; produit : −'+d*b+'.');
  if(i===3)return expr(d+' × (−'+a+' + '+(a+b)+') − '+k*c+' ÷ (−'+c+')',d*b+k,'Parenthèse : '+b+' ; quotient : −'+k+'.');
  return expr('(−'+d+') × ('+a+' − '+(a+b)+') + (−'+k*c+') ÷ '+c+' − '+a,d*b-k-a,'Produit : '+d*b+' ; quotient : −'+k+'.');
 }
 if(i===0)return expr('−('+a+' − '+(a+b)+') × (−'+d+')',-b*d,'La parenthèse vaut −'+b+' ; son opposé vaut '+b+'.');
 if(i===1)return q('Calcule l’opposé de −'+a+'.',a,'L’opposé de −'+a+' est '+a+'.');
 if(i===2)return expr('−('+a+' − '+(a+b)+')',b,'Prends l’opposé de −'+b+'.');
 if(i===3)return expr('(−'+a+') × (−'+b+') × (−'+d+')',-a*b*d,'Trois facteurs négatifs donnent un produit négatif.');
 return expr('−('+a+' − '+(a+b)+') × (−'+d+') + '+c,-b*d+c,'L’opposé de la parenthèse vaut '+b+'.');
}
function boundedAlchemyVariant(id,i,base,rng=Math.random){
 // Sample until the existing physical controls can express the exact answer.
 for(let j=0;j<64;j++){const q=alchemyVariant(id,i,base,rng);if(Number.isInteger(q.answer)&&Math.abs(q.answer)<=99)return q;}
 return alchemyVariant(id,i,base,()=>0);
}
function alchemyReplayStart(g,rng=Math.random,attemptId=rand(12)){
 const old=g.replay,history=Array.isArray(g.replayHistory)?g.replayHistory.slice():[],recent=Array.isArray(g.replayRecent)?g.replayRecent.slice(-7):[];
 const core=MINI.alchemyMissions.slice(0,5),coreKeys=new Set(core.flatMap(m=>Array.from({length:5},(_,i)=>m.id+':'+i)));
 if(old){history.push({id:old.id,done:old.done.slice(),firstQuestions:{...old.firstQuestions},score:old.done.length>=5?20*Object.entries(old.firstQuestions).filter(([k,v])=>coreKeys.has(k)&&v===true).length/25:null});recent.push({generated:old.generated});}
 const used=new Set(),norm=v=>String(v??'').normalize('NFC').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();
 const seen=new Map(recent.flatMap(x=>Object.values(x.generated||{}).flat().map(q=>norm(q.text))).map((k,i)=>[k,i]));
 const generated=Object.fromEntries(MINI.alchemyMissions.map(m=>[m.id,Array.from({length:5},(_,i)=>{
  const base={key:m.id+':'+i,skill:m.id==='laboratoire'&&i===4?'RA':'CA'};if(i===0)seen.set(norm(m.text),seen.size);
  let best=null,cost=Infinity;for(let j=0;j<64;j++){const q=boundedAlchemyVariant(m.id,i,base,rng),key=norm(q.text),value=(used.has(key)?1000000:0)+(seen.has(key)?seen.get(key)+1:0);if(value<cost){best=q;cost=value;}if(value===0)break;}used.add(norm(best.text));return best;
 })]));
 return {...g,replayHistory:history,replayRecent:recent,replay:{id:attemptId,generated,done:[],passed:[],firstQuestions:{},attempts:0,ingredients:[],mixture:[]}};
}
const ALCHEMY_REPLAY_INGREDIENTS=[['poudre-lune','boutique'],['braise-forge','forge'],['essence-sylve','foret']];
function alchemyReplayPublic(g){
 const r=g.replay;if(!r)return null;
 const generated=Object.fromEntries(Object.entries(r.generated).map(([id,qs])=>[id,qs.map(({key,text,unit,skill})=>({key,text,unit,skill}))]));
 const core=MINI.alchemyMissions.slice(0,5),original=core.every(m=>typeof g.first?.[m.id]==='boolean')?[core.filter(m=>g.first[m.id]).length*4]:[];
 return {id:r.id,generated,done:r.done,passed:r.passed,firstQuestions:r.firstQuestions,attempts:r.attempts,ingredients:r.ingredients,mixture:r.mixture,historyScores:[...original,...(g.replayHistory||[]).filter(h=>h.done.length>=5).map(h=>h.score)]};
}
function alchemyReplayAction(g,b,action){
 const r=g.replay;if(!r||b.attempt!==r.id)return false;
 const pair=ALCHEMY_REPLAY_INGREDIENTS.find(x=>x[0]===b.id);if(!pair||!r.done.includes(pair[1]))return false;
 if(action==='collect'){if(!r.ingredients.includes(b.id))r.ingredients.push(b.id);return true;}
 if(action==='pour'&&r.ingredients.length===3&&r.ingredients.includes(b.id)){if(!r.mixture.includes(b.id))r.mixture.push(b.id);return true;}
 return false;
}
function alchemyReplayAnswer(g,b){
 const r=g.replay;if(!r||b.attempt!==r.id)return null;
 const m=MINI.alchemyMissions[r.done.length],q=m&&r.generated[m.id].find(q=>!r.passed.includes(q.key));if(!q||q.key!==b.key||typeof b.answer!=='string'||b.answer.length>32)return null;
 if(m.id==='laboratoire'&&r.mixture.length!==3)return null;
 const good=MINI.correct(q,b.answer);r.attempts++;if(!Object.hasOwn(r.firstQuestions,q.key))r.firstQuestions[q.key]=good;if(good)r.passed.push(q.key);
 const complete=good&&r.generated[m.id].every(x=>r.passed.includes(x.key));if(complete)r.done.push(m.id);
 // A learner who first discovers the optional secret in a replay earns its legitimate reward.
 if(complete&&m.id==='secret'&&!g.done.includes('secret')){g.done.push('secret');if(!Object.hasOwn(g.first,'secret'))g.first.secret=r.firstQuestions['secret:0'];}
 return {good,complete,question:{key:q.key,...(good?{help:q.help}:{})}};
}
async function alchemyReplayRoute(req,env,s,path,b){
 const row=await miniRead(env,s,'alchimiste');let g=row.data;
 if(!MINI.alchemyMissions.slice(0,5).every(m=>g.done?.includes(m.id)))fail(409,'Termine d’abord les cinq missions principales.');
 if(path==='alchimiste/replay/state'&&req.method==='GET')return json({replay:alchemyReplayPublic(g)});
 if(req.method!=='POST')fail(405,'Méthode refusée.');
 await limit(env,'alchemy:'+s.eleve_id,180,3600);
 if(path==='alchimiste/replay/start'){g=alchemyReplayStart(g);await miniWrite(env,s,row,g,100);return json({replay:alchemyReplayPublic(g)});}
 if(path==='alchimiste/replay/collect'||path==='alchimiste/replay/pour'){
  if(!alchemyReplayAction(g,b,path.endsWith('/collect')?'collect':'pour'))fail(409,'Ingrédient indisponible.');
  await miniWrite(env,s,row,g,100);return json({replay:alchemyReplayPublic(g)});
 }
 if(path==='alchimiste/replay/answer'){const first=!!g.replay&&!Object.hasOwn(g.replay.firstQuestions,b.key);const result=alchemyReplayAnswer(g,b);if(!result)fail(409,'Question ou tentative modifiée. Actualise la page.');await replayCommit(env,s,row,g,'alchimiste',b,result,first);return json({replay:alchemyReplayPublic(g),...result,owned:(await miniState(env,s,'alchimiste')).owned});}
 fail(404,'Route inconnue.');
}

async function alchemyRoute(req,env,path,b){const s=await alchemyStudent(req,env);if(path.startsWith('alchimiste/training/'))return trainingRoute(req,env,s,'alchimiste',path,b);if(path.startsWith('alchimiste/replay/'))return alchemyReplayRoute(req,env,s,path,b);if(path==='alchimiste/state'&&req.method==='GET')return json(await miniState(env,s,'alchimiste'));if(req.method!=='POST'||!['alchimiste/practice','alchimiste/answer'].includes(path))fail(404,'Route inconnue.');await limit(env,'alchemy:'+s.eleve_id,180,3600);const row=await miniRead(env,s,'alchimiste'),g={done:[],attempts:0,practice:0,first:{},...row.data};const progress=()=>Math.min(100,g.done.filter(k=>k!=='secret').length*20);if(path==='alchimiste/practice'){g.practice++;await miniWrite(env,s,row,g,progress());return json(await miniState(env,s,'alchimiste'));}const m=MINI.alchemyMissions[g.done.length];if(!m||m.id!==b.id)fail(409,'Mission déjà réussie ou non accessible.');if(typeof b.answer!=='string'||b.answer.length>32)fail(400,'Réponse invalide.');const correct=MINI.correct(m,b.answer);g.attempts++;if(!(m.id in g.first))g.first[m.id]=correct;if(correct)g.done.push(m.id);await miniWrite(env,s,row,g,progress());let competenceSaved=true;try{await fourthSync(env,s,'alchimiste',g);}catch{competenceSaved=false;}return json({...await miniState(env,s,'alchimiste'),correct,competenceSaved});}
async function miniPage(req,env,kind='pyramides'){try{let u=new URL(req.url);if(kind==='alchimiste')await alchemyStudent(req,env);else await miniStudent(req,env,u.searchParams.get('avatar')!=='1');u.pathname='/'+kind+'/';let res=await env.ASSETS.fetch(new Request(u,req));if(res.status===404){u.pathname='/'+kind+'/index.html';res=await env.ASSETS.fetch(new Request(u,req));}if(!res.ok)return res;let h=new Headers(res.headers);h.set('Cache-Control','no-store');h.set('Referrer-Policy','no-referrer');h.set('X-Content-Type-Options','nosniff');h.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");return new Response(res.body,{status:res.status,headers:h});}catch(e){if(e instanceof HttpError&&[401,403].includes(e.status))return Response.redirect(new URL('/college?compte=1',req.url),303);return new Response('Aventure indisponible.',{status:503});}}
async function miniTeacher(req,env,kind='pyramides'){const id=Number(new URL(req.url).searchParams.get('classe'));if(!Number.isSafeInteger(id)||id<1)fail(400,'Classe invalide.');const m=await miniMission(env,kind);const rows=(await stmt(env,'SELECT e.identifiant,e.actif,p.sauvegarde_json,p.date_modification FROM eleves e LEFT JOIN progression p ON p.eleve_id=e.id AND p.mission_id=? WHERE e.classe_id=? AND e.actif=1 ORDER BY e.identifiant',m,id).all()).results;return json({eleves:rows.map(e=>{const d=rpmParse(e.sauvegarde_json)||{};return {identifiant:e.identifiant,done:kind==='alchimiste'?(d.done||[]).filter(k=>k!=='secret').length:d.done?.length||0,secret:kind==='alchimiste'&&(d.done||[]).includes('secret'),score:kind==='alchimiste'?(MINI.alchemyMissions.slice(0,5).every(m=>(d.done||[]).includes(m.id)&&typeof d.first?.[m.id]==='boolean')?MINI.alchemyMissions.slice(0,5).filter(m=>d.first[m.id]===true).length*4:null):(MINI.missions.every(m=>(d.done||[]).includes(m.id)&&typeof d.first?.[m.id]==='boolean')?MINI.missions.filter(m=>d.first[m.id]===true).length*5:null),attempts:d.attempts||0,practice:d.practice||0,date_modification:e.date_modification};})});}


// V63.0: fourth-grade evidence from server-checked answers only.
const FOURTH_GAMES={
 pyramides:{title:'Le Secret des pyramides',href:'/pyramides/index.html',skills:['CA','MO']},
 alchimiste:{title:'L’Alchimiste des nombres',href:'/alchimiste/',skills:['CA','MO']},
 signes:{title:'Les Royaumes de Logikron',href:'/arcades/index.html?jeu=signes',skills:['CA']},
 pythagore:{title:'Le Temple de Pythagore',href:'/arcades/index.html?jeu=pythagore',skills:['CA','RA']},
 thales:{title:'La Tour de Thalès',href:'/arcades/index.html?jeu=thales',skills:['CA','RA','MO']}
};
const FOURTH_SKILLS={CH:'Chercher',MO:'Modéliser',RE:'Représenter',RA:'Raisonner',CA:'Calculer',CO:'Communiquer'};
const fq=(id,skill,text,answer,choices=null)=>({id,skill,text,answer,choices,nature:choices?'recognition':'constructed'});
const FOURTH_BANK={
 pyramides:[
 fq('pyr-ca1','CA','Une pyramide a une aire de base de 45 m² et une hauteur de 8 m. Volume en m³ ?',120),
 fq('pyr-ca2','CA','Une pyramide a un volume de 84 m³ et une aire de base de 28 m². Hauteur en m ?',9),
 fq('pyr-ca3','CA','Une pyramide de base carrée de côté 6 m et de hauteur 7,5 m est remplie aux deux tiers de son volume. Combien de litres contient-elle ?',60000),
 fq('pyr-mo1','MO','Pour une pyramide de base carrée de côté 7 m et de hauteur 9 m, quelle expression donne le volume ?','7 × 7 × 9 ÷ 3',['7 × 9','7 × 7 × 9 ÷ 3','7 × 7 × 9']),
 fq('pyr-mo2','MO','On connaît le volume V et la hauteur h. Quelle expression donne l’aire de base A ?','3 × V ÷ h',['V ÷ (3 × h)','3 × V ÷ h','V × h ÷ 3'])],
 alchimiste:[
 fq('alc-ca1','CA','Calcule −14 + 5 × 4 − 9.',-3),
 fq('alc-ca2','CA','Calcule (−4) × (3 − 8) + 24 ÷ (−6).',16),
 fq('alc-ca3','CA','Calcule 5 − (−3) × (2 − 8) + 48 ÷ (−8).',-19),
 fq('alc-mo1','MO','Il fait −7 °C. La température monte de 4 °C chaque heure pendant 3 heures, puis baisse de 5 °C. Quelle expression traduit la situation ?','−7 + 3 × 4 − 5',['−7 + 3 + 4 − 5','−7 + 3 × 4 − 5','7 − 3 × 4 + 5']),
 fq('alc-mo2','MO','Un compte affiche une dette de 18 €. On rembourse 7 €, puis on emprunte encore 4 €. Quelle expression donne le solde ?','−18 + 7 − 4',['18 − 7 + 4','−18 − 7 + 4','−18 + 7 − 4'])],
 signes:[fq('sig-ca1','CA','Calcule (−9) × (−6).',54),fq('sig-ca2','CA','Calcule (−72) ÷ 8.',-9),fq('sig-ca3','CA','Calcule (−2) × (−3) × (−5).',-30),fq('sig-ca4','CA','Calcule 84 ÷ (−7).',-12),fq('sig-ca5','CA','Calcule (−3) × (−4) × (−5) ÷ (−6).',10)],
 pythagore:[
 fq('pyt-ca1','CA','ABC est rectangle en A, AB = 8 cm et AC = 15 cm. Calcule BC en cm.',17),
 fq('pyt-ca2','CA','DEF est rectangle en D, EF = 13 cm et DE = 5 cm. Calcule DF en cm.',12),
 fq('pyt-ca3','CA','Un rectangle a une diagonale de 25 cm et une largeur de 7 cm. Calcule son périmètre en cm.',62),
 fq('pyt-ra1','RA','ABC est rectangle en A. Quelle égalité découle du théorème de Pythagore ?','BC² = AB² + AC²',['AB² = BC² + AC²','BC² = AB² + AC²','AC² = AB² + BC²']),
 fq('pyt-ra2','RA','Les côtés d’un triangle mesurent 6, 8 et 11 cm. On a 11² ≠ 6² + 8². Quelle propriété permet de conclure ?','La contraposée',['Le théorème direct','La réciproque','La contraposée']),
 fq('pyt-ra3','RA','Les côtés mesurent 7, 24 et 25 cm. On a 25² = 7² + 24². Quelle propriété permet de conclure ?','La réciproque',['La contraposée','La réciproque','Le théorème direct'])],
 thales:[
 fq('tha-ca1','CA','M ∈ [AB], N ∈ [AC], (MN) // (BC). AM = 4, AB = 12, AC = 15. Calcule AN.',5),
 fq('tha-ca2','CA','M ∈ [AB], N ∈ [AC], (MN) // (BC). AM = 5, AB = 8, BC = 16. Calcule MN.',10),
 fq('tha-ca3','CA','M ∈ [AB], N ∈ [AC], (MN) // (BC). AM = 6, MB = 9, AN = 8. Calcule NC.',12),
 fq('tha-ra1','RA','M ∈ [AB], N ∈ [AC], AM/AB = AN/AC. Quelle propriété permet de conclure que (MN) et (BC) sont parallèles ?','La réciproque de Thalès',['La réciproque de Thalès','La contraposée de Thalès','Le théorème de Pythagore']),
 fq('tha-ra2','RA','M ∈ [AB], N ∈ [AC], AM/AB ≠ AN/AC. Quelle propriété permet de conclure que (MN) et (BC) ne sont pas parallèles ?','La contraposée de Thalès',['Le théorème direct','La contraposée de Thalès','La réciproque de Thalès']),
 fq('tha-mo1','MO','Une maquette de 4 cm représente une longueur réelle de 10 m. Quelle expression donne la longueur réelle en m correspondant à 7 cm ?','7 × 10 ÷ 4',['7 × 4 ÷ 10','7 × 10 ÷ 4','10 ÷ 7'])]};
// V63.2 — constructed, independently checked fields. No answer keys are sent to the pupil.
const FOURTH_STRUCTURED=[{"game":"pythagore","id":"v632-ra-1","skill":"RA","confirmation":false,"prompt":"ABC est rectangle en A, AB = 9 cm et AC = 12 cm. Calcule BC en rédigeant.","fields":[{"label":"Je sais que ABC est rectangle en…","answer":"A"},{"label":"Égalité de Pythagore en lettres","answer":["BC²=AB²+AC²","BC²=AC²+AB²"]},{"label":"BC² (en cm²)","answer":225},{"label":"BC (en cm)","answer":15}]},{"game":"pythagore","id":"v632-ra-2","skill":"RA","confirmation":false,"prompt":"DEF : DE = 8 cm, DF = 15 cm, EF = 17 cm. Détermine si DEF est rectangle.","fields":[{"label":"D’une part EF²","answer":289},{"label":"D’autre part DE² + DF²","answer":289},{"label":"Propriété utilisée","answer":["réciproque","réciproque de Pythagore","réciproque du théorème de Pythagore"]},{"label":"Sommet de l’angle droit","answer":"D"}]},{"game":"thales","id":"v632-ra-3","skill":"RA","confirmation":false,"prompt":"M ∈ [AB], N ∈ [AC]. AM = 3, AB = 9, AN = 4, AC = 12. Étudie le parallélisme.","fields":[{"label":"AM/AB sous forme irréductible","answer":"1/3"},{"label":"AN/AC sous forme irréductible","answer":"1/3"},{"label":"Propriété utilisée","answer":["réciproque","réciproque de Thalès","réciproque du théorème de Thalès"]},{"label":"Les droites sont-elles parallèles ?","answer":"oui"}]},{"game":"thales","id":"v632-ra-4","skill":"RA","confirmation":false,"prompt":"M ∈ [AB], N ∈ [AC]. AM = 4, AB = 10, AN = 7, AC = 15. Étudie le parallélisme.","fields":[{"label":"AM × AC","answer":60},{"label":"AN × AB","answer":70},{"label":"Propriété utilisée","answer":["contraposée","contraposée de Thalès","contraposée du théorème de Thalès"]},{"label":"Les droites sont-elles parallèles ?","answer":"non"}]},{"game":"pythagore","id":"v632-ra-5","skill":"RA","confirmation":false,"prompt":"Une échelle de 10 m atteint un point à 8 m du sol, contre un mur vertical. Le sol est horizontal. Détermine la distance du pied au mur.","fields":[{"label":"Théorème utilisé","answer":["Pythagore","théorème de Pythagore"]},{"label":"Carré de la distance","answer":36},{"label":"Distance (m)","answer":6}]},{"game":"thales","id":"v632-ra-6","skill":"RA","confirmation":false,"prompt":"Dans ABC, M ∈ [AB], N ∈ [AC], (MN)//(BC). AM = 6, MB = 4, AC = 15. Trouve AN.","fields":[{"label":"AB","answer":10},{"label":"Rapport AM/AB irréductible","answer":"3/5"},{"label":"Égalité de rapports en lettres","answer":["AM/AB=AN/AC","AN/AC=AM/AB"]},{"label":"AN","answer":9}]},{"game":"pythagore","id":"v632-ra-7","skill":"RA","confirmation":true,"prompt":"Un triangle KLM a KL = 10, KM = 24, LM = 27. Détermine s’il est rectangle.","fields":[{"label":"Plus grand côté","answer":"LM"},{"label":"Carré du plus grand côté","answer":729},{"label":"Somme des carrés des autres côtés","answer":676},{"label":"Propriété utilisée","answer":["contraposée","contraposée de Pythagore","contraposée du théorème de Pythagore"]},{"label":"Triangle rectangle ?","answer":"non"}]},{"game":"thales","id":"v632-ra-8","skill":"RA","confirmation":true,"prompt":"Dans une configuration en papillon, O est entre A et M ainsi qu’entre B et N. OA = 6, OM = 9, OB = 8, ON = 12. Les droites (AB) et (MN) sont-elles parallèles ?","fields":[{"label":"OA/OM irréductible","answer":"2/3"},{"label":"OB/ON irréductible","answer":"2/3"},{"label":"Propriété utilisée","answer":["réciproque","réciproque de Thalès","réciproque du théorème de Thalès"]},{"label":"Parallèles ?","answer":"oui"}]},{"game":"alchimiste","id":"v632-mo-1","skill":"MO","confirmation":false,"prompt":"À −6 °C, la température monte de 3 °C par heure pendant 4 heures, puis baisse de 7 °C. Modélise, puis calcule.","fields":[{"label":"Expression numérique (sans calculer)","answer":["-6+3×4-7","-6+4×3-7"]},{"label":"Température finale (°C)","answer":-1}]},{"game":"alchimiste","id":"v632-mo-2","skill":"MO","confirmation":false,"prompt":"Un programme choisit x, soustrait 4, multiplie par 3 puis ajoute 2.","fields":[{"label":"Expression non développée","answer":["3(x-4)+2","3×(x-4)+2","(x-4)×3+2","(x-4)3+2"]},{"label":"Résultat si x = −2","answer":-16}]},{"game":"pyramides","id":"v632-mo-3","skill":"MO","confirmation":false,"prompt":"Une pyramide a une base rectangulaire de 8 m sur 5 m et une hauteur de 9 m.","fields":[{"label":"Expression du volume (sans calculer)","answer":["8×5×9/3","8×5×9÷3","5×8×9/3","5×8×9÷3","(8×5×9)/3","(8×5×9)÷3"]},{"label":"Volume en m³","answer":120}]},{"game":"thales","id":"v632-mo-4","skill":"MO","confirmation":false,"prompt":"Une maquette à l’échelle 1/200 a une tour de 7 cm. Modélise le passage à la réalité.","fields":[{"label":"Coefficient multiplicateur maquette → réalité","answer":200},{"label":"Hauteur réelle en cm","answer":1400},{"label":"Hauteur réelle en m","answer":14}]},{"game":"alchimiste","id":"v632-mo-5","skill":"MO","confirmation":false,"prompt":"Une potion coûte x euros. Trois potions et un flacon à 5 € coûtent au total 26 €.","fields":[{"label":"Équation","answer":["3x+5=26","3×x+5=26","x×3+5=26","26=3x+5","26=3×x+5"]},{"label":"Prix d’une potion","answer":7}]},{"game":"pyramides","id":"v632-mo-6","skill":"MO","confirmation":false,"prompt":"Une pyramide a une aire de base de 36 m². On note h sa hauteur et V son volume.","fields":[{"label":"Expression de V en fonction de h","answer":["12h","12×h","36h/3","36×h/3","36×h÷3","36h÷3","h×12","h×36/3"]},{"label":"V si h = 7 m","answer":84}]},{"game":"pyramides","id":"v632-mo-7","skill":"MO","confirmation":true,"prompt":"Une pyramide a une base carrée de côté 6 m. On veut un volume de 180 m³. La hauteur inconnue est h.","fields":[{"label":"Équation du problème","answer":["12h=180","36h/3=180","36×h/3=180","36×h÷3=180","36h÷3=180","180=12h","12×h=180"]},{"label":"Hauteur en m","answer":15}]},{"game":"alchimiste","id":"v632-mo-8","skill":"MO","confirmation":true,"prompt":"Un réservoir contient 40 L. On prélève 3 L par minute pendant t minutes, puis on ajoute 8 L. Il reste 21 L.","fields":[{"label":"Équation","answer":["40-3t+8=21","48-3t=21","40-3×t+8=21","21=48-3t","21=40-3t+8"]},{"label":"Durée en minutes","answer":9}]},{"game":"pyramides","id":"v632-ch-1","skill":"CH","confirmation":false,"prompt":"Fiche chantier : base rectangulaire 6 m × 9 m ; hauteur verticale 8 m ; arête latérale 11 m ; 120 blocs. Relève les données nécessaires au calcul du volume.","fields":[{"label":"Aire de la base (m²)","answer":54},{"label":"Hauteur à retenir (m)","answer":8}]},{"game":"alchimiste","id":"v632-ch-2","skill":"CH","confirmation":false,"prompt":"Registre : stock initial 18 fioles ; livraison +12 ; vente 7 ; prix 4 € ; durée 2 h. On veut le stock final.","fields":[{"label":"Quantité initiale","answer":18},{"label":"Variation liée à la livraison","answer":12},{"label":"Variation liée à la vente","answer":-7}]},{"game":"thales","id":"v632-ch-3","skill":"CH","confirmation":false,"prompt":"Plan : AM = 4, MB = 8, AC = 15, BC = 10, (MN)//(BC). On cherche AN.","fields":[{"label":"Longueur totale AB","answer":12},{"label":"Longueur du côté correspondant à AN","answer":"AC"},{"label":"Longueur de ce côté","answer":15}]},{"game":"pythagore","id":"v632-ch-4","skill":"CH","confirmation":false,"prompt":"Triangle rectangle en B : AB = 12, BC = 5, AC = 13, périmètre 30. Pour vérifier le théorème, relève les longueurs pertinentes.","fields":[{"label":"Hypoténuse (nom)","answer":"AC"},{"label":"Longueur de l’hypoténuse","answer":13},{"label":"Produit des deux longueurs des côtés de l’angle droit","answer":60}]},{"game":"signes","id":"v632-ch-5","skill":"CH","confirmation":false,"prompt":"Journal du jeu : +8 points, −12 points, +5 points, 3 tours, 2 joueurs. On veut le solde d’un joueur après ces trois variations.","fields":[{"label":"Variation négative","answer":-12},{"label":"Somme des variations positives","answer":13}]},{"game":"pyramides","id":"v632-ch-6","skill":"CH","confirmation":false,"prompt":"Trois modèles : A (base 24 m², hauteur 9 m), B (base 30 m², hauteur 6 m), C (base 24 m², hauteur 6 m). Cherche le modèle de plus grand volume.","fields":[{"label":"Modèle choisi","answer":"A"},{"label":"Volume correspondant","answer":72}]},{"game":"thales","id":"v632-ch-7","skill":"CH","confirmation":true,"prompt":"Rapport d’inspection : AM = 5, MB = 10, AN = 7, NC = 14, BC = 18. M et N sont sur [AB] et [AC]. Cherche les données permettant de tester le parallélisme.","fields":[{"label":"AB","answer":15},{"label":"AC","answer":21},{"label":"AM/AB irréductible","answer":"1/3"},{"label":"AN/AC irréductible","answer":"1/3"}]},{"game":"pyramides","id":"v632-ch-8","skill":"CH","confirmation":true,"prompt":"Fiche transport : pyramide à base rectangulaire 4 m × 5 m, hauteur verticale 6 m, arête 7 m, camion capacité 12 m³. On transporte le volume de pierre entier.","fields":[{"label":"Volume de pierre (m³)","answer":40},{"label":"Capacité utile d’un camion (m³)","answer":12},{"label":"Nombre minimal de trajets","answer":4}]},{"game":"alchimiste","id":"v632-re-1","skill":"RE","confirmation":false,"prompt":"Sur une droite graduée, un point P est situé 4 unités à gauche de 2 et Q 3 unités à droite de −5.","fields":[{"label":"Abscisse de P","answer":-2},{"label":"Abscisse de Q","answer":-2}]},{"game":"signes","id":"v632-re-2","skill":"RE","confirmation":false,"prompt":"Complète le tableau de produits : colonnes −3 et 4 ; ligne −5, puis ligne 2.","fields":[{"label":"Ligne −5, colonne −3","answer":15},{"label":"Ligne −5, colonne 4","answer":-20},{"label":"Ligne 2, colonne −3","answer":-6},{"label":"Ligne 2, colonne 4","answer":8}]},{"game":"pyramides","id":"v632-re-3","skill":"RE","confirmation":false,"prompt":"Une pyramide a une base carrée et des faces latérales triangulaires. Prépare son patron.","fields":[{"label":"Nombre de carrés","answer":1},{"label":"Nombre de triangles","answer":4},{"label":"Nombre total de faces","answer":5}]},{"game":"pythagore","id":"v632-re-4","skill":"RE","confirmation":false,"prompt":"Dans un repère orthonormé, A(−2 ; 1), B(4 ; 1), C(4 ; 9). Décris les déplacements.","fields":[{"label":"Déplacement horizontal A→B","answer":6},{"label":"Déplacement vertical B→C","answer":8},{"label":"Longueur AC","answer":10}]},{"game":"thales","id":"v632-re-5","skill":"RE","confirmation":false,"prompt":"Tableau proportionnel : première ligne 3, 5, 9 ; seconde ligne 12, ?, ?.","fields":[{"label":"Valeur sous 5","answer":20},{"label":"Valeur sous 9","answer":36},{"label":"Coefficient première → seconde ligne","answer":4}]},{"game":"pyramides","id":"v632-re-6","skill":"RE","confirmation":false,"prompt":"Un cube de côté 3 cm est représenté par un patron. Exprime les quantités géométriques du patron et du solide.","fields":[{"label":"Nombre de faces carrées","answer":6},{"label":"Nombre d’arêtes","answer":12},{"label":"Nombre de sommets","answer":8},{"label":"Aire d’une face (cm²)","answer":9}]},{"game":"pythagore","id":"v632-re-7","skill":"RE","confirmation":true,"prompt":"Repère orthonormé : A(−3 ; −2), B(2 ; −2), C(2 ; 10). Représente le trajet A→B→C par ses variations de coordonnées.","fields":[{"label":"Variation x de A à C","answer":5},{"label":"Variation y de A à C","answer":12},{"label":"Longueur du trajet A→B→C","answer":17},{"label":"Distance directe AC","answer":13}]},{"game":"thales","id":"v632-re-8","skill":"RE","confirmation":true,"prompt":"Un plan proportionnel indique : 2 cm → 6 m ; 5 cm → ? ; ? cm → 27 m ; 12 cm → ?.","fields":[{"label":"Longueur réelle correspondant à 5 cm (m)","answer":15},{"label":"Longueur sur le plan correspondant à 27 m (cm)","answer":9},{"label":"Longueur réelle correspondant à 12 cm (m)","answer":36}]},{"game":"pythagore","id":"v632-co-1","skill":"CO","confirmation":false,"prompt":"ABC rectangle en A, AB = 6 cm, AC = 8 cm. Rédige une conclusion mathématique à partir du calcul BC² = 100.","fields":[{"label":"Longueur de BC","answer":10},{"label":"Unité","answer":"cm"},{"label":"Nom du segment dans la conclusion","answer":"BC"}]},{"game":"pyramides","id":"v632-co-2","skill":"CO","confirmation":false,"prompt":"Le volume d’une pyramide est 48 m³. Un camarade écrit 48 m².","fields":[{"label":"Valeur numérique du volume","answer":48},{"label":"Unité correcte","answer":["m³","m^3","m3"]},{"label":"Grandeur concernée","answer":"volume"}]},{"game":"alchimiste","id":"v632-co-3","skill":"CO","confirmation":false,"prompt":"Le résultat du calcul du solde est −7 €. Exprime ce résultat dans le contexte.","fields":[{"label":"Montant de la dette en euros","answer":7},{"label":"Le solde est-il positif ou négatif ?","answer":["négatif","negatif"]},{"label":"Unité","answer":["€","euro","euros"]}]},{"game":"thales","id":"v632-co-4","skill":"CO","confirmation":false,"prompt":"On a AM/AB = AN/AC = 2/5, avec M ∈ [AB], N ∈ [AC]. Complète le message de conclusion.","fields":[{"label":"Propriété utilisée","answer":["réciproque de Thalès","réciproque du théorème de Thalès","réciproque"]},{"label":"Relation entre (MN) et (BC)","answer":["parallèles","paralleles","//"]}]},{"game":"signes","id":"v632-co-5","skill":"CO","confirmation":false,"prompt":"Un produit contient cinq facteurs négatifs non nuls. Communique la règle appliquée.","fields":[{"label":"Parité du nombre de facteurs négatifs","answer":"impair"},{"label":"Signe du produit","answer":["-","−","négatif","negatif"]}]},{"game":"pyramides","id":"v632-co-6","skill":"CO","confirmation":false,"prompt":"Une pyramide de volume 2,5 m³ doit être remplie d’eau. Le compte rendu doit donner le volume en litres.","fields":[{"label":"Valeur numérique","answer":2500},{"label":"Unité","answer":["L","litre","litres"]},{"label":"Grandeur","answer":"volume"}]},{"game":"thales","id":"v632-co-7","skill":"CO","confirmation":true,"prompt":"M ∈ [AB], N ∈ [AC]. AM/AB = 3/7 et AN/AC = 2/5. Rédige la comparaison puis la conclusion.","fields":[{"label":"Produit croisé 3 × 5","answer":15},{"label":"Produit croisé 2 × 7","answer":14},{"label":"Symbole de comparaison","answer":["≠","!="]},{"label":"Propriété","answer":["contraposée de Thalès","contraposée du théorème de Thalès","contraposée"]},{"label":"Relation entre les droites","answer":["non parallèles","non paralleles","pas parallèles","pas paralleles"]}]},{"game":"pythagore","id":"v632-co-8","skill":"CO","confirmation":true,"prompt":"Un triangle RST a RS = 9 cm, RT = 40 cm et ST = 41 cm. Communique les résultats utiles à une preuve.","fields":[{"label":"Égalité en lettres vérifiée","answer":["ST²=RS²+RT²","ST²=RT²+RS²"]},{"label":"Valeur commune","answer":1681},{"label":"Unité des carrés","answer":["cm²","cm^2","cm2"]},{"label":"Propriété","answer":["réciproque de Pythagore","réciproque du théorème de Pythagore","réciproque"]},{"label":"Sommet de l’angle droit","answer":"R"}]}];
for(const q of FOURTH_STRUCTURED){
 FOURTH_BANK[q.game].push({id:q.id,skill:q.skill,text:q.prompt,fields:q.fields,nature:'constructed',choices:null});
 const skills=FOURTH_GAMES[q.game].skills;if(!skills.includes(q.skill))skills.push(q.skill);
}
FOURTH_GAMES.pyramides.skills.push('RA');
for(const q of [{"id":"v6342-pyr-ra1","skill":"RA","text":"Deux pyramides ont la même aire de base de 30 m². A a une hauteur de 6 m, B une hauteur de 12 m. Compare leurs volumes.","fields":[{"label":"Volume A en m³","answer":60},{"label":"Volume B en m³","answer":120},{"label":"Rapport volume B / volume A","answer":2}]},{"id":"v6342-pyr-ra2","skill":"RA","text":"Une pyramide de base carrée a un côté de 6 cm et une hauteur de 9 cm. Une deuxième a le même côté et une hauteur trois fois plus grande. Justifie la variation du volume.","fields":[{"label":"Aire de base en cm²","answer":36},{"label":"Volume de la première en cm³","answer":108},{"label":"Volume de la seconde en cm³","answer":324},{"label":"Coefficient de multiplication du volume","answer":3}]},{"id":"v6342-pyr-ra3","skill":"RA","text":"Une pyramide a une aire de base de 48 m² et une hauteur de 9 m. Un élève annonce 432 m³. Vérifie sa méthode.","fields":[{"label":"Produit aire de base × hauteur","answer":432},{"label":"Diviseur oublié","answer":3},{"label":"Volume correct en m³","answer":144}]},{"id":"v6342-pyr-ra4","skill":"RA","text":"On double le côté de la base carrée d'une pyramide sans changer sa hauteur. Le côté passe de 4 à 8 cm. Détermine le coefficient de variation du volume.","fields":[{"label":"Aire initiale en cm²","answer":16},{"label":"Nouvelle aire en cm²","answer":64},{"label":"Coefficient multiplicateur du volume","answer":4}]}])FOURTH_BANK.pyramides.push({...q,nature:'constructed',choices:null});
// V65 — explicit instructional targets. Error targets suggest review, not a diagnosis.
const FOURTH_NOTIONS={"pyr-ca1":["volumes"],"pyr-ca2":["pyramide-hauteur"],"pyr-ca3":["conversion-volume"],"pyr-mo1":["volumes"],"pyr-mo2":["volumes"],"alc-ca1":["priorites"],"alc-ca2":["priorites"],"alc-ca3":["priorites"],"alc-mo1":["priorites"],"alc-mo2":["relatifs-add"],"sig-ca1":["relatifs-mult"],"sig-ca2":["relatifs-mult"],"sig-ca3":["relatifs-mult"],"sig-ca4":["relatifs-mult"],"sig-ca5":["relatifs-mult"],"pyt-ca1":["pythagore"],"pyt-ca2":["pythagore"],"pyt-ca3":["pythagore"],"pyt-ra1":["pythagore"],"pyt-ra2":["pythagore-contraposee"],"pyt-ra3":["pythagore-reciproque"],"tha-ca1":["thales"],"tha-ca2":["thales"],"tha-ca3":["thales"],"tha-ra1":["thales-reciproque"],"tha-ra2":["thales-contraposee"],"tha-mo1":["proportions"],"v632-ra-1":["pythagore","angle-droit","pythagore","carres","carres"],"v632-ra-2":["pythagore-reciproque","carres","carres","pythagore-reciproque","hypotenuse"],"v632-ra-3":["thales-reciproque","fraction-equivalente","fraction-equivalente","thales-reciproque","thales-reciproque"],"v632-ra-4":["thales-contraposee","produit-en-croix","produit-en-croix","thales-contraposee","thales-contraposee"],"v632-ra-5":["pythagore","pythagore","pythagore","carres"],"v632-ra-6":["thales","addition","fraction-equivalente","thales-correspondance","produit-en-croix"],"v632-ra-7":["pythagore-contraposee","triangles","carres","carres","pythagore-contraposee","pythagore-contraposee"],"v632-ra-8":["thales-papillon","fraction-equivalente","fraction-equivalente","thales-reciproque","thales-reciproque"],"v632-mo-1":["priorites","priorites","relatifs-add"],"v632-mo-2":["expression","expression","relatifs-mult"],"v632-mo-3":["volumes","volumes","priorites"],"v632-mo-4":["proportions","proportions","multiplication","conversion-longueur"],"v632-mo-5":["equation","equation","equation"],"v632-mo-6":["expression","volumes","expression"],"v632-mo-7":["pyramide-hauteur","equation","equation"],"v632-mo-8":["equation","equation","equation"],"v632-ch-1":["volumes","aire-rectangle","pyramide-vocabulaire"],"v632-ch-2":["relatifs-add","entiers","relatifs-add","relatifs-add"],"v632-ch-3":["thales","addition","thales-correspondance","thales-correspondance"],"v632-ch-4":["hypotenuse","hypotenuse","hypotenuse","multiplication"],"v632-ch-5":["relatifs-add","relatifs-add","addition"],"v632-ch-6":["volumes","volumes","volumes"],"v632-ch-7":["thales-reciproque","addition","addition","fraction-equivalente","fraction-equivalente"],"v632-ch-8":["volumes","volumes","entiers","division-euclidienne"],"v632-re-1":["droite-graduee","droite-graduee","droite-graduee"],"v632-re-2":["relatifs-mult","relatifs-mult","relatifs-mult","relatifs-mult","relatifs-mult"],"v632-re-3":["pyramide-patron","pyramide-patron","pyramide-patron","pyramide-vocabulaire"],"v632-re-4":["pythagore","relatifs-add","relatifs-add","pythagore"],"v632-re-5":["proportions","proportions","proportions","proportions"],"v632-re-6":["volume-prisme","volume-prisme","volume-prisme","volume-prisme","aire-rectangle"],"v632-re-7":["pythagore","relatifs-add","relatifs-add","addition","pythagore"],"v632-re-8":["proportions","proportions","proportions","proportions"],"v632-co-1":["pythagore","carres","conversion-longueur","pythagore"],"v632-co-2":["conversion-volume","volumes","conversion-volume","volumes"],"v632-co-3":["relatifs-add","relatifs-add","relatifs-add","relatifs-add"],"v632-co-4":["thales-reciproque","thales-reciproque","thales-reciproque"],"v632-co-5":["relatifs-mult","relatifs-mult","relatifs-mult"],"v632-co-6":["conversion-volume","conversion-volume","conversion-volume","volumes"],"v632-co-7":["thales-contraposee","multiplication","multiplication","entiers","thales-contraposee","thales-contraposee"],"v632-co-8":["pythagore-reciproque","pythagore-reciproque","carres","conversion-aire","pythagore-reciproque","hypotenuse"],"v6342-pyr-ra1":["volumes","volumes","volumes","proportions"],"v6342-pyr-ra2":["volumes","aire-rectangle","volumes","volumes","proportions"],"v6342-pyr-ra3":["volumes","multiplication","volumes","division"],"v6342-pyr-ra4":["volumes","aire-rectangle","aire-rectangle","proportions"]};
for(const bank of Object.values(FOURTH_BANK))for(const q of bank){
 const target=FOURTH_NOTIONS[q.id];
 if(!target||target.length!==1+(q.fields?.length||0))throw Error('Missing notion mapping: '+q.id);
 q.notion=target[0];if(q.fields)q.fields.forEach((f,i)=>f.notion=target[i+1]);
}
function fourthReview(q,details,good){
 if(good)return [];
 return [...new Set(details?q.fields.filter((_,i)=>!details[i]).map(f=>f.notion):[q.notion])];
}

/* V66: bounded, deterministic variants. Numeric parameters stay immutable for an ID.
 * Generated questions are constructed, never client-scored. Two stage pools,
 * each of 32 distinct variants, for every existing game/skill combination. */
const FOURTH_VARIANTS=64, FOURTH_NORMAL=32;
function fourthGenerated(game,skill,n){
 if(!Object.hasOwn(FOURTH_GAMES,game)||!FOURTH_GAMES[game].skills.includes(skill)||!Number.isInteger(n)||n<0||n>=FOURTH_VARIANTS)return null;
 const k=3+n,j=2+n%5,odd=n%2===1, f=(label,answer,notion)=>({label,answer,notion});
 const rel=game==='signes'||game==='alchimiste',pyr=game==='pyramides',pyt=game==='pythagore',tha=game==='thales';
 let text,fields,notion;
 if(skill==='CA'){
  if(rel){notion='relatifs-mult';text=odd?'Calcule (−'+k+') × (−'+j+') puis retranche '+(k+1)+'.':'Calcule (−'+(k*j)+') ÷ '+j+' + (−'+(k+2)+').';fields=[f('Premier produit ou quotient',odd?k*j:-k,notion),f('Résultat',odd?k*j-k-1:-2*k-2,'relatifs-add')];}
  else if(pyr){notion=odd?'pyramide-hauteur':'volumes';text=odd?'Une pyramide a un volume de '+(k*j)+' cm³ et une aire de base de '+(3*j)+' cm². Calcule sa hauteur.':'Une pyramide a une aire de base de '+(3*k)+' cm² et une hauteur de '+j+' cm. Calcule le volume.';fields=[f('Résultat',odd?k:k*j,notion),f('Unité',odd?'cm':['cm³','cm^3','cm3'],'conversion-volume')];}
  else if(pyt){notion='pythagore';const a=(odd?5:3)*k,b=(odd?12:4)*k,c=(odd?13:5)*k;text=odd?'ABC rectangle en A : BC = '+c+' cm, AB = '+a+' cm. Calcule AC.':'ABC rectangle en A : AB = '+a+' cm, AC = '+b+' cm. Calcule BC.';fields=[f('Carré de la longueur cherchée',odd?b*b:c*c,'carres'),f('Longueur en cm',odd?b:c,'carres')];}
  else if(tha){notion='thales';text=odd?'M ∈ [AB], N ∈ [AC], (MN)//(BC). AM = '+k+', AB = '+3*k+', BC = '+6*j+'. Calcule MN.':'M ∈ [AB], N ∈ [AC], (MN)//(BC). AM = '+k+', AB = '+2*k+', AC = '+4*j+'. Calcule AN.';fields=[f('AM/AB irréductible',odd?'1/3':'1/2','fraction-equivalente'),f('Longueur',2*j,'produit-en-croix')];}
 }else if(skill==='RA'){
  if(pyr){notion='volumes';const h=j*3; text=odd?'Deux pyramides ont des bases carrées de côtés '+k+' cm et '+(2*k)+' cm, et la même hauteur '+h+' cm. Compare leurs volumes.':'Deux pyramides ont la même aire de base '+(3*k)+' cm², et des hauteurs '+j+' cm et '+(3*j)+' cm. Compare leurs volumes.';fields=[f('Premier volume en cm³',odd?k*k*j:k*j,notion),f('Second volume en cm³',odd?4*k*k*j:3*k*j,notion),f('Rapport second / premier',odd?4:3,'proportions')];}
  else if(pyt){notion=odd?'pythagore-reciproque':'pythagore-contraposee';const a=3*k,b=4*k,c=5*k+(odd?0:1);text='ABC a AB = '+a+', AC = '+b+', BC = '+c+' cm. Détermine si ABC est rectangle.';fields=[f('D’une part BC²',c*c,'carres'),f('D’autre part AB² + AC²',a*a+b*b,'carres'),f('Propriété utilisée',odd?['réciproque','réciproque de Pythagore','réciproque du théorème de Pythagore']:['contraposée','contraposée de Pythagore','contraposée du théorème de Pythagore'],notion),f('Triangle rectangle ? (oui/non)',odd?'oui':'non',notion)];}
  else if(tha){notion=odd?'thales-reciproque':'thales-contraposee';const ac=6*k+(odd?0:1);text='M ∈ [AB], N ∈ [AC]. AM = '+k+', AB = '+3*k+', AN = '+2*k+', AC = '+ac+'. Étudie le parallélisme.';fields=[f('AM × AC',k*ac,'produit-en-croix'),f('AN × AB',6*k*k,'produit-en-croix'),f('Propriété utilisée',odd?['réciproque','réciproque de Thalès','réciproque du théorème de Thalès']:['contraposée','contraposée de Thalès','contraposée du théorème de Thalès'],notion),f('Parallèles ? (oui/non)',odd?'oui':'non',notion)];}
 }else if(skill==='MO'){
  if(pyr){notion='pyramide-hauteur';const area=3*k,total=k*j;text='Une pyramide a une aire de base de '+area+' cm² et un volume de '+total+' cm³. On note h sa hauteur. Donne une équation simplifiée sous la forme ah=b, puis résous.';fields=[f('Équation',[k+'h='+total,k+'×h='+total,total+'='+k+'h',total+'='+k+'×h'],'equation'),f('Hauteur en cm',j,notion)];}
  else if(tha){notion='proportions';text='Sur un plan, '+j+' cm représentent '+(j*k)+' m. On cherche la distance réelle y pour '+(j+2)+' cm. Modélise.';fields=[f('Coefficient en m par cm',k,notion),f('Équation non calculée pour y',['y='+k+'×'+(j+2),'y='+(j+2)+'×'+k,k+'×'+(j+2)+'=y',(j+2)+'×'+k+'=y'],'expression'),f('Distance réelle en m',k*(j+2),notion)];}
  else if(rel){notion='equation';const total=j*k+5;text=j+' fioles identiques et un flacon à 5 € coûtent '+total+' €. Une fiole coûte x euros. Modélise et résous.';fields=[f('Équation',[j+'x+5='+total,j+'×x+5='+total,'x×'+j+'+5='+total,total+'='+j+'x+5',total+'='+j+'×x+5'],notion),f('Prix d’une fiole en euros',k,notion)];}
 }else if(skill==='CH'){
  if(pyr){notion='volumes';text='Fiche chantier : base '+k+' cm × 6 cm ; hauteur verticale '+j+' cm ; arête latérale 80 cm ; prix 12 €. Relève les données nécessaires au volume.';fields=[f('Aire de base en cm²',6*k,'aire-rectangle'),f('Hauteur verticale en cm',j,'pyramide-vocabulaire'),f('Volume en cm³',2*k*j,notion)];}
  else if(pyt){notion='hypotenuse';text='Fiche : triangle rectangle en B, AB = '+3*k+' cm, BC = '+4*k+' cm, AC = '+5*k+' cm, périmètre '+12*k+' cm. Relève les données utiles pour calculer AC.';fields=[f('Nom de l’hypoténuse','AC',notion),f('Longueur AB en cm',3*k,notion),f('Longueur BC en cm',4*k,notion)];}
  else if(tha){notion='thales';text='M ∈ [AB], N ∈ [AC], (MN)//(BC). Plan : AM = '+k+', MB = '+2*k+', AC = '+9*j+', BC = '+Math.max(3*k,9*j)+'. On cherche AN.';fields=[f('AB',3*k,'addition'),f('Côté de ABC correspondant à AN','AC','thales-correspondance'),f('AN',3*j,'produit-en-croix')];}
  else if(rel){notion='relatifs-add';text='Registre : stock initial '+(k+12)+' ; livraison de '+(k+4)+' ; vente de 9 ; prix 3 € ; durée 2 h. Cherche les données utiles au stock final.';fields=[f('Stock initial',k+12,'entiers'),f('Variation livraison',k+4,notion),f('Variation vente',-9,notion),f('Stock final',2*k+7,notion)];}
 }else if(skill==='RE'){
  if(pyr){notion='pyramide-patron';text='On prépare le patron d’une pyramide à base carrée de côté '+k+' cm. Décris les éléments du patron.';fields=[f('Nombre de carrés',1,notion),f('Nombre de triangles',4,notion),f('Aire du carré en cm²',k*k,'aire-rectangle')];}
  else if(pyt){notion='pythagore';text='Dans un repère orthonormé : A(−'+k+' ; 0), B('+2*k+' ; 0), C('+2*k+' ; '+4*k+'). Décris le trajet A→B→C.';fields=[f('Déplacement horizontal',3*k,'relatifs-add'),f('Déplacement vertical',4*k,'relatifs-add'),f('Distance AC',5*k,notion)];}
  else if(tha){notion='proportions';text='Tableau proportionnel : première ligne 2 ; '+k+' ; '+(k+1)+'. Deuxième ligne '+(2*j)+' ; ? ; ?. Complète.';fields=[f('Valeur sous '+k,k*j,notion),f('Valeur sous '+(k+1),(k+1)*j,notion),f('Coefficient',j,notion)];}
  else if(rel){notion='relatifs-mult';text='Tableau de produits : colonnes −'+k+' et '+(k+1)+' ; lignes −'+j+' et '+(j+1)+'. Complète dans l’ordre.';fields=[f('Première ligne, première colonne',k*j,notion),f('Première ligne, deuxième colonne',-(k+1)*j,notion),f('Deuxième ligne, première colonne',-k*(j+1),notion),f('Deuxième ligne, deuxième colonne',(k+1)*(j+1),notion)];}
 }else if(skill==='CO'){
  if(pyr){notion='conversion-volume';text='Le volume d’une pyramide est '+k+' dm³. Le compte rendu doit donner le volume en cm³.';fields=[f('Valeur numérique',1000*k,notion),f('Unité',['cm³','cm^3','cm3'],notion),f('Grandeur','volume','volumes')];}
  else if(pyt){notion='pythagore';text='ABC est rectangle en A. Le calcul donne BC² = '+(25*k*k)+' cm². Écris les éléments de la conclusion.';fields=[f('Nom du segment','BC',notion),f('Longueur',5*k,'carres'),f('Unité','cm','conversion-longueur')];}
  else if(tha){notion=odd?'thales-reciproque':'thales-contraposee';const ac=6*k+(odd?0:1);text='M ∈ [AB], N ∈ [AC]. AM = '+k+', AB = '+3*k+', AN = '+2*k+', AC = '+ac+'. Complète le compte rendu du test de parallélisme.';fields=[f('AM × AC',k*ac,'produit-en-croix'),f('AN × AB',6*k*k,'produit-en-croix'),f('Propriété',odd?['réciproque','réciproque de Thalès','réciproque du théorème de Thalès']:['contraposée','contraposée de Thalès','contraposée du théorème de Thalès'],notion),f('Relation entre (MN) et (BC)',odd?['parallèles','paralleles','//']:['non parallèles','non paralleles','pas parallèles','pas paralleles'],notion)];}
  else if(rel){notion='relatifs-add';text='Le solde d’un compte est −'+k+' €. Exprime le résultat dans le contexte.';fields=[f('Montant de la dette en euros',k,notion),f('Signe du solde',['négatif','negatif','-'],notion),f('Unité',['€','euro','euros'],notion)];}
 }
 if(!fields||!notion)throw Error('Missing generated template '+game+'/'+skill);
 const confirmation=n>=FOURTH_NORMAL;
 return {id:'v66'+(confirmation?'c':'n')+'-'+game+'-'+skill+'-'+n,skill,notion,text,fields,choices:null,nature:'constructed',confirmation};
}
function fourthGeneratedById(game,id){
 if(typeof id!=='string')return null;const m=/^v66([cn])-([a-z]+)-([A-Z]{2})-(0|[1-9][0-9]?)$/.exec(id);
 if(!m||m[2]!==game)return null;const q=fourthGenerated(game,m[3],Number(m[4]));return q?.id===id?q:null;
}
function fourthIsConfirmation(q){return q.confirmation===true||FOURTH_CONFIRMATIONS.has(q.id);}
function fourthCandidates(game,levels,answered){
 const fixed=FOURTH_BANK[game].filter(q=>{const level=levels[q.skill]??0;return level<4&&fourthIsConfirmation(q)===(level===3)&&!answered.has(game+':'+q.id);}),renewed=[];
 for(const skill of FOURTH_GAMES[game].skills){
  const level=levels[skill]??0;if(level>=4)continue;const confirm=level===3;
  if(fixed.some(q=>q.skill===skill&&fourthIsConfirmation(q)===confirm))continue;
  const start=confirm?FOURTH_NORMAL:0,end=confirm?FOURTH_VARIANTS:FOURTH_NORMAL;
  for(let n=start;n<end;n++){const q=fourthGenerated(game,skill,n);if(!answered.has(game+':'+q.id)){renewed.push(q);break;}}
 }
 return [...fixed,...renewed];
}
// Short-lived HMAC binds each generated prompt to the authenticated student,
// session, game and exact question. No answer is in the token.
async function fourthTicket(env,s,game,q,expiration=now()+1800){
 const signature=hex(await mac(env.COLLEGE_PEPPER,'v67|'+s.eleve_id+'|'+s.token_hash+'|'+game+'|'+q.id+'|'+expiration));
 return expiration+'.'+signature;
}
async function fourthTicketValid(env,s,game,q,ticket){
 if(typeof ticket!=='string'||!/^\d{10,12}\.[a-f0-9]{64}$/.test(ticket))return false;
 const expiration=Number(ticket.split('.')[0]);if(expiration<now()||expiration>now()+1800)return false;
 return eq(ticket,await fourthTicket(env,s,game,q,expiration));
}

function fourthText(v){
 return v.normalize('NFKC').toLowerCase().replace(/−/g,'-').replace(/÷/g,'/').replace(/×/g,'*').replace(/\^([23])/g,'$1').replace(/\s+/g,'').replace(/’/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(?:le|la|l')(?=theoreme|reciproque|contraposee)/,'');
}
function fourthNumeric(value){
 if(typeof value!=='string'||value.length>80)return NaN;
 const v=value.trim().replace(/−/g,'-').replace(/[\u00a0\u202f]/g,' ');
 if(!/^[+-]?(?:\d+|\d{1,3}(?: \d{3})+)(?:[.,]\d+)?$/.test(v))return NaN;
 const n=Number(v.replace(/ /g,'').replace(',','.'));return Number.isFinite(n)?n:NaN;
}
function fourthFieldCorrect(field,value){
 if(typeof field.answer==='number')return Math.abs(fourthNumeric(value)-field.answer)<1e-8;
 const actual=fourthText(value);
 return (Array.isArray(field.answer)?field.answer:[field.answer]).some(a=>fourthText(a)===actual);
}
function fourthPublic(q){
 return q?{id:q.id,skill:q.skill,text:q.text,notion:q.notion,choices:q.choices,fields:q.fields?.map(f=>({label:f.label,notion:f.notion})),confirmation:fourthIsConfirmation(q)}:null;
}
// V63.1 — mastery based on the recent sequence. Only explicit, server-checked,
// constructed confirmation challenges qualify for level 4. Legacy missions have
// unknown help usage and cannot serve as final confirmation.
const FOURTH_CONFIRMATIONS=new Set(['pyr-ca2','pyr-ca3','alc-ca2','alc-ca3','sig-ca3','sig-ca5','pyt-ca2','pyt-ca3','tha-ca2','tha-ca3']);
for(const q of FOURTH_STRUCTURED)if(q.confirmation)FOURTH_CONFIRMATIONS.add(q.id);
FOURTH_CONFIRMATIONS.add('v6342-pyr-ra3');FOURTH_CONFIRMATIONS.add('v6342-pyr-ra4');
const FOURTH_UPSERT=`INSERT INTO validations(eleve_id,competence_id,niveau,nombre_exercices)
 WITH ranked AS (
 SELECT ev.*,ROW_NUMBER() OVER(PARTITION BY competence_id ORDER BY rowid DESC) AS rang,
 CASE WHEN nature='constructed' AND (question_code IN (${[...FOURTH_CONFIRMATIONS].map(k=>"'"+k+"'").join(',')}) OR question_code GLOB 'v66c-*' OR (jeu='brevet-competences' AND question_code GLOB 'r11c-*') OR (jeu='expeditions-competences' AND question_code GLOB 'r12c-*') OR (jeu='delta-competences' AND question_code GLOB 'r13c-*')) THEN 1 ELSE 0 END AS confirmation
 FROM rpm_competence_evidence ev WHERE eleve_id=? AND ${AUTH}
 ), stats AS (
 SELECT eleve_id,competence_id,COUNT(*) AS total,
 SUM(CASE WHEN rang<=3 THEN correcte ELSE 0 END) AS recent3,
 SUM(CASE WHEN rang<=5 THEN correcte ELSE 0 END) AS recent5,
 SUM(CASE WHEN rang BETWEEN 3 AND 7 THEN correcte ELSE 0 END) AS prior5,
 SUM(CASE WHEN rang<=2 AND confirmation=1 THEN correcte ELSE 0 END) AS final2,
 SUM(CASE WHEN rang<=5 AND nature='constructed' THEN correcte ELSE 0 END) AS built5,
 SUM(CASE WHEN rang BETWEEN 3 AND 7 AND nature='constructed' THEN correcte ELSE 0 END) AS priorBuilt
 FROM ranked GROUP BY eleve_id,competence_id
 )
 SELECT eleve_id,competence_id,CASE
 WHEN total>=7 AND final2=2 AND ((prior5>=4 AND priorBuilt>=2) OR EXISTS(SELECT 1 FROM validations v WHERE v.eleve_id=stats.eleve_id AND v.competence_id=stats.competence_id AND v.niveau>=3)) THEN 4
 WHEN total>=5 AND recent5>=4 AND built5>=2 THEN 3
 WHEN total>=3 AND recent3>=2 THEN 2 ELSE 1 END,total FROM stats WHERE 1
 ON CONFLICT(eleve_id,competence_id) DO UPDATE SET niveau=MAX(COALESCE(validations.niveau,0),excluded.niveau),nombre_exercices=MAX(COALESCE(validations.nombre_exercices,0),excluded.nombre_exercices),date_modification=CURRENT_TIMESTAMP
 WHERE excluded.niveau>COALESCE(validations.niveau,0) OR excluded.nombre_exercices>COALESCE(validations.nombre_exercices,0)`;
function fourthEvidence(env,s,game,id,skill,good,nature){
 return stmt(env,`INSERT OR IGNORE INTO rpm_competence_evidence(eleve_id,jeu,question_code,competence_id,correcte,nature) SELECT ?,?,?,c.id,?,? FROM competences c WHERE c.code=? AND ${AUTH}`,s.eleve_id,game,id,good?1:0,nature,skill,...authArgs(s));
}
async function fourthSync(env,s,kind,data,observed=null){
 const source=kind==='pyramides'?MINI.missions:MINI.alchemyMissions;
 const evidence=source.filter(m=>typeof data.first?.[m.id]==='boolean'&&(!observed||!observed.has(kind+':mission:'+m.id))).map(m=>fourthEvidence(env,s,kind,'mission:'+m.id,'CA',data.first[m.id],'constructed'));
 if(evidence.length)await env.DB.batch([...evidence,stmt(env,FOURTH_UPSERT,s.eleve_id,...authArgs(s))]);return evidence.length;
}
async function fourthStudent(req,env){const s=await student(req,env);if(s.changement_obligatoire||!s.classe.startsWith('4 '))fail(403,'Espace compétences réservé aux élèves de quatrième.');return s;}
function fourthEnabled(env,game){return Object.hasOwn(FOURTH_GAMES,game)&&(game!=='pyramides'||miniEnabled(env))&&(game!=='alchimiste'||alchemyEnabled(env));}
async function fourthStepsEnabled(env){
 return !!await stmt(env,"SELECT 1 AS ok FROM sqlite_master WHERE type='table' AND name='rpm_competence_steps'").first();
}
async function fourthReadEvidence(env,s,steps=false){
 const extra=steps?',st.details_json':'',join=steps?' LEFT JOIN rpm_competence_steps st ON st.eleve_id=ev.eleve_id AND st.jeu=ev.jeu AND st.question_code=ev.question_code':'';
 return (await stmt(env,'SELECT ev.jeu,ev.question_code,c.code,ev.correcte,ev.nature'+extra+' FROM rpm_competence_evidence ev JOIN competences c ON c.id=ev.competence_id'+join+' WHERE ev.eleve_id=? ORDER BY ev.rowid DESC',s.eleve_id).all()).results;
}
function fourthStepWrite(env,s,game,q,details){
 // The immediately preceding statement inserted the first whole-question observation.
 // SQLite changes() gates the sidecar write, so replays cannot rewrite even a missing sidecar.
 return stmt(env,`INSERT OR IGNORE INTO rpm_competence_steps(eleve_id,jeu,question_code,details_json) SELECT ?,?,?,? WHERE changes()=1 AND ${AUTH}`,s.eleve_id,game,q.id,JSON.stringify(details),...authArgs(s));
}
async function fourthContext(env,s){
 const pd=await miniRead(env,s,'pyramides'),ad=await miniRead(env,s,'alchimiste'),steps=await fourthStepsEnabled(env);let evidence=await fourthReadEvidence(env,s,steps);
 const observed=new Set(evidence.map(e=>e.jeu+':'+e.question_code));
 const p=await fourthSync(env,s,'pyramides',pd.data,observed),a=await fourthSync(env,s,'alchimiste',ad.data,observed);
 if(p||a)evidence=await fourthReadEvidence(env,s,steps);
 return {pd,ad,evidence,steps};
}
function fourthRecent(rows,level){
 const last=rows.slice(0,5),confirm=e=>e&&e.correcte===1&&e.nature==='constructed'&&(FOURTH_CONFIRMATIONS.has(e.question_code)||!!fourthGeneratedById(e.jeu,e.question_code)?.confirmation||(e.jeu==='brevet-competences'&&!!brevetSkillById(e.question_code)?.confirmation)||(e.jeu==='expeditions-competences'&&!!arcadeSkillById(e.question_code)?.confirmation)||(e.jeu==='delta-competences'&&!!deltaSkillById(e.question_code)?.confirmation));
 let streak=0;for(const e of rows.slice(0,2)){if(!confirm(e))break;streak++;}
 return {recentes:last.length,recentes_reussies:last.filter(e=>e.correcte===1).length,confirmations:level>=3?streak:0,consolider:level>=3&&last.length===5&&last.filter(e=>e.correcte===1).length<4};
}

// V68 — first coverage, then consolidate. Score distinct skills, not bank size.
function fourthUnseen(c){return c.niveau===0&&c.observees===0;}
function fourthPriority(c){
 if(fourthUnseen(c))return 1000;
 if(c.niveau>=4)return 0;
 return (4-c.niveau)*100+(c.consolider?30:0)+(c.recentes-c.recentes_reussies)*5;
}
function fourthRankGames(games,competences){
 const lookup=Object.fromEntries(competences.map(c=>[c.code,c]));
 const discovery=competences.some(fourthUnseen);
 return games.map(g=>{
  const targets=[...new Set(g.availableSkills)].filter(k=>lookup[k]&&(!discovery||fourthUnseen(lookup[k]))).sort((a,b)=>fourthPriority(lookup[b])-fourthPriority(lookup[a])||lookup[a].observees-lookup[b].observees);
  const score=targets.length?Math.max(...targets.map(k=>fourthPriority(lookup[k])))*10+targets.length:0;
  return {...g,prioritaires:targets,priority:score};
 }).sort((a,b)=>b.priority-a.priority||Number(a.completed)-Number(b.completed)||a.title.localeCompare(b.title,'fr'));
}
function fourthPick(game,competences,answered){
 const by=Object.fromEntries(competences.map(c=>[c.code,c])),levels=Object.fromEntries(competences.map(c=>[c.code,c.niveau]));
 return fourthCandidates(game,levels,answered).sort((a,b)=>fourthPriority(by[b.skill])-fourthPriority(by[a.skill])||by[a.skill].observees-by[b.skill].observees)[0];
}
const R07_NOTIONS={atelier:'aires',rive:'volumes',scribe:'pyramide-hauteur',sanctuaire:'conversion-volume',boutique:'relatifs-add',forge:'relatifs-mult',foret:'priorites',laboratoire:'priorites',golem:'priorites',secret:'relatifs-mult'};
function fourthNotionFor(e){const replay=/^r07:([a-z]+):[a-f0-9]{64}$/.exec(e.question_code);return (e.jeu==='brevet-competences'?brevetSkillById(e.question_code)?.notion:null)||(e.jeu==='delta-competences'?deltaSkillById(e.question_code)?.notion:null)||(e.jeu==='expeditions-competences'?arcadeSkillById(e.question_code)?.notion:null)||(replay&&R07_NOTIONS[replay[1]])||FOURTH_NOTIONS[e.question_code]?.[0]||fourthGeneratedById(e.jeu,e.question_code)?.notion||null;}
// Aggregate fields within a single exercise: a failed field is a signal, never proof of a diagnosis.
function fourthNotionObservations(e){
 const primary=fourthNotionFor(e);if(!primary)return [];
 const q=(e.jeu==='delta-competences'?deltaSkillById(e.question_code):e.jeu==='expeditions-competences'?arcadeSkillById(e.question_code):e.jeu==='brevet-competences'?brevetSkillById(e.question_code):null)||FOURTH_BANK[e.jeu]?.find(q=>q.id===e.question_code)||fourthGeneratedById(e.jeu,e.question_code);
 const d=typeof e.details_json==='string'?rpmParse(e.details_json):null;
 if(!q?.fields||!Array.isArray(d)||d.length!==q.fields.length||!d.every(x=>typeof x==='boolean')||Number(d.every(Boolean))!==e.correcte)return [{...e,notion:primary,precision:'exercice'}];
 const grouped=new Map();
 q.fields.forEach((f,i)=>grouped.set(f.notion,(grouped.get(f.notion)??true)&&d[i]));
 if(!grouped.has(primary)&&e.correcte===1)grouped.set(primary,true);
 return [...grouped].map(([notion,good])=>({...e,notion,correcte:Number(good),precision:'etape'}));
}
function fourthPlan(competences,games,evidence){
 const observed=competences.filter(c=>!fourthUnseen(c)).length,total=competences.length;
 const next=games.find(g=>g.priority>0),allMastered=competences.every(c=>c.niveau===4);
 const phase=observed<total?'decouverte':allMastered?'entretien':'consolidation';
 const latest=new Map();for(const e of evidence)for(const o of fourthNotionObservations(e))if(!latest.has(o.notion))latest.set(o.notion,o);
 const enabled=new Set(games.map(g=>g.id));
 const failed=[...latest.values()].filter(e=>e.correcte===0&&enabled.has(e.jeu)).sort((a,b)=>{
  const ca=competences.find(c=>c.code===a.code),cb=competences.find(c=>c.code===b.code);
  return fourthPriority(cb)-fourthPriority(ca);
 });
 let action=null;
 if(phase==='decouverte'){
  if(next)action={type:'validation',game:next.id,skill:next.prioritaires[0],reason:'Première observation d’une compétence.'};
  else action={type:'revision',game:null,notion:null,reason:'Aucun défi adapté disponible pour les compétences non observées.'};
 }else if(failed.length){
  const e=failed[0];action={type:'revision',game:e.jeu,skill:e.code,notion:e.notion,precision:e.precision,reason:e.precision==='etape'?'Une étape récente suggère une difficulté sur cette notion. Vérifie les prérequis.':'Dernier exercice sur cette notion non réussi. Vérifie les prérequis.'};
 }else if(next){
  action={type:'validation',game:next.id,skill:next.prioritaires[0],reason:'Renforcer la maîtrise ou confirmer les acquis.'};
 }else{
  const oldest=[...latest.values()].reverse().find(e=>enabled.has(e.jeu));
  action={type:'entretien',game:oldest?.jeu??null,notion:oldest?.notion??null,reason:allMastered?'Toutes les compétences sont au niveau 4 : entretiens tes connaissances.':'Continue à t’entraîner librement.'};
 }
 return {phase,observed,total,action};
}

async function fourthOverview(env,s,context=null){
 const {pd,ad,evidence,steps}=context?{...context,evidence:await fourthReadEvidence(env,s,context.steps)}:await fourthContext(env,s);
 const levels=(await stmt(env,"SELECT c.code,c.nom,COALESCE(v.niveau,0) AS niveau,COALESCE(v.nombre_exercices,0) AS nombre FROM competences c LEFT JOIN validations v ON v.competence_id=c.id AND v.eleve_id=? WHERE c.code IN ('CH','MO','RE','RA','CA','CO')",s.eleve_id).all()).results;
 if(levels.length!==6)fail(503,'Référentiel de compétences incomplet.');

 const map=Object.fromEntries(levels.map(v=>[v.code,v.niveau])),answered=new Set(evidence.map(e=>e.jeu+':'+e.question_code));
 const notions=new Map();for(const e of evidence)for(const o of fourthNotionObservations(e)){const id=o.notion,n=notions.get(id)||{id,observations:0,reussies:0,etapes:0};n.observations++;n.reussies+=Number(o.correcte===1);n.etapes+=Number(o.precision==='etape');notions.set(id,n);}
 const done={pyramides:MINI.missions.every(m=>pd.data.done?.includes(m.id)),alchimiste:MINI.alchemyMissions.slice(0,5).every(m=>ad.data.done?.includes(m.id))};
 const competences=Object.entries(FOURTH_SKILLS).map(([code,nom])=>{
  const rows=evidence.filter(e=>e.code===code),niveau=map[code]??0;
  return {code,nom,niveau,nombre:levels.find(x=>x.code===code)?.nombre??0,observees:rows.length,reussies:rows.filter(e=>e.correcte===1).length,...fourthRecent(rows,niveau)};
 });
 const games=Object.entries(FOURTH_GAMES).filter(([id])=>fourthEnabled(env,id)).map(([id,g])=>{
  const pending=fourthCandidates(id,map,answered),remaining=g.skills.filter(k=>(map[k]??0)<4);
  return {id,...g,remaining,pending:pending.length,renewable:pending.some(q=>q.id.startsWith('v66')),useful:pending.length,availableSkills:[...new Set(pending.map(q=>q.skill))],completed:!!done[id]};
 });
 const jeux=fourthRankGames(games,competences),parcours=fourthPlan(competences,jeux,evidence);
 return {competences,jeux,parcours,suiviEtapes:steps,notions:[...notions.values()],answered:[...answered]};
}

// V79: student-owned formative checkpoints. No raw answers, no grade.
const REMEDIATION_IDS=new Set(["addition","multiplication","division","decimaux","fractions","angle-droit","aires","carres","relatifs","priorites","proportions","pythagore","thales","volumes","litteral","trigo","entiers","complements","calcul-pose","produit-pose","division-euclidienne","decimal-position","decimal-comparer","decimal-produit","fraction-equivalente","fraction-add","fraction-mult","fraction-div","droite-graduee","relatifs-add","relatifs-mult","puissances","conversion-longueur","perimetre","aire-rectangle","aire-triangle","conversion-aire","triangles","paralleles","produit-en-croix","pourcentages","hypotenuse","pythagore-reciproque","pythagore-contraposee","thales-correspondance","thales-papillon","thales-reciproque","thales-contraposee","pyramide-vocabulaire","pyramide-patron","volume-prisme","conversion-volume","pyramide-hauteur","expression","distributivite","equation","double-distributivite","identites","trigo-cotes","scratch-sequence","scratch-boucles","comptage","dizaines","double-moitie","monnaie","temps","formes","quadrilateres","masse","contenance","arrondis","decimal-division","fraction-decimale","fraction-comparer","divisibilite","premiers","facteurs-premiers","pgcd","puissances-negatives","notation-scientifique","relatifs-comparer","angles","angles-triangle","inegalite-triangulaire","cercle","disque","symetrie-axiale","symetrie-centrale","reperage-plan","parallelogramme","cylindre","cone","sphere-boule","translations","rotations","homothetie","agrandissement-aires-volumes","vitesse","echelles","pourcentages-evolution","statistiques-effectif","moyenne","mediane","diagrammes","probabilites","evenement-contraire","probabilites-arbre","reduire","factoriser","produit-nul","fonctions","fonction-lineaire","fonction-affine","trigo-longueurs","trigo-angles","scratch-variables","tableur"]);
function remediationState(goal,state){
 if(!REMEDIATION_IDS.has(goal)||!state||typeof state!=='object'||Array.isArray(state)||state.version!==1||typeof state.guided!=='boolean'||!Array.isArray(state.events)||state.events.length>234||!state.events.every(x=>typeof x==='boolean')||!['start','transfer'].includes(state.stage)||Object.keys(state).sort().join(',')!=='events,guided,stage,version')return null;
 return {version:1,guided:state.guided,events:state.events,stage:state.stage};
}
async function remediationRoute(req,env,path,b){
 const s=await student(req,env);
 if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');
 const enabled=!!await stmt(env,"SELECT 1 AS ok FROM sqlite_master WHERE type='table' AND name='rpm_remediation_paths'").first();
 if(!enabled)return json({enabled:false});
 const scope=hex(await mac(env.COLLEGE_PEPPER,'remediation-v79|'+s.eleve_id+'|'+s.token_hash));
 if(path==='remediation'&&req.method==='GET'){
  const rows=(await stmt(env,`SELECT notion,etat_json,revision,date_modification FROM rpm_remediation_paths WHERE eleve_id=? AND ${AUTH} ORDER BY date_modification DESC,notion`,s.eleve_id,...authArgs(s)).all()).results;
  return json({enabled:true,scope,paths:rows.flatMap(row=>{const state=remediationState(row.notion,rpmParse(row.etat_json));return state?[{notion:row.notion,state,revision:row.revision}]:[];})});
 }
 if(path==='remediation/save'&&req.method==='POST'){
  if(typeof b.scope!=='string'||!eq(scope,b.scope))fail(403,'Session de sauvegarde expirée. Rouvre ton espace.');
  const state=remediationState(b.notion,b.state);
  if(!state||!Number.isSafeInteger(b.revision)||b.revision<0||b.revision>=2147483647)fail(400,'Parcours invalide.');
  await limit(env,'remediation:'+s.eleve_id,240,3600);
  let result;
  if(b.revision===0)result=await stmt(env,`INSERT OR IGNORE INTO rpm_remediation_paths(eleve_id,notion,etat_json,revision,date_modification) SELECT ?,?,?,1,CURRENT_TIMESTAMP WHERE ${AUTH}`,s.eleve_id,b.notion,JSON.stringify(state),...authArgs(s)).run();
  else result=await stmt(env,`UPDATE rpm_remediation_paths SET etat_json=?,revision=revision+1,date_modification=CURRENT_TIMESTAMP WHERE eleve_id=? AND notion=? AND revision=? AND ${AUTH}`,JSON.stringify(state),s.eleve_id,b.notion,b.revision,...authArgs(s)).run();
  if(result.meta.changes!==1)fail(409,'Parcours modifié ailleurs. Rouvre tes parcours.');
  return json({enabled:true,revision:b.revision+1});
 }
 fail(404,'Route inconnue.');
}

async function fourthRoute(req,env,path,b){
 const s=await fourthStudent(req,env);
 if(path==='competences'&&req.method==='GET'){const {answered,...view}=await fourthOverview(env,s);return json(view);}
 const game=req.method==='GET'?new URL(req.url).searchParams.get('jeu'):b.jeu;
 if(!fourthEnabled(env,game))fail(400,'Aventure non disponible.');
 if(path==='competences/defi'&&req.method==='GET'){
  const view=await fourthOverview(env,s),answered=new Set(view.answered);
  let q=fourthPick(game,view.competences,answered);if(game==='signes'&&new URL(req.url).searchParams.get('variante')==='1'&&q){const level=view.competences.find(c=>c.code===q.skill)?.niveau??0,start=level===3?FOURTH_NORMAL:0,end=level===3?FOURTH_VARIANTS:FOURTH_NORMAL;const pool=[];for(let n=start;n<end;n++){const v=fourthGenerated(game,q.skill,n);if(v&&!answered.has(game+':'+v.id))pool.push(v);}if(pool.length)q=pool[crypto.getRandomValues(new Uint32Array(1))[0]%pool.length];}
  const question=fourthPublic(q);if(q){question.ticket=await fourthTicket(env,s,game,q);question.item_detail=publicChallengeItem(game,q);}
  return json({question});
 }
 if(path==='competences/reponse'&&req.method==='POST'){
  await limit(env,'competences:'+s.eleve_id,100,3600);
  const generated=fourthGeneratedById(game,b.id),q=FOURTH_BANK[game].find(q=>q.id===b.id)||generated;
  
  const valid=v=>typeof v==='string'&&v.trim().length>0&&v.length<=180;
  if(!q|| (q.fields?(!Array.isArray(b.answer)||b.answer.length!==q.fields.length||!b.answer.every(valid)):!valid(b.answer)))fail(400,'Réponse invalide.');
  if(!await fourthTicketValid(env,s,game,q,b.ticket))fail(403,'Défi non délivré ou expiré. Recharge un défi.');
  const details=q.fields?q.fields.map((f,i)=>fourthFieldCorrect(f,b.answer[i])):null;
  const good=details?details.every(Boolean):q.choices?b.answer===q.answer:fourthFieldCorrect(q,b.answer);
  const context=await fourthContext(env,s);
  const result=await env.DB.batch([fourthEvidence(env,s,game,q.id,q.skill,good,q.nature),...(context.steps&&details?[fourthStepWrite(env,s,game,q,details)]:[]),stmt(env,FOURTH_UPSERT,s.eleve_id,...authArgs(s))]);
  if(result[0].meta.changes!==1)fail(409,'Défi déjà évalué ou session expirée.');
  const {answered,...view}=await fourthOverview(env,s,context);return json({correct:good,skill:q.skill,notion:q.notion,details,remediation:fourthReview(q,details,good),...view});
 }
 fail(404,'Route inconnue.');
}
// R14: read-only, class-scoped teacher dashboard. No answer text or account secrets.
const R14_TITLES={pyramides:'Le Secret des pyramides',alchimiste:'L’Alchimiste des nombres',dnb:'Les Gardiens du Temps',delta:'Delta',signes:'Logikron',pythagore:'Temple de Pythagore',thales:'Tour de Thalès',decimaux:'Planète Décimale',fractions:'Île des fractions',scratch:'Scratch — Code Rouge','brevet-verifie':'Les dix défis du Brevet'};
const R14_REVIEW={ 'relatifs-add':'relatifs','relatifs-mult':'relatifs','priorites':'priorites','fractions':'fractions','fraction-equivalente':'fractions','produit-en-croix':'proportions','proportions':'proportions','pythagore':'pythagore','pythagore-reciproque':'pythagore','pythagore-contraposee':'pythagore','hypotenuse':'pythagore','carres':'carres','thales':'thales','thales-reciproque':'thales','thales-contraposee':'thales','thales-papillon':'thales','thales-correspondance':'thales','volumes':'volumes','pyramide-hauteur':'volumes','conversion-volume':'volumes','aires':'aires','aire-rectangle':'aires','decimaux':'decimaux','droite-graduee':'decimaux','developper':'litteral','expression':'litteral','equation':'equation','trigo-longueurs':'trigo-longueurs','fonctions':'fonctions','scratch':'scratch-sequence'};
function r14Notions(rows){
 const groups=new Map();
 for(const e of rows)for(const o of fourthNotionObservations(e)){
  if(typeof o.notion!=='string')continue;
  const list=groups.get(o.notion)||[];list.push(o.correcte===1);groups.set(o.notion,list);
 }
 return [...groups].map(([id,list])=>{const recent=list.slice(0,5),success=recent.filter(Boolean).length;return {id,observations:list.length,recentes:recent.length,reussies:success,fragile:recent.length>=2&&success/recent.length<0.6,dernier_echec:!recent[0],remediation:R14_REVIEW[id]||null};}).sort((a,b)=>Number(b.fragile)-Number(a.fragile)||Number(b.dernier_echec)-Number(a.dernier_echec)||a.reussies/a.recentes-b.reussies/b.recentes);
}

// Detailed ledger: only known, server-corrected, constructed challenges.
// No expansion from family levels or from local / assisted formative saves.
const SUBSKILL_LABELS={
 CH:['Extraire les informations utiles d’un document','S’engager dans une démarche scientifique','Tester plusieurs pistes de résolution','Décomposer un problème en sous-problèmes'],
 MO:['Reconnaître un modèle mathématique','Traduire une situation réelle en langage mathématique','Comprendre et utiliser une simulation numérique ou géométrique','Valider ou invalider un modèle'],
 RE:['Choisir et mettre en relation des cadres adaptés','Produire et utiliser plusieurs représentations des nombres','Représenter des données statistiques','Utiliser, produire et mettre en relation des représentations de solides'],
 RA:['Résoudre des problèmes impliquant des grandeurs variées','Mener collectivement une investigation','Démontrer : utiliser un raisonnement logique et des règles établies','Fonder et défendre ses jugements sur des résultats établis'],
 CA:['Calculer avec des nombres rationnels, exactement ou approximativement','Contrôler la vraisemblance de ses résultats','Calculer en utilisant le langage algébrique'],
 CO:['Faire le lien entre langage naturel et langage algébrique','Expliquer sa démarche à l’oral ou à l’écrit','Vérifier la validité d’une information et distinguer objectif et subjectif']
};

const SUBSKILL_CODES=Object.entries(SUBSKILL_LABELS).flatMap(([family,list])=>list.map((nom,i)=>({code:family+(i+1),famille:family,nom})));

const ITEM_MANUAL=Object.freeze({
 CH2:{text:'Une feuille de papier pliée plusieurs fois semble doubler son épaisseur à chaque pli. Formule une conjecture, propose une expérience ou une simulation, relève les mesures et indique si elles soutiennent ta conjecture.',criteria:['Formule une question et une conjecture','Propose une démarche vérifiable','Relève des résultats et les interprète']},
 RA2:{text:'En groupe, trouvez plusieurs rectangles de périmètre 32 cm. Cherchez lequel a la plus grande aire, comparez vos méthodes, répartissez les tâches et présentez une conclusion commune.',criteria:['Participe aux recherches','Écoute et confronte les méthodes','Contribue à une conclusion collective']},
 CO2:{text:'Explique à un camarade, oralement ou par écrit, comment vérifier si un triangle de côtés 9, 12 et 15 cm est rectangle. Justifie chaque étape puis réponds à une question de ton camarade.',criteria:['Organise les étapes','Justifie les calculs et la propriété','Utilise un vocabulaire adapté']}
});
function itemQuestion(code,n){
 if(!SUBSKILL_CODES.some(s=>s.code===code)||Object.hasOwn(ITEM_MANUAL,code)||!Number.isInteger(n)||n<0||n>=128)return null;
 const k=n+3,j=2+n%7,h=3+n%5,odd=n%2===1, f=(label,answer)=>({label,answer});
 let text,fields,explain;
 switch(code){
 case 'CH1':
 text='Fiche d’un trajet : distance '+(k*j)+' km, durée '+j+' h, prix '+(k+5)+' €, '+h+' voyageurs. Relève uniquement les données nécessaires pour déterminer la vitesse moyenne.';
 fields=[f('Distance (km)',k*j),f('Durée (h)',j)];explain='La distance et la durée sont utiles ; ni le prix ni le nombre de voyageurs ne sont nécessaires.';break;
 case 'CH3':
 text='On cherche deux entiers positifs de somme '+(k+j)+' et de produit '+k*j+'. Teste les couples ('+(k-1)+' ; '+(j+1)+') et ('+k+' ; '+j+').';
 fields=[f('Produit du premier couple',(k-1)*(j+1)),f('Produit du second couple',k*j),f('Numéro d’un couple qui convient',((k-1)*(j+1)===k*j)?['1','2']:'2')];explain='Les deux sommes conviennent ; il faut aussi vérifier le produit.';break;
 case 'CH4':
 text='On peint '+j+' murs rectangulaires identiques de '+k+' m sur '+h+' m. Un litre couvre 6 m². Décompose le problème : aire d’un mur, aire totale, quantité minimale de pots d’un litre.';
 fields=[f('Aire d’un mur en m²',k*h),f('Aire totale en m²',j*k*h),f('Nombre minimal de pots',Math.ceil(j*k*h/6))];explain='Calcule une aire, multiplie par le nombre de murs, puis divise par 6 et arrondis au supérieur.';break;
 case 'MO1':
 text='Un tarif facture '+k+' € de forfait fixe et '+j+' € par heure. Parmi les modèles ax et ax+b, lequel convient ? Donne a et b.';
 fields=[f('Modèle (ax ou ax+b)','ax+b'),f('Coefficient a',j),f('Constante b',k)];explain='Le forfait fixe rend le modèle affine, non proportionnel.';break;
 case 'MO2':
 text='Un carnet coûte '+k+' € et un stylo '+j+' €. On achète x carnets et 2 stylos. Traduis le prix total par ax+b.';
 fields=[f('Coefficient a',k),f('Constante b',2*j)];explain='Le prix se modélise par '+k+'x + '+2*j+'.';break;
 case 'MO3':
 text='Simulation d’un robot : compteur initial '+k+'. À chaque tour, le programme ajoute '+j+' puis double le compteur. Simule deux tours.';
 fields=[f('Compteur après le premier tour',2*(k+j)),f('Compteur après le second tour',2*(2*(k+j)+j))];explain='Applique le même modèle de simulation à la valeur obtenue au tour précédent.';break;
 case 'MO4':
 text='Un modèle prévoit y = '+j+'x. Mesures : x = '+k+', y = '+(j*k+(odd?1:0))+' ; x = '+(k+1)+', y = '+j*(k+1)+'. Les mesures sont exactes. Vérifie le modèle sur les deux mesures.';
 fields=[f('Valeur prédite pour la première mesure',j*k),f('Valeur prédite pour la seconde',j*(k+1)),f('Le modèle convient-il aux deux mesures ? (oui/non)',odd?'non':'oui')];explain='Une seule mesure incompatible suffit à invalider ce modèle exact pour ces données.';break;
 case 'RE1':
 text='Un point A a pour coordonnées ('+k+' ; '+j+'). La translation déplace de '+h+' unités à gauche et de 2 vers le haut. Donne les coordonnées de son image.';
 fields=[f('Abscisse',k-h),f('Ordonnée',j+2)];explain='Le déplacement horizontal se traduit par une soustraction, le vertical par une addition.';break;
 case 'RE2':
 text='Écris '+k+','+j+' sous forme de fraction de dénominateur 10, puis donne sa décomposition en unités et dixièmes.';
 fields=[f('Numérateur de la fraction sur 10',10*k+j),f('Nombre d’unités',k),f('Nombre de dixièmes',j)];explain='Chaque dixième vaut 1/10.';break;
 case 'RE3':
 text='Un diagramme en bâtons représente '+(2*k)+' votes A, '+(2*j)+' votes B et '+(2*h)+' votes C. Une graduation verticale correspond à 2 votes. Donne les hauteurs des trois bâtons en graduations.';
 fields=[f('A',k),f('B',j),f('C',h)];explain='Divise chaque effectif par la valeur d’une graduation.';break;
 case 'RE4':
 text='Un pavé droit est formé de cubes unités : longueur '+k+', largeur '+j+', hauteur '+h+'. On dessine ses vues de dessus et de face (face de longueur × hauteur). Indique leurs dimensions.';
 fields=[f('Dessus : longueur',k),f('Dessus : largeur',j),f('Face : longueur',k),f('Face : hauteur',h)];explain='La vue de dessus montre longueur et largeur, celle de face longueur et hauteur.';break;
 case 'RA1':
 text='Un rectangle a une aire de '+(k*j)+' cm² et une largeur de '+j+' cm. On double sa longueur et on conserve sa largeur. Calcule la nouvelle aire et le nouveau périmètre.';
 fields=[f('Nouvelle aire en cm²',2*k*j),f('Nouveau périmètre en cm',2*(2*k+j))];explain='Retrouve la longueur initiale, double-la et utilise les deux formules.';break;
 case 'RA3':{
 const c=5*k+(odd?1:0),a=3*k,b=4*k;
 text='ABC : AB = '+a+' cm, AC = '+b+' cm, BC = '+c+' cm. Détermine si ABC est rectangle en A.';
 fields=[f('BC²',c*c),f('AB² + AC²',a*a+b*b),f('Propriété (réciproque ou contraposée)',odd?['contraposée','contraposée de Pythagore']:['réciproque','réciproque de Pythagore']),f('Rectangle en A ? (oui/non)',odd?'non':'oui')];explain='Compare les deux membres et utilise la propriété appropriée.';break;}
 case 'RA4':
 text='Deux élèves affirment que les offres A et B sont les moins chères pour '+k+' articles : A coûte '+j+' € par article, B coûte '+(j-1)+' € par article et '+(k+(odd?1:-1))+' € de frais fixes. Vérifie les deux coûts puis conclus.';
 fields=[f('Prix A en euros',k*j),f('Prix B en euros',k*j+(odd?1:-1)),f('Offre réellement moins chère (A/B)',odd?'A':'B')];explain='La comparaison des coûts établis permet de justifier le choix.';break;
 case 'CA1':
 text='Calcule (−'+k+') × '+j+' + '+h+'.';fields=[f('Résultat',-k*j+h)];explain='Le produit est prioritaire et négatif.';break;
 case 'CA2':
 text='Un élève annonce '+(k*j+(odd?10000:0))+' comme résultat de '+k+' × '+j+'. Encadre le produit entre les deux multiples de 10 consécutifs de la forme 10m × '+j+' (borne supérieure stricte).';
 fields=[f('Borne inférieure',Math.floor(k/10)*10*j),f('Borne supérieure',(Math.floor(k/10)+1)*10*j),f('Résultat annoncé dans cet intervalle ? (oui/non)',odd?'non':'oui')];explain='Un encadrement simple permet de contrôler l’ordre de grandeur.';break;
 case 'CA3':
 text='Développe et réduis '+j+'('+k+'x − '+h+') sous la forme ax+b.';
 fields=[f('a',j*k),f('b',-j*h)];explain='Distribue '+j+' à chacun des deux termes.';break;
 case 'CO1':
 text='Traduis en expression algébrique : le triple du nombre x augmenté de '+k+' (on ajoute '+k+' après avoir triplé). Écris sous la forme ax+b.';
 fields=[f('a',3),f('b',k)];explain='Le langage naturel se traduit par 3x + '+k+'.';break;
 case 'CO3':
 text='Un sondage interroge '+(k+j)+' personnes : '+k+' préfèrent A et '+j+' préfèrent B. Un article affirme « exactement '+(odd?k+1:k)+' personnes préfèrent A » puis « A est le meilleur choix ». Vérifie la donnée et distingue fait vérifiable et opinion.';
 fields=[f('Effectif réel de A',k),f('Première affirmation exacte ? (oui/non)',odd?'non':'oui'),f('La seconde affirmation est-elle un fait ou une opinion ?', 'opinion')];explain='Un effectif est vérifiable ; « meilleur » est un jugement sans critère explicite.';break;
 default:return null;
 }
 return {id:'item1-'+code+'-'+n,code,skill:code.slice(0,2),text,fields,explain,confirmation:n>=64};
}
function itemById(id){const m=/^item1-([A-Z]{2}[1-4])-(0|[1-9][0-9]{0,2})$/.exec(id||'');return m?itemQuestion(m[1],Number(m[2])):null;}

function subskillTarget(e){
 if(!e||e.nature!=='constructed'||![0,1].includes(e.correcte))return null;
 let q=null,code=null;
 if(e.jeu==='item-competences'){q=itemById(e.question_code);code=q?.code;}
 else if(e.jeu==='brevet-competences'){
  q=brevetSkillById(e.question_code);
  if(q?.skill==='CA')code=q.notion==='developper'?'CA3':'CA1';
  else if(q?.skill==='RA')code='RA3';
  else if(q?.skill==='MO')code='MO2';
 }else if(e.jeu==='delta-competences'){
  q=deltaSkillById(e.question_code);if(q)code='CA1';
 }else if(e.jeu==='expeditions-competences'){
  q=arcadeSkillById(e.question_code);
  code=q?({signes:'CA1',pythagore:'RA3',thales:'RA3',decimaux:'RE2',fractions:'CA1',scratch:'CH4'})[q.game]:null;
 }else if(Object.hasOwn(FOURTH_GAMES,e.jeu)){
  q=fourthGeneratedById(e.jeu,e.question_code);
  if(q){
   const game=e.jeu;
   if(q.skill==='CA')code='CA1';
   else if(q.skill==='RA')code=game==='pythagore'||game==='thales'?'RA3':'RA1';
   else if(q.skill==='MO')code='MO2';
   else if(q.skill==='CH')code='CH1';
   else if(q.skill==='RE')code=game==='pyramides'?'RE4':'RE1';
   // Short guided conclusion is not evidence of independent communication.
   else if(q.skill==='CO')code=null;
  }
 }
 if(!q||!code||q.skill!==e.code||!code.startsWith(e.code))return null;
 return {code,confirmation:q.confirmation===true};
}
// P14 — Public metadata must agree with the existing server evidence mapping.
// Never reveal a choice of theorem, expected answer, or confirmation result.
function publicChallengeItem(game,q){
 if(!q)return null;
 const target=subskillTarget({jeu:game,question_code:q.id,code:q.skill,nature:q.nature||'constructed',correcte:0});
 if(!target)return null;
 const item=SUBSKILL_CODES.find(s=>s.code===target.code);
 if(!item)return null;
 let objective=item.nom;
 if(game==='brevet-competences'){
  objective=q.skill==='RA'?'Comparer des résultats et justifier une conclusion géométrique.':q.skill==='CA'?(q.notion==='developper'?'Développer et réduire une expression.':'Additionner deux fractions.'):'Traduire la situation et déterminer la grandeur inconnue.';
 }else if(game==='delta-competences'){
  objective=['Additionner des relatifs.','Soustraire des relatifs.','Multiplier des relatifs.','Diviser des relatifs.','Calculer une variation composée.','Respecter les priorités opératoires.'][q.world];
 }else if(game==='expeditions-competences'){
  objective=({signes:'Calculer avec des relatifs.',pythagore:'Comparer les carrés des longueurs et justifier la conclusion.',thales:'Comparer des rapports et justifier la conclusion.',decimaux:'Passer entre différentes écritures décimales.',fractions:'Additionner et simplifier des fractions.',scratch:'Décomposer et construire un trajet.'})[q.game];
 }
 return {code:item.code,nom:item.nom,objectif:objective};
}
function detailedLedger(evidence){
 const buckets=new Map(),seen=new Set();let ignored=0;
 // Input is in descending database rowid order. Never double count a challenge.
 for(const e of evidence){
  const key=e.jeu+':'+e.question_code;
  if(seen.has(key))continue;seen.add(key);
  const target=subskillTarget(e);
  if(!target){ignored++;continue;}
  const rows=buckets.get(target.code)||[];
  rows.push({good:e.correcte===1,confirmation:target.confirmation});buckets.set(target.code,rows);
 }
 const count=(arr)=>arr.filter(r=>r.good).length;
 return {sous_competences:SUBSKILL_CODES.map(s=>{
  const list=buckets.get(s.code)||[],recent=list.slice(0,5),prior=list.slice(2,7);
  const final2=list.slice(0,2),confirmations=final2.findIndex(r=>!r.confirmation||!r.good);
  const streak=confirmations<0?final2.length:confirmations;
  const n=list.length;
  const niveau=n>=7&&streak===2&&count(prior)>=4?4:n>=5&&count(recent)>=4?3:n>=3&&count(list.slice(0,3))>=2?2:n?1:0;
  return {...s,niveau,observations:n,reussies:count(list),recentes:recent.length,recentes_reussies:count(recent),confirmations:streak,dernier_echec:n>0&&!list[0].good};
 }),non_attribuees:ignored,source:'indices-recents-serveur',indicatif:true};
}

async function itemTableReady(env){return !!await stmt(env,"SELECT 1 AS ok FROM sqlite_master WHERE type='table' AND name='rpm_item_evidence'").first();}
function mergeItemEvidence(old,items){
 return [...items,...old].sort((a,b)=>String(b.date_creation||'').localeCompare(String(a.date_creation||'')));
}
async function itemRows(env,studentId){
 if(!await itemTableReady(env))return [];
 return (await stmt(env,"SELECT 'item-competences' AS jeu,question_code,substr(item_code,1,2) AS code,correcte,'constructed' AS nature,date_creation FROM rpm_item_evidence WHERE eleve_id=? ORDER BY id DESC",studentId).all()).results;
}
async function detailedRows(env,s){
 const old=(await stmt(env,"SELECT ev.jeu,ev.question_code,c.code,ev.correcte,ev.nature,ev.date_creation FROM rpm_competence_evidence ev JOIN competences c ON c.id=ev.competence_id WHERE ev.eleve_id=? ORDER BY ev.rowid DESC",s.eleve_id).all()).results;
 return mergeItemEvidence(old,await itemRows(env,s.eleve_id));
}
async function itemChallengeRoute(req,env,path,b){
 const s=await student(req,env);if(s.changement_obligatoire||!/^([34]) /.test(s.classe))fail(403,'Défis réservés aux élèves de quatrième et troisième.');
 const code=req.method==='GET'?new URL(req.url).searchParams.get('item'):b.item;
 if(!SUBSKILL_CODES.some(x=>x.code===code))fail(400,'Item inconnu.');
 if(Object.hasOwn(ITEM_MANUAL,code)){
  if(req.method!=='GET')fail(400,'Cette activité nécessite une observation du professeur.');
  return json({manual:ITEM_MANUAL[code],item:code});
 }
 if(!await itemTableReady(env))fail(503,'Les défis détaillés attendent la migration 010.');
 const rows=await detailedRows(env,s),level=detailedLedger(rows).sous_competences.find(x=>x.code===code).niveau;
 if(path==='livret/defi'&&req.method==='GET'){
  if(level===4)return json({question:null,mastered:true});
  const seen=new Set(rows.filter(e=>e.jeu==='item-competences').map(e=>e.question_code));
  const start=level===3?64:0,end=level===3?128:64;
  const pool=Array.from({length:end-start},(_,i)=>itemQuestion(code,start+i)).filter(q=>!seen.has(q.id));
  const q=pool[crypto.getRandomValues(new Uint32Array(1))[0]%pool.length];
  if(!q)return json({question:null,mastered:false});
  return json({question:{id:q.id,item:code,text:q.text,fields:q.fields.map(({label})=>({label})),confirmation:q.confirmation,item_detail:publicChallengeItem('item-competences',q),ticket:await fourthTicket(env,s,'item-competences',q)}});
 }
 if(path==='livret/reponse'&&req.method==='POST'){
  await limit(env,'item-skills:'+s.eleve_id,100,3600);
  const q=itemById(b.id);
  if(!q||q.code!==code||!Array.isArray(b.answer)||b.answer.length!==q.fields.length||!b.answer.every(v=>typeof v==='string'&&v.trim()&&v.length<=180))fail(400,'Réponses invalides.');
  if(!await fourthTicketValid(env,s,'item-competences',q,b.ticket))fail(403,'Défi expiré ou non délivré.');
  if(level===4||q.confirmation!==(level===3))fail(409,'Le niveau a changé. Recharge un défi.');
  const details=q.fields.map((field,i)=>fourthFieldCorrect(field,b.answer[i])),good=details.every(Boolean);
  const result=await stmt(env,`INSERT OR IGNORE INTO rpm_item_evidence(eleve_id,item_code,question_code,correcte) SELECT ?,?,?,? WHERE ${AUTH}`,s.eleve_id,code,q.id,good?1:0,...authArgs(s)).run();
  if(result.meta.changes!==1)fail(409,'Défi déjà évalué ou session expirée.');
  return json({correct:good,details,explain:q.explain,livret:await studentDetailedLedger(env,s)});
 }
 fail(404,'Route inconnue.');
}


async function teacherItemsReady(env){return !!await stmt(env,"SELECT 1 AS ok FROM sqlite_master WHERE type='table' AND name='rpm_item_teacher'").first();}
function teacherItemOverlay(ledger,rows,{teacher=false,available=false}={}){
 const by=new Map();for(const r of rows)if(!by.has(r.item_code))by.set(r.item_code,r);
 return {...ledger,validation_professeur_disponible:available,sous_competences:ledger.sous_competences.map(s=>{
  const r=by.get(s.code);
  return {...s,niveau_automatique:s.niveau,niveau_professeur:r?.niveau??null,niveau_affiche:r?.niveau??s.niveau,source_niveau:r?.niveau!=null?'professeur':'indice-automatique',...(r?{date_observation:r.date_creation}:{}),...(teacher?{version_observation:r?.id??0,justification:r?.justification??null}:{})};
 })};
}
async function studentDetailedLedger(env,s,rows=null){
 const available=await teacherItemsReady(env);
 const decisions=available?(await stmt(env,'SELECT id,item_code,niveau,date_creation FROM rpm_item_teacher WHERE eleve_id=? ORDER BY id DESC',s.eleve_id).all()).results:[];
 return teacherItemOverlay(detailedLedger(rows??await detailedRows(env,s)),decisions,{available});
}
async function teacherItemRoute(req,env,b){
 const auth=await admin(req,env);
 if(!await teacherItemsReady(env))fail(503,'La validation professeur attend la migration 011.');
 const read=req.method==='GET',params=new URL(req.url).searchParams;
 const classe=read?Number(params.get('classe')):b.classe,identifiant=read?params.get('identifiant'):b.identifiant,item=read?params.get('item'):b.item;
 if(!Number.isSafeInteger(classe)||classe<1||!/^E\d{2}$/.test(identifiant||'')||!SUBSKILL_CODES.some(s=>s.code===item))fail(400,'Classe, élève ou item invalide.');
 const e=await stmt(env,'SELECT id FROM eleves WHERE classe_id=? AND identifiant=? AND actif=1',classe,identifiant).first();
 if(!e)fail(404,'Élève actif introuvable dans cette classe.');
 if(read){
  const events=(await stmt(env,'SELECT id,niveau,justification,date_creation FROM rpm_item_teacher WHERE eleve_id=? AND item_code=? ORDER BY id DESC LIMIT 20',e.id,item).all()).results;
  return json({item,events});
 }
 const niveau=b.niveau,version=b.version,reason=typeof b.justification==='string'?b.justification.trim():'';
 if(!(niveau===null||Number.isInteger(niveau)&&niveau>=0&&niveau<=4)||!Number.isSafeInteger(version)||version<0||reason.length<1||reason.length>500)fail(400,'Niveau, version ou justification invalide.');
 const result=await stmt(env,`INSERT INTO rpm_item_teacher(eleve_id,item_code,niveau,justification)
 SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM admin_sessions WHERE token_hash=? AND expiration>?)
 AND EXISTS(SELECT 1 FROM eleves WHERE id=? AND classe_id=? AND actif=1)
 AND COALESCE((SELECT MAX(id) FROM rpm_item_teacher WHERE eleve_id=? AND item_code=?),0)=?`,e.id,item,niveau,reason,auth.token_hash,now(),e.id,classe,e.id,item,version).run();
 if(result.meta.changes!==1)fail(409,'Observation modifiée ou session expirée. Actualise le suivi.');
 return json({ok:true});
}


async function itemVideosReady(env){return !!await stmt(env,"SELECT 1 AS ok FROM sqlite_master WHERE type='table' AND name='rpm_item_video'").first();}
function capsuleId(value){
 if(typeof value!=='string'||value.length>500)return null;
 const s=value.trim();if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;
 let u;try{u=new URL(s);}catch{return null;}
 if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
 let id=null;
 if(u.hostname==='youtu.be')id=/^\/([A-Za-z0-9_-]{11})\/?$/.exec(u.pathname)?.[1];
 else if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)){
  if(u.pathname==='/watch'&&u.searchParams.getAll('v').length===1)id=u.searchParams.get('v');
  else id=/^\/(?:shorts|embed)\/([A-Za-z0-9_-]{11})\/?$/.exec(u.pathname)?.[1];
 }
 return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;
}
async function itemVideoRoute(req,env,path,b){
 const available=await itemVideosReady(env);
 if(path==='livret/capsules'){
  const s=await student(req,env);if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');
  const item=new URL(req.url).searchParams.get('item');
  if(!SUBSKILL_CODES.some(x=>x.code===item))fail(400,'Item inconnu.');
  const rows=available?(await stmt(env,'SELECT video_id,title,checked_at FROM rpm_item_video WHERE item_code=? AND active=1 ORDER BY checked_at DESC,video_id',item).all()).results:[];
  return json({available,videos:rows.filter(r=>capsuleId(r.video_id)===r.video_id).map(r=>({id:r.video_id,title:r.title,url:'https://www.youtube.com/watch?v='+r.video_id,checkedAt:r.checked_at,source:'professeur'}))});
 }
 const auth=await admin(req,env);
 if(req.method==='GET'){
  const rows=available?(await stmt(env,'SELECT item_code,video_id,title,active,checked_at FROM rpm_item_video ORDER BY item_code,title,video_id').all()).results:[];
  return json({available,items:SUBSKILL_CODES,videos:rows});
 }
 if(!available)fail(503,'Le catalogue attend la migration 012.');
 const item=b.item,id=capsuleId(b.url),title=typeof b.title==='string'?b.title.trim():'';
 if(!SUBSKILL_CODES.some(x=>x.code===item)||!id||!['approve','remove'].includes(b.action))fail(400,'Item, vidéo ou action invalide.');
 if(b.action==='approve'&&(b.confirmed!==true||!title||title.length>200))fail(400,'Confirme avoir contrôlé le contenu et l’accès à cette capsule.');
 const gate='EXISTS(SELECT 1 FROM admin_sessions WHERE token_hash=? AND expiration>?)';
 const result=b.action==='approve'?await stmt(env,`INSERT INTO rpm_item_video(item_code,video_id,title,active,checked_at) SELECT ?,?,?,1,CURRENT_TIMESTAMP WHERE ${gate} ON CONFLICT(item_code,video_id) DO UPDATE SET title=excluded.title,active=1,checked_at=CURRENT_TIMESTAMP`,item,id,title,auth.token_hash,now()).run():await stmt(env,`UPDATE rpm_item_video SET active=0,checked_at=CURRENT_TIMESTAMP WHERE item_code=? AND video_id=? AND ${gate}`,item,id,auth.token_hash,now()).run();
 if(result.meta.changes!==1)fail(409,'Association introuvable ou session expirée.');
 return json({ok:true});
}

async function detailedLedgerRoute(req,env){
 const s=await student(req,env);
 if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');
 const available=await stmt(env,"SELECT 1 AS ok FROM sqlite_master WHERE type='table' AND name='rpm_competence_evidence'").first();
 if(!available)fail(503,'Le suivi détaillé attend la mise à jour de la base.');
 return json({...await studentDetailedLedger(env,s),defis_disponibles:await itemTableReady(env)});
}

async function teacherHistory(req,env){
 const id=Number(new URL(req.url).searchParams.get('classe'));if(!Number.isSafeInteger(id)||id<1)fail(400,'Classe invalide.');
 const cl=await stmt(env,'SELECT id,nom FROM classes WHERE id=?',id).first();if(!cl)fail(404,'Classe inconnue.');
 const students=(await stmt(env,'SELECT id,identifiant,actif FROM eleves WHERE classe_id=? ORDER BY identifiant',id).all()).results;
 const by=new Map(students.map(e=>[e.id,{identifiant:e.identifiant,actif:!!e.actif,competences:[],notions:[],jeux:[],notes:[]}]));
 const steps=await fourthStepsEnabled(env);
 const [levels,evidence,progress,notes]=await Promise.all([
 stmt(env,"SELECT e.id AS eleve_id,c.code,c.nom,COALESCE(v.niveau,0) niveau FROM eleves e CROSS JOIN competences c LEFT JOIN validations v ON v.eleve_id=e.id AND v.competence_id=c.id WHERE e.classe_id=? AND c.code IN ('CH','MO','RE','RA','CA','CO')",id).all(),
 stmt(env,"SELECT ev.eleve_id,ev.jeu,ev.question_code,c.code,ev.correcte,ev.nature,ev.date_creation"+(steps?",st.details_json":"")+" FROM rpm_competence_evidence ev JOIN eleves e ON e.id=ev.eleve_id JOIN competences c ON c.id=ev.competence_id"+(steps?" LEFT JOIN rpm_competence_steps st ON st.eleve_id=ev.eleve_id AND st.jeu=ev.jeu AND st.question_code=ev.question_code":"")+" WHERE e.classe_id=? ORDER BY ev.rowid DESC",id).all(),
 stmt(env,"SELECT p.eleve_id,j.code,p.sauvegarde_json,p.date_modification FROM progression p JOIN eleves e ON e.id=p.eleve_id JOIN missions m ON m.id=p.mission_id JOIN jeux j ON j.id=m.jeu_id WHERE e.classe_id=? AND (j.code IN ('rpm-pyramides','rpm-alchimiste','rpm-delta','astreon-rpm') OR j.code LIKE 'rpm-expedition-%')",id).all(),
 stmt(env,"SELECT n.eleve_id,n.id,n.note,n.statut,j.code,j.titre FROM notes n JOIN eleves e ON e.id=n.eleve_id JOIN missions m ON m.id=n.mission_id JOIN jeux j ON j.id=m.jeu_id WHERE e.classe_id=? ORDER BY n.id DESC",id).all()
 ]);
 const grouped=new Map();for(const e of evidence.results){if(!grouped.has(e.eleve_id))grouped.set(e.eleve_id,[]);grouped.get(e.eleve_id).push(e);}
 for(const l of levels.results){const e=by.get(l.eleve_id);if(!e)continue;const rows=(grouped.get(l.eleve_id)||[]).filter(r=>r.code===l.code);e.competences.push({code:l.code,nom:l.nom,niveau:l.niveau,observations:rows.length,...fourthRecent(rows,l.niveau)});}
 const itemGroup=new Map();if(await itemTableReady(env)){const rows=(await stmt(env,"SELECT ev.eleve_id,'item-competences' AS jeu,ev.question_code,substr(ev.item_code,1,2) AS code,ev.correcte,'constructed' AS nature,ev.date_creation FROM rpm_item_evidence ev JOIN eleves e ON e.id=ev.eleve_id WHERE e.classe_id=? ORDER BY ev.id DESC",id).all()).results;for(const row of rows){if(!itemGroup.has(row.eleve_id))itemGroup.set(row.eleve_id,[]);itemGroup.get(row.eleve_id).push(row);}}
 const teacherAvailable=await teacherItemsReady(env),teacherGroup=new Map();
 if(teacherAvailable){const decisions=(await stmt(env,"SELECT t.id,t.eleve_id,t.item_code,t.niveau,t.justification,t.date_creation FROM rpm_item_teacher t JOIN eleves e ON e.id=t.eleve_id WHERE e.classe_id=? AND t.id=(SELECT MAX(x.id) FROM rpm_item_teacher x WHERE x.eleve_id=t.eleve_id AND x.item_code=t.item_code) ORDER BY t.id DESC",id).all()).results;for(const row of decisions){if(!teacherGroup.has(row.eleve_id))teacherGroup.set(row.eleve_id,[]);teacherGroup.get(row.eleve_id).push(row);}}
 for(const [key,e] of by){const rows=grouped.get(key)||[];e.notions=r14Notions(rows);e.livret_detaille=teacherItemOverlay(detailedLedger(mergeItemEvidence(rows,itemGroup.get(key)||[])),teacherGroup.get(key)||[],{teacher:true,available:teacherAvailable});}
 for(const p of progress.results){const e=by.get(p.eleve_id),g=rpmParse(p.sauvegarde_json)||{};if(!e)continue;let report,source='serveur-formatif';
  if(p.code==='rpm-pyramides'||p.code==='rpm-alchimiste')report=replayBilans(p.code.slice(4),g);
  else if(p.code==='rpm-delta'){report=r09Delta(g.progress);source='jeu-formatif';}
  else if(p.code==='astreon-rpm'){report=r09Dnb(g);source='jeu-formatif';}
  else if(p.code.startsWith('rpm-expedition-')){const k=p.code.slice(15);if(Object.hasOwn(ARCADE_R12.games,k))report=arcadeReport(k,g);}
  if(report)e.jeux.push({...report,titre:R14_TITLES[report.game]||report.game,source,date:p.date_modification});
 }
 for(const n of notes.results){const e=by.get(n.eleve_id);if(!e)continue;e.notes.push({id:n.id,jeu:n.code,titre:R14_TITLES[n.code]||n.titre,complete:n.statut==='terminee',score:n.statut==='terminee'&&Number.isFinite(n.note)?n.note:null,source:'evaluation-serveur'});}
 return json({classe:cl.nom,eleves:[...by.values()]});
}

async function fourthTeacher(req,env){
 const id=Number(new URL(req.url).searchParams.get('classe'));if(!Number.isSafeInteger(id)||id<1)fail(400,'Classe invalide.');
 const rows=(await stmt(env,`SELECT e.identifiant,c.code,COALESCE(v.niveau,0) niveau,COALESCE(v.nombre_exercices,0) nombre FROM eleves e JOIN classes cl ON cl.id=e.classe_id CROSS JOIN competences c LEFT JOIN validations v ON v.eleve_id=e.id AND v.competence_id=c.id WHERE e.classe_id=? AND e.actif=1 AND cl.nom LIKE '4 %' AND c.code IN ('CH','MO','RE','RA','CA','CO') ORDER BY e.identifiant,c.code`,id).all()).results;
 return json({eleves:rows});
}

// R07: report the server-corrected attempts without exposing solutions or altering notes.
function replayBilans(kind,g){
 const missions=(kind==='pyramides'?MINI.missions:MINI.alchemyMissions.slice(0,5)),count=missions.length,keys=new Set(missions.flatMap(m=>Array.from({length:5},(_,i)=>m.id+':'+i)));
 const result=(attempt,active=false)=>{const done=missions.filter(m=>attempt.done?.includes(m.id)).length;const values=Object.entries(attempt.firstQuestions||{}).filter(([k,v])=>keys.has(k)&&typeof v==='boolean');const finished=done===count;return {id:attempt.id||null,complete:finished,active,answered:values.length,total:keys.size,score:finished?20*values.filter(([,v])=>v).length/keys.size:null};};
 const originalDone=missions.every(m=>g.done?.includes(m.id)&&typeof g.first?.[m.id]==='boolean');
 const original=originalDone?{id:'original',complete:true,active:false,answered:count,total:count,score:20*missions.filter(m=>g.first[m.id]).length/count}:null;
 return {game:kind,original,attempts:[...(Array.isArray(g.replayHistory)?g.replayHistory:[]).map(h=>result(h)),...(g.replay?[result(g.replay,true)]:[])]};
}
// R09 — private formative history, distinct from server-verified validation evidence.
const R09_WEIGHTS={pyth:[1,1,1],thales:[1,1,1],trig:[1,1,1,1],distrib:[1,1,1],fraction:[2,2],identity:[1,1,1]};
function r09Final(f){
 if(!f||f.format!=='mixed-v53'||!Number.isInteger(f.stage)||f.stage<0||f.stage>6)return null;
 let answered=0,score=0;
 for(const [id,w] of Object.entries(R09_WEIGHTS)){const a=f.first?.[id];if(!Array.isArray(a)||a.length!==w.length||!a.every(x=>typeof x==='boolean'))continue;answered++;score+=w.reduce((n,p,i)=>n+(a[i]?p:0),0);}
 const complete=f.stage===6&&f.defeated===true&&answered===6;
 return {answered,total:6,complete,score:complete?score:null};
}
function r09Archive(rows){
 return (Array.isArray(rows)?rows:[]).filter(h=>h&&Number.isSafeInteger(h.seed)&&Number.isInteger(h.points)&&h.points>=0&&h.points<=20).map(h=>({complete:true,answered:6,total:6,score:h.points}));
}
function r09Dnb(state){
 const read=k=>rpmParse(state[k]?.v),campaign=read('astreon-campaign-replay-r04'),replay=read('astreon-vesper-replay-r04');
 const original=r09Final(read('astreon-vesper-v30')),attempts=r09Archive(campaign?.history),finals=r09Archive(replay?.history);
 const latest=r09Final(rpmParse(campaign?.state?.['astreon-vesper-v30']));if(latest)attempts.push({...latest,active:campaign.active===true});
 const extra=r09Final(replay?.active);if(extra)finals.push({...extra,active:true});
 const nested=rpmParse(campaign?.state?.['astreon-vesper-replay-r04']);
 finals.push(...r09Archive(nested?.history));const nestedFinal=r09Final(nested?.active);if(nestedFinal)finals.push({...nestedFinal,active:campaign.active===true});
 return {game:'dnb',verified:false,fragments:rpmSummary(state).fragments,original,attempts,finals};
}
function r09Delta(progress){
 const records=progress?.records||{},worlds=[];
 const count=v=>Number.isSafeInteger(v)&&v>=0&&v<=100000000?v:0;
 for(let world=0;world<6;world++)for(let level=0;level<3;level++){
  const r=records[world]?.[level];if(!r||!Number.isInteger(r.stars)||r.stars<1||r.stars>3)continue;
  const answered=count(r.answered),correct=count(r.correct);
  worlds.push({world,level,stars:r.stars,answered,correct:Math.min(answered,correct)});
 }
 return {game:'delta',verified:false,worlds,completedWorlds:new Set(worlds.map(w=>w.world)).size};
}
// R12 frozen copy of arcade rules and generators. Server is the authority for account attempts.
const ARCADE_R12=(()=>{
/* R05: prefer new exercises, then the least recently seen.
 * Fingerprints exclude option order; repetition is explicit when the pool is exhausted. */
function selectFresh(generate,fingerprint,history=[],used=[],limit=64){
 const recent=new Map(history.map((k,i)=>[k,i])),current=new Set(used);
 let best=null,bestCost=Infinity;
 for(let i=0;i<limit;i++){
  const question=generate(),key=fingerprint(question);
  const cost=(current.has(key)?1000000:0)+(recent.has(key)?recent.get(key)+1:0);
  if(cost<bestCost){best={question,key,repeated:cost>0};bestCost=cost;}
  if(cost===0)break;
 }
 return best;
}
function normalizedText(value){return String(value??'').normalize('NFC').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();}

const games={
 signes:{title:'Les Royaumes de Logikron',tag:'4e · RÈGLES DE SIGNES',story:'Les trois portes de la faille ont perdu leur polarité. Oriente les cristaux pour rétablir l’équilibre.',accent:'#e5b46d',reward:'Cape de la faille',item:'cape-faille',stages:[{name:'Porte de braise',prompt:'Le cristal doit porter le signe du produit (−7) × (+4).',type:'sign',answer:'−',help:'Un produit de deux nombres de signes contraires est négatif.'},{name:'Porte de givre',prompt:'Choisis le signe du produit (−3) × (−8) × (+2).',type:'sign',answer:'+',help:'Deux facteurs négatifs donnent un produit positif.'},{name:'Faille de Logikron',prompt:'Choisis le signe du produit (−2) × (−5) × (−7).',type:'sign',answer:'−',help:'Un nombre impair de facteurs négatifs donne un produit négatif.'}]},
 pythagore:{title:'Le Temple de Pythagore',tag:'4e / 3e · TRIANGLE RECTANGLE',story:'Trois ponts sont effondrés. Choisis les poutres qui permettent de traverser le canyon.',accent:'#f2ce90',reward:'Diadème du bâtisseur',item:'diademe-batisseur',stages:[{name:'Pont de pierre',prompt:'ABC est rectangle en A. AB = 6 m et AC = 8 m. Quelle longueur doit avoir la poutre BC ?',type:'bridge',a:6,b:8,opts:[9,10,12,14],answer:10,help:'BC² = 6² + 8² = 100 ; BC = 10 m.'},{name:'Passerelle suspendue',prompt:'ABC est rectangle en A. AB = 5 m et AC = 12 m. Quelle longueur doit avoir la poutre BC ?',type:'bridge',a:5,b:12,opts:[13,15,17,7],answer:13,help:'5² + 12² = 169, donc la longueur est 13 m.'},{name:'Porte du sanctuaire',prompt:'ABC est rectangle en A. AB = 9 m et AC = 12 m. Calcule la longueur BC de la dernière poutre.',type:'bridge',a:9,b:12,opts:[15,18,21,3],answer:15,help:'9² + 12² = 225 = 15².'}]},
 thales:{title:'La Tour de Thalès',tag:'4e / 3e · PROPORTIONNALITÉ',story:'Reconstruis les étages de l’observatoire. Ajuste les modèles réduits pour que les traverses restent parallèles.',accent:'#86d9db',reward:'Cristal des proportions',item:'cristal-proportions',stages:[{name:'Premier étage',prompt:'Dans le triangle ABC, M appartient à [AB] et N appartient à [AC]. AM = 3, AB = 9 et AC = 12. Règle AN pour que (MN) soit parallèle à (BC).',type:'scale',am:3,ab:9,ac:12,answer:4,help:'AN / 12 = 3 / 9 ; AN = 4.'},{name:'Observatoire',prompt:'Dans le triangle ABC, M appartient à [AB] et N appartient à [AC]. AM = 4, AB = 10 et AC = 15. Règle AN pour que (MN) soit parallèle à (BC).',type:'scale',am:4,ab:10,ac:15,answer:6,help:'AN = 15 × 4 ÷ 10 = 6.'},{name:'Sommet',prompt:'Dans le triangle ABC, M appartient à [AB] et N appartient à [AC]. AM = 6, AB = 8 et AC = 12. Quelle longueur AN permet d’obtenir (MN) parallèle à (BC) ?',type:'scale',am:6,ab:8,ac:12,answer:9,help:'AN = 12 × 6 ÷ 8 = 9.'}]},
 decimaux:{title:'Planète Décimale',tag:'6e · NOMBRES DÉCIMAUX',story:'Ton vaisseau dérive. Atterris sur les bonnes coordonnées puis répare ses balises de navigation.',accent:'#9dddfb',reward:'Cape des étoiles',item:'cape-etoiles',stages:[{name:'Balise Alpha',prompt:'Le signal se trouve à 2,3. Positionne le vaisseau sur la graduation.',type:'line',start:2,step:.1,answer:2.3,help:'2,3 correspond à 2 unités et 3 dixièmes.'},{name:'Champ d’astéroïdes',prompt:'Atteins 4,07 sans confondre dixièmes et centièmes.',type:'line',start:4,step:.01,answer:4.07,help:'0,07 représente sept centièmes.'},{name:'Station orbitale',prompt:'Calcule 1,2 + 0,35 puis positionne le vaisseau sur la graduation correspondant au résultat.',type:'line',start:1.5,step:.01,answer:1.55,help:'1,20 + 0,35 = 1,55.'}]},
 fractions:{title:'L’Île des fractions',tag:'5e · FRACTIONS',story:'Le coffre des marées s’ouvre uniquement si tu partages les provisions à parts égales. Prépare le chargement du navire.',accent:'#f5ca74',reward:'Cristal du navigateur',item:'cristal-navigateur',stages:[{name:'Quai des pirates',prompt:'Charge les 3/4 des 12 caisses dans le bateau. Sélectionne les caisses.',type:'cargo',total:12,answer:9,help:'12 ÷ 4 × 3 = 9 caisses.'},{name:'Lagune des vivres',prompt:'Charge 2/3 des 15 caisses de provisions.',type:'cargo',total:15,answer:10,help:'15 ÷ 3 × 2 = 10.'},{name:'Coffre des marées',prompt:'Réserve 1/2 puis 1/4 des 16 caisses (les deux lots sont distincts). Combien en tout ?',type:'cargo',total:16,answer:12,help:'8 + 4 = 12 caisses, soit 3/4 du total.'}]},
 scratch:{title:'Scratch — Code Rouge',tag:'3e · ALGORITHMIQUE',story:'Un robot de maintenance est bloqué dans une base. Écris une suite d’instructions pour atteindre chaque terminal sans heurter les murs.',accent:'#edacff',reward:'Diadème cybernétique',item:'diademe-cyber',stages:[{name:'Sas de sécurité',prompt:'Programme le robot pour atteindre l’étoile. Les murs sont infranchissables.',type:'robot',start:[0,4],goal:[3,2],walls:[[1,3],[2,3],[4,2]],help:'Avance vers la droite trois fois, puis remonte deux cases.'},{name:'Salle des serveurs',prompt:'Contourne le mur vertical. Construis ton programme avant de le lancer.',type:'robot',start:[0,4],goal:[4,0],walls:[[2,1],[2,2],[2,3],[2,4]],help:'Remonte jusqu’à la ligne du haut avant de traverser.'},{name:'Noyau central',prompt:'Atteins le dernier terminal. Tu peux effacer une instruction ou recommencer.',type:'robot',start:[0,4],goal:[4,1],walls:[[1,4],[1,3],[3,2],[3,1],[2,1]],help:'Remonte quatre cases jusqu’à la ligne 0, traverse de quatre cases vers la droite, puis descends d’une case.'}]}
};
const rewardIds=Object.values(games).map(g=>g.item);
function executeRobot(stage,commands){let [x,y]=stage.start;let path=[[x,y]];for(let v of commands){const d={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]}[v];if(!d)return {ok:false,path};x+=d[0];y+=d[1];if(x<0||x>4||y<0||y>4||stage.walls.some(([a,b])=>a===x&&b===y))return {ok:false,path};path.push([x,y]);}return {ok:x===stage.goal[0]&&y===stage.goal[1],path};}

function practiceStage(s, rng=Math.random){
 const n=(a,b)=>a+Math.floor(rng()*(b-a+1));const signed=()=>n(1,9)*(n(0,1)?1:-1);let p={...s,name:'Atelier d’entraînement'};
 if(s.type==='sign'){const a=signed(),b=signed(),c=signed();let values=[a,b,c];p.prompt='Choisis le signe du produit '+values.map(v=>'('+String(v).replace('-', '−')+')').join(' × ')+'.';p.answer=a*b*c<0?'−':'+';p.help='Compte les facteurs négatifs : '+values.filter(v=>v<0).length+'. Si leur nombre est pair, le produit est positif ; sinon il est négatif.';}
 if(s.type==='bridge'){const trip=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][n(0,3)];let f=n(1,3);p.a=trip[0]*f;p.b=trip[1]*f;p.answer=trip[2]*f;p.opts=[p.answer-1,p.answer+2,p.answer,p.answer+4].sort((a,b)=>a-b);p.prompt='Deux côtés de l’angle droit mesurent '+p.a+' m et '+p.b+' m. Choisis l’hypoténuse.';p.help=p.a+'² + '+p.b+'² = '+p.answer**2+' ; la racine carrée est '+p.answer+'.';}
 if(s.type==='scale'){let d=n(2,5),k=n(2,5),l=n(2,4);p.ab=d*k;p.am=k;p.ac=d*l;p.answer=l;p.prompt='Dans le triangle ABC, M appartient à [AB] et N appartient à [AC]. AM = '+p.am+', AB = '+p.ab+', AC = '+p.ac+'. Règle AN pour obtenir (MN) parallèle à (BC).';p.help='AN = AC × AM ÷ AB = '+l+'.';}
 if(s.type==='line'){p.start=n(0,8);p.step=n(0,1)?0.1:0.01;p.answer=+(p.start+n(1,9)*p.step).toFixed(2);p.prompt='Place le vaisseau sur '+p.answer.toLocaleString('fr-FR')+'.';p.help='Les graduations progressent de '+p.step.toLocaleString('fr-FR')+' en '+p.step.toLocaleString('fr-FR')+'.';}
 if(s.type==='cargo'){let d=n(2,4),m=n(2,4),a=n(1,d-1);p.total=d*m;p.answer=a*m;p.prompt='Charge '+a+'/'+d+' des '+p.total+' caisses.';p.help=p.total+' ÷ '+d+' × '+a+' = '+p.answer+' caisses.';}
 if(s.type==='robot'){p.start=[4-s.start[0],s.start[1]];p.goal=[4-s.goal[0],s.goal[1]];p.walls=s.walls.map(([x,y])=>[4-x,y]);p.prompt='Le plan de la salle est inversé. Programme un trajet jusqu’à l’étoile.';p.help='Repère un chemin sans mur, puis traduis chaque déplacement en instruction. Tu peux modifier et relancer ton programme.';}
 return p;
}

/* R01 — varied formative questions, immutable during an attempt.
 * Keep type/skill/mission identity; never alter the original bank or school mastery. */


const fr=x=>String(x).replace('.',',').replace('-','−');
const fmt=x=>'('+fr(x)+')';
// Exact integer triples, limited to three-digit lengths and small multipliers.
const TRIPLES=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[12,35,37],[20,21,29],[11,60,61],[28,45,53],[33,56,65],[16,63,65],[13,84,85],[36,77,85],[39,80,89],[48,55,73],[65,72,97]];
function triple(n){const [a,b,c]=TRIPLES[n(0,TRIPLES.length-1)],k=n(1,Math.min(4,Math.floor(160/c)));return n(0,1)?[a*k,b*k,c*k]:[b*k,a*k,c*k];}
function variantQuestion(id,stage,index,base,rng=Math.random){
 const n=(a,b)=>a+Math.floor(rng()*(b-a+1)),signed=()=>n(2,12)*(n(0,1)?1:-1);
 const randomLabels=count=>{const pool=[...'ABCDEFGHJKLMNPQRSTUVWXYZ'];return Array.from({length:count},()=>pool.splice(n(0,pool.length-1),1)[0]);};
 let q={...base};const set=(prompt,answer,help)=>Object.assign(q,{prompt,answer:Object.is(answer,-0)?0:answer,help});
 if(base.type==='robot'){
  const rot=n(0,3),mirror=n(0,1),point=([x,y])=>{if(mirror)x=4-x;for(let i=0;i<rot;i++)[x,y]=[4-y,x];return [x,y]};
  q.start=point(base.start);q.goal=point(base.goal);q.walls=base.walls.map(point);
  // Move obstacles while preserving a playable grid and an appropriate path length.
  const key=p=>p.join(','),distance=(start,goal,walls)=>{
   const blocked=new Set(walls.map(key)),seen=new Set([key(start)]),queue=[[start,0]];
   for(let j=0;j<queue.length;j++){const [[x,y],d]=queue[j];if(x===goal[0]&&y===goal[1])return d;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const p=[x+dx,y+dy],k=key(p);if(p.every(v=>v>=0&&v<=4)&&!blocked.has(k)&&!seen.has(k)){seen.add(k);queue.push([p,d+1]);}}
   }return Infinity;
  };
  const expected=distance(q.start,q.goal,q.walls);
  for(let tries=0;tries<24;tries++){const cells=Array.from({length:25},(_,i)=>[i%5,Math.floor(i/5)]).filter(p=>key(p)!==key(q.start)&&key(p)!==key(q.goal));
   const walls=[];while(walls.length<base.walls.length&&cells.length)walls.push(cells.splice(n(0,cells.length-1),1)[0]);
   const length=distance(q.start,q.goal,walls);
   if(Number.isFinite(length)&&Math.abs(length-expected)<=2){q.walls=walls;break;}
  }

  q.prompt='Programme un trajet jusqu’au terminal sur cette grille.';q.help='Repère un chemin sans mur puis traduis chaque déplacement en instruction.';
 }else if(base.type==='bridge'||base.type==='scale'||base.type==='cargo'||base.type==='line'||base.type==='sign'){
  q={...base,...practiceStage(base,rng),name:base.name};
  if(base.type==='bridge'){const [a,b,h]=triple(n);q.a=a;q.b=b;q.opts=[h-1,h+2,h,h+4];set('Deux côtés de l’angle droit mesurent '+a+' m et '+b+' m. Choisis l’hypoténuse.',h,a+'² + '+b+'² = '+h*h+'.');}
  if(base.type==='cargo'){const d=n(2,8),m=n(2,Math.floor(36/d)),a=n(1,d-1);q.total=d*m;set('Charge '+a+'/'+d+' des '+q.total+' caisses.',a*m,q.total+' ÷ '+d+' × '+a+' = '+a*m+' caisses.');}
  if(base.type==='sign'){
   // QP05: preserve the increasing number of factors at each original slot.
   const count=stage===0?2:stage===1?(index===0?3:index===1?4:3):(index===0?3:5);
   const values=Array.from({length:count},signed);
   if(stage===1&&index===4)values[n(0,count-1)]=0;
   const negatives=values.filter(v=>v<0).length,zero=values.includes(0);
   set('Quel est le signe de '+values.map(fmt).join(' × ')+' ?',zero?'0':negatives%2?'−':'+',
    zero?'Un facteur est nul : le produit est nul, quel que soit le signe des autres facteurs.':
    'Le produit contient '+negatives+' facteur(s) négatif(s). '+(negatives%2?'Ce nombre est impair : le produit est négatif.':'Ce nombre est pair : le produit est positif.'));
  }
 }else if(id==='signes'){
  if(base.type==='number'){
   const a=signed(),b=signed(),c=n(2,9);
   if(stage===2&&index===2)set('Calcule '+fmt(a*b)+' ÷ '+fmt(b)+'.',a,'Les nombres sont de '+((a*b>0)===(b>0)?'même signe : quotient positif.':'signes contraires : quotient négatif.')+' '+Math.abs(a*b)+' ÷ '+Math.abs(b)+' = '+Math.abs(a)+'. Donc '+fmt(a*b)+' ÷ '+fmt(b)+' = '+fr(a)+'.');
   else if(stage===2&&index===3){let d=n(1,9),e=n(1,9);const diff=d-e;set('Calcule '+fmt(a)+' × ('+d+' − '+e+').',a*diff,'Calcule d’abord la parenthèse : '+d+' − '+e+' = '+fr(diff)+'. Puis '+fmt(a)+' × '+fmt(diff)+' = '+fr(a*diff)+'.');}
   else if(stage===0&&index===3){const d=n(2,9);set('La température baisse de '+d+' °C chaque heure pendant '+c+' heures. Quelle est la variation totale ?',-d*c,c+' × '+fmt(-d)+' = '+fr(-d*c)+'.');}
   else if(stage===1&&index===3){const third=signed();set('Calcule '+fmt(a)+' × '+fmt(b)+' × '+fmt(third)+'.',a*b*third,'Calcule d’abord '+fmt(a)+' × '+fmt(b)+' = '+fr(a*b)+'. Puis '+fmt(a*b)+' × '+fmt(third)+' = '+fr(a*b*third)+'.');}
   else set('Calcule '+fmt(a)+' × '+fmt(b)+'.',a*b,'Les deux facteurs sont de '+((a>0)===(b>0)?'même signe : produit positif.':'signes contraires : produit négatif.')+' '+Math.abs(a)+' × '+Math.abs(b)+' = '+Math.abs(a*b)+'. Donc le produit vaut '+fr(a*b)+'.');
  }else if(index===4&&stage===0){const a=n(2,12),b=n(2,12);q.opts=[fmt(-a)+' × '+fmt(-b),a+' × '+b,fmt(-a)+' × '+b];set('Quel produit est négatif ?',q.opts[2],'Un seul facteur négatif donne un produit négatif.');}
  else if(index===4&&stage===2){const a=n(2,8),b=n(a,12);set('Un produit non nul de '+b+' facteurs dont '+a+' sont négatifs est…',a%2?'négatif':'positif','La parité du nombre de facteurs négatifs détermine le signe.');}
 }else if(id==='pythagore'){
  const [A,B,C]=triple(n);
  if(base.type==='number'){
   // QP02: garder la modélisation des situations du parcours initial.
   if(stage===0&&index===4){
    const [a,b,c]=[[3,4,5],[5,12,13],[8,15,17]][n(0,2)],k=n(5,10),swap=n(0,1),height=(swap?a:b)*k,foot=(swap?b:a)*k,length=c*k;
    const metres=v=>fr(v/10),square=v=>fr(v*v/100);
    set('Une échelle de '+metres(length)+' m est appuyée contre un mur vertical, perpendiculaire au sol horizontal. Son sommet est à '+metres(height)+' m du sol. À quelle distance du mur se trouve son pied (en m) ?',foot/10,'Le mur, le sol et l’échelle forment un triangle rectangle. Carré de la distance = '+metres(length)+'² − '+metres(height)+'² = '+square(foot)+'. Donc la distance vaut '+metres(foot)+' m.');
   }
   else if(stage===1&&index===1)set('Un triangle rectangle a une hypoténuse de '+C+' cm et un côté de '+A+' cm. Calcule l’autre côté (en cm).',B,C+'² − '+A+'² = '+B**2+' ; la longueur vaut '+B+' cm.');
   else if(stage===1&&index===3)set('Une cour rectangulaire mesure '+A+' m sur '+B+' m. Calcule sa diagonale (en m).',C,'La diagonale est l’hypoténuse d’un triangle rectangle : '+A+'² + '+B+'² = '+C**2+' ; sa longueur vaut '+C+' m.');
   else if(stage===2&&index===2){const width=Math.min(A,B),length=Math.max(A,B);set('Un rectangle de diagonale '+C+' m a une largeur de '+width+' m. Calcule sa longueur (en m).',length,'La diagonale est l’hypoténuse : '+C+'² − '+width+'² = '+length**2+' ; la longueur vaut '+length+' m.');}
   else if(stage===2&&index===3){const x=A/10,y=B/10,z=C/10;set('Les côtés de l’angle droit mesurent '+fr(x)+' m et '+fr(y)+' m. Calcule l’hypoténuse.',z,fr(x)+'² + '+fr(y)+'² = '+fr(+(z*z).toFixed(2))+'.');}
   else set('Les côtés de l’angle droit mesurent '+A+' m et '+B+' m. Calcule l’hypoténuse.',C,A+'² + '+B+'² = '+C**2+'.');
  }else if(stage===0&&(index===1||index===2)){
   const labels=randomLabels(3),[x,y,z]=labels,ab=x+y,ac=x+z,bc=y+z;
   q.diagram='rightA';q.triangleLabels=labels;
   if(index===1){q.opts=[ab,ac,bc];set('Dans un triangle '+labels.join('')+' rectangle en '+x+', quelle est l’hypoténuse ?',bc,'Le côté opposé à l’angle droit est '+bc+'.');}
   else{q.opts=[ab+'² = '+ac+'² + '+bc+'²',bc+'² = '+ab+'² + '+ac+'²',ac+'² = '+ab+'² + '+bc+'²'];set(labels.join('')+' est un triangle rectangle en '+x+'. Quelle égalité traduit le théorème de Pythagore ?',q.opts[1],'Le carré de '+bc+' est égal à la somme des carrés de '+ab+' et '+ac+'.');}
  }else if(stage===2&&index===1){
   const yes=n(0,1)===1,h=C+(yes?0:1);
   q.opts=['Théorème de Pythagore direct','Réciproque de Pythagore','Contraposée de Pythagore'];
   set('Dans un triangle de côtés '+A+', '+B+' et '+h+', quelle propriété permet de démontrer '+(yes?'qu’il est rectangle':'qu’il n’est pas rectangle')+' ?',q.opts[yes?1:2],A+'² + '+B+'² = '+C*C+' ; '+h+'² = '+h*h+'.');
  }else if(stage===1&&(index===2||index===4)){const yes=n(0,1)===1,z=C+(yes?0:1);set('Les longueurs '+A+', '+B+' et '+z+' forment-elles un triangle rectangle ?',yes?'Oui':'Non',A+'² + '+B+'² = '+C**2+' ; '+z+'² = '+z**2+'.');}
  else if(stage===2&&index===4){const i=n(0,2),sides=[A,B,C];if(i===0)sides.splice(0,3,A,B,C);else if(i===1)sides.splice(0,3,A,C,B);else sides.splice(0,3,C,A,B);set('ABC : AB = '+sides[0]+', AC = '+sides[1]+', BC = '+sides[2]+'. Où est l’angle droit ?',['A','B','C'][i],'L’angle droit est opposé au plus grand côté.');}
 }else if(id==='thales'){
  const d=n(2,5),k=n(2,7),l=n(2,8),am=k,ab=d*k,ac=d*l,an=l;
  const intro='Dans le triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) ∥ (BC). ';
  if(base.type==='number'){
   if(stage===1&&index===2)set('Une tige verticale de '+k+' m projette une ombre de '+l+' m. Sur le même sol horizontal, une tour verticale projette au même instant une ombre de '+(d*l)+' m. Calcule sa hauteur (en m).',d*k,d*l+' × '+k+' ÷ '+l+' = '+d*k+'.');
   else if(stage===1&&index===4)set(intro+'AM = '+am+', AN = '+an+', AC = '+ac+'. Calcule AB.',ab,am+' × '+ac+' ÷ '+an+' = '+ab+'.');
   else if(stage===2&&index===1)set(intro+'AM = '+am+', AB = '+ab+', MN = '+an+'. Calcule BC.',ac,an+' × '+ab+' ÷ '+am+' = '+ac+'.');
   else if(stage===2&&index===3)set('En nœud papillon, B, A, M sont alignés dans cet ordre, de même que C, A, N, et (BC) ∥ (MN). AM = '+am+', AB = '+ab+', AC = '+ac+'. Calcule AN.',an,ac+' × '+am+' ÷ '+ab+' = '+an+'.');
   else{const mn=stage===0&&index===3||stage===1&&index===1;set(intro+'AM = '+am+', AB = '+ab+', '+(mn?'BC':'AC')+' = '+ac+'. Calcule '+(mn?'MN':'AN')+'.',an,ac+' × '+am+' ÷ '+ab+' = '+an+'.');}
  }else if((stage===0&&index===1)||(stage===2&&index===2)){
  const [A,B,C,M,N]=randomLabels(5);
  const a=A+M,b=A+B,c=A+N,d=A+C;
  const intro=stage===0?'Dans '+A+B+C+', '+M+' ∈ ['+b+'], '+N+' ∈ ['+d+'] et ('+M+N+') ∥ ('+B+C+').':'En nœud papillon, '+B+', '+A+', '+M+' sont alignés dans cet ordre, de même que '+C+', '+A+', '+N+'. ('+B+C+') ∥ ('+M+N+').';
  q.opts=[c+'/'+d,d+'/'+c,b+'/'+a];set(intro+' Quel rapport est égal à '+a+'/'+b+' ?',q.opts[0],'Compare les longueurs correspondantes.');
 }else if((stage===2&&index===4)||(stage===0&&index===4)||(stage===1&&index===3)){
  // QP04: points distincts, alignements explicites, rapports comparés exactement.
  const yes=n(0,1)===1,z=an+(yes?0:1),bow=stage===2&&index===4&&n(0,1)===1;
  const setup=bow?'ABC est un triangle. B, A, M sont alignés dans cet ordre, de même que C, A, N. ':'ABC est un triangle. M appartient à [AB] et N à [AC], avec M et N distincts des extrémités. ';
  const prompt=setup+'AM = '+am+', AB = '+ab+', AN = '+z+', AC = '+ac+'. ';
  const help='D’une part AM × AC = '+am+' × '+ac+' = '+(am*ac)+'. D’autre part AN × AB = '+z+' × '+ab+' = '+(z*ab)+'. Donc AM/AB '+(yes?'=':'≠')+' AN/AC. '+(yes?'Les points sont alignés dans le même ordre : d’après la réciproque du théorème de Thalès, (MN) et (BC) sont parallèles.':'D’après la contraposée du théorème de Thalès, (MN) et (BC) ne sont pas parallèles.');
  if(stage===2){q.opts=['Thalès direct','Réciproque de Thalès','Contraposée de Thalès'];set(prompt+'Quelle propriété permet de conclure sur le parallélisme ?',q.opts[yes?1:2],help);}
  else set(prompt+'Les droites (MN) et (BC) sont-elles parallèles ?',yes?'Oui':'Non',help);
 }
 }else if(id==='decimaux'){
  const a=n(1,9),b=n(1,9),c=n(1,9);
  if(base.type==='number'){
   if(stage===2&&index===4){
    const forward=n(1000,1900),extra=n(15,95),back=n(110,390);
    const km=v=>fr(v/100);
    set('Sur une trajectoire rectiligne, le vaisseau avance de '+km(forward)+' km puis de '+km(extra)+' km, et recule de '+km(back)+' km. À quelle distance du point de départ se trouve-t-il (en km) ?',(forward+extra-back)/100,km(forward)+' + '+km(extra)+' − '+km(back)+' = '+km(forward+extra-back)+' km.');
   }
   else if(index===1&&stage===1)set('Écris '+a+' unités et '+b+' centièmes.',a+b/100,b+' centièmes = '+fr(b/100)+'.');
   else if(stage===0&&index===2)set('Écris '+a+' unités et '+b+' dixièmes.',a+b/10,b+' dixièmes = '+fr(b/10)+'.');
   else{let x=a+b/10,y=c/100,sub=stage===2&&index===2,mult=stage===2&&index===3;if(mult){set('Trois modules de '+fr(+(x+y).toFixed(2))+' kg chacun : masse totale en kg ?',+(3*(x+y)).toFixed(2),'Multiplie la masse par trois.');}else set('Calcule '+fr(x)+(sub?' − ':' + ')+fr(y)+'.',+(sub?x-y:x+y).toFixed(2),'Aligne les virgules et calcule.');}
  }else if(stage===0&&index===1){q.opts=[String(a),String(b),String(c)];if(new Set(q.opts).size<3){q.opts=[String(b),String((b+1)%10),String((b+2)%10)];}set('Dans '+a+','+b+c+', quel est le chiffre des dixièmes ?',String(b),'Premier chiffre après la virgule.');}
  else if(stage===0&&index===3){q.opts=[a+',0'+b,a+','+b,a+',0'+c];if(q.opts[0]===q.opts[2])q.opts[2]=a+',0'+((c+1)%10);set('Quel nombre est le plus grand ?',q.opts[1],'Compare les chiffres en alignant les virgules.');}
  else if(stage===1&&index===2){q.opts=[a+',0'+b,a+','+b+'0',a+',00'+b];set('Quel nombre vaut '+a+','+b+' ?',q.opts[1],'Un zéro final ne change pas la valeur.');}
 }else if(id==='fractions'){
  const d=n(3,12),a=n(1,d-1),k=n(2,10),total=d*k;
  if(base.type==='number'){
   // QP03: garder les contextes et expliciter le résultat final.
   if(stage===2&&index===3){const b=n(3,7),c=n(3,8),m=n(1,4),t=b*c*m,u=c*m,v=b*m;set('Sur '+t+' caisses, on réserve 1/'+b+' puis 1/'+c+' du total, sans chevauchement. Combien de caisses sont réservées au total ?',u+v,'Première réserve : '+t+' ÷ '+b+' = '+u+' caisses. Deuxième réserve : '+t+' ÷ '+c+' = '+v+' caisses. Au total : '+u+' + '+v+' = '+(u+v)+' caisses.');}
   else if(stage===2&&index===4){const d=n(3,8),m=n(2,7),t=2*d*m,a=n(2,d-1),u=2*a*m,v=m;set('On utilise '+a+'/'+d+' puis 1/'+(2*d)+' de '+t+' litres (lots distincts, fractions du total initial). Combien de litres restent ?',t-u-v,'Premier lot : '+t+' ÷ '+d+' × '+a+' = '+u+' L. Deuxième lot : '+t+' ÷ '+(2*d)+' = '+v+' L. Il reste '+t+' − '+u+' − '+v+' = '+(t-u-v)+' L.');}
   else if((stage===0&&(index===2||index===3))||(stage===1&&index===1)){
    const numerator=stage===0&&index===2?1:Math.max(2,a);
    set('Calcule '+numerator+'/'+d+' de '+total+'.',numerator*k,total+' ÷ '+d+' = '+k+' ; '+k+' × '+numerator+' = '+(numerator*k)+'.');
   }
   else if(stage===1&&index===3)set('Un équipage consomme '+a+'/'+d+' de '+total+' litres. Combien de litres ?',a*k,total+' ÷ '+d+' × '+a+' = '+(a*k)+' L.');
   else if(stage===1&&index===4)set('Sur '+total+' caisses de provisions, '+a+'/'+d+' sont données à un autre navire. Combien de caisses restent ?',total-a*k,'Caisses données : '+total+' ÷ '+d+' × '+a+' = '+(a*k)+'. Il reste '+total+' − '+(a*k)+' = '+(total-a*k)+' caisses.');
   else{const remain=index===4;set('Sur '+total+' caisses, '+a+'/'+d+' sont réservées. Combien '+(remain?'restent disponibles':'sont réservées')+' ?',remain?total-a*k:a*k,total+' ÷ '+d+' × '+a+' = '+(a*k)+(remain?'. Il reste '+total+' − '+(a*k)+' = '+(total-a*k)+' caisses.':' caisses.'));}
  }else if(stage===0&&index===1)set('Dans la fraction '+a+'/'+d+', que représente '+d+' ?','Le dénominateur','Il indique le nombre de parts égales.');
  else if(stage===1&&index===2){q.opts=[(a*k)+'/'+(d*k),(a*k+1)+'/'+(d*k),a+'/'+(d*k)];set('Quelle fraction est égale à '+a+'/'+d+' ?',q.opts[0],'Multiplie le numérateur et le dénominateur par le même nombre.');}
  else if(stage===2&&index===1){const b=n(1,d-1);q.opts=[(a+b)+'/'+d,(a+b)+'/'+(2*d),(a+b+1)+'/'+d];set('Calcule '+a+'/'+d+' + '+b+'/'+d+'.',q.opts[0],'Les dénominateurs sont identiques.');}
  else if(stage===2&&index===2){const b=n(2,9),v=n(2,5),d=v*b;q.opts=[(b+1)+'/'+d,'2/'+(d+v),'1/'+d];set('Calcule 1/'+v+' + 1/'+d+'.',q.opts[0],'Mets les fractions au même dénominateur.');}
 }else if(id==='scratch'&&base.type==='choice'){
  const a=n(2,5);if(stage===0){const right=n(0,1)===1,x=n(1,3),y=n(0,4);q.opts=['Droite','Haut','Gauche'];set('Sur une grille où x augmente vers la droite, le robot est en ('+x+' ; '+y+'). Quelle instruction le mène en ('+(x+(right?1:-1))+' ; '+y+') ?',right?'Droite':'Gauche','Un déplacement horizontal modifie x.');}
  if(stage===1){const dir=n(0,1)?'R':'L',steps=n(2,4),y=n(0,4),x=dir==='R'?0:4;q.opts=[dir.repeat(steps),(dir==='R'?'L':'R').repeat(steps),dir+'U'+dir.repeat(steps-1)];set('Le robot est en ('+x+' ; '+y+'). Quelle suite le déplace de '+steps+' cases vers la '+(dir==='R'?'droite':'gauche')+', sans changer de ligne ? (R : droite, L : gauche, U : haut)',q.opts[0],'Répète la même instruction '+steps+' fois.');}
  if(stage===2){const count=n(2,12),step=n(1,4),total=count*step;q.opts=['Avance de '+total+' cases','Avance de '+step+' case(s)','Avance de '+(total+1)+' cases'];set('Sur un parcours suffisamment long, que fait une boucle « répéter '+count+' fois : avancer de '+step+' case(s) » ?',q.opts[0],'La même instruction est répétée '+count+' fois : '+count+' × '+step+' = '+total+'.');}
 }
 // Preserve the original bank's identifiers and skill mapping.
 if(Array.isArray(q.opts)){q.opts=q.opts.slice();for(let i=q.opts.length-1;i>0;i--){const j=n(0,i);[q.opts[i],q.opts[j]]=[q.opts[j],q.opts[i]];}}
 return {...q,id:base.id,name:base.name,skill:base.skill};
}
function questionFingerprint(q){return JSON.stringify([normalizedText(q.prompt),q.type,q.start,q.goal,q.walls?.map(p=>p.join(',')).sort(),q.a,q.b,q.am,q.ab,q.ac,q.total,q.step,q.triangleLabels, q.opts?.map(normalizedText).sort()]);}
function chooseVariant(id,stage,index,base,history=[],rng=Math.random,used=[]){
 return selectFresh(()=>variantQuestion(id,stage,index,base,rng),questionFingerprint,history,used,64).question;
}



const FIVE=5;
const num=(prompt,answer,help,skill='CA')=>({type:'number',prompt,answer,help,skill});
const pick=(prompt,opts,answer,help,skill='RA')=>({type:'choice',prompt,opts,answer,help,skill});
const sign=(values)=>({type:'sign',prompt:'Quel est le signe de '+values.map(n=>'('+String(n).replace('-','−')+')').join(' × ')+' ?',answer:values.includes(0)?'0':values.reduce((a,b)=>a*b,1)<0?'−':'+',help:'Un facteur nul donne zéro. Sinon, compte les facteurs négatifs.',skill:'CA'});
const robot=(start,goal,walls)=>({type:'robot',start,goal,walls,prompt:'Programme le robot pour atteindre le terminal sans toucher les murs.',help:'Trace un chemin sur la grille puis traduis chaque déplacement en instruction.',skill:'CH'});
const bank={
signes:[
 [sign([4,-2]),num('Calcule (−6) × 3.',-18,'Signes contraires : résultat négatif.'),num('La température baisse de 4 °C chaque heure pendant 3 heures. Quelle est la variation totale ?',-12,'3 × (−4) = −12.'),pick('Quel produit est négatif ?',['(−2) × (−3)','2 × 3','(−2) × 3'],'(−2) × 3','Un seul facteur négatif donne un produit négatif.')],
 [sign([-3,-5,-2,4]),num('Calcule (−4) × (−6).',24,'Deux facteurs négatifs donnent un produit positif.'),num('Calcule (−2) × (−3) × 5.',30,'Le produit des deux premiers facteurs vaut 6.'),sign([-8,0,-7])],
 [sign([-1,-2,-3,-4,-5]),num('Calcule (−48) ÷ (−6).',8,'Deux signes identiques donnent un quotient positif.'),num('Calcule (−3) × (2 − 7).',15,'Calcule d’abord 2 − 7 = −5.'),pick('Un produit non nul de 7 facteurs dont 4 sont négatifs est…',['positif','négatif','nul'],'positif','Quatre est pair.')]
],
pythagore:[
 [{...pick('Dans un triangle ABC rectangle en A, quelle est l’hypoténuse ?',['AB','AC','BC'],'BC','Le côté opposé à l’angle droit est BC.','RE'),diagram:'rightA'},{...pick('ABC est un triangle rectangle en A. Quelle égalité traduit le théorème de Pythagore ?',['AB² = AC² + BC²','BC² = AB² + AC²','AC² = AB² + BC²'],'BC² = AB² + AC²','ABC est rectangle en A : le carré de l’hypoténuse BC est égal à la somme des carrés de AB et AC.'),diagram:'rightA',formulaOptions:true},num('Deux côtés de l’angle droit mesurent 8 m et 15 m. Calcule l’hypoténuse (en m).',17,'8² + 15² = 289.'),num('Une échelle de 10 m est appuyée contre un mur vertical, perpendiculaire au sol horizontal. Son sommet est à 8 m du sol. À quelle distance du mur se trouve son pied (en m) ?',6,'10² − 8² = 36.')],
 [num('Un triangle rectangle a une hypoténuse de 13 cm et un côté de 5 cm. Calcule l’autre côté (en cm).',12,'13² − 5² = 144.'),pick('Les longueurs 7, 24 et 25 forment-elles un triangle rectangle ?',['Oui','Non'],'Oui','7² + 24² = 25².'),num('Une cour rectangulaire mesure 12 m sur 16 m. Calcule sa diagonale (en m).',20,'12² + 16² = 400.'),pick('Un triangle de côtés 6, 8 et 11 est-il rectangle ?',['Oui','Non'],'Non','6² + 8² = 100, différent de 121.')],
 [pick('Quel théorème permet de prouver qu’un triangle est rectangle à partir de ses trois longueurs ?',['Théorème de Pythagore direct','Réciproque de Pythagore','Théorème de Thalès'],'Réciproque de Pythagore','La réciproque conclut à l’angle droit.'),num('Un rectangle de diagonale 25 m a une largeur de 7 m. Calcule sa longueur (en m).',24,'25² − 7² = 576.'),num('Un triangle rectangle a des côtés de l’angle droit de 1,5 m et 2 m. Calcule l’hypoténuse (en m).',2.5,'1,5² + 2² = 6,25.'),pick('ABC : AB = 9, AC = 12, BC = 15. Où est l’angle droit ?',['A','B','C'],'A','BC² = AB² + AC², donc l’angle droit est en A.')]
],
thales:[
 [pick('Dans le triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) ∥ (BC). Quel rapport est égal à AM/AB ?',['AN/AC','AC/AN','AB/AM'],'AN/AC','Compare les longueurs correspondantes.'),num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 2, AB = 8 et AC = 20. Calcule AN.',5,'AN = 20 × 2 ÷ 8.'),num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 3, AB = 6 et BC = 14. Calcule MN.',7,'MN = 14 × 3 ÷ 6.'),pick('Dans le triangle ABC, M appartient à [AB] et N à [AC]. AM/AB = 2/5 et AN/AC = 4/10. Les droites (MN) et (BC) sont-elles parallèles ?',['Oui','Non'],'Oui','Les deux rapports sont égaux : réciproque de Thalès.')],
 [num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 4, AB = 12 et BC = 18. Calcule MN.',6,'18 × 4 ÷ 12.'),num('Sur un sol horizontal, une tige verticale de 2 m projette une ombre de 3 m. Au même moment, une tour verticale projette une ombre de 18 m. Quelle est la hauteur de la tour (en m) ?',12,'Les rayons sont parallèles : 18 × 2 ÷ 3.','MO'),pick('Dans le triangle ABC, M appartient à [AB] et N à [AC]. AM/AB = 3/7 et AN/AC = 4/7. Les droites (MN) et (BC) peuvent-elles être parallèles ?',['Oui','Non'],'Non','Les rapports sont différents : contraposée.'),num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 6, AN = 8 et AC = 20. Calcule AB.',15,'AB = 6 × 20 ÷ 8.')],
 [num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 2, AB = 5 et MN = 6. Calcule BC.',15,'BC = 6 × 5 ÷ 2.'),pick('Deux triangles en nœud papillon ont A pour sommet commun. Les points B, A, M sont alignés dans cet ordre, de même que C, A, N, et (BC) ∥ (MN). Quelle égalité est vraie ?',['AM/AB = AN/AC','AM/AB = AC/AN','AM/AN = AC/AB'],'AM/AB = AN/AC','Respecte les côtés correspondants.'),num('Dans une configuration en nœud papillon, B, A, M sont alignés dans cet ordre, de même que C, A, N. Les droites (BC) et (MN) sont parallèles. AM = 4, AB = 10 et AC = 15. Calcule AN.',6,'15 × 4 ÷ 10.'),pick('Quel énoncé permet de démontrer un parallélisme avec des rapports égaux et des points alignés dans le même ordre ?',['Thalès direct','Réciproque de Thalès','Contraposée'],'Réciproque de Thalès','On vérifie l’alignement et les rapports.')]
],
decimaux:[
 [pick('Dans 7,34, quel est le chiffre des dixièmes ?',['7','3','4'],'3','Le premier chiffre après la virgule.','RE'),num('Écris 5 unités et 8 dixièmes sous forme décimale.',5.8,'8 dixièmes = 0,8.','RE'),pick('Quel nombre est le plus grand ?',['3,09','3,9','3,19'],'3,9','3,90 est plus grand que 3,19.'),num('La balise est à 2,4 km. Avance de 0,3 km. Nouvelle position ?',2.7,'2,4 + 0,3 = 2,7.')],
 [num('Écris 6 unités et 7 centièmes.',6.07,'7 centièmes = 0,07.','RE'),pick('Quel nombre vaut 4,7 ?',['4,07','4,70','4,007'],'4,70','Un zéro final ne change pas la valeur.','RE'),num('Calcule 4,09 + 0,06.',4.15,'9 + 6 = 15 centièmes.'),num('Une sonde avance de 0,08 km depuis 3,97 km. Nouvelle position ?',4.05,'3,97 + 0,08 = 4,05.')],
 [num('Calcule 2,4 + 1,08.',3.48,'Aligne les virgules.'),num('Calcule 5,2 − 0,75.',4.45,'5,20 − 0,75 = 4,45.'),num('Trois modules de 1,25 kg chacun : masse totale en kg ?',3.75,'3 × 1,25 = 3,75.'),num('Sur une trajectoire rectiligne, le vaisseau avance de 12,5 km puis de 0,75 km, et recule de 2,3 km. À quelle distance du point de départ se trouve-t-il (en km) ?',10.95,'12,50 + 0,75 − 2,30 = 10,95.')]
],
fractions:[
 [pick('Dans la fraction 3/4, que représente 4 ?',['Le numérateur','Le dénominateur','Le nombre de parts prises'],'Le dénominateur','Le dénominateur indique le nombre de parts égales.','RE'),num('Calcule 1/4 de 20.',5,'20 ÷ 4 = 5.'),num('Calcule 3/5 de 25.',15,'25 ÷ 5 × 3 = 15.'),num('Sur 28 caisses, 3/7 sont réservées. Combien restent disponibles ?',16,'28 − 28 ÷ 7 × 3 = 16.')],
 [num('Calcule 2/3 de 21.',14,'21 ÷ 3 × 2 = 14.'),pick('Quelle fraction est égale à 2/3 ?',['4/6','3/4','2/6'],'4/6','Multiplie numérateur et dénominateur par 2.'),num('Un équipage consomme 5/8 de 32 litres. Combien de litres ?',20,'32 ÷ 8 × 5 = 20.'),num('Sur 45 caisses de provisions, 2/5 sont données à un autre navire. Combien de caisses restent ?',27,'45 − 18 = 27.')],
 [pick('Calcule 1/4 + 2/4.',['3/4','3/8','2/8'],'3/4','Les dénominateurs sont identiques.'),pick('Calcule 1/2 + 1/4.',['2/6','3/4','2/4'],'3/4','1/2 = 2/4.'),num('Sur 24 caisses, on réserve 1/3 puis 1/4 du total, sans chevauchement. Combien de caisses sont réservées au total ?',14,'8 + 6 = 14.'),num('On utilise 2/5 puis 1/10 de 40 litres (lots distincts). Combien de litres restent ?',20,'40 − 16 − 4 = 20.')]
],
scratch:[
 [pick('Sur une grille où x augmente vers la droite, le robot est en (0, 0). Quelle instruction augmente x de 1 ?',['Droite','Haut','Bas'],'Droite','La droite augmente x.','RE'),robot([0,4],[2,2],[[1,3]]),robot([0,0],[4,2],[[2,0],[2,1]]),robot([4,4],[0,1],[[2,4],[2,3],[2,2]])],
 [pick('Les instructions R, L et U signifient respectivement droite, gauche et haut, d’une case. Quelle suite déplace le robot de 3 cases vers la droite, sans changer de ligne ?',['RRR','RUR','LLL'],'RRR','Chaque R correspond à une case vers la droite.','CH'),robot([0,4],[4,4],[[2,4],[2,3]]),robot([4,0],[0,4],[[2,0],[2,1],[2,2],[2,3]]),robot([0,2],[4,2],[[1,2],[2,2],[3,2],[3,1]])],
 [pick('Que fait une boucle « répéter 4 fois : avancer de 1 case » ?',['Avance de 4 cases','Avance de 1 case','Avance de 5 cases'],'Avance de 4 cases','La même instruction est répétée quatre fois.','CH'),robot([0,0],[4,4],[[1,0],[1,1],[3,3]]),robot([4,0],[0,3],[[3,0],[3,1],[2,2],[1,3]]),robot([0,4],[4,0],[[1,4],[1,3],[1,2],[3,0],[3,1],[3,2]])]
]};
function questions(id,stage){const base=games[id].stages[stage];return [{...base,skill:id==='scratch'?'CH':id==='decimaux'&&stage<2?'RE':'CA'},...bank[id][stage]].map((q,i)=>({...q,id:stage+':'+i,name:base.name}));}
function attemptQuestions(id,stage,state){const stored=state?.generated?.[stage];return Array.isArray(stored)&&stored.length===FIVE?stored:questions(id,stage);}
function createAttempt(id,state,rng=Math.random){
 const recent=(state.history||[]).slice(-8),used=[];
 const seen=recent.flatMap(old=>[0,1,2].flatMap(stage=>attemptQuestions(id,stage,old).map(questionFingerprint)));
 state.generated=[0,1,2].map(stage=>questions(id,stage).map((base,index)=>{
  const q=chooseVariant(id,stage,index,base,seen,rng,used);used.push(questionFingerprint(q));return q;
 }));
 return state.generated;
}
function questionRows(id,first,state){return [0,1,2].flatMap(stage=>attemptQuestions(id,stage,state).map(q=>({topic:q.name+' · '+q.prompt,points:typeof first[q.id]==='boolean'?(first[q.id]?1:0):null,max:1,details:[{skill:q.skill,points:typeof first[q.id]==='boolean'?(first[q.id]?1:0):null,max:1}]})))}
function nextIndex(state,stage){for(let i=0;i<FIVE;i++)if(!state.passed.includes(stage+':'+i))return i;return FIVE;}
function freshState(raw){const v=raw&&typeof raw==='object'?raw:{};let history=Array.isArray(v.history)?v.history.slice():[];const first=v.first&&typeof v.first==='object'?v.first:{};
 if(v.schema!==2){if((v.done?.length||Object.keys(first).length))history.push({schema:1,done:v.done||[],first:{...first},earned:v.earned===true});return {schema:2,done:[],passed:[],earned:v.earned===true,first:{},history}}
 const passed=Array.isArray(v.passed)?[...new Set(v.passed.filter(k=>typeof k==='string'&&/^[0-2]:[0-4]$/.test(k)))]:[];
 const generated=Array.isArray(v.generated)&&v.generated.length===3&&v.generated.every((row,s)=>Array.isArray(row)&&row.length===5&&row.every((q,i)=>q&&q.id===s+':'+i&&typeof q.prompt==='string'&&typeof q.type==='string'))?v.generated:null;
 return {schema:2,passed,done:[0,1,2].filter(s=>Array.from({length:5},(_,i)=>s+':'+i).every(k=>passed.includes(k))),earned:v.earned===true,first:{...first},history,generated};
}
function answerQuestion(state,stage,index,ok){const key=stage+':'+index;if(!Number.isInteger(stage)||stage<0||stage>2||!Number.isInteger(index)||index<0||index>=5||index!==nextIndex(state,stage))return false;
 if(!Object.hasOwn(state.first,key))state.first[key]=!!ok;
 if(ok){state.passed.push(key);if(nextIndex(state,stage)===FIVE&&!state.done.includes(stage))state.done.push(stage);if(state.done.length===3)state.earned=true;}return true;}

function parseAnswer(raw){const v=String(raw).trim().replace(/−/g,'-').replace(',','.');return /^[+-]?[0-9]+(?:[.][0-9]+)?$/.test(v)&&Number.isFinite(Number(v))?Number(v):null;}

return {games,createAttempt,freshState,answerQuestion,executeRobot,parseAnswer,nextIndex};
})();
// R12: separate structured challenges, independent from visible formative answers.
const R12_SKILLS={signes:'CA',pythagore:'RA',thales:'RA',decimaux:'RE',fractions:'CA',scratch:'CH'};
function arcadeSkillQuestion(game,n){
 if(!Object.hasOwn(R12_SKILLS,game)||!Number.isInteger(n)||n<0||n>=128)return null;
 const skill=R12_SKILLS[game],k=n+2,j=2+n%7,confirmation=n>=64,f=(label,answer,notion)=>({label,answer,notion});
 let text,fields,notion,explain,grid;
 if(game==='signes'){
  notion='relatifs-mult';const a=-k,b=n%2?-j:j,c=n%3?-3:3;
  text='Calcule ('+a+') × ('+b+') − ('+c+').';
  fields=[f('Produit des deux facteurs',a*b,notion),f('Résultat du calcul',a*b-c,'relatifs-add')];
  explain='Le produit vaut '+a*b+', puis on soustrait '+c+'. Résultat : '+(a*b-c)+'.';
 }else if(game==='pythagore'){
  const yes=n%2===0,a=5*k,b=12*k,c=13*k+(yes?0:1);notion=yes?'pythagore-reciproque':'pythagore-contraposee';
  text='ABC : AB = '+a+' cm, AC = '+b+' cm, BC = '+c+' cm. Démontre si ABC est rectangle en A.';
  fields=[f('D’une part BC²',c*c,'carres'),f('D’autre part AB² + AC²',a*a+b*b,'carres'),f('Comparaison : = ou ≠',yes?'=':['≠','!='],notion),f('Propriété utilisée',yes?['réciproque de Pythagore','réciproque du théorème de Pythagore']:['contraposée de Pythagore','contraposée du théorème de Pythagore'],notion),f('Rectangle en A ? (oui/non)',yes?'oui':'non',notion)];
  explain='BC² = '+c*c+' et AB² + AC² = '+(a*a+b*b)+'. Les résultats '+(yes?'sont égaux : réciproque.':'diffèrent : contraposée.');
 }else if(game==='thales'){
  const yes=n%2===0,a=k,b=4*k,c=j,d=4*j+(yes?0:1);notion=yes?'thales-reciproque':'thales-contraposee';
  text='ABC est un triangle. M appartient à [AB] et N à [AC], avec M et N distincts des extrémités. AM = '+a+', AB = '+b+', AN = '+c+', AC = '+d+'. Démontre si (MN) et (BC) sont parallèles.';
  fields=[f('Produit AM × AC',a*d,'produit-en-croix'),f('Produit AN × AB',b*c,'produit-en-croix'),f('Comparaison : = ou ≠',yes?'=':['≠','!='],notion),f('Propriété utilisée',yes?['réciproque de Thalès','réciproque du théorème de Thalès']:['contraposée de Thalès','contraposée du théorème de Thalès'],notion),f('Droites parallèles ? (oui/non)',yes?'oui':'non',notion)];
  explain='D’une part AM × AC = '+a+' × '+d+' = '+a*d+'. D’autre part AN × AB = '+c+' × '+b+' = '+b*c+'. Donc AM/AB '+(yes?'=':'≠')+' AN/AC. '+(yes?'Les points sont alignés dans le même ordre : d’après la réciproque du théorème de Thalès, (MN) et (BC) sont parallèles.':'D’après la contraposée du théorème de Thalès, (MN) et (BC) ne sont pas parallèles.');
 }else if(game==='decimaux'){
  notion='decimaux';const a=k,b=j,c=1+(n*3)%9,d=1+(n*5)%9,v=a*1000+b*100+c*10+d;
  text='Représente le nombre '+a+','+b+c+d+' par une décomposition décimale, puis par une fraction de dénominateur 1 000.';
  fields=[f('Nombre d’unités (partie entière)',a,notion),f('Chiffre des dixièmes',b,notion),f('Chiffre des centièmes',c,notion),f('Chiffre des millièmes',d,notion),f('Numérateur de la fraction sur 1 000',v,notion)];
  explain=a+' + '+b+'/10 + '+c+'/100 + '+d+'/1000 = '+v+'/1000.';
 }else if(game==='fractions'){
  notion='fractions';const d=3*k+1,a=2,b=j,num=3*a+b,den=3*d;let x=num,y=den;while(y)[x,y]=[y,x%y];
  text='Calcule '+a+'/'+d+' + '+b+'/'+den+'. Donne le résultat sous forme irréductible.';
  fields=[f('Plus petit dénominateur commun',den,'fraction-equivalente'),f('Numérateur avant simplification',num,notion),f('Numérateur irréductible',num/x,notion),f('Dénominateur irréductible',den/x,notion)];
  explain=a+'/'+d+' = '+(3*a)+'/'+den+' ; somme '+num+'/'+den+' = '+num/x+'/'+den/x+'.';
 }else{
  notion='scratch';const layouts=[];
  for(let y=1;y<=6;y++)for(let a=0;a<=3;a++)for(let b=a+2;b<=7;b++)for(let w=a+1;w<b;w++)layouts.push({start:[a,y],goal:[b,y],wall:[w,y]});
  grid=layouts[n];const [a,y]=grid.start,[b]=grid.goal,[w]=grid.wall,length=b-a+2;
  text='Sur une grille de coordonnées 0 à 7, le robot part de ('+a+' ; '+y+') et doit atteindre ('+b+' ; '+y+'). La case ('+w+' ; '+y+') est interdite. Trouve un trajet de longueur minimale. H = haut (y + 1), B = bas (y − 1), G = gauche, D = droite. Une lettre = un déplacement.';
  fields=[f('Nombre minimal de déplacements',length,notion),{label:'Suite de lettres H, B, G, D, sans répétition abrégée',notion,route:true}];
  explain='Il faut '+(b-a)+' déplacements horizontaux et deux déplacements verticaux pour contourner l’obstacle. Un exemple : H'+('D'.repeat(b-a))+'B.';
 }
 return {id:(confirmation?'r12c-':'r12-')+game+'-'+n,game,skill,text,fields,notion,explain,confirmation,grid,nature:'constructed'};
}
function arcadeSkillById(id){const m=/^r12(c?)-([a-z]+)-(\d{1,3})$/.exec(id||'');if(!m)return null;const q=arcadeSkillQuestion(m[2],Number(m[3]));return q?.id===id?q:null;}
function arcadeSkillCorrect(q,f,value){
 if(!f.route)return fourthFieldCorrect(f,value);
 const seq=value.toUpperCase().replace(/\s+/g,'');const [gx,gy]=q.grid.goal,[wx,wy]=q.grid.wall;let [x,y]=q.grid.start;
 if(!/^[HBGD]+$/.test(seq)||seq.length!==q.fields[0].answer)return false;
 for(const c of seq){if(c==='H')y++;if(c==='B')y--;if(c==='G')x--;if(c==='D')x++;if(x<0||y<0||x>7||y>7||(x===wx&&y===wy))return false;}
 return x===gx&&y===gy;
}
async function arcadeSkillRoute(req,env,path,b){
 const s=await student(req,env);if(s.changement_obligatoire||!/^([34]) /.test(s.classe))fail(403,'Compte collège activé requis.');
 const schema=await stmt(env,"SELECT sql FROM sqlite_master WHERE type='table' AND name='rpm_competence_evidence'").first();if(!schema?.sql?.includes("'expeditions-competences'"))fail(503,'Les défis attendent la migration 008.');
 const game=req.method==='GET'?new URL(req.url).searchParams.get('jeu'):b.jeu;
 const scope=req.method==='GET'?new URL(req.url).searchParams.get('scope'):b.scope;if(scope!==await digest('expedition:'+s.token_hash))fail(403,'Compte modifié. Rouvre ton expédition.');
 if(!Object.hasOwn(R12_SKILLS,game))fail(400,'Expédition inconnue.');
 const skill=R12_SKILLS[game],view=await brevetSkillView(env,s),level=view.find(c=>c.code===skill).niveau;
 if(path==='expeditions/defi'&&req.method==='GET'){
  if(level>=4)return json({question:null,skill,level});
  const seen=new Set((await fourthReadEvidence(env,s,false)).filter(e=>e.jeu==='expeditions-competences').map(e=>e.question_code)),start=level===3?64:0,end=level===3?128:64;
  const pool=Array.from({length:end-start},(_,i)=>arcadeSkillQuestion(game,start+i)).filter(q=>!seen.has(q.id));
  const q=pool[crypto.getRandomValues(new Uint32Array(1))[0]%pool.length];if(!q)return json({question:null,skill,level});
  return json({question:{id:q.id,skill,text:q.text,fields:q.fields.map(({label})=>({label})),confirmation:q.confirmation,item_detail:publicChallengeItem('expeditions-competences',q),ticket:await fourthTicket(env,s,'expeditions-competences',q)},skill,level});
 }
 if(path==='expeditions/reponse'&&req.method==='POST'){
  await limit(env,'expedition-skills:'+s.eleve_id,100,3600);const q=arcadeSkillById(b.id);
  if(!q||q.game!==game||!Array.isArray(b.answer)||b.answer.length!==q.fields.length||!b.answer.every(v=>typeof v==='string'&&v.trim()&&v.length<=180))fail(400,'Réponses invalides.');
  if(!await fourthTicketValid(env,s,'expeditions-competences',q,b.ticket))fail(403,'Défi expiré ou non délivré.');
  if(level>=4||q.confirmation!==(level===3))fail(409,'Le niveau a changé. Recharge un défi.');
  const details=q.fields.map((f,i)=>arcadeSkillCorrect(q,f,b.answer[i])),good=details.every(Boolean);
  const result=await env.DB.batch([fourthEvidence(env,s,'expeditions-competences',q.id,skill,good,'constructed'),stmt(env,FOURTH_UPSERT,s.eleve_id,...authArgs(s))]);
  if(result[0].meta.changes!==1)fail(409,'Défi déjà évalué.');
  return json({correct:good,details,explain:q.explain,competences:await brevetSkillView(env,s)});
 }
 fail(404,'Route inconnue.');
}

function arcadePublic(g){return {revision:g.revision||0,attempt:g.attempt||null,state:g.state||null};}
function arcadeNew(g,id){
 const st=ARCADE_R12.freshState(g.state);if(st.passed.length||Object.keys(st.first).length)st.history.push({schema:2,done:st.done.slice(),first:{...st.first},generated:st.generated,earned:st.earned,endedAt:new Date().toISOString()});
 // Keep detailed questions for eight recent attempts, but retain every past score.
 st.history=st.history.map((h,i)=>i<st.history.length-8?{...h,generated:null}:h);
 st.passed=[];st.done=[];st.first={};ARCADE_R12.createAttempt(id,st);return {revision:(g.revision||0)+1,attempt:rand(16),state:st};
}
function arcadeAnswer(g,b){
 const s=g.state,stage=b.stage,index=b.index;
 if(!s||b.attempt!==g.attempt||!Number.isInteger(stage)||stage<0||stage>2||!Number.isInteger(index)||index<0||index>=5||ARCADE_R12.nextIndex(s,stage)!==index)return null;
 const q=s.generated[stage][index];let ok;
 if(q.type==='robot'){if(!Array.isArray(b.answer)||!b.answer.length||b.answer.length>40||!b.answer.every(x=>['U','D','L','R'].includes(x)))return null;ok=ARCADE_R12.executeRobot(q,b.answer).ok;}
 else if(typeof q.answer==='number'){if(typeof b.answer!=='number'||!Number.isFinite(b.answer))return null;ok=Math.abs(b.answer-q.answer)<1e-8;}
 else {if(typeof b.answer!=='string'||b.answer.length>180)return null;ok=b.answer===q.answer;}
 if(!ARCADE_R12.answerQuestion(s,stage,index,ok))return null;
 g.revision++;return {good:ok,help:ok?q.help:null};
}
async function arcadeRoute(req,env,path,b){
 const s=await student(req,env);if(s.changement_obligatoire||!/^([34]) /.test(s.classe))fail(403,'Compte collège activé requis.');
 const id=req.method==='GET'?new URL(req.url).searchParams.get('jeu'):b.jeu;
 if(!Object.hasOwn(ARCADE_R12.games,id))fail(400,'Expédition inconnue.');
 const scope=await digest('expedition:'+s.token_hash),row=await miniRead(env,s,'expedition-'+id);let g=row.data;
 if(path==='expeditions/state'&&req.method==='GET'){const a=await miniState(env,s);return json({...arcadePublic(g),scope,appearance:a.appearance});}
 if(req.method!=='POST')fail(405,'Méthode refusée.');
 if(b.scope!==scope)fail(403,'Compte modifié. Rouvre ton expédition.');
 if(!Number.isSafeInteger(b.revision)||b.revision!==(g.revision||0))fail(409,'Une autre partie a été enregistrée. Recharge la page.');
 await limit(env,'expedition:'+s.eleve_id,250,3600);let result={};
 if(path==='expeditions/start'){if(!g.state)g=arcadeNew(g,id);else return json({...arcadePublic(g),scope});}
 else if(path==='expeditions/restart'){if(!g.state||b.attempt!==g.attempt)fail(409,'Tentative expirée.');g=arcadeNew(g,id);}
 else if(path==='expeditions/answer'){result=arcadeAnswer(g,b);if(!result)fail(409,'Question ou réponse invalide.');}
 else fail(404,'Route inconnue.');
 await miniWrite(env,s,row,g,Math.round(100*g.state.passed.length/15));
 return json({...arcadePublic(g),scope,...result});
}
function arcadeReport(id,g){
 const summarize=(a,active)=>{const values=Object.entries(a.first||{}).filter(([k,v])=>/^[0-2]:[0-4]$/.test(k)&&typeof v==='boolean'),complete=a.done?.length===3&&values.length===15;return {active,complete,answered:values.length,total:15,score:complete?Math.round(values.filter(([,v])=>v).length*20/15*100)/100:null};};
 return {game:id,verified:false,attempts:[...(g.state?.history||[]).map(h=>summarize(h,false)),...(g.state?[summarize(g.state,true)]:[])],earned:g.state?.earned===true};
}

async function formativeBilansRoute(req,env){
 const s=await student(req,env);if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');
 const arcs=await Promise.all(Object.keys(ARCADE_R12.games).map(async id=>arcadeReport(id,(await miniRead(env,s,'expedition-'+id)).data)));
 if(s.classe.startsWith('3 '))return json({games:[r09Dnb(await rpmRead(env,s)),...arcs]});
 if(s.classe.startsWith('4 ')){const d=await miniRead(env,s,'delta');return json({games:[r09Delta(d.data.progress),...arcs]});}
 return json({games:[]});
}

async function replayBilansRoute(req,env){
 const s=await fourthStudent(req,env),[p,a]=await Promise.all([miniRead(env,s,'pyramides'),miniRead(env,s,'alchimiste')]);
 return json({games:[replayBilans('pyramides',p.data),replayBilans('alchimiste',a.data)]});
}

async function route(req,env,path){const method=req.method;
 if(path==='health'&&method==='GET'){try{const r=await env.DB.prepare('SELECT 1 AS ok').first();if(r?.ok!==1)throw Error();return json({ok:true,database:'connected'});}catch{return json({ok:false,database:'unavailable'},503);}}
 if(!env.DB||!validPassword(env.COLLEGE_ADMIN_PASSWORD)||env.COLLEGE_ADMIN_PASSWORD.length<20||typeof env.COLLEGE_PEPPER!=='string'||env.COLLEGE_PEPPER.length<32||env.COLLEGE_PEPPER===env.COLLEGE_ADMIN_PASSWORD)fail(503,'Configuration professeur incomplète.');
 if(!['GET','POST'].includes(method))fail(405,'Méthode refusée.');
 const b=method==='POST'?await body(req):{};
 if(path==='classes'&&method==='GET'){const r=await stmt(env,'SELECT id,nom,annee_scolaire FROM classes ORDER BY annee_scolaire DESC,nom').all();return json({classes:r.results});}
 if(path==='admin/login'&&method==='POST'){await limit(env,'admin',8,900);if(typeof b.password!=='string'||b.password.length>128||!eq(await digest(b.password),await digest(env.COLLEGE_ADMIN_PASSWORD)))fail(401,'Identifiants incorrects.');const t=rand();await env.DB.batch([stmt(env,'DELETE FROM admin_sessions WHERE expiration<=?',now()),stmt(env,'INSERT INTO admin_sessions(token_hash,expiration) VALUES(?,?)',await digest(t),now()+7200),stmt(env,'DELETE FROM auth_limits WHERE cle=? OR expiration<=?','admin',now())]);return json({ok:true},200,{'Set-Cookie':cookie('college_admin',t,7200)});}
 if(path==='admin/logout'&&method==='POST'){const t=token(req,'college_admin');if(t)await stmt(env,'DELETE FROM admin_sessions WHERE token_hash=?',await digest(t)).run();return json({ok:true},200,{'Set-Cookie':cookie('college_admin','',0)});}
 if(path.startsWith('admin/')){await admin(req,env);
  if(path==='admin/items/validation'&&(method==='GET'||method==='POST'))return teacherItemRoute(req,env,b);
  if(path==='admin/capsules'&&(method==='GET'||method==='POST'))return itemVideoRoute(req,env,path,b);
  if(path==='admin/historique'&&method==='GET')return teacherHistory(req,env);
  if(path==='admin/competences'&&method==='GET')return fourthTeacher(req,env);
  if(path==='admin/pyramides'&&method==='GET')return miniTeacher(req,env);
  if(path==='admin/alchimiste'&&method==='GET')return miniTeacher(req,env,'alchimiste');
  if(path==='admin/rpm'&&method==='GET')return rpmTeacher(req,env);
  if(path==='admin/dnb'&&method==='GET')return teacherDnb(req,env);
  if(path==='admin/students'&&method==='GET'){const id=Number(new URL(req.url).searchParams.get('classe'));if(!Number.isSafeInteger(id)||id<1)fail(400,'Classe invalide.');const r=await stmt(env,`SELECT e.id,e.identifiant,e.actif,CASE WHEN c.id IS NULL THEN 0 ELSE 1 END AS compte,c.changement_obligatoire,c.derniere_connexion FROM eleves e LEFT JOIN comptes c ON c.eleve_id=e.id WHERE e.classe_id=? ORDER BY e.identifiant`,id).all();return json({eleves:r.results});}
  if(['admin/activate','admin/reset','admin/disable'].includes(path)&&method==='POST'){if(!Number.isSafeInteger(b.id)||b.id<1)fail(400,'Élève invalide.');const e=await stmt(env,'SELECT id,actif FROM eleves WHERE id=?',b.id).first();if(!e)fail(404,'Élève introuvable.');
   if(path==='admin/disable'){await env.DB.batch([stmt(env,'UPDATE eleves SET actif=0 WHERE id=?',b.id),stmt(env,'DELETE FROM sessions WHERE compte_id IN (SELECT id FROM comptes WHERE eleve_id=?)',b.id)]);return json({ok:true});}
   if(path==='admin/activate'&&e.actif)fail(409,'Compte déjà actif.');if(path==='admin/reset'&&!e.actif)fail(409,'Compte inactif.');
   const pw=path==='admin/reset'?'R-'+rand(9):b.password;if(!validPassword(pw))fail(400,'Mot de passe provisoire : 12 à 128 caractères.');const h=await hashPassword(env,pw);
   const changed=await env.DB.batch([stmt(env,`INSERT INTO comptes(eleve_id,mot_de_passe_hash,changement_obligatoire) SELECT id,?,1 FROM eleves WHERE id=? AND actif=? ON CONFLICT(eleve_id) DO UPDATE SET mot_de_passe_hash=excluded.mot_de_passe_hash,changement_obligatoire=1,tentatives_echouees=0,verrouille_jusqua=NULL,date_modification=CURRENT_TIMESTAMP`,h,b.id,path==='admin/reset'?1:0),stmt(env,'UPDATE eleves SET actif=1 WHERE id=? AND EXISTS(SELECT 1 FROM comptes WHERE eleve_id=? AND mot_de_passe_hash=?)',b.id,b.id,h),stmt(env,'DELETE FROM sessions WHERE compte_id IN (SELECT id FROM comptes WHERE eleve_id=? AND mot_de_passe_hash=?)',b.id,h),stmt(env,"DELETE FROM auth_limits WHERE cle IN (SELECT 'eleve:'||classe_id||':'||identifiant FROM eleves WHERE id=?) OR cle IN (SELECT 'change:'||id FROM comptes WHERE eleve_id=?)",b.id,b.id)]);if(changed[0].meta.changes!==1)fail(409,'Compte modifié entre-temps.');return json(path==='admin/reset'?{ok:true,mot_de_passe_provisoire:pw}:{ok:true});
  }fail(404,'Route inconnue.');}
 if(path==='login'&&method==='POST'){if(!Number.isSafeInteger(b.classe_id)||!/^E\d{2}$/.test(b.identifiant||'')||typeof b.password!=='string'||b.password.length>128)fail(400,'Identifiants invalides.');const ip=await mac(env.COLLEGE_PEPPER,'ip:'+ (req.headers.get('CF-Connecting-IP')||'unknown'));await limit(env,'ip:'+hex(ip),150,900);const e=await stmt(env,`SELECT c.id AS compte_id,c.mot_de_passe_hash,c.changement_obligatoire,e.id AS eleve_id,e.identifiant,cl.nom AS classe,cl.annee_scolaire FROM eleves e JOIN classes cl ON cl.id=e.classe_id JOIN comptes c ON c.eleve_id=e.id WHERE e.classe_id=? AND e.identifiant=? AND e.actif=1`,b.classe_id,b.identifiant).first();await limit(env,'eleve:'+b.classe_id+':'+b.identifiant,8,900);if(!await verify(env,b.password,e?.mot_de_passe_hash))fail(401,'Identifiants incorrects ou compte non activé.');const t=rand();const h=await digest(t);const result=await env.DB.batch([stmt(env,'DELETE FROM sessions WHERE expiration<=?',iso(now())),stmt(env,`INSERT INTO sessions(token_hash,compte_id,expiration) SELECT ?,c.id,? FROM comptes c JOIN eleves e ON e.id=c.eleve_id WHERE c.id=? AND c.mot_de_passe_hash=? AND e.actif=1`,h,iso(now()+14400),e.compte_id,e.mot_de_passe_hash),stmt(env,'UPDATE comptes SET derniere_connexion=CURRENT_TIMESTAMP WHERE id=? AND mot_de_passe_hash=?',e.compte_id,e.mot_de_passe_hash),stmt(env,'DELETE FROM auth_limits WHERE cle=? OR expiration<=?','eleve:'+b.classe_id+':'+b.identifiant,now())]);if(result[1].meta.changes!==1)fail(409,'Compte modifié, reconnecte-toi.');return json({ok:true,profil:profile(e,env)},200,{'Set-Cookie':cookie('college_eleve',t,14400)});}
 if(path==='logout'&&method==='POST'){const t=token(req,'college_eleve');if(t)await stmt(env,'DELETE FROM sessions WHERE token_hash=?',await digest(t)).run();return json({ok:true},200,{'Set-Cookie':cookie('college_eleve','',0)});}
 if(path==='formative/bilans'&&method==='GET')return formativeBilansRoute(req,env);
 if(path==='replay/bilans'&&method==='GET')return replayBilansRoute(req,env);
 if(path==='remediation'||path==='remediation/save')return remediationRoute(req,env,path,b);
 if(path.startsWith('delta/'))return deltaRoute(req,env,path,b);
 if((path==='livret/defi'&&method==='GET')||(path==='livret/reponse'&&method==='POST'))return itemChallengeRoute(req,env,path,b);
 if(path==='livret/capsules'&&method==='GET')return itemVideoRoute(req,env,path,b);
 if(path==='livret/detaille'&&method==='GET')return detailedLedgerRoute(req,env);
 if(path==='livret'&&method==='GET'){const s=await student(req,env);if(s.changement_obligatoire)fail(403,'Change d’abord ton mot de passe.');const rows=(await stmt(env,"SELECT c.code,c.nom,COALESCE(v.niveau,0) AS niveau FROM competences c LEFT JOIN validations v ON v.competence_id=c.id AND v.eleve_id=? WHERE c.code IN ('CH','MO','RE','RA','CA','CO')",s.eleve_id).all()).results;if(rows.length!==6)fail(503,'Référentiel de compétences incomplet.');const by=new Map(rows.map(r=>[r.code,r]));return json({competences:Object.keys(FOURTH_SKILLS).map(code=>({code,nom:FOURTH_SKILLS[code],niveau:by.get(code).niveau}))});}
 if(path==='competences'||path.startsWith('competences/'))return fourthRoute(req,env,path,b);
 if(path.startsWith('alchimiste/'))return alchemyRoute(req,env,path,b);
 if(path.startsWith('avatar/')||path.startsWith('pyramides/'))return miniRoute(req,env,path,b);
 if(path==='rpm/save'&&method==='POST')return rpmSave(req,env,b);
 if(path==='expeditions/defi'||path==='expeditions/reponse')return arcadeSkillRoute(req,env,path,b);
 if(path.startsWith('expeditions/'))return arcadeRoute(req,env,path,b);
 if(path==='brevet/skills'||path.startsWith('brevet/skills/'))return brevetSkillRoute(req,env,path,b);
 if(path.startsWith('brevet/'))return brevetRoute(req,env,path,b);
 if(path.startsWith('dnb/'))fail(410,'Ancien parcours V28 retiré. Utilise le RPG.');
 if(path==='me'&&method==='GET')return json({profil:profile(await student(req,env),env)});
 if(path==='password'&&method==='POST'){const s=await student(req,env);if(!validPassword(b.nouveau)||typeof b.actuel!=='string'||b.actuel.length>128||b.nouveau===b.actuel)fail(400,'Choisis un nouveau mot de passe différent, de 12 à 128 caractères.');await limit(env,'change:'+s.compte_id,8,900);if(!await verify(env,b.actuel,s.mot_de_passe_hash))fail(401,'Mot de passe actuel incorrect.');const h=await hashPassword(env,b.nouveau);const t=rand();const result=await env.DB.batch([stmt(env,`UPDATE comptes SET mot_de_passe_hash=?,changement_obligatoire=0,date_modification=CURRENT_TIMESTAMP WHERE id=? AND mot_de_passe_hash=? AND EXISTS(SELECT 1 FROM sessions WHERE token_hash=? AND expiration>?) AND EXISTS(SELECT 1 FROM eleves WHERE id=? AND actif=1)`,h,s.compte_id,s.mot_de_passe_hash,s.token_hash,iso(now()),s.eleve_id),stmt(env,'DELETE FROM sessions WHERE compte_id=? AND EXISTS(SELECT 1 FROM comptes WHERE id=? AND mot_de_passe_hash=?)',s.compte_id,s.compte_id,h),stmt(env,`INSERT INTO sessions(token_hash,compte_id,expiration) SELECT ?,id,? FROM comptes WHERE id=? AND mot_de_passe_hash=?`,await digest(t),iso(now()+14400),s.compte_id,h)]);if(result[0].meta.changes!==1)fail(409,'Compte modifié, reconnecte-toi.');return json({ok:true,profil:profile({...s,changement_obligatoire:0},env)},200,{'Set-Cookie':cookie('college_eleve',t,14400)});}
 fail(404,'Route inconnue.');
}

async function freePage(req,env){
 const u=new URL(req.url),path=u.pathname.slice('/libre'.length);
 if(['/dnb','/dnb/','/dnb/index.html','/dnb/index'].includes(path))return Response.redirect(new URL('/libre/dnb/chronolithe.html',req.url),302);
 for(const kind of ['pyramides','alchimiste'])if([`/${kind}`,`/${kind}/index`].includes(path)){u.pathname=`/libre/${kind}/`;return Response.redirect(u,302);}
 const match=/^\/(dnb|pyramides|alchimiste|shared)\/(.*)$/.exec(path);if(!match)return new Response('Introuvable',{status:404});
 const [,kind,name]=match;const dnb=kind==='dnb';
 if(dnb&&RPM_PAGES.has(name+'.html')){u.pathname='/libre'+path+'.html';return Response.redirect(u,302);}
 const page=kind==='shared'?false:dnb?RPM_PAGES.has(name):name===''||name==='index.html';
 const asset=/^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\.(?:js|mjs|svg|webp|css)$/.test(name);
 if(!page&&!asset)return new Response('Introuvable',{status:404});
 if(!['GET','HEAD'].includes(req.method))return new Response('Méthode refusée',{status:405});
 // The shared original assets are fetched internally, not via a second worker request.
 u.pathname=dnb&&name==='college-rpm.js'?'/dnb/libre-rpm.js':page?(dnb?path.replace(/\.html$/,''):`/${kind}/`):path;
 u.search='';const assetReq=new Request(u,{method:req.method});let res=await env.ASSETS.fetch(assetReq);
 // Pages can canonically redirect .html to a clean URL. Follow only same-origin asset redirects, never send a student out of /libre.
 for(let hop=0;page&&hop<4&&[301,302,303,307,308].includes(res.status);hop++){const loc=res.headers.get('Location');if(!loc)break;const dest=new URL(loc,u);if(dest.origin!==u.origin||!(dest.pathname.startsWith('/'+kind+'/')||dest.pathname==='/'+kind))break;u.pathname=dest.pathname;res=await env.ASSETS.fetch(new Request(u,{method:req.method}));}
 if(page&&res.status===404){u.pathname=dnb?path:`/${kind}/index.html`;res=await env.ASSETS.fetch(new Request(u,{method:req.method}));}
 if(page&&[301,302,303,307,308].includes(res.status))return new Response('Aventure temporairement indisponible. Retour à l’accueil : /',{status:503,headers:{'Cache-Control':'no-store'}});
 if(!res.ok||!page||req.method==='HEAD')return res;
 let markup=await res.text();
 if(dnb){markup=markup.replace(/(<script\s+src=["']college-rpm\.js(?:\?[^"']*)?["'][^>]*>)/,'<script src="campaign-replay-r04.js"></script>$1').replace('/*RPM_BOOTSTRAP*/','/* mode libre */').replaceAll('/college?compte=1','/').replaceAll('/pyramides/index.html?avatar=1','/libre/pyramides/index.html?avatar=1&retour=dnb').replace('← Mon compte','← Toutes les aventures');}
 let h=new Headers(res.headers);for(const key of ['Content-Length','Content-Encoding','ETag'])h.delete(key);
 h.set('Cache-Control','no-store');h.set('Referrer-Policy','no-referrer');h.set('X-Content-Type-Options','nosniff');h.set('X-Frame-Options','DENY');
 h.set('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; connect-src 'none'; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none'");
 return new Response(markup,{status:200,headers:h});
}

export default{async fetch(req,env){const path=new URL(req.url).pathname;if(path.startsWith('/libre/'))return freePage(req,env);if(['/arcades/','/arcades/index.html','/arcades'].includes(path)){if(!['GET','HEAD'].includes(req.method))return new Response('Méthode refusée',{status:405});const u=new URL(req.url);u.pathname='/arcades/';let res=await env.ASSETS.fetch(new Request(u,req));const h=new Headers(res.headers);h.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src "+(u.searchParams.get('compte')==='1'?"'self'":"'none'")+"; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'none'");h.set('Referrer-Policy','no-referrer');return new Response(res.body,{status:res.status,headers:h});}if(!path.startsWith(PREFIX)){if(path==='/alchimiste'||path==='/alchimiste/index'){return Response.redirect(new URL('/alchimiste/',req.url),302);}if(['/alchimiste/','/alchimiste/index.html'].includes(path))return miniPage(req,env,'alchimiste');if(path==='/pyramides'||path==='/pyramides/index'){const u=new URL(req.url);u.pathname='/pyramides/';return Response.redirect(u,302);}if(['/pyramides/','/pyramides/index.html'].includes(path))return miniPage(req,env);if(path==='/'||path==='/index.html'||path==='/index')return env.ASSETS.fetch(new Request(new URL('/',req.url),req));if(['/dnb','/dnb/','/dnb/index.html','/dnb-classe','/dnb-classe.html'].includes(path))return Response.redirect(new URL('/dnb/chronolithe.html',req.url),302);if(path.startsWith('/dnb/')){const name=path.slice(5);if(RPM_PAGES.has(name))return rpmPage(req,env,path);if(RPM_PAGES.has(name+'.html'))return Response.redirect(new URL(path+'.html',req.url),302);if(!/\.(?:js|mjs|svg|webp)$/.test(name))return new Response('Introuvable',{status:404});}const res=await env.ASSETS.fetch(req);if(path==='/college'||path==='/college.html'||path==='/dnb-classe'||path==='/dnb-classe.html'){const h=new Headers(res.headers);h.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");h.set('Cache-Control','no-store');h.set('Referrer-Policy','no-referrer');h.set('X-Content-Type-Options','nosniff');return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h});}return res;}try{return await route(req,env,path.slice(PREFIX.length));}catch(e){if(e instanceof HttpError)return json({ok:false,erreur:e.message},e.status);return json({ok:false,erreur:'Service temporairement indisponible.'},503);}}};
