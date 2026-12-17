
const c=document.getElementById('c'),g=c.getContext('2d',{alpha:false});const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Australia/Melbourne',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});const tau=2*Math.PI, P=[10,60,15,30,12,20,60,15,30,20];const anchor=[960,65];const mod=(x,n)=>((x%n)+n)%n;
const lanes=[0,9,3,7,1,5,8,2,6,4];
function pos(i,t){const l=lanes[i], m=Math.floor(t/60), u=mod(t,60)/60, envelope=Math.sin(Math.PI*u)**2;const seed=Math.sin(m*17.17+i*39.31)*43758.5453;const r=seed-Math.floor(seed);const phase=tau*mod(t,P[i])/P[i];const a=(i%3===0?-1:1)*(phase+(.18+.22*r)*Math.sin(phase)*envelope);const rx=440+l*46, ry=82+l*4.8;const shape=1+(.025+.035*r)*Math.sin(a*2+i)*envelope;const x=rx*Math.sin(a)*shape;const y=ry*(1-Math.cos(a)) + (8+12*r)*Math.sin(a)*Math.sin(a/2)**2*envelope;return [960+x,65+y+Math.sin(a)*((l-4.5)*3+8*(r-.5)*envelope)];}
function draw(ms){const t=ms/1000;g.fillStyle='#101513';g.fillRect(0,0,1920,402);g.lineCap='round';g.lineJoin='round';
for(let i=0;i<10;i++){
const l=lanes[i], rgb=i%3===0?'174,202,150':i%3===1?'137,201,37':'103,157,69';
// Each ribbon is a translucent sheet made from parallel, tapered filaments.
const dur=Math.min(10,P[i]*.94), N=80, S=13, pts=[];
for(let j=0;j<=N;j++){
 const f=j/N, tt=t-dur*(1-f), q=pos(i,tt), a=pos(i,tt-.015), b=pos(i,tt+.015), dx=b[0]-a[0],dy=b[1]-a[1], len=Math.hypot(dx,dy)||1;
 const w=(18+12*Math.sin(i*1.7)**2)*Math.pow(Math.sin(Math.PI*f),.7)*(0.72+.28*Math.sin(f*5+i+t*.035)**2);
 pts.push({x:q[0],y:q[1],nx:-dy/len,ny:dx/len,w});
}
function strand(j,k){const q=pts[j],z=(k/(S-1)-.5)*2;return [q.x+q.nx*q.w*z,q.y+q.ny*q.w*z];}
// Muted full orbit, then luminous material only along the actual moving trail.
g.beginPath();for(let j=0;j<=120;j++){const q=pos(i,t-mod(t,P[i])+j/120*P[i]);if(j===0)g.moveTo(...q);else g.lineTo(...q);}g.strokeStyle='rgba(157,185,136,.10)';g.lineWidth=.7;g.stroke();
for(let j=0;j<N;j+=4){const e=Math.min(N,j+4), f=e/N;g.beginPath();g.moveTo(...strand(j,0));for(let k=j+1;k<=e;k++)g.lineTo(...strand(k,0));for(let k=e;k>=j;k--)g.lineTo(...strand(k,S-1));g.closePath();g.fillStyle=`rgba(${rgb},${.009+.042*f*f})`;g.fill();}
for(let k=0;k<S;k++){
 const edge=k===0||k===S-1;for(let j=0;j<N;j+=8){const e=Math.min(N,j+8), f=e/N;g.beginPath();g.moveTo(...strand(j,k));for(let n=j+1;n<=e;n++)g.lineTo(...strand(n,k));g.strokeStyle=`rgba(${rgb},${(edge?.035:.012)+(edge?.36:.10)*f*f})`;g.lineWidth=edge?1.05:.65;g.stroke();}}
g.beginPath();for(let j=0;j<=N;j++){const q=pts[j];if(!j)g.moveTo(q.x,q.y);else g.lineTo(q.x,q.y);}g.strokeStyle=`rgba(${rgb},.055)`;g.lineWidth=7;g.stroke();
for(let j=0;j<N;j+=5){const e=Math.min(N,j+5),f=e/N;g.beginPath();g.moveTo(pts[j].x,pts[j].y);for(let n=j+1;n<=e;n++)g.lineTo(pts[n].x,pts[n].y);g.strokeStyle=`rgba(${rgb},${.025+.62*f*f*f})`;g.lineWidth=1.4;g.stroke();}
}
for(let i=0;i<10;i++){const q=pos(i,t),pulse=Math.exp(-mod(t,1)*9);const glow=g.createRadialGradient(q[0],q[1],0,q[0],q[1],13+6*pulse);glow.addColorStop(0,'rgba(183,255,79,.35)');glow.addColorStop(1,'rgba(137,201,37,0)');g.fillStyle=glow;g.fillRect(q[0]-20,q[1]-20,40,40);g.beginPath();g.arc(q[0],q[1],2.3+2*pulse,0,tau);g.fillStyle='#89C925';g.fill();}
g.textAlign='center';g.textBaseline='middle';g.font=`78px "${face}", ${face==='PT Serif'?'serif':'sans-serif'}`;g.fillStyle='#f1f2eb';const str=fmt.format(new Date(ms));const chars=str.split('');const widths=chars.map(x=>x===':'?83:133);let x=960-widths.reduce((a,b)=>a+b,0)/2;chars.forEach((ch,i)=>{const cx=x+widths[i]/2;if(ch===':'){const pulse=Math.exp(-mod(t,1)*6);for(const cy of [168,192]){const r=3.4+2.25*pulse;const glow=g.createRadialGradient(cx,cy,0,cx,cy,22+8*pulse);glow.addColorStop(0,`rgba(137,201,37,${.18+.35*pulse})`);glow.addColorStop(1,'rgba(137,201,37,0)');g.fillStyle=glow;g.fillRect(cx-32,cy-32,64,64);g.beginPath();g.arc(cx,cy,r,0,tau);g.fillStyle='#89C925';g.globalAlpha=.38+.62*pulse;g.fill();g.globalAlpha=1;}}else{g.fillStyle='#f1f2eb';g.strokeStyle='rgba(16,21,19,.85)';g.lineWidth=3.75;g.strokeText(ch,cx,180);g.fillText(ch,cx,180);}x+=widths[i];});g.globalAlpha=1;
}
let face=new URLSearchParams(location.search).get('font')==='sans'?'Open Sans':'PT Serif';window.setClockFont=(f)=>{face=f==='Open Sans'?'Open Sans':'PT Serif';document.fonts.load(`78px "${face}"`);};window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f')window.setClockFont(face==='PT Serif'?'Open Sans':'PT Serif');});window.draw=draw;window.pos=pos;window.P=P;const demo=new URLSearchParams(location.search).has('demo');let start=performance.now(),last=-100;function frame(now){if(now-last>=32){draw(demo?Date.UTC(2026,11,6,3,29,55)+(now-start)%120000:Date.now());last=now;}requestAnimationFrame(frame)}if(!new URLSearchParams(location.search).has("capture"))Promise.all([document.fonts.load('78px "PT Serif"'),document.fonts.load('78px "Open Sans"')]).then(()=>requestAnimationFrame(frame));
