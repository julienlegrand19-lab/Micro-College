/* RPM V0.32 — persistent story and optional discoveries. */
import {fragmentKeys,finalKey} from './temporal-finale.mjs';
export const worlds=[
{page:'crotone',name:'Crotone',mentor:'Pythagore',topic:'Pythagore',intro:'Lyra : Le premier fragment se cache dans un pont que Vesper a fissuré. Cherche les habitants du marché ; leur savoir te permettra de le traverser.',reward:'La corde des bâtisseurs te rappelle que les mesures peuvent révéler un angle droit.'},
{page:'thales',name:'Gizeh',mentor:'Thalès',topic:'Thalès',intro:'Lyra : Vesper a brisé les proportions du Nil. Observe les ombres et écoute les habitants avant de restaurer les mécanismes du temple.',reward:'Les rapports égaux relient les longueurs de figures semblables.'},
{page:'alexandria',name:'Alexandrie',mentor:'Ptolémée',topic:'Trigonométrie',intro:'Lyra : La nuit est tombée sur le port. Le fragment suivant ne répond qu’aux instruments orientés vers les étoiles.',reward:'Tu sais relier un angle aigu aux longueurs d’un triangle rectangle.'},
{page:'baghdad',name:'Bagdad',mentor:'Al-Khwārizmī',topic:'Double distributivité',intro:'Lyra : Vesper a mélangé les tablettes des scribes. Retrouve les quatre produits et rassemble les termes semblables.',reward:'Chaque terme d’un facteur multiplie chaque terme de l’autre.'},
{page:'pisa',name:'Pise',mentor:'Fibonacci',topic:'Fractions',intro:'Lyra : Les marchands ne peuvent plus partager leurs cargaisons. Rends-leur des comptes exacts, puis explore leur coffre.',reward:'Les fractions équivalentes représentent le même nombre.'},
{page:'euclid',name:'Alexandrie antique',mentor:'Euclide',topic:'Identités remarquables',intro:'Lyra : Voici le dernier savoir. Les mosaïques brisées révèlent la structure des identités remarquables.',reward:'La géométrie éclaire les trois identités remarquables.'}];
function readJSON(read,key){try{return JSON.parse(read(key))}catch{return null}}
export function journal(read){let chain=true;return worlds.map((w,i)=>{let r=readJSON(read,fragmentKeys[i]);let available=chain,done=available&&(i===0?r===true:r?.rune===true);chain=done;return {...w,available,done}})}
export function completed(read){return journal(read).every(w=>w.done)&&readJSON(read,finalKey)?.defeated===true}
export function localJournal(read){const entries=journal(read);return {entries,finished:completed(read),count:entries.filter(w=>w.done).length}}
