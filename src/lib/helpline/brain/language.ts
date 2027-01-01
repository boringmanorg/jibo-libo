/**
 * How the XTSY AI Helpline reads a message: lower case, one spelling for words that mean the same thing
 * (including common Hinglish, Hindi and Tamil words), and a spelling check against the site's own vocabulary.
 */

/** Phrases become one word before the message is split. Order matters: longer first. */
const PHRASES: [RegExp, string][] = [
  [/\bcheck(ed|ing)?[\s-]*in\b/g, 'checkin'], [/\bcheck(ed|ing)?[\s-]*out\b/g, 'checkout'],
  [/\bwi[\s-]?fi\b|\binternet\b|\bnet speed\b/g, 'wifi'], [/\bhow (much|many rupees)\b|\bcost(s|ing)?\b|\brates?\b|\btariff\b|\bcharges?\b|\bfare\b|\bpricing\b|\bprices\b/g, 'price'],
  [/\b(ladki|ladkiya|ladkiyan|ladkiyo|ladkiyon|aurat|mahila)\b/g, 'women'], [/\b(sharab|daru|daaru)\b/g, 'alcohol'], [/\bshaa?di (nahi|nhi)( hui| huyi)?\b|\bbina shaa?di\b/g, 'unmarried'],
  [/\b(bachcha|bachche|bacche|baccha|bacchon|bachchon|bachho)\b/g, 'kids'], [/\bmujhe\b|\bhume\b|\bhumein\b/g, ' '],
  [/\bkitne din\b/g, 'how many days'], [/\bpahaa?di (rasta|raasta|road)\b|\bpahaad\b/g, 'hill roads'], [/\b(rasta|raasta)\b/g, 'road'], [/\bw(a|aa)pas\b/g, 'back'], [/\b(milega|milegi|milta|milti|chahiye|batao|bataiye|sakte|sakta|sakti|karna|karne|karo|dena|padega|lagega|lagta|jaye|jaaye|aaye|aana|hui|raha|rahe)\b/g, ' '],
  [/\bkal ke liye\b/g, 'tomorrow'], [/\brehna|rahna|rukna\b/g, 'stay'], [/\bactiva\b|\bscooters?\b/g, 'scooty'], [/\bcost\b/g, 'price'],
  [/\b(kitna|kitne|kitni|kya rate|daam|paisa|paise|evlo|evvalavu|yevlo)\b/g, 'price'], [/कितना|कितने|कितनी|कीमत|दाम|எவ்வளவு|விலை/g, ' price '],
  [/\b(kamra|kamre|arai)\b|कमरा|कमरे|அறை/g, ' room '], [/\b(khana|khaana|saapadu|sapadu)\b|खाना|சாப்பாடு/g, ' food '],
  [/\b(nashta|naashta)\b|नाश्ता/g, ' breakfast '], [/\b(kahan|kaha|kidhar|enga|engae)\b|कहाँ|कहां|எங்கே/g, ' where '],
  [/\b(kab|eppo|eppodhu)\b|कब|எப்போது/g, ' when '], [/\b(kaise|kese|eppadi)\b|कैसे|எப்படி/g, ' how '],
  [/\b(raat|raate)\b|रात/g, ' night '], [/\bdin\b|दिन/g, ' day '], [/\b(log|logon|per)\b(?=\s|$)|लोग/g, ' people '],
  [/\b(gaadi|gadi)\b|गाड़ी/g, ' car '], [/\b(ghumna|ghoomna|yatra)\b|यात्रा|घूमना/g, ' tour '], [/\b(namaste|namaskar|vanakkam|khublei)\b|नमस्ते|வணக்கம்/g, ' hello '],
  [/\b(dhanyavad|shukriya|nandri)\b|धन्यवाद|நன்றி/g, ' thanks '], [/\b(aur|और)\b/g, ' and '],
  [/\bbir(i)?yanis?\b/g, 'biryani'], [/\b(ghumne|ghoomne)\b/g, 'visit'], [/\bjagah(on|e)?\b/g, 'places'], [/ரூம்/g, ' room '], [/\bstarters?\b/g, 'appetizers'], [/\bmahabs\b|\bmamallapuram\b/g, 'mahabalipuram'], [/\balappuzha\b|\balleppy\b|\ballepey\b|\balapuzha\b|\bal+ep+[ey]+\b/g, 'alleppey'], [/\bcochin\b|\bernakulam\b/g, 'kochi'],
  [/\bcalicut\b/g, 'kozhikode'], [/\bthiruvananthapuram\b/g, 'trivandrum'], [/\budhagamandalam\b|\booti\b/g, 'ooty'], [/\bkodai\b/g, 'kodaikanal'],
  [/\btiruchirappalli\b|\btiruchi\b/g, 'trichy'], [/\brameshwaram\b|\brameswar\b/g, 'rameswaram'], [/\bpuducherry\b|\bpondy\b/g, 'pondicherry'], [/\bthiruvannamalai\b/g, 'tiruvannamalai'],
  [/\bcherrapunjee\b|\bcherrapunji\b|\bcherapunji\b/g, 'sohra'], [/\bshnongpdeng\b|\bsnonpdeng\b|\bshnongpedeng\b|\bshnongpdeng\b/g, 'shnonpedeng'], [/\bneigrims\b|\bneigrihms hospital\b/g, 'neigrihms'],
  [/\bpolice bazar\b|\bpolice bazaar\b|\bpb\b/g, 'police bazaar'], [/\broyal enfield\b|\bbullet\b/g, 're bike'], [/\bmotor ?(bike|cycle)s?\b|\bmotorcycles?\b/g, 'bike'],
  [/\btab bistro\b|\bthe bistro\b|\brestaurant\b|\bcafe\b/g, 'bistro'], [/\bglass (suite|house|room)\b|\bxtsy 270\b|\bsky suite\b|\bdome\b/g, 'suite'],
  [/\bexperience by xtsy\b/g, 'suite'], [/\bhouse of xtsy\b/g, 'houseofxtsy'], [/\bnon[\s-]?veg(etarian)?\b/g, 'nonveg'], [/\bvegetarian\b|\bpure veg\b/g, 'veg'],
  [/\b(girls?|ladies|female|women'?s?)[\s-]*only\b|\bfemales?\b|\bladies\b|\bgirls?\b/g, 'women'], [/\bone day\b/g, '1 day'],
];

const NUMBERS: Record<string, string> = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', ek: '1', do: 'do', teen: '3', char: '4', paanch: '5', rendu: '2', moonu: '3', naalu: '4' };

export function normalise(text: string): string {
  let s = ` ${text.toLowerCase().replace(/[’‘`]/g, "'").normalize('NFKC')} `;
  // Latin accents only: Hindi and Tamil vowel signs stay.
  s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  for (const [from, to] of PHRASES) s = s.replace(from, to);
  return s.split(/([^\p{L}\p{M}\p{N}]+)/u).map((w) => NUMBERS[w] ?? w).join('').replace(/\s+/g, ' ').trim();
}

const STOP = new Set(('a an the in of to for and at on with my me i is are am from by or how what when where which who why do does did can could will would should shall you your we our us it its this that these those '
  + 'there here be been have has had any some please tell know want need like about near around get give show just also as if so than then them they he she hi hello hey ok okay sir madam bro dear kindly more much many very hai hain ka ki ke ko se me mein kya '
  + 'today tomorrow tonight now xtsy let make take go going into out up all not no yes i\'m don\'t vs per one').split(' '));

/** Light stemming: plurals and the commonest endings, so "boats", "boating" and "boat" meet. */
export function stem(w: string): string {
  if (w.length > 5 && w.endsWith('ies')) return `${w.slice(0, -3)}y`;
  if (w.length > 6 && w.endsWith('ing')) return w.slice(0, -3).replace(/([bdgmnprt])\1$/, '$1');
  if (w.length > 4 && /(ss|us|is)$/.test(w)) return w;
  if (w.length > 4 && w.endsWith('es') && /(sh|ch|x|ss)es$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s')) return w.slice(0, -1);
  return w;
}

export const words = (normalised: string): string[] =>
  normalised.split(/[^\p{L}\p{M}\p{N}]+/u).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);

/** Edit distance with swapped letters, stopping early once it passes `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + same);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], prev2[j - 2] + 1);
      best = Math.min(best, row[j]);
    }
    if (best > max) return max + 1;
    prev2 = prev; prev = row;
  }
  return prev[b.length];
}

/** Corrects words the site never uses to the closest one it does ("alepey" to "alleppey"). Unknown words with no close match stay. */
export function correct(normalised: string, vocabulary: Map<string, number>, known?: Set<string>): string {
  return normalised.replace(/[a-z]{4,}/g, (w) => {
    if (known?.has(w) || vocabulary.has(w) || vocabulary.has(stem(w)) || STOP.has(w)) return w;
    const max = w.length >= 8 ? 2 : 1;
    let best = w; let bestDistance = max + 1; let bestCount = 0;
    for (const [v, count] of vocabulary) {
      if (count < 2 || v[0] !== w[0] || v.length < 4 || Math.abs(v.length - w.length) > max) continue;
      const d = distance(w, v, max);
      if (d < bestDistance || (d === bestDistance && count > bestCount)) { best = v; bestDistance = d; bestCount = count; }
    }
    return bestDistance <= max ? best : w;
  });
}
