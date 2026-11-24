import type { VehicleId } from '@/types/catalogue'

/**
 * Vehicle names exactly as referenced in the ARS catalogue (ARSTraders.pdf),
 * normalised for display. Used for the "Vehicle" filter and fitment lists.
 *
 * Names are used only to indicate compatibility (see the trademark note
 * shown on catalogue pages).
 */
export const vehicles: Record<VehicleId, string> = {
  activa: 'Activa',
  apache: 'Apache',
  bajaj: 'Bajaj (all models)',
  'ct-100': 'CT 100',
  discover: 'Discover',
  jupiter: 'Jupiter',
  'kinetic-honda': 'Kinetic Honda',
  maestro: 'Maestro',
  'passion-pro': 'Passion Pro',
  pulsar: 'Pulsar',
  'royal-enfield': 'Royal Enfield',
  'rx-100': 'RX 100',
  'scooty-pep': 'Scooty Pep',
  shine: 'Shine',
  splendor: 'Splendor',
  suzuki: 'Suzuki',
  szr: 'SZR',
  tvs: 'TVS',
  unicorn: 'Unicorn',
  'xl-super': 'XL Super',
  yamaha: 'Yamaha',
  'yamaha-fz': 'Yamaha FZ',
  'yamaha-ray': 'Yamaha Ray',
}

export function vehicleName(id: VehicleId): string {
  return vehicles[id]
}

export function isVehicleId(value: string | null | undefined): value is VehicleId {
  return !!value && value in vehicles
}
