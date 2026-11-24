// Generates "product catalouge/catalogue-review.md": every catalogue line next to how the
// website shows it, plus the open questions. Run: npm run catalogue:review
// (Node 22.6+ strips TypeScript types, so the data file is imported directly.)
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const { products } = await import('../src/data/products.ts')

const vehicles = {
  activa: 'Activa', apache: 'Apache', bajaj: 'Bajaj (all models)', 'ct-100': 'CT 100', discover: 'Discover',
  jupiter: 'Jupiter', 'kinetic-honda': 'Kinetic Honda', maestro: 'Maestro', 'passion-pro': 'Passion Pro',
  pulsar: 'Pulsar', 'royal-enfield': 'Royal Enfield', 'rx-100': 'RX 100', 'scooty-pep': 'Scooty Pep', shine: 'Shine',
  splendor: 'Splendor', suzuki: 'Suzuki', szr: 'SZR', tvs: 'TVS', unicorn: 'Unicorn', 'xl-super': 'XL Super',
  yamaha: 'Yamaha', 'yamaha-fz': 'Yamaha FZ', 'yamaha-ray': 'Yamaha Ray',
}
const categoryLabels = {
  washers: 'Washers', clips: 'Clips & Pins', screws: 'Screws', nuts: 'Nuts', bolts: 'Bolts',
  kits: 'Sets & Special Kits', other: 'Other Components',
}
const cell = (s) => (s ?? '').toString().replace(/\|/g, '\\|')

const questions = []
const lines = []
let n = 0
for (const p of products) {
  lines.push(`\n### ${p.name}  \n*${categoryLabels[p.category]} · ${p.source.ref}*\n`)
  if (p.availabilityNote) lines.push(`Note shown: **${p.availabilityNote}**\n`)
  if (p.specs?.length) lines.push(p.specs.map((s) => `Shown as: **${s.label}: ${s.value}**`).join('  \n') + '\n')
  if (!p.variants?.length) {
    lines.push('_No individual sizes listed in the catalogue._')
    continue
  }
  lines.push('| # | Catalogue wording | Website size | Website description | Fits | ? |')
  lines.push('|---|---|---|---|---|---|')
  for (const v of p.variants) {
    n++
    let q = ''
    if (v.review) {
      // Group identical questions so each is answered once.
      let entry = questions.find((x) => x.q === v.review)
      if (!entry) questions.push((entry = { q: v.review, refs: [] }))
      entry.refs.push({ n, product: p.name, raw: v.raw })
      q = `Q${questions.indexOf(entry) + 1}`
    }
    lines.push(
      `| ${n} | ${cell(v.raw)} | ${cell(v.size)} | ${cell(v.description)} | ${cell((v.fitment ?? []).map((f) => vehicles[f]).join(', '))} | ${q} |`,
    )
  }
}

const out = `# ARS TRADERS — Website catalogue review

Generated from \`Website/src/data/products.ts\` on ${new Date().toLocaleDateString('en-CA')}.
Source: **ARSTraders.pdf** (35 pages).

Please check the website wording against your catalogue, and answer the questions in section 1.
Reply with the question or line number and the correction — e.g. "Q6 / #107: should be 'Hump bush bolt'".

## Summary

- **${products.length} products** in 7 categories, **${n} size / item lines**.
- Spelling has been corrected for the website (e.g. "bold" → bolt, "calliber" → caliper, "sliencer" → silencer,
  "footrost" → footrest, "engg" → engine, "carborator" → carburettor, "axel" → axle, "sheild" → shield).
- Short vehicle codes were expanded: spl → Splendor, pul → Pulsar, act → Activa, xl sup / xlsp → XL Super,
  pep → Scooty Pep, uni → Unicorn, dis → Discover, fz → Yamaha FZ, ray → Yamaha Ray.
- "OE" labels are shown as **OEM** throughout, as instructed by ARS.
- Sizes are shown as listed ("10 × 15") — no units or meanings have been added.
- **Not published:** the plate-washer price on page 27 ("25p/50p/1Rs"). Tell us if you want prices shown.
- **Naming decisions** (please confirm):
  - "Washer Phase Screw" (page 34) is shown as **Washer Face Screw**, as in the product index on page 2.
  - "19 mm Bolt" (index) is shown as **19mm Collar Bolt**, as on page 6.
  - Shield clips, special kits, rare items and common items are each **one product** with several items,
    matching how the catalogue pages group them.

## 1. Questions (${questions.length})

| Q | Question | Applies to (line #: product — catalogue wording) |
|---|---|---|
${questions
  .map((q, i) => `| Q${i + 1} | ${cell(q.q)} | ${q.refs.map((r) => `#${r.n}: ${cell(r.product)} — “${cell(r.raw)}”`).join('<br>')} |`)
  .join('\n')}

## 2. All lines — catalogue wording vs website
${lines.join('\n')}
`

const target = fileURLToPath(new URL('../../product catalouge/catalogue-review.md', import.meta.url))
writeFileSync(target, out)
console.log(`Wrote ${target}\n${products.length} products, ${n} lines, ${questions.length} questions`)
