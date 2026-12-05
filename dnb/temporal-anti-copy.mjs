/* V0.55 — deterministic variants and observable copy/capture shortcuts.
No web API reliably reports operating-system screenshots. */
export function variant(base,seed,revision=0){
 if(!Number.isInteger(seed)||!Number.isInteger(revision)||revision<0)return base;
 let q={...base,fields:base.fields.map(f=>({...f,options:f.options?.slice()}))},n=((seed%60+60)%60+revision)%60;
 let f=q.fields,change=(i,v)=>{f[i].answer=v},select=(i,options,answer)=>{f[i].options=options;change(i,answer)};
 if(q.id==='pyth'){let triples=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41]],k=1+Math.floor(n/5),[a,b,h]=triples[n%5].map(x=>x*k);q.question='Le triangle ABC du pont est rectangle en A. AB = '+a+' m et AC = '+b+' m. Calcule BC en complétant la démonstration.';change(2,h);q.explain='Je sais que ABC est rectangle en A. D’après le théorème de Pythagore, BC² = AB² + AC². En remplaçant : BC² = '+a+'² + '+b+'² = '+h*h+', donc BC = '+h+' m.'}
 if(q.id==='thales'){let m=2+n%6,b=m+3+Math.floor(n/6),a=2*m,c=2*b;let equal=n%2===0;if(!equal)c+=1;let r=m+'/'+b,s=a+'/'+c,comparison=r+(equal?' = ':' ≠ ')+s; q.question='A, M, B sont alignés dans cet ordre ; A, N, C également. AM = '+m+' m, AB = '+b+' m, AN = '+a+' m, AC = '+c+' m. Les droites (MN) et (BC) sont-elles parallèles ? Complète la démonstration.';select(0,[r+' = '+s,r+' ≠ '+s,m+'/'+a+' = '+b+'/'+a],comparison);change(1,equal?'la réciproque du théorème de Thalès':'la contraposée du théorème de Thalès');change(2,equal?'(MN) ∥ (BC)':'(MN) et (BC) ne sont pas parallèles');q.explain='Je sais que les points sont alignés dans le même ordre. Je compare AM/AB et AN/AC. Produits en croix AM × AC et AN × AB : '+m+' × '+c+' = '+m*c+' ; '+a+' × '+b+' = '+a*b+'. '+(equal?'Les rapports sont égaux : réciproque de Thalès, les droites sont parallèles.':'Les rapports diffèrent : contraposée de Thalès, les droites ne sont pas parallèles.')}
 if(q.id==='trig'){let h=12+2*n;q.question='Le triangle ABC est rectangle en A. BC = '+h+' m et l’angle ABC mesure 30°. Détermine AC.';change(3,h/2);q.explain='Je sais que ABC est rectangle en A. sin(∠ABC) = AC/BC. En remplaçant : sin(30°) = AC/'+h+'. Donc AC = '+h+' × sin(30°) = '+h/2+' m.'}
 if(q.id==='distrib'){let a=2+n%5,b=1+Math.floor(n/5),c=3+n%4;q.question='Développe et réduis ('+a+'x − '+b+')(x + '+c+'). Complète les coefficients de ax² + bx + c.';change(0,a);change(1,a*c-b);change(2,-b*c);q.explain='Coefficient de x² : '+a+' ; coefficient de x : '+(a*c-b)+' ; constante : '+(-b*c)+'.'}
 if(q.id==='fraction'){let d=3+n%10,k=2+Math.floor(n/10);q.question='Calcule exactement 2/3 − 1/'+d+' × 1/'+k+'. Respecte les priorités.';f[0].label='Produit 1/'+d+' × 1/'+k;change(0,[1,d*k]);change(1,[2*d*k-3,3*d*k]);q.explain='Produit : 1/'+(d*k)+' ; résultat : '+(2*d*k-3)+'/'+(3*d*k)+' (ou fraction équivalente).'}
 if(q.id==='identity'){let a=2+n%10,b=2+Math.floor(n/10);q.question='Factorise '+a*a+'x² − '+b*b+' sous la forme (ax − b)(ax + b), a et b positifs.';change(1,a);change(2,b);q.explain='('+a+'x − '+b+')('+a+'x + '+b+').'}
 // rotate the displayed options independently of their correctness
 for(let [i,x] of f.entries())if(x.options){let shift=(n+i)%x.options.length;x.options=x.options.slice(shift).concat(x.options.slice(0,shift))}
 return q;
}
export function captureShortcut(e){let key=String(e.key||'').toLowerCase();return key==='printscreen'||e.code==='PrintScreen'||(e.metaKey&&e.shiftKey&&['s','3','4','5'].includes(key))}
export function canRenew(s){return s?.format==='mixed-v53'&&s.anti===true&&s.stage<6&&!Object.hasOwn(s.first,s.stageId||['pyth','thales','trig','distrib','fraction','identity'][s.stage])}
export function renew(s){if(!canRenew(s))return false;s.revisions[s.stage]=(s.revisions[s.stage]+1)%60;s.renewals=Math.min(100000,(s.renewals||0)+1);return true}
