import {createCompetencyPanel} from './competences-visibles.mjs';
for(const card of document.querySelectorAll('article.game[data-world]')){
 const id=({ 'delta-relatifs':'delta','delta-pyramides':'pyramides'})[card.dataset.world]||card.dataset.world;
 const body=card.querySelector('.game-body');if(!body||body.querySelector('[data-game-competencies]'))continue;
 const panel=createCompetencyPanel(document,id,{compact:true});if(panel){const foot=body.querySelector('.card-foot');if(foot)foot.before(panel);else body.append(panel);}
}
