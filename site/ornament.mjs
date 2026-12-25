// Islamic ornament drawn from its geometry: a girih lattice and a manuscript shamsa.
const f = (n) => +n.toFixed(1);
const at = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [f(r * Math.cos(a)), f(r * Math.sin(a))];
};
const around = (n, draw, offset = 0) => Array.from({ length: n }, (_, i) => draw((360 / n) * (i + offset), i)).join('');

/** Hankin's method: two rays leave each edge midpoint and end where the next edge's ray crosses them. */
function strapwork(cx, cy, sides, side, turn, angle) {
  const apothem = side / 2 / Math.tan(Math.PI / sides);
  const half = Math.PI / sides;
  // Neighbouring rays meet on the line through the corner between their edges
  const radius = apothem * (Math.cos(half) - Math.sin(half) * Math.tan(angle - half));
  const p = (r, a) => `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`;
  let d = '';
  for (let i = 0; i < sides; i++) {
    const mid = turn + 2 * half * i;
    d += `M${p(apothem, mid)}L${p(radius, mid + half)}L${p(apothem, mid + 2 * half)}`;
  }
  return d;
}

/** Repeating tile of the eight-fold lattice: octagons on the corners of a square grid, squares between. */
export function lattice() {
  const T = 140;
  const side = T / (1 + Math.SQRT2);
  const angle = (67.5 * Math.PI) / 180;
  let d = strapwork(T / 2, T / 2, 4, side, Math.PI / 4, angle);
  for (const [x, y] of [[0, 0], [T, 0], [0, T], [T, T]]) d += strapwork(x, y, 8, side, 0, angle);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}" viewBox="0 0 ${T} ${T}" fill="none" stroke-linejoin="round"><path d="${d}" stroke="#e2ba66" stroke-width="5"/><path d="${d}" stroke="#08211b" stroke-width="3"/></svg>`;
}

const petal = (r0, r1, width) => {
  const [x0, y0] = at(r0, -width);
  const [x1, y1] = at(r0, width);
  const h = r1 - r0;
  const w = x1 * 1.12;
  return `M${x0} ${y0}C${f(-w * 1.15)} ${f(-r0 - h * 0.45)} ${f(-w * 0.42)} ${f(-r0 - h * 0.62)} 0 ${-r1}C${f(w * 0.42)} ${f(-r0 - h * 0.62)} ${f(w * 1.15)} ${f(-r0 - h * 0.45)} ${x1} ${y1}`;
};
const drop = (y, len, w) => `M0 ${-y - len}C${w} ${f(-y - len * 0.45)} ${w} ${-y} 0 ${-y}C${-w} ${-y} ${-w} ${f(-y - len * 0.45)} 0 ${-y - len}Z`;
const star = (n, k, r) =>
  Array.from({ length: n }, (_, i) => `M${at(r, (360 / n) * i)}L${at(r, (360 / n) * (i + k))}`).join('');

/** The sun-shaped medallion that opens illuminated copies of the Qur'an. */
export function shamsa() {
  const turned = (deg, inner) => `<g transform="rotate(${f(deg)})">${inner}</g>`;
  const outer =
    around(72, (deg, i) => {
      const [end, size] = i % 3 ? [446, 1.9] : i % 2 ? [474, 2.6] : [496, 3.6];
      return turned(deg, `<path class="ray" d="M0 -380V${-end + size * 5}"/><path class="gilt" d="${drop(end - size * 5, size * 5, size)}"/><circle class="gilt" cy="${f(-end + size * 5 + 4)}" r="${f(size * 0.5)}"/>`);
    }) +
    around(24, (deg) => turned(deg, `<path class="petal back" d="${petal(312, 404, 7.4)}"/><path class="gilt soft" d="${drop(376, 15, 3)}"/>`), 0.5) +
    around(24, (deg) =>
      turned(
        deg,
        `<path class="petal" d="${petal(312, 418, 7.4)}"/><path class="line" d="${petal(314, 404, 5.8)}"/>
<path class="gilt" d="${drop(346, 28, 5)}"/><path class="gilt soft" d="M-2 -342C-15 -344 -21 -353 -18 -366C-14 -356 -8 -349 -2 -346ZM2 -342C15 -344 21 -353 18 -366C14 -356 8 -349 2 -346Z"/><circle class="gilt" cy="-335" r="2.8"/><circle class="gilt" cy="-383" r="1.7"/><circle class="gilt" cy="-324" r="1.5"/>`,
      ),
    );
  const d = star(24, 7, 288) + star(24, 9, 288) + star(24, 10, 288);
  const inner = `<circle class="ground" r="314"/><circle class="rim" r="314"/><circle class="line" r="306"/><circle class="line" r="290"/>
<path class="strap" d="${d}"/><path class="strap-core" d="${d}"/>
${around(96, (deg) => turned(deg, '<circle class="gilt" cy="-298" r="2.5"/>'))}`;
  const svg = (name, body) => `<svg class="${name}" viewBox="-500 -500 1000 1000" aria-hidden="true">${body}</svg>`;
  return `<div class="shamsa" aria-hidden="true"><svg width="0" height="0"><defs><linearGradient id="gilt" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fbeebc"/><stop offset=".5" stop-color="#d9a94e"/><stop offset="1" stop-color="#8f6420"/></linearGradient><linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#124a3d"/><stop offset="1" stop-color="#08251f"/></linearGradient></defs></svg>${svg('outer', outer)}${svg('inner', inner)}</div>`;
}
