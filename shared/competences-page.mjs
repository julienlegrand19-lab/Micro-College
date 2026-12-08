import {pageGame,createCompetencyPanel} from './competences-visibles.mjs';
const game=pageGame(location.pathname,location.search);
const main=document.querySelector('main');
if(game&&main&&!main.querySelector('[data-game-competencies]')){
 const panel=createCompetencyPanel(document,game);
 if(panel){const header=main.querySelector(':scope > header, :scope > .intro, :scope > .rpm-intro');if(header)header.after(panel);else main.prepend(panel);}
}
