import type { CategoryId, Product, ProductImage, ProductSpec, ProductVariant, VehicleId } from '../types/catalogue'

/**
 * PRODUCT CATALOGUE — source of truth: product catalouge/ARSTraders.pdf
 *
 * Rules:
 * - "OE" labels are shown as "OEM" throughout (owner instruction, 2026-11-25).
 * - Only what the catalogue states. No invented materials, grades, standards,
 *   prices or stock levels. (The plate-washer price on p.27 is deliberately
 *   not published.)
 * - Display text is spelling-corrected; the exact catalogue wording is kept in
 *   each variant's `raw` field. Lines that could not be interpreted with
 *   confidence carry a `review` question for ARS.
 * - Sizes are shown as listed ("10 × 15"); units are not assumed.
 * - Product photos: only ARS's own photos (owner-approved). Products without one
 *   show a "photo coming soon" placeholder. Stock/watermarked catalogue images are not used.
 *
 * To add a product: copy an entry, give it a unique `id`/`slug`, and set its
 * `category`. Order within a category is the order shown on the site.
 */

const ALL_SIZES = 'Available in all sizes'
const ALL_VEHICLES = 'Available for all model vehicles'

/** Variant helper: v(raw catalogue text, size, description, fitment?, review?) */
function v(
  raw: string,
  size: string | undefined,
  description: string | undefined,
  fitment?: VehicleId[],
  review?: string,
): ProductVariant {
  return { raw, size, description, fitment, review }
}

interface Def {
  id: string
  name: string
  category: CategoryId
  page: number
  variants?: ProductVariant[]
  specs?: ProductSpec[]
  availabilityNote?: string
  relatedIds?: string[]
  images?: ProductImage[]
}

function product(d: Def): Product {
  return {
    id: d.id,
    slug: d.id,
    name: d.name,
    category: d.category,
    images: d.images ?? [],
    variants: d.variants,
    specs: d.specs,
    availabilityNote: d.availabilityNote,
    relatedIds: d.relatedIds,
    source: { kind: 'catalogue', ref: `ARSTraders.pdf, p. ${d.page}` },
  }
}

const SHOCK = 'Assumed "shakeabter/shakerbter/shakeupser" = shock absorber. Correct?'
const KICKER = 'Assumed "kitcher" = kicker (kick-start). Correct?'

export const products: Product[] = [
  /* ============================== WASHERS ============================== */
  product({
    id: 'aluminium-washer',
    name: 'Aluminium Washer',
    category: 'washers',
    page: 8,
    availabilityNote: ALL_SIZES,
    variants: [
      v('10mm Washer', '10 mm', undefined),
      v('13mm Washer', '13 mm', undefined),
      v('20mm Washer', '20 mm', undefined),
      v('24mm Washer', '24 mm', undefined),
    ],
    relatedIds: ['copper-washer', 'special-kits'],
  }),
  product({
    id: 'copper-washer',
    name: 'Copper Washer',
    category: 'washers',
    page: 18,
    availabilityNote: ALL_SIZES,
    variants: [
      v('10mm Washer', '10 mm', undefined),
      v('13mm Washer', '13 mm', undefined),
      v('17mm Washer', '17 mm', undefined),
      v('19mm Washer', '19 mm', undefined),
    ],
    relatedIds: ['aluminium-washer', 'plate-washer'],
  }),
  product({
    id: 'plate-washer',
    name: 'Plate Washer',
    category: 'washers',
    page: 27,
    availabilityNote: ALL_SIZES,
    variants: [
      v('8mm Washer', '8 mm', undefined),
      v('10mm Washer', '10 mm', undefined),
      v('13mm Washer', '13 mm', undefined),
    ],
    relatedIds: ['spring-washer', 'axle-washer'],
  }),
  product({
    id: 'axle-washer',
    name: 'Axle Washer',
    category: 'washers',
    page: 9,
    availabilityNote: ALL_SIZES,
    variants: [
      v('17mm Washer', '17 mm', undefined),
      v('19mm Washer', '19 mm', undefined),
      v('22mm Washer', '22 mm', undefined),
      v('24mm Washer', '24 mm', undefined),
    ],
    relatedIds: ['plate-washer', 'collar-nut'],
  }),
  product({
    id: 'spring-washer',
    name: 'Spring Washer',
    category: 'washers',
    page: 33,
    availabilityNote: ALL_SIZES,
    variants: [
      v('10mm Washer', '10 mm', undefined),
      v('13mm Washer', '13 mm', undefined),
      v('17mm Washer', '17 mm', undefined),
    ],
    relatedIds: ['plate-washer', 'bolt-nut-washer-set'],
  }),

  /* =========================== CLIPS & PINS ============================ */
  product({
    id: 'shield-clips',
    name: 'Shield Clips',
    category: 'clips',
    page: 31,
    variants: [
      v('Horn Clip(Normal/Av)', undefined, 'Horn clip (Normal / AV)', undefined, 'What does "Av" mean in "Horn Clip (Normal/Av)"?'),
      v('Yamaha ray OEM clip', undefined, 'Yamaha Ray OEM clip', ['yamaha-ray']),
      v('passion pro clip', undefined, 'Passion Pro clip', ['passion-pro']),
      v('Pulsar 8mm OEM long Clip', '8 mm', 'Pulsar OEM long clip', ['pulsar']),
      v('XL sup 10 mm OE clip', '10 mm', 'XL Super OEM clip', ['xl-super']),
      v('Pulsar 8mm OEM Clip', '8 mm', 'Pulsar OEM clip', ['pulsar']),
      v('Jupiter OEM Clips', undefined, 'Jupiter OEM clips', ['jupiter']),
      v('Activa OE Shiled Clips', undefined, 'Activa OEM shield clips', ['activa']),
    ],
    relatedIds: ['metal-screw', 'circle-clip'],
  }),
  product({
    id: 'circle-clip',
    name: 'Circle Clip',
    category: 'clips',
    page: 15,
    availabilityNote: ALL_SIZES,
    variants: [
      v('Xl sup 11 circle', '11', 'XL Super circle clip', ['xl-super']),
      v('Activa 14 kitcher circle', '14', 'Activa kicker circle clip', ['activa'], KICKER),
      v('Xl sup 16 circle', '16', 'XL Super circle clip', ['xl-super']),
      v('Xl sup 17 circle', '17', 'XL Super circle clip', ['xl-super']),
    ],
    relatedIds: ['cotter-pin', 'shield-clips'],
  }),
  product({
    id: 'cotter-pin',
    name: 'Cotter Pin',
    category: 'clips',
    page: 19,
    availabilityNote: ALL_SIZES,
    variants: [
      v('3 mm cotter pin', '3 mm', undefined),
      v('4mm cotter pin', '4 mm', undefined),
      v('5 mm cotter pin', '5 mm', undefined),
    ],
    relatedIds: ['circle-clip', 'collar-nut'],
  }),

  /* ============================== SCREWS =============================== */
  product({
    id: 'yoke-screw',
    name: 'Yoke Screw',
    category: 'screws',
    page: 35,
    variants: [
      v('8*15 XL SUP HL SCREW', '8 × 15', 'HL screw', ['xl-super'], 'Does "HL" mean headlight?'),
      v('8*12 screw', '8 × 12', 'Screw'),
      v('8*20 SPL YOKE SCREW', '8 × 20', 'Yoke screw', ['splendor']),
      v('8*25 SPL YOKE SCREW', '8 × 25', 'Yoke screw', ['splendor']),
      v('8*30 UNI YOKE SCREW', '8 × 30', 'Yoke screw', ['unicorn']),
      v('8*35 PULSAR SCREW', '8 × 35', 'Screw', ['pulsar']),
      v('8*40 PULSAR MASK SCREW', '8 × 40', 'Mask screw', ['pulsar']),
      v('8*50 MASK SCREW LONG', '8 × 50', 'Mask screw, long'),
      v('10*15 FAN COVER SCREW', '10 × 15', 'Fan cover screw'),
      v('10*20 YOKE SCREW', '10 × 20', 'Yoke screw'),
      v('10*25 CLUTH CASE SCREW', '10 × 25', 'Clutch case screw'),
      v('10*30 PEP CLUTH CASE SCREW', '10 × 30', 'Clutch case screw', ['scooty-pep']),
      v('10*35 ACTIVA CLUTH CASE SCREW', '10 × 35', 'Clutch case screw', ['activa']),
      v('10*50 fan cover screw', '10 × 50', 'Fan cover screw'),
      v('7*20 CARBORATOR SCREW LONG', '7 × 20', 'Carburettor screw, long'),
      v('7*25 XL SUP PETROL TAP SCREW', '7 × 25', 'Petrol tap screw', ['xl-super']),
      v('7*30 XL SUP DANGER LIGHT SCREW', '7 × 30', 'Danger light screw', ['xl-super']),
      v('7*35 screw', '7 × 35', 'Screw'),
      v('7*15 ALL CARBORATOR SCREW', '7 × 15', 'Carburettor screw (all models)'),
    ],
    relatedIds: ['screw-mask-screw', 'washer-face-screw'],
  }),
  product({
    id: 'washer-face-screw',
    name: 'Washer Face Screw',
    category: 'screws',
    page: 34,
    variants: [
      v('8*10 xl sup sliencer gard screw', '8 × 10', 'Silencer guard screw', ['xl-super']),
      v('8*12 gard screw', '8 × 12', 'Guard screw'),
      v('8*15 num plate screw', '8 × 15', 'Number plate screw'),
      v('8*20 num plate long screw', '8 × 20', 'Number plate screw, long'),
      v(
        '7mm long available in all Sizes',
        '7 mm',
        'Long — available in all sizes',
        undefined,
        'The index calls this "Washer Face Screw", the page says "Washer Phase Screw" — which is correct? And what does "7mm long available in all sizes" mean?',
      ),
    ],
    relatedIds: ['yoke-screw', 'phillips-pan-screw'],
  }),
  product({
    id: 'metal-screw',
    name: 'Metal Screw',
    category: 'screws',
    page: 24,
    variants: [
      v('7 mm pannel board screw (white)', '7 mm', 'Panel board screw (white)'),
      v('rr cover screw', undefined, 'RR cover screw'),
      v('6 mm pannel screw', '6 mm', 'Panel screw'),
      v('8*16 scooty pep shield screw', '8 × 16', 'Shield screw', ['scooty-pep']),
      v('8*18mm shield screw', '8 × 18', 'Shield screw'),
      v('10mm ray shield screw small and long', '10 mm', 'Shield screw (small and long)', ['yamaha-ray']),
      v('10*18 activa sheild screw OE', '10 × 18', 'Shield screw (OEM)', ['activa']),
      v('10*18 shield screw washer type suzuki', '10 × 18', 'Shield screw, washer type', ['suzuki']),
      v('10*20 shield screw sharp & normal', '10 × 20', 'Shield screw (sharp and normal)'),
      v('10*25 activa sheild screw (sharp)', '10 × 25', 'Shield screw (sharp)', ['activa']),
    ],
    relatedIds: ['shield-clips', 'csk-screw'],
  }),
  product({
    id: 'csk-screw',
    name: 'CSK Screw',
    category: 'screws',
    page: 20,
    availabilityNote: ALL_SIZES,
    relatedIds: ['phillips-pan-screw', 'metal-screw'],
  }),
  product({
    id: 'phillips-pan-screw',
    name: 'Phillips Pan Screw',
    category: 'screws',
    page: 26,
    availabilityNote: ALL_SIZES,
    relatedIds: ['csk-screw', 'screw-mask-screw'],
  }),
  product({
    id: 'screw-mask-screw',
    name: 'Screw / Mask Screw',
    category: 'screws',
    page: 30,
    availabilityNote: ALL_SIZES,
    relatedIds: ['yoke-screw', 'phillips-pan-screw'],
  }),

  /* =============================== NUTS ================================ */
  product({
    id: 'collar-nut',
    name: 'Collar Nut',
    category: 'nuts',
    page: 16,
    variants: [
      v('10 mm collar nut', '10 mm', 'Collar nut'),
      v('8mm collar nut', '8 mm', 'Collar nut'),
      v('10 mm lock nut', '10 mm', 'Lock nut'),
      v('13 mm self lock nut', '13 mm', 'Self-lock nut'),
      v('13mm collar nut', '13 mm', 'Collar nut'),
      v('14 mm self lock nut', '14 mm', 'Self-lock nut'),
      v('17 mm self lock nut small spanner', '17 mm', 'Self-lock nut (small spanner)'),
      v('17mm self lock nut standard', '17 mm', 'Self-lock nut (standard)'),
      v('17mm rough thread nut', '17 mm', 'Rough thread nut'),
      v('19 mm splendor self lock nut', '19 mm', 'Self-lock nut', ['splendor']),
      v('22 mm activa self lock nut', '22 mm', 'Self-lock nut', ['activa']),
      v('19 mm pulsar/ct-100 wheel axel nut', '19 mm', 'Wheel axle nut', ['pulsar', 'ct-100']),
      v('24 mm scooty pep wheel axel nut', '24 mm', 'Wheel axle nut', ['scooty-pep']),
      v('17 mm magnet nut splender', '17 mm', 'Magnet nut', ['splendor']),
      v('19 mm magnet nut unicorn shine', '19 mm', 'Magnet nut', ['unicorn', 'shine']),
      v('17 mm scooty pep clutch nut (1 pitch)', '17 mm', 'Clutch nut (1 pitch)', ['scooty-pep']),
      v('mastro / jupiter wheel nut', undefined, 'Wheel nut', ['maestro', 'jupiter']),
      v('17 mm xlsp front wheel nut', '17 mm', 'Front wheel nut', ['xl-super']),
    ],
    relatedIds: ['fiber-lock-nut', 'cap-nut'],
  }),
  product({
    id: 'fiber-lock-nut',
    name: 'Fiber Lock Nut',
    category: 'nuts',
    page: 21,
    availabilityNote: ALL_SIZES,
    relatedIds: ['collar-nut', 'cap-nut'],
  }),
  product({
    id: 'cap-nut',
    name: 'Cap Nut',
    category: 'nuts',
    page: 12,
    availabilityNote: ALL_SIZES,
    variants: [
      v('Splendor 10mm capnut', '10 mm', 'Cap nut', ['splendor']),
      v('Activa 11 mm cap nut', '11 mm', 'Cap nut', ['activa']),
      v('Xlsup13mm capnut', '13 mm', 'Cap nut', ['xl-super']),
      v('Pulsar 17mm capnut &shakupser nut', '17 mm', 'Cap nut and shock absorber nut', ['pulsar'], SHOCK),
      v('Splender 19 mm shakeupser nut', '19 mm', 'Shock absorber nut', ['splendor'], SHOCK),
    ],
    relatedIds: ['collar-nut', 'fiber-lock-nut'],
  }),

  /* =============================== BOLTS =============================== */
  product({
    id: '10mm-collar-bolt',
    name: '10mm Collar Bolt',
    category: 'bolts',
    page: 3,
    specs: [{ label: 'Spanner size', value: '10' }],
    variants: [
      v('10*15 spl mudgaurd bold oe', '10 × 15', 'Mudguard bolt (OEM)', ['splendor']),
      v('10*20 spl gear lever bold oe', '10 × 20', 'Gear lever bolt (OEM)', ['splendor']),
      v('10*25 kitcher bold small', '10 × 25', 'Kicker bolt, small', undefined, KICKER),
      v('10*30 spl kitcher bold oe', '10 × 30', 'Kicker bolt (OEM)', ['splendor'], KICKER),
      v('10*35 kitcher bold', '10 × 35', 'Kicker bolt', undefined, KICKER),
      v('10*80 long bold', '10 × 80', 'Long bolt'),
    ],
    relatedIds: ['13mm-collar-bolt', 'case-bolt'],
  }),
  product({
    id: '13mm-collar-bolt',
    name: '13mm Collar Bolt',
    category: 'bolts',
    page: 4,
    variants: [
      v('13 mm collar bold', '13 mm', 'Collar bolt'),
      v('13*12 xl sup oil drive bold', '13 × 12', 'Oil drive bolt', ['xl-super']),
      v('13*16 xl sup footrost bold', '13 × 16', 'Footrest bolt', ['xl-super']),
      v('13*20 spl bumper bold', '13 × 20', 'Bumper bolt', ['splendor']),
      v('13*25 calliber bold small', '13 × 25', 'Caliper bolt, small'),
      v('13*30 pul calliber bold', '13 × 30', 'Caliper bolt', ['pulsar']),
      v('13*35 pep sliencer bold', '13 × 35', 'Silencer bolt', ['scooty-pep']),
      v('13×40 pul handle bar bold', '13 × 40', 'Handlebar bolt', ['pulsar']),
      v('13*45 footrost bold activa', '13 × 45', 'Footrest bolt', ['activa']),
      v('13*50 seat bold', '13 × 50', 'Seat bolt'),
      v('13*55 act hum bush bold', '13 × 55', 'Hum bush bolt', ['activa'], 'What is "hum bush" in "act hum bush bold"?'),
      v('13*60 collar bold', '13 × 60', 'Collar bolt'),
      v('13*75 xl sup engg case bold', '13 × 75', 'Engine case bolt', ['xl-super']),
      v('13*80 spl engg case bold', '13 × 80', 'Engine case bolt', ['splendor']),
      v('13*85 xl engg case bold', '13 × 85', 'Engine case bolt', ['xl-super']),
      v('13*95 spl engg bold', '13 × 95', 'Engine bolt', ['splendor']),
      v('13*100 uni bumper bold', '13 × 100', 'Bumper bolt', ['unicorn']),
      v('13*105 uni engg bold', '13 × 105', 'Engine bolt', ['unicorn']),
      v('13*110 dis engg case bold', '13 × 110', 'Engine case bolt', ['discover']),
      v('13*115 all 100 cc bold', '13 × 115', 'Bolt for all 100 cc bikes'),
      v('13*120 all bike common', '13 × 120', 'Common bolt (all bikes)'),
      v('13*125 all bike common', '13 × 125', 'Common bolt (all bikes)'),
      v('13*130 yk bold', '13 × 130', 'YK bolt', undefined, 'What does "yk" mean in "13*130 yk bold"?'),
    ],
    relatedIds: ['10mm-collar-bolt', '17mm-collar-bolt'],
  }),
  product({
    id: '17mm-collar-bolt',
    name: '17mm Collar Bolt',
    category: 'bolts',
    page: 5,
    availabilityNote: ALL_SIZES,
    variants: [
      v('17*15 collar bolt', '17 × 15', 'Collar bolt'),
      v('17*20 fork bolt', '17 × 20', 'Fork bolt'),
      v('17*25 ray calliber bolt', '17 × 25', 'Caliper bolt', ['yamaha-ray']),
      v('17*30 yamaha calliber bolt', '17 × 30', 'Caliper bolt', ['yamaha']),
      v('17*40 activa sliencer bolt', '17 × 40', 'Silencer bolt', ['activa']),
      v('17*45 activa sliencer bolt', '17 × 45', 'Silencer bolt', ['activa']),
      v('17*50 activa sliencer bolt long', '17 × 50', 'Silencer bolt, long', ['activa']),
      v('17*75 side stand bolt', '17 × 75', 'Side stand bolt'),
    ],
    relatedIds: ['13mm-collar-bolt', '19mm-collar-bolt'],
  }),
  product({
    id: '19mm-collar-bolt',
    name: '19mm Collar Bolt',
    category: 'bolts',
    page: 6,
    availabilityNote: ALL_SIZES,
    variants: [
      v('19*40 shakeabter bolt', '19 × 40', 'Shock absorber bolt', undefined, SHOCK),
      v('19*60 shakerbter long bolt', '19 × 60', 'Shock absorber bolt, long', undefined, SHOCK),
    ],
    relatedIds: ['17mm-collar-bolt', 'cap-nut'],
  }),
  product({
    id: 'chain-cover-bolt',
    name: 'Chain Cover Bolt',
    category: 'bolts',
    page: 14,
    variants: [
      v('10mm chain bolt small oe', '10 mm', 'Chain bolt, small (OEM)'),
      v('10mm chain bolt long oe', '10 mm', 'Chain bolt, long (OEM)'),
      v('11 mm chain cover bold oe (small)', '11 mm', 'Chain cover bolt, small (OEM)'),
      v('11 mm chain cover bold oe (big)', '11 mm', 'Chain cover bolt, big (OEM)'),
      v('pulsar chain cover bolt oe', undefined, 'Chain cover bolt (OEM)', ['pulsar']),
    ],
    relatedIds: ['case-bolt', '10mm-collar-bolt'],
  }),
  product({
    id: 'case-bolt',
    name: 'Case Bolt',
    category: 'bolts',
    page: 13,
    // ARS's own photo (cropped from ARSTraders.pdf p. 13), approved by the owner 2026-11-25.
    images: [
      { src: '/images/products/case-bolt-1.webp', alt: 'Assorted flanged case bolts in different lengths', width: 490, height: 535, verified: true },
    ],
    specs: [{ label: 'Spanner size', value: '8' }],
    variants: [
      v('10*15 pollution case bolt', '10 × 15', 'Pollution case bolt'),
      v('10*20 splendor door case bold', '10 × 20', 'Door case bolt', ['splendor']),
      v('10*25 case bold', '10 × 25', 'Case bolt'),
      v('10*30 pep clutch case bold', '10 × 30', 'Clutch case bolt', ['scooty-pep']),
      v('10*35 act clutch case bold', '10 × 35', 'Clutch case bolt', ['activa']),
      v('10*40 splendor magnet case bold', '10 × 40', 'Magnet case bolt', ['splendor']),
      v('10*45 fz clutch case', '10 × 45', 'Clutch case bolt', ['yamaha-fz']),
      v('10*50 clutch case bolt', '10 × 50', 'Clutch case bolt'),
      v('10*55 xlsp fan cover case bold', '10 × 55', 'Fan cover case bolt', ['xl-super']),
      v('10*60 activa case bolt', '10 × 60', 'Case bolt', ['activa']),
      v('10*75 magnet case bolt', '10 × 75', 'Magnet case bolt'),
      v('10*80 act magnet case bolt', '10 × 80', 'Magnet case bolt', ['activa']),
    ],
    relatedIds: ['chain-cover-bolt', '10mm-collar-bolt'],
  }),
  product({
    id: 'allen-bolt',
    name: 'Allen Bolt',
    category: 'bolts',
    page: 7,
    variants: [
      v('8*10 gb allen bold all bajaj', '8 × 10', 'GB Allen bolt', ['bajaj'], 'What does "gb" mean (also in "10*10 gb allen tvs bold" and "8 mm gb sprocket bolt")?'),
      v('8*16 alllen bolt bajaj petrol tap', '8 × 16', 'Petrol tap Allen bolt', ['bajaj']),
      v('10*10 gb allen tvs bold', '10 × 10', 'GB Allen bolt', ['tvs']),
      v('10*16 allen bold pul one way clu', '10 × 16', 'One-way clutch Allen bolt', ['pulsar']),
      v('10*16 allen bold (short head)', '10 × 16', 'Allen bolt (short head)'),
      v('10*20 allen bold pul forklock', '10 × 20', 'Fork lock Allen bolt', ['pulsar']),
      v('10*25 allen bold pul forklock long', '10 × 25', 'Fork lock Allen bolt, long', ['pulsar']),
      v('10*30 allen bolt yamaha', '10 × 30', 'Allen bolt', ['yamaha']),
      v('10*55 allen bold pul handle bar', '10 × 55', 'Handlebar Allen bolt', ['pulsar']),
      v('10*60 allen bolt pul handler bar long', '10 × 60', 'Handlebar Allen bolt, long', ['pulsar']),
      v('10*95 allen bolt', '10 × 95', 'Allen bolt'),
      v('13*20 allen bold spl forklock', '13 × 20', 'Fork lock Allen bolt', ['splendor']),
      v('13*25 allen bold rx uni kitcher', '13 × 25', 'Kicker Allen bolt', ['rx-100', 'unicorn'], 'Assumed "rx uni kitcher" = RX 100 / Unicorn kicker. Correct?'),
      v('13*30 allen bold pul handler', '13 × 30', 'Handlebar Allen bolt', ['pulsar']),
      v('13*40 allen bold passion pro pinner hold', '13 × 40', 'Pinner hold Allen bolt', ['passion-pro'], 'What is "pinner hold" (pillion holder?)'),
      v('17*50 allen bold pul saree guard small', '17 × 50', 'Saree guard Allen bolt, small', ['pulsar']),
      v('17*60 alen bolt saree guard long', '17 × 60', 'Saree guard Allen bolt, long'),
      v('10*25 csk allen bolt xl sup reardvalue', '10 × 25', 'CSK Allen bolt (rear)', ['xl-super'], 'What does "reardvalue" mean in "10*25 csk allen bolt xl sup reardvalue"?'),
    ],
    relatedIds: ['csk-screw', '13mm-collar-bolt'],
  }),

  /* ======================== SETS & SPECIAL KITS ======================== */
  product({
    id: 'bolt-nut-set',
    name: 'Bolt & Nut Set',
    category: 'kits',
    page: 10,
    availabilityNote: ALL_SIZES,
    relatedIds: ['bolt-nut-washer-set', 'collar-nut'],
  }),
  product({
    id: 'bolt-nut-washer-set',
    name: 'Bolt, Nut & Washer Set',
    category: 'kits',
    page: 11,
    variants: [
      ...[
        ['8*10', '8 × 10'], ['8*12', '8 × 12'], ['8*15', '8 × 15'], ['8*20', '8 × 20'], ['8*25', '8 × 25'],
        ['8*30', '8 × 30'], ['8*35', '8 × 35'], ['8*45', '8 × 45'],
        ['10*10', '10 × 10'], ['10*15', '10 × 15'], ['10*18', '10 × 18'], ['10*20', '10 × 20'], ['10*25', '10 × 25'],
        ['10*30', '10 × 30'], ['10*35', '10 × 35'], ['10*40', '10 × 40'], ['10*45', '10 × 45'], ['10*50', '10 × 50'],
        ['13*15', '13 × 15'], ['13*20', '13 × 20'], ['13*25', '13 × 25'], ['13*30', '13 × 30'], ['13*35', '13 × 35'],
        ['13*40', '13 × 40'], ['13*45', '13 × 45'], ['13*50', '13 × 50'],
      ].map(([raw, size]) => v(`${raw} bolt nut washer`, size, 'Bolt, nut and washer set')),
      v('T-steam nut, spl-FZ', undefined, 'T-stem nut', ['splendor', 'yamaha-fz'], 'Assumed "T-steam nut, spl-FZ" = T-stem nut for Splendor and FZ. Correct?'),
    ],
    relatedIds: ['bolt-nut-set', 'spring-washer'],
  }),
  product({
    id: 'special-kits',
    name: 'Special Kits',
    category: 'kits',
    page: 32,
    variants: [
      v('Splendor Aluminium Washer kit', undefined, 'Splendor aluminium washer kit', ['splendor']),
      v('7 mm carburator cup screw kit', '7 mm', 'Carburettor cup screw kit'),
      v('Xl super oil drive bold kit', undefined, 'XL Super oil drive bolt kit', ['xl-super']),
      v('Dowel Pin Kit', undefined, 'Dowel pin kit'),
    ],
    relatedIds: ['aluminium-washer', 'bolt-nut-washer-set'],
  }),

  /* ========================= OTHER COMPONENTS ========================== */
  product({
    id: 'o-ring',
    name: 'O-Ring',
    category: 'other',
    page: 25,
    availabilityNote: ALL_VEHICLES,
    relatedIds: ['float-needle', 'special-kits'],
  }),
  product({
    id: 'relay',
    name: 'Relay',
    category: 'other',
    page: 29,
    availabilityNote: ALL_VEHICLES,
    relatedIds: ['fuse'],
  }),
  product({
    id: 'fuse',
    name: 'Fuse',
    category: 'other',
    page: 23,
    variants: [
      v('10 amps big fuse', '10 A', 'Big fuse'),
      v('15 amps big fuse', '15 A', 'Big fuse'),
      v('20 amps big fuse', '20 A', 'Big fuse'),
      v('10 amps small fuse', '10 A', 'Small fuse'),
      v('15 amps small fuse', '15 A', 'Small fuse'),
      v('20 amps small fuse', '20 A', 'Small fuse'),
      v('10 amps tube fuse', '10 A', 'Tube fuse'),
      v('15 amps tube fuse', '15 A', 'Tube fuse'),
      v('20 amps tube fuse', '20 A', 'Tube fuse'),
    ],
    relatedIds: ['relay'],
  }),
  product({
    id: 'float-needle',
    name: 'Float Needle',
    category: 'other',
    page: 22,
    variants: [
      v('XI sup float needle', undefined, 'Float needle', ['xl-super']),
      v('activa float needle', undefined, 'Float needle', ['activa']),
      v('yamaha FZ float needle', undefined, 'Float needle', ['yamaha-fz']),
      v('suzuki float needle', undefined, 'Float needle', ['suzuki']),
      v('discover float needle', undefined, 'Float needle', ['discover']),
      v('pulsar float needle', undefined, 'Float needle', ['pulsar']),
      v('RX 100 float needle kit', undefined, 'Float needle kit', ['rx-100']),
    ],
    relatedIds: ['o-ring', 'special-kits'],
  }),
  product({
    id: 'rare-items',
    name: 'Rare Items',
    category: 'other',
    page: 28,
    // ARS's own photo (cropped from ARSTraders.pdf p. 28), approved by the owner 2026-11-25.
    images: [
      { src: '/images/products/activa-pulley-nut-1.webp', alt: 'Five Activa pulley nuts', width: 338, height: 406, verified: true },
    ],
    variants: [
      v('Activa pulley nut', undefined, 'Activa pulley nut', ['activa']),
      v('Oil Drive Bolt', undefined, 'Oil drive bolt'),
    ],
    relatedIds: ['common-items'],
  }),
  product({
    id: 'common-items',
    name: 'Common Items',
    category: 'other',
    page: 17,
    variants: [
      v('pasion pro adjuster bold', undefined, 'Adjuster bolt', ['passion-pro']),
      v('splendor adjuster bold', undefined, 'Adjuster bolt', ['splendor']),
      v('10mm mask screw step type', '10 mm', 'Mask screw, step type'),
      v('passion pro step screw', undefined, 'Step screw', ['passion-pro']),
      v('passion pro normal shield screw', undefined, 'Normal shield screw', ['passion-pro']),
      v('appache oil drive bolt', undefined, 'Oil drive bolt', ['apache']),
      v('kinetic honda step screw', undefined, 'Step screw', ['kinetic-honda']),
      v('10*10 qb bold', '10 × 10', 'QB bolt', undefined, 'Is "qb" in "10*10 qb bold" the same as "gb"? What does it mean?'),
      v('8 mm gb sprocket bolt', '8 mm', 'GB sprocket bolt'),
      v('10 mm stead nut', '10 mm', 'Stud nut', undefined, 'Assumed "stead" = stud. Correct?'),
      v('10*30 splendor head bold', '10 × 30', 'Head bolt', ['splendor']),
      v('royal enfield disk plate alen bolt', undefined, 'Disc plate Allen bolt', ['royal-enfield']),
      v('apache / 220 disk bold', undefined, 'Disc bolt (Apache / 220)', ['apache'], 'Which vehicle is "220" in "apache / 220 disk bold" (Pulsar 220?)'),
      v('17 mm activa side stand bold (long)', '17 mm', 'Side stand bolt (long)', ['activa']),
      v('RX 100 spracket bold', undefined, 'Sprocket bolt', ['rx-100']),
      v('pulsar danjo bold', undefined, 'Danjo bolt', ['pulsar'], 'What is a "danjo" bolt?'),
      v('pulsar air nipple bolt', undefined, 'Air nipple bolt', ['pulsar']),
      v('szr air nipple bolt', undefined, 'Air nipple bolt', ['szr']),
      v('xlsp spracket bolt', undefined, 'Sprocket bolt', ['xl-super']),
      v('10 mm silencer stead & nut (small)', '10 mm', 'Silencer stud and nut (small)', undefined, 'Assumed "stead" = stud. Correct?'),
      v('revit', undefined, 'Rivet'),
      v('splendor break drum bold', undefined, 'Brake drum bolt', ['splendor']),
      v('pulsar drum bolt', undefined, 'Drum bolt', ['pulsar']),
      v('viser screw pulsar', undefined, 'Visor screw', ['pulsar']),
      v('11mm circlip', '11 mm', 'Circlip'),
      v('14mm circlip', '14 mm', 'Circlip'),
    ],
    relatedIds: ['rare-items', 'allen-bolt'],
  }),
]

/* ----------------------------- lookups ----------------------------- */

const byId = new Map(products.map((p) => [p.id, p]))

export function getProduct(id: string): Product | undefined {
  return byId.get(id)
}

export function productsInCategory(category: CategoryId): Product[] {
  return products.filter((p) => p.category === category)
}

/** Unique vehicles a product fits (in catalogue order). */
export function productFitment(p: Product): VehicleId[] {
  return [...new Set(p.variants?.flatMap((v) => v.fitment ?? []) ?? [])]
}

/** Unique sizes listed for a product (in catalogue order). */
export function productSizes(p: Product): string[] {
  return [...new Set(p.variants?.map((v) => v.size).filter((s): s is string => !!s) ?? [])]
}
