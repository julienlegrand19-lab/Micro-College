/* V0.16 — artwork independent of collision and simulation.
 The 960x540 world always retains its coordinates. */
export function validArtwork(w,h){return Number.isFinite(w)&&Number.isFinite(h)&&w>=960&&h>=540&&w<=8192&&h<=8192&&Math.abs(w/h-16/9)<.001}
export class ArtworkLayer{
 constructor(){this.image=null;this.url=null;this.bundled=null;this.custom=false;this.generation=0}
 async loadBundled(url){try{let img=new Image();img.src=url;await img.decode();if(!validArtwork(img.naturalWidth,img.naturalHeight))return false;this.bundled=img;if(!this.custom)this.image=img;return true}catch{return false}}
 async importFile(file){if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>20*1024*1024)return 'format';let token=++this.generation,url=URL.createObjectURL(file);try{let img=new Image();img.src=url;await img.decode();if(token!==this.generation)return 'cancelled';if(!validArtwork(img.naturalWidth,img.naturalHeight))return 'dimensions';if(this.url)URL.revokeObjectURL(this.url);this.url=url;this.image=img;this.custom=true;return 'ok'}catch{return 'decode'}finally{if(this.url!==url)URL.revokeObjectURL(url)}}
 reset(){this.generation++;if(this.url)URL.revokeObjectURL(this.url);this.url=null;this.custom=false;this.image=this.bundled}
 draw(c){if(!this.image)return false;c.drawImage(this.image,0,0,960,540);return true}
}
