/** XTSY's own profiles, as connected in the owner's accounts on 1 January 2027. The one list for the footer, Contact and search engines. */
export interface SocialProfile {
  network: 'Instagram' | 'Facebook' | 'YouTube' | 'LinkedIn';
  /** Whose profile it is. */
  name: string;
  handle: string;
  url: string;
}
export const SOCIAL_PROFILES: SocialProfile[] = [
  { network: 'Instagram', name: 'XTSY Travellers Hostel', handle: '@xtsy.shillong', url: 'https://www.instagram.com/xtsy.shillong' },
  { network: 'Instagram', name: 'TAB Bistro by XTSY', handle: '@tabbistro.shillong', url: 'https://www.instagram.com/tabbistro.shillong' },
  // The page's own number: it keeps working if the page name changes.
  { network: 'Facebook', name: 'XTSY Travellers Hostel', handle: 'Facebook page', url: 'https://www.facebook.com/1361457253715282' },
  { network: 'YouTube', name: 'Voyage by XTSY', handle: '@voyagebyxtsy', url: 'https://www.youtube.com/@voyagebyxtsy' },
  { network: 'LinkedIn', name: 'XTSY Ventures', handle: 'Company page', url: 'https://www.linkedin.com/company/xtsy-ventures' },
];
/** For structured data about XTSY itself (TAB Bistro lists its own profile). */
export const XTSY_SAME_AS: string[] = SOCIAL_PROFILES.filter((p) => !p.name.startsWith('TAB')).map((p) => p.url);
