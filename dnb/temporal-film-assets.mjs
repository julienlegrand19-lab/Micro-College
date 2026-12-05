/* Film assets: exact fingerprints from Astréon Core efff1a5; no original bytes committed. */
export const filmAssets=[
  {
    "id": "nikos",
    "path": "facial/personnages/Nikos/0.png",
    "bytes": 1164939,
    "sha256": "e8c2bf174f6a89cfa2e0eb22807f85e18764ef59c4cec7c23b7280f318a487b5"
  },
  {
    "id": "daphne",
    "path": "facial/personnages/Daphné/2.png",
    "bytes": 346284,
    "sha256": "a792e6776a665283539cfd7f186e1ed0493231be0a86e20586360a0ac99ef5c8"
  },
  {
    "id": "pyth",
    "path": "facial/personnages/Pythagore/0.png",
    "bytes": 1449202,
    "sha256": "870193319b7a7e0058224b99fa00bf60efa54e0af91c1589dda84ce833b571b3"
  },
  {
    "id": "passante",
    "path": "facial/personnages/Passante/0.png",
    "bytes": 115410,
    "sha256": "5c431b94d4eb8eba314cbac515085ed2de433f6aa48661cb3e1b0a0323279330"
  },
  {
    "id": "marchand",
    "path": "facial/personnages/Marchand/0.png",
    "bytes": 428889,
    "sha256": "eab4c7314a2087a24722e7b21e3f233d3abe0300da46a6273a6e62fe88ec5a67"
  },
  {
    "id": "leon",
    "path": "facial/personnages/Léon/1.png",
    "bytes": 361483,
    "sha256": "43411b2a33759be64f134bedf3dffb653f475aeccfe3fa523ec114b939e8ebd2"
  },
  {
    "id": "decor",
    "path": "facial/decors/rue_crotone.png",
    "bytes": 3402510,
    "sha256": "312f3f327d308ef804e05e84e422865dd0266e4ebf69e5b1d21d74e145a088d5"
  }
];
export function matchAsset(hash,bytes){return filmAssets.find(a=>a.sha256===hash&&a.bytes===bytes)||null}
export function fitImage(w,h,maxW,maxH){if(![w,h,maxW,maxH].every(n=>Number.isFinite(n)&&n>0))return null;let k=Math.min(maxW/w,maxH/h);return {w:w*k,h:h*k}}
export async function verifyFile(file,cryptoAPI=globalThis.crypto){if(!file||!cryptoAPI?.subtle||!filmAssets.some(a=>a.bytes===file.size))return null;let buf=await file.arrayBuffer();let digest=await cryptoAPI.subtle.digest('SHA-256',buf);let hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');return matchAsset(hash,file.size)}
export class FilmPortraits{
 constructor(){this.images=new Map()}
 async import(files){let accepted=0,rejected=0;for(let f of files){try{let a=await verifyFile(f);if(!a){rejected++;continue}let url=URL.createObjectURL(f);try{let img=new Image();img.src=url;await img.decode();let old=this.images.get(a.id);if(old)URL.revokeObjectURL(old.url);this.images.set(a.id,{img,url});accepted++}catch{URL.revokeObjectURL(url);rejected++}}catch{rejected++}}return {accepted,rejected}}
 get(id){return this.images.get(id)?.img||null}
 clear(){for(let a of this.images.values())URL.revokeObjectURL(a.url);this.images.clear()}
}
