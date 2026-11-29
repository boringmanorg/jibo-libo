/** Guest movement classification shared by Today and inventory date details. */
export interface MovementGuest {
  id: string; propertyId: string; reference: string; name: string; phone: string; guests: number;
  checkIn: string; checkOut: string; status: string; roomTypeIds: string[]; units: string[];
  invoiceId?: string; invoiceNumber?: string;
  source?: 'sheet'; note?: string; channel?: string; arrivalKnown?: boolean; departureKnown?: boolean;
  checkInMark?: 'in_house' | 'awaiting';
}
export function guestMovements(rows: MovementGuest[], day: string) {
  const active = rows.filter((r) => !['lost', 'cancelled', 'cancelled_by_guest', 'cancelled_by_xtsy'].includes(r.status));
  return {
    arrivals: active.filter((r) => r.checkIn === day && r.status !== 'checked_out' && r.arrivalKnown !== false),
    inHouse: active.filter((r) => r.checkIn < day && r.checkOut > day && r.status !== 'checked_out'),
    departures: active.filter((r) => r.checkOut === day && r.departureKnown !== false),
    uncertain: active.filter((r) => (r.checkIn === day && r.arrivalKnown === false) || (r.checkOut === day && r.departureKnown === false)),
  };
}