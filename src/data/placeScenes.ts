/**
 * The illustration on each Meghalaya attraction's card and page cover (owner, 31 Dec 2026). A place
 * without a drawing of its own gets one of the same kind of place, marked decorative, so its alt text
 * never names somewhere else. The page's own real photos follow in its gallery.
 */
import type { SceneName } from '@/components/v2/SceneArt';

const PLACE: Record<string, SceneName> = {
  'umiam-lake': 'umiam', 'shillong-peak': 'lookout', 'elephant-falls': 'tiered', 'laitlum-canyons': 'laitlum', 'nohkalikai-falls': 'falls',
  'double-decker-living-root-bridge': 'bridge', 'dawki-umngot-river': 'dawki', 'mawphlang-sacred-forest': 'forest', 'mawlynnong-village': 'village',
  'krang-suri-falls': 'krang', 'mawsmai-cave': 'cavewalk', 'seven-sisters-falls': 'monsoon', 'wei-sawdong-falls': 'steps', 'rainbow-falls': 'rainbow',
  'garden-of-caves': 'twin', 'arwah-cave': 'cavewalk', 'dainthlen-falls': 'slender', 'eco-park-sohra': 'laitlum', shnongpdeng: 'camp',
  'nartiang-monoliths': 'monoliths', 'thadlaskein-lake': 'umiam', 'balpakram-national-park': 'laitlum', 'nokrek-biosphere-reserve': 'forest',
  'sweet-falls': 'slender', 'bishop-falls': 'twin', 'spread-eagle-falls': 'steps', 'mawjymbuin-cave': 'cave', 'nongkhnum-island': 'steps',
  'krem-mawmluh': 'cavewalk', 'siju-cave': 'cave', 'tura-peak': 'lookout', 'nongjrong-sunrise-viewpoint': 'clouds', 'kynrem-falls': 'tiered',
  'langshiang-falls': 'slender', 'mawryngkhang-bamboo-trail': 'bamboo', 'jakrem-hot-springs': 'hotspring', 'dawki-suspension-bridge': 'suspension',
  'mawthadraishan-peak': 'lookout', 'nongriat-village': 'bridge', 'phe-phe-falls': 'phe-phe', 'krem-liat-prah': 'cavewalk', 'wah-rilang-viewpoint': 'laitlum',
  ranikor: 'dawki', 'david-scott-trail': 'forest', 'krem-puri': 'cave', mawlyngbna: 'kayak', 'tyrshi-falls': 'twin', 'wards-lake': 'wards',
};
/** Scenes whose alt text names one place. On any other page they are decoration. */
const NAMED: Partial<Record<SceneName, string[]>> = {
  umiam: ['umiam-lake'], laitlum: ['laitlum-canyons'], falls: ['nohkalikai-falls'], krang: ['krang-suri-falls'], wards: ['wards-lake'],
  dawki: ['dawki-umngot-river'], bridge: ['double-decker-living-root-bridge', 'nongriat-village'], camp: ['shnongpdeng'], monoliths: ['nartiang-monoliths'],
};
export const placeScene = (slug: string): SceneName | null => PLACE[slug] ?? null;
/** True when the scene's alt text names another place, so it must be decorative on this page. */
export function sceneIsStandIn(slug: string): boolean {
  const owners = NAMED[PLACE[slug]];
  return Boolean(owners) && !owners!.includes(slug);
}
