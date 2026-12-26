/* Uçak yolculuğu: bulunduğun noktadan dokunduğun yere küre üzerinde uçar.
   Ucak.acik: açık/kapalı · Ucak.baslat(yer, uzaklik, bitince) · Ucak.iptal() */
(function(){const T=THREE,PI=Math.PI,RD=PI/180,$=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const cam={get aspect(){return innerWidth/innerHeight}},Ucak=window.Ucak={acik:!matchMedia('(prefers-reduced-motion:reduce)').matches,nereden:'son'};let u=null,model=null,ses=null,son={ad:'İstanbul',e:41.01,b:28.97},ben=null;
try{const v=JSON.parse(localStorage.getItem('ttg-ucak')||'{}');if(typeof v.acik==='boolean')Ucak.acik=v.acik;if(v.son&&isFinite(v.son.e)&&isFinite(v.son.b))son=v.son}catch(e){}
const sakla=()=>{try{localStorage.setItem('ttg-ucak',JSON.stringify({acik:Ucak.acik,son}))}catch(e){}};
Ucak.yer=()=>Ucak.nereden==='konum'&&ben?ben:son;
Ucak.kon=y=>{const k=KONUM[y.id];son={ad:y.ad.split(',')[0],e:k[0],b:k[1]};sakla();Ucak.yaz()};
Ucak.ayarla=v=>{Ucak.acik=v;if(!v)Ucak.iptal();sakla();Ucak.yaz()};
/* kalkış noktası: son gezilen yer ya da cihazın konumu (cihazdan dışarı çıkmaz) */
Ucak.konumIste=()=>{const h=()=>{Ucak.nereden='son';Ucak.yaz();TTGbildir('Konum alınamadı. Uçak son gezdiğin yerden kalkacak.')};if(!navigator.geolocation)return h();navigator.geolocation.getCurrentPosition(p=>{ben={ad:'Konumun',e:p.coords.latitude,b:p.coords.longitude};Ucak.nereden='konum';Harita.ben(ben.e,ben.b);Ucak.yaz();TTGbildir('Uçak artık bulunduğun yerden kalkacak.')},h,{timeout:12000,maximumAge:6e5})};
Ucak.sonSec=()=>{Ucak.nereden='son';Ucak.yaz()};
Ucak.yaz=()=>{for(const id of ['ucakBtn','aUcak']){const e=$(id);if(!e)continue;e.setAttribute('aria-pressed',Ucak.acik);e.querySelector('span').textContent=id==='aUcak'?(Ucak.acik?'Uçak açık':'Uçak kapalı'):(Ucak.acik?'Uçak açık':'Uçak kapalı')}const a=$('aSon'),k=$('aKonum');if(a){a.setAttribute('aria-pressed',Ucak.nereden==='son');k.setAttribute('aria-pressed',Ucak.nereden==='konum');a.textContent='Son yerimden: '+son.ad}};
/* yolcu uçağı; burnu +z */
function yap(){const g=new T.Group(),m=(c,r=.45)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:.1}),w=m('#ffffff'),k=m('#c8372d'),l=m('#174a7c'),gr=m('#8b97a3');const ek=(geo,mt,x=0,y=0,z=0)=>{const q=new T.Mesh(geo,mt);q.position.set(x,y,z);g.add(q);return q};
 const gv=new T.LatheGeometry([[0,-3],[.16,-2.7],[.34,-1.9],[.46,-.8],[.48,1.2],[.44,2],[.28,2.6],[.1,2.9],[0,2.95]].map(p=>new T.Vector2(...p)),18);gv.rotateX(PI/2);ek(gv,w);ek(new T.BoxGeometry(.975,.09,4),l,0,.02,-.1);
 const kan=(P,h,mt,x,y,z,ry)=>{const s=new T.Shape();P.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});e.rotateX(-PI/2);if(ry)e.rotateZ(ry);const q=ek(e,mt,x,y,z);return q};
 for(const s of [-1,1]){kan([[0,.9],[s*3.5,-.9],[s*3.5,-1.3],[0,-.5]].map(p=>[p[0],p[1]]),.07,w,0,-.12,0,s*-.07);kan([[0,.35],[s*1.25,-.45],[s*1.25,-.75],[0,-.35]],.06,k,0,.1,-2.35);const mo=new T.CylinderGeometry(.21,.17,.85,12);mo.rotateX(PI/2);ek(mo,gr,s*1.35,-.38,.35);const wl=new T.BoxGeometry(.06,.42,.42);ek(wl,k,s*3.5,.32,1.1)}
 {const s=new T.Shape();s.moveTo(-1.95,.2);s.lineTo(-2.55,1.5);s.lineTo(-2.95,1.5);s.lineTo(-2.85,.2);const e=new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false});e.rotateY(-PI/2);e.translate(.04,0,0);ek(e,k)}
 const cm=ek(new T.BoxGeometry(.5,.16,.3),m('#1d2b3a',.2),0,.24,2.2);const is=new T.Mesh(new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:'#ff3b2f'}));is.position.set(0,.55,-.4);g.add(is);g.userData.is=is;return g}
function motor(v){const c=Ses.baglam&&Ses.baglam();if(!c)return;try{if(!ses){const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let s=0;for(let i=0;i<n;i++){s=(s+(Math.random()*2-1)*.06)*.98;d[i]=s*2.4}const o=c.createBufferSource();o.buffer=b;o.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=520;const g=c.createGain();g.gain.value=0;o.connect(f);f.connect(g);g.connect(c.destination);o.start();ses={g,f}}ses.g.gain.setTargetAtTime(v*Ses.siddet(),c.currentTime,.25);ses.f.frequency.setTargetAtTime(380+v*900,c.currentTime,.3)}catch(e){}}
const km=n=>Math.round(n).toLocaleString('tr-TR');
Ucak.etkin=()=>!!u;
Ucak.baslat=(y,uz,bitti)=>{Ucak.iptal();if(!Ucak.acik)return false;const H=Harita._u,A=Ucak.yer(),k=KONUM[y.id],a=H.kon(A.e,A.b).normalize(),b=H.kon(k[0],k[1]).normalize(),w=Math.acos(clamp(a.dot(b),-1,1)),yol=w*6371;if(yol<12)return false;
 const R=H.R,boy=w*R,tepe=clamp(boy*.15,1.1,95),sw=Math.sin(w);const nk=(f,o=new T.Vector3())=>{o.copy(a).multiplyScalar(Math.sin((1-f)*w)/sw).addScaledVector(b,Math.sin(f*w)/sw).normalize();return o.multiplyScalar(R+.7+Math.sin(f*PI)*tepe)};
 const N=clamp(Math.round(boy/3),40,220),P=Array.from({length:N+1},(_,i)=>nk(i/N)),cur=new T.CatmullRomCurve3(P);cur.getPointAt=cur.getPoint;cur.getTangentAt=cur.getTangent;const kal=clamp(boy*.0042,.07,1.5),g=new T.Group(),alt=new T.Mesh(new T.TubeGeometry(cur,N,kal*.55,6),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7})),ust=new T.Mesh(new T.TubeGeometry(cur,N,kal,8),new T.MeshBasicMaterial({color:'#c8372d'}));g.add(alt,ust);
 for(const [q,c] of [[a,'#174a7c'],[b,'#c8372d']]){const h=new T.Mesh(new T.RingGeometry(kal*3.2,kal*4.8,30),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));h.position.copy(q).multiplyScalar(R+.55);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),q);g.add(h)}
 model=model||yap();g.add(model);H.sah().add(g);H.dur();Harita.kapali=true;const D=clamp(boy*1.05,26,H.enUzak()*.72);u={y,g,ust,N,nk,t:0,s:clamp(2.8+w*6.5,3.2,9.5),d0:H.bk.d,D,d1:uz,yol,bitti,b0:H.bk.b,e0:H.bk.e};
 $('ucusP').hidden=false;$('ucusAd').textContent=A.ad+' → '+y.ad.split(',')[0];document.body.classList.add('ucusta');Ucak.adim(0,0);return true};
Ucak.adim=(dt,t)=>{if(!u)return;const H=Harita._u,bk=H.bk;u.t=Math.min(1,u.t+dt/u.s);const f=u.t<.5?2*u.t*u.t*(.35)+u.t*.65:1-(2*(1-u.t)*(1-u.t)*.35+(1-u.t)*.65),p=u.nk(f),q=u.nk(Math.min(1,f+.006)),o=u.nk(Math.max(0,f-.006)),n=p.clone().normalize(),il=q.sub(o).normalize(),sx=new T.Vector3().crossVectors(n,il).normalize(),yu=new T.Vector3().crossVectors(il,sx);
 model.position.copy(p);model.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(sx,yu,il));model.scale.setScalar(clamp(bk.d/60*Math.min(1,.62+cam.aspect*.3),.3,18));model.userData.is.visible=(t%1)<.5;u.ust.geometry.setDrawRange(0,Math.max(0,Math.floor(f*u.N))*8*6);
 const e=Math.asin(p.y/p.length())/RD,b=H.B0+Math.atan2(p.x,p.z)/RD,g=sm(0,.14,u.t);let db=b-u.b0;db=((db+540)%360+360)%360-180;bk.e=u.e0+(e-u.e0)*g;bk.b=u.b0+db*g;bk.a*=Math.exp(-dt*3);
 const L=Math.log,x=u.t<.5?L(u.d0)+(L(u.D)-L(u.d0))*sm(0,.34,u.t):L(u.D)+(L(u.d1)-L(u.D))*sm(.62,1,u.t);bk.d=Math.exp(x);bk.t+=(.8-bk.t)*Math.min(1,dt*2);
 $('ucusKm').textContent=`${km(u.yol*f)} / ${km(u.yol)} km`;$('ucusCiz').style.width=f*100+'%';motor(.05+.17*Math.sin(Math.min(1,u.t*1.04)*PI));if(u.t>=1)bit(true)};
function bit(tam){if(!u)return;const q=u;u=null;q.g.remove(model);Harita._u.sah().remove(q.g);q.g.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});Harita.kapali=document.body.classList.contains('gezi');$('ucusP').hidden=true;document.body.classList.remove('ucusta');motor(0);if(tam){Ucak.kon(q.y);q.bitti&&q.bitti()}}
Ucak.iptal=()=>bit(false);
Ucak.gec=()=>{if(!u)return;const q=u,k=KONUM[q.y.id];bit(true);const bk=Harita._u.bk;bk.d=q.d1;bk.e=k[0];bk.b=k[1]};
$('ucusGec').onclick=Ucak.gec;$('ucakBtn').onclick=$('aUcak').onclick=()=>{Ucak.ayarla(!Ucak.acik);TTGbildir(Ucak.acik?'Uçak açık. Bir yere dokun, oraya uçalım.':'Uçak kapalı. Kamera doğrudan gider.')};$('aSon').onclick=Ucak.sonSec;$('aKonum').onclick=Ucak.konumIste;Ucak.yaz();
})();
