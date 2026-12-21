/**
 * Meghalaya month by month: one source for the best-time guide and the twelve
 * /guides/meghalaya-in-<month> pages, so festival months can't drift between them.
 *
 * Festival months (checked 11 Dec 2026): Shad Suk Mynsiem, April (Shillong); Behdienkhlam,
 * July (Jowai); Ka Pomblang Nongkrem, October–November (Smit); Wangala, November (Garo Hills);
 * Shillong Cherry Blossom Festival, November (2026 edition: 20–21 November, Bhoirymbong).
 * Temperatures are typical Shillong ranges, not forecasts.
 */
export interface MeghalayaMonth {
  weather: string;
  highlights: string[];
  tip: string;
  /** One-word verdict for the month-by-month table. */
  verdict: 'Best' | 'Good' | 'Monsoon' | 'Mixed';
}

export const MEGHALAYA_MONTHS: Record<string, MeghalayaMonth> = {
  january: { verdict: 'Best', weather: 'Cold (5-15°C), dry, clear skies', highlights: ['Umngot River at Dawki at its clearest', 'Clear mountain views', 'Low crowds after New Year', 'Cold, clear sunrises at Nongjrong'], tip: 'Pack warm layers, thermals and a good jacket; nights are cold.' },
  february: { verdict: 'Best', weather: 'Cold to pleasant (7-18°C), dry', highlights: ['Clear skies for trekking', 'Clear water at Dawki', 'Root bridge treks in dry weather', 'Quiet weekdays at the big viewpoints'], tip: 'Mild days and cold nights: good for outdoor plans.' },
  march: { verdict: 'Good', weather: 'Pleasant (10-22°C), spring begins', highlights: ['Spring blooms on the hills', 'Comfortable trekking weather', 'Dawki water still clear early in the month', 'Fewer crowds than winter'], tip: 'Good month for photography; carry a light jacket.' },
  april: { verdict: 'Good', weather: 'Warm (15-25°C), occasional showers', highlights: ['Shad Suk Mynsiem, the Khasi spring dance festival in Shillong', 'Lush green landscapes', 'Waterfalls start to fill', 'Good for most activities'], tip: 'Light rain jacket recommended.' },
  may: { verdict: 'Mixed', weather: 'Warm (18-25°C), pre-monsoon showers', highlights: ['Green landscapes', 'Good waterfall flow', 'Summer-holiday crowds', 'Last window before the monsoon'], tip: 'Book stays early: the summer rush begins.' },
  june: { verdict: 'Monsoon', weather: 'Warm (18-24°C), monsoon begins', highlights: ['Dramatic monsoon landscapes', 'Waterfalls at full power', 'Lush green everywhere', 'Lower stay rates'], tip: 'Carry waterproof gear; roads can be slippery and slow.' },
  july: { verdict: 'Monsoon', weather: 'Warm (18-23°C), heavy rainfall', highlights: ['Behdienkhlam festival in Jowai', 'Cherrapunji at its wettest', 'Nohkalikai Falls at full flow', 'Misty mountain drives'], tip: 'Heavy rain expected: keep the itinerary flexible.' },
  august: { verdict: 'Monsoon', weather: 'Warm (18-23°C), heavy rain continues', highlights: ['Monsoon photography', 'Waterfalls still at full flow', 'Budget-friendly rates', 'Fewer tourists'], tip: 'Good for budget travellers; expect rain delays.' },
  september: { verdict: 'Mixed', weather: 'Pleasant (17-23°C), rain easing', highlights: ['Monsoon receding', 'Green landscapes remain', 'Waterfalls still flowing', 'Crowd-free exploration'], tip: 'Transition month: rain decreasing, landscapes still green.' },
  october: { verdict: 'Best', weather: 'Pleasant (13-22°C), post-monsoon', highlights: ['Perfect trekking weather', 'Clear skies return', 'Waterfalls still strong after the rains', 'Ka Pomblang Nongkrem at Smit (October–November)'], tip: 'One of the best months: book stays ahead for the Puja holidays.' },
  november: { verdict: 'Best', weather: 'Cool (8-18°C), dry', highlights: ['Shillong Cherry Blossom Festival', 'Wangala festival in the Garo Hills', 'Excellent visibility', 'Comfortable trekking'], tip: 'Peak season: book 2-3 weeks in advance.' },
  december: { verdict: 'Best', weather: 'Cold (4-14°C), dry, clear', highlights: ['Christmas celebrations in Shillong', 'New Year parties', 'Clear winter skies', 'Bonfire nights at XTSY'], tip: 'Shillong celebrates Christmas in a big way: book early.' },
};

export const MONTH_ORDER = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'] as const;

/** "Best time for…" answers, shown on the best-time guide. */
export const BEST_TIME_FOR: { activity: string; months: string; why: string }[] = [
  { activity: 'Clear water and boating at Dawki', months: 'November to March', why: 'The Umngot River runs clear in the dry months; after rain it turns murky and boating can stop.' },
  { activity: 'Waterfalls at full flow', months: 'June to September', why: 'Nohkalikai, Seven Sisters and Elephant Falls are fullest in the monsoon; some thin out by February.' },
  { activity: 'Living root bridge treks', months: 'October to April', why: 'Dry steps and cooler air on the 3,000-plus steps down to Nongriat.' },
  { activity: 'Sunrise at Nongjrong and Laitlum', months: 'October to February', why: 'Clear winter mornings give the best chance of a sea of clouds; monsoon mornings are often fogged in.' },
  { activity: 'Shillong Cherry Blossom Festival', months: 'November', why: 'The cherry trees flower in autumn; the 2026 festival ran on 20–21 November.' },
  { activity: 'Christmas and New Year in Shillong', months: 'Mid-December to 1 January', why: 'Churches, lights and carols across the city; stays fill fast.' },
  { activity: 'Lowest prices and fewest crowds', months: 'June to August', why: 'Monsoon is the off season; plan for rain, landslide delays and slower drives.' },
];
