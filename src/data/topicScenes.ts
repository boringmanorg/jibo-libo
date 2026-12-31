import type { SceneName } from '@/components/v2/SceneArt';

export const TOPIC_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw';
/** The guides directory's topic cards. */
export const TOPIC_SCENES: Record<string, SceneName> = {
  'Travel guides': 'laitlum', 'XTSY pages': 'hostel-front-phone', Hostels: 'groups', Itineraries: 'planner', 'Tour packages': 'dawki',
  'Road & bike trips': 'pass-ride', 'More guides': 'tigers-nest', 'Food & dining': 'bistro', Glamping: 'suite', 'Corporate offsites': 'lookout',
  Stays: 'township', Rentals: 'garage', Activities: 'kayak', 'Stays near hospitals': 'desk', Destinations: 'bridge', 'Weddings & events': 'wedding',
  Workation: 'work', 'Themed trips': 'couple', 'Seasonal guides': 'cathedral', Hotels: 'wards', Attractions: 'falls', Events: 'festival',
  Transport: 'road', 'Group trips': 'camp', 'Travel agency': 'planner', 'Hostel comparison': 'hostel-front-phone', Homestays: 'village',
};
