/* Kayıtların ve projenin cihazda saklanması (IndexedDB), ortak yardımcılar */
(function(){const D=window.Depo={};let db=null;const bellek={medya:new Map(),proje:new Map()};
const ac=()=>new Promise(r=>{try{const q=indexedDB.open('ttg-studyo',1);q.onupgradeneeded=()=>{q.result.createObjectStore('medya',{keyPath:'id'});q.result.createObjectStore('proje',{keyPath:'id'})};q.onsuccess=()=>r(q.result);q.onerror=q.onblocked=()=>r(null)}catch(e){r(null)}});
const hazir=ac().then(d=>db=d);const is=(m,kip,f)=>hazir.then(()=>new Promise((r,x)=>{const t=db.transaction(m,kip),q=f(t.objectStore(m));t.oncomplete=()=>r(q&&q.result);t.onerror=t.onabort=()=>x(t.error||q.error)}));
/* yer yoksa ya da tarayıcı izin vermezse sayfa açık kaldığı sürece bellekte tutulur */
D.kalici=true;D.koy=async(m,v)=>{bellek[m].set(v.id,v);await hazir;if(!db){D.kalici=false;return}try{await is(m,'readwrite',s=>s.put(v))}catch(e){D.kalici=false;console.warn('depo',e&&e.name)}};
D.al=async(m,id)=>{if(bellek[m].has(id))return bellek[m].get(id);await hazir;if(!db)return;const v=await is(m,'readonly',s=>s.get(id)).catch(()=>0);if(v)bellek[m].set(id,v);return v};
D.hepsi=async m=>{await hazir;if(db)try{for(const v of await is(m,'readonly',s=>s.getAll()))if(!bellek[m].has(v.id))bellek[m].set(v.id,v)}catch(e){}return[...bellek[m].values()]};
D.sil=async(m,id)=>{bellek[m].delete(id);await hazir;if(db)await is(m,'readwrite',s=>s.delete(id)).catch(()=>0)};
D.kimlik=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* video kütüphanesi yalnızca gerekince yüklenir */
let kt=null;D.kitap=()=>kt=kt||new Promise((r,x)=>{if(window.MB)return r(window.MB);const s=document.createElement('script');s.src='js/lib/medya.min.js';s.onload=()=>r(window.MB);s.onerror=()=>{kt=null;x(new Error('video kütüphanesi yüklenemedi'))};document.head.append(s)});
/* AudioBuffer -> WAV */
D.wav=b=>{const n=b.length,c=Math.min(2,b.numberOfChannels),v=new DataView(new ArrayBuffer(44+n*c*2)),y=(o,s)=>[...s].forEach((h,i)=>v.setUint8(o+i,h.charCodeAt(0)));y(0,'RIFF');v.setUint32(4,36+n*c*2,true);y(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,c,true);v.setUint32(24,b.sampleRate,true);v.setUint32(28,b.sampleRate*c*2,true);v.setUint16(32,c*2,true);v.setUint16(34,16,true);y(36,'data');v.setUint32(40,n*c*2,true);const K=[...Array(c)].map((_,i)=>b.getChannelData(i));let o=44;for(let i=0;i<n;i++)for(let q=0;q<c;q++){const s=Math.max(-1,Math.min(1,K[q][i]));v.setInt16(o,s*32767,true);o+=2}return new Blob([v],{type:'audio/wav'})};
D.coz=async blob=>{const c=Ses.baglam()||new OfflineAudioContext(2,1,44100);return c.decodeAudioData(await blob.arrayBuffer())};
D.sure=s=>{s=Math.max(0,s);const d=Math.floor(s/60),n=Math.floor(s%60);return d+':'+String(n).padStart(2,'0')};
/* cihaza kaydetme: kendi sitesinde indirme, Claude önizlemesinde onay penceresi */
D.indir=async(blob,ad)=>{if(self!==top){let d=null;try{d=window.claude&&await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),8000))])}catch(e){}if(d){await d.save({filename:ad,data:blob});return true}}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ad;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return true};
D.paylasilir=(blob,ad)=>{try{const f=new File([blob],ad,{type:blob.type.split(';')[0]});return navigator.canShare&&navigator.canShare({files:[f]})?f:null}catch(e){return null}};
/* ölçüler */
D.ORAN={'16:9':{ad:'YouTube',alt:'Yatay 16:9',w:16,h:9},'9:16':{ad:'Reels, Shorts, TikTok',alt:'Dikey 9:16',w:9,h:16},'4:5':{ad:'Instagram gönderi',alt:'Dikey 4:5',w:4,h:5},'1:1':{ad:'Kare',alt:'1:1',w:1,h:1}};
D.olcu=(o,k)=>{const {w,h}=D.ORAN[o],s=k/Math.min(w,h),c=v=>Math.round(v*s/2)*2;return[c(w),c(h)]};
D.yukle=(k,s)=>{const e=document.createElement(k);if(s)e.className=s;return e};
})();
