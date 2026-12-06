import {topicMap,correct} from './catalogue.mjs';
const extra={
 addition:['13 − 5',8],multiplication:['8 × 9',72],division:['56 ÷ 7',8],
 decimaux:['2,45 + 0,3',2.75],fractions:['3/8 de 32',12],
 'angle-droit':['Combien de degrés mesure la moitié d’un angle droit ?',45],
 aires:['Aire en cm² d’un rectangle de 9 cm sur 4 cm',36],
 carres:['√196',14],relatifs:['(−8) × (−5)',40],
 priorites:['25 − 4 × 3',13],proportions:['5 objets coûtent 20 €. Prix de 9 objets en euros ?',36],
 pythagore:['ABC rectangle en A, AB = 7 cm et AC = 24 cm. BC en cm ?',25],
 thales:['M sur [AB], N sur [AC], (MN)//(BC). AM=3, AB=12, AC=20. AN ?',5],
 volumes:['Une pyramide a une aire de base de 36 m² et une hauteur de 5 m. Volume en m³ ?',60],
 litteral:['Solution de 4x + 3 = 31',7],trigo:['Côté opposé 5, hypoténuse 13 : sinus (fraction irréductible) ?', '5/13']
};
export function platformQuestions(id){
 const t=topicMap[id];if(!t||!extra[id])return [];
 const rows=[...t.diagnostic,...t.check,extra[id]].map(([text,answer])=>({text,answer}));
 if(id==='pythagore'){rows[1].text='ABC rectangle en A, AB = 5 cm, AC = 12 cm. BC en cm ?';rows[3].text='ABC rectangle en A, AB = 8 cm, AC = 15 cm. BC en cm ?';}
 return rows;
}
export function crystalAnswer(state,id,value){
 const q=platformQuestions(id)[state.passed.length];if(!q||!correct(value,q.answer))return false;
 state.passed.push(state.stage+':'+state.passed.length);return true;
}
