/** Guest movement classification shared by Today and inventory date details. */
export interface MovementGuest {
  id: string; propertyId: string; reference: string; name: string; phone: string; guests: number;
  checkIn: string; checkOut: string; status: string; roomTypeIds: string[]; units: string[];
  invoiceId?: string; invoiceNumber?: string;
}
export function guestMovements(rows: MovementGuest[], day: string) {
  const active = rows.filter((r) => !['lost', 'cancelled', 'cancelled_by_guest', 'cancelled_by_xtsy'].includes(r.status));
  return {
    arrivals: active.filter((r) => r.checkIn === day && r.status !== 'checked_out'),
    inHouse: active.filter((r) => r.status === 'checked_in' && r.checkIn <= day && r.checkOut >= day),
    departures: active.filter((r) => r.checkOut === day && ['checked_in', 'checked_out'].includes(r.status)),
  };
}