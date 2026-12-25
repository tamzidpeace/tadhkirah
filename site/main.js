const { names, dhikr, text } = JSON.parse(document.getElementById('data').textContent);
const lang = document.documentElement.lang;
const digits = (n) => n.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US');
const $ = (id) => document.getElementById(id);

// Arcade: the arch for the visitor's own time of day stands open
const arcade = document.querySelector('.arcade');
const arches = [...arcade.children];
const open = (arch) => {
  for (const a of arches) {
    a.classList.toggle('open', a === arch);
    a.querySelector('button').setAttribute('aria-expanded', String(a === arch));
  }
};
const hour = new Date().getHours();
const now = arches.filter((a) => Number(a.dataset.from) <= hour).pop() ?? arches.at(-1);
open(now);
arcade.scrollLeft = now.offsetLeft - (arcade.clientWidth - now.clientWidth) / 2;
arches.forEach((arch) => arch.addEventListener('click', () => open(arch)));

// Card with a name of Allah on its back
const turner = $('turner');
const back = [...turner.querySelectorAll('.back p')];
let turns = 0;
let last = -1;
const turnCard = () => {
  turns += 1;
  if (turns % 2) {
    let i;
    do i = Math.floor(Math.random() * names.length);
    while (i === last);
    last = i;
    back.forEach((p, k) => (p.textContent = names[i][k]));
  }
  turner.style.setProperty('--turn', `${turns * 180}deg`);
  turner.classList.toggle('turned', turns % 2 === 1);
  $('turn').textContent = turns % 2 ? text.again : text.turn;
};
$('turn').addEventListener('click', () => {
  // From the back, a full turn leads straight to the next name
  if (turns % 2) {
    turnCard();
    setTimeout(turnCard, 380);
  } else turnCard();
});
turner.addEventListener('click', turnCard);

// Tasbih: beads hang on a string and each tap pulls one across the gap
const svg = $('beads');
const NS = 'http://www.w3.org/2000/svg';
let set = 0;
let count = 0;
let circles = [];
const place = () => {
  const width = svg.clientWidth;
  const height = svg.clientHeight;
  const target = dhikr[set].target;
  const gap = Math.max(56, width * 0.09);
  const step = (width - gap - 24) / target;
  const radius = Math.min(step * 0.49, 19);
  const y = (x) => 22 + (height - 60) * 4 * (x / width) * (1 - x / width);
  circles.forEach((c, i) => {
    const x = 12 + step * (i + 0.5) + (i < count ? 0 : gap);
    c.setAttribute('r', radius);
    c.style.transform = `translate(${x}px, ${y(x)}px)`;
    c.classList.toggle('on', i < count);
  });
  svg.querySelector('path').setAttribute(
    'd',
    `M0 22Q${width / 2} ${22 + (height - 60) * 2} ${width} 22`,
  );
  $('count').textContent = digits(count);
  $('target').textContent = `/${digits(target)}`;
};
const thread = () => {
  svg.replaceChildren(document.createElementNS(NS, 'path'));
  circles = Array.from({ length: dhikr[set].target }, () => svg.appendChild(document.createElementNS(NS, 'circle')));
  $('dhikr-ar').textContent = dhikr[set].ar;
  $('dhikr-tr').textContent = dhikr[set].tr;
  place();
};
const start = () => {
  set = 0;
  count = 0;
  thread();
};
$('string').addEventListener('click', () => {
  if (count === dhikr[set].target) {
    if (set === dhikr.length - 1) return start();
    set += 1;
    count = 0;
    thread();
  }
  count += 1;
  place();
  if (count === dhikr[set].target && set === dhikr.length - 1) $('dhikr-tr').textContent = text.done;
});
$('reset').addEventListener('click', start);
start();
new ResizeObserver(place).observe(svg);
