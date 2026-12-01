/**
 * Representative illustration for each product (drawn by scripts/product-illustrations.mjs,
 * files in public/images/products/illustrations/<key>.svg).
 *
 * Used ONLY when a product has no real photo. They are labelled "Illustration" on the
 * site. Adding an ARS photo (product-photos/ folder) replaces the illustration automatically.
 */
export const productIllustrations: Record<string, string> = {
  // Washers
  'aluminium-washer': 'washer-aluminium',
  'copper-washer': 'washer-copper',
  'plate-washer': 'washer-plate',
  'axle-washer': 'washer-axle',
  'spring-washer': 'washer-spring',
  // Clips & pins
  'shield-clips': 'shield-clip',
  'circle-clip': 'circlip',
  'cotter-pin': 'cotter-pin',
  // Screws
  'yoke-screw': 'pan-screw',
  'washer-face-screw': 'washer-face-screw',
  'metal-screw': 'metal-screw',
  'csk-screw': 'csk-screw',
  'phillips-pan-screw': 'phillips-screw',
  'screw-mask-screw': 'sems-screw',
  // Nuts
  'collar-nut': 'flange-nut',
  'fiber-lock-nut': 'nyloc-nut',
  'cap-nut': 'cap-nut',
  // Bolts
  '10mm-collar-bolt': 'bolt-10',
  '13mm-collar-bolt': 'bolt-13',
  '17mm-collar-bolt': 'bolt-17',
  '19mm-collar-bolt': 'bolt-19',
  'chain-cover-bolt': 'chain-cover-bolt',
  'case-bolt': 'bolt-10', // has an ARS photo; illustration only if the photo is removed
  'allen-bolt': 'allen-bolt',
  // Sets & kits
  'bolt-nut-set': 'bolt-nut',
  'bolt-nut-washer-set': 'bolt-nut-washer',
  'special-kits': 'assortment',
  // Other components
  'o-ring': 'o-ring',
  relay: 'relay',
  fuse: 'fuse',
  'float-needle': 'float-needle',
  'rare-items': 'common-items', // has an ARS photo; illustration only if the photo is removed
  'common-items': 'common-items',
}
