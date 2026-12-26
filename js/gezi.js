/* Sahne görüntüleyici: inceleme, drone çekimi ve yürüyüş */
(function(){
const T=THREE,{clamp,lerp,sm,PI,TAU,mat,deniz}=KIT;
const Gezi=window.Gezi={mod:'incele',zaman:'gunduz',hiz:1,girdi:{x:0,y:0,yuk:0,kos:false},tus:{}};
let ren,cam,sah,ctl,gun,hemi,gok,yildiz,nokta=[],kit=null,grup=null,yaw=0,pitch=0,poz=new T.Vector3(),dT=0,elle=false,carp=null,yuk=null,gecis=null;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const ZAMAN={gunduz:{g:'#fff1d6',gi:2.7,p:[.55,.8,.6],h:['#cfe6f7','#a89878',1.15],u:'#2f78c4',a:'#d4e8f2',s:'#fff4d8',f:'#cfe2ec',cam:0},
 gunbatimi:{g:'#ffb070',gi:2.5,p:[-.75,.26,.5],h:['#e8b9a8','#8a6a58',.95],u:'#4a6aa8',a:'#ffc79a',s:'#ffdc9a',f:'#efc6a6',cam:.45},
 gece:{g:'#9db8ea',gi:1.25,p:[.45,.75,-.35],h:['#4a639a','#3a3340',1.05],u:'#0a1636',a:'#25406e',s:'#dfe8ff',f:'#1a2a4c',cam:1.5}};
Gezi.kur=(renderer)=>{ren=renderer;cam=Gezi.kamera=new T.PerspectiveCamera(52,1,.15,3200);sah=Gezi.sahne=new T.Scene();sah.fog=new T.Fog('#cfe2ec',200,1400);
  hemi=new T.HemisphereLight('#fff','#888',1);gun=new T.DirectionalLight('#fff',2);gun.castShadow=true;gun.shadow.mapSize.set(2048,2048);gun.shadow.bias=-.0005;gun.shadow.normalBias=.35;sah.add(hemi,gun,gun.target);
  for(let i=0;i<4;i++){const p=new T.PointLight('#ffd9a0',0,40,1.7);nokta.push(p);sah.add(p)}
  gok=new T.Mesh(new T.SphereGeometry(2400,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{u:{value:new T.Color()},a:{value:new T.Color()},s:{value:new T.Color()},p:{value:V(0,1,0)},t:{value:0},b:{value:1}},
    vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v;uniform vec3 u,a,s,p;uniform float t,b;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(a,u,pow(y,.55));float k=max(dot(d,p),0.);c+=s*(pow(k,900.)*2.5+pow(k,12.)*.16);
     if(d.y>.02){vec2 q=d.xz/(d.y+.12)*1.3+t*.006;float f=n(q*1.6)*.55+n(q*3.7)*.3+n(q*8.)*.15;f=smoothstep(.52,.86,f)*smoothstep(.02,.25,d.y);c=mix(c,mix(a,vec3(1.),.72)*b,f*.75);}gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
     }`}));sah.add(gok);
  const g=new T.BufferGeometry(),p=[];for(let i=0;i<1400;i++){const a=Math.random()*TAU,y=Math.random()*.95+.05,r=Math.sqrt(1-y*y);p.push(Math.sin(a)*r*2200,y*2200,Math.cos(a)*r*2200)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));yildiz=new T.Points(g,new T.PointsMaterial({color:'#fff',size:2,sizeAttenuation:false,fog:false,transparent:true,opacity:.85}));sah.add(yildiz);
  ctl=Gezi.ctl=new T.OrbitControls(cam,ren.domElement);ctl.enableDamping=true;ctl.dampingFactor=.07;ctl.maxPolarAngle=PI*.53;ctl.zoomSpeed=.9;ctl.enabled=false;
  bakis(ren.domElement)};
Gezi.ac=(id,eski)=>{Gezi.kapat();kit=Gezi.kit=new Kit(id);kit.eski=!!eski;Gezi.eski=!!eski;kit.duzDam=(window.CAG&&CAG[id]<=1);SAHNE[id](kit);grup=kit.bitir();sah.add(grup);carp=yuk=null;Gezi.id=id;
  const R=kit.R,m=kit.merkez;ctl.target.set(...m);ctl.minDistance=Math.max(3,R*.12);ctl.maxDistance=R*3.2;
  const s=gun.shadow.camera,e=R*1.25;s.left=-e;s.right=e;s.top=e;s.bottom=-e;s.near=1;s.far=R*6+200;s.updateProjectionMatrix();
  nokta.forEach((p,i)=>{const q=kit.isiklar[i];if(q){p.position.set(q[0],q[1],q[2]);p.color.set(q[3]);p.userData.g=q[4];p.distance=q[5]*1.6}else{p.userData.g=0;p.position.set(0,-999,0)}});Gezi.saat(kit.gunes||'gunduz');
  Gezi.zemin=kit.yuruY!==undefined?()=>kit.yuruY:(x,z)=>kit.zemin(x,z);karakterEkle(id);Gezi.gecisMod('incele',true)};
/* konuşan karakter */
let kar=null;Gezi.konusuyor=false;function karakterEkle(id){const q=window.KARAKTERLER&&KARAKTERLER[id];Gezi.karakter=null;if(!q)return;carpHar();let [x,z,yon]=q.yer;for(let r=0;r<14&&engel(x,z);r++){const a=r*2.4;x=q.yer[0]+Math.sin(a)*r*.7;z=q.yer[1]+Math.cos(a)*r*.7}kar=karakterKur(q);kar.position.set(x,Gezi.zemin(x,z),z);kar.rotation.y=yon||0;grup.add(kar);Gezi.karakter={q,g:kar,p:V(x,kar.position.y+2.35,z)}}
Gezi.karakteraGit=()=>{if(!kar)return;const p=kar.position,y=kar.rotation.y,d=cam.aspect<1,m=d?7:4;Gezi.odak([p.x,p.y+(d?.66:1.15),p.z],V(p.x+Math.sin(y+.18)*m,p.y+1.75,p.z+Math.cos(y+.18)*m))};
/* bir noktaya uçarak yaklaş */
Gezi.odak=(p,poz2)=>{if(Gezi.mod!=='incele'||elle)Gezi.devral();cam.fov=52;cam.updateProjectionMatrix();const t=V(...p);let b=poz2;if(!b){const d=cam.position.clone().sub(t),u=clamp(kit.R*.62,9,62);d.y=Math.max(d.y,d.length()*.22);d.setLength(kit.kapali?Math.min(d.length(),kit.R*.4):u);b=t.clone().add(d);if(!kit.kesit&&!kit.kapali)b.y=Math.max(b.y,kit.h(b.x,b.z)+2)}ctl.minDistance=1.2;ctl.target.copy(t);Gezi.hedefUz=0;gecis={a:cam.position.clone(),q:cam.quaternion.clone(),b,t:0}};
/* 3B noktanın ekrandaki yeri */
const pv=V(0,0,0);Gezi.ekran=(p,w,h)=>{pv.set(p.x!==undefined?p.x:p[0],p.y!==undefined?p.y:p[1],p.z!==undefined?p.z:p[2]).project(cam);return pv.z<1&&Math.abs(pv.x)<1.05&&Math.abs(pv.y)<1.05?[(pv.x+1)/2*w,(1-pv.y)/2*h]:null};
Gezi.kapat=()=>{if(grup){sah.remove(grup);grup.traverse(o=>{if(o.geometry)o.geometry.dispose()});grup=null;kit=null;kar=null;Gezi.konusuyor=false;gun.shadow.map&&(gun.shadow.needsUpdate=true)}};
Gezi.saat=z=>{Gezi.zaman=z;const q=ZAMAN[z],ic=kit&&kit.kapali==='su';gun.color.set(q.g);gun.intensity=ic?.35:q.gi;const p=V(...q.p).normalize();gun.position.copy(p).multiplyScalar(kit.R*3).add(V(...kit.merkez));gun.target.position.set(...kit.merkez);
  hemi.color.set(ic?'#c9a888':q.h[0]);hemi.groundColor.set(ic?'#5a4636':q.h[1]);hemi.intensity=ic?.75:q.h[2]*1.25;const u=gok.material.uniforms;u.u.value.set(ic?'#120d0a':q.u);u.a.value.set(ic?'#2a1d15':q.a);u.s.value.set(ic?'#000':q.s);u.p.value.copy(p);u.b.value=z==='gece'?.25:1;if(ic)u.b.value=0;yildiz.visible=z==='gece'&&!ic;
  sah.fog.color.set(ic?'#1d1410':q.f);sah.fog.near=kit.sis?kit.R*1.1:kit.R*3;sah.fog.far=kit.sis?kit.R*7:Math.max(900,kit.R*14);if(ic){sah.fog.near=60;sah.fog.far=300}
  mat('cam').emissiveIntensity=ic?.6:q.cam;mat('isik').emissiveIntensity=z==='gece'||ic?2:1.1;nokta.forEach(p=>p.intensity=(p.userData.g||0)*(z==='gece'?1.5:1));deniz.color.set(z==='gece'?'#12324e':z==='gunbatimi'?'#4b7f8f':'#2f7f96')};
const ON=()=>{const k=kit,R=k.R,p=cam.aspect<1?1.5:1.12;if(k.kam){const m=V(...k.merkez),v=V(...k.kam);return cam.aspect<1&&!k.kapali&&!k.vadi?v.sub(m).multiplyScalar(1.25).add(m):v}return V(k.merkez[0]+R*.62*p,k.merkez[1]+Math.max(k.H*.55,R*.34)*p,k.merkez[2]+R*1.12*p)};
Gezi.gecisMod=(m,ani)=>{const onceki=Gezi.mod;Gezi.mod=m;elle=false;Gezi.elle=false;ctl.enabled=m==='incele';cam.fov=m==='yuru'?68:52;cam.updateProjectionMatrix();
  if(m==='incele'){ctl.minDistance=Math.max(3,kit.R*.12);ctl.target.set(...kit.merkez);const h=ON();if(ani){cam.position.copy(h);ctl.update()}else gecis={a:cam.position.clone(),q:cam.quaternion.clone(),b:h,t:0}}
  if(m==='drone'){dT=0;Gezi._i=undefined;yukHar()}
  if(m==='yuru'){carpHar();const b=kit.bas||[0,kit.R*.7];let [x,z]=b;const kotu=(x,z)=>engel(x,z)||(kit.deniz!==null&&Gezi.zemin(x,z)<kit.deniz+.25);if(kotu(x,z)){for(let r=1;r<30&&kotu(x,z);r++)for(let a=0;a<12;a++){const X=b[0]+Math.sin(a/12*TAU)*r,Z=b[1]+Math.cos(a/12*TAU)*r;if(!kotu(X,Z)){x=X;z=Z;break}}}
    poz.set(x,Gezi.zemin(x,z)+1.7,z);const m2=kit.merkez;yaw=Math.atan2(-(m2[0]-x),-(m2[2]-z));pitch=clamp((m2[1]-poz.y)/Math.max(12,Math.hypot(m2[0]-x,m2[2]-z))*.55,-.3,.45)}};
/* drone çekimi sırasında ekrana dokununca, kamera yerinde kalıp kontrol kullanıcıya geçer */
Gezi.devral=()=>{Gezi.mod='incele';const d=V(0,0,-1).applyQuaternion(cam.quaternion),m=V(...kit.merkez);const l=clamp(m.clone().sub(cam.position).dot(d),kit.R*.3,kit.R*2.4);ctl.target.copy(cam.position).addScaledVector(d,l);ctl.enabled=true;Gezi.hedefUz=0;gecis=null};
Gezi.kumanda=v=>{elle=Gezi.elle=v;if(v){poz.copy(cam.position);const e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x}else dT=0};
/* düğmelerle yaklaştırma ve döndürme */
Gezi.yakin=k=>{if(Gezi.mod==='incele'){const d=cam.position.clone().sub(ctl.target),n=clamp(d.length()*k,ctl.minDistance,ctl.maxDistance);Gezi.hedefUz=n}else{cam.fov=clamp(cam.fov*(k<1?.86:1.16),18,85);cam.updateProjectionMatrix()}};
Gezi.don=0;Gezi.egim=0;
/* bakış: sürükleyerek etrafa bakma (yürüyüş ve elle drone) */
function bakis(el){let id=null,X=0,Y=0;el.addEventListener('pointerdown',e=>{if(!grup||Gezi.mod==='incele')return;if(Gezi.mod==='drone'&&!elle)return;id=e.pointerId;X=e.clientX;Y=e.clientY;try{el.setPointerCapture(id)}catch(_){}});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const s=.0042*(cam.fov/65);yaw+=(e.clientX-X)*s;pitch=clamp(pitch+(e.clientY-Y)*s,-1.35,1.35);X=e.clientX;Y=e.clientY});const b=e=>{if(e.pointerId===id)id=null};el.addEventListener('pointerup',b);el.addEventListener('pointercancel',b);
  el.addEventListener('wheel',e=>{if(grup&&Gezi.mod!=='incele'){e.preventDefault();Gezi.yakin(e.deltaY<0?.9:1.1)}},{passive:false});
  addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;Gezi.tus[e.code]=1;if(grup&&/^Arrow|Space/.test(e.code)&&Gezi.mod!=='incele')e.preventDefault()});addEventListener('keyup',e=>{Gezi.tus[e.code]=0});addEventListener('blur',()=>{Gezi.tus={}})}
/* ---- engel ve yükseklik haritaları ---- */
function cizTepeden(N,fs,gh,clip){const E=kit.R*1.35,c=new T.OrthographicCamera(-E,E,E,-E,1,2000);c.position.set(0,900,0);c.up.set(0,0,-1);c.lookAt(0,0,0);c.updateMatrixWorld();const rt=new T.WebGLRenderTarget(N,N,{type:T.UnsignedByteType});
  const s2=new T.Scene();const ms=[];const top=new Uint8Array(N*N);let ham=null;const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{e:{value:new T.Vector2()}},vertexShader:gh?'attribute float gh;uniform vec2 e;varying float y;void main(){y=position.y-gh;vec3 p=position;p.xz+=e*(y-1.2);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}':'varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:fs});
  grup.children.forEach(o=>{if(!o.isMesh||(gh&&/su|cam|isik/.test(o.name)))return;if(gh&&!o.geometry.attributes.gh){const p=o.geometry.attributes.position,a=new Float32Array(p.count);let sx=NaN,sz=NaN,sv=0;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(x!==sx||z!==sz){sv=Gezi.zemin(x,z);sx=x;sz=z}a[i]=sv}o.geometry.setAttribute('gh',new T.BufferAttribute(a,1))}const q=new T.Mesh(o.geometry,m);q.frustumCulled=false;s2.add(q);ms.push(q)});
  const eski=ren.getRenderTarget(),oc=ren.getClearColor(new T.Color()).clone(),oa=ren.getClearAlpha();ren.setClearColor(0,0);for(const [a,b] of gh?[[.45,0],[0,.45],[-.45,0],[0,-.45]]:[[0,0]]){m.uniforms.e.value.set(a,b);ren.setRenderTarget(rt);ren.clear();ren.render(s2,c);const px=new Uint8Array(N*N*4);ren.readRenderTargetPixels(rt,0,0,N,N,px);if(gh){for(let i=0;i<N*N;i++)if(px[i*4]>100)top[i]=1}else ham=px}
  ren.setRenderTarget(eski);ren.setClearColor(oc,oa);rt.dispose();m.dispose();return{N,E,top,ham}}
function carpHar(){if(carp)return;const h=cizTepeden(512,'varying float y;void main(){if(y<.75||y>1.75)discard;gl_FragColor=vec4(1.);}',true);carp=h}
function engel(x,z){if(!carp)return false;const {N,E,top}=carp;const i=Math.floor((x+E)/(2*E)*N),j=Math.floor((-z+E)/(2*E)*N);if(i<1||j<1||i>N-2||j>N-2)return true;return top[j*N+i]>0}
function yukHar(){if(yuk)return;const h=cizTepeden(128,'varying float y;void main(){float v=clamp((y+60.)/260.,0.,1.)*255.;gl_FragColor=vec4(floor(v)/255.,fract(v),0.,1.);}',false);const N=h.N,a=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;a[k]=h.ham[k*4+3]?(h.ham[k*4]+h.ham[k*4+1]/255)/255*260-60:-60}
  let b=a;for(let t=0;t<3;t++){const c=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let m=-99;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const J=clamp(j+q,0,N-1),I=clamp(i+p,0,N-1);m=Math.max(m,b[J*N+I])}c[j*N+i]=m}b=c}
  for(let t=0;t<5;t++){const c=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let s=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++)s+=b[clamp(j+q,0,N-1)*N+clamp(i+p,0,N-1)];c[j*N+i]=s/9}b=c}yuk={N,E:h.E,a:b}}
function enAz(x,z){const {N,E,a}=yuk;let u=(x+E)/(2*E)*N-.5,v=(-z+E)/(2*E)*N-.5;const kn=kit.h(x,z)+5;if(u<0||v<0||u>N-1.01||v>N-1.01)return kn;const i=u|0,j=v|0,f=u-i,g=v-j;return Math.max(kn,lerp(lerp(a[j*N+i],a[j*N+i+1],f),lerp(a[(j+1)*N+i],a[(j+1)*N+i+1],f),g)+4)}
/* ---- drone çekim planı ---- */
const PLAN=[['Yaklaşma',11,(u,R,H,m)=>[V(m[0]+lerp(R*1.5,R*.5,u),m[1]+lerp(H+R*.75,H*.45+4,u),m[2]+lerp(R*2.3,R*1.05,u)),V(...m)]],
 ['Çevre uçuşu',24,(u,R,H,m)=>{const a=.45+u*TAU*.92,r=R*(1.02-.16*Math.sin(u*PI));return[V(m[0]+Math.sin(a)*r,m[1]+H*(.45+.35*Math.sin(u*PI*2+1)),m[2]+Math.cos(a)*r),V(m[0],m[1]+H*.05,m[2])]}],
 ['Alçak geçiş',13,(u,R,H,m)=>[V(m[0]+lerp(-R*.62,R*.62,u),m[1]*.35+H*.16+2,m[2]+R*.62),V(m[0]+lerp(-R*.1,R*.1,u),m[1]+H*.05,m[2]-R*.05)]],
 ['Kuş bakışı',12,(u,R,H,m)=>{const a=u*2.2;return[V(m[0]+Math.sin(a)*R*.34,m[1]+H*.6+R*.95,m[2]+Math.cos(a)*R*.34),V(m[0],m[1]-H*.2,m[2])]}],
 ['Yükselerek uzaklaşma',12,(u,R,H,m)=>{const e=u*u*(3-2*u);return[V(m[0]-R*.2-e*R*.9,m[1]+lerp(H*.25,H+R*.7,e),m[2]+lerp(R*.62,R*2,e)),V(...m)]}]];
const KESIT=[0,2,4];const icCekim=q=>[q[0],q[1],u=>[V(...q[2]).lerp(V(...q[3]),u),V(...q[4]).lerp(V(...q[5]),u)],1];let dP=null,dB=null;
function drone(dt){const P=kit.plan||(kit.plan=kit.kapali||kit.vadi?kit.ic.map(icCekim):kit.kesit?KESIT.map(i=>PLAN[i]):[...PLAN.slice(0,3),...kit.ic.map(icCekim),...PLAN.slice(3)]),top=P.reduce((a,b)=>a+b[1],0);dT+=dt*Gezi.hiz;let t=dT%top,i=0;while(t>P[i][1]){t-=P[i][1];i++}const R=kit.R*(cam.aspect<1?1.12:.98),H=kit.H,m=kit.merkez;let [p,b]=P[i][2](t/P[i][1],R,H,m);const X=2.6;const kalan=P[i][1]-t,ns=P[(i+1)%P.length],ic=P[i][3],kes=ic!==ns[3]||ic;if(kalan<X&&!kes){const n=ns,k=sm(X,0,kalan)*1;const kk=1-kalan/X;const w=kk*kk*(3-2*kk);const [q,c]=n[2](0,R,H,m);p.lerp(q,w);b.lerp(c,w)}
  if(!kit.kesit&&!ic)p.y=Math.max(p.y,enAz(p.x,p.z));const atla=Gezi._i!==undefined&&Gezi._i!==i&&(ic||P[Gezi._i]&&P[Gezi._i][3]);Gezi._i=i;if(atla){dP=p.clone();dB=b.clone()}Gezi.plan=P[i][0];Gezi.planYuzde=(dT%top)/top;const ilk=!dP||dT<dt*1.5;if(ilk&&dP===null){dP=p.clone();dB=b.clone()}const k=1-Math.exp(-dt*(ilk?9:2.6));dP.lerp(p,k);dB.lerp(b,k);
  if(!kit.kesit&&!ic)dP.y=Math.max(dP.y,kit.h(dP.x,dP.z)+2.5);cam.position.copy(dP);cam.lookAt(dB)}
/* ---- her kare ---- */
let bob=0;
Gezi.adim=(dt,t)=>{if(!kit)return;if(kar)kar.adim(t,Gezi.konusuyor);gok.position.copy(cam.position);yildiz.position.copy(cam.position);gok.material.uniforms.t.value=t;deniz.userData.t.value=t;const G=Gezi.girdi,K=Gezi.tus;
  if(Gezi.mod==='incele'){dP=null;if(gecis){gecis.t+=dt/1.1;const u=sm(0,1,gecis.t);cam.position.lerpVectors(gecis.a,gecis.b,u);const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(cam.position,ctl.target,V(0,1,0)));cam.quaternion.slerpQuaternions(gecis.q,q,u);if(gecis.t>=1)gecis=null;return}
    const eg=Gezi.egim+(K.ArrowUp?1:0)-(K.ArrowDown?1:0);if(eg){const s=new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target));s.phi=clamp(s.phi-eg*dt*.8,.06,PI*.52);cam.position.setFromSpherical(s).add(ctl.target)}const d=Gezi.don+(K.ArrowLeft?1:0)-(K.ArrowRight?1:0);if(d){const o=cam.position.clone().sub(ctl.target);o.applyAxisAngle(V(0,1,0),-d*dt*.9);cam.position.copy(ctl.target).add(o)}
    if(Gezi.hedefUz){const o=cam.position.clone().sub(ctl.target),l=o.length(),n=lerp(l,Gezi.hedefUz,1-Math.exp(-dt*8));o.setLength(n);cam.position.copy(ctl.target).add(o);if(Math.abs(n-Gezi.hedefUz)<.05)Gezi.hedefUz=0}
    ctl.update();if(!kit.kesit){const g=kit.h(cam.position.x,cam.position.z)+1.2;if(cam.position.y<g){cam.position.y=g;cam.lookAt(ctl.target)}}}
  else if(Gezi.mod==='drone'&&!elle)drone(dt);
  else{const yr=Gezi.mod==='yuru';let ix=G.x+(K.KeyD?1:0)-(K.KeyA?1:0)+(yr?0:0),iy=G.y+(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0);yaw+=((K.ArrowLeft?1:0)-(K.ArrowRight?1:0)+Gezi.don)*dt*1.5;const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
    const kos=G.kos||K.ShiftLeft,hz=yr?(kos?11:5.2)*Math.max(1,kit.R/70):kit.R*.32*Gezi.hiz*(kos?2:1),s=Math.sin(yaw),c=Math.cos(yaw);const dx=(ix*c-iy*s)*hz*dt,dz=(-ix*s-iy*c)*hz*dt;
    if(yr){const dene=(x,z)=>!engel(x,z)&&(kit.kapali!=='su'||Gezi.zemin(x,z)>.2)&&(kit.deniz===null||Gezi.zemin(x,z)>kit.deniz-.6)&&Gezi.zemin(x,z)-(poz.y-1.7)<2.2;const r=.35,sx=Math.sign(dx)*r,sz=Math.sign(dz)*r;if(dene(poz.x+dx+sx,poz.z))poz.x+=dx;if(dene(poz.x,poz.z+dz+sz))poz.z+=dz;const g=Gezi.zemin(poz.x,poz.z)+1.7;poz.y=lerp(poz.y,g,1-Math.exp(-dt*10));bob+=Math.hypot(ix,iy)*hz*dt;cam.position.copy(poz);cam.position.y+=Math.sin(bob*1.5)*.05}
    else{poz.x+=dx;poz.z+=dz;poz.y+=(G.yuk+(K.KeyE||K.Space?1:0)-(K.KeyQ?1:0)+iy*Math.sin(pitch)*.9)*hz*.8*dt;const E=kit.R*3;poz.x=clamp(poz.x,-E,E);poz.z=clamp(poz.z,-E,E);poz.y=clamp(poz.y,kit.kesit?-36:kit.h(poz.x,poz.z)+1.5,kit.R*3.5);cam.position.lerp(poz,1-Math.exp(-dt*7))}
    cam.quaternion.setFromEuler(new T.Euler(pitch,yaw,yr?0:clamp(-ix*.08,-.1,.1),'YXZ'))}};
Gezi.durum=()=>({yaw,poz,cam,ucgen:kit&&kit.ucgen});
})();
