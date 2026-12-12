/* Doodle Cliff Dive — levels.js
 * Cliff heights, spin cards, pass scores and cliff shapes.
 */
/* ---------- levels ---------- */
function heightOf(l){const L=[20,26,33,41,50,60,72,85,100];return l<L.length?L[l]:100+(l-8)*15;}
function spinPool(l){const P=[[0.5],[0.5,1],[1],[1,1.5],[1.5,2],[2,2.5],[2,2.5],[2.5,3],[3,3.5]];if(l<P.length)return P[l];return P[8].map(v=>v+(l-8)*0.5);}
function needOf(l){return Math.min(34,20+l*2);}
function makeCard(l){const p=spinPool(l);let s=p[Math.floor(Math.random()*p.length)];
  if(l>=2&&p[0]>0.5&&Math.random()<0.3){const k=Math.round(p[0]*2)-1;s=0.5*(1+Math.floor(Math.random()*k));}
  return{spins:s,entry:(s%1===0)?'feet':'head',dir:Math.random()<0.5?1:-1};}
function makeCliff(Hm,seed){
  const r=srand(seed*977+13);const face=[[0.3,Hm],[0.15,Hm-0.5]];let y=Hm-1.5;
  while(y>0.5){face.push([-0.4-r()*1.6,y]);y-=2+r()*3;}
  face.push([-1-r(),0]);face.push([-1.3,-8]);
  const rocks=[];for(let i=0;i<Hm/4;i++)rocks.push([-3.5-r()*16,r()*Hm,0.25+r()*0.5]);
  const tufts=[];for(let x=-0.6;x>-40;x-=1.4+r()*2)tufts.push(x);
  return{face,rocks,tufts};
}
