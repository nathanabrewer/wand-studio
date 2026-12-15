// Presentation interactions for the public concept illustration.
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#menu');
function showMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click', () => showMenu(!navigation.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navigation.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

const movie = document.querySelector('#movie');
document.querySelector('#watch').addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (movie.ended) movie.currentTime = 0;
  movie.play().catch(() => { /* Native controls remain available. */ });
});

// The silhouettes compare nominal widths. The texture only distinguishes inkjet from spray.
const widths = {round: 2, uv: 54.1 / 25.4, fan: 6, airless: 10};
const id = name => document.getElementById(name);
function stripe(canvas, name) {
  const c = canvas.getContext('2d');
  const {width, height} = canvas;
  const radius = widths[name] * 11;
  c.fillStyle = '#1049c8';
  if (name === 'uv') {
    c.fillRect(36, height/2 - radius, width-72, radius*2);
    return;
  }
  const pixels = c.createImageData(width,height);
  let seed = 839;
  function noise() {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  }
  for (let x=0; x<width; x++) {
    const dy = 2 * Math.sin(x/60) + Math.cos(x/24);
    for (let y=0; y<height; y++) {
      const end = Math.max(0, 36-x, x-width+36);
      const d = Math.hypot(end / 22,(y-height/2-dy) / radius);
      const i = (y*width+x)*4;
      const speck = noise();
      if (d > .83 && speck < (d-.83)*3) continue;
      pixels.data[i] = 12+noise()*10;
      pixels.data[i+1] = 60+noise()*28;
      pixels.data[i+2] = 189+noise()*32;
      pixels.data[i+3] = (1-Math.pow(d,6)*.63)*220+speck*35;
    }
  }
  c.putImageData(pixels,0,0);
}
const labels = {round:'Paasche A-AUAR-0', uv:'Ricoh MH5420', fan:'Paasche A-AUAF-0', airless:'Graco 515'};
const number = (value, places = 1) => value.toLocaleString('en-US',{maximumFractionDigits:places});
const countNote = id('count-note');
const countHint = countNote.textContent;
function updatePlayground(head, width, height, overlap) {
  const link = id('try-wall');
  const [w, h] = [width, height].map(n => Math.round((n + n * Number.EPSILON) * 100) / 100);
  const percent = Math.round(overlap * 100);
  let warning = '';
  if (![width, height].every(n => n >= 1 && n <= 100)) {
    warning = 'Playground needs a width and height of 1–100 ft each.';
  } else if (Math.max(width, height) > 6 * Math.min(width, height) + 1e-10 ||
             Math.max(w, h) > 6 * Math.min(w, h) + 1e-10) {
    warning = 'For Playground, the long side can be up to 6× the short side.';
  } else if (!(percent >= 0 && percent <= 75)) {
    warning = 'Playground supports 0–75% overlap.';
  }
  if (warning) {
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
  } else {
    link.removeAttribute('aria-disabled');
    link.href = 'playground.html?' + new URLSearchParams({head, w, h, overlap: percent});
  }
  countNote.classList.toggle('warning', Boolean(warning));
  const hint = warning || (w !== width || h !== height ?
    'Playground rounds this wall to ' + w + ' × ' + h + ' ft.' : countHint);
  if (countNote.textContent !== hint) countNote.textContent = hint;
}
function countPasses() {
  const selected = id('wall-head').value;
  const w = id('wall-w').valueAsNumber, h = id('wall-h').valueAsNumber;
  const overlap = Number(id('overlap').value);
  const valid = [w,h].every(n => n>=1 && n<=500);
  for (const [name, width] of Object.entries(widths)) {
    const row = id(name);
    const count = 1 + Math.max(0,Math.ceil((12*h-width) / (width*(1-overlap)) - 1e-9));
    row.classList.toggle('active',selected===name);
    row.cells[1].textContent = valid ? number(count) : '—';
    row.cells[2].textContent = valid ? number(count*w,2)+' ft' : '—';
  }
  id('result').textContent = valid ?
    'One '+number(w,2)+' ft pass of the '+labels[selected]+' spans '+number(w*widths[selected]/12,3)+' sq ft before overlap.' :
    'Enter a width and height between 1 and 500 feet.';
  updatePlayground(selected, w, h, overlap);
}
for (const strip of document.querySelectorAll('[data-head]')) {
  stripe(strip.querySelector('canvas'),strip.dataset.head);
  strip.addEventListener('click',()=>{ id('wall-head').value=strip.dataset.head; countPasses(); });
}
for (const field of document.querySelectorAll('#coverage input, #coverage select')) field.addEventListener('input',countPasses);
countPasses();
id('wall-head').disabled = false;
window.addEventListener('pageshow', countPasses);

// A single-color illustration on a 24 by 16 inch sample. No live device connection.
const panel = id('paper');
const front = panel.getContext('2d');
const oled = id('oled').getContext('2d');
const W = panel.width, H = panel.height, unit = W/24;
const backing = document.createElement('canvas');
backing.width = W; backing.height = H;
const base = backing.getContext('2d');
const aim = {x: W/2, y: H/2};
let pressed = false, pulse = false, nextPulse, last, raf, pointer = null;
let marked, inside, outside, pixels, rx, ry;
base.fillStyle='#111';
base.textAlign='center';
base.font='900 410px "Arial Black", "Helvetica Neue", Arial, sans-serif';
const box = base.measureText('ART');
const size = box.actualBoundingBoxAscent + box.actualBoundingBoxDescent;
base.fillText('ART',W/2,(H-size)/2+box.actualBoundingBoxAscent,W*.87);
const mask = base.getImageData(0,0,W,H).data;
const target = new Uint8Array(W*H);
let area=0;
for (let i=0; i<target.length; i++) {
  if (mask[4*i+3]>127) {target[i]=1; area++;}
}
function clearPanel() {
  release();
  marked = new Uint8Array(W*H);
  inside=outside=0;
  pixels=base.createImageData(W,H);
  for(let y=0; y<H; y++) for(let x=0; x<W; x++) {
    const i=y*W+x;
    const tick = Math.min(y,H-1-y)<(x%(2*unit)===0?17:9) && (x%unit)<1;
    const grid = (x%unit)<1 || (y%unit)<1;
    const lum = tick ? 128 : target[i] ? 201 : grid ? 229 : 246;
    pixels.data[i*4]=lum-3;
    pixels.data[i*4+1]=lum-1;
    pixels.data[i*4+2]=target[i]?lum+3:lum-7;
    pixels.data[i*4+3]=255;
  }
  base.putImageData(pixels,0,0);
  update();
}
function onLetter(x,y) {
  return x>=0 && x<W && y>=0 && y<H && target[Math.floor(y)*W+Math.floor(x)];
}
function dab(x,y) {
  // The center gates the mark, but the outer footprint can cross the edge.
  if (!onLetter(x,y)) return;
  const left = Math.max(0, Math.floor(x-rx));
  const right = Math.min(W-1, Math.ceil(x+rx));
  const top = Math.max(0, Math.floor(y-ry));
  const bottom = Math.min(H-1, Math.ceil(y+ry));
  for(let v=top; v<=bottom; v++) for(let u=left; u<=right; u++) {
    const d = ((u-x)/rx)**2 + ((v-y)/ry)**2;
    const i = v*W+u;
    if (d>=1 || marked[i] || (d>.57 && Math.random()<(d-.57)*2.35)) continue;
    marked[i]=1;
    if (target[i]) inside++; else outside++;
    const shade=Math.floor(15*Math.random()+24*d);
    pixels.data[i*4]=10+shade;
    pixels.data[i*4+1]=60+shade;
    pixels.data[i*4+2]=190+shade;
  }
  base.putImageData(pixels,0,0,left,top,right-left+1,bottom-top+1);
}
function update() {
  const {x,y} = aim;
  front.drawImage(backing,0,0);
  front.beginPath();
  front.ellipse(x,y,rx,ry,0,0,2*Math.PI);
  front.moveTo(x-8,y); front.lineTo(x+8,y);
  front.moveTo(x,y-8); front.lineTo(x,y+8);
  front.strokeStyle='#fff'; front.lineWidth=6; front.stroke();
  front.strokeStyle='#cc3609'; front.lineWidth=3; front.stroke();
  const fill=Math.round(100*inside/area);
  const spill=Math.round(100*outside/Math.max(1,inside+outside));
  const state = !pressed ? 'Ready' : !onLetter(x,y) ? 'Off target' : pulse ? 'Pulsing' : 'Spraying';
  if (id('status').textContent!==state) id('status').textContent=state;
  id('totals').textContent=fill+'% filled · '+spill+'% spill';
  oled.fillStyle='#000'; oled.fillRect(0,0,128,128);
  oled.drawImage(backing,1,21,126,84);
  const map=oled.getImageData(1,21,126,84);
  for(let i=0;i<map.data.length;i+=4) {
    const gray=map.data[i]<150?255:map.data[i]<216?102:17;
    map.data[i]=map.data[i+1]=map.data[i+2]=gray;
  }
  oled.putImageData(map,1,21);
  oled.fillStyle='white';
  oled.font='bold 11px monospace';
  oled.fillText('X'+(x/unit).toFixed(1)+' Y'+((H-y)/unit).toFixed(1)+' in',4,14);
  oled.fillText(state.toUpperCase(),4,121);
  oled.textAlign='right';oled.fillText(fill+'%',125,121);oled.textAlign='left';
  oled.globalCompositeOperation='difference';
  oled.fillRect(Math.floor(1+x*.14)-5,Math.floor(21+y*.14),11,1);
  oled.fillRect(Math.floor(1+x*.14),Math.floor(21+y*.14)-5,1,11);
  oled.globalCompositeOperation='source-over';
}
function advance(now) {
  const dx=aim.x-last.x, dy=aim.y-last.y;
  if (pulse) {
    // Space bursts in time so moving quickly leaves real gaps in the sketch.
    if (now-last.t>250) nextPulse=now;
    while (nextPulse<=now) {
      const fraction=(nextPulse-last.t)/Math.max(.001,now-last.t);
      dab(last.x+dx*fraction,last.y+dy*fraction);
      nextPulse+=1000/12;
    }
  } else {
    const count=Math.ceil(Math.hypot(dx,dy)/4);
    for(let k=1;k<=count;k++) dab(last.x+dx*k/count,last.y+dy*k/count);
  }
  last={...aim,t:now};
  update();
}
function frame() {
  if (!pressed) return;
  advance(performance.now());
  raf=requestAnimationFrame(frame);
}
function hold() {
  if (pressed) return;
  pressed=true;
  const t=performance.now();
  last={...aim,t};
  nextPulse=t+1000/12;
  dab(aim.x,aim.y);
  frame();
}
function release() {
  if (!pressed) return;
  cancelAnimationFrame(raf);
  pressed=false;
  pointer=null;
  update();
}
function point(e) {
  const rect=panel.getBoundingClientRect();
  aim.x=(e.clientX-rect.left)*W/rect.width;
  aim.y=(e.clientY-rect.top)*H/rect.height;
  const out=aim.x<0 || aim.y<0 || aim.x>=W || aim.y>=H;
  aim.x=Math.max(0,Math.min(W-1,aim.x));
  aim.y=Math.max(0,Math.min(H-1,aim.y));
  if (out) release();
  if (!pressed) update();
}
panel.addEventListener('pointerdown',e=>{
  if (!e.isPrimary || e.button!==0 || pressed) return;
  pointer=e.pointerId;
  panel.setPointerCapture(pointer);
  point(e);
  hold();
});
panel.addEventListener('pointermove',e=>{
  if (e.isPrimary && (!pressed || pointer===e.pointerId)) point(e);
});
panel.addEventListener('pointerup',e=>{
  if (e.pointerId!==pointer) return;
  point(e);
  if (pressed) advance(performance.now());
  release();
});
for (const event of ['lostpointercapture','pointercancel','blur']) panel.addEventListener(event,release);
window.addEventListener('blur',release);
document.addEventListener('visibilitychange',release);
panel.addEventListener('keydown',e=>{
  if(e.code==='Space') { e.preventDefault(); if (!e.repeat) hold(); return; }
  const move={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]};
  if (!Object.hasOwn(move,e.key)) return;
  e.preventDefault();
  const [dx,dy]=move[e.key];
  aim.x=Math.max(0,Math.min(W-1,aim.x+dx*9));
  aim.y=Math.max(0,Math.min(H-1,aim.y+dy*9));
  if (pressed) advance(performance.now()); else update();
});
panel.addEventListener('keyup',e=>{
  if(e.code==='Space' && pointer===null && pressed) {
    advance(performance.now());
    release();
  }
});
for (const mode of ['continuous','pulsed']) id(mode).addEventListener('click',()=>{
  release();
  pulse=mode==='pulsed';
  id('continuous').setAttribute('aria-pressed',String(!pulse));
  id('pulsed').setAttribute('aria-pressed',String(pulse));
});
function pattern() {
  const inches=Number(id('profile').value);
  ry=inches*unit/2;
  rx=inches===6 ? unit*.5 : ry;
  if (pixels) update();
}
id('profile').addEventListener('change',pattern);
id('reset').addEventListener('click',clearPanel);
pattern();
clearPanel();
