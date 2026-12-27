/* Opening film, about 35 seconds: mountains are brushed onto paper, then a dry brush wipes from one craft to the next, north to south and home for Tết,
   and the sounds of the crafts become the beat. Pictures in phim/ are taken from the game itself (tools/tranh.py, tools/tranh_khau.py).
   The website plays the same film, silent and looping. */
window.LNFILM=(o)=>{
const TAU=Math.PI*2,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>x<.5?2*x*x:1-(2-2*x)**2/2,s=o.snd||{},B=.46;
/* picture, zoom from/to, focus point, length in beats, sounds [beat, function], extra */
const K=(f,v)=>()=>s.knock?.(f,v),P=(i,v=.2)=>()=>s.pluck?.(i,v),G=(f,v)=>()=>s.gong?.(f,v);
const S=[
['lanh-lan',1.05,1.16,.5,.5,4,[[0,K(80,.55)],[0,P(0)],[1,K(120,.3)],[1.5,P(2)],[2,K(80,.55)],[3,K(120,.3)],[3,P(3)]]],
['xeo-giay',1.16,1.06,.5,.46,3,[[0,K(110,.4)],[0,P(3)],[1,K(700,.08)],[1.25,K(820,.08)],[1.5,P(2)],[2,K(140,.4)],[2,P(4)]]],
['dongho-ga',1.22,1.08,.5,.36,3,[[0,K(140,.6)],[0,P(4)],[1.5,P(3)],[2,K(140,.6)],[2,P(2)]]],
['hoa-huong',1.05,1.18,.5,.4,3,[[0,K(860,.09)],[0,P(5)],[.5,K(940,.07)],[1,P(4)],[1,K(860,.09)],[2,P(6)],[2,K(150,.35)]]],
['lua-nang',1.06,1.2,.5,.42,4,[[0,K(330,.25)],[0,P(5)],[.5,K(150,.25)],[1,K(330,.25)],[1.5,P(4)],[2,K(330,.25)],[2.5,P(3)],[3,K(150,.25)],[3.5,P(5)]]],
['non-cham',1.3,1.1,.5,.62,3,[[0,P(3)],[.5,K(900,.12)],[1,P(4)],[1.5,K(900,.12)],[2,P(6)]]],
['da-net',1.08,1.24,.5,.52,3,[[0,K(1250,.2)],[0,K(420,.4)],[.5,K(1250,.16)],[1,K(1250,.2)],[1,P(2)],[2,K(1250,.2)],[2,K(420,.4)],[2.5,K(1250,.16)]]],
['thanhha-lo',1.24,1.08,.5,.6,3,[[0,K(95,.5)],[0,P(1)],[1,P(3)],[2,K(95,.5)],[2,P(4)]],'fire'],
['rot-dong',1.05,1.18,.5,.42,4,[[0,K(88,.4)],[0,P(0)],[1,P(2)],[2,P(3)],[3,G(440,.34)]],'fire'],
['ganh-muoi',1.05,1.18,.5,.56,3,[[0,K(150,.3)],[0,P(3)],[1,K(130,.3)],[1,P(5)],[2,K(150,.3)],[2,P(4)]]],
['chieng-hoi',1.05,1.2,.5,.52,5,[[0,G(220,.42)],[1,G(293.7,.36)],[2,G(329.6,.36)],[2,K(74,.5)],[3,G(440,.34)],[4,G(392,.3)],[4,K(74,.5)]],'ring'],
['cham-do',1.18,1.06,.5,.55,3,[[0,K(110,.5)],[0,P(2)],[1,P(4)],[2,K(110,.5)],[2,P(5)]],'fire'],
['son-mai',1.06,1.2,.5,.42,3,[[0,P(6)],[1,P(5)],[1.5,P(4)],[2,P(5)]]],
['chieu-det',1.16,1.06,.5,.5,3,[[0,K(105,.6)],[0,P(1)],[1,K(105,.6)],[1.5,P(3)],[2,K(105,.6)],[2,P(4)]]],
['thotnot-leo',1.05,1.2,.5,.55,3,[[0,K(150,.35)],[0,P(2)],[1,K(150,.35)],[1,P(3)],[2,K(150,.35)],[2,P(6)]]],
['nha-tet',1.05,1.2,.5,.34,5,[[0,G(220,.3)],[0,P(0)],[1,P(2)],[2,P(3)],[2,G(293.7,.2)],[3,P(5)],[4,P(6)]]],
['canh-noi',1.02,1.1,.5,.7,9,[[0,G(220,.3)],[0,P(0)],[1,P(2)],[2,P(3)],[3,P(5)],[4,P(6)],[4,G(293.7,.2)],[6,P(4,.14)],[7,P(6,.12)]],'title']];
const T0=o.loop?0:10.6;let t=T0;for(const q of S){q.at=t*B;t+=q[5];q.end=t*B}const END=t*B,WIPE=RM?.5:.62;
const host=o.host,cv=document.createElement('canvas'),g=cv.getContext('2d');cv.setAttribute('aria-hidden','true');host.prepend(cv);
let W=0,H=0,D=1,port=true,im={},raf=0,last=0,T=0,dead=false,fired=0,bits=[],capI=-1;
/* bristles of the wipe */
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,br=Array.from({length:90},()=>rnd());
const size=()=>{W=host.clientWidth;H=host.clientHeight;D=Math.min(2,devicePixelRatio||1);if(!W||!H)return;cv.width=W*D;cv.height=H*D;const p=W/H<.95;if(p!=port||!Object.keys(im).length){port=p;load()}};
let ready=0;const load=()=>{ready=0;const m={};S.forEach(q=>{const i=new Image;i.onload=()=>{ready++};i.onerror=()=>{ready++;m[q[0]]=null};i.src=`${o.base||'phim/'}${q[0]}-${port?'doc':'ngang'}.webp`;m[q[0]]=i});im=m};
function pic(q,t){const i=im[q[0]];if(!i?.naturalWidth){g.fillStyle='#e9cfa4';g.fillRect(0,0,W,H);return}const u=cl((t-q.at+.3)/(q.end-q.at+.9),0,1),z=RM?1.06:mix(q[1],q[2],u),k=Math.max(W/i.naturalWidth,H/i.naturalHeight)*z,w=i.naturalWidth*k,h=i.naturalHeight*k;g.drawImage(i,cl(W/2-w*q[3],W-w,0),cl(H*.5-h*q[4],H-h,0),w,h)}
/* the first picture: a sun and four ridges, each swept on by the brush */
const RID=[['#c9d8c6',.6,.075,2.3,.4],['#9dbfae',.67,.085,3.1,2.1],['#6f9d8f',.75,.07,2.6,4.2],['#47756b',.84,.055,3.7,1.2]];
function ridges(t){g.globalAlpha=RM?1:ease(cl((t-.3)/1.2,0,1));g.fillStyle='#fdf3cf';g.beginPath();g.arc(W*.74,H*.53,Math.min(W,H)*.075,0,TAU);g.fill();g.globalAlpha=1;
 RID.forEach(([c,y,a,f,o],k)=>{const u=RM?1:ease(cl((t-.35-k*.75)/1.7,0,1));if(u<=0)return;g.save();g.clip(wipe(u)[0]);const top=x=>H*(y-a*(.5+.5*Math.sin(x*f*2+o))-a*.45*Math.sin(x*f*4.7+o*2));g.fillStyle=c;g.beginPath();g.moveTo(-9,H+9);for(let i=0;i<=60;i++)g.lineTo(W*i/60,top(i/60));g.lineTo(W+9,H+9);g.fill();
  sd=31+k*7;g.lineCap='round';for(let i=0;i<26;i++){const x=rnd(),yy=top(x)+H*(.02+rnd()*.13),l=W*(.05+rnd()*.12);g.globalAlpha=.16;g.strokeStyle=i%2?'#fff6dd':'#24483f';g.lineWidth=5+rnd()*9;g.beginPath();g.moveTo(x*W-l,yy+4);g.quadraticCurveTo(x*W,yy-5,x*W+l,yy+3);g.stroke()}g.restore()})}
function wipe(u){/* everything left of a dry-brush edge */const n=br.length,X=mix(-W*.25,W*1.3,u),p=new Path2D();p.moveTo(-9,-9);p.lineTo(X,-9);for(let i=0;i<=n;i++){const y=i/n*H,k=X-(y/H-.5)*W*.22+(br[i%n]-.5)*W*.13+Math.sin(i*.35)*W*.025;p.lineTo(k,y);p.lineTo(k-(i%3)*W*.012,y+H/n*.6)}p.lineTo(-9,H+9);p.closePath();return[p,X]}
function paper(){g.fillStyle='#f4e6c6';g.fillRect(0,0,W,H);g.lineCap='round';sd=5;for(let i=0;i<70;i++){g.globalAlpha=.16;g.strokeStyle=['#e2c98f','#fff6dd','#d9bd84'][i%3];g.lineWidth=8+rnd()*22;const x=rnd()*W,y=rnd()*H,l=60+rnd()*W*.4;g.beginPath();g.moveTo(x-l/2,y);g.quadraticCurveTo(x,y+rnd()*14-7,x+l/2,y+rnd()*10-5);g.stroke()}g.globalAlpha=1}
function extra(q,t,dt){const k=q[7],u=t-q.at;if(RM)return;if((k=='fire'||k=='title')&&Math.random()<dt*26)bits.push({x:W*(k=='title'?.42+Math.random()*.16:.32+Math.random()*.36),y:H*((k=='title'?.84:.62)+Math.random()*.1),v:40+Math.random()*90,t:0,l:.8+Math.random()});
 if(k=='ring')q[6].forEach(([b],i)=>{const r=u-b*B;if(r>0&&r<1.5){g.strokeStyle='#ffe9a8';g.lineWidth=3;g.globalAlpha=(1-r/1.5)*.7;const x=W*(port?[.34,.64,.76,.6,.38,.26,.4]:[.4,.61,.73,.58,.42,.29,.4])[i],y=H*(port?[.42,.42,.52,.62,.62,.52,.5]:[.36,.36,.5,.64,.64,.5,.5])[i];g.beginPath();g.arc(x,y,12+r*Math.min(W,H)*.22,0,TAU);g.stroke();g.globalAlpha=1}})}
function sparks(dt){bits=bits.filter(b=>(b.t+=dt)<b.l);for(const b of bits){b.y-=b.v*dt;b.x+=Math.sin(b.t*6+b.v)*18*dt;g.globalAlpha=cl(1-b.t/b.l,0,1);g.fillStyle=b.v>80?'#ffd66e':'#ff9a3c';g.beginPath();g.arc(b.x,b.y,1.6+b.v*.016,0,TAU);g.fill()}g.globalAlpha=1}
function step(now){if(dead)return;raf=requestAnimationFrame(step);if(document.hidden||o.hold?.()){last=now;return}const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!W)return size();
 const wait=ready<S.length&&T+dt>=(o.loop?0:S[0].at-.2);if(wait){o.wait=(o.wait||0)+dt;if(o.wait>6&&!o.loop)return stop()}else T+=dt;
 g.setTransform(D,0,0,D,0,0);let n=-1;for(let i=0;i<S.length;i++)if(T>=S[i].at-(i||!o.loop?WIPE*.45:0))n=i;const q=S[n],u=q?cl((T-q.at+WIPE*.45)/WIPE,0,1):0;
 if(n<0){paper();ridges(T)}else{if(u<1){n?pic(S[n-1],T):o.loop?pic(S[S.length-1],S[S.length-1].end):(paper(),ridges(T));if(RM){g.globalAlpha=u;pic(q,T);g.globalAlpha=1}else{const[p,X]=wipe(ease(u));g.save();g.clip(p);pic(q,T);g.restore()}}else{pic(q,T);extra(q,T,dt)}sparks(dt)}
 if(n==S.length-1&&!o.loop){g.globalAlpha=cl((T-q.at-.2)/1.6,0,.24);g.fillStyle='#141a26';g.fillRect(0,0,W,H);g.globalAlpha=1}
 /* sounds: each one once */
 if(o.snd)for(let i=0,c=0;i<S.length;i++)for(const[b,f]of S[i][6]){if(c>=fired&&T>=S[i].at+b*B){fired=c+1;f()}c++}
 if(n!=capI){capI=n;o.scene?.(n,q?.[7]=='title')}o.tick?.(T,END);
 if(T>=END){if(o.loop){T=0;fired=0;capI=-1}else stop()}}
let over=false;function stop(){if(over)return;over=true;o.end?.()}
const kill=()=>{dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);cv.remove()};
addEventListener('resize',size);size();if(RM&&o.loop){/* a still picture is enough */const w=()=>{if(dead)return;if(ready<S.length)return setTimeout(w,120);g.setTransform(D,0,0,D,0,0);pic(S[10],S[10].at)};w()}else raf=requestAnimationFrame(step);
return{kill,stop,seek:x=>{T=x},get t(){return T},END,order:S.map(q=>q[0]),marks:S.map(q=>q.at)}};
