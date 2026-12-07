// RC13 — presentation-only deduplication, separate from fixed-step simulation.
export function setAttr(node,name,value){if(!node)return false;const v=String(value);if(node.getAttribute(name)===v)return false;node.setAttribute(name,v);return true;}
export function setText(node,value){if(!node||node.textContent===value)return false;node.textContent=value;return true;}
export function setDisabled(node,value){if(!node||node.disabled===!!value)return false;node.disabled=!!value;return true;}
export function changeGate(){let previous=Symbol('initial');return {changed(value){if(Object.is(value,previous))return false;previous=value;return true;},reset(){previous=Symbol('initial');}};}
export function visibleRange(camera,width=960,margin=220){return [camera-margin,camera+width+margin];}
export function inRange(x,range){return Number.isFinite(x)&&x>=range[0]&&x<=range[1];}
export function createSceneryBudget(root,sites){
 const nodes=[];for(const [i,s] of sites.entries()){for(const selector of ['[data-zone-object="'+i+'"]','[data-explore-station="'+i+'"]','[data-restoration="'+i+'"]','[data-live-station="'+i+'"]']){const el=root.querySelector(selector);if(el)nodes.push({el,x:s.x});}const mid=root.querySelector('[data-mid-prop="'+i+'"]');if(mid)nodes.push({el:mid,x:s.x+205});}
 let last=null;
 return {update(camera){const range=visibleRange(camera),signature=nodes.map(n=>inRange(n.x,range)?'1':'0').join('');if(signature===last)return 0;last=signature;let changes=0;for(let i=0;i<nodes.length;i++)changes+=Number(setAttr(nodes[i].el,'data-render-visible',signature[i]==='1'?'true':'false'));return changes;},count:nodes.length};
}
