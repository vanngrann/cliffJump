/* Doodle Cliff Dive — input.js
 * Keyboard, mouse and touch controls, menus.
 */
/* ---------- input ---------- */
let held=false,needFocus=true;
cv.tabIndex=0;cv.style.outline='none';try{window.focus();cv.focus();}catch(e){}
addEventListener('focus',()=>{needFocus=false;});
function press(){
  if(held)return;held=true;
  if(G.state==='card'){if(G.t>0.35){G.state='ready';G.t=0;}}
  else if(G.state==='ready'){G.state='air';G.t=0;G.vx=KICK_X;G.vy=KICK_Y;G.tucking=true;G.hold=0;}
  else if(G.state==='air'){G.tucking=true;G.hold=Math.max(0,(G.w-SPIN_START)/SPIN_ACCEL);}
  else if(G.state==='score'){if(G.t<3.0)G.t=3.0;else next();}
  else if(G.state==='over'){if(G.t>0.6)restart();}
}
function release(){held=false;if(G.state==='air')G.tucking=false;}
const isSpace=e=>e.code==='Space'||e.key===' '||e.key==='Spacebar'||e.keyCode===32;
document.addEventListener('keydown',e=>{needFocus=false;if(menuKey(e)){if(isSpace(e))e.preventDefault();return;}if(isSpace(e)){e.preventDefault();if(!e.repeat)press();}else if(e.key==='r'||e.key==='R')restart();},true);
document.addEventListener('keyup',e=>{if(isSpace(e)){e.preventDefault();release();}},true);
function menuScale(){return Math.min(1,W/640,H/560);}
function menuHit(x,y){
  const s=menuScale();
  if(G.state==='menu'){return Math.abs(x-W/2)<130*s&&Math.abs(y-H/2)<55*s?'dive':null;}
  if(G.state==='pick'){for(let i=0;i<2;i++){const cx=W/2+(i?150:-150)*s,cy=H/2+20*s;if(Math.abs(x-cx)<110*s&&Math.abs(y-cy)<140*s)return i;}}
  return null;
}
function choose(i){G.gender=i?'female':'male';restart();}
function menuKey(e){
  if(G.state==='menu'){if(isSpace(e)||e.key==='Enter'){e.preventDefault();G.state='pick';G.t=0;}return true;}
  if(G.state==='pick'){
    if(e.key==='ArrowLeft')G.sel=0;else if(e.key==='ArrowRight')G.sel=1;
    else if(e.key==='m'||e.key==='M')choose(0);else if(e.key==='f'||e.key==='F')choose(1);
    else if(isSpace(e)||e.key==='Enter'){e.preventDefault();choose(G.sel);}
    return true;}
  return false;
}
cv.addEventListener('pointermove',e=>{if(G.state==='pick'){const h=menuHit(e.clientX,e.clientY);if(h!==null)G.sel=h;}const h=menuHit(e.clientX,e.clientY);cv.style.cursor=h!==null?'pointer':'default';});
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{window.focus();cv.focus();}catch(_){}
  if(G.state==='menu'||G.state==='pick'){needFocus=false;const h=menuHit(e.clientX,e.clientY);if(h==='dive'){G.state='pick';G.t=0;}else if(h===0||h===1)choose(h);return;}
  if(needFocus&&!document.hasFocus()&&e.pointerType==='mouse'){needFocus=false;return;}
  needFocus=false;press();});
addEventListener('pointerup',release);addEventListener('pointercancel',release);addEventListener('blur',release);
