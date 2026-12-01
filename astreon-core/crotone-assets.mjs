// Exact asset fingerprints from film manifests; no images are bundled.
export const references=Object.freeze([
  {
    "path": "facial/decors/rue_crotone.png",
    "kind": "decor",
    "label": "Rue originale de Crotone (pack V12)",
    "bytes": 3402510,
    "sha256": "312f3f327d308ef804e05e84e422865dd0266e4ebf69e5b1d21d74e145a088d5"
  },
  {
    "actor": "Daphné",
    "id": "profil_droit",
    "yaw_deg": 90,
    "path": "poses_v154/Daphné/profil_droit.png",
    "size": [
      141,
      510
    ],
    "sha256": "176ee111d6b4a96c251fccf4bd0111b7fd53c5f9360e4065c9f5cb8202561618",
    "anchor_px": [
      83,
      498
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Daphné · profil_droit"
  },
  {
    "actor": "Daphné",
    "id": "trois_quarts_dos_droit",
    "yaw_deg": 135,
    "path": "poses_v154/Daphné/trois_quarts_dos_droit.png",
    "size": [
      150,
      511
    ],
    "sha256": "655f5f0464e07b23911132608a2527db27a390f5098158ab264db3bf428a9173",
    "anchor_px": [
      84,
      499
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Daphné · trois_quarts_dos_droit"
  },
  {
    "actor": "Daphné",
    "id": "dos",
    "yaw_deg": 180,
    "path": "poses_v154/Daphné/dos.png",
    "size": [
      165,
      511
    ],
    "sha256": "494ba2bbafda530d135b46c58961817bb91c7df6215b0a41271a84f1d36b21d5",
    "anchor_px": [
      87,
      499
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Daphné · dos"
  },
  {
    "actor": "Léon",
    "id": "profil_droit",
    "yaw_deg": 90,
    "path": "poses_v154/Léon/profil_droit.png",
    "size": [
      152,
      524
    ],
    "sha256": "f7e49e62e600cf75e61fde742df7f852f4afadbd6d22f6aee8fe9ddb5b116438",
    "anchor_px": [
      93.5,
      512
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Léon · profil_droit"
  },
  {
    "actor": "Léon",
    "id": "trois_quarts_dos_droit",
    "yaw_deg": 135,
    "path": "poses_v154/Léon/trois_quarts_dos_droit.png",
    "size": [
      163,
      524
    ],
    "sha256": "4b1125691c22245375877460ee78e54a4b64dbdad319c2c56bc3b5498a3827a0",
    "anchor_px": [
      95,
      512
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Léon · trois_quarts_dos_droit"
  },
  {
    "actor": "Léon",
    "id": "dos",
    "yaw_deg": 180,
    "path": "poses_v154/Léon/dos.png",
    "size": [
      181,
      523
    ],
    "sha256": "611bcce07f015b48287292a89b5fd3afea9e131784293d2ed2ac3a29fed5f8c1",
    "anchor_px": [
      106,
      511
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Léon · dos"
  },
  {
    "actor": "Nikos",
    "id": "profil_droit",
    "yaw_deg": 90,
    "path": "poses_v154/Nikos/profil_droit.png",
    "size": [
      146,
      499
    ],
    "sha256": "9aaa3e53daf3b142ca80b5401a9a4fa9927cbb43645841e7c060aad95db2035a",
    "anchor_px": [
      93,
      487
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Nikos · profil_droit"
  },
  {
    "actor": "Nikos",
    "id": "trois_quarts_dos_droit",
    "yaw_deg": 135,
    "path": "poses_v154/Nikos/trois_quarts_dos_droit.png",
    "size": [
      157,
      498
    ],
    "sha256": "e1aa27a32956eb43244b9c12d7ffe6df3dc3b43790352b195a43b0411920eeed",
    "anchor_px": [
      87,
      486
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Nikos · trois_quarts_dos_droit"
  },
  {
    "actor": "Nikos",
    "id": "dos",
    "yaw_deg": 180,
    "path": "poses_v154/Nikos/dos.png",
    "size": [
      175,
      498
    ],
    "sha256": "f050c01dac2bdc6e90fa99c66bf0f151c6e9841581be60ac339ac831e7d985ce",
    "anchor_px": [
      100,
      486
    ],
    "status": "candidate",
    "source": "generated_turnaround_v154",
    "calibrated": false,
    "kind": "pose",
    "label": "Nikos · dos"
  }
]);
export async function inspectAsset(file,decode=createImageBitmap,digest=(bytes)=>crypto.subtle.digest('SHA-256',bytes)){
 if(file.size>12*1024*1024)throw Error('Fichier trop volumineux (12 Mio maximum)');
 const bytes=await file.arrayBuffer();
 const hash=Array.from(new Uint8Array(await digest(bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 const ref=references.find(r=>r.sha256===hash);
 if(!ref)throw Error('Empreinte inconnue : fichier non importé');
 if(ref.bytes!==undefined&&ref.bytes!==bytes.byteLength)throw Error('Taille incohérente');
 const bitmap=await decode(file);
 if((ref.size&&(bitmap.width!==ref.size[0]||bitmap.height!==ref.size[1]))||bitmap.width<1||bitmap.height<1||bitmap.width*bitmap.height>24e6){bitmap.close?.();throw Error('Dimensions incohérentes');}
 return {ref,bitmap,file};
}
export function candidateFor(records,actor,yaw=90){return records.find(r=>r.ref.kind==='pose'&&r.ref.status==='candidate'&&r.ref.actor===actor&&r.ref.yaw_deg===yaw)||null;}
