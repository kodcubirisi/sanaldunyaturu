/* Konuşan karakter: basit, hareketli 3B figür. Konuşurken el, baş ve ağız oynar. */
(function(){const T=THREE,PI=Math.PI;
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
window.karakterKur=q=>{const k=q.k,g=new T.Group(),ten=q.s==='k'?'#e3b48d':'#d6a37a',mt=M(ten),mk=M(k.kaftan,{side:T.DoubleSide}),ms=M(k.kusak);
 const ekle=(geo,m,x=0,y=0,z=0,p=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};const sil=(a,b,h,s=18)=>new T.CylinderGeometry(a,b,h,s),kure=(r,s=20)=>new T.SphereGeometry(r,s,Math.round(s*.7));
 const kisa=k.post||k.zirh||k.bot;
 /* gövde */const L=(p,m)=>ekle(new T.LatheGeometry(p.map(a=>new T.Vector2(a[0],a[1])),28),m);
 if(kisa){for(const s of [-1,1]){ekle(sil(.085,.075,.8),M(k.bot?'#6b5b3f':k.zirh?ten:'#7a5638'),s*.11,.42);ekle(new T.BoxGeometry(.13,.1,.27),M('#3a2a1e'),s*.11,.05,.04)}L([[.0,.62],[.3,.6],[.27,.8],[.22,1],[.25,1.25],[.21,1.42],[.08,1.5]],mk);if(k.zirh){L([[.232,1],[.262,1.24],[.225,1.4]],M('#b9853f',{metalness:.65,roughness:.35}));for(let i=0;i<9;i++){const a=i/9*PI*2;ekle(new T.BoxGeometry(.1,.3,.025),M('#8a5a2c'),Math.sin(a)*.27,.72,Math.cos(a)*.27).rotation.y=a}}}
 else L([[.0,.03],[.36,.02],[.33,.3],[.27,.7],[.21,.98],[.25,1.24],[.215,1.41],[.08,1.5]],mk);
 ekle(new T.TorusGeometry(.215,.035,8,26),ms,0,1,0).rotation.x=PI/2;
 if(k.onluk&&!kisa){const o=ekle(new T.CylinderGeometry(.262,.352,.78,14,1,true,-.65,1.3),M(k.onluk,{side:T.DoubleSide}),0,.56,.012)}
 if(k.hirka||k.yelek){const c=M(k.hirka||k.yelek,{side:T.DoubleSide});const o=ekle(new T.LatheGeometry([[.385,k.hirka?.12:.9],[.26,1],[.275,1.25],[.235,1.42],[.1,1.5]].map(a=>new T.Vector2(...a)),26,.5,PI*2-1),c)}
 if(k.sal){const o=ekle(new T.TorusGeometry(.235,.055,8,24),M(k.sal),0,1.27,0);o.rotation.set(PI/2,.5,0);ekle(new T.BoxGeometry(.13,.6,.04),M(k.sal),.17,.97,.21).rotation.z=.12}
 if(!kisa&&!k.onluk){ekle(new T.BoxGeometry(.03,.9,.012),ms,0,.52,.292).rotation.x=-.12}
 /* kollar */const kol=s=>{const o=new T.Group();o.position.set(s*.25,1.38,0);g.add(o);ekle(sil(.072,.085,.36,12),mk,0,-.17,0,o);ekle(kure(.075,12),mk,0,0,0,o);const d=new T.Group();d.position.y=-.34;o.add(d);ekle(sil(.08,kisa?.06:.11,.28,12),kisa&&k.post?mt:mk,0,-.12,0,d);ekle(kure(.06,12),mt,0,-.3,0,d);o.rotation.z=s*.16;d.rotation.x=-.5;return{o,d}};const sol=kol(-1),sag=kol(1);
 /* baş */const b=new T.Group();b.position.y=1.5;g.add(b);ekle(sil(.07,.08,.14,12),mt,0,.02,0,b);const kf=ekle(kure(.155,26),mt,0,.2,0,b);kf.scale.set(.93,1.14,1);
 const siy=M('#241a14'),bey=M('#fbfaf6'),sac=M(k.sakal&&k.bas!=='migfer'?k.sakal:'#3a281c');for(const s of [-1,1]){const e=ekle(kure(.026,10),bey,s*.055,.225,.134,b);e.scale.z=.5;ekle(kure(.013,8),siy,s*.055,.225,.148,b);const o=ekle(new T.BoxGeometry(.055,.012,.015),k.sakal?sac:siy,s*.055,.268,.146,b);o.rotation.z=-s*.12;const kl=ekle(kure(.028,8),mt,s*.146,.2,0,b);kl.scale.x=.5}
 const bur=ekle(new T.ConeGeometry(.022,.07,8),mt,0,.19,.162,b);bur.rotation.x=.35;const ag=ekle(kure(.03,12),M('#8a3a35'),0,.123,.142,b);ag.scale.set(1,.3,.5);
 if(k.sakal){const s=ekle(kure(.135,18),sac,0,.095,.035,b);s.scale.set(.92,.85,.9);const u=ekle(new T.ConeGeometry(.095,.2,14),sac,0,.0,.075,b);u.rotation.x=PI-.12;const by=ekle(sil(.014,.014,.12,8),sac,0,.152,.153,b);by.rotation.z=PI/2;ag.position.set(0,.118,.163)}
 const yari=(r,y,m,sy=1,a=PI*.55)=>{const o=ekle(new T.SphereGeometry(r,24,12,0,PI*2,0,a),m,0,y,-.008,b);o.scale.y=sy;return o};
 ({sarik(){for(let i=0;i<4;i++){const o=ekle(new T.TorusGeometry(.135-i*.012,.052,10,26),bey,0,.3+i*.045,-.01,b);o.rotation.set(PI/2+(i%2?.12:-.12),(i%2?.1:-.1),0)}const o=ekle(sil(.09,.12,.16),ms,0,.46,-.01,b)},
 yazma(){const m=M(k.ortu||k.kusak,{side:T.DoubleSide});const o=yari(.185,.2,m,1.12,PI*.62);o.rotation.x=-.62;const p=ekle(new T.ConeGeometry(.2,.36,18,1,true),m,0,.02,-.075,b);p.scale.z=.7},
 topuz(){const m=M('#4a2d1c');const o=yari(.17,.2,m,1.12,PI*.56);o.rotation.x=-.6;ekle(kure(.075,14),m,0,.3,-.19,b);const t=ekle(new T.TorusGeometry(.158,.012,8,26),M('#d9b04a',{metalness:.6,roughness:.4}),0,.3,-.01,b);t.rotation.x=PI/2-.5},
 migfer(){const m=M('#b9853f',{metalness:.7,roughness:.35});const o=yari(.182,.2,m,1.15,PI*.56);o.rotation.x=-.3;const c=ekle(new T.TorusGeometry(.17,.04,8,20,PI*1.05),M('#a5312a'),0,.24,-.02,b);c.rotation.set(0,PI/2,0)},
 kel(){const t=ekle(new T.TorusGeometry(.135,.035,8,20,PI*1.1),sac,0,.2,-.03,b);t.rotation.set(PI/2,0,PI*.95)},
 sac(){const m=M('#2f2018');const o=yari(.175,.2,m,1.14,PI*.6);o.rotation.x=-.62;const p=ekle(sil(.13,.1,.3,14),m,0,.06,-.09,b)},
 hitit(){const o=ekle(sil(.13,.165,.15,20),ms,0,.36,-.01,b);yari(.13,.43,ms,.6)},
 sikke(){ekle(sil(.105,.155,.36,22),M('#b58a55'),0,.46,-.01,b);const o=yari(.105,.64,M('#b58a55'),.5)},
 tac(){const m=M('#e0b84a',{metalness:.7,roughness:.3}),o=ekle(sil(.17,.16,.12,24,1,true),m,0,.33,-.005,b);for(let i=0;i<10;i++){const a=i/10*PI*2;ekle(new T.ConeGeometry(.025,.11,6),m,Math.sin(a)*.165,.43,Math.cos(a)*.165,b)}yari(.155,.24,M('#2f2018'),1.1)},
 kabalak(){const m=M('#7d7350');yari(.178,.25,m,.95);const o=ekle(new T.TorusGeometry(.168,.03,8,26),m,0,.28,0,b);o.rotation.x=PI/2},
 fes(){ekle(sil(.12,.15,.2,22),M('#a3241d'),0,.4,-.01,b);ekle(sil(.006,.006,.16,5),siy,.1,.44,-.08,b)},
 takke(){yari(.168,.24,M('#e9e0cc'),1.05,PI*.45)}})[k.bas]();
 g.userData={ad:q.ad};let f=0;
 g.adim=(t,konus)=>{f+=((konus?1:0)-f)*.12;const s=Math.sin;g.children[0]&&0;b.rotation.set(s(t*1.1)*.03+f*s(t*3.1)*.05,s(t*.6)*.12+f*s(t*1.7)*.12,s(t*.9)*.02);ag.scale.y=.28+f*Math.max(0,s(t*13)*.5+s(t*7.7)*.45+.35)*.95;
  sag.o.rotation.x=-.08-f*(.62+s(t*2.3)*.34);sag.o.rotation.z=.16+f*(.12+s(t*1.6)*.14);sag.d.rotation.x=-.5-f*(.72+s(t*3.3)*.28);sol.o.rotation.x=-.08-f*(.3+s(t*1.9+2)*.25);sol.d.rotation.x=-.5-f*(.55+s(t*2.6+1)*.25);g.scale.y=1+s(t*1.8)*.004};return g};
})();
