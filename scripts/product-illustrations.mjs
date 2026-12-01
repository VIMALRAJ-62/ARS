// PRODUCT ILLUSTRATIONS — draws a consistent set of representative product images (SVG)
// into public/images/products/illustrations/. They are used only for products that have
// no real ARS photo yet (see src/data/productIllustrations.ts) and are labelled
// "Illustration" on the site. Run: npm run illustrations
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'products', 'illustrations')
mkdirSync(OUT, { recursive: true })

/* ------------------------------------------------------------------ */
/* Palettes & gradients                                                 */
/* ------------------------------------------------------------------ */
// 6 stops across a cylinder: shadow -> mid -> highlight -> mid -> dark -> rim
const PAL = {
  steel: ['#56606b', '#97a1ac', '#eef1f4', '#c2c9d1', '#7b8590', '#4a525c'],
  zinc: ['#58667a', '#9eabba', '#f3f7fb', '#c4cfda', '#7f8c9b', '#4c5868'],
  alu: ['#858d96', '#c6ccd3', '#fdfdfe', '#dfe3e8', '#a8b0b8', '#78808a'],
  copper: ['#6a3519', '#b6683a', '#f6bc93', '#db8d5b', '#9a522c', '#572a14'],
  gold: ['#6b5820', '#b99a3c', '#f6e39a', '#d9bf66', '#9c8233', '#5c4c1b'],
  dark: ['#121417', '#353b42', '#7c858f', '#4a525a', '#262b31', '#0e1013'],
  brass: ['#684b15', '#b78c33', '#f8de90', '#d8b158', '#9a772a', '#574011'],
  rubber: ['#050607', '#1c2024', '#545b63', '#2a2f34', '#111417', '#040506'],
}
const OFFS = [0, 0.14, 0.38, 0.56, 0.8, 1]

function gradients() {
  let s = ''
  for (const [n, c] of Object.entries(PAL)) {
    const stops = c.map((col, i) => `<stop offset="${OFFS[i]}" stop-color="${col}"/>`).join('')
    s += `<linearGradient id="${n}-h" x1="0" x2="1" y1="0" y2="0">${stops}</linearGradient>`
    s += `<linearGradient id="${n}-v" x1="0" x2="0" y1="0" y2="1">${stops}</linearGradient>`
    // flat-face shades for hex faces / tops (light top -> darker bottom)
    s += `<linearGradient id="${n}-fl" x1="0" x2="0.4" y1="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>`
    s += `<linearGradient id="${n}-fm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`
    s += `<linearGradient id="${n}-fd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`
    s += `<linearGradient id="${n}-top" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset="0.55" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`
  }
  return s
}

const DEFS = `<defs>
<!-- Flat background = BG_COLOR, so the drawing blends seamlessly into any frame shape on the site.
     Kept as a gradient id because cut-outs (spring-washer gap, circlip holes) are filled with it. -->
<radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="400" cy="250" r="560"><stop offset="0" stop-color="#f2f5f8"/><stop offset="1" stop-color="#f2f5f8"/></radialGradient>
<filter id="blur" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="hole" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0d1014"/><stop offset="1" stop-color="#3a414a"/></linearGradient>
<linearGradient id="nylon" x1="0" x2="1"><stop offset="0" stop-color="#1d4fb0"/><stop offset="0.45" stop-color="#5b8ff0"/><stop offset="1" stop-color="#1a43a0"/></linearGradient>
${gradients()}
</defs>`

const f = (n) => Math.round(n * 10) / 10
const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img">${DEFS}<rect width="800" height="600" fill="url(#bg)"/>${body}</svg>`
const shadow = (cx, cy, rx, ry = rx * 0.13, o = 0.2) =>
  `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="#101c2c" opacity="${o}" filter="url(#blur)"/>`

/* ------------------------------------------------------------------ */
/* Primitives — side views (vertical parts, head at top)               */
/* ------------------------------------------------------------------ */

/** Threaded shank from y0 to y1, diameter d, optional pointed tip. */
function threads(cx, y0, y1, d, pitch, pal, { point = false } = {}) {
  const r = d / 2
  const dep = d * 0.085
  const tip = point ? d * 1.1 : d * 0.18
  const yEnd = y1 - tip
  const L = []
  const R = []
  let k = 0
  for (let y = y0; y <= yEnd; y += pitch / 2, k++) {
    L.push([cx - r + (k % 2 ? dep : 0), y])
    R.push([cx + r - ((k + 1) % 2 ? dep : 0), y + pitch / 4])
  }
  const bottom = point ? [[cx, y1]] : [[cx - r + dep * 1.6, y1], [cx + r - dep * 1.6, y1]]
  const pts = [...L, ...bottom, ...R.reverse()]
  let s = `<path d="M${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' L')} Z" fill="url(#${pal}-h)"/>`
  for (let y = y0 + pitch * 0.3; y < yEnd - pitch * 0.2; y += pitch) {
    s += `<path d="M${f(cx - r + dep)},${f(y)} L${f(cx + r - dep)},${f(y + pitch * 0.32)}" stroke="#000" stroke-opacity=".28" stroke-width="${f(Math.max(1.4, d * 0.05))}"/>`
    s += `<path d="M${f(cx - r + dep)},${f(y + pitch * 0.22)} L${f(cx + r - dep)},${f(y + pitch * 0.54)}" stroke="#fff" stroke-opacity=".38" stroke-width="${f(Math.max(1, d * 0.035))}"/>`
  }
  return s
}

/** Plain (unthreaded) cylinder section. */
const plain = (cx, y0, y1, d, pal) =>
  `<rect x="${f(cx - d / 2)}" y="${f(y0)}" width="${f(d)}" height="${f(y1 - y0)}" fill="url(#${pal}-h)"/>`

/** Hex head / nut seen from the side: three visible faces. */
function hexSide(cx, y0, w, h, pal) {
  const a = w * 0.25
  const x0 = cx - w / 2
  const ch = Math.min(6, h * 0.12)
  return (
    `<path d="M${f(x0)},${f(y0 + ch)} L${f(x0 + a)},${f(y0)} L${f(x0 + a)},${f(y0 + h)} L${f(x0)},${f(y0 + h - ch * 0.6)} Z" fill="url(#${pal}-fd)"/>` +
    `<rect x="${f(x0 + a)}" y="${f(y0)}" width="${f(w - 2 * a)}" height="${f(h)}" fill="url(#${pal}-fl)"/>` +
    `<path d="M${f(x0 + w - a)},${f(y0)} L${f(x0 + w)},${f(y0 + ch)} L${f(x0 + w)},${f(y0 + h - ch * 0.6)} L${f(x0 + w - a)},${f(y0 + h)} Z" fill="url(#${pal}-fm)"/>` +
    `<rect x="${f(x0 + a)}" y="${f(y0)}" width="${f(w - 2 * a)}" height="${f(Math.max(2, h * 0.06))}" fill="#fff" opacity=".45"/>`
  )
}

/** Thin disc seen from the side (washer face / flange). */
function discSide(cx, y0, w, h, pal, taper = 0) {
  const x0 = cx - w / 2
  return `<path d="M${f(x0 + taper)},${f(y0)} L${f(x0 + w - taper)},${f(y0)} L${f(x0 + w)},${f(y0 + h * 0.55)} Q${f(x0 + w)},${f(y0 + h)} ${f(x0 + w - h * 0.4)},${f(y0 + h)} L${f(x0 + h * 0.4)},${f(y0 + h)} Q${f(x0)},${f(y0 + h)} ${f(x0)},${f(y0 + h * 0.55)} Z" fill="url(#${pal}-h)"/>`
}

/** Hex flange bolt ("collar bolt"). */
function flangeBolt(cx, top, { head = 70, headH = 34, shank = 40, len = 260, thread = 1, pal = 'zinc', pitch } = {}) {
  const fl = head * 1.32
  const flH = headH * 0.34
  const sTop = top + headH + flH
  const tStart = sTop + len * (1 - thread)
  let s = ''
  if (thread < 1) s += plain(cx, sTop - 1, tStart + 1, shank, pal)
  s += threads(cx, tStart, sTop + len, shank, pitch ?? shank * 0.32, pal)
  s += discSide(cx, top + headH - 1, fl, flH + 1, pal, fl * 0.12)
  s += hexSide(cx, top, head, headH, pal)
  return s
}

/** Socket head cap screw (Allen bolt). */
function allenBolt(cx, top, { head = 76, headH = 64, shank = 48, len = 250, pal = 'dark' } = {}) {
  const r = head / 2
  const k = 0.32
  let s = threads(cx, top + headH - 2, top + headH + len, shank, shank * 0.3, pal)
  s += `<path d="M${f(cx - r)},${f(top)} L${f(cx - r)},${f(top + headH - 6)} Q${f(cx - r)},${f(top + headH)} ${f(cx - r + 8)},${f(top + headH)} L${f(cx + r - 8)},${f(top + headH)} Q${f(cx + r)},${f(top + headH)} ${f(cx + r)},${f(top + headH - 6)} L${f(cx + r)},${f(top)} Z" fill="url(#${pal}-h)"/>`
  for (let x = cx - r + 6; x < cx + r - 3; x += 6) s += `<line x1="${f(x)}" y1="${f(top + 4)}" x2="${f(x)}" y2="${f(top + headH * 0.45)}" stroke="#000" stroke-opacity=".18" stroke-width="2"/>`
  s += `<ellipse cx="${f(cx)}" cy="${f(top)}" rx="${f(r)}" ry="${f(r * k)}" fill="url(#${pal}-top)"/>`
  const hr = r * 0.48
  const hex = [...Array(6)].map((_, i) => {
    const a = (Math.PI / 3) * i
    return `${f(cx + hr * Math.cos(a))},${f(top + hr * k * Math.sin(a))}`
  })
  s += `<polygon points="${hex.join(' ')}" fill="url(#hole)"/>`
  return s
}

/** Pan / dome head screw. opts: washer (integrated washer face), recess ('cross' | 'none') */
function panScrew(cx, top, { head = 74, headH = 30, shank = 34, len = 230, pal = 'zinc', washer = false, point = false, pitch } = {}) {
  const r = head / 2
  let s = ''
  const hb = top + headH
  const wH = washer ? headH * 0.28 : 0
  s += threads(cx, hb + wH - 2, hb + wH + len, shank, pitch ?? shank * 0.32, pal, { point })
  if (washer) s += discSide(cx, hb - 1, head * 1.42, wH + 1, pal)
  s += `<path d="M${f(cx - r)},${f(hb)} L${f(cx - r)},${f(hb - headH * 0.35)} Q${f(cx - r)},${f(top)} ${f(cx)},${f(top)} Q${f(cx + r)},${f(top)} ${f(cx + r)},${f(hb - headH * 0.35)} L${f(cx + r)},${f(hb)} Z" fill="url(#${pal}-h)"/>`
  s += cross(cx, top + headH * 0.22, head * 0.42, headH * 0.16)
  return s
}

/** Phillips cross recess seen at a shallow angle. */
const cross = (cx, cy, w, h) =>
  `<path d="M${f(cx - w / 2)},${f(cy)} L${f(cx + w / 2)},${f(cy)} M${f(cx)},${f(cy - h)} L${f(cx)},${f(cy + h)}" stroke="#1a1f25" stroke-opacity=".75" stroke-width="${f(Math.max(3, w * 0.13))}" stroke-linecap="round"/>`

/** Countersunk screw (optionally self-tapping with point). */
function cskScrew(cx, top, { head = 92, headH = 40, shank = 34, len = 230, pal = 'zinc', point = false, socket = false, pitch } = {}) {
  const r = head / 2
  const k = 0.26
  let s = threads(cx, top + headH - 2, top + headH + len, shank, pitch ?? shank * 0.32, pal, { point })
  s += `<path d="M${f(cx - r)},${f(top)} L${f(cx + r)},${f(top)} L${f(cx + shank / 2)},${f(top + headH)} L${f(cx - shank / 2)},${f(top + headH)} Z" fill="url(#${pal}-h)"/>`
  s += `<ellipse cx="${f(cx)}" cy="${f(top)}" rx="${f(r)}" ry="${f(r * k)}" fill="url(#${pal}-top)"/>`
  if (socket) {
    const hr = r * 0.4
    const hex = [...Array(6)].map((_, i) => `${f(cx + hr * Math.cos((Math.PI / 3) * i))},${f(top + hr * k * Math.sin((Math.PI / 3) * i))}`)
    s += `<polygon points="${hex.join(' ')}" fill="url(#hole)"/>`
  } else s += cross(cx, top, head * 0.44, r * k * 0.6)
  return s
}

/* ------------------------------------------------------------------ */
/* Primitives — 3/4 views (nuts, washers)                               */
/* ------------------------------------------------------------------ */
const K = 0.48 // vertical squash for 3/4 views

/** Washer seen from above-front. */
function washer(cx, cy, Ro, Ri, t, pal) {
  const ro = Ro * K
  const ri = Ri * K
  return (
    `<path d="M${f(cx - Ro)},${f(cy)} A${f(Ro)},${f(ro)} 0 0 0 ${f(cx + Ro)},${f(cy)} L${f(cx + Ro)},${f(cy + t)} A${f(Ro)},${f(ro)} 0 0 1 ${f(cx - Ro)},${f(cy + t)} Z" fill="url(#${pal}-h)"/>` +
    `<path d="M${f(cx - Ro)},${f(cy)} A${f(Ro)},${f(ro)} 0 1 0 ${f(cx + Ro)},${f(cy)} A${f(Ro)},${f(ro)} 0 1 0 ${f(cx - Ro)},${f(cy)} Z M${f(cx - Ri)},${f(cy)} A${f(Ri)},${f(ri)} 0 1 0 ${f(cx + Ri)},${f(cy)} A${f(Ri)},${f(ri)} 0 1 0 ${f(cx - Ri)},${f(cy)} Z" fill="url(#${pal}-top)" fill-rule="evenodd"/>` +
    `<path d="M${f(cx - Ri)},${f(cy)} A${f(Ri)},${f(ri)} 0 0 1 ${f(cx + Ri)},${f(cy)} L${f(cx + Ri)},${f(cy + t)} A${f(Ri)},${f(ri)} 0 0 0 ${f(cx - Ri)},${f(cy + t)} Z" fill="url(#${pal}-fd)"/>` +
    `<path d="M${f(cx - Ro * 0.86)},${f(cy - ro * 0.22)} A${f(Ro * 0.9)},${f(ro * 0.9)} 0 0 1 ${f(cx + Ro * 0.2)},${f(cy - ro * 0.9)}" stroke="#fff" stroke-opacity=".55" stroke-width="${f(Math.max(2, (Ro - Ri) * 0.12))}" fill="none" stroke-linecap="round"/>`
  )
}

/** Split spring washer. */
function springWasher(cx, cy, Ro, Ri, t, pal) {
  const gap = `<path d="M${f(cx + Ro * 0.25)},${f(cy + Ro * K * 0.86)} L${f(cx + Ro * 0.42)},${f(cy + Ro * K * 0.82)} L${f(cx + Ri * 0.5)},${f(cy + Ri * K * 0.72 - t)} L${f(cx + Ri * 0.32)},${f(cy + Ri * K * 0.78 - t)} Z" fill="url(#bg)"/>`
  const gapSide = `<path d="M${f(cx + Ro * 0.25)},${f(cy + Ro * K * 0.86)} L${f(cx + Ro * 0.25)},${f(cy + Ro * K * 0.86 + t * 1.6)} L${f(cx + Ro * 0.42)},${f(cy + Ro * K * 0.82 + t * 1.6)} L${f(cx + Ro * 0.42)},${f(cy + Ro * K * 0.82)} Z" fill="url(#bg)"/>`
  return washer(cx, cy, Ro, Ri, t * 1.6, pal) + gap + gapSide
}

/** Hex nut in 3/4 view. opts: flange, nylon (insert collar), dome (cap nut). */
function nut(cx, cy, R, H, pal, { flange = false, nylon = false, dome = false } = {}) {
  const V = [...Array(6)].map((_, i) => {
    const a = (Math.PI / 3) * i
    return [cx + R * Math.cos(a), cy + R * K * Math.sin(a)]
  })
  let s = ''
  if (flange) {
    const Rf = R * 1.3
    const fh = H * 0.28
    const fy = cy + H
    s += `<path d="M${f(cx - Rf)},${f(fy - fh)} A${f(Rf)},${f(Rf * K)} 0 0 0 ${f(cx + Rf)},${f(fy - fh)} L${f(cx + Rf)},${f(fy)} A${f(Rf)},${f(Rf * K)} 0 0 1 ${f(cx - Rf)},${f(fy)} Z" fill="url(#${pal}-h)"/>`
    s += `<ellipse cx="${f(cx)}" cy="${f(fy - fh)}" rx="${f(Rf)}" ry="${f(Rf * K)}" fill="url(#${pal}-top)"/>`
    // serrations hint on flange underside edge
    for (let i = 0; i < 18; i++) {
      const a = Math.PI * (i / 17)
      const x = cx - Rf * Math.cos(a)
      const y = fy + Rf * K * Math.sin(a)
      s += `<line x1="${f(x)}" y1="${f(y - 3)}" x2="${f(x)}" y2="${f(y + 1)}" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`
    }
  }
  const faces = [
    [0, 1, `url(#${pal}-fm)`],
    [1, 2, `url(#${pal}-fl)`],
    [2, 3, `url(#${pal}-fd)`],
  ]
  const hTop = flange ? H * 0.72 : H
  for (const [i, j, fill] of faces) {
    const [a, b] = [V[i], V[j]]
    s += `<polygon points="${f(a[0])},${f(a[1])} ${f(b[0])},${f(b[1])} ${f(b[0])},${f(b[1] + hTop)} ${f(a[0])},${f(a[1] + hTop)}" fill="${fill}"/>`
  }
  s += `<polygon points="${V.map(([x, y]) => `${f(x)},${f(y)}`).join(' ')}" fill="url(#${pal}-top)"/>`
  s += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(R * 0.86)}" ry="${f(R * 0.86 * K)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.5"/>`
  if (dome) {
    const rd = R * 0.78
    s += `<path d="M${f(cx - rd)},${f(cy)} A${f(rd)},${f(rd * K)} 0 0 0 ${f(cx + rd)},${f(cy)} A${f(rd)},${f(rd * 1.05)} 0 0 0 ${f(cx - rd)},${f(cy)} Z" fill="url(#${pal}-h)"/>`
    s += `<ellipse cx="${f(cx - rd * 0.28)}" cy="${f(cy - rd * 0.62)}" rx="${f(rd * 0.22)}" ry="${f(rd * 0.12)}" fill="#fff" opacity=".7"/>`
    return s
  }
  if (nylon) {
    const rc = R * 0.84
    const ch = H * 0.34
    s += `<path d="M${f(cx - rc)},${f(cy - ch)} A${f(rc)},${f(rc * K)} 0 0 0 ${f(cx + rc)},${f(cy - ch)} L${f(cx + rc)},${f(cy)} A${f(rc)},${f(rc * K)} 0 0 1 ${f(cx - rc)},${f(cy)} Z" fill="url(#${pal}-h)"/>`
    s += `<ellipse cx="${f(cx)}" cy="${f(cy - ch)}" rx="${f(rc)}" ry="${f(rc * K)}" fill="url(#${pal}-top)"/>`
    s += `<ellipse cx="${f(cx)}" cy="${f(cy - ch)}" rx="${f(rc * 0.74)}" ry="${f(rc * 0.74 * K)}" fill="url(#nylon)"/>`
    s += `<ellipse cx="${f(cx)}" cy="${f(cy - ch + 1)}" rx="${f(rc * 0.46)}" ry="${f(rc * 0.46 * K)}" fill="url(#hole)"/>`
    return s
  }
  s += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(R * 0.48)}" ry="${f(R * 0.48 * K)}" fill="url(#hole)"/>`
  for (let i = 1; i <= 2; i++) s += `<ellipse cx="${f(cx)}" cy="${f(cy + i * 3)}" rx="${f(R * 0.44)}" ry="${f(R * 0.44 * K)}" fill="none" stroke="#7d8792" stroke-opacity=".35" stroke-width="1.5"/>`
  return s
}

/* ------------------------------------------------------------------ */
/* Other parts                                                          */
/* ------------------------------------------------------------------ */
function circlip(cx, cy, R, w, pal) {
  const a0 = Math.PI * 0.62
  const a1 = Math.PI * 2.38
  const pt = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  const [x0, y0] = pt(a0, R)
  const [x1, y1] = pt(a1, R)
  let s = `<path d="M${f(x0)},${f(y0)} A${R},${R} 0 1 1 ${f(x1)},${f(y1)}" fill="none" stroke="url(#${pal}-h)" stroke-width="${w}" stroke-linecap="round"/>`
  s += `<path d="M${f(x0)},${f(y0)} A${R},${R} 0 1 1 ${f(x1)},${f(y1)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="${f(w * 0.22)}" transform="translate(-2,-3)"/>`
  for (const a of [a0, a1]) {
    const [ex, ey] = pt(a, R * 0.98)
    s += `<circle cx="${f(ex)}" cy="${f(ey)}" r="${f(w * 1.05)}" fill="url(#${pal}-top)"/><circle cx="${f(ex)}" cy="${f(ey)}" r="${f(w * 0.42)}" fill="url(#bg)"/>`
  }
  return s
}

function cotterPin(x, y, len, w, rot, pal) {
  const eye = w * 1.6
  return `<g transform="translate(${x},${y}) rotate(${rot})">
<path d="M${-w * 0.55},${len} L${-w * 0.55},0 A${eye},${eye} 0 1 1 ${w * 0.55},0 L${w * 0.55},${len * 0.82}" fill="none" stroke="url(#${pal}-h)" stroke-width="${w}" stroke-linecap="round"/>
<path d="M${-w * 0.55 - w * 0.2},${len - 10} L${-w * 0.55 - w * 0.2},0 A${eye},${eye} 0 1 1 ${w * 0.35},-2" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="${w * 0.22}"/>
</g>`
}

function oring(cx, cy, R, w, rot = 0) {
  return `<g transform="rotate(${rot} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${f(R * K)}" fill="none" stroke="url(#rubber-v)" stroke-width="${w}"/><ellipse cx="${cx}" cy="${f(cy - w * 0.18)}" rx="${R}" ry="${f(R * K)}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="${f(w * 0.2)}"/></g>`
}

function bladeFuse(cx, top, color, text, textColor = '#fff') {
  const w = 110
  return `<g>
<rect x="${cx - 34}" y="${top + 170}" width="22" height="92" rx="3" fill="url(#steel-h)"/><rect x="${cx + 12}" y="${top + 170}" width="22" height="92" rx="3" fill="url(#steel-h)"/>
<rect x="${cx - w / 2}" y="${top + 60}" width="${w}" height="120" rx="10" fill="${color}" opacity=".78"/>
<path d="M${cx - 23},${top + 172} L${cx - 23},${top + 150} L${cx - 8},${top + 142} L${cx + 8},${top + 150} L${cx + 23},${top + 142} L${cx + 23},${top + 172}" fill="none" stroke="#eef2f6" stroke-width="3.5" stroke-linejoin="round" opacity=".85"/>
<rect x="${cx - w / 2 - 6}" y="${top}" width="${w + 12}" height="70" rx="12" fill="${color}"/>
<rect x="${cx - w / 2 + 2}" y="${top + 6}" width="${w - 4}" height="16" rx="8" fill="#fff" opacity=".28"/>
<text x="${cx}" y="${top + 52}" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="${textColor}">${text}</text>
</g>`
}

function relay(cx, top, s = 1) {
  const w = 230 * s
  const d = 120 * s
  const h = 200 * s
  const x0 = cx - (w + d * 0.6) / 2
  const y0 = top + d * 0.45
  const pins = [0.2, 0.45, 0.7, 0.32, 0.58]
  let pinSvg = ''
  pins.forEach((p, i) => {
    const px = x0 + w * p + (i > 2 ? 18 * s : 0)
    pinSvg += `<rect x="${f(px)}" y="${f(y0 + h - 10)}" width="${f(16 * s)}" height="${f(70 * s)}" rx="2" fill="url(#steel-h)"/>`
  })
  return (
    pinSvg +
    `<polygon points="${f(x0 + w)},${f(y0)} ${f(x0 + w + d * 0.6)},${f(y0 - d * 0.45)} ${f(x0 + w + d * 0.6)},${f(y0 - d * 0.45 + h)} ${f(x0 + w)},${f(y0 + h)}" fill="url(#dark-fd)"/>` +
    `<rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" rx="6" fill="url(#dark-h)"/>` +
    `<polygon points="${f(x0)},${f(y0)} ${f(x0 + d * 0.6)},${f(y0 - d * 0.45)} ${f(x0 + w + d * 0.6)},${f(y0 - d * 0.45)} ${f(x0 + w)},${f(y0)}" fill="url(#dark-top)"/>` +
    `<rect x="${f(x0 + w * 0.18)}" y="${f(y0 + h * 0.32)}" width="${f(w * 0.64)}" height="${f(h * 0.26)}" rx="4" fill="#2b3138"/>` +
    `<text x="${f(x0 + w / 2)}" y="${f(y0 + h * 0.5)}" font-family="Arial, Helvetica, sans-serif" font-size="${f(30 * s)}" font-weight="700" text-anchor="middle" fill="#aab3bd">12V</text>`
  )
}

function floatNeedle(cx, top, len = 220, d = 44, pal = 'brass') {
  let s = `<rect x="${f(cx - 4)}" y="${f(top - 34)}" width="8" height="44" rx="3" fill="url(#steel-h)"/>`
  s += `<rect x="${f(cx - d / 2)}" y="${f(top)}" width="${d}" height="${len}" rx="6" fill="url(#${pal}-h)"/>`
  for (let y = top + 24; y < top + len - 20; y += 34) s += `<rect x="${f(cx - d / 2)}" y="${f(y)}" width="${d}" height="5" fill="#000" opacity=".22"/>`
  s += `<path d="M${f(cx - d / 2 + 4)},${f(top + len)} L${f(cx + d / 2 - 4)},${f(top + len)} L${f(cx)},${f(top + len + d * 1.3)} Z" fill="url(#rubber-h)"/>`
  return s
}

function uClip(cx, cy, pal = 'gold') {
  // speed nut / U-nut: two plates joined by a bend, threaded barrel on top plate
  const w = 300
  const d = 150
  const g = 34
  const t = 12
  const x0 = cx - w / 2
  const plate = (y, fill) =>
    `<polygon points="${f(x0)},${f(y)} ${f(x0 + w)},${f(y)} ${f(x0 + w + d * 0.5)},${f(y - d * 0.42)} ${f(x0 + d * 0.5)},${f(y - d * 0.42)}" fill="${fill}"/>` +
    `<polygon points="${f(x0)},${f(y)} ${f(x0 + w)},${f(y)} ${f(x0 + w)},${f(y + t)} ${f(x0)},${f(y + t)}" fill="url(#${pal}-h)"/>`
  let s = plate(cy + g + t, `url(#${pal}-top)`)
  s += `<path d="M${f(x0)},${f(cy)} Q${f(x0 - g * 1.1)},${f(cy + (g + t) / 2 + t / 2)} ${f(x0)},${f(cy + g + t)} L${f(x0)},${f(cy + g + 2 * t)} Q${f(x0 - g * 1.6)},${f(cy + (g + t) / 2 + t / 2)} ${f(x0)},${f(cy - t * 0.2)} Z" fill="url(#${pal}-h)"/>`
  s += plate(cy, `url(#${pal}-top)`)
  const bx = x0 + w * 0.62 + d * 0.2
  const by = cy - d * 0.2
  s += nut(bx, by - 26, 46, 30, pal)
  return s
}

/* ------------------------------------------------------------------ */
/* Compositions                                                         */
/* ------------------------------------------------------------------ */
const ART = {
  'washer-aluminium': () => shadow(400, 452, 300) + washer(250, 330, 150, 64, 16, 'alu') + washer(520, 300, 128, 50, 14, 'alu') + washer(430, 432, 92, 38, 12, 'alu'),
  'washer-copper': () => shadow(400, 452, 290) + washer(255, 330, 140, 70, 14, 'copper') + washer(520, 300, 120, 58, 13, 'copper') + washer(420, 430, 88, 42, 11, 'copper'),
  'washer-plate': () => shadow(400, 452, 300) + washer(245, 330, 150, 52, 13, 'zinc') + washer(525, 300, 125, 44, 12, 'zinc') + washer(425, 432, 90, 32, 10, 'zinc'),
  'washer-axle': () => shadow(400, 460, 300) + washer(260, 320, 160, 84, 26, 'steel') + washer(530, 330, 130, 68, 22, 'steel'),
  'washer-spring': () => shadow(400, 450, 280) + springWasher(270, 320, 128, 82, 16, 'zinc') + springWasher(530, 330, 104, 66, 14, 'zinc'),
  'shield-clip': () => shadow(400, 470, 300) + `<g transform="translate(400,330) scale(1.45) translate(-380,-330)">${uClip(380, 330)}</g>`,
  circlip: () => shadow(400, 470, 290, 26, 0.12) + circlip(300, 300, 130, 24, 'dark') + circlip(560, 330, 80, 18, 'dark'),
  'cotter-pin': () => shadow(400, 490, 250) + cotterPin(340, 200, 270, 22, -18, 'zinc') + cotterPin(500, 230, 210, 18, 14, 'zinc'),
  'pan-screw': () => shadow(400, 520, 210) + panScrew(320, 110, { len: 330 }) + panScrew(510, 190, { len: 250, head: 64, shank: 30 }),
  'washer-face-screw': () => shadow(400, 520, 210) + panScrew(330, 130, { len: 300, washer: true }) + panScrew(510, 200, { len: 230, head: 62, shank: 28, washer: true }),
  'metal-screw': () => shadow(400, 530, 210) + cskScrew(330, 110, { len: 340, point: true, pitch: 15 }) + cskScrew(510, 180, { len: 270, head: 78, shank: 28, point: true, pitch: 13 }),
  'csk-screw': () => shadow(400, 520, 210) + cskScrew(320, 120, { len: 320, socket: true, pal: 'dark' }) + cskScrew(510, 180, { len: 260, head: 80, shank: 30 }),
  'phillips-screw': () => shadow(400, 470, 240) + panScrew(300, 170, { len: 200, head: 92, headH: 38, shank: 40 }) + panScrew(520, 230, { len: 150, head: 74, headH: 30, shank: 32 }),
  'sems-screw': () => shadow(400, 500, 220) + panScrew(320, 140, { len: 290, washer: true, pal: 'steel' }) + panScrew(510, 210, { len: 210, head: 62, shank: 28, washer: true, pal: 'steel' }),
  'flange-nut': () => shadow(400, 470, 290) + nut(280, 290, 108, 70, 'gold', { flange: true }) + nut(530, 320, 84, 56, 'zinc', { flange: true }),
  'nyloc-nut': () => shadow(400, 470, 290) + nut(280, 320, 108, 78, 'steel', { nylon: true }) + nut(530, 330, 82, 60, 'steel', { nylon: true }),
  'cap-nut': () => shadow(400, 470, 290) + nut(280, 330, 108, 64, 'steel', { dome: true }) + nut(530, 340, 82, 50, 'steel', { dome: true }),
  'bolt-10': () => shadow(400, 535, 200) + flangeBolt(330, 80, { head: 64, headH: 32, shank: 34, len: 380 }) + flangeBolt(500, 190, { head: 64, headH: 32, shank: 34, len: 270 }),
  'bolt-13': () => shadow(400, 540, 210) + flangeBolt(330, 70, { head: 80, headH: 38, shank: 42, len: 390, thread: 0.65 }) + flangeBolt(510, 180, { head: 80, headH: 38, shank: 42, len: 280 }),
  'bolt-17': () => shadow(400, 545, 220) + flangeBolt(330, 70, { head: 100, headH: 46, shank: 54, len: 380, thread: 0.6 }) + flangeBolt(520, 200, { head: 100, headH: 46, shank: 54, len: 250 }),
  'bolt-19': () => shadow(400, 540, 230) + flangeBolt(330, 80, { head: 112, headH: 52, shank: 62, len: 360, thread: 0.55 }) + flangeBolt(530, 220, { head: 112, headH: 52, shank: 62, len: 220 }),
  'chain-cover-bolt': () => shadow(400, 470, 260) + flangeBolt(300, 170, { head: 84, headH: 40, shank: 44, len: 220 }) + flangeBolt(510, 220, { head: 84, headH: 40, shank: 44, len: 170, pal: 'steel' }),
  'allen-bolt': () => shadow(400, 530, 220) + allenBolt(320, 90, { len: 340, pal: 'steel' }) + allenBolt(510, 190, { head: 66, headH: 56, shank: 42, len: 240, pal: 'dark' }),
  'bolt-nut': () =>
    shadow(400, 535, 230) +
    flangeBolt(320, 80, { head: 84, headH: 40, shank: 44, len: 390 }) +
    hexSide(320, 360, 92, 46, 'zinc') +
    nut(540, 400, 74, 50, 'zinc'),
  'bolt-nut-washer': () =>
    shadow(400, 535, 240) +
    flangeBolt(300, 80, { head: 84, headH: 40, shank: 44, len: 390 }) +
    discSide(300, 330, 120, 12, 'zinc') +
    hexSide(300, 344, 92, 46, 'zinc') +
    washer(540, 300, 92, 34, 11, 'zinc') +
    nut(545, 430, 66, 44, 'zinc'),
  assortment: () => {
    let s = shadow(400, 500, 330, 34, 0.18)
    s += `<rect x="90" y="130" width="620" height="360" rx="22" fill="#cfd8e3"/><rect x="104" y="144" width="592" height="332" rx="16" fill="#e9eef3"/>`
    const cells = [[110, 150], [310, 150], [510, 150], [110, 312], [310, 312], [510, 312]]
    for (const [x, y] of cells) s += `<rect x="${x}" y="${y}" width="180" height="152" rx="10" fill="#f7f9fb" stroke="#c3ccd6" stroke-width="3"/>`
    s += washer(200, 218, 48, 18, 6, 'zinc') + washer(230, 248, 40, 15, 5, 'zinc')
    s += nut(390, 218, 36, 24, 'zinc') + nut(430, 250, 30, 20, 'zinc')
    s += oring(600, 226, 46, 9) + oring(610, 248, 30, 8)
    s += `<g transform="translate(150,330) scale(0.32)">${flangeBolt(140, 40, { head: 84, headH: 40, shank: 44, len: 260 })}${flangeBolt(300, 40, { head: 84, headH: 40, shank: 44, len: 260 })}</g>`
    s += `<g transform="translate(350,330) scale(0.32)">${panScrew(140, 60, { len: 250 })}${panScrew(300, 60, { len: 250 })}</g>`
    s += washer(600, 392, 46, 22, 6, 'copper') + washer(620, 420, 36, 17, 5, 'copper')
    return s
  },
  'o-ring': () => shadow(400, 450, 280, 30, 0.14) + oring(300, 320, 150, 24) + oring(520, 300, 110, 20) + oring(470, 410, 70, 16),
  relay: () => shadow(400, 500, 230) + relay(400, 150, 1.15),
  fuse: () => shadow(400, 470, 260) + bladeFuse(230, 160, '#d7263d', '10') + bladeFuse(400, 160, '#2563eb', '15') + bladeFuse(570, 160, '#f2c230', '20', '#2a2a2a'),
  'float-needle': () => shadow(400, 480, 200) + floatNeedle(330, 120) + floatNeedle(490, 170, 180, 38, 'steel'),
  'common-items': () =>
    shadow(400, 520, 300) +
    flangeBolt(220, 110, { head: 70, headH: 34, shank: 38, len: 330 }) +
    panScrew(360, 200, { len: 240, head: 64, shank: 28 }) +
    nut(560, 260, 72, 46, 'gold', { flange: true }) +
    washer(560, 420, 84, 32, 11, 'zinc'),
}

for (const [name, draw] of Object.entries(ART)) writeFileSync(join(OUT, `${name}.svg`), svg(draw()))
console.log(`✓ ${Object.keys(ART).length} product illustrations written to public/images/products/illustrations/`)
