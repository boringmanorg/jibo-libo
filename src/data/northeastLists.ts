/** What the Northeast tours cover at the owner's rates (2 Jan 2027): transport and stays, like the Meghalaya packages. */
export type NortheastTrip = 'Tawang' | 'Arunachal Pradesh' | 'Nagaland' | 'Assam' | 'Sikkim' | 'Meghalaya bike' | 'Arunachal bike';

const STAY = 'Every night: a dorm bed, or a private room for two at the higher price';
const permits = (t: NortheastTrip) => t === 'Tawang' || t === 'Arunachal Pradesh' || t === 'Nagaland' || t === 'Arunachal bike';

export function northeastInclusions(t: NortheastTrip): string[] {
  const help = permits(t) ? ['Help with the Inner Line Permit paperwork'] : [];
  const desk = 'Trip planning and WhatsApp support from the XTSY desk';
  if (t === 'Meghalaya bike') return ['Royal Enfield for 6 days, self-drive', 'Three Shillong nights: a dorm bed, or a private room at the higher price', 'One night in Cherrapunji: a private room, stay only', 'One night by the river at Shnonpedeng: a tent', desk];
  if (t === 'Arunachal bike') return ['Royal Enfield for 8 days, self-drive', 'Every night: a dorm bed, or a private room at the higher price', ...help, desk];
  const pickup = t === 'Nagaland' ? 'Pickup and drop in Guwahati or Dimapur' : t === 'Sikkim' ? 'Pickup and drop in Bagdogra or New Jalpaiguri' : 'Pickup and drop in Guwahati (airport or railway station)';
  if (t === 'Assam') return ['Private 5-seater cab with driver for all 6 days', pickup, 'Kaziranga nights: a resort room for two, with breakfast', 'Jorhat, Majuli and Guwahati nights: a dorm bed, or a private room for two at the higher price', 'Two private jeep safaris in Kaziranga', desk];
  return ['Private 5-seater cab with driver for the whole trip', pickup, STAY, ...help, desk];
}

export function northeastExclusions(t: NortheastTrip): string[] {
  const bike = t.endsWith('bike');
  return [
    t === 'Assam' ? 'Meals other than breakfast in Kaziranga; meal plans can be added on request' : 'Meals; meal plans can be added on request',
    ...(bike ? ['Fuel, tolls, riding gear, a back-up vehicle and any security deposit'] : []),
    ...(permits(t) ? ['Inner Line Permit fees'] : []),
    ...(t === 'Tawang' || t === 'Arunachal bike' ? ['The Bumla Pass permit, and a local vehicle there if one is needed'] : []),
    ...(t === 'Assam' ? ['Kaziranga park entry and camera fees, and the elephant safari'] : []),
    ...(t === 'Sikkim' ? ['Restricted area permits, where the route needs one'] : []),
    'Entry tickets and local guides',
    `Flights or trains to and from ${t === 'Sikkim' ? 'Bagdogra' : 'the start point'}`,
    'Personal expenses and tips',
  ];
}
