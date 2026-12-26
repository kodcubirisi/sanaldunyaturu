/* Ses düzeyi ve düğme saydamlığı. Seçimler cihazda saklanır. */
(function(){const $=id=>document.getElementById(id);let duz=100,sus=false,say=45;try{const v=JSON.parse(localStorage.getItem('ttg-gorunum')||'{}');if(v.duz>=0&&v.duz<=100)duz=v.duz;sus=!!v.sus;if(v.say>=0&&v.say<=85)say=v.say}catch(e){}
const sakla=()=>{try{localStorage.setItem('ttg-gorunum',JSON.stringify({duz,sus,say}))}catch(e){}};
const HP='<path d="M4 9.500v5h3.500l5 4.500v-14l-5 4.500z"/>'.replace(/500/g,'5'),AC='<svg viewBox="0 0 24 24">'+HP+'<path d="M16 9a4.200 4.200 0 0 1 0 6M18.500 6.300a8 8 0 0 1 0 11.400"/></svg>',AZ='<svg viewBox="0 0 24 24">'+HP+'<path d="M16 9a4.200 4.200 0 0 1 0 6"/></svg>',KA='<svg viewBox="0 0 24 24">'+HP+'<path d="M16.500 9.500l5 5M21.500 9.500l-5 5"/></svg>';
function ciz(){const k=sus||!duz;for(const b of document.querySelectorAll('.sesDgm')){b.innerHTML=k?KA:duz<50?AZ:AC;b.setAttribute('aria-label',k?'Ses kapalı, ses ayarını aç':'Ses ayarını aç');b.classList.toggle('kapaliSes',k)}for(const r of document.querySelectorAll('.sesKay')){r.value=k?0:duz;r.style.setProperty('--o',(k?0:duz)+'%')}for(const b of document.querySelectorAll('.sesKapa')){b.textContent=k?'Sesi aç':'Sesi kapat';b.setAttribute('aria-pressed',k)}for(const e of document.querySelectorAll('.sesYuz'))e.textContent=k?'Kapalı':'%'+duz;
 document.documentElement.style.setProperty('--say',(100-say)/100);$('sayKay').value=say;$('sayKay').style.setProperty('--o',say/85*100+'%');$('sayYuz').textContent='%'+say}
const uygula=()=>{Ses.duzeyAyarla(duz/100,sus||!duz);sakla();ciz()};
document.querySelectorAll('.sesKay').forEach(r=>r.oninput=()=>{duz=+r.value;sus=!duz;uygula()});document.querySelectorAll('.sesKapa').forEach(b=>b.onclick=()=>{if(sus||!duz){sus=false;if(!duz)duz=60}else sus=true;uygula()});
document.querySelectorAll('.sesDgm').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=$('sesKutu'),r=b.getBoundingClientRect();if(!k.hidden){k.hidden=true;return}k.hidden=false;const w=k.offsetWidth,h=k.offsetHeight;k.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';k.style.top=(r.top>innerHeight/2?r.top-h-10:r.bottom+10)+'px'});
addEventListener('pointerdown',e=>{if(!$('sesKutu').hidden&&!e.target.closest('#sesKutu,.sesDgm'))$('sesKutu').hidden=true},true);
$('sayKay').oninput=()=>{say=+$('sayKay').value;sakla();ciz()};
/* iPhone ve iPad tarayıcısı sesin kısılmasına izin vermez; orada yalnızca kapatma çalışır */
{const t=new Audio();t.volume=.5;if(Math.abs(t.volume-.5)>.01)document.body.classList.add('sesSabit')}
uygula()})();
