/* V0.10 — optional interiors and hidden passage. Shared world coordinates. */
export const doors=[
{id:'house-door',name:'Maison de Mélissa',x:105,y:112,zone:'house'},
{id:'forge-door',name:'Atelier de l’artisan',x:818,y:112,zone:'forge'}
];
const leave={id:'inside-exit',name:'Retour au marché',x:480,y:487};
export const rooms={
house:{name:'Maison de Mélissa',fixtures:[{x:280,y:165,w:150,h:65},{x:535,y:175,w:125,h:78}],sites:[leave,{id:'mosaic',name:'Mosaïque ancienne',x:480,y:270},{id:'shelf',name:'Étagère',x:350,y:260},{id:'secret-door',name:'Passage derrière la mosaïque',x:480,y:128}]},
forge:{name:'Atelier de l’artisan',fixtures:[{x:275,y:165,w:135,h:70},{x:555,y:165,w:130,h:70}],sites:[leave,{id:'anvil',name:'Enclume',x:480,y:270},{id:'tools',name:'Outils de l’artisan',x:345,y:268}]},
secret:{name:'Salle oubliée',fixtures:[{x:275,y:150,w:100,h:200},{x:585,y:150,w:100,h:200}],sites:[{id:'secret-exit',name:'Retour à la maison',x:480,y:487},{id:'secret-chest',name:'Coffre oublié',x:480,y:160}]}
};
export function cleanExplore(raw){return {mosaic:raw?.mosaic===true,treasure:raw?.mosaic===true&&raw?.treasure===true,visited:['house','forge','secret'].filter(z=>Array.isArray(raw?.visited)&&raw.visited.includes(z)&&(z!=='secret'||raw?.mosaic===true))}}
export function interiorSites(zone,state){return rooms[zone]?.sites.filter(q=>q.id!=='secret-door'||state.mosaic)||[]}
export function interiorPassable(x,y,zone){let r=rooms[zone];return !!r&&x>=245&&x<=715&&y>=105&&y<=510&&!r.fixtures.some(o=>x>o.x-12&&x<o.x+o.w+12&&y>o.y-10&&y<o.y+o.h+14)}
export function enterRoom(s,zone){if(!Object.hasOwn(rooms,zone)||zone==='secret'&&!s.mosaic)return false;if(!s.visited.includes(zone))s.visited.push(zone);return true}
export function discover(s,id){if(id==='mosaic'){if(s.mosaic)return 'again';s.mosaic=true;return 'revealed'}if(id==='secret-chest'){if(!s.mosaic)return 'locked';if(s.treasure)return 'again';s.treasure=true;return 'treasure'}return 'inspect'}
