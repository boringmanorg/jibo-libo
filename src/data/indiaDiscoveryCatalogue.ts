/**
 * India discovery catalogue (owner, 12 Dec 2026: "discovery pages for India travel like 'where to
 * travel in India right now'"). One record per destination, used to build the month, season,
 * traveller-type and getaway pages in indiaDiscovery.ts, so every page draws on the same facts.
 *
 * Scope (owner): all of India, with Sikkim left out (removed from search on 10 Dec 2026). Northeast
 * India, Nepal, Bhutan, Kerala and Tamil Nadu are where XTSY plans trips or has tours, so those
 * lead each list and link to XTSY pages; elsewhere the pages are honest editorial picks.
 *
 * Seasons follow the usual Indian travel calendar: winter Dec–Feb, summer Mar–May, monsoon
 * Jun–Sep, post-monsoon Oct–Nov. "months" are the months a place is at its best; "avoid" lists
 * months to skip with the reason. Facts are general seasonal knowledge (stable year to year);
 * anything dated lives in indiaDiscovery.ts with its source.
 */

export type Season = 'winter' | 'summer' | 'monsoon' | 'postmonsoon';
export type TravellerType = 'solo' | 'couple' | 'family' | 'honeymoon' | 'adventure';
export type Region = 'northeast' | 'nepal-bhutan' | 'kerala' | 'tamil-nadu' | 'north' | 'himalaya' | 'west' | 'east' | 'central' | 'south' | 'islands';

export interface Destination {
  id: string;
  name: string;
  state: string;
  region: Region;
  /** Best months, 1 = January. */
  months: number[];
  /** Why to go, by season (written for the months in `months`). */
  why: Partial<Record<Season, string>>;
  avoid?: { months: number[]; why: string };
  types: TravellerType[];
  /** XTSY page or tour for this place, when there is one. */
  link?: string;
}

export const SEASON_OF_MONTH: Season[] = ['winter', 'winter', 'summer', 'summer', 'summer', 'monsoon', 'monsoon', 'monsoon', 'monsoon', 'postmonsoon', 'postmonsoon', 'winter'];
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Regions where XTSY plans trips or runs tours: these lead every list. */
export const XTSY_REGIONS: ReadonlySet<Region> = new Set(['northeast', 'nepal-bhutan', 'kerala', 'tamil-nadu']);

export const DESTINATIONS: Destination[] = [
  // ── Northeast India ────────────────────────────────────────────────────────────────────────────
  { id: 'shillong', name: 'Shillong & Cherrapunji', state: 'Meghalaya', region: 'northeast', months: [10, 11, 12, 1, 2, 3, 4, 6, 7, 8, 9],
    why: { winter: 'Dry, sunny days and cold nights; clear views from Laitlum and Nohkalikai, and Christmas lights in December.', summer: 'Pleasant 15–25°C days while the plains swelter; Shad Suk Mynsiem dances in April.', monsoon: 'Cherrapunji’s waterfalls at full roar and the hills at their greenest; carry rain gear.', postmonsoon: 'Clear skies after the rains, waterfalls still flowing, and the Cherry Blossom Festival in November.' },
    types: ['solo', 'couple', 'family', 'honeymoon', 'adventure'], link: '/guides/meghalaya-travel-guide' },
  { id: 'dawki', name: 'Dawki & Shnongpdeng', state: 'Meghalaya', region: 'northeast', months: [11, 12, 1, 2, 3],
    why: { winter: 'The Umngot is at its clearest, so boats look like they float; riverside camping season.', summer: 'Water still clear in March before the rains; quieter than peak winter.', postmonsoon: 'From November the river settles and clears; kayaking and cliff-jumping at Shnongpdeng.' },
    avoid: { months: [6, 7, 8, 9], why: 'the monsoon turns the river murky and boating can stop' }, types: ['couple', 'family', 'adventure'], link: '/destinations/meghalaya/dawki/dawki-umngot-river' },
  { id: 'living-root-bridges', name: 'Living root bridges, Nongriat', state: 'Meghalaya', region: 'northeast', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Dry steps for the long trek down to the Double Decker bridge; cool walking weather.', summer: 'Still dry in March; go before the pre-monsoon showers make the steps slippery.', postmonsoon: 'Pools below the bridges are full and blue, and the trail has dried out.' },
    avoid: { months: [6, 7, 8], why: 'the stairs are slippery and streams swell in heavy rain' }, types: ['solo', 'adventure', 'couple'], link: '/destinations/meghalaya/cherrapunji/double-decker-living-root-bridge' },
  { id: 'kaziranga', name: 'Kaziranga National Park', state: 'Assam', region: 'northeast', months: [11, 12, 1, 2, 3, 4],
    why: { winter: 'Jeep and elephant safaris for one-horned rhinos, with short grass after burning and good sightings.', summer: 'March and April are the end of the safari season, with fewer visitors.', postmonsoon: 'The park usually reopens in November after the floods.' },
    avoid: { months: [6, 7, 8, 9], why: 'the park is usually closed for the monsoon floods' }, types: ['family', 'couple'], link: '/guides/3-day-assam-itinerary' },
  { id: 'majuli', name: 'Majuli', state: 'Assam', region: 'northeast', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Cycle between Vaishnavite satras on one of the world’s largest river islands, with the Raas festival in November.', summer: 'Calm before the floods; March is quiet and warm.', postmonsoon: 'Post-flood greenery and the Raas Mahotsav in November.' },
    avoid: { months: [6, 7, 8], why: 'flooding can cut ferries to the island' }, types: ['solo', 'couple'] },
  { id: 'tawang', name: 'Tawang', state: 'Arunachal Pradesh', region: 'northeast', months: [3, 4, 5, 6, 9, 10, 11],
    why: { summer: 'Sela Pass is open, rhododendrons bloom and Tawang Monastery is busy with visitors.', monsoon: 'June before the heaviest rain, with green valleys; expect landslide delays.', postmonsoon: 'Clear Himalayan views and crisp weather; carry warm layers.' },
    types: ['adventure', 'couple', 'solo'] },
  { id: 'ziro', name: 'Ziro', state: 'Arunachal Pradesh', region: 'northeast', months: [3, 4, 9, 10, 11],
    why: { summer: 'Green paddy terraces start to fill in the Apatani valley.', monsoon: 'The Ziro Festival of Music, usually late September, in a valley of rice fields.', postmonsoon: 'Harvest season and clear weather for village walks.' },
    types: ['solo', 'couple', 'adventure'] },
  { id: 'mechuka', name: 'Mechuka', state: 'Arunachal Pradesh', region: 'northeast', months: [10, 11, 3, 4],
    why: { summer: 'Spring flowers in a remote valley near the border, before the monsoon.', postmonsoon: 'Clear skies and snow peaks after the rains; one of the Northeast’s most talked-about valleys.' },
    avoid: { months: [6, 7, 8], why: 'landslides on the long road in' }, types: ['adventure', 'solo'], link: '/guides/mechuka-travel-guide' },
  { id: 'nagaland', name: 'Kohima & Dzükou Valley', state: 'Nagaland', region: 'northeast', months: [6, 7, 8, 10, 11, 12],
    why: { monsoon: 'Dzükou’s lilies flower in June and July and the valley turns bright green.', postmonsoon: 'Dry trails for the Dzükou trek and clear views from Kohima.', winter: 'The Hornbill Festival in Kohima, 1–10 December, brings all the Naga tribes together.' },
    types: ['adventure', 'solo', 'couple'], link: '/guides/3-day-nagaland-itinerary' },
  { id: 'tripura', name: 'Unakoti & Agartala', state: 'Tripura', region: 'northeast', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Rock-cut reliefs at Unakoti and the lake palace of Neermahal in comfortable weather.', summer: 'March before the humidity builds.', postmonsoon: 'Lakes full and green countryside after the rains.' },
    types: ['family', 'couple'], link: '/destinations/tripura' },
  { id: 'mizoram', name: 'Aizawl & Reiek', state: 'Mizoram', region: 'northeast', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Cool, dry hill weather, and Christmas in one of India’s most festive states.', summer: 'Chapchar Kut spring festival in March.', postmonsoon: 'Clear ridgeline views from Reiek and full waterfalls at Vantawng.' },
    types: ['solo', 'couple'], link: '/guides/3-day-mizoram-itinerary' },

  // ── Nepal & Bhutan ─────────────────────────────────────────────────────────────────────────────
  { id: 'kathmandu-pokhara', name: 'Kathmandu & Pokhara', state: 'Nepal', region: 'nepal-bhutan', months: [10, 11, 12, 2, 3, 4],
    why: { postmonsoon: 'Nepal’s peak season: clear Annapurna views from Pokhara and Dashain and Tihar festivals.', winter: 'Cold mornings but clear skies; quieter temples and lakesides.', summer: 'Rhododendrons in the hills and warm days for Phewa Lake.' },
    avoid: { months: [6, 7, 8], why: 'monsoon clouds hide the mountains and roads see landslides' }, types: ['solo', 'couple', 'family'], link: '/guides/nepal-trip-from-india' },
  { id: 'chitwan', name: 'Chitwan National Park', state: 'Nepal', region: 'nepal-bhutan', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Jungle safaris for rhinos in cool weather.', summer: 'March, when the grass is cut back and wildlife is easier to see.', postmonsoon: 'Safaris resume and the jungle is lush.' },
    types: ['family', 'couple'], link: '/guides/chitwan-national-park-guide' },
  { id: 'everest-region', name: 'Everest Base Camp trek', state: 'Nepal', region: 'nepal-bhutan', months: [10, 11, 3, 4, 5],
    why: { postmonsoon: 'The clearest mountain views of the year on the trail to Base Camp.', summer: 'Spring trekking season with rhododendrons and warmer nights.' },
    avoid: { months: [12, 1, 2], why: 'deep cold at altitude' }, types: ['adventure', 'solo'], link: '/guides/everest-base-camp-trek' },
  { id: 'bhutan', name: 'Paro, Thimphu & Punakha', state: 'Bhutan', region: 'nepal-bhutan', months: [3, 4, 5, 9, 10, 11],
    why: { summer: 'Spring tsechus and blooming valleys; the climb to Tiger’s Nest is comfortable.', monsoon: 'September, when the rains ease and festival season begins.', postmonsoon: 'Crisp, clear days and the big autumn tsechus.' },
    types: ['couple', 'family', 'honeymoon', 'solo'], link: '/guides/bhutan-trip-from-india' },

  // ── Kerala ─────────────────────────────────────────────────────────────────────────────────────
  { id: 'munnar', name: 'Munnar', state: 'Kerala', region: 'kerala', months: [9, 10, 11, 12, 1, 2, 3],
    why: { winter: 'Cool, misty tea hills; good walking weather in Eravikulam.', summer: 'March, before the summer crowds from the plains.', monsoon: 'September, when the rains ease and the tea gardens are greenest.', postmonsoon: 'Fresh green slopes and waterfalls after the monsoon.' },
    types: ['couple', 'honeymoon', 'family'], link: '/tours/munnar-tea-hills-eravikulam' },
  { id: 'alleppey', name: 'Alleppey & Kumarakom backwaters', state: 'Kerala', region: 'kerala', months: [11, 12, 1, 2, 8],
    why: { winter: 'Houseboat season at its best: dry, mild days on the backwaters.', monsoon: 'The Nehru Trophy snake boat race, usually on the second Saturday of August.', postmonsoon: 'November, when the houseboat season opens and the backwaters are green.' },
    types: ['couple', 'honeymoon', 'family'], link: '/tours/alleppey-houseboat-kumarakom-backwaters' },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', region: 'kerala', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Fort Kochi’s colonial lanes, Chinese nets and the Kochi-Muziris Biennale in its years.', summer: 'March, before the heat and humidity peak.', postmonsoon: 'Comfortable weather to walk Fort Kochi and Mattancherry.' },
    types: ['solo', 'couple', 'family'], link: '/tours/classic-kerala-kochi-munnar-thekkady-alleppey' },
  { id: 'thekkady', name: 'Thekkady (Periyar)', state: 'Kerala', region: 'kerala', months: [10, 11, 12, 1, 2, 3, 4],
    why: { winter: 'Boat safaris on Periyar Lake and spice-plantation walks in cool weather.', summer: 'Animals gather at the water as the forest dries.', postmonsoon: 'Lush forest and full lake after the rains.' },
    types: ['family', 'couple'], link: '/tours/thekkady-wildlife-spice-winter' },
  { id: 'varkala', name: 'Varkala', state: 'Kerala', region: 'kerala', months: [11, 12, 1, 2, 3],
    why: { winter: 'Cliff-top cafés above a calm, swimmable sea.', summer: 'March, the last calm-sea month before the heat.', postmonsoon: 'November, as the cafés reopen and the sea settles.' },
    avoid: { months: [6, 7, 8], why: 'rough monsoon seas' }, types: ['solo', 'couple'] },
  { id: 'wayanad', name: 'Wayanad', state: 'Kerala', region: 'kerala', months: [10, 11, 12, 1, 2, 3, 4, 5],
    why: { winter: 'Cool forest hills, Edakkal caves and coffee estates.', summer: 'A hill escape from the coastal heat.', postmonsoon: 'Waterfalls at full flow and green estates.' },
    types: ['family', 'couple', 'adventure'], link: '/tours/wayanad-hills-kozhikode-coast' },

  // ── Tamil Nadu ─────────────────────────────────────────────────────────────────────────────────
  { id: 'ooty', name: 'Ooty & Coonoor', state: 'Tamil Nadu', region: 'tamil-nadu', months: [3, 4, 5, 6, 10, 11, 12],
    why: { summer: 'The classic summer hill escape, with the Nilgiri Mountain Railway and the May flower show.', monsoon: 'June, before the heaviest rain; misty tea gardens.', postmonsoon: 'Fresh, green hills with fewer crowds.', winter: 'Cold, clear mornings in December; pack woollens.' },
    types: ['family', 'couple', 'honeymoon'], link: '/tours/ooty-coonoor-nilgiri-mountain-railway' },
  { id: 'kodaikanal', name: 'Kodaikanal', state: 'Tamil Nadu', region: 'tamil-nadu', months: [3, 4, 5, 6, 9, 10],
    why: { summer: 'Cool lake and forest walks while the plains bake.', monsoon: 'June and September, misty and quiet.', postmonsoon: 'October: green and uncrowded.' },
    types: ['couple', 'honeymoon', 'family'], link: '/tours/kodaikanal-madurai-hills-and-temples' },
  { id: 'madurai', name: 'Madurai, Rameswaram & Kanyakumari', state: 'Tamil Nadu', region: 'tamil-nadu', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Temple towns in comfortable weather, with Pongal in mid-January.', summer: 'March, before the temple-town heat.', postmonsoon: 'Cooler days for the Meenakshi temple and the Pamban bridge to Rameswaram.' },
    avoid: { months: [4, 5], why: 'very hot temple courtyards' }, types: ['family', 'solo'], link: '/tours/madurai-rameswaram-kanyakumari-temple-trail' },
  { id: 'pondicherry', name: 'Pondicherry & Mahabalipuram', state: 'Puducherry / Tamil Nadu', region: 'tamil-nadu', months: [11, 12, 1, 2, 3],
    why: { winter: 'French Quarter cafés, beaches and the shore temples in mild weather.', summer: 'March before it gets hot.', postmonsoon: 'After the November rains, the town is green and fresh.' },
    types: ['couple', 'solo', 'family'] },

  // ── North India ────────────────────────────────────────────────────────────────────────────────
  { id: 'rajasthan', name: 'Jaipur, Udaipur & Jodhpur', state: 'Rajasthan', region: 'west', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Forts and palaces in sunny, cool weather; peak season.', summer: 'March, before the desert heat.', postmonsoon: 'Diwali lights and the Pushkar fair around October–November.' },
    avoid: { months: [4, 5, 6], why: 'temperatures above 40°C' }, types: ['family', 'couple', 'honeymoon'] },
  { id: 'jaisalmer', name: 'Jaisalmer', state: 'Rajasthan', region: 'west', months: [11, 12, 1, 2],
    why: { winter: 'Desert camps and dune nights, and the Desert Festival, usually in February.', postmonsoon: 'November, as desert camps open for the season.' },
    avoid: { months: [4, 5, 6], why: 'desert heat' }, types: ['couple', 'family', 'adventure'] },
  { id: 'kutch', name: 'Rann of Kutch', state: 'Gujarat', region: 'west', months: [11, 12, 1, 2],
    why: { winter: 'The white salt desert under a full moon during the Rann Utsav season.', postmonsoon: 'November, when the Rann dries and the festival tents go up.' },
    types: ['family', 'couple'] },
  { id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', region: 'north', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Misty dawn boat rides on the Ganges and the evening aarti.', summer: 'March, with Holi in the old city.', postmonsoon: 'Dev Deepawali, when the ghats are lit with lamps, falls in November.' },
    avoid: { months: [5, 6], why: 'intense heat' }, types: ['solo', 'family'] },
  { id: 'agra', name: 'Agra & the Taj Mahal', state: 'Uttar Pradesh', region: 'north', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Cool days at the Taj; come early to beat both crowds and fog.', summer: 'March, before the heat.', postmonsoon: 'Clear post-monsoon air for sunrise at the Taj.' },
    types: ['family', 'couple'] },
  { id: 'amritsar', name: 'Amritsar', state: 'Punjab', region: 'north', months: [10, 11, 2, 3],
    why: { winter: 'February: the Golden Temple glowing on cool evenings.', summer: 'March, with Hola Mohalla at Anandpur Sahib nearby.', postmonsoon: 'Diwali and Bandi Chhor Divas at the Golden Temple.' },
    types: ['family', 'solo'] },
  { id: 'rishikesh', name: 'Rishikesh', state: 'Uttarakhand', region: 'himalaya', months: [9, 10, 11, 2, 3, 4],
    why: { winter: 'Yoga retreats and the Ganga aarti in cool, quiet weather.', summer: 'Rafting season on the Ganges and the International Yoga Festival in March.', monsoon: 'September, as rafting restarts after the rains.', postmonsoon: 'Rafting, cafés and clear evenings by the river.' },
    avoid: { months: [7, 8], why: 'rafting stops and the river runs high' }, types: ['solo', 'adventure', 'couple'] },
  { id: 'kashmir', name: 'Srinagar & Gulmarg', state: 'Jammu & Kashmir', region: 'himalaya', months: [4, 5, 6, 9, 10, 12, 1, 2],
    why: { summer: 'Tulip garden season in April and shikara rides on Dal Lake.', monsoon: 'June: green meadows at Sonamarg and Pahalgam; September brings golden chinars.', postmonsoon: 'Autumn chinar colours in October.', winter: 'Snow in Gulmarg for skiing and gondola rides.' },
    types: ['couple', 'honeymoon', 'family'] },
  { id: 'ladakh', name: 'Leh & Ladakh', state: 'Ladakh', region: 'himalaya', months: [6, 7, 8, 9],
    why: { monsoon: 'The high-altitude desert stays dry while the rest of India gets rain; the Manali and Srinagar roads are open.' },
    avoid: { months: [11, 12, 1, 2, 3, 4], why: 'the road passes are closed and it is extremely cold' }, types: ['adventure', 'solo'] },
  { id: 'spiti', name: 'Spiti Valley', state: 'Himachal Pradesh', region: 'himalaya', months: [6, 7, 8, 9],
    why: { monsoon: 'A rain-shadow valley that stays dry in the monsoon; Kunzum Pass is usually open.' },
    avoid: { months: [11, 12, 1, 2, 3, 4], why: 'Kunzum Pass closes and it is extremely cold' }, types: ['adventure', 'solo'] },
  { id: 'manali', name: 'Manali', state: 'Himachal Pradesh', region: 'himalaya', months: [3, 4, 5, 6, 10, 12, 1],
    why: { summer: 'The classic summer hill escape; Atal Tunnel to Sissu and Solang.', monsoon: 'June, before the heaviest rain.', postmonsoon: 'Clear October skies and apple season.', winter: 'Snow around Solang for families who want to see it.' },
    types: ['couple', 'honeymoon', 'family'] },
  { id: 'auli', name: 'Auli', state: 'Uttarakhand', region: 'himalaya', months: [12, 1, 2, 3, 4, 5],
    why: { winter: 'Snow slopes for skiing with Nanda Devi views.', summer: 'Meadows and clear Himalayan views in spring.' },
    types: ['adventure', 'couple'] },
  { id: 'valley-of-flowers', name: 'Valley of Flowers', state: 'Uttarakhand', region: 'himalaya', months: [7, 8],
    why: { monsoon: 'Alpine flowers peak in July and August; combine with Hemkund Sahib.' },
    avoid: { months: [11, 12, 1, 2, 3, 4, 5], why: 'the park is closed outside summer' }, types: ['adventure', 'solo'] },
  { id: 'corbett', name: 'Jim Corbett National Park', state: 'Uttarakhand', region: 'north', months: [11, 12, 1, 2, 3, 4, 5],
    why: { winter: 'Jeep safaris in cool forest; birdlife at its best.', summer: 'Tiger sightings rise as the forest dries out.', postmonsoon: 'Main zones reopen in mid-November.' },
    avoid: { months: [7, 8, 9], why: 'most zones close for the monsoon' }, types: ['family', 'couple'] },
  { id: 'darjeeling', name: 'Darjeeling', state: 'West Bengal', region: 'himalaya', months: [3, 4, 5, 10, 11, 12],
    why: { summer: 'First-flush tea season and the toy train in clear spring weather.', postmonsoon: 'The best Kanchenjunga views of the year from Tiger Hill.', winter: 'Cold, clear December mornings over the Himalaya.' },
    types: ['couple', 'family', 'honeymoon'] },

  // ── West & Central ─────────────────────────────────────────────────────────────────────────────
  { id: 'goa', name: 'Goa', state: 'Goa', region: 'west', months: [11, 12, 1, 2, 3],
    why: { winter: 'Beach season at its peak, with Christmas and New Year parties.', summer: 'March, with Carnival around February or March and quieter beaches.', postmonsoon: 'November: shacks reopen and the season starts.' },
    avoid: { months: [6, 7, 8], why: 'rough seas, so beach shacks and water sports close' }, types: ['solo', 'couple', 'family'] },
  { id: 'hampi', name: 'Hampi', state: 'Karnataka', region: 'south', months: [10, 11, 12, 1, 2],
    why: { winter: 'Boulder landscapes and Vijayanagara ruins in cool weather; sunsets from Hemakuta Hill.', postmonsoon: 'Green countryside around the ruins after the rains.' },
    avoid: { months: [4, 5], why: 'very hot among the rocks' }, types: ['solo', 'couple', 'adventure'] },
  { id: 'coorg', name: 'Coorg', state: 'Karnataka', region: 'south', months: [10, 11, 12, 1, 2, 3, 7, 8],
    why: { winter: 'Coffee estates and cool weather; coffee blossom starts around March.', summer: 'March, when coffee flowers scent the hills.', monsoon: 'For rain lovers: misty estates and roaring falls.', postmonsoon: 'Lush and green as the rains end.' },
    types: ['couple', 'honeymoon', 'family'] },
  { id: 'gokarna', name: 'Gokarna', state: 'Karnataka', region: 'south', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Quiet beach walks between Om, Half Moon and Paradise beaches.', summer: 'March, before the heat.', postmonsoon: 'October, when the beach trail reopens after the rains.' },
    avoid: { months: [6, 7, 8], why: 'rough seas' }, types: ['solo', 'couple'] },
  { id: 'khajuraho', name: 'Khajuraho', state: 'Madhya Pradesh', region: 'central', months: [10, 11, 12, 1, 2, 3],
    why: { winter: 'Temple sculptures in pleasant weather; the Khajuraho Dance Festival is usually in February.', summer: 'March, before the central-India heat.', postmonsoon: 'Fresh after the rains, with Panna National Park nearby.' },
    types: ['couple', 'family'] },
  { id: 'ranthambore', name: 'Ranthambore', state: 'Rajasthan', region: 'west', months: [10, 11, 12, 1, 2, 3, 4, 5],
    why: { winter: 'Tiger safaris in cool mornings.', summer: 'The best tiger sightings as animals come to the lakes, though it is hot.', postmonsoon: 'The park reopens in October.' },
    avoid: { months: [7, 8, 9], why: 'the core zones close for the monsoon' }, types: ['family', 'couple'] },
  { id: 'western-ghats-maharashtra', name: 'Lonavala, Bhandardara & the Sahyadris', state: 'Maharashtra', region: 'west', months: [6, 7, 8, 9],
    why: { monsoon: 'The Sahyadri hills turn green and waterfalls run down every slope; forts such as Rajmachi are short monsoon treks.', postmonsoon: 'Green hills before they dry out.' },
    types: ['couple', 'solo', 'family'] },
  { id: 'udaipur-monsoon', name: 'Udaipur & Mount Abu', state: 'Rajasthan', region: 'west', months: [7, 8, 9],
    why: { monsoon: 'Rain refills Udaipur’s lakes and cools the Aravalli hills; Mount Abu is misty and green.' },
    types: ['couple', 'honeymoon', 'family'] },
  { id: 'athirappilly', name: 'Athirappilly Falls', state: 'Kerala', region: 'kerala', months: [6, 7, 8, 9, 10],
    why: { monsoon: 'Kerala’s best-known waterfall at full force, with Vazhachal falls just upstream.', postmonsoon: 'Still full in October, with easier access.' },
    types: ['family', 'couple'], link: '/tours/kochi-athirappilly-guruvayur-short-break' },

  // ── Islands ────────────────────────────────────────────────────────────────────────────────────
  { id: 'andaman', name: 'Andaman Islands', state: 'Andaman & Nicobar Islands', region: 'islands', months: [11, 12, 1, 2, 3, 4],
    why: { winter: 'Calm seas and clear water for diving at Havelock and Neil.', summer: 'Calm, clear water into April; the last of the dive season.', postmonsoon: 'November, as seas calm and ferries run smoothly.' },
    avoid: { months: [6, 7, 8], why: 'rough seas and cancelled ferries' }, types: ['honeymoon', 'couple', 'family', 'adventure'] },
];

export const destinationById = (id: string): Destination => {
  const d = DESTINATIONS.find((x) => x.id === id);
  if (!d) throw new Error(`indiaDiscovery: unknown destination ${id}`);
  return d;
};
