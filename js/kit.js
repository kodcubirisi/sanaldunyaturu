/* Yapı seti: bütün tarihi yerler bu parçalarla kurulur.
   Ölçü birimi yaklaşık metredir. +z yapının önüdür. y yukarıdır.
   Her parça, malzemesine göre tek bir büyük örgüde birleşir; bu sayede telefonlarda da akıcı çalışır. */
(function(){
const T=THREE, PI=Math.PI, TAU=PI*2;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), lerp=(a,b,t)=>a+(b-a)*t;
const sm=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
/* ---- gürültü ---- */
function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function n2(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
  return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)}
const fbm=(x,y)=>n2(x,y)*.55+n2(x*2.1+7,y*2.1)*.28+n2(x*4.3,y*4.3+3)*.17;
const tepe=(x,z,cx,cz,r,h,p=2)=>{const d=Math.hypot(x-cx,z-cz)/r;return d>=1?0:h*Math.pow(1-d*d,p)};

/* ---- dokular ---- */
const texCache={};
function tex(ad){
  if(texCache[ad])return texCache[ad];
  const c=document.createElement('canvas'),S=c.width=c.height=256,g=c.getContext('2d');
  const gr=v=>`rgb(${v},${v},${v})`;let s=1;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
  g.fillStyle=gr(232);g.fillRect(0,0,S,S);
  if(ad==='tas'){for(let y=0;y<8;y++){const o=(y%2)*32;for(let x=-1;x<4;x++){const v=218+r()*37;g.fillStyle=gr(v);g.fillRect(x*64+o+1,y*32+1,62,30)}}
    for(let i=0;i<8;i++){g.fillStyle='rgba(110,100,90,.28)';g.fillRect(0,i*32-1,S,2)}}
  if(ad==='kiremit'){for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=gr(196+r()*56);g.fillRect(x*16,y*16,16,16);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x*16,y*16+13,16,3);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x*16+13,y*16,3,16)}}
  if(ad==='ahsap'){for(let y=0;y<16;y++){g.fillStyle=gr(200+r()*45);g.fillRect(0,y*16,S,15);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,y*16+15,S,1)}}
  if(ad==='motif'){g.fillStyle=gr(225);g.fillRect(0,0,S,S);g.lineWidth=5;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*64+32,y=j*64+32;
    g.strokeStyle='rgba(50,40,30,.62)';g.beginPath();for(let k=0;k<=16;k++){const a=k*PI/8,q=k%2?14:29;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.stroke();g.beginPath();g.arc(x,y,7,0,TAU);g.stroke()}}
  if(ad==='cini'){for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?gr(250):gr(188);g.fillRect(i*32,j*32,32,32);g.fillStyle=(i+j)%2?gr(170):gr(255);g.beginPath();g.moveTo(i*32+16,j*32+4);g.lineTo(i*32+28,j*32+16);g.lineTo(i*32+16,j*32+28);g.lineTo(i*32+4,j*32+16);g.fill()}}
  if(ad==='kursun'){for(let x=0;x<8;x++){g.fillStyle=gr(214+r()*36);g.fillRect(x*32,0,32,S);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x*32,0,2,S)}}
  if(ad==='kaya'||ad==='siva'||ad==='zemin'){const im=g.getImageData(0,0,S,S),k=ad==='kaya'?52:ad==='zemin'?34:16;
    for(let i=0;i<S*S;i++){const x=i%S,y=i/S|0;const w=(a,b)=>{const u=x/S,v=y/S;return lerp(lerp(fbm(a+u*8,b+v*8),fbm(a+u*8-8,b+v*8),u),lerp(fbm(a+u*8,b+v*8-8),fbm(a+u*8-8,b+v*8-8),u),v)};
      const n=clamp(255-k*.8+(w(20,20)-.35)*k*2+(r()-.5)*k*.35,60,255);im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=n}
    g.putImageData(im,0,0)}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return texCache[ad]=t}
const OLCEK={tas:5,kiremit:4,ahsap:3,motif:3,cini:2.2,kursun:5,kaya:16,siva:9,zemin:18};
const matCache={};
function mat(ad){
  if(matCache[ad])return matCache[ad];
  const o={vertexColors:true,side:T.DoubleSide,roughness:.92,metalness:0};
  if(OLCEK[ad])o.map=tex(ad);
  if(ad==='kursun'||ad==='cini')o.roughness=.55;
  if(ad==='altin'){o.roughness=.3;o.metalness=.55}
  if(ad==='cam'){o.roughness=.25;o.emissive=new T.Color('#ffb74a');o.emissiveIntensity=0}
  if(ad==='isik'){o.emissive=new T.Color('#ffc266');o.emissiveIntensity=1.1}
  if(ad==='su'){o.roughness=.12;o.metalness=.15;o.transparent=true;o.opacity=.86}
  const m=new T.MeshStandardMaterial(o);m.name=ad;return matCache[ad]=m}

const col=new T.Color(), _v=new T.Vector3(), _n=new T.Vector3(), _nm=new T.Matrix3();
const RENK={cim:['#7f9a52','#93a65a'],bozkir:['#c2ab74','#ad9c62'],kum:['#dcc48f','#cdb27b'],tas:['#b9ad98','#a89c88'],koyu:['#5f7f49','#4f7040'],kar:['#dfe4e6','#c9cfd1'],toprak:['#b08b5f','#a07b52'],plaza:['#cfc5b2','#c4b9a4']};

class Kit{
  constructor(id){this.id=id;this.b={};this.M=[new T.Matrix4()];this.floors=[];this.fn=[];this.isiklar=[];this.R=60;this.H=20;this.merkez=[0,6,0];this.bas=null;
    this.h=()=>0;this.deniz=null;this.renk='cim';this.kapali=false;this.ic=[];let s=0;for(const c of id)s=(s*31+c.charCodeAt(0))%2147483647;this.s=s||7;for(let i=0;i<5;i++)this.r()}
  r(a=1,b){this.s=(this.s*16807)%2147483647;const v=this.s/2147483647;return b===undefined?v*a:a+v*(b-a)}
  sec(a){return a[Math.floor(this.r()*a.length)]}
  /* sahne ayarı: R=yarıçap, H=yükseklik, bak=[x,y,z], bas=[x,z,yön] yürüyüş başlangıcı */
  ayar(o){Object.assign(this,o);return this}
  zemin(x,z){let y=this.h(x,z);for(const f of this.fn){const v=f(x,z);if(v!==null&&v>y)y=v}
    for(const f of this.floors){const dx=x-f.x,dz=z-f.z,a=dx*f.c-dz*f.s,b=dx*f.s+dz*f.c;if(Math.abs(a)<=f.w&&Math.abs(b)<=f.d&&f.y>y)y=f.y}return y}
  get m(){return this.M[this.M.length-1]}
  /* yerel eksen: x,z noktasına taşı, döndür, içindekileri kur */
  yer(x,z,ry,f,o={}){const y=o.y!==undefined?o.y:(this.M.length>1?0:this.h(x,z));const s=o.s||1;
    const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,ry||0,o.rz||0,'YXZ')),new T.Vector3(s,s,s));
    this.M.push(this.m.clone().multiply(m));f(this);this.M.pop();return this}
  kat(x,z,w,d,y){_v.set(x,y,z).applyMatrix4(this.m);const e=this.m.elements,s=Math.hypot(e[0],e[2]);this.floors.push({x:_v.x,z:_v.z,y:_v.y,w:w/2*s,d:d/2*s,c:e[0]/s,s:-e[2]/s*1})}
  ekle(g,c='#fff',ad='siva',j=.05){
    if(g.index)g=g.toNonIndexed();const p=g.attributes.position,n=g.attributes.normal,B=this.b[ad]||(this.b[ad]={p:[],n:[],c:[],u:[]}),m=this.m;_nm.getNormalMatrix(m);
    col.set(c);const k=1+(this.r()-.5)*2*j,R=col.r*k,G=col.g*k,Bb=col.b*k,sc=OLCEK[ad]||6;
    for(let i=0;i<p.count;i+=3){let ax=0,ay=0,az=0;const q=[];
      for(let t=0;t<3;t++){_v.fromBufferAttribute(p,i+t).applyMatrix4(m);_n.fromBufferAttribute(n,i+t).applyMatrix3(_nm).normalize();q.push(_v.x,_v.y,_v.z);B.n.push(_n.x,_n.y,_n.z);ax+=_n.x;ay+=_n.y;az+=_n.z}
      ax=Math.abs(ax);ay=Math.abs(ay);az=Math.abs(az);
      for(let t=0;t<3;t++){const x=q[t*3],y=q[t*3+1],z=q[t*3+2];B.p.push(x,y,z);
        if(ay>ax&&ay>az)B.u.push(x/sc,z/sc);else if(ax>az)B.u.push(z/sc,y/sc);else B.u.push(x/sc,y/sc);
        B.c.push(R,G,Bb)}}
    g.dispose();return this}
  /* ---- temel parçalar (x,y,z: taban ortası) ---- */
  kutu(x,y,z,w,h,d,c,ad,ry=0){const g=new T.BoxGeometry(w,h,d);if(ry)g.rotateY(ry);g.translate(x,y+h/2,z);return this.ekle(g,c,ad)}
  sil(x,y,z,r1,r2,h,c,ad,seg=14,acik=false){const g=new T.CylinderGeometry(r2,r1,h,seg,1,acik);g.translate(x,y+h/2,z);return this.ekle(g,c,ad)}
  koni(x,y,z,r,h,c,ad,seg=14){const g=new T.ConeGeometry(r,h,seg);g.translate(x,y+h/2,z);return this.ekle(g,c,ad)}
  kure(x,y,z,r,c,ad,sy=1,seg=10){const g=new T.SphereGeometry(r,seg,Math.ceil(seg*.7));g.scale(1,sy,1);g.translate(x,y,z);return this.ekle(g,c,ad)}
  tel(x,y,z,R,r,c,ad='altin',seg=24){const g=new T.TorusGeometry(R,r,5,seg);g.rotateX(PI/2);g.translate(x,y,z);return this.ekle(g,c,ad)}
  kubbe(x,y,z,r,c='#7d8a91',o={}){const g=new T.SphereGeometry(r,o.seg||(r>5?32:14),r>5?12:6,o.a0||0,o.a||TAU,0,PI/2);g.scale(1,o.b||1,1);g.translate(x,y,z);this.ekle(g,c,o.ad||'kursun',.03);
    if(o.alem!==0){const t=y+r*(o.b||1),q=clamp(r*.05,.08,.35);this.sil(x,t-.1,z,q*.5,q*.3,q*8,'#e2b33c','altin',6);this.kure(x,t+q*3,z,q*1.3,'#e2b33c','altin',1,8)}return this}
  yarim(x,y,z,r,yon,c='#7d8a91'){return this.kubbe(x,y,z,r,c,{a0:yon,a:PI,alem:0})}
  yuz(v,f,c,ad){/* köşeler ve yüzler */const p=[];for(const q of f){for(let i=1;i<q.length-1;i++)p.push(...v[q[0]],...v[q[i]],...v[q[i+1]])}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return this.ekle(g,c,ad)}
  besik(x,y,z,w,h,d,c='#b4583a',ad='kiremit'){/* mahya z yönünde */w/=2;d/=2;return this.yuz([[x-w,y,z+d],[x+w,y,z+d],[x,y+h,z+d],[x-w,y,z-d],[x+w,y,z-d],[x,y+h,z-d]],[[0,1,2],[4,3,5],[1,4,5,2],[3,0,2,5],[0,3,4,1]],c,ad)}
  kirma(x,y,z,w,h,d,c='#b4583a',ad='kiremit'){w/=2;d/=2;const k=Math.min(w,d),a=w-k,b=d-k;return this.yuz([[x-w,y,z+d],[x+w,y,z+d],[x+w,y,z-d],[x-w,y,z-d],[x-a,y+h,z+b],[x+a,y+h,z+b],[x+a,y+h,z-b],[x-a,y+h,z-b]],[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],c,ad)}
  piramit(x,y,z,w,h,d,c,ad){w/=2;d/=2;return this.yuz([[x-w,y,z+d],[x+w,y,z+d],[x+w,y,z-d],[x-w,y,z-d],[x,y+h,z]],[[0,1,4],[1,2,4],[2,3,4],[3,0,4]],c,ad)}
  /* kemer boşluklu duvar. delik: {x,y,w,h,t:'y' yuvarlak|'s' sivri|'d' düz} */
  pano(x,y,z,w,h,t,delik,c,ad='tas',ry=0){const s=new T.Shape();const W=w/2;s.moveTo(-W,0);s.lineTo(-W,h);s.lineTo(W,h);s.lineTo(W,0);
      const alt=delik.filter(q=>q.y<=0).sort((a,b)=>b.x-a.x);const yol=(p,q,ters)=>{const a=q.x-q.w/2,b=q.x+q.w/2,y0=Math.max(0,q.y),k=q.t==='d'?q.y+q.h:q.y+q.h-(q.t==='s'?q.w*.62:q.w/2);
        const N=7,pt=[];if(q.t==='d'){pt.push([b,q.y+q.h],[a,q.y+q.h])}else if(q.t==='s'){for(let i=0;i<=N;i++){const u=i/N;pt.push([b-(q.w/2)*(1-Math.cos(u*PI/2.6))/(1-Math.cos(PI/2.6)),k+Math.sin(u*PI/2.6)/Math.sin(PI/2.6)*q.w*.62])}for(let i=N-1;i>=0;i--){const u=i/N;pt.push([a+(q.w/2)*(1-Math.cos(u*PI/2.6))/(1-Math.cos(PI/2.6)),k+Math.sin(u*PI/2.6)/Math.sin(PI/2.6)*q.w*.62])}}
        else for(let i=0;i<=12;i++){const u=i/12*PI;pt.push([q.x+Math.cos(u)*q.w/2,k+Math.sin(u)*q.w/2])}
        return [[b,y0],...pt,[a,y0]]};
      for(const q of alt)for(const [i,v] of yol(s,q).entries())s.lineTo(v[0],Math.min(v[1],h-.02));s.lineTo(-W,0);
      for(const q of delik.filter(q=>q.y>0)){const p=new T.Path();yol(p,q).forEach((v,i)=>i?p.lineTo(v[0],Math.min(v[1],h-.02)):p.moveTo(v[0],v[1]));p.closePath();s.holes.push(p)}
      const g=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:6});g.translate(0,y,-t/2);if(ry)g.rotateY(ry);g.translate(x,0,z);return this.ekle(g,c,ad)}
  /* duvara yapışık pencere */
  pen(x,y,z,w,h,ry=0,t='y',c='#3a4a58'){const s=new T.Shape(),W=w/2;s.moveTo(-W,0);s.lineTo(W,0);if(t==='d'){s.lineTo(W,h);s.lineTo(-W,h)}else if(t==='s'){s.lineTo(W,h-w*.6);s.quadraticCurveTo(W*.8,h-w*.15,0,h);s.quadraticCurveTo(-W*.8,h-w*.15,-W,h-w*.6)}else{s.lineTo(W,h-W);s.absarc(0,h-W,W,0,PI)}s.closePath();
      const g=new T.ShapeGeometry(s,5);if(ry)g.rotateY(ry);g.translate(x,y,z);return this.ekle(g,c,'cam',.15)}
  sira(n,a,b,f){for(let i=0;i<n;i++)f(n>1?lerp(a,b,i/(n-1)):(a+b)/2,i);return this}
  cevre(n,r,f,a0=0,a=TAU){for(let i=0;i<n;i++){const t=a0+a*i/(a>=TAU-.01?n:n-1);f(Math.sin(t)*r,Math.cos(t)*r,t,i)}return this}
  lat(x,y,z,p,c,ad='tas',seg=32,a0=0,a=TAU){const g=new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),seg,a0,a);const e=g.toNonIndexed();if(p[p.length-1][0]>p[0][0]){const a=e.attributes.position.array;for(let i=0;i<a.length;i+=9)for(let q=0;q<3;q++){const t=a[i+3+q];a[i+3+q]=a[i+6+q];a[i+6+q]=t}}e.computeVertexNormals();e.translate(x,y,z);return this.ekle(e,c,p[0][0]>90?'duz':ad)}
  /* ---- zemin parçaları ---- */
  plaza(x,z,w,d,c='#cdc2ad',y=.12,ad='tas'){this.kutu(x,y-1.2,z,w,1.2,d,c,ad);this.kat(x,z,w,d,y);return this}
  daire(x,z,r,c='#cdc2ad',y=.14,ad='tas'){const g=new T.CylinderGeometry(r,r,1.2,40);g.translate(x,y-.6,z);return this.ekle(g,c,ad)}
  havuz(x,z,w,d,y=.25,c='#d8d0c0'){this.kutu(x,-.6,z,w+1,y+.6,d+1,c,'tas');this.kutu(x,y,z,w,.06,d,'#3f8fa8','su');return this}
  basamak(x,z,w,d,n,c,ad='tas',b=.32,g=.45){for(let i=0;i<n;i++){const W=w+(n-1-i)*g*2,D=d+(n-1-i)*g*2;this.kutu(x,i?i*b:-1,z,W,i?b:b+1,D,c,ad);this.kat(x,z,W,D,(i+1)*b)}return n*b}
  /* ---- sütun, tapınak ---- */
  sutun(x,y,z,h,r,c='#e4dac4',o={}){const kirik=o.kirik;this.kutu(x,y,z,r*2.7,r*.6,r*2.7,c,'siva');const H=kirik?h*kirik:h-r*1.6;this.sil(x,y+r*.6,z,r,r*(kirik?.95:.85),H-r*.6,c,'siva',12);
    if(!kirik){this.sil(x,y+h-r*1.6,z,r*.85,r*1.35,r*.9,o.bas||c,'motif',10);this.kutu(x,y+h-r*.7,z,r*2.8,r*.7,r*2.8,c,'siva')}return this}
  tapinak(x,z,ry,o){o=Object.assign({nx:6,nz:10,a:3.6,h:9,r:.6,bas:3,cati:false,dolu:.5,c:'#e6dcc6',sella:.35},o);
    return this.yer(x,z,ry,()=>{const W=(o.nx-1)*o.a,L=(o.nz-1)*o.a,y=this.basamak(0,0,W+o.r*5,L+o.r*5,o.bas,o.c);
      const d=(i,j)=>o.sec?o.sec(i,j):this.r()<o.dolu;const S={};
      for(let i=0;i<o.nx;i++)for(let j=0;j<o.nz;j++){if(i&&j&&i<o.nx-1&&j<o.nz-1)continue;const px=-W/2+i*o.a,pz=L/2-j*o.a,v=o.cati||d(i,j);S[i+'_'+j]=v;
        if(v)this.sutun(px,y,pz,o.h,o.r,o.c);else if(this.r()<.75)this.sutun(px,y,pz,o.h,o.r,o.c,{kirik:this.r(.08,.45)})}
      const ar=(i,j,ii,jj)=>{if(S[i+'_'+j]&&S[ii+'_'+jj]){const ax=-W/2+(i+ii)/2*o.a,az=L/2-(j+jj)/2*o.a,ya=i===ii;this.kutu(ax,y+o.h,az,ya?o.r*2.2:o.a+o.r*2,o.r*1.7,ya?o.a+o.r*2:o.r*2.2,o.c,'motif')}};
      for(let i=0;i<o.nx-1;i++){ar(i,0,i+1,0);ar(i,o.nz-1,i+1,o.nz-1)}for(let j=0;j<o.nz-1;j++){ar(0,j,0,j+1);ar(o.nx-1,j,o.nx-1,j+1)}
      if(o.cati)this.besik(0,y+o.h+o.r*1.7,0,W+o.r*5,o.h*.32,L+o.r*5,'#c98a62');
      if(o.sella){const w=W-o.a*2,l=L-o.a*2.6,h=o.cati?o.h:o.h*o.sella;if(w>1){this.kutu(-w/2,y,0,.7,h,l,o.c,'tas');this.kutu(w/2,y,0,.7,h*.8,l,o.c,'tas');this.kutu(0,y,-l/2,w,h,.7,o.c,'tas');this.pano(0,y,l/2,w,h*.9,.7,[{x:0,y:0,w:w*.4,h:Math.min(h*.8,5),t:'d'}],o.c)}}
      if(!o.temiz)for(let i=0;i<8;i++)this.tambur(this.r(-W,W)*.9,this.sec([-1,1])*(L/2+this.r(4,9)),o.r,o.c)})}
  tambur(x,z,r,c='#ded3bb'){const g=new T.CylinderGeometry(r,r,r*1.8,10);g.rotateZ(PI/2);g.rotateY(this.r(PI));g.translate(x,r,z);return this.ekle(g,c,'siva')}
  tas(x,z,s,c='#cfc4ad'){return this.kutu(x,-.1,z,s*this.r(.7,1.6),s*this.r(.5,1),s*this.r(.7,1.3),c,'tas',this.r(3))}
  harabe(n,x,z,w,d,c='#d6cab2'){for(let i=0;i<n;i++){const a=x+this.r(-.5,.5)*w,b=z+this.r(-.5,.5)*d;this.yer(a,b,0,()=>this.r()<.4?this.tambur(0,0,this.r(.3,.6),c):this.tas(0,0,this.r(.5,1.4),c))}return this}
  duvarKalinti(x,z,w,d,c='#cdbf9f',h=1.4,ry=0){return this.yer(x,z,ry,()=>{for(const [a,b,e,f] of [[0,-d/2,w,.6],[-w/2,0,.6,d],[w/2,0,.6,d],[-w*.3,d/2,w*.4,.6]])this.kutu(a,-1,b,e,1+h*this.r(.6,1.3),f,c,'tas')})}
  sutunlu(x,z,ry,n,a,g,o={}){/* sütunlu cadde */return this.yer(x,z,ry,()=>{const L=(n-1)*a;this.plaza(0,0,g+3,L+4,o.yol||'#d3c8b2');for(const s of [-1,1]){let on=false;for(let i=0;i<n;i++){const v=this.r()<(o.dolu??.7);const pz=L/2-i*a;this.sutun(s*g/2,.1,pz,o.h||6,o.r||.42,o.c||'#e6dcc6',v?{}:{kirik:this.r(.1,.6)});if(v&&on)this.kutu(s*g/2,.1+(o.h||6),pz+a/2,.8,.7,a+.8,o.c||'#e6dcc6','motif');on=v}}})}
  tiyatro(x,z,ry,o){o=Object.assign({r1:9,r2:28,n:22,a:PI*1.08,c:'#d8ccb2',sahne:6,yam:false,b:.48},o);
    this.yer(x,z,ry,()=>{const dr=(o.r2-o.r1)/o.n,p=[[o.r1,0]];for(let i=0;i<o.n;i++){const y=(i+1)*o.b;p.push([o.r1+i*dr,y],[o.r1+(i+1)*dr,y])}const H=o.n*o.b;
      if(!o.yam)p.push([o.r2,H+1.4],[o.r2+1.2,H+1.4],[o.r2+1.2,-1]);else p.push([o.r2+1,H+.2],[o.r2+1,-9]);
      this.lat(0,0,0,p,o.c,'tas',Math.round(o.a*13),PI-o.a/2,o.a);
      for(const s of [-1,1]){const t=PI+s*o.a/2;/* yan duvar */const q=[];const v=[[Math.sin(t)*o.r1,-1,Math.cos(t)*o.r1],[Math.sin(t)*o.r1,.4,Math.cos(t)*o.r1],[Math.sin(t)*o.r2,H,Math.cos(t)*o.r2],[Math.sin(t)*o.r2,-1,Math.cos(t)*o.r2]];this.yuz(v,[[0,1,2,3]],o.c,'tas')}
      const m=Math.round(o.a/.36);for(let i=1;i<m;i++){const t=PI-o.a/2+o.a*i/m;for(let j=0;j<o.n;j+=1)this.kutu(Math.sin(t)*(o.r1+(j+.25)*dr),j*o.b+o.b,Math.cos(t)*(o.r1+(j+.25)*dr),.9,.22,dr*.55,'#efe6d2','siva',t)}
      this.daire(0,0,o.r1,'#d9cfb8');
      const e=this.m.clone().invert(),c=new T.Vector3(),y0=this.m.elements[13];{/* yamacı tiyatronun oturacağı kadar oy */const eski=this.h,c2=new T.Vector3();this.h=(X,Z)=>{const v=eski(X,Z);c2.set(X,0,Z).applyMatrix4(e);const d=Math.hypot(c2.x,c2.z);if(d>o.r2+2)return v;let t=Math.atan2(c2.x,c2.z);if(t<0)t+=TAU;const ic=Math.abs(t-PI)<=o.a/2+.03;let s;if(d<o.r1+dr)s=y0;else if(ic)s=y0+(d-o.r1)/dr*o.b;else if(c2.z>-2&&c2.z<o.r1+7&&Math.abs(c2.x)<o.r2)s=y0+(Math.abs(c2.x)>o.r1*1.4?(Math.abs(c2.x)-o.r1*1.4)*.5:0);else return v;return Math.min(v,s-.9)}}
      this.fn.push((X,Z)=>{c.set(X,0,Z).applyMatrix4(e);const d=Math.hypot(c.x,c.z);let t=Math.atan2(c.x,c.z);if(t<0)t+=TAU;if(d<o.r1||d>o.r2||Math.abs(t-PI)>o.a/2)return null;return y0+(Math.floor((d-o.r1)/dr)+1)*o.b});
      if(o.sahne){const w=o.r1*2.6,z0=o.r1+3;this.kutu(0,-.5,z0-2,w,1.6,4,o.c,'tas');this.kat(0,z0-2,w,4,1.1);
        const D=[-.36,-.18,0,.18,.36].map((q,i)=>({x:q*w,y:0,w:i===2?2.6:1.8,h:i===2?4:3,t:'d'}));this.pano(0,0,z0+.8,w,o.sahne,1.4,D,o.c);
        const kt=Math.max(1,Math.round(o.sahne/5.5));for(let k=0;k<kt;k++)this.sira(8,-w*.46,w*.46,q=>this.sutun(q,1.1+k*5,z0-.6,4.6,.26,'#efe7d6'));
        for(let k=0;k<kt;k++)this.kutu(0,5.7+k*5,z0-.5,w,.45,1.2,'#e4dac4','motif')}});return this}
  /* ---- sur ve kule ---- */
  mazgal(x,y,z,w,ry,c,t=.5){const n=Math.max(2,Math.round(w/1.5));this.yer(x,z,ry,()=>this.sira(n,-w/2+.45,w/2-.45,q=>this.kutu(q,0,0,.8,.85,t,c,'tas')),{y})}
  sur(P,o={}){o=Object.assign({h:7,t:1.6,c:'#b9a98a',kr:2.6,kh:3,kap:false,mz:1,ad:'tas'},o);const n=P.length-(o.kap?0:1);
    for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%P.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(L/7)),ry=-Math.atan2(b[1]-a[1],b[0]-a[0]);
      for(let j=0;j<k;j++){const f=(j+.5)/k,x=lerp(a[0],b[0],f),z=lerp(a[1],b[1],f),y=Math.max(this.h(x,z),(this.h(lerp(a[0],b[0],j/k),lerp(a[1],b[1],j/k))+this.h(lerp(a[0],b[0],(j+1)/k),lerp(a[1],b[1],(j+1)/k)))/2);
        const kp=o.kapi&&o.kapi===i+1&&j===(k>>1),hh=o.h*(o.yikik?this.r(1-o.yikik,1):1);
        this.yer(x,z,ry,()=>{if(kp){this.pano(0,0,0,L/k+.3,hh,o.t,[{x:0,y:0,w:3,h:Math.min(4.6,hh-1),t:o.kt||'s'}],o.c,o.ad)}else this.kutu(0,-6,0,L/k+.3,hh+6,o.t,o.c,o.ad);if(o.mz&&!o.yikik)this.mazgal(0,hh,o.t/2-.25,L/k,0,o.c)},{y})}}
    if(o.kr)P.forEach((p,i)=>{if(o.kuleSec&&!o.kuleSec(i))return;const d=P[Math.min(i+1,P.length-1)],e=P[Math.max(0,i-1)];this.kule(p[0],p[1],o.kr,o.h+o.kh,{c:o.c,kare:o.kare,ry:-Math.atan2(d[1]-e[1],d[0]-e[0]),mz:!o.yikik,ad:o.ad})});return this}
  kule(x,z,r,h,o={}){const c=o.c||'#b9a98a';return this.yer(x,z,o.ry||0,()=>{if(o.kare){this.kutu(0,-6,0,r*2,h+6,r*2,c,o.ad||'tas');if(o.mz!==false)for(const [a,b,t] of [[0,r-.25,0],[0,-r+.25,0],[r-.25,0,PI/2],[-r+.25,0,PI/2]])this.mazgal(a,h,b,r*2,t,c)}
      else{const s=o.kose||16;this.sil(0,-6,0,r*1.06,r,h+6,c,o.ad||'tas',s);if(o.mz!==false){const n=Math.max(6,Math.round(r*3.6));this.cevre(n,r-.28,(a,b,t)=>this.kutu(a,h,b,.75,.85,.5,c,'tas',t))}}
      if(o.kulah)this.koni(0,h,0,r*1.12,o.kulah,o.kc||'#6f7b82','kursun',o.kose||18);
      for(let k=1;k*5<h;k++)this.pen(0,k*5-1.5,r*1.045+.02,.35,1.1,0,'d','#2a2622')})}
  /* ---- cami, medrese, türbe ---- */
  minare(x,z,h,o={}){const r=o.r||Math.max(1,h*.032),c=o.c||'#e3dccd',n=o.ser||1,y0=o.y||0;
    if(o.kare){this.kutu(x,y0-1,z,r*3.2,h+1,r*3.2,c,'tas');for(let k=1;k<4;k++){this.kutu(x,y0+h*k/4,z,r*3.6,.4,r*3.6,c,'motif');for(const [a,b,t] of [[0,1,0],[1,0,PI/2]])this.pen(x+a*(r*1.62),y0+h*k/4+1,z+b*(r*1.62),r*.9,h*.12,t,'y')}
      this.kutu(x,y0+h,z,r*2.4,h*.1,r*2.4,c,'tas');return this.kubbe(x,y0+h*1.1,z,r*1.1,o.kc||c,{ad:'siva'})}
    this.kutu(x,y0-1,z,r*3,h*.16+1,r*3,c,'tas');this.sil(x,y0+h*.16,z,r*1.6,r,h*.06,c,'tas',12);const g=o.ad||'siva';
    this.sil(x,y0+h*.22,z,r,r*.86,h*.56,o.gc||c,g,14);
    if(o.yivli)this.cevre(8,r*.86,(a,b)=>this.sil(x+a,y0+h*.22,z+b,r*.3,r*.25,h*.54,o.gc||c,g,8));
    for(let i=0;i<n;i++){const y=y0+h*(.77-.17*i);this.sil(x,y-r*.9,z,r*.9,r*1.75,r*.9,c,'motif',16);this.sil(x,y,z,r*1.75,r*1.75,r*.85,c,'siva',16,true);this.sil(x,y,z,r*1.75,r*1.75,.12,c,'siva',16)}
    if(o.kesik)return this;
    this.sil(x,y0+h*.77,z,r*.74,r*.7,h*.09,c,g,14);this.koni(x,y0+h*.86,z,r*.98,h*.14,o.kc||'#6c7a83','kursun',14);this.sil(x,y0+h-.1,z,.07,.03,h*.035,'#e2b33c','altin',5);return this}
  cami(o){o=Object.assign({s:24,h:13,c:'#ddd3c0',dc:'#7d8a91',yari:0,kasnak:2.2,min:[],avlu:0,b:.82,kose:true,hali:'#a8332c'},o);const s=o.s,h=o.h,W=s/2,dr=o.dr||s*.42;
    this.kutu(0,-1,0,s+1.6,1.4,s+1.6,'#c9bea9','tas');this.kat(0,0,s+1.6,s+1.6,.4);this.kutu(0,.4,0,s-1.6,.06,s-1.6,o.hali,'siva');
    const pv=(n,H,y)=>{const a=[];for(let i=0;i<n;i++)a.push({x:-W+s*(i+.5)/n,y,w:s*.055,h:H,t:'y'});return a};const nn=Math.max(3,Math.round(s/5)),K=s*.12;
    const yan=[...pv(nn,h*.2,h*.22),...pv(nn,h*.2,h*.62)];
    this.pano(0,.4,W-.4,s,h,.8,[{x:0,y:0,w:K,h:Math.min(K*1.7,h*.55),t:'s'},...pv(nn,h*.2,h*.62).filter(q=>q.y>h*.55||1),...pv(nn,h*.2,h*.22).filter(q=>Math.abs(q.x)>K*.9+s*.04)],o.c);
    this.pano(0,.4,-W+.4,s,h,.8,pv(nn,h*.2,h*.62),o.c);for(const q of [-1,1])this.pano(q*(W-.4),.4,0,s,h,.8,yan,o.c,'tas',PI/2);
    /* kubbe tabanı: ortası açık tavan */
    const sh=new T.Shape();sh.moveTo(-W,-W);sh.lineTo(W,-W);sh.lineTo(W,W);sh.lineTo(-W,W);sh.closePath();const hp=new T.Path();hp.absarc(0,0,dr*.96,0,TAU);sh.holes.push(hp);const g=new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false,curveSegments:20});g.rotateX(-PI/2);g.translate(0,h+.4,0);this.ekle(g,o.dc,'siva');
    const y=h+1.1;this.kutu(0,y-.4,W-.2,s+.8,.7,.9,o.c,'motif');this.kutu(0,y-.4,-W+.2,s+.8,.7,.9,o.c,'motif');for(const q of [-1,1])this.kutu(q*(W-.2),y-.4,0,.9,.7,s+.8,o.c,'motif');
    let ky=y;if(o.yari){const yr=dr*.94;ky=y+yr*.62;for(let i=0;i<o.yari;i++){const t=[0,PI,PI/2,-PI/2][i];this.yer(Math.sin(t)*dr*.42,Math.cos(t)*dr*.42,t,()=>{this.yarim(0,y-.2,0,yr*.98,-PI/2+PI/2,o.dc);for(let k=0;k<5;k++){const a=(-.4+k*.2)*PI;this.pen(Math.sin(a)*yr*.985,y+yr*.1,Math.cos(a)*yr*.985,yr*.09,yr*.17,a)}},{y:0})}}
    this.sil(0,y-.3,0,dr*1.02,dr*1.02,ky-y+o.kasnak+.3,o.c,'siva',32,true);const n=o.np||20;this.cevre(n,dr*1.035,(a,b,t)=>this.pen(a,ky+.25,b,dr*.1,o.kasnak*.75,t));this.cevre(n,dr*1.06,(a,b,t)=>this.kutu(a,ky,b,.35,o.kasnak,.7,o.c,'siva',t),PI/n);
    this.kubbe(0,ky+o.kasnak,0,dr*1.03,o.dc,{b:o.b});
    if(o.kose)for(const a of [-1,1])for(const b of [-1,1]){this.sil(a*W*.82,y,b*W*.82,dr*.17,dr*.17,ky-y+o.kasnak*.7,o.c,'siva',8);this.kubbe(a*W*.82,ky+o.kasnak*.7,b*W*.82,dr*.2,o.dc)}
    /* mihrap, minber, avize */
    this.pano(0,.4,-W+1,3.4,6,.5,[{x:0,y:0,w:1.7,h:4,t:'s'}],'#e9e4d6','motif');this.kutu(0,.4,-W+.9,2,4.2,.1,'#2b7f8d','cini');this.yer(s*.2,-W+4,0,()=>{for(let i=0;i<8;i++)this.kutu(0,0,3-i*.5,1.1,.5+i*.42,.5,'#dcd3c0','motif');this.koni(0,6.4,-1,.8,2,'#53727a','kursun',8)},{y:.4});
    this.tel(0,4.4,0,s*.17,.1,'#c79b3a');this.cevre(14,s*.17,(a,b)=>this.kure(a,4.6,b,.16,'#ffd98a','isik',1,6));{const q=new T.Vector3(0,h*.55,0).applyMatrix4(this.m);this.isiklar.push([q.x,q.y,q.z,'#ffdca8',s*7,s*1.4]);if(s>=20&&!this.ic.length){const w=(a,b,c)=>new T.Vector3(a,b,c).applyMatrix4(this.m).toArray();this.ic.push(['İç mekân',11,w(0,4,W*.82),w(-s*.12,h*.62,W*.12),w(0,h*.45,-W),w(s*.1,h*1.7,-W*.35)])}}
    if(o.avlu)this.avlu(0,W+o.avlu/2+.6,s,o.avlu,{c:o.c,dc:o.dc,h:h*.46});
    for(const [a,b,H,q,x] of o.min)this.minare(a,b,H,Object.assign({ser:q||1,c:o.c},x));return this}
  avlu(x,z,w,d,o={}){o=Object.assign({c:'#ddd3c0',dc:'#7d8a91',h:6,g:4,sad:true},o);return this.yer(x,z,0,()=>{this.plaza(0,0,w,d,'#d9d0be',.3);const h=o.h,g=o.g;
      const kol=(L,X,Z,ry)=>this.yer(X,Z,ry,()=>{const n=Math.max(2,Math.round(L/4.2)),a=L/n;const D=[];for(let i=0;i<n;i++)D.push({x:-L/2+a*(i+.5),y:0,w:a*.8,h:h*.8,t:'s'});this.pano(0,.3,g/2,L,h,.5,D,o.c,'siva');for(let i=0;i<=n;i++)this.sil(-L/2+a*i,.3,g/2,.32,.3,h*.45,'#c9b8a4','siva',8);this.kutu(0,h+.3,0,L,.35,g+.5,o.c,'siva');if(o.dc)for(let i=0;i<n;i++)this.kubbe(-L/2+a*(i+.5),h+.6,0,a*.42,o.dc,{b:.75,alem:0,seg:10})});
      kol(w,0,-d/2+g/2,0);kol(d,-w/2+g/2,0,PI/2);kol(d,w/2-g/2,0,-PI/2);kol(w,0,d/2-g/2,PI);
      for(const q of [-1,1])this.kutu(q*w/2,.3,0,.7,h+.8,d,o.c,'tas');for(const q of [-1,1])this.kutu(q*(w/4+.9),.3,d/2,w/2-1.8,h+.8,.7,o.c,'tas');this.kutu(0,h*.75,d/2,3.8,h*.35+.4,.7,o.c,'motif');
      if(o.sad)this.sadirvan(0,0,Math.min(w,d)*.12)})}
  sadirvan(x,z,r=2.4,c='#e5ddcc'){this.sil(x,.2,z,r*.62,r*.62,1.3,c,'motif',8);this.sil(x,1.4,z,r*.55,r*.55,.1,'#4a98ad','su',8);this.cevre(8,r,(a,b)=>this.sil(x+a,.2,z+b,.14,.12,3,c,'siva',6));this.sil(x,3.2,z,r*1.25,r*1.25,.3,c,'siva',8);this.kubbe(x,3.5,z,r*1.1,'#7d8a91',{b:.6});return this}
  tackapi(x,z,w,h,c='#cbb48c',o={}){return this.yer(x,z,o.ry||0,()=>{const d=o.d||2.2,k=w*.5;this.pano(0,0,0,w,h,d,[{x:0,y:0,w:k,h:h*.78,t:'s'}],c,'tas');this.kutu(0,0,-d*.35,k,h*.8,.3,c,'motif');
      this.pen(0,.05,-d*.35+.17,k*.5,h*.36,0,'s','#2d2119');for(let i=0;i<5;i++)this.kutu(0,h*(.46+i*.055),-d*.35+.5+(i-2)*-.02,k*(1-i*.17),h*.05,.9-i*.12,c,'motif');
      for(const s of [-1,1]){this.kutu(s*w*.315,0,d/2+.06,w*.1,h*.94,.14,c,'motif');this.kutu(s*w*.44,0,d/2+.1,w*.09,h,.22,o.c2||c,o.m2||'motif');this.sil(s*k*.53,0,d/2,.18,.18,h*.5,'#efe6d3','siva',8)}
      this.kutu(0,h*.86,d/2+.06,w*.74,h*.08,.14,c,'motif');this.kutu(0,h,0,w+.4,.4,d+.4,c,'motif')})}
  medrese(o){o=Object.assign({w:30,d:34,h:7,c:'#cbb48c',kapi:[9,14],min:0,mh:26,mc:'#b3664a',kub:0,ic:true},o);const W=o.w/2,D=o.d/2,c=o.c;this.plaza(0,0,o.w,o.d,'#cfc3aa',.25);
    for(const s of [-1,1]){this.kutu(s*(W-.5),0,0,1,o.h,o.d,c,'tas');this.kutu(s*(W/2+o.kapi[0]/4),0,D-.5,W-o.kapi[0]/2,o.h,1,c,'tas');for(let i=0;i<3;i++)this.pen(s*(o.kapi[0]/2+2+i*(W-o.kapi[0]/2-3)/2.4),2,D+.04,1,2.4,0,'s')}
    this.kutu(0,0,-D+.5,o.w,o.h,1,c,'tas');this.tackapi(0,D,o.kapi[0],o.kapi[1],o.kc||c,o.ko||{});
    if(o.ic){const iw=o.w*.46,id=o.d*.62;const kol=(L,X,Z,ry)=>this.yer(X,Z,ry,()=>{const n=Math.max(2,Math.round(L/4)),a=L/n,q=[];for(let i=0;i<n;i++)q.push({x:-L/2+a*(i+.5),y:0,w:a*.74,h:o.h*.72,t:'s'});this.pano(0,.25,0,L,o.h*.9,.6,q,c,'siva')});kol(id,-iw/2,0,PI/2);kol(id,iw/2,0,-PI/2);
      const y=o.h*.9+.25;for(const s of [-1,1])this.kutu(s*(iw/2+(W-iw/2)/2),y,0,W-iw/2,.4,o.d-1,'#b7a37e','siva');this.pano(0,.25,-id/2,iw,o.h*1.35,1,[{x:0,y:0,w:iw*.56,h:o.h*1.1,t:'s'}],c,'motif');this.havuz(0,0,3.4,3.4)}
    if(o.min)for(const s of o.min===1?[1]:[-1,1])this.minare(s*o.kapi[0]*.42,D-.2,o.mh,{y:o.kapi[1]*.98-2,r:1.25,c:o.mc2||c,gc:o.mc,ad:o.mad||'cini',ser:1,yivli:o.yivli,kesik:o.kesik,kc:o.kul});
    if(o.kub){this.sil(0,o.h,-D+6,5,5,2,c,'motif',16);this.kubbe(0,o.h+2,-D+6,5,o.kubc||'#3e93a0',{ad:'cini'})}return this}
  kumbet(x,z,r,h,o={}){const c=o.c||'#c4a57a',n=o.n||8;return this.yer(x,z,o.ry||0,()=>{this.sil(0,-1,0,r*1.25,r*1.2,1.9,c,'tas',n);this.sil(0,.9,0,r,r,h,o.gc||c,o.ad||'tas',n);this.sil(0,.9+h*.86,0,r*1.05,r*1.1,h*.14,c,'motif',n);this.cevre(n,r*Math.cos(PI/n)+.05,(a,b,t,i)=>{this.kutu(a,1.2,b,r*.55,h*.78,.1,c,'motif',t);if(i%2===0)this.pen(a*1.03,h*.4,b*1.03,r*.22,h*.3,t,'s')},PI/n);
      if(o.kubbe)this.kubbe(0,.9+h,0,r*1.03,o.kc||'#7d8a91',{b:o.b||1,ad:o.kad});else this.koni(0,.9+h,0,r*1.15,h*(o.kh||.6),o.kc||c,o.kad||'siva',n);this.pen(0,.9,r*Math.cos(PI/n)+.14,r*.4,h*.42,0,'s','#33241a')})}
  /* ---- evler ---- */
  ev(x,z,o={}){o=Object.assign({w:8,d:7,k:2,c:'#efe6d5',cati:'#b0573a',cumba:false,ah:'#6d4b33',tip:'kirma',ry:0,kh:3},o);return this.yer(x,z,o.ry,()=>{const {w,d,k,kh}=o;
      for(let i=0;i<k;i++){const t=o.cumba&&i?.9:0;const W=w+t,D=d+t*1.4;this.kutu(0,i?i*kh:-3,0,W,i?kh:kh+3,D,i||!o.tas?o.c:o.tas,i||!o.tas?'siva':'tas');if(o.ah){this.kutu(0,i*kh+kh-.16,0,W+.16,.2,D+.16,o.ah,'ahsap');for(const a of [-1,1])for(const b of [-1,1])this.kutu(a*W/2,i*kh,b*D/2,.24,kh,.24,o.ah,'ahsap')}
        const n=Math.max(2,Math.round(W/2.1)),m=Math.max(2,Math.round(D/2.1));const PH=o.pt==='s'||o.pt==='y'?1.9:1.6;for(let j=0;j<n;j++){const px=-W/2+W*(j+.5)/n;if(i||j!==(n>>1)||0)this.pencere(px,i*kh+.8,D/2+.05,.85,PH,0,o);else this.kutu(px,0,D/2+.04,1.2,2.2,.12,o.kapi||'#5b3a22','ahsap');this.pencere(px,i*kh+.8,-D/2-.05,.85,PH,PI,o)}for(let j=0;j<m;j++){const pz=-D/2+D*(j+.5)/m;this.pencere(W/2+.05,i*kh+.8,pz,.85,PH,PI/2,o);this.pencere(-W/2-.05,i*kh+.8,pz,.85,PH,-PI/2,o)}}
      const e=o.cumba?1:0,y=k*kh;if(o.tip==='duz'){this.kutu(0,y,0,w+.3,.5,d+.3,o.c,'siva');}else if(o.tip==='besik')this.besik(0,y,0,w+1.2+e,w*.28,d+1.2+e,o.cati);else this.kirma(0,y,0,w+1.4+e,Math.min(w,d)*.27,d+1.4+e*1.4,o.cati);
      if(o.tip!=='duz')this.kutu(w*.25,y+.3,d*.1,.7,Math.min(w,d)*.3,.7,'#c9b9a2','tas')})}
  pencere(x,y,z,w,h,ry,o={}){const sx=Math.sin(ry),cz=Math.cos(ry);this.kutu(x,y-.12,z,w+.3,h+.24,.07,o.cer||'#f7f2e8',o.pt?'motif':'ahsap',ry);this.pen(x+sx*.05,y,z+cz*.05,w,h,ry,o.pt||'d');return this}
  bina(x,z,o){/* büyük kâgir bina */o=Object.assign({w:30,d:16,k:2,kh:4.5,c:'#e8dfcc',ry:0,cati:'#a9573c',n:9,t:'y'},o);return this.yer(x,z,o.ry,()=>{const {w,d,k,kh}=o,H=k*kh;this.kutu(0,-2,0,w,H+2,d,o.c,o.ad||'siva');const m=Math.max(2,Math.round(o.n*d/w));for(let i=0;i<k;i++){this.kutu(0,i*kh+kh-.3,0,w+.5,.4,d+.5,o.c2||o.c,'siva');for(const s of [-1,1]){for(let j=0;j<o.n;j++)this.pen(-w/2+w*(j+.5)/o.n,i*kh+kh*.22,s*(d/2+.04),w/o.n*.4,kh*.56,s>0?0:PI,o.t);for(let j=0;j<m;j++)this.pen(s*(w/2+.04),i*kh+kh*.22,-d/2+d*(j+.5)/m,d/m*.4,kh*.56,s*PI/2,o.t)}}if(o.cati==='duz')this.kutu(0,H,0,w+.6,.9,d+.6,o.c,'siva');else this.kirma(0,H,0,w+1.4,Math.min(w,d)*.2,d+1.4,o.cati)})}
  /* ---- köprü ---- */
  kopru(x,z,ry,o){o=Object.assign({L:60,g:6,h:9,n:5,c:'#c4b392',kambur:0,t:'y',ad:'tas'},o);return this.yer(x,z,ry,()=>{const {L,g,h,n}=o,s=new T.Shape(),N=28,top=u=>h+o.kambur*(1-Math.abs(u*2-1)*1);const y0=o.y0??-3;s.moveTo(-L/2,y0);for(let i=0;i<=N;i++)s.lineTo(-L/2+L*i/N,top(i/N));s.lineTo(L/2,y0);
      const A=[];const acik=o.acik||Array(n).fill(1),tp=acik.reduce((a,b)=>a+b,0),pier=o.pier||L*.16/n;let q=-L/2+(o.kenar||0),B=L-(o.kenar||0)*2;acik.forEach(v=>{const w=B*v/tp;A.push([q+w/2,w-pier]);q+=w});
      A.reverse().forEach(([c,w])=>{const u=(c+L/2)/L,tepeY=Math.min(top(u)-1.1,o.kem||99),R=Math.min(w/2,tepeY-y0-.1),yk=tepeY-R*(o.t==='s'?1.15:1);s.lineTo(c+w/2,y0);s.lineTo(c+w/2,yk);for(let i=1;i<14;i++){const a=PI*i/14;s.lineTo(c+Math.cos(a)*w/2,yk+(o.t==='s'?Math.pow(Math.sin(a),.8)*(1+.15*Math.sin(a)):Math.sin(a))*R)}s.lineTo(c-w/2,yk);s.lineTo(c-w/2,y0)});
      const e=new T.ExtrudeGeometry(s,{depth:g,bevelEnabled:false});e.translate(0,0,-g/2);this.ekle(e,o.c,o.ad);
      for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,ya=(top(a)+top(b))/2;for(const k of [-1,1])this.kutu(-L/2+L*(a+b)/2,ya-.25,k*(g/2-.25),L/N+.1,1.25,.4,o.c,o.ad);this.kat(-L/2+L*(a+b)/2,0,L/N+.1,g,ya)}})}
  /* ---- doğa ---- */
  kaya(x,z,w,h,d,o={}){const c=o.c||'#b7a382',g0=new T.BoxGeometry(w,h,d,Math.min(26,Math.ceil(w/2.2)),Math.min(22,Math.ceil(h/2.2)),Math.min(14,Math.ceil(d/2.5))),p=g0.attributes.position,amp=o.n??1.6,q=this.r(99),duz=o.duz||0;
    for(let i=0;i<p.count;i++){let X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);const f=Y/h+.5,dar=1-(o.dar??.18)*f*f;const a=fbm((X+Z)*.16+q,Y*.16+q)-.5,b=fbm(X*.07+q,Z*.07-q)-.5;const on=Z>d/2-.01&&duz;X=X*dar+a*amp*2.4;Z=Z*(on?1:dar)+(on?a*amp*2.4*(1-duz):a*amp*2.4*Math.sign(Z||1));if(f>.5)Y+=b*h*(o.ust??(h>45?.95:.5))*(f-.5)*2;p.setXYZ(i,X,Y,Z)}
    const e=g0.toNonIndexed();e.computeVertexNormals();return this.yer(x,z,o.ry||0,()=>{e.translate(0,h/2-(o.gom??2),0);this.ekle(e,c,'kaya',.04)},o.y!==undefined?{y:o.y}:{})}
  agac(x,z,t='yuv',s=1){return this.yer(x,z,this.r(6),()=>{const q=s*this.r(.8,1.25);if(t==='cam'){this.sil(0,-1,0,.28*q,.2*q,3*q,'#6a4c34','ahsap',5);for(let i=0;i<3;i++)this.koni(0,(1.6+i*1.7)*q,0,(2.1-i*.5)*q,2.9*q,this.sec(['#3f6438','#486e3d','#37592f']),'siva',7)}
      else if(t==='selvi'){this.sil(0,-1,0,.2*q,.18*q,2*q,'#6a4c34','ahsap',5);this.kure(0,4.6*q,0,1*q,this.sec(['#34552f','#2f4e2c']),'siva',4.2,8)}
      else if(t==='palm'){this.sil(0,-1,0,.3*q,.2*q,7*q,'#8a6b48','ahsap',6);for(let i=0;i<8;i++){const a=i/8*TAU,g=new T.ConeGeometry(.5*q,3.6*q,4);g.scale(1,1,.25);g.rotateX(PI/2+.45);g.translate(0,-.5*q,1.7*q);g.rotateY(a);g.translate(0,6.3*q,0);this.ekle(g,'#5a7d3c','siva')}}
      else if(t==='cali')this.kure(0,.4*q,0,1*q,this.sec(['#7d8a4c','#6b7d45']),'siva',.7,6);
      else{const c=t==='zeytin'?['#8a9a68','#7c8d5e']:t==='badem'?['#f0c6d2','#f6dbe2']:['#5f8a42','#6d9549','#547c3c'];this.sil(0,-1,0,.26*q,.17*q,3.4*q,'#6a4c34','ahsap',5);const k=this.sec(c);this.kure(0,4*q,0,2*q,k,'siva',.95,7);this.kure(1.1*q,3.3*q,.5*q,1.3*q,k,'siva',.9,6);this.kure(-1*q,3.4*q,-.6*q,1.4*q,k,'siva',.9,6)}})}
  orman(n,r1,r2,t='yuv',o={}){let k=0,i=0;while(k<n&&i++<n*8){const a=this.r(TAU),d=Math.sqrt(this.r(r1*r1,r2*r2)),x=Math.sin(a)*d,z=Math.cos(a)*d;if(this.deniz!==null&&this.h(x,z)<this.deniz+.6)continue;if(o.d&&o.d(x,z))continue;if(!o.on&&z>r1*.4&&Math.abs(x)<r1*.35)continue;this.agac(x,z,Array.isArray(t)?this.sec(t):t,o.s||1);k++}return this}
  insan(x,z,y=0){const c=this.sec(['#c0392b','#2f6db3','#e0a030','#3b8a57','#7a4d9e','#e8e2d6','#444c5c']);return this.yer(x,z,this.r(6),()=>{const q=this.r(.92,1.06);this.sil(-.12,y,0,.1,.12,.8*q,'#3b4252','siva',5);this.sil(.12,y,0,.1,.12,.8*q,'#3b4252','siva',5);this.sil(0,y+.75*q,0,.2,.27,.65*q,c,'siva',7);this.kure(0,y+1.6*q,0,.17,'#d9a77e','siva',1.1,7);this.kure(0,y+1.68*q,-.03,.175,this.sec(['#2d2018','#5a3b22','#1c1a1a','#cfae6d']),'siva',.9,7)})}
  kalabalik(n,x,z,w,d){for(let i=0;i<n;i++){const a=x+this.r(-.5,.5)*w,b=z+this.r(-.5,.5)*d,y=this.zemin(a,b);if(this.deniz!==null&&y<this.deniz+.25)continue;this.yer(a,b,0,()=>this.insan(0,0),{y})}return this}
  /* ---- heykel, mezar ---- */
  heykel(x,y,z,s=1,c='#d8cdb6',o={}){return this.yer(x,z,o.ry||0,()=>{const ad=o.ad||'siva';if(o.otur){this.kutu(0,0,-.35,1.4,1.4,1,c,'tas');this.kutu(0,1.1,.2,1,.45,1.2,c,ad);this.kutu(-.27,0,.7,.36,1.2,.4,c,ad);this.kutu(.27,0,.7,.36,1.2,.4,c,ad);this.sil(0,1.4,-.1,.5,.62,1.5,c,ad,8);for(const q of [-1,1])this.kutu(q*.62,1.3,.25,.25,.28,1.1,c,ad);if(!o.bassiz){this.kure(0,3.3,0,.36,c,ad,1.2,10);if(o.sapka)this.koni(0,3.5,0,.36,.9,c,ad,8)}}
      else{this.sil(0,0,0,.42,.3,1.25,c,ad,8);this.sil(0,1.2,0,.3,.42,.95,c,ad,8);for(const q of [-1,1])this.sil(q*.46,1.15,.05,.1,.13,.95,c,ad,6);this.kure(0,2.42,0,.22,c,ad,1.2,9)}},{y,s})}
  aslan(x,y,z,s=1,c='#cbbd9d',ry=0){return this.yer(x,z,ry,()=>{this.kutu(0,0,0,1.1,.3,2.6,c,'tas');this.kutu(0,.5,-.3,.8,.8,1.7,c,'siva');for(const q of [-1,1]){this.kutu(q*.3,.3,.95,.26,.35,.9,c,'siva');this.kure(q*.42,.65,-.8,.4,c,'siva',1,7)}this.kure(0,1.35,.65,.55,c,'siva',1.05,9);this.kutu(0,1.1,1.1,.42,.35,.35,c,'siva')},{y,s})}
  at(x,y,z,s,c,o={}){return this.yer(x,z,o.ry||0,()=>{this.yer(0,0,0,()=>{const g=new T.CapsuleGeometry(.5,1.4,4,10);g.rotateX(PI/2);g.translate(0,1.9,0);this.ekle(g,c,'altin');const b=new T.CylinderGeometry(.24,.42,1.3,8);b.rotateX(.6);b.translate(0,2.7,1.1);this.ekle(b,c,'altin');this.kutu(0,3,1.35,.3,.4,.9,c,'altin');for(const q of [-1,1]){if(o.saha){const e=new T.CylinderGeometry(.13,.1,1.1,6);e.rotateX(1.1);e.translate(q*.28,1.8,1.4);this.ekle(e,c,'altin')}else this.sil(q*.28,0,.8,.1,.15,1.6,c,'altin',6)}
        if(o.binici){this.sil(0,2.2,-.1,.32,.42,1.1,c,'altin',8);this.kure(0,3.6,-.05,.25,c,'altin',1.2,9);for(const q of [-1,1])this.sil(q*.5,1.4,.1,.14,.17,1.1,c,'altin',6);if(o.kalpak)this.sil(0,3.7,-.05,.26,.3,.35,c,'altin',9)}},{rx:o.saha?-.62:0,y:o.saha?.9:0});
      for(const q of [-1,1])this.sil(q*.28,0,o.saha?-.75:-.75,.1,.17,1.7,c,'altin',6);const t=new T.CylinderGeometry(.1,.2,1.8,6);t.rotateX(o.saha?-.5:-.25);t.translate(0,o.saha?.8:1.3,-1.35);this.ekle(t,c,'altin')},{y,s})}
  lahit(x,z,ry=0,c='#cfc4ad',s=1){return this.yer(x,z,ry,()=>{this.kutu(0,-.5,0,1.6,1.7,3,c,'tas');this.besik(0,1.2,0,1.8,.8,3.2,c,'siva')},{s})}
  mezarTasi(x,z,h=1.4,c='#d9d4c8',ry=0,ad='siva'){return this.yer(x,z,ry,()=>{this.kutu(0,-.5,0,h*.34,h+.5,.16+h*.05,c,ad);this.pen(0,h*.15,.1+h*.03,h*.22,h*.7,0,'s','#8f8674')},{rz:this.r(-.05,.05)})}
  kayaMezar(x,y,z,s=1,o={}){/* kayaya oyulmuş cephe */const c=o.c||'#d9c7a4';return this.yer(x,z,o.ry||0,()=>{this.kutu(0,-.3,-.3,6.4,8.4,.5,'#5b4b39','kaya');if(o.tip==='ev'){for(let i=0;i<3;i++)for(let j=0;j<2;j++){this.kutu(-1.6+i*1.6,.3+j*2.6,.1,1.2,2.1,.2,j?c:'#43372a','siva')}for(let j=0;j<3;j++)this.kutu(0,j*2.6,.35,5.6,.35,.8,c,'ahsap');for(const q of [-2.5,-.8,.8,2.5])this.kutu(q,0,.3,.35,5.4,.6,c,'ahsap');this.kutu(0,5.5,.4,6.2,.7,1.2,c,'siva')}
      else{this.kutu(0,0,0,5.6,5.6,.3,c,'kaya');this.kutu(0,0,.18,1.5,3.6,.1,'#2c231b','siva');for(const q of (o.tip==='pontus'?[]:[-1,1]))this.sutun(q*1.35,0,.9,5.2,.34,c);for(const q of [-1,1])this.kutu(q*2.6,0,.6,.6,5.2,1.3,c,'siva');this.kutu(0,5.2,.6,6.2,.7,1.8,c,'siva');if(o.tip!=='pontus')this.besik(0,5.9,.6,6.4,1.7,1.8,c,'siva')}},{y,s})}
  /* ---- deniz ---- */
  tekne(x,z,ry=0,s=1,c='#f3efe6'){return this.yer(x,z,ry,()=>{const h=new T.Shape();h.moveTo(-3,0);h.quadraticCurveTo(-3,1.1,0,1.1);h.quadraticCurveTo(2.6,1,4,0);h.quadraticCurveTo(2.6,-1,0,-1.1);h.quadraticCurveTo(-3,-1.1,-3,0);const g=new T.ExtrudeGeometry(h,{depth:.9,bevelEnabled:false});g.rotateX(-PI/2);g.translate(0,-.2,0);this.ekle(g,c,'ahsap');this.kutu(-.6,.7,0,2.2,1,1.4,'#d94f3a','siva');this.kutu(-.6,1.7,0,2.8,.15,1.8,'#fff','siva')},{y:(this.deniz??0)+.05,s})}
  bayrak(x,y,z,h=8,s=1){this.sil(x,y,z,.09*s,.06*s,h,'#ddd','altin',6);this.yer(x,z,.5,()=>{this.kutu(1.3*s,h-1.8*s,0,2.6*s,1.7*s,.05,'#d6182b','siva');for(const q of [-1,1]){const g=new T.TorusGeometry(.38*s,.11*s,4,16,TAU*.76);g.rotateZ(.75);g.translate(1*s,h-.95*s,q*.04);this.ekle(g,'#fff','siva');this.kure(1.62*s,h-.95*s,q*.03,.17*s,'#fff','siva',1,5)}},{y});return this}

  /* ---- sahneyi örgülere çevir ---- */
  bitir(){const G=new T.Group();for(const ad in this.b){const B=this.b[ad],g=new T.BufferGeometry(),n=B.p.length/3;
      /* tabana doğru hafif koyulaştırma: yapı zemine otursun */
      g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(B.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(B.u,2));g.setAttribute('color',new T.Float32BufferAttribute(B.c,3));
      const m=new T.Mesh(g,mat(ad));m.name=ad;m.castShadow=ad!=='su'&&ad!=='cam';m.receiveShadow=ad!=='isik';G.add(m)}
    this.ucgen=Object.values(this.b).reduce((a,b)=>a+b.p.length/9,0);this.b={};G.add(this.araziOrgu());return G}
  araziOrgu(){const N=170,E=1300,p=new Float32Array(N*N*3),c=new Float32Array(N*N*3),u=new Float32Array(N*N*2),ix=[],L=this.R*1.25;
    const q=i=>{const t=i/(N-1)*2-1,a=Math.abs(t),v=a<.72?a/.72*L:L+Math.pow((a-.72)/.28,2.4)*(E-L);return Math.sign(t)*v};
    const A=new T.Color(),B=new T.Color(),K=new T.Color(this.kayaRenk||'#a3947b'),S=new T.Color('#e2cf9f'),D=new T.Color('#4d7f86');const [r1,r2]=Array.isArray(this.renk)?this.renk:RENK[this.renk];A.set(r1);B.set(r2);const w=new T.Color();
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=q(i),z=q(j),k=j*N+i;let y=this.h(x,z);const d=Math.hypot(x,z);
      if(!this.duz&&d>this.R*1.6&&!(this.deniz!==null&&y<this.deniz+.4))y+=sm(this.R*1.6,E*.7,d)*fbm(x*.004+9,z*.004)*(this.ufuk??120);
      p[k*3]=x;p[k*3+1]=y;p[k*3+2]=z;u[k*2]=x/47;u[k*2+1]=z/47;const e=1.2,sl=Math.hypot(this.h(x+e,z)-this.h(x-e,z),this.h(x,z+e)-this.h(x,z-e))/(2*e);
      w.copy(A).lerp(B,fbm(x*.05,z*.05));w.lerp(K,sm(.55,1.2,sl));if(this.deniz!==null){w.lerp(S,1-sm(.2,1.6,y-this.deniz));w.lerp(D,sm(0,4,this.deniz-y))}if(this.kar&&y>this.kar)w.lerp(new T.Color('#f4f7f8'),sm(this.kar,this.kar+8,y));if(this.boya)this.boya(w,x,z,y);
      const f=.93+hash(i,j)*.14;c[k*3]=w.r*f;c[k*3+1]=w.g*f;c[k*3+2]=w.b*f;if(i<N-1&&j<N-1)ix.push(k,k+N,k+1,k+1,k+N,k+N+1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('uv',new T.BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
    const m=new T.Mesh(g,mat('zemin'));m.receiveShadow=true;m.name='arazi';const W=new T.Group();W.add(m);
    if(this.deniz!==null){const s=new T.Mesh(new T.PlaneGeometry(2600,2600),mat('deniz_'));s.rotation.x=-PI/2;s.position.y=this.deniz;s.receiveShadow=true;s.name='deniz';W.add(s)}return W}
}
/* deniz malzemesi: hareketli dalga normalleri */
matCache.duz=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1});matCache.duz.name='duz';
matCache.deniz_=(()=>{const m=new T.MeshStandardMaterial({color:'#2f7f96',roughness:.16,metalness:.1,transparent:true,opacity:.88});m.userData.t={value:0};
  m.onBeforeCompile=s=>{s.uniforms.uT=m.userData.t;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float uT;').replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
     {float d=1./(1.+length(vViewPosition)*.012);vec2 q=vW.xz;vec2 w=vec2(cos(q.x*.55+uT*1.1)+.7*cos(q.x*.9+q.y*.7-uT*1.4)+.5*cos(q.x*2.3-q.y*1.1+uT*2.),cos(q.y*.6-uT*.9)+.7*cos(q.y*1.05-q.x*.5+uT*1.2)+.5*cos(q.y*2.1+q.x*1.4-uT*1.9))*.09*d;
     vec3 nw=normalize(vec3(w.x,1.,w.y));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`)};return m})();
/* ---- "Eskiden" görünümü: yıkık parçaların sağlam halleri ----
   k.eski=true iken harabe parçaları ayakta kurulur. Çevre (ağaç, insan) değişmesin diye
   önce asıl parça boşa çalıştırılıp rastgele sayı sırası korunur. */
{const P=Kit.prototype,YENI={
  tapinak(x,z,ry,o){return this.tapinak(x,z,ry,{...o,cati:true,temiz:true,dolu:1,sec:null})},
  sutunlu(x,z,ry,n,a,g,o={}){this.sutunlu(x,z,ry,n,a,g,{...o,dolu:1});return this.yer(x,z,ry,()=>{const L=(n-1)*a,h=(o.h||6)+.8;for(const s of [-1,1]){this.kutu(s*(g/2+1.4),h,0,3.6,.35,L+a*.6,'#b9623f','kiremit')}})},
  duvarKalinti(x,z,w,d,c='#cdbf9f',h=1.4,ry=0){const dz=this.duzDam,bu=w>24||d>24,H=bu?Math.max(5,h*1.3):Math.max(3.4,Math.min(7,h*1.8+Math.min(w,d)*.12)),S=dz?c:'#e6d6b8';return this.yer(x,z,ry,()=>{
    for(const [a,b,e,f] of [[0,-d/2,w,.6],[-w/2,0,.6,d],[w/2,0,.6,d]])this.kutu(a,-1,b,e,1+H,f,S,dz?'siva':'tas');this.pano(0,0,d/2,w,H,.6,[{x:0,y:0,w:Math.min(3,w*.3),h:Math.min(H*.7,3.4),t:'d'}],S,dz?'siva':'tas');
    if(!bu){if(dz){this.kutu(0,H-.1,0,w+.5,.4,d+.5,'#a98a62','siva');for(const s of [-1,1]){this.kutu(s*w/2,H+.3,0,.35,.5,d+.4,S,'siva');this.kutu(0,H+.3,s*d/2,w+.4,.5,.35,S,'siva')}this.kutu(w*.2,H+.3,-d*.15,1.3,.12,1.3,'#4a3526','siva');for(const s of [-.4,.4])this.kutu(w*.2+s,H+.2,-d*.15+.5,.1,1.4,.1,'#6a4c34','siva')}
      else this.besik(0,H,0,w+1,Math.min(w,d)*.24,d+1)}})},
  harabe(){return this},tambur(){return this},
  sur(Q,o={}){return this.sur(Q,{...o,yikik:0,mz:1,h:(o.h||7)*1.06})}};
 for(const ad in YENI){const asil=P[ad];P[ad]=function(...a){if(this._ic)return this._bos&&(ad==='harabe'||ad==='tambur')?this:asil.apply(this,a);if(!this.eski)return asil.apply(this,a);
   const b=this.b,n=[this.floors.length,this.fn.length,this.isiklar.length,this.ic.length],s0=this.s,eg=this.ANC;this.b={};this.ANC=null;this._ic=1;this.eski=false;asil.apply(this,a);const s1=this.s;this.b=b;this.floors.length=n[0];this.fn.length=n[1];this.isiklar.length=n[2];this.ic.length=n[3];this.s=s0;this.ANC=eg;this._bos=1;YENI[ad].apply(this,a);this._bos=0;this._ic=0;this.eski=true;this.s=s1;return this}}
 const st=P.sutun;P.sutun=function(x,y,z,h,r,c,o={}){return st.call(this,x,y,z,h,r,c,this.eski||this._bos?{...o,kirik:0}:o)}}
/* bos: parçayı görünmeden çalıştırır (rastgele sıra korunur). ek: sırayı bozmadan ek parça kurar */
Kit.prototype.bos=function(f){const b=this.b,n=[this.floors.length,this.fn.length],e=this.eski,A=this.ANC;this.b={};this.ANC=null;this.eski=false;f();this.b=b;this.floors.length=n[0];this.fn.length=n[1];this.eski=e;this.ANC=A;return this};
Kit.prototype.ek=function(f){const s=this.s;f();this.s=s;return this};
/* ---- bilgi işaretleri için parçaların yerini kaydet ---- */
{const P=Kit.prototype;for(const ad of ['kubbe','minare','tapinak','sutunlu','tiyatro','sur','kule','cami','avlu','sadirvan','tackapi','medrese','kumbet','ev','bina','kopru','kaya','heykel','aslan','at','lahit','mezarTasi','kayaMezar','tekne','bayrak','havuz','duvarKalinti','pano','kutu','sutun','sil']){const asil=P[ad];P[ad]=function(...a){if(!this.ANC)return asil.apply(this,a);const n={};for(const q in this.b)n[q]=this.b[q].p.length;const r=asil.apply(this,a);if(!this.ANC)return r;
   let A=[1e9,1e9,1e9],B=[-1e9,-1e9,-1e9];for(const q in this.b){const p=this.b[q].p;for(let i=n[q]||0;i<p.length;i+=3)for(let j=0;j<3;j++){const v=p[i+j];if(v<A[j])A[j]=v;if(v>B[j])B[j]=v}}if(B[0]>A[0]){const m=[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2],b=(B[0]-A[0])*(B[2]-A[2])+(B[1]-A[1])*8;(this.ANC[ad]=this.ANC[ad]||[]).push({A,B,m,b})}return r}}}
window.Kit=Kit;window.KIT={mat,fbm,tepe,sm,lerp,clamp,n2,PI,TAU,deniz:matCache.deniz_};window.SAHNE={};
})();
