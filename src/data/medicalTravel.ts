/**
 * Medical travel pages for NEIGRIHMS, New Shillong Township (owner, 23 Dec 2026).
 *
 * Service terms, owner confirmed 23 Dec 2026:
 *  - ₹2,500 professional charge per patient for the whole visit: appointment and registration help,
 *    stay and cab arrangements, guidance on medical visa paperwork.
 *  - A person with the patient at the hospital is ₹1,000 a day, daytime only (no night stay).
 *  - Every day, 9 AM to 9 PM IST. NEIGRIHMS only for now. No commission.
 *
 * Hospital and visa facts checked 23 Dec 2026:
 *  - NEIGRIHMS Citizen's Charter (OPD days, registration, visiting hours, 24x7 emergency).
 *  - e-Visa: indianvisaonline.gov.in (two attendants; apply 4 to 120 days ahead; hospital letter; Bangladesh
 *    and Myanmar listed). e-Medical validity one year, multiple entry: same page's category list, and
 *    the Home Ministry reply reported by Kashmir Despatch (21 Dec 2026). The page's older FAQ still says 60 days.
 *  - Three attendants for Bangladeshi nationals on the regular visa: MedPanda (citing Bureau of
 *    Immigration), ICRIER Policy Brief 29. Hospital named on the visa: Bureau of Immigration; MedPanda.
 *  - Nepal and Bhutan, no visa, identity document: Business Standard/PTI (2 Sep 2025), Khaleej Times (Nov 2026).
 *  - Registration within 14 days on visas over 180 days; Nepal and Bhutan exempt: Bureau of Immigration; NRI Affairs.
 * XTSY is not a medical provider: never add treatment claims, success rates, waiting times or costs here.
 */
import type { SEOPageData } from './seoPages';
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';
import { HOUSE_RULES_TEXT } from './hostelPolicies';

export const MEDICAL_ASSISTANCE = {
  slug: 'neigrihms-medical-travel-assistance',
  charge: 2500,
  companionPerDay: 1000,
  hours: '9 AM to 9 PM IST, every day',
} as const;

const OPD = 'neigrihms-opd-timings-and-departments';
const INTL = 'neigrihms-international-patients';
const M = MEDICAL_ASSISTANCE;
const CHARGE = `₹${M.charge.toLocaleString('en-IN')}`;
const COMPANION = `₹${M.companionPerDay.toLocaleString('en-IN')}`;
const wa = (t: string) => `https://wa.me/918837317070?text=${encodeURIComponent(t)}`;
const g = (slug: string) => `/guides/${slug}`;
const dorm = () => inr(lowestDormPrice());
const king = () => inr(roomPrice('king-double-room').now);

const EMERGENCY = 'In an emergency do not wait for us: call 112 in India or go straight to the hospital. NEIGRIHMS emergency is open 24 hours, on the ground floor about 200 metres from the main gate.';
const INDEPENDENT = 'XTSY is an independent travel and stay company. We are not part of NEIGRIHMS and we do not give medical advice, choose doctors, or speed up queues, admissions or surgery dates. The hospital makes every medical decision.';
const AUTHOR_NOTE = 'We run XTSY Travellers Hostel, 2.2 km by road from NEIGRIHMS, and help patients and families with travel. We are not doctors and are not part of the hospital. Hospital hours and visa rules change: confirm them with NEIGRIHMS and the Indian visa authorities before you travel.';
const SOURCES_HOSPITAL = 'NEIGRIHMS Citizen’s Charter and website (neigrihms.gov.in); Online Registration System (ors.gov.in)';
const SOURCES_VISA = 'Indian e-Visa portal (indianvisaonline.gov.in); Bureau of Immigration, Government of India (boi.gov.in); High Commission of India, Dhaka (hcidhaka.gov.in); Business Standard/PTI, 2 September 2025, and Khaleej Times, November 2026 (Nepal and Bhutan)';
const sources = (t: string) => ({ heading: 'Sources', content: `${t}. Checked 23 December 2026.`, listItems: [] as string[] });

type Page = Omit<SEOPageData, 'category' | 'schemaType'> & { quickAnswer: string };

const assistance: Page = {
  slug: M.slug,
  title: 'NEIGRIHMS Medical Travel Assistance, Shillong: ₹2,500',
  metaDescription: `NEIGRIHMS medical travel assistance in Shillong: ${CHARGE} per patient for the whole visit, no commission. Registration help, stay, cabs and visa guidance.`,
  h1: 'NEIGRIHMS Medical Travel Assistance',
  intro: 'Coming to Shillong for treatment is hard enough without working out registration counters, rooms and cabs on your own. The XTSY desk is 2.2 km by road from NEIGRIHMS, the central government hospital at Mawdiangdiang, and helps patients and families from Northeast India, the rest of India and abroad with the travel side of a hospital visit.',
  quickAnswer: `XTSY helps patients travelling to NEIGRIHMS, Shillong for ${CHARGE} per patient, covering the whole visit. That includes appointment and registration help, stay and cab arrangements, and guidance on medical visa paperwork. A person to stay with you at the hospital in the daytime is ${COMPANION} a day extra. We take no commission.`,
  keyFacts: [
    { k: 'Professional charge', v: `${CHARGE} per patient, whole visit` },
    { k: 'Person with you at hospital', v: `${COMPANION} a day, 9 AM to 9 PM, no night stay` },
    { k: 'Commission', v: 'None' },
    { k: 'Working hours', v: M.hours },
    { k: 'Hospital', v: 'NEIGRIHMS, Mawdiangdiang, Shillong 793018' },
    { k: 'From XTSY', v: '2.2 km by road' },
    { k: 'WhatsApp', v: '+91 88373 17070' },
  ],
  authorNote: AUTHOR_NOTE,
  sections: [
    { heading: 'What the charge covers', content: `One charge of ${CHARGE} per patient covers the whole visit, however many days it lasts.`, listItems: [
      'Help booking an OPD appointment on the government’s Online Registration System, or registering at the counter',
      'The right department, its OPD days and what to bring',
      'Finding and booking a room near the hospital; you pay the room rate separately',
      'Booking cabs from Guwahati or Shillong and to the hospital; you pay the fare separately',
      'Guidance on medical visa paperwork for patients from abroad',
    ] },
    { heading: 'Someone with you at the hospital', content: `If you are alone, or your family needs a hand, a person can stay with you at the hospital during the day for ${COMPANION} a day, between 9 AM and 9 PM. This does not include nights. They help you get around and wait with you; they are not a nurse, and they cannot sign medical consent for you.`, listItems: [] },
    { heading: 'What you pay separately', content: 'You pay each of these directly, at its own price. We take no commission from the hospital, doctors, laboratories or pharmacies.', listItems: [
      'Hospital registration, tests, treatment and medicines: paid to the hospital or pharmacy',
      'Your room and meals',
      'Cab fares, quoted before you book',
      'Visa fees, paid to the visa authority',
    ] },
    { heading: 'How it works', content: 'Tell us the travel details only. Please do not send medical reports until we ask which ones the hospital needs.', listItems: [
      'Message the desk with the department you need, your dates and where you are coming from',
      'We check the department’s OPD days and explain the registration steps',
      'We suggest a room and cabs, with prices, for you to approve',
      'We help you through registration when you arrive',
      'We stay reachable from 9 AM to 9 PM until your visit ends',
    ], links: [{ to: g(OPD), label: 'NEIGRIHMS OPD days and timings' }, { to: g(INTL), label: 'Patients from outside India' }] },
    { heading: 'Where to stay', content: `XTSY Travellers Hostel is 2.2 km by road from NEIGRIHMS. A private King Room with Mountain View is ${king()} a night for two and suits a patient with a family member; dorm beds for attendants start at ${dorm()}. TAB Bistro on site serves breakfast and dinner, with lunch on pre-order. ${HOUSE_RULES_TEXT.children} Tell us before booking if the patient cannot manage stairs, or needs a hospital bed, oxygen or nursing care, so we can say honestly whether our rooms will suit.`, listItems: [], links: [{ to: g('rooms-near-neigrihms'), label: 'Rooms near NEIGRIHMS' }] },
    { heading: 'What we cannot do', content: `${INDEPENDENT} ${EMERGENCY}`, listItems: [] },
    sources(SOURCES_HOSPITAL + '. Service terms and prices: XTSY'),
  ],
  faqs: [
    { question: 'How much does XTSY charge for help with a NEIGRIHMS visit?', answer: `${CHARGE} per patient for the whole visit. A person with you at the hospital in the daytime is ${COMPANION} a day extra. Hospital bills, medicines, rooms, meals, cabs and visa fees are separate.` },
    { question: 'Do you take commission from the hospital or doctors?', answer: 'No. XTSY takes no commission from the hospital, doctors, laboratories or pharmacies. You pay them directly.' },
    { question: 'Can someone stay with the patient at the hospital?', answer: `Yes, between 9 AM and 9 PM, for ${COMPANION} a day. It does not include night stays and is not nursing care.` },
    { question: 'Can you get me an earlier appointment or surgery date?', answer: 'No. Appointments, admissions and surgery dates are decided by NEIGRIHMS. We help you register correctly and arrive on the right day for your department.' },
    { question: 'Do you help patients from Bangladesh, Bhutan and Nepal?', answer: 'Yes, and from other countries. We explain the paperwork, stay and transport. The hospital decides whether to issue a letter, and the Indian authorities decide the visa.' },
    { question: 'What are your working hours?', answer: 'Every day, 9 AM to 9 PM Indian time, on WhatsApp at +91 88373 17070.' },
    { question: 'Do you help with hospitals other than NEIGRIHMS?', answer: 'Not at the moment. This service is for NEIGRIHMS, Shillong only.' },
  ],
  keywords: ['neigrihms medical travel assistance', 'medical tourism shillong', 'medical tourism assistance northeast india', 'neigrihms patient help', 'neigrihms appointment help', 'medical tourism meghalaya', 'treatment in shillong', 'hospital attendant shillong', 'neigrihms shillong stay for patients'],
  relatedSlugs: [OPD, INTL, 'rooms-near-neigrihms', 'hospital-accommodation-shillong', 'restaurant-near-neigrims-shillong', 'guwahati-to-shillong'],
  ctaText: 'Ask for help on WhatsApp', ctaLink: wa('Hi XTSY, I need help with a visit to NEIGRIHMS. Department: … Dates: … Coming from: …'),
};

const opd: Page = {
  slug: OPD,
  title: 'NEIGRIHMS OPD Timings, Days and Departments, Shillong',
  metaDescription: 'NEIGRIHMS OPD timings: weekdays 9 AM to 4 PM, Saturday 9 AM to 1 PM. OPD days for each department, registration hours and visiting hours.',
  h1: 'NEIGRIHMS OPD Timings and Departments',
  intro: 'NEIGRIHMS is the central government medical institute and hospital at Mawdiangdiang, in New Shillong Township. Most departments run an OPD from Monday to Saturday, but some, such as Urology and Neurosurgery, open only on certain days. Check your department’s day before you travel, and arrive while the registration counter is open.',
  quickAnswer: 'NEIGRIHMS OPD runs 9 AM to 4 PM on weekdays and 9 AM to 1 PM on Saturdays. Counter registration is 8:30 AM to 2 PM on weekdays and 8:30 AM to 11 AM on Saturdays. You can also book online at ors.gov.in. Emergency is open 24 hours, every day.',
  keyFacts: [
    { k: 'OPD, weekdays', v: '9 AM to 4 PM' },
    { k: 'OPD, Saturday', v: '9 AM to 1 PM' },
    { k: 'Counter registration, weekdays', v: '8:30 AM to 2 PM' },
    { k: 'Counter registration, Saturday', v: '8:30 AM to 11 AM' },
    { k: 'Online booking', v: 'ors.gov.in' },
    { k: 'Emergency', v: 'Open 24 hours' },
    { k: 'Address', v: 'Mawdiangdiang, Shillong 793018, Meghalaya' },
  ],
  authorNote: AUTHOR_NOTE,
  sections: [
    { heading: 'Departments open only on some days', content: 'Plan your journey around these. Days and rooms are from the hospital’s Citizen’s Charter.', listItems: [
      'Cardiothoracic and Vascular Surgery (CTVS): Wednesday and Friday, 1st floor, rooms 112–114',
      'Neurosurgery: Tuesday, Thursday and Friday, 2nd floor, rooms 201–204',
      'Urology: Tuesday and Thursday, 2nd floor, rooms 205–211',
      'TB and Respiratory: Monday, Wednesday and Friday, 1st floor, room 115',
      'Radiotherapy: every OPD day except Wednesday, 2nd floor, rooms 213–216',
      'Orthopaedics: Monday to Friday, ground floor, rooms 2–8',
    ] },
    { heading: 'Departments open Monday to Saturday', content: 'Saturday OPD closes at 1 PM, and Saturday counter registration at 11 AM.', listItems: [
      'General Medicine: 1st floor, rooms 100, 101 and 106–111',
      'General Surgery: ground floor, rooms 22–26',
      'Cardiology: 1st floor, rooms 123–127',
      'Neurology: 3rd floor, rooms 301–305',
      'Surgical Oncology: 2nd floor, rooms 212B and 212C',
      'Obstetrics and Gynaecology: ground floor, rooms 17A and 17B–21',
      'Paediatrics: 2nd floor, rooms 218–222',
      'ENT: 2nd floor, rooms 223–227',
      'Ophthalmology: 1st floor, rooms 118–122',
      'Dermatology: 3rd floor, rooms 308–309',
      'Psychiatry: 3rd floor, rooms 306–307',
      'Dentistry: 3rd floor, room 310',
      'Anaesthesiology (pre-anaesthetic check and pain clinic): 1st floor, rooms 102–105',
    ] },
    { heading: 'How to register', content: 'There are two ways. Booking online first means you know the date before you travel.', listItems: [
      'Online: choose NEIGRIHMS on the government’s Online Registration System at ors.gov.in, then the department and date',
      'At the counter: weekdays 8:30 AM to 2 PM, Saturdays 8:30 AM to 11 AM',
      'There are separate counters for men, women, and senior citizens and emergency patients',
      'Bring photo ID, earlier reports and prescriptions, and any referral letter',
    ] },
    { heading: 'Visiting hours and emergency', content: 'Visiting hours on weekdays are 7 to 8 AM, 1:30 to 2:30 PM and 4 to 6 PM. On Sundays and holidays they are 7 to 8 AM, 12 to 1:45 PM and 4 to 6 PM. The emergency unit is on the ground floor, about 200 metres straight from the main gate, and never closes.', listItems: [] },
    { heading: 'What it costs', content: 'The hospital publishes its user charges on its website and keeps the list at the billing section. Ask there for the current charge for your test or procedure, and pay only at the hospital’s own counters.', listItems: [] },
    { heading: 'Travelling in for your OPD day', content: `Counters open at 8:30 AM, so patients from outside Shillong usually arrive the evening before. XTSY Travellers Hostel is 2.2 km from the hospital by road. If you want help with registration, rooms and cabs, the XTSY desk charges ${CHARGE} per patient for the whole visit, with no commission.`, listItems: [], links: [{ to: g(M.slug), label: 'NEIGRIHMS travel assistance' }, { to: g('rooms-near-neigrihms'), label: 'Rooms near NEIGRIHMS' }] },
    sources(SOURCES_HOSPITAL + '. The hospital can change days and rooms, and is closed for OPD on Sundays and holidays; confirm before travelling'),
  ],
  faqs: [
    { question: 'What is the OPD time at NEIGRIHMS?', answer: 'Weekdays 9 AM to 4 PM and Saturdays 9 AM to 1 PM, according to the hospital’s Citizen’s Charter.' },
    { question: 'What time does NEIGRIHMS registration close?', answer: 'Counter registration closes at 2 PM on weekdays and 11 AM on Saturdays. It opens at 8:30 AM. Online registration is also available.' },
    { question: 'Which days is Urology OPD open at NEIGRIHMS?', answer: 'Tuesday and Thursday, on the 2nd floor, rooms 205–211.' },
    { question: 'Which days is Neurosurgery OPD open at NEIGRIHMS?', answer: 'Tuesday, Thursday and Friday, on the 2nd floor, rooms 201–204. Neurology is separate and open Monday to Saturday.' },
    { question: 'How do I book a NEIGRIHMS appointment online?', answer: 'Use the government’s Online Registration System at ors.gov.in. Choose NEIGRIHMS, then the department and date.' },
    { question: 'Is NEIGRIHMS open on Sunday?', answer: 'The emergency unit is open 24 hours every day. The regular OPD does not run on Sundays.' },
  ],
  keywords: ['neigrihms opd timings', 'neigrihms opd days', 'neigrihms online appointment', 'neigrihms registration time', 'neigrihms departments', 'neigrims opd timing', 'neigrihms visiting hours', 'neigrihms urology opd', 'neigrihms neurosurgery opd'],
  relatedSlugs: [M.slug, INTL, 'rooms-near-neigrihms', 'hospital-accommodation-shillong', 'restaurant-near-neigrims-shillong'],
  ctaText: 'Get help with your visit', ctaLink: wa('Hi XTSY, I have a NEIGRIHMS OPD visit. Department: … Date: …'),
};

const intl: Page = {
  slug: INTL,
  title: 'NEIGRIHMS for International Patients: Visa, Travel, Stay',
  metaDescription: 'NEIGRIHMS for international patients: medical visa rules for Bangladesh, Bhutan, Nepal and Myanmar, travel to Shillong, stay and ₹2,500 assistance.',
  h1: 'NEIGRIHMS for International Patients',
  intro: 'NEIGRIHMS in Shillong is a central government hospital close to India’s borders with Bangladesh and Bhutan, and the Shillong Times has reported patients coming from Bangladesh, Nepal and Bhutan. The rules for entering India depend on your passport, so start with your country below.',
  quickAnswer: 'Ask NEIGRIHMS first whether it can treat you and give you a letter. Patients from Bangladesh, Myanmar and most other countries then need an Indian medical visa; citizens of Nepal and Bhutan travelling from home do not. Fly to Guwahati and continue by road to Shillong, three to four hours.',
  keyFacts: [
    { k: 'Bangladesh', v: 'Medical visa needed: e-Medical or through an IVAC' },
    { k: 'Bhutan and Nepal', v: 'No visa when arriving from home; carry accepted ID' },
    { k: 'Myanmar', v: 'Medical visa needed; e-Visa available' },
    { k: 'Family on e-Visa', v: 'Up to 2 attendants per patient' },
    { k: 'Nearest major airport', v: 'Guwahati (GAU), 3 to 4 hours by road' },
    { k: 'XTSY assistance', v: `${CHARGE} per patient, no commission` },
  ],
  authorNote: AUTHOR_NOTE,
  sections: [
    { heading: 'Before anything else: ask the hospital', content: 'Write to NEIGRIHMS with the patient’s condition, reports and preferred dates. Ask whether the department can take the case, what foreign nationals are charged, and whether it will issue the letter the visa needs. We found no page for international patients on the hospital’s website in December 2026, so get the answer in writing. Do not buy tickets until you have the letter.', listItems: [
      'Hospital email shown on its website: info.neigrihms@nic.in',
      'The letter must be on hospital letterhead, with the patient’s name, nationality, passport number and the expected admission date',
      'The visa is tied to the hospital that issues the letter. Changing hospital later needs permission from Indian immigration',
    ] },
    { heading: 'Patients from Bangladesh', content: 'You need a medical visa arranged before you travel; it is not issued at the border.', listItems: [
      'e-Medical visa: apply online, 4 to 120 days before you arrive, with up to 2 attendants',
      'Regular medical visa: apply through an Indian Visa Application Centre (IVAC), with up to 3 attendants',
      'IVAC usually asks for a passport valid for 6 months, old passports, a photo, national ID or birth certificate, a utility bill, proof of funds, medical reports from Bangladesh and the hospital letter',
      'Coming by road from Sylhet through Tamabil and Dawki: check that your visa allows entry at Dawki. The official e-Visa page is not clear about land entry',
    ] },
    { heading: 'Patients from Bhutan', content: 'Citizens of Bhutan travelling directly from Bhutan by land or air need neither a visa nor immigration registration. Carry an identity document that Indian immigration accepts, such as a Bhutanese passport or voter ID card. If you are coming from a third country, you need your passport.', listItems: [] },
    { heading: 'Patients from Nepal', content: 'Citizens of Nepal travelling directly from Nepal need no visa and no immigration registration. Carry an accepted document such as a Nepali passport, citizenship certificate or voter ID card. If you are coming from a third country, you need your passport.', listItems: [] },
    { heading: 'Patients from Myanmar and other countries', content: 'The Indian e-Medical visa is open to most nationalities, including Myanmar. The official portal lists it as valid for one year with multiple entries, although an older note on the same page says 60 days, so go by the dates on your own approval.', listItems: [
      'Apply on the official site, indianvisaonline.gov.in',
      'Each attendant applies for an e-Medical Attendant visa; two are allowed per patient',
      'Visas valid for more than 180 days need registration with Indian immigration within 14 days of arrival',
      'An e-Visa cannot be extended or changed to another type in India',
    ] },
    { heading: 'Getting to Shillong', content: 'Guwahati airport accepts e-Visa arrivals and is three to four hours from Shillong by road. Dawki, on the Bangladesh border, is about 80 km from Shillong. Meghalaya has no entry permit for visitors; your stay registers you when you check in. A patient who is unwell may need a medical escort or ambulance for the hill road: ask the treating doctor before travelling.', listItems: [], links: [{ to: g('guwahati-to-shillong'), label: 'Guwahati to Shillong' }, { to: g('meghalaya-permit-for-tourists'), label: 'Meghalaya permit rules' }] },
    { heading: 'How XTSY helps', content: `For ${CHARGE} per patient, for the whole visit, the XTSY desk explains the visa paperwork, helps with registration, and arranges your room and cabs. A person with you at the hospital in the daytime is ${COMPANION} a day extra. We take no commission. ${INDEPENDENT}`, listItems: [], links: [{ to: g(M.slug), label: 'Assistance and prices' }, { to: g(OPD), label: 'OPD days by department' }] },
    sources(`${SOURCES_VISA}; The Shillong Times, 29 July 2023; ${SOURCES_HOSPITAL}. Visa rules change often: the visa authority’s own page always decides`),
  ],
  faqs: [
    { question: 'Can foreigners get treatment at NEIGRIHMS?', answer: 'Patients from Bangladesh, Nepal and Bhutan have been reported at the hospital. NEIGRIHMS decides whether it can take each case, so ask the department in writing before you apply for a visa.' },
    { question: 'Do Bangladeshi patients need a medical visa for Shillong?', answer: 'Yes. Apply for an e-Medical visa online or a regular medical visa through an IVAC, with a letter from the hospital that will treat you.' },
    { question: 'Do patients from Nepal and Bhutan need a visa for India?', answer: 'No, not when travelling directly from Nepal or Bhutan by land or air. Carry an accepted identity document.' },
    { question: 'How many family members can come with the patient?', answer: 'Two on the e-Medical Attendant visa. Bangladeshi nationals can bring up to three on the regular medical visa.' },
    { question: 'Can XTSY get my visa or hospital letter approved?', answer: 'No. We explain the forms and documents. NEIGRIHMS decides on the letter, and the Indian authorities decide on the visa.' },
    { question: 'Can I enter India at Dawki for treatment in Shillong?', answer: 'Dawki is an immigration check post about 80 km from Shillong. Confirm that your visa allows entry there before you travel, because the rules for e-Visas at land borders are not clear on the official page.' },
  ],
  keywords: ['neigrihms international patients', 'neigrihms for bangladeshi patients', 'medical visa shillong', 'medical tourism northeast india', 'treatment in india for bangladeshi patients near sylhet', 'medical treatment shillong from bangladesh', 'bhutan patients treatment india', 'nepal patients treatment northeast india', 'medical tourism india northeast'],
  relatedSlugs: [M.slug, OPD, 'rooms-near-neigrihms', 'meghalaya-permit-for-tourists', 'guwahati-to-shillong'],
  ctaText: 'Ask about coming from abroad', ctaLink: wa('Hi XTSY, I am coming from outside India for treatment at NEIGRIHMS. Country: … Department: … Dates: …'),
};

export const MEDICAL_TRAVEL_PAGES: SEOPageData[] = [assistance, opd, intl].map((p) => ({ ...p, category: 'hospitals', schemaType: 'Article' }) as SEOPageData);
export const MEDICAL_TRAVEL_SLUGS = MEDICAL_TRAVEL_PAGES.map((p) => p.slug);
const SET = new Set(MEDICAL_TRAVEL_SLUGS);
export const isMedicalTravelSlug = (slug: string) => SET.has(slug);
