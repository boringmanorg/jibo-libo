/**
 * Practical planning notes for each Northeast city hub (/destinations/<state>/<city>): how to get
 * there, when to go, how long to spend and where to stay. Added after the SEO audit of 4 Dec 2026
 * found the city pages thin. Browser-safe, hand-written; travel times are rounded road estimates,
 * never live timetables. XTSY's own stays are only the hostel in New Shillong Township and the
 * Shnonpedeng riverside camp; XTSY owns no stay anywhere else; the desk helps find hotels through its accommodation network (owner, 5 Dec 2026).
 */
import { CAMP } from './shnonpedengCamp';

export interface CityGuide {
  gettingThere: string;
  bestTime: string;
  howLong: string;
  stay: string;
  /** One more fact worth knowing before you go, where there is one. */
  note?: string;
}

const HOSTEL = 'XTSY Travellers Hostel in New Shillong Township, our own stay';
const PARTNER = (where: string) => `XTSY has no stay here. On an XTSY tour, a ${where.replace(/^(guesthouse|homestay|hotel) in /, 'hotel in ')} is included; otherwise book a ${where} directly.`;

export const CITY_GUIDES: Record<string, CityGuide> = {
  // Meghalaya
  'meghalaya/shillong': {
    gettingThere: 'Fly into Guwahati and drive up to Shillong in about 3 hours, or fly into Shillong Airport at Umroi, about 30 km north of the city. Shared taxis to Shillong also leave from Guwahati through the day.',
    bestTime: 'October to May brings clear skies and cool days. June to September is the monsoon: wetter roads, but the waterfalls around the city are at their fullest.',
    howLong: 'Two days covers Umiam Lake, Shillong Peak, Elephant Falls and Laitlum. Add a day each for Cherrapunji and for Dawki and Mawlynnong, which are day trips from the city.',
    stay: `${HOSTEL}, with dorm beds and private rooms. Every day trip on this page starts from its gate.`,
  },
  'meghalaya/cherrapunji': {
    gettingThere: 'Cherrapunji (Sohra) is about 55 km south of Shillong, roughly 2 hours by road past the Mawkdok valley viewpoint. There is no airport or railway, so travellers come by taxi or on a guided day tour from Shillong.',
    bestTime: 'The waterfalls peak from June to September. October to March gives the clearest views into the gorges and the driest trails down to the root bridges.',
    howLong: 'One full day covers Nohkalikai Falls, Seven Sisters Falls and Mawsmai Cave. The Nongriat double-decker root bridge is a steep walk of about 3,500 steps each way, so give it a second day.',
    stay: `Most guests visit as a day trip from ${HOSTEL}.`,
  },
  'meghalaya/dawki': {
    gettingThere: 'Dawki is about 3 hours by road from Shillong, on the highway down to the Tamabil border crossing with Bangladesh. Shnonpedeng, the riverside village for boating and camping, is a short drive upstream.',
    bestTime: 'November to April, when the Umngot runs clear enough to see the riverbed. In the monsoon the water turns cloudy and boating can stop after heavy rain.',
    howLong: 'A long day trip from Shillong covers Dawki, the Umngot boat ride and Mawlynnong. Stay a night by the river to add kayaking and a quiet morning at Shnonpedeng.',
    stay: `${CAMP.name}, an XTSY franchise camp by the Umngot, or a day trip from ${HOSTEL}.`,
  },
  'meghalaya/mawlynnong': {
    gettingThere: 'Mawlynnong is about 90 km from Shillong, around 2.5 hours by car. The Riwai single-decker root bridge is a short walk from the village, and Dawki is under an hour further on.',
    bestTime: 'October to April for dry paths and clear views from the bamboo Sky View platform. The village is green and lush, but wet, from June to September.',
    howLong: 'Two to three hours is enough for the village walk and the Riwai root bridge. Most travellers pair it with Dawki in one day.',
    stay: `Most guests visit as a day trip from ${HOSTEL}.`,
  },
  'meghalaya/jowai': {
    gettingThere: 'Jowai, the main town of the Jaintia Hills, is about 65 km east of Shillong on the highway towards Silchar, roughly 1.5 to 2 hours by road.',
    bestTime: 'October to March for clear pools at Krang Suri and dry cave entrances. Jowai\'s Behdienkhlam festival is held in July.',
    howLong: 'One day covers Krang Suri Falls, the Nartiang monoliths and Thadlaskein Lake.',
    stay: `Most guests visit as a day trip from ${HOSTEL}.`,
  },
  'meghalaya/mawsynram': {
    gettingThere: 'Mawsynram is about 60 km south-west of Shillong, around 2 hours by road through the Khasi Hills.',
    bestTime: 'Come in the monsoon, June to September, to see some of the heaviest rain on earth. Come from October to March for views over the plains of Bangladesh.',
    howLong: 'Half a day covers the Mawjymbuin cave and its stalagmite. Pair it with Shillong sightseeing on the same day.',
    stay: `Most guests visit as a day trip from ${HOSTEL}.`,
  },
  'meghalaya/nongstoin': {
    gettingThere: 'Nongstoin, headquarters of the West Khasi Hills, is about 3 hours west of Shillong by road. Langshiang Falls and Nongkhnum river island are further out on rural roads.',
    bestTime: 'October to March, when the rural roads are dry. Langshiang Falls is fullest just after the monsoon, in September and October.',
    howLong: 'Seeing Langshiang Falls and Nongkhnum Island makes a long day, so many travellers spend a night in the area.',
    stay: PARTNER('guesthouse in the West Khasi Hills'),
  },
  'meghalaya/tura': {
    gettingThere: 'Tura is reached from Guwahati in about 5 to 6 hours by road through Goalpara. From Shillong it is a full day\'s drive, so most Garo Hills trips are planned from Guwahati.',
    bestTime: 'November to March. The Wari Chora boat rides need the dry season, and forest trails in Balpakram and Nokrek are easier then.',
    howLong: 'Allow three to four days to see Tura Peak, Siju Cave, Balpakram and Wari Chora, as the distances are long.',
    stay: PARTNER('guesthouse in Tura or Baghmara'),
  },
  // Assam
  'assam/guwahati': {
    gettingThere: 'Guwahati has the Northeast\'s busiest airport and its main railway station. Shillong is about 3 hours away by road, so most Meghalaya trips start here.',
    bestTime: 'October to April is dry and pleasant. The Kamakhya temple shuts for the three days of the Ambubachi Mela each June, when crowds are at their largest.',
    howLong: 'One day covers Kamakhya temple on Nilachal Hill, the ferry to Umananda island and an evening on the Brahmaputra.',
    stay: 'Most travellers continue to Shillong the same day, about 3 hours by road, and stay at ' + HOSTEL + '.',
  },
  'assam/kaziranga': {
    gettingThere: 'Kohora, the main gate of Kaziranga, is about 200 km east of Guwahati, roughly 4 to 5 hours by road. Jorhat airport is about 2 hours away on the other side.',
    bestTime: 'November to April, when the safari zones are open. The park closes in the monsoon, when the Brahmaputra floods the grasslands.',
    howLong: 'Two nights gives you a morning and an afternoon jeep safari in different zones, the best chance of seeing rhinos, wild buffalo and elephants.',
    stay: PARTNER('lodge at Kohora'),
  },
  'assam/majuli': {
    gettingThere: 'Drive or take a train to Jorhat, then take the ferry from Nimati Ghat across the Brahmaputra to Majuli. The crossing takes about an hour, and ferries stop after dark.',
    bestTime: 'October to March, when the river is calm and the ferries run steadily. The Raas festival in November fills the island\'s satras with music and drama.',
    howLong: 'Two days lets you visit several satras, a Mishing village and the mask-makers of Samaguri at an easy pace.',
    stay: PARTNER('bamboo cottage on Majuli'),
  },
  'assam/jorhat': {
    gettingThere: 'Jorhat has its own airport and railway station, and is about 6 to 7 hours from Guwahati by road. It is the starting point for the Majuli ferry and about 2 hours from Kaziranga.',
    bestTime: 'October to April for tea-garden walks in dry weather. The first flush of tea is plucked in spring.',
    howLong: 'Half a day for a tea estate visit, then move on to Majuli or Kaziranga.',
    stay: PARTNER('hotel in Jorhat'),
  },
  // Arunachal Pradesh
  'arunachal-pradesh/tawang': {
    gettingThere: 'Tawang is reached from Guwahati in two days by road, through Tezpur, Bhalukpong, Bomdila and Dirang, then over the 4,170 m Sela Pass. Most travellers break the journey at Dirang.',
    bestTime: 'April to June and October to November. Snow can shut Sela Pass from December to February.',
    howLong: 'Allow seven days in all: four on the road there and back, and two or three in Tawang for the monastery, the lakes and, with an army permit, Bumla.',
    stay: PARTNER('stay in Dirang and Tawang'),
  },
  'arunachal-pradesh/dirang': {
    gettingThere: 'Dirang is on the Bomdila–Tawang road, a long day\'s drive from Guwahati through Tezpur and Bhalukpong.',
    bestTime: 'April to June and October to November, when the orchards and the Sangti valley are at their best and Sela Pass beyond is usually open.',
    howLong: 'One night is usual, as a rest stop before Sela Pass. Stay two to see the hot springs, Dirang Dzong and the Sangti valley.',
    stay: PARTNER('stay in Dirang'),
  },
  'arunachal-pradesh/itanagar': {
    gettingThere: 'Itanagar has its own airport, Donyi Polo Airport at Hollongi, and trains run to nearby Naharlagun. By road it is about 8 to 9 hours from Guwahati.',
    bestTime: 'October to April. Heavy monsoon rain from June to September can block hill roads.',
    howLong: 'One day for Ita Fort, the Gompa Buddhist temple and the state museum, then continue to Ziro.',
    stay: PARTNER('hotel in Itanagar'),
  },
  'arunachal-pradesh/ziro': {
    gettingThere: 'Ziro is about 4 to 5 hours by road from Itanagar, or a similar drive from North Lakhimpur in Assam, the nearest large railway station.',
    bestTime: 'March to May and September to November. The Ziro Festival of Music is held in late September.',
    howLong: 'Two to three days to walk between Apatani villages, see the rice-and-fish fields and visit the pine and bamboo groves.',
    stay: PARTNER('homestay in Ziro'),
  },
  // Nagaland
  'nagaland/kohima': {
    gettingThere: 'Fly or take a train to Dimapur, then drive about 3 hours up to Kohima. Shared taxis run between the two towns.',
    bestTime: 'October to May. The Hornbill Festival at Kisama runs from 1 to 10 December, and the Dzukou Valley lilies bloom in June and July.',
    howLong: 'Two days for the War Cemetery, Kohima village and the museum. Add two days for a trek to Dzukou Valley.',
    stay: PARTNER('homestay in Kohima'),
  },
  'nagaland/dimapur': {
    gettingThere: 'Dimapur has Nagaland\'s only airport and its main railway station, on the Guwahati–Dibrugarh line. Most Nagaland trips start here.',
    bestTime: 'October to April for dry, mild weather.',
    howLong: 'Half a day is enough for the Kachari ruins and the town market before you head up to Kohima. Leave by early afternoon, as the hill road to Kohima takes about 3 hours and is slower after dark.',
    stay: PARTNER('hotel in Dimapur'),
    note: 'The Kachari ruins are rows of tall, mushroom-topped stone pillars left by the Dimasa Kachari kingdom.',
  },
  'nagaland/mokokchung': {
    gettingThere: 'Mokokchung is about 3 to 4 hours by road from Jorhat in Assam, the nearest airport, or a longer drive north from Kohima.',
    bestTime: 'October to May. The Ao Naga Moatsu festival is held in early May.',
    howLong: 'Two days to visit Ao villages such as Ungma and Longkhum and to see how village councils still run daily life.',
    stay: PARTNER('homestay in the Mokokchung area'),
    note: 'Many Ao villages sit along ridge tops, and Longkhum is known for its views across the hills.',
  },
  // Manipur
  'manipur/imphal': {
    gettingThere: 'Most travellers fly into Imphal\'s Bir Tikendrajit airport. By road it is a long day\'s drive from Dimapur through Kohima.',
    bestTime: 'October to March. The Sangai Festival is held in November. Check current travel advisories before you book.',
    howLong: 'Two days for Kangla Fort, Ima Keithel market and the war cemeteries, plus a day trip to Loktak Lake.',
    stay: PARTNER('hotel in Imphal'),
    note: 'Ima Keithel, the Mothers\' Market, is run entirely by women traders, and Kangla Fort was the seat of Manipur\'s kings.',
  },
  'manipur/loktak': {
    gettingThere: 'Loktak Lake is about 45 km south of Imphal, near Moirang, roughly 1 to 1.5 hours by road.',
    bestTime: 'October to March, when the floating phumdi islands are easiest to see and migratory birds arrive.',
    howLong: 'A day trip from Imphal covers a boat ride among the phumdis and Keibul Lamjao National Park, home of the sangai deer.',
    stay: PARTNER('hotel in Imphal or a homestay by the lake'),
    note: 'Loktak is the largest freshwater lake in Northeast India. Sendra island has a viewpoint over the floating phumdis.',
  },
  'manipur/ukhrul': {
    gettingThere: 'Ukhrul is about 80 km north-east of Imphal, roughly 3 hours by hill road.',
    bestTime: 'May and June, when the Shirui lily flowers on Shirui Kashung peak and the Shirui Lily Festival is held. October to March is drier for walking.',
    howLong: 'Two days to climb Shirui peak and visit Tangkhul Naga villages.',
    stay: PARTNER('homestay in Ukhrul'),
    note: 'The Shirui lily is Manipur\'s state flower and grows wild only on the Shirui hills.',
  },
  // Mizoram
  'mizoram/aizawl': {
    gettingThere: 'Fly into Lengpui Airport, about an hour\'s drive from the city. By road Aizawl is a long day from Silchar in Assam.',
    bestTime: 'October to March for clear ridge-top views. The spring festival Chapchar Kut is held in March.',
    howLong: 'Two days for the city viewpoints, the Mizoram State Museum and Bara Bazar, plus a day trip to Reiek.',
    stay: PARTNER('hotel in Aizawl'),
    note: 'Sunday is a day of rest in Mizoram, and most shops and restaurants close, so plan sightseeing for the other days of the week.',
  },
  'mizoram/reiek': {
    gettingThere: 'Reiek is about 30 km west of Aizawl, roughly an hour by road, with a short walk to the top of Reiek Tlang.',
    bestTime: 'October to March, when the air is clear enough to see far across the hills.',
    howLong: 'Half a day covers the walk to the summit and the heritage village of traditional Mizo houses.',
    stay: 'Most travellers visit as a day trip from Aizawl. ' + PARTNER('hotel in Aizawl'),
  },
  'mizoram/phawngpui': {
    gettingThere: 'Phawngpui, the Blue Mountain, is in the far south-east of Mizoram, a long drive from Aizawl. The base village is Sangau, and entry to the national park needs permission from the forest department.',
    bestTime: 'October to March, when the trails are dry and the views from the summit are clearest.',
    howLong: 'Allow four to five days from Aizawl, including the drive each way and a day for the climb.',
    stay: PARTNER('homestay near Sangau'),
  },
  // Tripura
  'tripura/agartala': {
    gettingThere: 'Agartala has its own airport and railway station. The Akhaura crossing into Bangladesh is on the edge of the city.',
    bestTime: 'October to March, when the weather is mild and dry.',
    howLong: 'One day for Ujjayanta Palace, now the state museum, and the old city. Use Agartala as the base for day trips to Neermahal.',
    stay: PARTNER('hotel in Agartala'),
    note: 'Ujjayanta Palace was finished in 1901 for Maharaja Radha Kishore Manikya. The Tripura Sundari temple at Udaipur, about 55 km south, is one of the 51 Shakti Peethas.',
  },
  'tripura/neermahal': {
    gettingThere: 'Neermahal is at Melaghar, about 55 km south of Agartala, roughly 1.5 hours by road. Boats cross Rudrasagar Lake to the palace from the jetty.',
    bestTime: 'October to March. After the monsoon the lake is full and the palace sits right in the water.',
    howLong: 'Half a day for the boat ride and the palace. Combine it with the Tripura Sundari temple at Udaipur.',
    stay: 'Most travellers visit as a day trip from Agartala. ' + PARTNER('hotel in Agartala'),
    note: 'Neermahal was built in the 1930s by Maharaja Bir Bikram Kishore Manikya as a summer palace, and mixes Hindu and Mughal styles.',
  },
  'tripura/unakoti': {
    gettingThere: 'Unakoti is near Kailashahar in north Tripura, about 4 to 5 hours by road from Agartala. Trains run to Kumarghat, the nearest station.',
    bestTime: 'October to March. A large fair, the Ashokastami Mela, is held at the site each spring.',
    howLong: 'Half a day to walk among the rock-cut carvings, so most travellers spend a night in the north of the state.',
    stay: PARTNER('hotel near Kailashahar'),
    note: 'The carvings are thought to date from about the 7th to the 9th century. The largest, a head of Shiva, is about 30 feet tall.',
  },
};

export const cityGuide = (state: string, city: string): CityGuide | undefined => CITY_GUIDES[`${state}/${city}`];
