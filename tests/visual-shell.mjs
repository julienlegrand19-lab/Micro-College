import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const home=await readFile('dist-preview/index.html','utf8');
const css=await readFile('dist-preview/accueil.css','utf8');
const art=await readFile('dist-preview/catalogue/sanctuaire-v52.svg','utf8');
assert.equal((home.match(/<article class="game" data-world=/g)||[]).length,9);
assert.equal((home.match(/href="\/arcades\/\?jeu=/g)||[]).length,6);
for(const world of ['dnb/chronolithe.html','pyramides/','alchimiste/'])assert.ok(home.includes('href="/libre/'+world+'"'));
assert.ok(home.includes('/catalogue/sanctuaire-v52.svg'));
assert.ok(home.includes('Version de prévisualisation'));
assert.ok(css.includes('RPM V52.1'));
assert.ok(art.startsWith('<svg'));assert.ok(!/<script|<foreignObject|https?:[^"]*?(?!www.w3.org)/i.test(art.replace('http://www.w3.org/2000/svg','')));
for(const path of ['dnb/chronolithe.html','pyramides/index.html','alchimiste/index.html','arcades/index.html']){
 const content=await readFile('dist-preview/'+path,'utf8');
 assert.ok(content.includes('/shared/rpm-shell.css'),path);
 assert.ok(content.includes('class="rpm-shell '),path);
}
console.log('18 contrôles de structure et de ressources graphiques réussis');
