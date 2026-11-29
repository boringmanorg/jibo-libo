/** Private Sheet notes describe occupied nights, never an additional inventory hold. */
import { SHEET_ROOM_NUMBERS } from '@/booking/sheetAvailability';
import type { MovementGuest } from './guestMovements';

export interface RosterCell { roomNo: string; night: string; note: string }
export interface SheetGuestStay extends MovementGuest {
  source: 'sheet'; note: string; channel: string; arrivalKnown: boolean; departureKnown: boolean;
}
const shiftDay = (day: string, by: number) => new Date(new Date(`${day}T00:00:00Z`).getTime() + by * 86400000).toISOString().slice(0, 10);

export function noteGuests(note: string) {
  return note.split(/\s*\+\s*|[\r\n]+/).map((part) => part.trim()).filter((part) => part && !/\(cancelled\)|\(canceled\)/i.test(part)).map((part) => {
    const match = part.match(/^(.*?)\s+(\d+)\s*[BG]\b\s*(.*)$/i);
    if (match) return { name: match[1]!.trim() || part, guests: Number(match[2]), channel: match[3]?.trim() ?? '', note: part };
    // Count written first, e.g. "1B Rama Krishna" = one guest.
    const lead = part.match(/^(\d+)\s*[BG]\s+(.+)$/i);
    if (lead) return { name: lead[2]!.trim(), guests: Number(lead[1]), channel: '', note: part };
    return { name: part, guests: 0, channel: '', note: part };
  });
}

/** Keep room identity; identical names are not proof that separate bookings are the same person. */
export function sheetGuestStays(cells: RosterCell[]): SheetGuestStay[] {
  const byRoom = new Map<string, Map<string, string>>();
  for (const c of cells) {
    if (!SHEET_ROOM_NUMBERS[c.roomNo]) continue;
    const nights = byRoom.get(c.roomNo) ?? new Map<string, string>();
    nights.set(c.night, c.note); byRoom.set(c.roomNo, nights);
  }
  const stays: SheetGuestStay[] = [];
  for (const [roomNo, nights] of byRoom) {
    const active = new Map<string, SheetGuestStay>();
    for (const [night, note] of [...nights.entries()].sort(([a], [b]) => a.localeCompare(b))) {
      for (const g of noteGuests(note)) {
        const key = `${g.name.toLowerCase()}|${g.channel.toLowerCase()}|${g.guests}`;
        const previous = active.get(key);
        if (previous?.checkOut === night) {
          previous.checkOut = shiftDay(night, 1);
          previous.departureKnown = nights.has(previous.checkOut);
        } else {
          const stay: SheetGuestStay = {
            id: `sheet:${roomNo}:${night}:${key}`, propertyId: 'XTSY-SHL-HOSTEL', reference: '',
            name: g.name, phone: '', guests: g.guests, checkIn: night, checkOut: shiftDay(night, 1),
            status: 'sheet_record', roomTypeIds: [SHEET_ROOM_NUMBERS[roomNo] ?? ''], units: [`Room ${roomNo}`],
            source: 'sheet', note: g.note, channel: g.channel,
            arrivalKnown: nights.has(shiftDay(night, -1)), departureKnown: nights.has(shiftDay(night, 1)),
          };
          stays.push(stay); active.set(key, stay);
        }
      }
    }
  }
  return stays;
}

export function rosterForDay(cells: RosterCell[], day: string): SheetGuestStay[] {
  return sheetGuestStays(cells).filter((s) => s.checkIn <= day && (s.checkOut > day || (s.checkOut === day && s.departureKnown)));
}