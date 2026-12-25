/* Shared by the journey page and the craft pages: painting helpers, sound, top bar, about page. */
window.LN=(()=>{
const TAU=Math.PI*2,REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i);
let sd=7;const seed=s=>{sd=s},rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+rnd()*(b-a),pick=a=>a[rnd()*a.length|0];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=x=>x<.5?2*x*x:1-(2-2*x)**2/2,mix=(a,b,t)=>a+(b-a)*t;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,t)=>{a=rgb(a);b=rgb(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t))).join()})`};
function blob(p,closed=true){const q=new Path2D(),n=p.length,g=i=>closed?p[(i+n)%n]:p[cl(i,0,n-1)];q.moveTo(...p[0]);
 for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);q.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(closed)q.closePath();return q}
function leaf(x0,y0,cx,cy,x1,y1,w){const L=[],R=[];for(let i=0;i<=10;i++){const u=i/10,v=1-u,x=v*v*x0+2*u*v*cx+u*u*x1,y=v*v*y0+2*u*v*cy+u*u*y1;let dx=2*v*(cx-x0)+2*u*(x1-cx),dy=2*v*(cy-y0)+2*u*(y1-cy);const d=Math.hypot(dx,dy)||1,s=w*Math.sin(Math.PI*u**.9);L.push([x-dy/d*s,y+dx/d*s]);R.unshift([x+dy/d*s,y-dx/d*s])}
 const q=new Path2D();L.concat(R).forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.closePath();return q}
function brush(g,x,y,l,a,w,col,al){g.strokeStyle=col;const n=Math.max(3,w/2.2|0);g.lineCap='round';const ca=Math.cos(a),sa=Math.sin(a);
 for(let i=0;i<n;i++){const o=(i/(n-1)-.5)*w,j=rr(-.12,.12)*l;g.globalAlpha=al*rr(.4,1);g.lineWidth=w/n*rr(.9,1.9);g.beginPath();g.moveTo(x-ca*l/2-sa*o+j*ca,y-sa*l/2+ca*o+j*sa);g.quadraticCurveTo(x-sa*(o+l*.05),y+ca*(o+l*.05),x+ca*l/2-sa*o+j,y+sa*l/2+ca*o);g.stroke()}g.globalAlpha=1}
const wash=(g,x,y,w,h,cols,n,len,bw,al=.45,sl=.1)=>{for(let i=0;i<n;i++)brush(g,rr(x,x+w),rr(y,y+h),rr(...len),rr(-sl,sl),rr(...bw),pick(cols),al)};
const ell=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.abs(a),Math.abs(b),0,0,TAU);g.fill()};
/* painted bits used in several places */
function palm(g,x,y,h,lean=12,kind='dua'){const tx=x+lean,ty=y-h;g.lineCap='round';g.strokeStyle='#8b6a3a';g.lineWidth=Math.max(2,h*.045);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+lean*.2,y-h*.5,tx,ty);g.stroke();
 if(kind=='thotnot'){for(let i=0;i<17;i++){const a=i/17*TAU,r=h*.24;g.fillStyle=pick(['#5f7f3c','#748f45','#4f7038']);g.fill(leaf(tx,ty,tx+Math.cos(a)*r*.5,ty+Math.sin(a)*r*.5,tx+Math.cos(a)*r*rr(.85,1.05),ty+Math.sin(a)*r*.86,h*.035))}for(let i=0;i<4;i++)ell(g,tx+rr(-h*.08,h*.08),ty+h*rr(.05,.13),h*.035,h*.037,'#5a3a3a')}
 else for(let i=0;i<9;i++){const a=-Math.PI+i/8*Math.PI*1.0+rr(-.12,.12),r=h*rr(.32,.42);g.fillStyle=pick(['#6f9145','#87a24f','#5b7d3c']);g.fill(leaf(tx,ty,tx+Math.cos(a)*r*.6,ty+Math.sin(a)*r*.75,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.35+h*.09,h*.03))}}
function sampan(g,x,y,s,f=1){g.save();g.translate(x,y);g.scale(s*f,s);g.fillStyle='#6b4a26';g.fill(blob([[-34,-4],[-20,0],[20,0],[36,-7],[24,7],[-22,7]]));g.fillStyle='#8f6b3a';g.fillRect(-10,-9,18,8);g.strokeStyle='#4f3720';g.lineWidth=1.6;g.beginPath();g.moveTo(22,-2);g.lineTo(22,-22);g.stroke();g.fillStyle='#d9b873';g.beginPath();g.moveTo(14,-20);g.lineTo(22,-27);g.lineTo(30,-20);g.fill();g.restore()}
function sun(g,x,y,r){const q=g.createRadialGradient(x,y,0,x,y,r*5.5);q.addColorStop(0,'#fffbe2');q.addColorStop(.2,'#fff3bbcc');q.addColorStop(1,'#ffe9a000');g.fillStyle=q;g.fillRect(x-r*6,y-r*6,r*12,r*12);ell(g,x,y,r,r,'#fffdee')}
const SKY=['#a9cdb9','#bfd8bd','#d5e0b8','#e9dfae','#f0d795'],SKY2=['#f7d98d','#f4c676','#fae9b8','#f6e4b0'];
/* sound */
let AC,master,mute=false,ng,P=[];
function audio(){if(AC){if(!paused)AC.resume?.();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}master=AC.createGain();master.gain.value=mute?0:.8;master.connect(AC.destination);const sr=AC.sampleRate;
 P=[293.7,329.6,392,440,493.9,587.3,659.3].map(f=>{const n=sr*2|0,b=AC.createBuffer(1,n,sr),d=b.getChannelData(0),N=Math.round(sr/f),r=new Float32Array(N).map(()=>Math.random()*2-1);for(let i=0,j=0;i<n;i++){d[i]=r[j]*Math.min(1,i/80);const k=(j+1)%N;r[j]=(r[j]+r[k])*.4985;j=k}return b});
 const nb=AC.createBuffer(1,sr*2,sr),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=nb;s.loop=true;f.type='bandpass';f.frequency.value=700;f.Q.value=.6;ng=AC.createGain();ng.gain.value=0;s.connect(f).connect(ng).connect(master);s.start()}
function pluck(i,v=.2,d=0){if(!AC||!P[i])return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=P[i];g.gain.value=v;s.connect(g).connect(master);s.start(AC.currentTime+d)}
/* a light tap in the hand, only inside the iPhone app */
let bz=0;const buzz=k=>{const h=window.webkit?.messageHandlers?.rung,n=performance.now();if(h&&n-bz>70){bz=n;try{h.postMessage(k)}catch(e){}}};
function knock(f=170,v=.4){if(v>=.3)buzz(v>=.5?'v':'l');else if(v>=.13)buzz('n');if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.frequency.setValueAtTime(f*1.6,n);o.frequency.exponentialRampToValueAtTime(f,n+.05);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+.16);o.connect(g).connect(master);o.start();o.stop(n+.2)}
/* bronze gong: a stack of slightly inharmonic partials; the low ones ring longest */
function gong(f,v=.3,d=0){if(!d&&v>=.35)buzz('g');if(!AC)return;const n=AC.currentTime+d,o=AC.createGain();o.gain.value=v*.6;o.connect(master);[[1,.9,2.8],[1.003,.35,2.6],[1.52,.42,1.9],[2.03,.5,1.5],[2.74,.24,.9],[3.38,.15,.6],[4.6,.08,.3]].forEach(([k,a,t])=>{const s=AC.createOscillator(),g=AC.createGain();s.frequency.setValueAtTime(f*k*1.006,n);s.frequency.exponentialRampToValueAtTime(f*k,n+.12);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(a,n+.008);g.gain.exponentialRampToValueAtTime(.0008,n+t);s.connect(g).connect(o);s.start(n);s.stop(n+t+.05)})}
let phr;const MY=(location.pathname.match(/([a-z-]+)\.html/)||[])[1];
/* every village plays in the manner of its own region (nhac.js); pages without one keep the soft plucked notes */
function ambient(){if(phr)return;let at=2;const own=window.NHAC?.V[MY],quiet=()=>document.hidden||mute||paused||LN.still?.()||!AC||AC.state!='running';
 if(own){const go=()=>{let w=1.2;if(!quiet()){NHAC.init(AC,master);w=NHAC.phrase(MY)+2.4+Math.random()*3.6}phr=setTimeout(go,w*1000)},env=()=>{if(!quiet()){NHAC.init(AC,master);NHAC.around(MY)}setTimeout(env,5200+Math.random()*5200)};phr=setTimeout(go,500);setTimeout(env,1800);return}
 const go=()=>{if(!quiet()){let d=0;for(let i=0,n=2+Math.random()*3|0;i<n;i++){at=cl(at+(Math.random()*3|0)-1,0,6);pluck(at,.08,d);d+=[.28,.42,.56][Math.random()*3|0]}}phr=setTimeout(go,3000+Math.random()*2600)};phr=setTimeout(go,900)}
const hiss=v=>{if(ng)ng.gain.value+=(v-ng.gain.value)*.2};
const chime=()=>[0,2,3,5,6].forEach((n,i)=>pluck(n,.2,i*.14));
/* language: Vietnamese and English in the code, the rest looked up by the English text in tr.js */
const LG={vi:'Tiếng Việt',en:'English',ja:'日本語',ko:'한국어',fr:'Français',de:'Deutsch'},store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));const s=v===null?null:JSON.stringify(v);if(s===localStorage.getItem(k))return;s===null?localStorage.removeItem(k):localStorage.setItem(k,s);if(SYNC.test(k)&&!(k=='ln_done'&&s=='[]'))stamp(k,s)}catch(e){return null}};
/* progress (never language or sound) also goes to the player's own iCloud, inside the iPhone app only.
   Every saved value carries the time it was written; the newer one wins, and finished villages are added together. */
const SYNC=/^(ln_done|ln_cur|ln_s_[a-z-]+|langnghe1)$/,tm=()=>{try{return JSON.parse(localStorage.getItem('ln_t'))||{}}catch(e){return{}}};
function stamp(k,s){const t=tm();t[k]=Date.now();localStorage.setItem('ln_t',JSON.stringify(t));try{window.webkit?.messageHandlers?.luu?.postMessage({[k]:JSON.stringify({t:t[k],v:s})})}catch(e){}}
function merge(m){let n=0;const t=tm(),up=[];for(const k in m||{}){if(!SYNC.test(k))continue;let c;try{c=JSON.parse(m[k])}catch(e){continue}if(!c||typeof c.t!='number'||c.v!==null&&typeof c.v!='string')continue;
  if(k=='ln_done'){let a,b;try{a=JSON.parse(localStorage.getItem(k))||[];b=JSON.parse(c.v)||[]}catch(e){continue}if(!Array.isArray(a)||!Array.isArray(b))continue;const u=[...new Set([...a,...b])].filter(x=>typeof x=='string');if(u.length>a.length){localStorage.setItem(k,JSON.stringify(u));n++}if(u.length>b.length)up.push([k,JSON.stringify(u)]);continue}
  if(c.t>(t[k]||0)){if(c.v===null)localStorage.removeItem(k);else{try{JSON.parse(c.v)}catch(e){continue}localStorage.setItem(k,c.v)}t[k]=c.t;n++}}
 localStorage.setItem('ln_t',JSON.stringify(t));for(const[k,s]of up)stamp(k,s);return n}
try{if(window.LNMAY)merge(window.LNMAY)}catch(e){}
let lang=(location.hash.match(/^#(vi|en|ja|ko|fr|de)/)||[])[1]||store('ln_lang')||(window.LNLANG?[window.LNLANG]:navigator.languages||[navigator.language||'vi']).map(x=>x.slice(0,2).toLowerCase()).find(x=>LG[x])||'en';if(!LG[lang])lang='en';
const miss=new Set(),setLang=l=>{lang=l;document.documentElement.lang=l;store('ln_lang',l)};document.documentElement.lang=lang;
const tr=(en,l=lang)=>{if(l=='en')return en;const x=window.TR?.[l]?.[en];if(x==null)miss.add(en);return x??en};
const L=(vi,en,...a)=>{let x=lang=='vi'?vi:Array.isArray(en)?en.map(e=>tr(e)):tr(en);return a.length?x.replace(/\{(\d)\}/g,(_,i)=>a[i]):x};
const tell=(k,x)=>{try{parent.postMessage({ln:k,...x},'*')}catch(e){}};
mute=!!store('ln_mute');
/* language list in the game's own look, in place of the phone's grey menu. The <select> stays underneath and keeps the value. */
function dress(sel){const b=document.createElement('button');b.type='button';b.className='lgb';sel.classList.add('lgn');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');sel.after(b);const show=()=>{b.innerHTML=`<span>${LG[sel.value]||''}</span><svg width="13" height="9" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg>`;b.setAttribute('aria-label',L('Ngôn ngữ','Language')+': '+LG[sel.value])};show();
 b.onclick=e=>{e.preventDefault();const z=document.createElement('div');z.id='lgs';z.innerHTML=`<div class="card" role="dialog" aria-modal="true"><h2>${L('Ngôn ngữ','Language')}</h2><div>${Object.entries(LG).map(([k,v])=>`<button type="button" lang="${k}" data-l="${k}"${k==sel.value?' class="on" aria-current="true"':''}>${v}</button>`).join('')}</div></div>`;const shut=()=>{z.remove();removeEventListener('keydown',esc,true);b.focus({preventScroll:true})},esc=e=>{if(e.key=='Escape'){e.stopPropagation();shut()}};addEventListener('keydown',esc,true);z.onclick=e=>{const k=e.target.dataset?.l;if(e.target==z||k==sel.value)shut();else if(k){knock(260,.2);shut();sel.value=k;sel.dispatchEvent(new Event('change'));show()}};document.body.append(z);z.querySelector('.on')?.focus({preventScroll:true})};return show}
/* pause menu shared by every craft. o: {save, restart, about, onpause(on), onmute(m)} */
let paused=false;
function pauser(o){const btn=document.createElement('button');btn.id='pb';btn.setAttribute('aria-label',L('Tạm dừng','Pause'));btn.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="3" width="4.4" height="14" rx="1.4"/><rect x="11.6" y="3" width="4.4" height="14" rx="1.4"/></svg>';$('side').append(btn);
 const z=document.createElement('div');z.id='pz';z.hidden=true;z.innerHTML=`<div class="card" role="dialog" aria-modal="true"><h2>${L('Tạm dừng','Paused')}</h2><p>${L('Game đã tự lưu trên máy này.','Your game is saved on this device.')}</p><button class="cta" id="pgo">${L('Chơi tiếp','Continue')}</button><button class="alt" id="psnd"></button><label class="alt"><span>${L('Ngôn ngữ','Language')}</span><select id="plang">${Object.entries(LG).map(([k,v])=>`<option value="${k}"${k==lang?' selected':''}>${v}</option>`).join('')}</select></label><button class="alt" id="pab">${L('Nguồn gốc nghề','About the craft')}</button><button class="alt" id="pre">${L('Làm lại từ đầu','Start over')}</button><button class="alt" id="phome">${L('Lưu và về hành trình','Save and leave')}</button></div>`;document.body.append(z);dress($('plang'));
 const snd=()=>{$('psnd').textContent=mute?L('Âm thanh: tắt','Sound: off'):L('Âm thanh: bật','Sound: on')},set=on=>{if(on==paused)return;paused=on;z.hidden=!on;if(on){o.save?.();AC?.suspend?.();snd();$('pgo').focus({preventScroll:true})}else AC?.resume?.();o.onpause?.(on)};
 btn.onclick=()=>set(true);$('pgo').onclick=()=>set(false);z.onclick=e=>{if(e.target==z)set(false)};
 $('psnd').onclick=()=>{mute=!mute;store('ln_mute',mute);if(master)master.gain.value=mute?0:.8;o.onmute?.(mute);snd()};
 $('plang').onchange=e=>{o.save?.();store('ln_lang',e.target.value);if(parent!==window)tell('lang',{lang:e.target.value});else{location.hash=e.target.value;location.reload()}};
 $('pab').onclick=o.about;$('pre').onclick=()=>{set(false);dispatchEvent(new Event('ln-restart'));o.restart()};$('phome').onclick=()=>{o.save?.();tell('back')};
 addEventListener('keydown',e=>{if(e.key=='Escape')set(!paused)});document.addEventListener('visibilitychange',()=>{if(document.hidden&&(over||o.live?.()))set(true)});addEventListener('pagehide',()=>o.save?.())}
function chrome(ab,o){const top=document.createElement('div');top.id='top';top.innerHTML='<div id="hint" role="status"></div><div id="side"></div>';document.body.append(top);
 const a=document.createElement('div');a.id='about';a.hidden=true;a.innerHTML=`<div><h2>${L('Nguồn gốc','About the craft')}</h2><h3>${ab.who[0]}</h3><p>${ab.who[1]}</p><h3>${L('Làm theo nghề thật','True to the craft')}</h3><ul>${ab.real.map(x=>`<li>${x}</li>`).join('')}</ul><h3>${L('Game làm gọn lại','Simplified for play')}</h3><ul>${ab.simple.map(x=>`<li>${x}</li>`).join('')}</ul>${window.NHAC?.note(MY)||''}<h3>${L('Nguồn đọc thêm','Read more (in Vietnamese)')}</h3>${ab.src.map(s=>`<a href="${s[0]}" target="_blank" rel="noopener">${s[1]}</a>`).join('')}<button class="cta" id="abx">${L('Đóng','Close')}</button></div>`;document.body.append(a);$('abx').onclick=()=>{a.hidden=true};
 pauser({...o,about:()=>{a.hidden=false;a.scrollTop=0}});for(const t of['pointerdown','touchend'])addEventListener(t,()=>{if(!paused){audio();ambient()}},{capture:true})}
/* while a step from buoc.js is on screen, the craft below stands still and may not write hints */
let over=false;const hint=(s,own)=>{if(over&&!own)return;if($('hint').textContent!=s)$('hint').textContent=s};
return{merge,dress,TAU,REDUCE,$,seed,rnd,rr,pick,cl,ease,mix,mk,mixc,blob,leaf,brush,wash,ell,palm,sampan,sun,SKY,SKY2,audio,pluck,knock,gong,hiss,chime,L,tr,LG,store,miss,setLang,pauser,tell,chrome,hint,getLang:()=>lang,isPaused:()=>paused||over,paused:()=>paused,over:v=>{over=v},ac:()=>AC?AC.state:"-",hush:on=>{on?AC?.suspend?.():paused||AC?.resume?.()}}})();
