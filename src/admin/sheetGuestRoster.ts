/** Private Sheet notes describe occupied nights, never an additional inventory hold. */
import { SHEET_ROOM_NUMBERS } from '@/booking/sheetAvailability';
import { z } from 'zod';
import type { MovementGuest } from './guestMovements';

/** red = character ranges of the note written in red text (red = guest checked in, black = not yet). Absent when the colour was not read. */
export interface RosterCell { roomNo: string; night: string; note: string; red?: [number, number][] }
export const rosterCellsSchema = z.array(z.object({ roomNo: z.string(), night: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), note: z.string(), red: z.array(z.tuple([z.number(), z.number()])).optional() }));
export type CheckInMark = 'in_house' | 'awaiting';
export interface SheetGuestStay extends MovementGuest {
  source: 'sheet'; note: string; channel: string; arrivalKnown: boolean; departureKnown: boolean; checkInMark?: CheckInMark;
}
const shiftDay = (day: string, by: number) => new Date(new Date(`${day}T00:00:00Z`).getTime() + by * 86400000).toISOString().slice(0, 10);

function redShare(note: string, start: number, end: number, red: [number, number][]) {
  let total = 0, hit = 0;
  for (let i = start; i < end; i++) { if (/\s/.test(note[i] ?? '')) continue; total++; if (red.some(([a, b]) => i >= a && i < b)) hit++; }
  return total ? hit / total : 0;
}

export function noteGuests(note: string, red?: [number, number][]) {
  const parts: { text: string; start: number }[] = [];
  const sep = /\s*\+\s*|[\r\n]+/g;
  let last = 0;
  for (let m = sep.exec(note); m; m = sep.exec(note)) { parts.push({ text: note.slice(last, m.index), start: last }); last = m.index + m[0].length; }
  parts.push({ text: note.slice(last), start: last });
  return parts.flatMap(({ text, start }) => {
    const lead = text.length - text.trimStart().length;
    const part = text.trim();
    if (!part || /\(cancelled\)|\(canceled\)/i.test(part)) return [];
    const inHouse = red ? redShare(note, start + lead, start + lead + part.length, red) > 0.5 : undefined;
    const match = part.match(/^(.*?)\s+(\d+)\s*[BG]\b\s*(.*)$/i);
    if (match) return [{ name: match[1]!.trim() || part, guests: Number(match[2]), channel: match[3]?.trim() ?? '', note: part, inHouse }];
    // Count written first, e.g. "1B Rama Krishna" = one guest.
    const leadCount = part.match(/^(\d+)\s*[BG]\s+(.+)$/i);
    if (leadCount) return [{ name: leadCount[2]!.trim(), guests: Number(leadCount[1]), channel: '', note: part, inHouse }];
    return [{ name: part, guests: 0, channel: '', note: part, inHouse }];
  });
}

/** Keep room identity; identical names are not proof that separate bookings are the same person. */
export function sheetGuestStays(cells: RosterCell[]): SheetGuestStay[] {
  const byRoom = new Map<string, Map<string, RosterCell>>();
  for (const c of cells) {
    if (!SHEET_ROOM_NUMBERS[c.roomNo]) continue;
    const nights = byRoom.get(c.roomNo) ?? new Map<string, RosterCell>();
    nights.set(c.night, c); byRoom.set(c.roomNo, nights);
  }
  const stays: SheetGuestStay[] = [];
  for (const [roomNo, nights] of byRoom) {
    const active = new Map<string, SheetGuestStay>();
    for (const [night, cell] of [...nights.entries()].sort(([a], [b]) => a.localeCompare(b))) {
      for (const g of noteGuests(cell.note, cell.red)) {
        const mark: CheckInMark | undefined = g.inHouse === undefined ? undefined : g.inHouse ? 'in_house' : 'awaiting';
        const key = `${g.name.toLowerCase()}|${g.channel.toLowerCase()}|${g.guests}`;
        const previous = active.get(key);
        if (previous?.checkOut === night) {
          previous.checkOut = shiftDay(night, 1);
          previous.departureKnown = nights.has(previous.checkOut);
          // Red on any night means the desk marked the guest as checked in.
          if (mark === 'in_house' || (mark && !previous.checkInMark)) previous.checkInMark = mark;
        } else {
          const stay: SheetGuestStay = {
            id: `sheet:${roomNo}:${night}:${key}`, propertyId: 'XTSY-SHL-HOSTEL', reference: '',
            name: g.name, phone: '', guests: g.guests, checkIn: night, checkOut: shiftDay(night, 1),
            status: 'sheet_record', roomTypeIds: [SHEET_ROOM_NUMBERS[roomNo] ?? ''], units: [`Room ${roomNo}`],
            source: 'sheet', note: g.note, channel: g.channel,
            arrivalKnown: nights.has(shiftDay(night, -1)), departureKnown: nights.has(shiftDay(night, 1)),
            ...(mark ? { checkInMark: mark } : {}),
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