import { z } from 'zod';
import { dobSchema } from './guestDob';
import { BOOKING_ROOM_TYPES } from '@/booking/catalogue';
import { CAMP, CAMP_PLANS } from '@/data/shnonpedengCamp';
import { BOOKING_POLICY_TEXT, HOSTEL_POLICIES } from '@/data/hostelPolicies';
import { BISTRO_HOURS_SENTENCE } from '@/data/tabBistroHours';

export const CHECK_IN_POLICY_VERSION = '2026-11-28';
export const MAX_CHECK_IN_FILE_BYTES = 8 * 1024 * 1024;
export const CHECK_IN_FILE_ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf';

export const CHECK_IN_PROPERTIES = [
  { id: 'XTSY-SHL-HOSTEL', name: 'XTSY Travellers Hostel', location: 'New Shillong Township, Meghalaya' },
  { id: 'XTSY-SHN-CAMP', name: CAMP.name, location: 'Shnonpedeng, Meghalaya' },
] as const;
export type CheckInPropertyId = (typeof CHECK_IN_PROPERTIES)[number]['id'];

export const CHECK_IN_PURPOSES = ['Leisure', 'Backpacking', 'Workation', 'Business', 'Family visit', 'Event or wedding', 'Other'] as const;

export const REFERRAL_SOURCES = [
  'Google Search', 'Google Maps', 'Instagram', 'YouTube', 'Facebook', 'WhatsApp', 'Booking.com', 'Agoda', 'MakeMyTrip', 'Goibibo',
  'Hostelworld', 'Airbnb', 'Expedia', 'Tripadvisor', 'Friend or family', 'Returning guest', 'Travel blog or vlogger',
  'Walk-in / passing by', 'Tour or travel agent', 'Other',
] as const;
export const DOCUMENT_MODES = ['separate', 'single'] as const;
export type DocumentMode = (typeof DOCUMENT_MODES)[number];
export const MAX_CHECK_IN_UPLOAD_BYTES = 90 * 1024 * 1024;

/** Local date/time parts for the moment the form opened, used as the default arrival. */
export function arrivalFromOpen(now: Date): { date: string; time: string } {
  const pad = (n: number) => String(n).padStart(2, '0');
  return { date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`, time: `${pad(now.getHours())}:${pad(now.getMinutes())}` };
}

/** Document slots a group must upload: the main guest plus one entry per additional guest. */
export function requiredDocumentKeys(input: { mainDocMode: DocumentMode; isInternational: boolean; guests: { docMode: DocumentMode }[] }): string[] {
  const keys = ['selfie', 'front'];
  if (input.mainDocMode === 'separate') keys.push('back');
  if (input.isInternational) keys.push('visa');
  input.guests.forEach((g, i) => { const n = i + 2; if (g.docMode === 'single') keys.push(`g${n}-single`); else keys.push(`g${n}-front`, `g${n}-back`); });
  return keys;
}

export interface RoomPreference { id: string; name: string; detail: string }
export function roomPreferences(propertyId: CheckInPropertyId): RoomPreference[] {
  if (propertyId === 'XTSY-SHN-CAMP') return [
    { id: CAMP_PLANS.tent.id, name: CAMP_PLANS.tent.title, detail: CAMP_PLANS.tent.line },
    { id: CAMP_PLANS.bed.id, name: CAMP_PLANS.bed.title, detail: CAMP_PLANS.bed.line },
  ];
  return BOOKING_ROOM_TYPES.map((r) => ({
    id: r.id,
    name: r.name,
    detail: `${r.soldAs === 'bed' ? 'Dorm bed' : 'Private room'}${r.femaleOnly ? ' · women only' : ''}${r.descriptor ? ` · ${r.descriptor}` : ''}`,
  }));
}

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a valid check-in date.').refine((v) => !Number.isNaN(Date.parse(`${v}T00:00:00Z`)), 'Use a valid check-in date.');
const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Enter a valid time.');
const phoneNumber = z.string().trim().min(10).max(20).refine((v) => (v.match(/\d/g)?.length ?? 0) >= 10, 'Enter a phone number with country code.');
export const checkInDetailsSchema = z.object({
  propertyId: z.enum(['XTSY-SHL-HOSTEL', 'XTSY-SHN-CAMP']),
  bookingReference: z.string().trim().max(20).refine((v) => !v || /^XTSY-[A-Z0-9-]{3,16}$/i.test(v), 'Check the booking reference.').optional().default(''),
  guestName: z.string().trim().min(2, 'Enter the lead guest’s full name.').max(120),
  dob: dobSchema,
  lookupToken: z.string().regex(/^[0-9a-f]{64}$/).optional(),
  checkInDate: isoDate,
  checkInTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Enter the arrival time.'),
  checkOutDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose your check-out date.'),
  checkOutTime: clock,
  formOpenedAt: z.string().datetime().optional(),
  emergencyName: z.string().trim().min(2, 'Enter an emergency contact name.').max(120),
  emergencyPhone: phoneNumber,
  referralSource: z.enum(REFERRAL_SOURCES),
  mainDocMode: z.enum(DOCUMENT_MODES).default('separate'),
  guests: z.array(z.object({ name: z.string().trim().min(2, 'Enter every guest’s full name.').max(120), docMode: z.enum(DOCUMENT_MODES) })).max(59).default([]),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(80),
  phone: phoneNumber,
  email: z.string().trim().email().max(160),
  totalGuests: z.number().int().min(1).max(60),
  purpose: z.enum(CHECK_IN_PURPOSES),
  isInternational: z.boolean(),
  roomTypeId: z.string().trim().min(1, 'Choose a room or bed preference.').max(80),
  policyAccepted: z.literal(true),
  policyVersion: z.literal(CHECK_IN_POLICY_VERSION),
});
export type CheckInDetails = z.infer<typeof checkInDetailsSchema>;

export function validateCheckInDetails(input: unknown): CheckInDetails {
  const data = checkInDetailsSchema.parse(input);
  if (!roomPreferences(data.propertyId).some((r) => r.id === data.roomTypeId)) throw new Error('Choose a room type offered by this property.');
  const stayProblem = checkOutProblem(data);
  if (stayProblem) throw new Error(stayProblem);
  if (data.guests.length !== data.totalGuests - 1) throw new Error('Add identity details for every guest in your group.');
  return data;
}

export function checkOutProblem(d: { checkInDate: string; checkInTime: string; checkOutDate: string; checkOutTime: string }): string | null {
  if (!d.checkOutDate || !d.checkOutTime) return 'Choose your check-out date and time.';
  if (`${d.checkOutDate}T${d.checkOutTime}` <= `${d.checkInDate}T${d.checkInTime}`) return 'Check-out must be after your arrival.';
  if (d.checkOutTime > LATEST_CHECK_OUT) return 'Check-out cannot be later than 11:30 AM on any date (a late check-out after 10 AM may carry extra charges).';
  return null;
}

/** Latest check-out a guest may choose on the self check-in form, any room type, any date; later than standard may be charged. */
export const LATEST_CHECK_OUT = '11:30';

export interface PolicySection { title: string; lines: string[] }
export function checkInPolicies(propertyId: CheckInPropertyId): PolicySection[] {
  const hostel = propertyId === 'XTSY-SHL-HOSTEL';
  return [
    { title: 'Arrival and identity', lines: [
      hostel ? `Check-in is from ${HOSTEL_POLICIES.checkIn}; check-out is by ${HOSTEL_POLICIES.checkOut}; a late check-out up to 11:30 AM at the latest is subject to additional charges.` : 'Confirm your camp arrival and departure times with the XTSY desk before travelling.',
      'Bring the original identity document used here. The lead guest’s name must match the document. International travellers must carry their passport and valid visa or other permitted entry document.',
      'This form records your arrival request. The front desk verifies documents and allocates the actual room, bed or tent; your preference is not an allocation.',
    ] },
    { title: hostel ? 'Dorms and private rooms' : 'Tents and shared spaces', lines: hostel ? [
      'One guest per dorm bed. The 6-bed and 8-bed dorms are mixed; the 4-bed deluxe dorm is women only and every occupant must be female.',
      'Do not exceed room capacity or bring unauthorised visitors into dorms or private rooms. Experience by XTSY and private rooms are limited to the booked occupancy.',
      `Quiet hours are ${HOSTEL_POLICIES.quietHours}. Use headphones, keep calls and voices low, secure valuables and follow staff instructions.`,
    ] : [
      'A full tent sleeps two. A bed space is in a shared two-person tent. Do not exceed tent capacity or bring unauthorised visitors into tents.',
      'Respect other campers, the riverbank and local residents. Follow staff instructions around the river, bonfire and shared facilities.',
      'Keep valuables secure and ask the desk about Wi-Fi availability; the hostel Wi-Fi password does not apply at the camp.',
    ] },
    { title: 'Conduct and property rules', lines: [
      'Treat staff, guests and neighbours with respect. Illegal activity, harassment, damage and unsafe conduct are not permitted.',
      'Do not smoke in non-smoking areas. Declare pets before arrival; pets require the desk’s approval and are allowed only in suitable accommodation.',
      'Violating property rules can lead to immediate expulsion without refund, plus charges for damage.',
    ] },
    { title: 'Cancellation and payment', lines: [BOOKING_POLICY_TEXT.cancellation, BOOKING_POLICY_TEXT.dateChange, BOOKING_POLICY_TEXT.payment] },
    { title: hostel ? 'Wi-Fi and TAB Bistro' : 'Meals and facilities', lines: hostel ? [
      'Wi-Fi password: xtsy.one',
      BISTRO_HOURS_SENTENCE,
      'TAB Bistro is at XTSY Travellers Hostel in New Shillong. Breakfast can be added to a stay; lunch is preorder only.',
    ] : [
      CAMP.mealsNote,
      'TAB Bistro is at the New Shillong hostel and does not operate the camp kitchen.',
      'Ask the XTSY desk about available camp facilities before arrival.',
    ] },
    { title: 'Privacy consent', lines: [
      'I consent to XTSY securely storing and using these details and documents to verify arrival, allocate my stay, provide guest support and meet legal or safety requirements.',
      'Documents are private. Only authorised admin/front-desk staff and I, using my private submission link, can view or download them.',
    ] },
  ];
}

export function clientFileProblem(file: File | null, required = true, imageOnly = false): string | null {
  if (!file) return required ? 'Choose this document.' : null;
  if (imageOnly && !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return 'Take or choose a JPG, PNG or WebP photo.';
  if (file.size <= 0 || file.size > MAX_CHECK_IN_FILE_BYTES) return 'Each document must be between 1 byte and 8 MB.';
  if (!['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.type)) return 'Use a JPG, PNG, WebP or PDF document.';
  return null;
}
