/**
 * The illustrated cover of each guide (/guides/<slug>), chosen by what the guide is about (owner,
 * 31 Dec 2026: every page cover is illustrated). First match wins, exact subjects first. Read on the
 * server only (guidePageData.ts), so the list never reaches the browser.
 */
import type { SceneName } from '@/components/v2/SceneArt';

const RULES: [RegExp, SceneName][] = [
  // Patients: the help desk, never scenery standing in for the hospital.
  [/hospital|neigrihms-/, 'desk'],
  // Nepal and Bhutan
  [/everest|annapurna|muktinath/, 'basecamp'], [/poon-hill|pokhara/, 'pokhara'], [/pashupatinath|janakpur|lumbini/, 'pagoda'],
  [/chitwan/, 'assam'], [/kathmandu|nepal/, 'stupa'], [/tigers-nest/, 'tigers-nest'], [/bhutan|thimphu|punakha|haa-valley/, 'dzong'],
  // India-wide guides
  [/india-in-january/, 'desert'], [/india-in-february/, 'houseboat'], [/india-in-march/, 'ghats'], [/india-in-april/, 'valley'],
  [/india-in-may/, 'kodai'], [/india-in-june/, 'valley'], [/india-in-july/, 'dzukou'], [/india-in-august/, 'athira'],
  [/india-in-september/, 'houseboat'], [/india-in-october/, 'gopuram'], [/india-in-november/, 'ghats'], [/india-in-december/, 'desert'],
  [/india-in-monsoon/, 'athira'], [/india-in-summer/, 'train'], [/india-in-winter/, 'valley'],
  [/getaways-from-(bangalore|coimbatore)/, 'train'], [/getaways-from-chennai/, 'shore'], [/getaways-from-delhi/, 'desert'],
  [/getaways-from-guwahati/, 'umiam'], [/getaways-from/, 'planner'],
  [/female|women/, 'women'], [/couples-in-india/, 'houseboat'], [/family-trips-in-india/, 'ghats'], [/solo-trips-in-india/, 'valley'],
  [/offbeat-places-in-india/, 'dzukou'], [/new-year-trips/, 'desert'], [/^india-itinerary-2/, 'desert'], [/^india-itinerary-3/, 'planner'], [/northeast-india-itinerary-2/, 'dzukou'],
  [/luxury-(stays|stay)|luxury-resorts/, 'suite'], [/long-weekends|where-to|best-time-to-visit-india/, 'planner'],
  // TAB Bistro
  [/breakfast|cafes/, 'bistro-morning'], [/biryani|birthday|restaurant-near-(neiah|nift)/, 'bistro-tandoor'],
  [/^restaurant|restaurant-|chinese|pluxee/, 'bistro'],
  // Rentals, transport and rides
  [/rental|self-drive|car-booking/, 'garage'],
  [/bike-trip-(agartala)/, 'neermahal'], [/bike-trip-(aizawl)/, 'aizawl'],
  [/tawang/, 'tawang'], [/bomdila/, 'dirang'], [/ziro/, 'ziro'], [/itanagar|pasighat|mechuka/, 'dirang'],
  [/bike-trip-arunachal/, 'pass-ride'], [/2-day-arunachal/, 'ziro'], [/3-day-arunachal/, 'dirang'], [/4-day-arunachal/, 'sela'], [/arunachal/, 'tawang'],
  [/dzukou/, 'dzukou'], [/kohima|nagaland|guwahati-to-mon$/, 'nagaland'], [/imphal|manipur/, 'manipur'], [/mizoram|aizawl/, 'aizawl'],
  [/tripura|agartala/, 'neermahal'], [/kaziranga/, 'assam'], [/jorhat|sivasagar/, 'tea'], [/majuli|tezpur|kamakhya/, 'brahmaputra'],
  [/3-day-assam/, 'tea'], [/4-day-assam/, 'brahmaputra'], [/assam/, 'assam'],
  // Meghalaya places and activities
  [/wari|baghmara|tura|williamnagar/, 'wari'], [/nongstoin/, 'steps'], [/mawsynram/, 'monsoon'], [/jowai/, 'krang'],
  [/nongjrong/, 'clouds'], [/shnongpdeng/, 'camp'], [/mawlynnong|villages/, 'village'], [/kongthong/, 'forest'],
  [/kayaking/, 'kayak'], [/zip-lining/, 'zipline'], [/birdwatching/, 'birds'], [/trekking|root-bridge/, 'bridge'],
  [/pre-wedding/, 'couple'], [/honeymoon/, 'umiam'], [/couples/, 'suite'], [/outdoor-venue/, 'wedding'],
  [/dawki-river|fishing/, 'dawki'], [/reach-dawki|guwahati-to-dawki/, 'suspension'], [/dawki/, 'dawki'],
  [/cherrapunji/, 'falls'], [/christmas/, 'christmas'], [/cherry-blossom/, 'cathedral'],
  [/monsoon|in-(june|july|august)/, 'monsoon'], [/in-september/, 'falls'], [/in-(march|april)/, 'forest'], [/in-may/, 'laitlum'],
  [/in-october/, 'dawki'], [/in-november/, 'cathedral'], [/in-december/, 'christmas'], [/in-january/, 'clouds'], [/in-february/, 'umiam'],
  // Stays around Shillong (rooms themselves show real photos further down)
  [/glamping/, 'suite'], [/wifi|workation|^long-stay/, 'work'], [/corporate-retreat|group/, 'groups'],
  [/new-shillong|assembly|technology-park|(near-(iim|mlcu|nehu|neiah|nift|nielit|windermere))/, 'township'],
  [/airport/, 'road'], [/police-bazar/, 'wards'], [/laitumkhrah/, 'cathedral'], [/near-neigri/, 'desk'],
  [/solo-travel-hostel|hostel-.*(tonight|today|weekend)|hostel-near-z|stay-tonight/, 'groups'],
  [/hostel|dorm|rooms|stay|hotels/, 'hostel-front-phone'],
  // Planning
  [/bike-trip-guwahati/, 'brahmaputra'], [/bike-trip/, 'road'], [/budget-trip/, 'village'], [/things-to-do/, 'falls'],
  [/meghalaya-itinerary$|permit|trip-cost|vacation-planner|travel-agency|tour-operators/, 'planner'], [/safe-for/, 'women'],
  [/meghalaya-from|how-to-reach|guwahati-to-shillong|road-trip/, 'road'],
  [/photography|photo-gallery/, 'laitlum'], [/adventure/, 'zipline'], [/backpacking|solo/, 'laitlum'], [/offbeat/, 'phe-phe'],
  [/shillong/, 'wards'],
  [/2-day-meghalaya|weekend-meghalaya/, 'umiam'], [/(4-day|3-days)/, 'dawki'], [/(5-days|6-day)/, 'falls'], [/(7-day)/, 'bridge'], [/8-day/, 'krang'], [/10-day/, 'laitlum'],
  [/packages-pillar/, 'dawki'], [/meghalaya-travel-guide/, 'laitlum'],
  [/first-timers|north-east-trip|northeast-india-itinerary|best-time-to-visit-northeast/, 'tea'],
];

export const guideScene = (slug: string): SceneName => RULES.find(([re]) => re.test(slug))?.[1] ?? 'journey';
