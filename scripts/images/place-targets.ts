/**
 * Photos of the exact place or activity a page is about (owner, 4 Dec 2026: images must be
 * relevant to the page heading). Wikimedia Commons first (free licences), Pexels second. `match`
 * must appear in the photo's own title or description, so nothing is labelled as a place it is not.
 * Every candidate is reviewed on a contact sheet before it is used.
 */
export type PlaceTarget = { key: string; label: string; commons: string[]; pexels?: string[]; match: RegExp };
const t = (key: string, label: string, commons: string[], match: RegExp, pexels?: string[]): PlaceTarget => ({ key, label, commons, match, pexels });

export const PLACE_TARGETS: PlaceTarget[] = [
  // ── Meghalaya attractions without a photo of their own ───────────────────
  t('dest-bishop-falls', 'Bishop Falls, Shillong', ['Bishop Falls Shillong', 'Bishop Beadon Falls Mawpdang', 'Beadon Falls Shillong', 'Bishop falls Meghalaya waterfall'], /bishop/i),
  t('dest-sweet-falls', 'Sweet Falls, Shillong', ['Sweet Falls Shillong', 'Sweet Falls Happy Valley Shillong', 'Sweet falls Meghalaya'], /sweet ?fall/i),
  t('dest-spread-eagle-falls', 'Spread Eagle Falls, Shillong', ['Spread Eagle Falls Shillong', 'Spread Eagle Falls', 'Sati Falls Shillong', 'Urlong Falls'], /spread eagle|urlong|sati fall/i),
  t('dest-shillong-peak', 'Shillong from Shillong Peak', ['Shillong Peak', 'Shillong Peak view', 'View from Shillong Peak'], /shillong peak/i, ['shillong peak']),
  t('dest-wah-rilang-viewpoint', 'Wah Rilang, Meghalaya', ['Wah Rilang', 'Rilang river Meghalaya'], /rilang/i),
  t('dest-nongjrong-sunrise-viewpoint', 'Nongjrong, Meghalaya', ['Nongjrong', 'Nongjrong Meghalaya'], /nongjrong/i),
  t('dest-mawryngkhang-bamboo-trail', 'Mawryngkhang bamboo trail, Wahkhen', ['Mawryngkhang', 'Wahkhen bamboo trail', 'Mawryngkhang trek'], /mawryngkhang|wahkhen/i),
  t('dest-kynrem-falls', 'Kynrem Falls, Cherrapunji', ['Kynrem Falls', 'Kynrem Falls Cherrapunji'], /kynrem/i),
  t('dest-krem-mawmluh', 'Krem Mawmluh cave, Sohra', ['Mawmluh cave', 'Krem Mawmluh'], /mawmluh/i),
  t('dest-eco-park-sohra', 'Eco Park, Cherrapunji', ['Eco Park Cherrapunji', 'Eco Park Sohra', 'Cherrapunji Eco Park'], /eco park/i),
  t('dest-garden-of-caves', 'Garden of Caves, Laitmawsiang', ['Garden of Caves Cherrapunji', 'Garden of Caves Meghalaya', 'Laitmawsiang'], /garden of caves|laitmawsiang/i),
  t('dest-krem-liat-prah', 'Krem Liat Prah cave', ['Krem Liat Prah', 'Liat Prah', 'Krem Liat Prah Umlawan'], /liat ?prah/i),
  t('dest-nartiang-monoliths', 'Nartiang monoliths, Jaintia Hills', ['Nartiang monoliths', 'Nartiang menhirs', 'Nartiang'], /nartiang/i),
  t('dest-langshiang-falls', 'Langshiang Falls, West Khasi Hills', ['Langshiang Falls', 'Langshiang waterfall'], /langshiang/i),
  t('dest-jakrem-hot-springs', 'Jakrem hot springs', ['Jakrem hot spring', 'Jakrem', 'hot spring Mawsynram'], /jakrem/i),
  t('dest-nongkhnum-island', 'Weinia Falls at Nongkhnum, West Khasi Hills', ['Nongkhnum', 'Nongkhnum island'], /nongkhnum/i),
  t('dest-mawthadraishan-peak', 'Mawthadraishan, West Khasi Hills', ['Mawthadraishan', 'Mawthadraishan peak'], /mawthadraishan/i),
  t('dest-ranikor', 'Ranikor, Meghalaya', ['Ranikor', 'Ranikor river Meghalaya'], /ranikor/i),
  t('dest-tura-peak', 'Tura Peak from Misimagre', ['Tura Peak', 'Tura Garo Hills'], /tura/i),
  t('dest-kongthong', 'Kongthong village', ['Kongthong', 'Kongthong whistling village'], /kongthong/i),
  // ── Towns and places named in guide headings ───────────────────────────
  t('town-guwahati', 'The Brahmaputra at Guwahati', ['Guwahati city Brahmaputra', 'Guwahati skyline', 'Guwahati'], /guwahati/i, ['guwahati']),
  t('town-kamakhya', 'Kamakhya Temple, Guwahati', ['Kamakhya Temple', 'Kamakhya temple Guwahati'], /kamakhya/i),
  t('town-gangtok', 'Gangtok from Ganesh Tok', ['Gangtok city', 'Gangtok MG Marg', 'Gangtok'], /gangtok/i, ['gangtok']),
  t('town-agartala', 'Ujjayanta Palace, Agartala', ['Ujjayanta Palace', 'Agartala'], /ujjayanta|agartala/i),
  t('town-imphal', 'Kangla Fort, Imphal', ['Kangla Fort Imphal', 'Imphal city', 'Imphal'], /imphal|kangla/i),
  t('town-loktak', 'Loktak Lake, Manipur', ['Loktak Lake', 'Loktak lake phumdis'], /loktak/i, ['loktak lake']),
  t('town-itanagar', 'Near Itanagar, Arunachal Pradesh', ['Itanagar', 'Ita Fort Itanagar', 'Ganga Lake Itanagar'], /itanagar|ita fort|gyakar/i),
  t('town-pasighat', 'Hills at Pasighat, Arunachal Pradesh', ['Pasighat', 'Siang river Pasighat'], /pasighat/i),
  t('town-jorhat', 'Baruah Chariali, Jorhat', ['Jorhat tea garden', 'Jorhat'], /jorhat/i),
  t('town-tezpur', 'Sunset at Ganesh Ghat, Tezpur', ['Tezpur', 'Agnigarh Tezpur'], /tezpur|agnigarh/i),
  t('town-sivasagar', 'Rang Ghar, Sivasagar', ['Sivasagar Rang Ghar', 'Sivadol Sivasagar', 'Sivasagar'], /sivasagar|rang ghar|sivadol/i),
  t('town-mon', 'A Konyak elder in Longwa village, Mon', ['Mon Nagaland', 'Longwa village', 'Konyak village Mon'], /\bmon\b|longwa|konyak/i),
  t('town-mokokchung', 'Mokokchung, Nagaland', ['Mokokchung'], /mokokchung/i),
  t('town-champhai', 'Champhai, Mizoram', ['Champhai', 'Champhai valley'], /champhai/i),
  t('town-reiek', 'Reiek, Mizoram', ['Reiek', 'Reiek peak Mizoram'], /reiek/i),
  t('town-haflong', 'Haflong, Assam', ['Haflong', 'Haflong lake'], /haflong/i),
  t('town-unakoti', 'Unakoti rock carvings, Tripura', ['Unakoti', 'Unakoti rock carvings'], /unakoti/i),
  t('town-jowai', 'Sunset at Ladthlaboh, Jowai', ['Jowai', 'Jowai Meghalaya'], /jowai/i),
  t('town-tura', 'Tura, Garo Hills', ['Tura Meghalaya', 'Tura town Garo Hills'], /tura/i),
  t('town-williamnagar', 'Simsang festival, Williamnagar', ['Williamnagar', 'Simsang river Williamnagar'], /williamnagar|simsang/i),
  t('town-baghmara', 'Baghmara, Garo Hills', ['Baghmara Meghalaya', 'Baghmara'], /baghmara/i),
  t('town-bomdila', 'Bomdila Monastery', ['Bomdila', 'Bomdila monastery'], /bomdila/i),
  // ── Replacements for the "Voyage by XTSY" photos, which are not the owner's own ─────────
  t('vx-dawki', 'Umngot river at Dawki', ['Umngot river Dawki', 'Dawki river boat', 'Umngot river'], /umngot|dawki/i),
  t('vx-umiam', 'Umiam Lake', ['Umiam Lake', 'Umiam lake Barapani'], /umiam|barapani/i),
  t('vx-nohkalikai', 'Nohkalikai Falls', ['Nohkalikai Falls', 'Nohkalikai'], /nohkalikai/i),
  t('vx-mawlynnong', 'Mawlynnong village', ['Mawlynnong', 'Mawlynnong village'], /mawlynnong/i),
  t('vx-mawsmai', 'Mawsmai Cave', ['Mawsmai cave', 'Mawsmai'], /mawsmai/i),
  t('vx-root-bridge', 'Double-decker living root bridge, Nongriat', ['Double decker living root bridge', 'Nongriat root bridge', 'Living root bridge Meghalaya'], /root bridge|nongriat/i),
  t('vx-rainbow-falls', 'Rainbow Falls, Nongriat', ['Rainbow Falls Nongriat', 'Rainbow falls Meghalaya'], /rainbow/i),
  t('vx-laitlum', 'Laitlum Canyons', ['Laitlum', 'Laitlum canyon'], /laitlum/i),
  t('vx-elephant', 'Elephant Falls, Shillong', ['Elephant Falls Shillong', 'Elephant Falls Meghalaya'], /elephant fall/i),
  t('vx-krang-suri', 'Krang Suri Falls', ['Krang Suri', 'Krang Shuri waterfall'], /krang/i),
  t('vx-seven-sisters', 'Seven Sisters Falls, Mawsmai', ['Seven Sisters Falls Meghalaya', 'Nohsngithiang Falls'], /seven sister|nohsngithiang/i),
  t('vx-khasi-hills', 'Mawphanlur lakes, West Khasi Hills', ['Khasi Hills landscape', 'East Khasi Hills', 'Meghalaya hills'], /khasi|meghalaya/i),
  t('vx-tawang-monastery', 'Tawang Monastery', ['Tawang Monastery', 'Tawang Gompa'], /tawang/i),
  t('vx-bumla', 'Bum La Pass, Arunachal Pradesh', ['Bum La Pass', 'Bumla pass'], /bum ?la/i),
  t('vx-kohima', 'Kohima, Nagaland', ['Kohima city', 'Kohima'], /kohima/i),
  t('vx-kanchenjunga', 'Kanchenjunga from Sikkim', ['Kanchenjunga from Pelling', 'Kangchenjunga Sikkim'], /kan[cg]h?enjunga|pelling/i),
  // ── Activities and events named in guide headings ──────────────────────
  t('act-kayaking-meghalaya', 'Kayaking', ['Kayaking Umiam', 'Kayaking Meghalaya', 'Kayaking river India', 'Kayakers on a lake'], /kayak/i, ['kayaking river india']),
  t('act-zip-lining-meghalaya', 'Zip-lining', ['Zip line Meghalaya', 'Zipline India', 'Zip-line canopy', 'Zip lining'], /zip ?-?lin/i, ['zipline forest']),
  t('act-birdwatching-meghalaya', 'Black-crested bulbul in the Garo Hills, Meghalaya', ['Birds of Meghalaya', 'Bird Meghalaya'], /meghalaya/i),
  t('act-cherry-blossom-shillong', 'Cherry blossom in Shillong', ['Cherry blossom Shillong', 'Shillong cherry blossom festival'], /cherry/i),
  t('act-backpacking-india', 'Riverside ghats, India', ['Backpacker India', 'Backpackers India travel'], /backpack/i, ['backpacker india travel', 'backpacking india']),
];
