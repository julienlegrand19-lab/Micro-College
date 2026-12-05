// Victory art is decorative. It never grants items, awards points or alters saves.
export function rewardKind(label=''){
 const s=String(label).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(s.includes('cape'))return 'cape';
 if(s.includes('dragon'))return 'dragon';
 if(s.includes('diademe')||s.includes('amulette'))return 'jewel';
 if(s.includes('baton'))return 'staff';
 if(s.includes('cristal'))return 'crystal';
 return 'token';
}
export const rewardImage=label=>'/shared/reward-'+rewardKind(label)+'.svg';
export const chestImage='/shared/victory-chest-v52.svg';
