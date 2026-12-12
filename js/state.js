/* Doodle Cliff Dive — state.js
 * Game constants, state, dive setup and scoring.
 */
/* ---------- game state ---------- */
const PERFECT_BONUS=10,TRIES=3,FS=2.6,SPIN_START=0.2,SPIN_ACCEL=0.35,SPIN_MAX=2.4,OPEN_W=0.08,SPIN_COAST=1.8,GRAV=9.8,KICK_X=4.5,KICK_Y=4.2,KICK_DIST=9;
const G={gender:'male',sel:0,level:0,dive:1,points:0,best:0,state:'card',t:0,card:null,cliff:null,H:20,x:0,y:0,vx:0,vy:0,rot:0,tuck:0,tucking:false,open:0,hold:0,rampW:0.2,w:0,res:null,splash:[],ripples:[],pops:[],retry:false};
try{G.best=+localStorage.getItem('doodleDiveBest')||0}catch(e){}
let camB=0;
function setupDive(newCard){
  G.H=heightOf(G.level);if(newCard||!G.card)G.card=makeCard(G.level);
  G.cliff=makeCliff(G.H,G.level+1);if(typeof invalidateCliff==="function")invalidateCliff();G.x=-0.35;G.y=G.H+0.98*FS;G.vx=G.vy=0;G.rot=0;G.tuck=0;G.tucking=false;G.open=0;G.hold=0;G.rampW=SPIN_START;G.w=0;
  G.splash=[];G.ripples=[];G.pops=[];G.state='card';G.t=0;G.res=null;
}
function restart(){G.level=0;G.dive=1;G.points=0;G.retry=false;G.card=null;setupDive(true);}
setupDive(true);G.state='menu';
camB=Math.max(-4,G.y-0.8*(H/ppm));

function evaluate(){
  const c=G.card,R=G.rot,T=c.spins,err=Math.abs(R-T),tucked=G.tuck>0.5;
  const frac=((R%1)+1)%1,dFeet=Math.min(frac,1-frac),dHead=Math.abs(frac-0.5);
  const orient=dFeet<=0.2?'feet':dHead<=0.2?'head':'flat';
  const late=!tucked&&G.open<0.3;
  let base=10-err*26;
  if(tucked)base-=4;else if(late)base-=1.5;
  if(err>0.25)base=Math.min(base,2.5);
  const bias=[-0.3,0.15,-0.1,0.35];
  const scores=bias.map(b=>{let v=base+b+(Math.random()-0.5)*1.1;if(base>=9.5)v=10;return Math.max(1,Math.min(10,Math.round(v*2)/2));});
  const total=scores.reduce((a,b)=>a+b,0);
  const need=needOf(G.level),spinsOK=err<=0.2,pass=spinsOK&&!tucked&&total>=need;
  const L=[];
  L.push(spinsOK?[1,`${spinStr(T)} ${T>1?'spins':'spin'}, just like the card`]:[0,`${R<T?'under':'over'}-rotated: ${R.toFixed(2)} of ${spinStr(T)} spins`]);
  L.push(orient==='flat'?[0,'landed flat... SLAP!']:orient===c.entry?[1,`went in ${orient} first`]:[0,`went in ${orient} first (needed ${c.entry})`]);
  L.push(tucked?[0,'still tucked: CANNONBALL!']:late?[-1,'opened up a bit late']:[1,'stretched out nice & clean']);
  if(spinsOK)L.push([err<0.05?1:-1,`entry angle off by ${Math.round(err*360)}°`]);
  G.res={scores,total,pass,need,lines:L};
  const perfect=total===40;G.points+=total+(perfect?PERFECT_BONUS:0);G.res.perfect=perfect;
  if(pass&&G.H>G.best){G.best=G.H;try{localStorage.setItem('doodleDiveBest',G.best)}catch(e){}}
  const kind=tucked?'cannon':orient==='flat'?'slap':err<0.04?'rip':err<0.12?'ok':'big';
  makeSplash(kind,G.x);
  const word={cannon:['CANNONBALL!',RED],slap:['SLAP!',RED],rip:['*rip*',GREEN],ok:['splish!',BLUE],big:['SPLASH!',ORANGE]}[kind];
  G.pops.push({text:word[0],color:word[1],x:G.x,t:0});
}
function makeSplash(kind,x){
  const n={rip:8,ok:18,big:36,slap:45,cannon:70}[kind],pw={rip:3,ok:5,big:8,slap:6,cannon:10}[kind];
  for(let i=0;i<n;i++){const spread=kind==='slap'?2.6:1.3,ang=Math.PI/2+(Math.random()-0.5)*spread,sp=pw*(0.4+Math.random()*0.8);
    G.splash.push({x:x+(Math.random()-0.5)*(kind==='slap'?2.4:0.8),y:0.1,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,r:0.1+Math.random()*0.16*(pw/5)});}
  G.ripples.push({x,t:0,big:kind==='rip'?0.5:1});
}
function next(){
  if(G.res.pass){G.level++;G.retry=false;G.dive=1;setupDive(true);}
  else if(G.dive>=TRIES){G.state='over';G.t=0;}
  else{G.retry=true;G.dive++;setupDive(false);}
}
