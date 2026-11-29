/** Where a stay is in the arrival workflow and what the desk should do next. Pure (tests/arrivalStage.test.ts). */
export type ArrivalStageId = 'cancelled' | 'awaiting_advance' | 'awaiting_check_in' | 'allocate_room' | 'room_ready' | 'in_house' | 'departing' | 'checked_out';
export interface ArrivalStage { id: ArrivalStageId; label: string; next: string; step: number }

export const ARRIVAL_STEPS = ['Advance', 'Self check-in', 'Room', 'In house', 'Checked out'] as const;

export function arrivalStage(s: { status: string; checkIn: string; checkOut: string; paid: number; rooms: string[]; allocationStatus: string; checkInReceived: boolean }, today: string): ArrivalStage {
  if (s.status === 'cancelled' || s.status === 'lost') return { id: 'cancelled', label: 'Cancelled', next: 'Settle any refund in Manage booking.', step: -1 };
  if (s.allocationStatus === 'checked_out' || (today > s.checkOut && s.allocationStatus !== 'checked_in')) return { id: 'checked_out', label: 'Checked out', next: 'Nothing to do.', step: 4 };
  if (s.allocationStatus === 'checked_in') return today >= s.checkOut
    ? { id: 'departing', label: 'Departing today', next: 'Collect any balance, then check out and release the room.', step: 3 }
    : { id: 'in_house', label: 'In house', next: `Staying until ${s.checkOut}.`, step: 3 };
  if (s.rooms.length) return { id: 'room_ready', label: 'Room assigned', next: 'Mark as checked in when the guest arrives.', step: 2 };
  if (s.checkInReceived) return { id: 'allocate_room', label: 'Documents received', next: 'Verify the IDs and assign a room or bed on Check-ins.', step: 2 };
  if (s.paid > 0) return { id: 'awaiting_check_in', label: 'Advance paid', next: 'Guest can fetch this booking on the self check-in page with mobile + date of birth.', step: 1 };
  return { id: 'awaiting_advance', label: 'Awaiting advance', next: 'Record the advance, or share a payment link.', step: 0 };
}
