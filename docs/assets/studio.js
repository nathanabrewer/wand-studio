// Presentation controls only. Timings are recorded samples from the simulator.
const slider = document.querySelector("#sweep");
if (slider) {
  const play = document.querySelector("#play");
  const output = document.querySelector("output");
  const head = document.querySelector("#head");
  const cable = document.querySelector("#cords");
  const painted = document.querySelector("#painted");
  let frame;
  function draw() {
    const t = Number(slider.value) / 100;
    const x = 340 - 260 * Math.cos(t * Math.PI * 6);
    const y = 45 + 369 * t;
    head.setAttribute("transform", `translate(${x} ${y})`);
    cable.setAttribute("d", `M32 29 L${x} ${y} L648 29`);
    painted.setAttribute("height", y);
    output.value = Math.round(t * 100) + "%";
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = null;
    play.setAttribute("aria-label", "Play illustrated sweep");
    play.firstElementChild.textContent = "▶";
  }
  play.addEventListener("click", () => {
    if (frame) return stop();
    if (Number(slider.value) >= 100 || !slider.dataset.used) slider.value = 0;
    slider.dataset.used = "1";
    const start = performance.now() - Number(slider.value) * 120;
    play.firstElementChild.textContent = "Ⅱ";
    play.setAttribute("aria-label", "Pause illustrated sweep");
    function tick(time) {
      slider.value = Math.min(100, (time - start) / 120);
      draw();
      if (Number(slider.value) < 100) frame = requestAnimationFrame(tick);
      else stop();
    }
    frame = requestAnimationFrame(tick);
  });
  slider.addEventListener("input", () => { stop(); slider.dataset.used = "1"; draw(); });
  draw();

  const rows = [["5m 56s","100%","$0"],["2m 07s","98.2%","$510"],["1m 33s","98.2%","$1,020"],["1m 15s","98.2%","$1,530"]];
  const choices = document.querySelectorAll(".tabs button");
  choices.forEach((button,i) => button.addEventListener("click", () => {
    choices.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    document.querySelectorAll("#results dd").forEach((cell,j) => cell.textContent = rows[i][j]);
  }));
}
document.querySelector("#print")?.addEventListener("click", () => window.print());
const links = [...document.querySelectorAll("aside a[href^='#']")];
if (links.length) {
  const update = () => {
    const current = links.filter(link => document.getElementById(link.hash.slice(1)).getBoundingClientRect().top <= 100).pop();
    links.forEach(link => link === current ? link.setAttribute("aria-current","location") : link.removeAttribute("aria-current"));
  };
  window.addEventListener("scroll",update,{passive:true});
  update();
}
if (links.length) {
  const picker = document.createElement("select");
  picker.setAttribute("aria-label", "Jump to a section");
  picker.add(new Option("On this page", ""));
  links.forEach(link => picker.add(new Option(link.textContent, link.hash)));
  picker.addEventListener("change", () => {
    if (picker.value) location.hash = picker.value;
    picker.selectedIndex = 0;
  });
  document.querySelector("aside").prepend(picker);
}
for (const box of document.querySelectorAll(".table")) {
  const tip = document.createElement("p");
  tip.className = "table-tip";
  tip.textContent = "Scroll sideways to see all columns ↔";
  box.before(tip);
  const check = () => { tip.hidden = box.scrollWidth <= box.clientWidth + 1; };
  new ResizeObserver(check).observe(box);
  check();
}
