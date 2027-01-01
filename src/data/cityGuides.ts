/**
 * Practical planning notes for each Northeast city hub (/destinations/<state>/<city>): how to get
 * there, when to go, how long to spend and where to stay. Added after the SEO audit of 4 Dec 2026
 * found the city pages thin. Browser-safe, hand-written; travel times are rounded road estimates,
 * never live timetables. Guests can stay at the hostel in New Shillong Township (direct franchise) or with the accommodation
 * partners in Sohra and Shnonpedeng (owner, 1 Jan 2027); elsewhere the desk helps find hotels through its accommodation network (owner, 5 Dec 2026).
 */
import { CAMP } from './shnonpedengCamp';

export interface CityGuide {
  gettingThere: string;
  bestTime: string;
  howLong: string;
  stay: string;
  /** One more fact worth knowing before you go, where there is one. */
  note?: string;
  /** What to see, one line each (added 10 Dec 2026 for hubs Google saw as thin). */
  seeAndDo?: { name: string; detail: string }[];
  /** Answer-first questions people search for this place (also emitted as FAQPage schema). */
  faqs?: { q: string; a: string }[];
}

const HOSTEL = 'XTSY Travellers Hostel in New Shillong Township';
const PARTNER = (where: string) => `XTSY has no stay here. On an XTSY tour, a ${where.replace(/^(guesthouse|homestay|hotel) in /, 'hotel in ')} is included; otherwise book a ${where} directly.`;

export const CITY_GUIDES: Record<string, CityGuide> = {
  // Meghalaya
  'meghalaya/shillong': {
    gettingThere: 'Fly into Guwahati and drive up to Shillong in about 3 hours, or fly into Shillong Airport at Umroi, about 35 km north of the city. Shared taxis to Shillong also leave from Guwahati through the day.',
    bestTime: 'October to May brings clear skies and cool days. June to September is the monsoon: wetter roads, but the waterfalls around the city are at their fullest.',
    howLong: 'Two days covers Umiam Lake, Shillong Peak, Elephant Falls and Laitlum. Add a day each for Cherrapunji and for Dawki and Mawlynnong, which are day trips from the city.',
    stay: `${HOSTEL}, with dorm beds and private rooms. Every day trip on this page starts from its gate.`,
  },
  'meghalaya/cherrapunji': {
    gettingThere: 'Cherrapunji (Sohra) is about 54 km south of Shillong, roughly 2 hours by road past the Mawkdok valley viewpoint. There is no airport or railway, so travellers come by taxi or on a guided day tour from Shillong.',
    bestTime: 'The waterfalls peak from June to September. October to March gives the clearest views into the gorges and the driest trails down to the root bridges.',
    howLong: 'One full day covers Nohkalikai Falls, Seven Sisters Falls and Mawsmai Cave. The Nongriat double-decker root bridge is a steep walk of about 3,500 steps each way, so give it a second day.',
    stay: `House of XTSY, Sohra, a trusted accommodation partner of Voyage by XTSY, or a day trip from ${HOSTEL}.`,
  },
  'meghalaya/dawki': {
    gettingThere: 'Dawki is about 3 hours by road from Shillong, on the highway down to the Tamabil border crossing with Bangladesh. Shnonpedeng, the riverside village for boating and camping, is a short drive upstream.',
    bestTime: 'November to April, when the Umngot runs clear enough to see the riverbed. In the monsoon the water turns cloudy and boating can stop after heavy rain.',
    howLong: 'A long day trip from Shillong covers Dawki, the Umngot boat ride and Mawlynnong. Stay a night by the river to add kayaking and a quiet morning at Shnonpedeng.',
    stay: `${CAMP.name} beside the Umngot, a trusted accommodation partner of Voyage by XTSY, or a day trip from ${HOSTEL}.`,
    seeAndDo: [
      { name: 'Umngot river boat ride', detail: 'Wooden boats on the clear stretch below the bridge; in the dry months the riverbed shows through several metres of water.' },
      { name: 'Dawki suspension bridge', detail: 'The old bridge over the Umngot, built by the British in 1932, with the best view of the boats below.' },
      { name: 'Shnonpedeng', detail: 'Upstream village for kayaking, cliff jumping, snorkelling and riverside camping.' },
      { name: 'Tamabil border', detail: 'The India–Bangladesh crossing at the edge of town; the market by the border is busy on weekdays.' },
    ],
    faqs: [
      { q: 'When is the Umngot river clear at Dawki?', a: 'Usually November to April. In the monsoon (June to September) the water turns cloudy and boating can stop after heavy rain.' },
      { q: 'How far is Dawki from Shillong?', a: 'About 80 km, roughly 3 hours by road. From XTSY in New Shillong it is a long day trip, often combined with Mawlynnong.' },
      { q: 'Can I stay by the river at Dawki?', a: 'Yes, at Shnonpedeng Riverside Camping by XTSY, our trusted accommodation partner, a short drive upstream, or come for the day from XTSY Travellers Hostel in New Shillong.' },
    ],
  },
  'meghalaya/mawlynnong': {
    gettingThere: 'Mawlynnong is about 76 km from Shillong, around 2.5 hours by car. The Riwai single-decker root bridge is a short walk from the village, and Dawki is under an hour further on.',
    bestTime: 'October to April for dry paths and clear views from the bamboo Sky View platform. The village is green and lush, but wet, from June to September.',
    howLong: 'Two to three hours is enough for the village walk and the Riwai root bridge. Most travellers pair it with Dawki in one day.',
    stay: `Most guests visit as a day trip from ${HOSTEL}.`,
    seeAndDo: [
      { name: 'Village walk', detail: 'Stone paths, bamboo dustbins and flower-lined homes; the village took the "cleanest village in Asia" tag from a 2003 travel-magazine feature.' },
      { name: 'Riwai living root bridge', detail: 'A single-decker bridge of rubber-tree roots, a short walk down from the road.' },
      { name: 'Sky View', detail: 'A bamboo platform above the treetops with views towards the Bangladesh plains on clear days.' },
      { name: 'Balancing rock', detail: 'A large boulder resting on a small stone, a few minutes from the village.' },
    ],
    faqs: [
      { q: 'How far is Mawlynnong from Shillong?', a: 'About 76 km, around 2.5 hours by car. Dawki is under an hour further, so most people see both in one day.' },
      { q: 'Is there an entry fee at Mawlynnong?', a: 'The village and the Sky View platform charge small entry and parking fees that change from time to time; carry cash.' },
      { q: 'Is Mawlynnong worth visiting?', a: 'Yes for a short stop: the village walk, the Riwai root bridge and the Sky View take two to three hours. Go early to avoid the midday tour crowds.' },
    ],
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
    seeAndDo: [
      { name: 'Mawjymbuin Cave', detail: 'A limestone cave with a large dome-shaped stalagmite that draws pilgrims and visitors.' },
      { name: 'Rain-watching', detail: 'Mawsynram is often called the wettest place on earth; the monsoon brings days of steady rain and fast-moving cloud.' },
      { name: 'Krem Puri', detail: 'The world’s longest known sandstone cave, near Laitsohum, for guided caving only.' },
      { name: 'Mawlyngbna', detail: 'A fossil village with a ladder-and-crevice walk, about an hour beyond Mawsynram.' },
    ],
    faqs: [
      { q: 'Is Mawsynram the wettest place on earth?', a: 'It is usually named the wettest place on earth by average annual rainfall, ahead of nearby Cherrapunji. Most of the rain falls from June to September.' },
      { q: 'How far is Mawsynram from Shillong?', a: 'About 60 km, roughly 2 hours by road through the Khasi Hills.' },
      { q: 'What is there to see in Mawsynram?', a: 'Mawjymbuin Cave and its stalagmite, monsoon rain and cloud, and, further on, Krem Puri sandstone cave and the fossils of Mawlyngbna.' },
    ],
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
    seeAndDo: [
      { name: 'Jeep safari', detail: 'Morning and afternoon drives in the Central (Kohora), Western (Bagori) and Eastern (Agaratoli) ranges; the Western range is known for rhino sightings.' },
      { name: 'Elephant-back ride', detail: 'Early-morning rides at some ranges, booked through the forest department.' },
      { name: 'Watchtowers', detail: 'Towers over the grasslands and beels (wetlands), good for rhinos, wild buffalo, deer and water birds.' },
      { name: 'Kaziranga Orchid Park', detail: 'Orchids, cane and bamboo collections and local food near Kohora, for an afternoon off safari.' },
    ],
    faqs: [
      { q: 'When is Kaziranga National Park open?', a: 'Safaris usually run from November to April. The park closes in the monsoon, when the Brahmaputra floods the grasslands; check the forest department for exact dates each year.' },
      { q: 'Is Kaziranga a UNESCO World Heritage Site?', a: 'Yes. It was inscribed in 1985 and holds the largest population of the greater one-horned rhinoceros.' },
      { q: 'How many days do I need in Kaziranga?', a: 'Two nights, for at least two safaris in different ranges.' },
    ],
  },
  'assam/majuli': {
    gettingThere: 'Drive or take a train to Jorhat, then take the ferry from Nimati Ghat across the Brahmaputra to Majuli. The crossing takes about an hour, and ferries stop after dark.',
    bestTime: 'October to March, when the river is calm and the ferries run steadily. The Raas festival in November fills the island\'s satras with music and drama.',
    howLong: 'Two days lets you visit several satras, a Mishing village and the mask-makers of Samaguri at an easy pace.',
    stay: PARTNER('bamboo cottage on Majuli'),
    seeAndDo: [
      { name: 'Satras', detail: 'Vaishnavite monasteries such as Auniati, Dakhinpat, Kamalabari and Garamur, with daily prayers, dance and music.' },
      { name: 'Samaguri mask-making', detail: 'Families at Samaguri Satra make traditional masks for religious drama.' },
      { name: 'Mishing villages', detail: 'Stilt houses, handloom and rice beer in the island’s Mishing villages.' },
      { name: 'Raas festival', detail: 'In November the satras stage the life of Krishna over several nights.' },
    ],
    faqs: [
      { q: 'How do I reach Majuli?', a: 'Go to Jorhat, then take the ferry from Nimati Ghat across the Brahmaputra. The crossing takes about an hour, and ferries stop after dark.' },
      { q: 'Is Majuli the largest river island?', a: 'Majuli is one of the largest river islands in the world, and the first island district in India.' },
      { q: 'How many days do I need in Majuli?', a: 'Two days lets you visit several satras, a Mishing village and the mask-makers at an easy pace.' },
    ],
  },
  'assam/jorhat': {
    gettingThere: 'Jorhat has its own airport and railway station, and is about 6 to 7 hours from Guwahati by road. It is the starting point for the Majuli ferry and about 2 hours from Kaziranga.',
    bestTime: 'October to April for tea-garden walks in dry weather. The first flush of tea is plucked in spring.',
    howLong: 'Half a day for a tea estate visit, then move on to Majuli or Kaziranga.',
    stay: PARTNER('hotel in Jorhat'),
    seeAndDo: [
      { name: 'Tea estates', detail: 'Jorhat is surrounded by tea gardens; some estates offer walks and tastings.' },
      { name: 'Hoollongapar Gibbon Sanctuary', detail: 'A forest reserve about 20 km from town, home to the hoolock gibbon, India’s only ape.' },
      { name: 'Majuli ferry', detail: 'Nimati Ghat, the ferry point for Majuli, is about 14 km from town.' },
    ],
    faqs: [
      { q: 'Why is Jorhat called the tea capital?', a: 'Jorhat sits among some of Assam’s largest tea estates and is home to the Tocklai tea research centre.' },
      { q: 'How far is Jorhat from Kaziranga?', a: 'About 2 hours by road, so Jorhat airport is a handy arrival point for Kaziranga and Majuli.' },
      { q: 'How do I go from Jorhat to Majuli?', a: 'Drive to Nimati Ghat, about 14 km away, and take the ferry across the Brahmaputra, about an hour.' },
    ],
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
    seeAndDo: [
      { name: 'Apatani villages', detail: 'Hong, Hija and Dutta, with bamboo houses and the older women’s facial tattoos and nose plugs.' },
      { name: 'Paddy-cum-fish fields', detail: 'The Apatani grow rice and fish together in the same terraced fields.' },
      { name: 'Ziro Festival of Music', detail: 'An outdoor music festival in late September.' },
      { name: 'Pine and bamboo groves', detail: 'Easy walks around the valley floor and up to viewpoints.' },
    ],
    faqs: [
      { q: 'Do I need a permit for Ziro?', a: 'Yes. Indian nationals need an Arunachal Inner Line Permit; foreign nationals need a Protected Area Permit. XTSY can help with the paperwork when you book a trip.' },
      { q: 'When is the Ziro Festival of Music?', a: 'In late September each year; dates are announced by the organisers.' },
      { q: 'How do I reach Ziro?', a: 'About 4 to 5 hours by road from Itanagar, or a similar drive from North Lakhimpur in Assam, the nearest large railway station.' },
    ],
  },
  // Nagaland
  'nagaland/kohima': {
    gettingThere: 'Fly or take a train to Dimapur, then drive about 3 hours up to Kohima. Shared taxis run between the two towns.',
    bestTime: 'October to May. The Hornbill Festival at Kisama runs from 1 to 10 December, and the Dzukou Valley lilies bloom in June and July.',
    howLong: 'Two days for the War Cemetery, Kohima village and the museum. Add two days for a trek to Dzukou Valley.',
    stay: PARTNER('homestay in Kohima'),
    seeAndDo: [
      { name: 'Kohima War Cemetery', detail: 'On the site of the 1944 Battle of Kohima, with the epitaph "When you go home, tell them of us and say…".' },
      { name: 'Kisama Heritage Village', detail: 'About 12 km from town, with traditional houses of the Naga tribes; the Hornbill Festival is held here.' },
      { name: 'Kohima village (Bara Basti)', detail: 'One of the largest Naga villages, with carved gates.' },
      { name: 'Dzukou Valley', detail: 'A long day or overnight trek from Viswema or Zakhama to grassy valleys, with lilies in June and July.' },
    ],
    faqs: [
      { q: 'When is the Hornbill Festival?', a: 'Every year from 1 to 10 December at Kisama Heritage Village, near Kohima.' },
      { q: 'Do I need a permit for Kohima?', a: 'Indian nationals need a Nagaland Inner Line Permit, issued online. Foreign nationals register on arrival; check the current rules before travelling.' },
      { q: 'How far is Kohima from Dimapur?', a: 'About 3 hours by road up the hill; shared taxis run between the two towns.' },
    ],
  },
  'nagaland/dimapur': {
    gettingThere: 'Dimapur has Nagaland\'s only airport and its main railway station, on the Guwahati–Dibrugarh line. Most Nagaland trips start here.',
    bestTime: 'October to April for dry, mild weather.',
    howLong: 'Half a day is enough for the Kachari ruins and the town market before you head up to Kohima. Leave by early afternoon, as the hill road to Kohima takes about 3 hours and is slower after dark.',
    stay: PARTNER('hotel in Dimapur'),
    note: 'The Kachari ruins are rows of tall, mushroom-topped stone pillars left by the Dimasa Kachari kingdom.',
    seeAndDo: [
      { name: 'Kachari ruins', detail: 'Rows of tall stone pillars left by the Dimasa Kachari kingdom, in the middle of town.' },
      { name: 'Triple Falls, Seithekima', detail: 'A three-step waterfall a short drive from Dimapur, with a short trek to the viewpoint.' },
      { name: 'Local markets', detail: 'The town’s markets are the commercial hub of Nagaland, good for supplies before the hills.' },
    ],
    faqs: [
      { q: 'What is Dimapur known for?', a: 'It is Nagaland’s gateway, with the state’s only airport and main railway station, and the Kachari ruins.' },
      { q: 'Do I need a permit for Dimapur?', a: 'Indian nationals need a Nagaland Inner Line Permit, issued online; check the current rules for Dimapur before you travel.' },
      { q: 'How long should I spend in Dimapur?', a: 'Half a day is enough for the Kachari ruins and the market before driving up to Kohima.' },
    ],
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
    seeAndDo: [
      { name: 'Unakotiswara Kal Bhairava', detail: 'The great carved head of Shiva, about 30 feet tall, on the rock face.' },
      { name: 'Rock-cut and stone images', detail: 'Hundreds of carvings of gods and goddesses spread along a forested stream.' },
      { name: 'Ashokastami Mela', detail: 'A large pilgrim fair held at the site each spring.' },
    ],
    faqs: [
      { q: 'How old are the Unakoti carvings?', a: 'They are thought to date from about the 7th to the 9th century.' },
      { q: 'How do I reach Unakoti?', a: 'It is near Kailashahar in north Tripura, about 4 to 5 hours by road from Agartala. Kumarghat is the nearest railway station.' },
      { q: 'What does Unakoti mean?', a: 'It means "one less than a crore" (ten million), from the legend that there are that many carvings.' },
    ],
  },
};

export const cityGuide = (state: string, city: string): CityGuide | undefined => CITY_GUIDES[`${state}/${city}`];
