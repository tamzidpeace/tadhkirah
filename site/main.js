const { names, dhikr, text } = JSON.parse(document.getElementById('data').textContent);
const lang = document.documentElement.lang;
const digits = (n) => n.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US');
const $ = (id) => document.getElementById(id);

// The app's night sky, behind the whole page. Nearer stars move more with the scroll.
const sky = $('stars');
const ctx = sky.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stars = [];
const drawSky = () => {
  const w = innerWidth;
  const h = sky.clientHeight;
  ctx.clearRect(0, 0, w, h);
  for (const s of stars) {
    if (!still) {
      s.phase += s.speed;
      s.x = (s.x + s.vx + w) % w;
      s.y += s.vy;
    }
    const y = (((s.y - scrollY * s.depth) % h) + h) % h;
    ctx.globalAlpha = s.alpha * (s.mote ? 1 : 0.55 + 0.45 * Math.sin(s.phase));
    ctx.fillStyle = s.gold ? '#f4d890' : '#6fe3ba';
    ctx.beginPath();
    ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!still) requestAnimationFrame(drawSky);
};
const seedSky = () => {
  const ratio = Math.min(devicePixelRatio, 2);
  const w = innerWidth;
  const h = sky.clientHeight;
  sky.width = w * ratio;
  sky.height = h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const rand = Math.random;
  const spread = (least, most, per) => Math.min(most, Math.max(least, Math.floor((w * h) / per)));
  const star = () => ({ r: rand() * 1.4 + 0.45, alpha: rand() * 0.6 + 0.25, vx: 0, vy: 0, depth: rand() * 0.1, gold: rand() > 0.48 });
  const mote = () => ({ mote: true, r: rand() * 2 + 1.1, alpha: rand() * 0.26 + 0.1, vx: (rand() - 0.5) * 0.16, vy: -0.06 - rand() * 0.16, depth: 0.15 + rand() * 0.2, gold: true });
  stars = [...Array.from({ length: spread(60, 170, 8500) }, star), ...Array.from({ length: spread(12, 34, 42000) }, mote)];
  for (const s of stars) Object.assign(s, { x: rand() * w, y: rand() * h, phase: rand() * 6.3, speed: 0.008 + rand() * 0.018 });
  if (still) drawSky();
};
seedSky();
drawSky();
let skyWidth = innerWidth;
addEventListener('resize', () => {
  // Phones fire resize when the address bar hides; only a new width needs a new sky
  if (innerWidth !== skyWidth) seedSky();
  skyWidth = innerWidth;
});

// Hero: the card for the visitor's own time of day comes first
const hours = [...document.querySelectorAll('.hours button')];
const show = (button) => {
  hours.forEach((b, i) => {
    b.setAttribute('aria-pressed', String(b === button));
    $(b.getAttribute('aria-controls')).classList.toggle('shown', b === button);
    if (b === button) document.querySelector('.shamsa').style.setProperty('--turn', `${i * 22.5}deg`);
  });
  document.body.dataset.hour = button.getAttribute('aria-controls');
};
const hour = new Date().getHours();
show(hours.filter((b) => Number(b.dataset.from) <= hour).pop() ?? hours.at(-1));
hours.forEach((b, i) => {
  b.addEventListener('click', () => show(b));
  // The line under the chosen time fills in 10 seconds (style.css), then the next card comes
  b.addEventListener('animationend', () => show(hours[(i + 1) % hours.length]));
});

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
  svg.querySelector(':scope > path').setAttribute(
    'd',
    `M0 22Q${width / 2} ${22 + (height - 60) * 2} ${width} 22`,
  );
  $('count').textContent = digits(count);
  $('target').textContent = `/${digits(target)}`;
};
const thread = () => {
  circles.forEach((c) => c.remove());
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
