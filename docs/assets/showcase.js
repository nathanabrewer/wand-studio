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

const sheet = document.querySelector('#veil');
const film = sheet.getContext('2d');
const tip = document.querySelector('.tip');
const { width, height } = sheet;
const radius = width * 0.062;
let x = width / 2, y = height / 2, previous, drag;
function paint(u, v) {
  x = Math.max(0, Math.min(width, u));
  y = Math.max(0, Math.min(height, v));
  film.globalCompositeOperation = 'destination-out';
  film.strokeStyle = '#000';
  film.lineWidth = radius * 2;
  film.lineCap = 'round';
  film.beginPath();
  film.moveTo(previous?.x ?? x - 0.01, previous?.y ?? y);
  film.lineTo(x, y);
  film.stroke();
  previous = { x, y };
  tip.style.left = (x * 100 / width) + '%';
  tip.style.top = (y * 100 / height) + '%';
}
function reset() {
  film.globalCompositeOperation = 'copy';
  film.fillStyle = 'rgba(246,249,251,.83)';
  film.fillRect(0,0,width,height);
  previous = undefined;
  x = width/2;
  y = height/2;
  tip.style.left = tip.style.top = '50%';
}
function sweep(e) {
  const box = sheet.getBoundingClientRect();
  paint((e.clientX - box.left) * width / box.width, (e.clientY - box.top) * height / box.height);
}
sheet.addEventListener('pointerdown', e => {
  if (!e.isPrimary) return;
  drag = e.pointerId;
  sheet.setPointerCapture(drag);
  previous = undefined;
  sweep(e);
});
sheet.addEventListener('pointermove', e => {
  if (e.isPrimary && (e.pointerType === 'mouse' || e.pointerId === drag)) sweep(e);
});
for (const type of ['pointerup','pointercancel','pointerleave','blur']) {
  sheet.addEventListener(type, () => { previous = drag = undefined; });
}
sheet.addEventListener('keydown', e => {
  const move = {ArrowRight:[1,0], ArrowLeft:[-1,0], ArrowDown:[0,1], ArrowUp:[0,-1]};
  if (!Object.hasOwn(move,e.key)) return;
  e.preventDefault();
  const [dx,dy] = move[e.key];
  paint(x + dx * 48, y + dy * 48);
});
document.querySelector('#reset').addEventListener('click',reset);
document.querySelector('#reveal').addEventListener('click',() => film.clearRect(0,0,width,height));
reset();
// Begin halfway through a loose pass so the visitor sees color and guide together.
for (const [u,v] of [[130,550],[380,410],[715,216],[675,300],[418,512],[240,618],[594,497],[900,294],[810,407],[528,600]]) paint(u,v);
previous = undefined;
