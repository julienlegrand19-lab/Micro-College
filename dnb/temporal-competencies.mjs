/* RPM V0.51 — curriculum map, not a competency assessment.
 * Labels shortened from the teacher's Cycle 4 PRONOTE screenshots.
 * Codes are internal to RPM, not PRONOTE import identifiers. */
export const families=Object.freeze({
 CH:{label:'Chercher',domains:['D2','D4']},
 MO:{label:'Modéliser',domains:['D1.3','D2','D4']},
 RE:{label:'Représenter',domains:['D1.3','D5']},
 RA:{label:'Raisonner',domains:['D2','D3','D4']},
 CA:{label:'Calculer',domains:['D4']},
 CO:{label:'Communiquer',domains:['D1.1','D3']}
});
const labels={
 CH:['Extraire les informations utiles d’un document','S’engager dans une démarche scientifique','Tester plusieurs pistes de résolution','Décomposer un problème en sous-problèmes'],
 MO:['Reconnaître un modèle mathématique','Traduire une situation réelle en langage mathématique','Comprendre et utiliser une simulation numérique ou géométrique','Valider ou invalider un modèle'],
 RE:['Choisir et mettre en relation des cadres adaptés','Produire et utiliser plusieurs représentations des nombres','Représenter des données statistiques','Utiliser, produire et mettre en relation des représentations de solides'],
 RA:['Résoudre des problèmes impliquant des grandeurs variées','Mener collectivement une investigation','Démontrer : utiliser un raisonnement logique et des règles établies','Fonder et défendre ses jugements sur des résultats établis'],
 CA:['Calculer avec des nombres rationnels, exactement ou approximativement','Contrôler la vraisemblance de ses résultats','Calculer en utilisant le langage algébrique'],
 CO:['Faire le lien entre langage naturel et langage algébrique','Expliquer sa démarche à l’oral ou à l’écrit','Vérifier la validité d’une information et distinguer objectif et subjectif']
};
export const skills=Object.freeze(Object.fromEntries(Object.entries(labels).flatMap(([family,list])=>list.map((label,i)=>[family+(i+1),Object.freeze({family,label,domains:families[family].domains})]))));
// [topic, primary, optional secondary, evidence kind, level]. Secondary is a teaching target,
// not evidence unless a separate response is collected in a future version.
const entries={
 'crotone:nikos':['Pythagore','CA1','MO2','numeric',1],
 'crotone:daphne':['Réciproque de Pythagore','RA3',null,'property-choice',2],
 'crotone:pyth':['Contraposée de Pythagore','RA3',null,'property-choice',2],
 'crotone:bridge':['Pythagore','CA1','MO2','numeric',1],
 'crotone:gate':['Réciproque de Pythagore','RA3',null,'property-choice',2],
 'crotone:boss':['Contraposée de Pythagore','RA3',null,'property-choice',2],
 'thales:shadow':['Proportionnalité des ombres','CA1','MO1','numeric',1],
 'thales:bridge':['Thalès en papillon','CA1','RE1','numeric',2],
 'thales:gate':['Réciproque de Thalès','RA3',null,'property-choice',2],
 'thales:falsegate':['Contraposée de Thalès','RA3',null,'property-choice',2],
 'thales-temple:measure':['Thalès : longueur','CA1','MO1','numeric',1],
 'thales-temple:alignment':['Thalès : parallélisme','RA3',null,'binary-choice',2],
 'thales-temple:guardian':['Thalès : non-parallélisme','RA3',null,'binary-choice',2],
 'alexandria:sine':['Sinus : longueur','CA1','MO2','formula-number',2],
 'alexandria:cosine':['Cosinus : longueur','CA1','MO2','formula-number',2],
 'alexandria:tangent':['Tangente : longueur','CA1','MO2','formula-number',2],
 'alexandria:angle':['Tangente : angle','CA1','MO2','formula-number',2],
 'alexandria-temple:dial':['Cosinus : angle','CA1','RE1','numeric',2],
 'alexandria-temple:constellation':['Tangente : angle','RA1','RE1','choice',2],
 'alexandria-temple:guardian':['Sinus : hauteur','CA1','MO2','numeric',2],
 'baghdad:courtyard':['Double distributivité','CA3','MO2','coefficients',1],
 'baghdad:workshop':['Double distributivité','CA3','MO2','coefficients',1],
 'baghdad:archive':['Double distributivité : signes','CA3',null,'coefficients',2],
 'baghdad:seal':['Double distributivité : signes','CA3',null,'coefficients',2],
 'baghdad-temple:missing':['Coefficient inconnu','CA3','RA1','numeric',2],
 'baghdad-temple:error':['Erreur de signe','CA3','RA4','choice',2],
 'baghdad-temple:guardian':['Double distributivité','CA3',null,'coefficients',2],
 'pisa:cloth':['Addition de fractions','CA1','MO2','fraction',1],
 'pisa:grain':['Soustraction de fractions','CA1','MO2','fraction',1],
 'pisa:cargo':['Multiplication de fractions','CA1','MO2','fraction',1],
 'pisa:oil':['Division de fractions','CA1','MO2','fraction',1],
 'pisa-temple:reduce':['Fraction irréductible','CA1','RE2','fraction',1],
 'pisa-temple:priority':['Priorités opératoires','CA1','CH4','fraction',2],
 'pisa-temple:guardian':['Calcul combiné de fractions','CA1','CH4','fraction',2],
 'euclid:sum':['Carré d’une somme','CA3','RE1','coefficients',1],
 'euclid:difference':['Carré d’une différence','CA3','RE1','coefficients',2],
 'euclid:conjugate':['Différence de carrés','CA3','RE1','coefficients',2],
 'euclid:factor':['Factorisation','CA3','RE1','coefficients',2],
 'euclid-temple:missing':['Double produit','CA3',null,'numeric',2],
 'euclid-temple:error':['Carré d’une différence','CA3','RA4','choice',2],
 'euclid-temple:guardian':['Différence de carrés','CA3',null,'coefficients',2],
 'vesper:pyth':['Pythagore','CA1','MO2','choice',2],
 'vesper:thales':['Thalès','CA1','MO1','choice',2],
 'vesper:trig':['Trigonométrie','CA1','MO2','choice',2],
 'vesper:distrib':['Double distributivité','CA3',null,'choice',2],
 'vesper:fraction':['Fractions','CA1','CH4','choice',2],
 'vesper:identity':['Identités remarquables','CA3','RE1','choice',2]
};
export const challenges=Object.freeze(Object.fromEntries(Object.entries(entries).map(([id,[topic,primary,secondary,kind,level]])=>[id,Object.freeze({id,topic,primary,secondary,kind,level,validation:'none',evidence:kind.endsWith('choice')?'recognition-only':'partial-response'})])));
export function challengeFor(world,id){return challenges[world+':'+id]??null}
export function coverage(){return Object.entries(skills).map(([id,s])=>({...s,id,primary:Object.values(challenges).filter(q=>q.primary===id).length,target:Object.values(challenges).filter(q=>q.secondary===id).length}))}
