/**
 * Travel knowledge base for the XTSY trip assistant.
 *
 * Every place has approximate coordinates, the cluster it belongs to, how long
 * a visit takes and a few facts. Clusters decide where a traveller can sleep:
 * the Shillong-region clusters are day trips from XTSY Travellers Hostel
 * (New Shillong Township). Shnonpedeng has its own XTSY-held camp; everything
 * further out needs a hotel in the cluster's base town, included on XTSY tours
 * (XTSY owns no stay there; the desk can help find a hotel, owner 5 Dec 2026).
 *
 * Coordinates and drive times are planning estimates, not navigation data.
 */

export type ClusterId =
  | 'shillong' | 'sohra' | 'east-khasi' | 'jaintia' | 'west-khasi' | 'garo'
  | 'guwahati' | 'manas' | 'kaziranga' | 'majuli' | 'tawang' | 'ziro' | 'mechuka' | 'nagaland' | 'manipur'
  | 'mizoram' | 'tripura' | 'sikkim';

export type HubId =
  | 'xtsy' | 'shillong' | 'gau' | 'guwahati' | 'sohra' | 'dawki' | 'jowai' | 'nongstoin'
  | 'tura' | 'baghmara' | 'kaziranga' | 'jorhat' | 'majuli' | 'tezpur' | 'bhalukpong'
  | 'dirang' | 'tawang' | 'itanagar' | 'ziro' | 'aalo' | 'mechuka' | 'manas' | 'dimapur' | 'kohima' | 'imphal'
  | 'silchar' | 'aizawl' | 'agartala' | 'siliguri' | 'gangtok';

export interface Cluster {
  id: ClusterId;
  name: string;
  /** Short label for titles. */
  short: string;
  state: string;
  /** Hub the cluster's overnight stay is in. */
  base: HubId;
  /** Where travellers sleep in this cluster. */
  stay: string;
  /** True when the whole cluster is a comfortable day trip from XTSY. */
  dayTripFromXtsy: boolean;
  permit?: string;
  season?: string;
}

export interface Place {
  id: string;
  name: string;
  aliases: string[];
  cluster: ClusterId;
  lat: number;
  lng: number;
  /** Hours on the ground (walks, viewpoints, treks). */
  visit: number;
  tags: string[];
  note?: string;
  /** Needs a whole day by itself (big treks, canyon expeditions). */
  fullDay?: boolean;
}

export const XTSY = {
  name: 'XTSY Travellers Hostel',
  area: 'New Shillong Township',
  address: 'Mawdiangdiang Road, New Shillong Township, Shillong, Meghalaya 793018',
  lat: 25.6025457,
  lng: 91.9448902,
};

export const CLUSTERS: Record<ClusterId, Cluster> = {
  shillong: { id: 'shillong', short: 'Shillong', name: 'Shillong & around', state: 'Meghalaya', base: 'xtsy', stay: 'XTSY Travellers Hostel, New Shillong Township (our own stay)', dayTripFromXtsy: true },
  sohra: { id: 'sohra', short: 'Cherrapunji', name: 'Cherrapunji (Sohra)', state: 'Meghalaya', base: 'xtsy', stay: 'XTSY Travellers Hostel, New Shillong Township (our own stay)', dayTripFromXtsy: true, season: 'Waterfalls peak June–September; clearest views October–March.' },
  'east-khasi': { id: 'east-khasi', short: 'Dawki', name: 'Dawki, Mawlynnong & Shnongpdeng', state: 'Meghalaya', base: 'xtsy', stay: 'XTSY Travellers Hostel, New Shillong Township (our own stay), or Shnonpedeng Riverside Camping by XTSY', dayTripFromXtsy: true, season: 'The Umngot is glass-clear November–April; in the monsoon it turns muddy and boating can stop.' },
  jaintia: { id: 'jaintia', short: 'Jowai', name: 'Jowai & the Jaintia Hills', state: 'Meghalaya', base: 'xtsy', stay: 'XTSY Travellers Hostel, New Shillong Township (our own stay)', dayTripFromXtsy: true },
  'west-khasi': { id: 'west-khasi', short: 'West Khasi Hills', name: 'West Khasi Hills', state: 'Meghalaya', base: 'nongstoin', stay: 'Hotel near Nongstoin (included on XTSY tours)', dayTripFromXtsy: false, season: 'Roads are slow in the monsoon; October–April is easiest.' },
  garo: { id: 'garo', short: 'Garo Hills', name: 'Garo Hills (Tura, Siju, Baghmara, Wari Chora)', state: 'Meghalaya', base: 'baghmara', stay: 'Hotel in Tura or Baghmara (included on XTSY tours)', dayTripFromXtsy: false, season: 'Wari Chora boat rides need the dry season (November–March).' },
  guwahati: { id: 'guwahati', short: 'Guwahati', name: 'Guwahati', state: 'Assam', base: 'guwahati', stay: 'Hotel in Guwahati (included on XTSY tours)', dayTripFromXtsy: false },
  manas: { id: 'manas', short: 'Manas', name: 'Manas National Park', state: 'Assam', base: 'manas', stay: 'Lodge near Bansbari, Manas (included on XTSY tours)', dayTripFromXtsy: false, season: 'Safaris usually run from October/November to May; the park closes in the monsoon.' },
  kaziranga: { id: 'kaziranga', short: 'Kaziranga', name: 'Kaziranga National Park', state: 'Assam', base: 'kaziranga', stay: 'Lodge at Kohora, Kaziranga (included on XTSY tours)', dayTripFromXtsy: false, season: 'Safaris usually run November–April; the park closes in the monsoon.' },
  majuli: { id: 'majuli', short: 'Majuli', name: 'Majuli river island', state: 'Assam', base: 'majuli', stay: 'Bamboo cottage on Majuli (included on XTSY tours)', dayTripFromXtsy: false },
  tawang: { id: 'tawang', short: 'Tawang', name: 'Western Arunachal (Dirang, Sela, Tawang)', state: 'Arunachal Pradesh', base: 'tawang', stay: 'Hotels in Dirang and Tawang (included on XTSY tours)', dayTripFromXtsy: false, permit: 'Indian travellers need an Arunachal Inner Line Permit (ILP); foreign nationals need a Protected Area Permit. Bumla needs a separate army permit.', season: 'April–June and October–November are best; Sela Pass can shut with snow December–February.' },
  ziro: { id: 'ziro', short: 'Ziro', name: 'Ziro Valley', state: 'Arunachal Pradesh', base: 'ziro', stay: 'Hotel in Ziro (included on XTSY tours)', dayTripFromXtsy: false, permit: 'Arunachal ILP (Indians) or PAP (foreign nationals) needed.', season: 'Ziro Festival of Music is in late September.' },
  mechuka: { id: 'mechuka', short: 'Mechuka', name: 'Mechuka valley', state: 'Arunachal Pradesh', base: 'mechuka', stay: 'Hotel in Mechuka (included on XTSY tours)', dayTripFromXtsy: false, permit: 'Arunachal ILP (Indians) or PAP (foreign nationals) needed. Mechuka is close to the border; carry ID at every check post.', season: 'October–April is driest; snow and road blocks are possible December–February, and landslides in the monsoon.' },
  nagaland: { id: 'nagaland', short: 'Kohima', name: 'Kohima & Dzukou', state: 'Nagaland', base: 'kohima', stay: 'Hotel in Kohima (included on XTSY tours)', dayTripFromXtsy: false, permit: 'Indian travellers need a Nagaland ILP (online).', season: 'Hornbill Festival runs 1–10 December; Dzukou lilies bloom June–July.' },
  manipur: { id: 'manipur', short: 'Imphal', name: 'Imphal & Loktak Lake', state: 'Manipur', base: 'imphal', stay: 'Hotel in Imphal (included on XTSY tours)', dayTripFromXtsy: false, permit: 'Indian travellers need a Manipur ILP. Check current travel advisories before booking.' },
  mizoram: { id: 'mizoram', short: 'Aizawl', name: 'Aizawl', state: 'Mizoram', base: 'aizawl', stay: 'Hotel in Aizawl (included on XTSY tours)', dayTripFromXtsy: false, permit: 'Indian travellers need a Mizoram ILP.' },
  tripura: { id: 'tripura', short: 'Agartala', name: 'Agartala & Unakoti', state: 'Tripura', base: 'agartala', stay: 'Hotel in Agartala (included on XTSY tours)', dayTripFromXtsy: false },
  sikkim: { id: 'sikkim', short: 'Gangtok', name: 'Gangtok & Sikkim', state: 'Sikkim', base: 'gangtok', stay: 'Hotel in Gangtok (included on XTSY tours)', dayTripFromXtsy: false, permit: 'Tsomgo, Nathula and North Sikkim need local permits (arranged with the stay); foreign nationals need a Restricted Area Permit.' },
};

const P = (id: string, name: string, cluster: ClusterId, lat: number, lng: number, visit: number, tags: string[], aliases: string[] = [], extra: Partial<Place> = {}): Place =>
  ({ id, name, cluster, lat, lng, visit, tags, aliases, ...extra });

export const PLACES: Place[] = [
  // Shillong & around (from XTSY: 0–1 h)
  P('shillong', 'Shillong city', 'shillong', 25.576, 91.883, 3, ['culture', 'food', 'shopping'], ['shillong', 'police bazaar', 'bara bazaar', 'wards lake', "ward's lake"]),
  P('umiam', 'Umiam Lake', 'shillong', 25.658, 91.887, 1.5, ['lake', 'kayaking', 'sunset', 'photography'], ['umiam', 'barapani', 'bara pani']),
  P('elephant-falls', 'Elephant Falls', 'shillong', 25.539, 91.821, 1, ['waterfall'], ['elephant falls', 'elephant fall']),
  P('shillong-peak', 'Shillong Peak', 'shillong', 25.545, 91.871, 1, ['viewpoint'], ['shillong peak']),
  P('laitlum', 'Laitlum Canyons', 'shillong', 25.463, 91.952, 2, ['viewpoint', 'sunrise', 'trekking', 'photography'], ['laitlum', 'lait lum']),
  P('mawphlang', 'Mawphlang Sacred Forest', 'shillong', 25.447, 91.756, 2, ['culture', 'forest', 'nature'], ['mawphlang', 'sacred forest', 'sacred grove']),
  P('don-bosco', 'Don Bosco Museum', 'shillong', 25.572, 91.899, 1.5, ['culture', 'museum'], ['don bosco']),
  // Shillong city waterfalls (short stops; viewpoints, not swimming spots).
  P('sweet-falls', 'Sweet Falls', 'shillong', 25.561, 91.959, 1, ['waterfall', 'viewpoint'], ['sweet falls', 'sweet fall'], { note: 'A 96 m single drop. View it from the top platform only: the path to the edge is unsafe.' }),
  P('spread-eagle-falls', 'Spread Eagle Falls', 'shillong', 25.570, 91.868, 0.75, ['waterfall'], ['spread eagle', 'spread eagle falls']),
  P('bishop-beadon-falls', 'Bishop & Beadon Falls', 'shillong', 25.590, 91.905, 0.75, ['waterfall', 'viewpoint'], ['bishop falls', 'beadon falls', 'bishop beadon']),
  // Offbeat East Khasi Hills (hard-going but doable from XTSY in a day with an early start).
  P('david-scott-trail', 'David Scott Trail (Ladmawphlang to Mawphlang)', 'shillong', 25.430, 91.740, 6, ['trekking', 'history', 'river'], ['david scott', 'david scott trail', 'david scott trek', 'ladmawphlang', 'lad mawphlang'], { fullDay: true, note: 'About 16 km on an old British-era stone trade path, 1,536–1,829 m. Usually walked one way from Ladmawphlang to Mawphlang; arrange the cab to wait at the far end.' }),
  P('nongjrong', 'Nongjrong sunrise viewpoint', 'shillong', 25.320, 91.990, 1.5, ['viewpoint', 'sunrise', 'photography'], ['nongjrong'], { note: 'About 60 km from Shillong. Leave XTSY around 3:30 AM to be on the hilltop before sunrise; the sea of clouds is best November–February.' }),
  P('mawryngkhang', 'Mawryngkhang bamboo trail, Wahkhen', 'shillong', 25.351, 91.836, 4.5, ['trekking', 'adventure', 'viewpoint'], ['mawryngkhang', 'wahkhen', 'bamboo trail', 'bamboo trek', 'king of stones'], { fullDay: true, note: 'Bamboo walkways and bridges on a cliff face; 3–5 hours on foot. Start by 7 AM, take a local guide, and skip it if you have vertigo or it has just rained.' }),
  P('kongthong', 'Kongthong whistling village', 'shillong', 25.300, 91.800, 3, ['village', 'culture', 'trekking'], ['kongthong', 'whistling village'], { note: 'Each villager has a whistled name (jingrwai iawbei). Treat it as a living village, not a show: ask before recording.' }),
  P('mawjymbuin', 'Mawjymbuin Cave, Mawsynram', 'sohra', 25.297, 91.583, 1.5, ['cave'], ['mawsynram', 'mawjymbuin']),
  P('krem-puri', 'Krem Puri sandstone cave, Laitsohum', 'sohra', 25.330, 91.550, 5, ['cave', 'adventure'], ['krem puri', 'kreme puri', 'laitsohum', 'sandstone cave'], { fullDay: true, note: 'World’s longest known sandstone cave (about 24.5 km surveyed). Not a show cave: enter only with a local guide, helmet and headlamp, and expect to get wet and muddy.' }),
  P('mawlyngbna', 'Mawlyngbna fossil village', 'sohra', 25.270, 91.620, 4, ['village', 'trekking', 'adventure', 'fossils'], ['mawlyngbna', 'mawlongbna', 'umkhakoi', 'um khakoi'], { fullDay: true, note: 'About 75–78 km from Shillong via Mawsynram. Fossil trail and the crevice walk (Mawsiangjroi, with ladders) need a community guide from the village.' }),
  // Sohra
  P('sohra', 'Cherrapunji (Sohra)', 'sohra', 25.284, 91.721, 1, ['waterfall', 'viewpoint'], ['cherrapunji', 'cherrapunjee', 'cherra', 'sohra']),
  P('nohkalikai', 'Nohkalikai Falls', 'sohra', 25.275, 91.688, 1, ['waterfall', 'viewpoint'], ['nohkalikai', 'nohkalikai falls']),
  P('seven-sisters', 'Seven Sisters Falls', 'sohra', 25.257, 91.733, 0.75, ['waterfall'], ['seven sisters', 'seven sister', 'nohsngithiang']),
  P('mawsmai', 'Mawsmai Cave', 'sohra', 25.247, 91.728, 1, ['cave'], ['mawsmai']),
  P('arwah', 'Arwah Cave', 'sohra', 25.296, 91.715, 1.5, ['cave'], ['arwah']),
  P('wei-sawdong', 'Wei Sawdong Falls', 'sohra', 25.292, 91.743, 2, ['waterfall', 'trekking'], ['wei sawdong', 'weisawdong']),
  P('dainthlen', 'Dainthlen Falls', 'sohra', 25.303, 91.717, 0.75, ['waterfall'], ['dainthlen']),
  P('nongriat', 'Double Decker Root Bridge, Nongriat', 'sohra', 25.241, 91.678, 6.5, ['trekking', 'root bridge'], ['nongriat', 'double decker', 'double-decker', 'root bridge', 'living root bridge', 'tyrna', 'rainbow falls'], { fullDay: true, note: 'About 3,500 steps down from Tyrna and back up; start by 7 AM. Rainbow Falls is a further 1–2 hours on foot beyond the Double Decker: to add it, start at first light and keep a torch.' }),
  P('mawkdok', 'Mawkdok Dympep Valley', 'sohra', 25.393, 91.767, 0.75, ['viewpoint', 'ziplining'], ['mawkdok', 'dympep']),
  P('garden-of-caves', 'Garden of Caves, Laitmawsiang', 'sohra', 25.300, 91.690, 1.5, ['cave', 'waterfall'], ['garden of caves', 'laitmawsiang']),
  P('kynrem', 'Kynrem Falls, Thangkharang Park', 'sohra', 25.227, 91.716, 1, ['waterfall', 'viewpoint'], ['kynrem', 'thangkharang']),
  P('krem-mawmluh', 'Krem Mawmluh', 'sohra', 25.262, 91.712, 1.5, ['cave', 'history'], ['mawmluh', 'krem mawmluh'], { note: 'About 7.2 km long; its stalagmites define the Meghalayan Age of geological time. Wet inside: go with a guide and a torch.' }),
  // Dawki / Mawlynnong / Shnongpdeng
  P('dawki', 'Dawki & the Umngot River', 'east-khasi', 25.186, 92.020, 2.5, ['river', 'boating', 'kayaking', 'border'], ['dawki', 'umngot', 'umngot river']),
  P('shnongpdeng', 'Shnongpdeng', 'east-khasi', 25.184, 92.006, 3, ['river', 'kayaking', 'camping', 'cliff jumping'], ['shnongpdeng', 'shnong pdeng']),
  P('mawlynnong', 'Mawlynnong village', 'east-khasi', 25.202, 91.916, 2, ['culture', 'village', 'root bridge'], ['mawlynnong', 'cleanest village', 'riwai']),
  // Jaintia
  P('krang-suri', 'Krang Suri Falls', 'jaintia', 25.241, 92.185, 2, ['waterfall', 'swimming'], ['krang suri', 'krang shuri', 'krangsuri']),
  P('jowai', 'Jowai & Thadlaskein Lake', 'jaintia', 25.450, 92.200, 1.5, ['culture', 'lake'], ['jowai', 'thadlaskein']),
  P('nartiang', 'Nartiang Monoliths', 'jaintia', 25.570, 92.213, 1, ['culture', 'history'], ['nartiang', 'monoliths']),
  P('phe-phe', 'Phe Phe Falls', 'jaintia', 25.330, 92.140, 2, ['waterfall', 'trekking'], ['phe phe', 'phephe']),
  P('tyrshi', 'Tyrshi Falls', 'jaintia', 25.470, 92.165, 1, ['waterfall'], ['tyrshi', 'tyrshi falls'], { note: 'Just off the Shillong–Jowai road, a short walk across rice fields.' }),
  P('ialong', 'Ialong Park, Jowai', 'jaintia', 25.430, 92.215, 1, ['viewpoint', 'forest'], ['ialong', 'ialong park']),
  // West Khasi Hills
  P('nongkhnum', 'Nongkhnum River Island', 'west-khasi', 25.640, 91.180, 3, ['river', 'camping'], ['nongkhnum']),
  P('langshiang', 'Langshiang Falls', 'west-khasi', 25.577, 91.136, 2, ['waterfall'], ['langshiang']),
  P('mawphanlur', 'Mawphanlur', 'west-khasi', 25.480, 91.370, 2, ['lake', 'camping', 'viewpoint'], ['mawphanlur']),
  // Garo Hills
  P('tura', 'Tura & Tura Peak', 'garo', 25.514, 90.203, 2, ['viewpoint', 'culture'], ['tura', 'tura peak']),
  P('nokrek', 'Nokrek National Park', 'garo', 25.676, 90.317, 5, ['wildlife', 'trekking'], ['nokrek'], { fullDay: true }),
  P('daribokgre', 'Daribokgre village', 'garo', 25.600, 90.320, 3, ['village', 'culture'], ['daribokgre']),
  P('siju', 'Siju Cave & Simsang River', 'garo', 25.352, 90.686, 2.5, ['cave'], ['siju', 'simsang']),
  P('wari-chora', 'Wari Chora canyon', 'garo', 25.300, 90.560, 8, ['canyon', 'boating', 'trekking', 'adventure'], ['wari chora', 'warichora', 'wari-chora', 'rongrenggiri'], { fullDay: true, note: 'Remote canyon near Baghmara: guided jungle walk plus a wooden-boat ride through the gorge. Needs a local guide.' }),
  P('balpakram', 'Balpakram National Park', 'garo', 25.323, 90.862, 6, ['wildlife', 'canyon'], ['balpakram'], { fullDay: true }),
  P('baghmara', 'Baghmara', 'garo', 25.199, 90.634, 1, ['river'], ['baghmara']),
  // Assam
  P('guwahati', 'Guwahati & Kamakhya Temple', 'guwahati', 26.166, 91.705, 3, ['culture', 'temple'], ['guwahati', 'kamakhya', 'brahmaputra']),
  P('pobitora', 'Pobitora Wildlife Sanctuary', 'guwahati', 26.241, 92.058, 4, ['wildlife', 'safari'], ['pobitora', 'pabitora']),
  P('sualkuchi', 'Sualkuchi silk village', 'guwahati', 26.170, 91.570, 2, ['culture', 'village', 'shopping'], ['sualkuchi']),
  P('hajo', 'Hajo', 'guwahati', 26.249, 91.526, 2, ['culture', 'temple'], ['hajo', 'hayagriva madhava', 'poa mecca']),
  P('manas', 'Manas National Park', 'manas', 26.717, 90.933, 6, ['wildlife', 'safari'], ['manas', 'manas national park', 'bansbari'], { fullDay: true }),
  P('kaziranga', 'Kaziranga National Park', 'kaziranga', 26.580, 93.410, 6, ['wildlife', 'safari'], ['kaziranga', 'rhino'], { fullDay: true }),
  P('majuli', 'Majuli river island', 'majuli', 26.950, 94.170, 6, ['culture', 'island'], ['majuli'], { fullDay: true }),
  // Arunachal
  P('dirang', 'Dirang valley', 'tawang', 27.358, 92.241, 2, ['valley', 'culture'], ['dirang', 'bomdila']),
  P('sela', 'Sela Pass', 'tawang', 27.503, 92.105, 1, ['viewpoint', 'snow'], ['sela', 'sela pass']),
  P('tawang', 'Tawang Monastery', 'tawang', 27.586, 91.865, 4, ['culture', 'monastery', 'snow'], ['tawang']),
  P('bumla', 'Bumla Pass', 'tawang', 27.740, 91.910, 6, ['snow', 'border'], ['bumla', 'bum la', 'madhuri lake', 'sangetsar'], { fullDay: true, note: 'Needs an army permit arranged in Tawang the day before.' }),
  P('ziro', 'Ziro Valley', 'ziro', 27.546, 93.831, 5, ['valley', 'culture', 'festival'], ['ziro', 'apatani'], { fullDay: true }),
  P('mechuka', 'Mechuka valley', 'mechuka', 28.605, 94.128, 6, ['valley', 'culture', 'monastery', 'snow'], ['mechuka', 'menchukha', 'mechukha'], { fullDay: true, note: 'About 187 km beyond Aalo on a mountain road; allow a full travel day each way.' }),
  // Nagaland
  P('kohima', 'Kohima & Kisama (Hornbill)', 'nagaland', 25.670, 94.110, 4, ['culture', 'festival', 'history'], ['kohima', 'hornbill', 'kisama']),
  P('khonoma', 'Khonoma green village', 'nagaland', 25.651, 94.024, 3, ['village', 'culture'], ['khonoma']),
  P('dzukou', 'Dzukou Valley trek', 'nagaland', 25.558, 94.068, 8, ['trekking', 'valley'], ['dzukou', 'dzukou valley'], { fullDay: true }),
  // Manipur, Mizoram, Tripura
  P('imphal', 'Imphal', 'manipur', 24.817, 93.937, 4, ['culture', 'history'], ['imphal', 'manipur']),
  P('loktak', 'Loktak Lake', 'manipur', 24.550, 93.780, 4, ['lake'], ['loktak', 'keibul lamjao']),
  P('aizawl', 'Aizawl', 'mizoram', 23.727, 92.718, 4, ['culture'], ['aizawl', 'mizoram']),
  P('agartala', 'Agartala & Ujjayanta Palace', 'tripura', 23.831, 91.286, 4, ['culture', 'palace'], ['agartala', 'tripura', 'ujjayanta']),
  P('unakoti', 'Unakoti rock carvings', 'tripura', 24.320, 92.070, 3, ['history'], ['unakoti']),
  // Sikkim
  P('gangtok', 'Gangtok', 'sikkim', 27.339, 88.606, 4, ['culture', 'mountains'], ['gangtok', 'sikkim', 'mg marg']),
  P('tsomgo', 'Tsomgo Lake & Nathula', 'sikkim', 27.375, 88.763, 6, ['lake', 'snow'], ['tsomgo', 'changu', 'nathula', 'nathu la'], { fullDay: true }),
  P('lachung', 'Lachung & Yumthang', 'sikkim', 27.690, 88.743, 8, ['valley', 'snow'], ['lachung', 'yumthang', 'north sikkim', 'gurudongmar'], { fullDay: true }),
  P('pelling', 'Pelling', 'sikkim', 27.300, 88.240, 4, ['mountains', 'monastery'], ['pelling']),
];

export const PLACE_BY_ID: Record<string, Place> = Object.fromEntries(PLACES.map((p) => [p.id, p]));
