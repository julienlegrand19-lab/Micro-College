import {normalizeMini} from './mini-five.mjs';
import {rewards,validateAvatar,defaultAvatar,appearance,missions,alchemyMissions} from './rules.mjs';
const prefix='rpm-libre-v1:';
export const free=location.pathname.startsWith('/libre/');
function read(k){try{return JSON.parse(localStorage.getItem(prefix+k)||'null')}catch{return null}}
function write(k,v){try{localStorage.setItem(prefix+k,JSON.stringify(v));return true}catch{return false}}
function done(kind){const source=kind==='pyramides'?missions:alchemyMissions;const raw=read(kind)||{}, values=[...(Array.isArray(raw.done)?raw.done:[]),...(Array.isArray(raw.earnedDone)?raw.earnedDone:[])];return Array.isArray(values)?source.map(m=>m.id).filter(k=>values.includes(k)):[];}
function fragments(){let n=0;for(const [i,k] of ['astreon-time-v01','astreon-thales-v07','astreon-alexandrie-v22','astreon-bagdad-v24','astreon-pise-v26','astreon-euclide-v28'].entries()){const v=read('dnb:'+k);if(i===0?v===true:v?.rune===true)n++;else break;}return n;}
export function freeOwned(){const extra={"signes": "cape-faille", "pythagore": "diademe-batisseur", "thales": "cristal-proportions", "decimaux": "cape-etoiles", "fractions": "cristal-navigateur", "scratch": "diademe-cyber"};return [...rewards(done('pyramides'),fragments(),done('alchimiste')),...Object.entries(extra).filter(([id])=>read('expedition:'+id)?.earned===true).map(([,item])=>item)];}
export function loadFree(kind){let g=read(kind)||{},a=read('avatar')||{},owned=freeOwned();return {...normalizeMini(kind,g),owned,avatar:validateAvatar(a.avatar,owned)||{...defaultAvatar},customized:!!a.customized};}
export function saveFree(kind,state){const g={schema:2,done:state.done,passed:state.passed,firstQuestions:state.firstQuestions,earnedDone:state.earnedDone,legacy:state.legacy,attempts:state.attempts,practice:state.practice,first:state.first,...(kind==='alchimiste'?{ingredients:state.ingredients,mixture:state.mixture}: {})};const saved=write(kind,g);state.owned=freeOwned();const avatar=validateAvatar(state.avatar,state.owned)||{...defaultAvatar};const personal=write('avatar',{avatar,customized:state.customized,appearance:appearance(avatar)});return saved&&personal;}
