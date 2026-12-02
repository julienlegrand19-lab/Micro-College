/* RPG progression shared by future historical worlds. Optional quests never affect marks. */
export const extras=[
{id:'melissa',name:'Mélissa',x:330,y:315,kind:'npc',actor:'Marchand',color:'#b17b56'},
{id:'lost',name:'Bourse oubliée',x:910,y:340,kind:'pickup'},
{id:'cache',name:'Coffre discret',x:110,y:480,kind:'chest'},
{id:'artisan',name:'Artisan',x:775,y:315,kind:'npc',actor:'Artisan',color:'#617f9a'}];
export const gear={
 travel:{name:'Tenue de voyage',character:'ranger',color:'#577151',description:'La tenue initiale du voyageur.'},
 bronze:{name:'Armure de bronze',character:'knight',color:'#a77949',description:'Une protection supplémentaire : 4 vies lors du prochain duel.'},
 azure:{name:'Cape azur',character:'ranger',color:'#3c8195',description:'Une cape offerte par Mélissa. Purement cosmétique.'}};
export function cleanRPG(raw){let found=raw?.found===true,returned=found&&raw?.returned===true,cache=raw?.cache===true,crafted=cache&&raw?.crafted===true,owned=['travel',...(returned?['azure']:[]),...(crafted?['bronze']:[])];return {found,returned,cache,crafted,equipped:owned.includes(raw?.equipped)?raw.equipped:'travel',voice:raw?.voice===true}}
export function owned(s){return ['travel',...(s.returned?['azure']:[]),...(s.crafted?['bronze']:[])]}
export function sideAction(s,id){switch(id){case 'lost':if(s.found)return 'already';s.found=true;return 'found';case 'melissa':if(s.returned)return 'already';if(!s.found)return 'request';s.returned=true;return 'returned';case 'cache':if(s.cache)return 'already';s.cache=true;return 'cache';case 'artisan':if(s.crafted)return 'already';if(!s.cache)return 'request';s.crafted=true;return 'crafted';default:return 'unknown'}}
export function equip(s,id){if(!owned(s).includes(id))return false;s.equipped=id;return true}
export function maxLife(s){return s.equipped==='bronze'?4:3}
export function mapPoints(s){return extras.filter(q=>q.id!=='lost'||!s.found).map(q=>({...q,done:q.id==='melissa'?s.returned:q.id==='cache'?s.cache:q.id==='artisan'?s.crafted:false}))}
