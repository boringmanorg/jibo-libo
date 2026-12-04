/**
 * A top-of-page photo must show what the page is about (owner, 4 Dec 2026: "remove images wherever
 * not matching the content"). Shared fallback photos are fine on broad pages, but they are dropped
 * where the page is about another place or another subject. The page then shows its text-only
 * header. Each rule names a photo (by file name) and the page addresses it does not fit.
 */
const MISFITS: { photo: RegExp; shows: string; notOn: RegExp; except?: RegExp }[] = [
  {
    // Sunset over a sea of clouds in the Khasi Hills.
    photo: /xtsyvoyage-meghalaya-cover-image|vx-khasi-hills/,
    shows: 'a general Meghalaya landscape',
    // Named attractions, other states and towns outside Meghalaya, and single activities.
    notOn: /^\/destinations\/.+\/.+|mizoram|manipur|tripura|agartala|aizawl|champhai|haflong|imphal|itanagar|jorhat|loktak|majuli|mokokchung|pasighat|reiek|tezpur|unakoti|ziro|kongthong|mawphlang|rainbow-falls|wei-sawdong|shillong-peak|cherry-blossom|kayaking|zip-lining|birdwatching|wari-chora|tura/,
  },
  {
    // Hills-and-waterfall stock photo used when an attraction has no photo of its own.
    photo: /exp-meghalaya-loop/,
    shows: 'a general Meghalaya waterfall',
    notOn: /^\/destinations\/.+\/.+\/.+/,
  },
  {
    // Tiger beside a safari jeep in Kaziranga.
    photo: /xtsyvoyage-assam-cover-image|sig-7n-guwahati-shillong-kaziranga-tour/,
    shows: 'a Kaziranga safari',
    notOn: /.*/,
    except: /assam-(itinerary|trip|tour-packages)|kaziranga|guwahati-shillong-kaziranga/,
  },
  {
    // Games room at XTSY Travellers Hostel.
    photo: /xtsy-property-images-12/,
    shows: 'the hostel games room',
    notOn: /^\/guides\/(corporate-retreat|group-tour)/,
  },
  {
    // Experience by XTSY glass suite, which is in New Shillong.
    photo: /xtsy-270-xtsy270(?!-6)/,
    shows: 'the glass suite in New Shillong',
    notOn: /guwahati|cherrapunji/,
  },
  {
    // Inside the glass suite.
    photo: /xtsy-270-xtsy270-6/,
    shows: 'the inside of the glass suite',
    notOn: /corporate-retreat|outdoor-venue|pre-wedding-shoot/,
  },
  {
    // Terrace and pines at XTSY Travellers Hostel.
    photo: /xtsy-property-images-27/,
    shows: 'the hostel terrace in New Shillong',
    notOn: /^\/guides\/workation-/,
    except: /workation-shillong/,
  },
  {
    // Rooftop at XTSY Travellers Hostel.
    photo: /xtsy-property-images-21/,
    shows: 'the hostel rooftop',
    notOn: /^\/stays\/(homestays-in-shillong|hotels-in-shillong|partner-stays)$/,
  },
  {
    // Motorbike in the snow at Bumla Pass, Arunachal Pradesh.
    photo: /xtsyvoyage-bumla-pass-bike-expedition|vx-bumla/,
    shows: 'Bumla Pass in Arunachal Pradesh',
    notOn: /^\/guides\/bike-trip-/,
    except: /arunachal|tawang|ziro/,
  },
  {
    // A dorm at XTSY Travellers Hostel.
    photo: /xtsy-6-bed-mixed-dormitory/,
    shows: 'a hostel dorm',
    notOn: /^\/tours\/backpacking-india$/,
  },
];

/** False when the photo shows something other than what the page at this address is about. */
export function heroPhotoFits(path: string, src: string | undefined | null): boolean {
  if (!src) return false;
  const page = path.replace(/\/+$/, '') || '/';
  return !MISFITS.some((m) => m.photo.test(src) && m.notOn.test(page) && !(m.except?.test(page) ?? false));
}
