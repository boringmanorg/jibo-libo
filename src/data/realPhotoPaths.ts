/** Which real photos belong to a page. Kept tiny: covers and cards on every page import it; the photos load on the first tap. */
export type AlbumId = 'hostel' | 'mixed-dorm' | 'female-dorm' | 'king-room' | 'experience' | 'tab-bistro' | 'sohra' | 'shnonpedeng';

const RULES: [RegExp, AlbumId][] = [
  [/^\/stays\/(experience-by-xtsy|luxury-glamping-shillong)$/, 'experience'],
  [/^\/stays\/female-travellers$/, 'female-dorm'],
  [/^\/stays\/cherrapunji-homestay$/, 'sohra'],
  [/^\/stays\/campsite-dawki$/, 'shnonpedeng'],
  [/^\/tab-bistro(\/|$)/, 'tab-bistro'],
  [/^\/(stays|about)(\/|$)/, 'hostel'],
  // Guides about eating, the glass suite or beds at XTSY show those rooms.
  [/^\/guides\/.*(restaurant|cafes|biryani|breakfast)/, 'tab-bistro'],
  [/^\/guides\/.*(glamping|couples-hostel|luxury-resorts-for-couples|honeymoon-package-shillong)/, 'experience'],
  [/^\/guides\/private-rooms-in-shillong/, 'king-room'],
  [/^\/guides\/(hostels?-(in|near)|dorms-in|rooms-near|stay-near|stays-in-shillong|shillong-(dormitory|last-minute-stays|stay-tonight)|solo-travel-hostel|wifi-stay|workation|outdoor-venue|budget-stay|group-(booking|stay)|long-stay|hotels-in-shillong|corporate-retreat-shillong)/, 'hostel'],
];
export const cleanPath = (path: string): string => path.replace(/[?#].*$/, '').replace(/\/+$/, '') || '/';
export const albumFor = (path: string): AlbumId | null => RULES.find(([re]) => re.test(cleanPath(path)))?.[1] ?? null;

/** Pages with no real photo of the place yet (their cover stays a drawing), and pages where the question makes no sense. */
const WITHOUT = /\/(sweet-falls|bishop-falls|spread-eagle-falls|tyrshi-falls|mawryngkhang-bamboo-trail|wah-rilang-viewpoint|krem-liat-prah|krem-puri|jakrem-hot-springs|mawthadraishan-peak|ranikor|mawlyngbna|guwahati-to-mon)$|^\/guides$|neigrihms|hospital|privacy-policy|terms-of-service|cancellation-policy/;
export const hasRealPhotos = (path: string): boolean => !WITHOUT.test(cleanPath(path));

/** Where "Check real photos" goes without JavaScript, or in a new tab. */
export const galleryLink = (path: string): string => `/gallery#${albumFor(path) ?? 'places'}`;
