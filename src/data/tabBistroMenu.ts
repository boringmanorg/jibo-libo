/**
 * TAB Bistro by XTSY — official menu (Flavour. Food. Fusion.), effective 1 January 2027.
 *
 * Source of truth: the current printed menu. Item order follows the printed card so the two can
 * be checked line by line. `name` is the full dish name used on its own by Google, AI assistants
 * and the helpline; `label` is the shorter wording printed under the category heading.
 *
 * These prices are served to Google as schema.org Offer data via tabBistroSchema.ts, so a stale
 * figure here becomes a wrong price in search results. Update this file whenever the printed menu
 * changes, and nowhere else. No GST is added to any price.
 */
export type Diet = 'veg' | 'egg' | 'non-veg';
/** When the kitchen serves a section: breakfast window, both windows, or the evening window. */
export type Serving = 'morning' | 'all-day' | 'evening';

export interface MenuItem {
  name: string;
  price: string;
  diet: Diet;
  /** Wording on the printed menu when it is shorter than the full name. */
  label?: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
  /** Serving notes printed under this category. */
  note?: string;
}

export interface MenuSection {
  id: string;
  label: string;
  serving: Serving;
  categories: MenuCategory[];
  /** Printed beside the section's serving time. */
  note?: string;
}

const item = (diet: Diet) => (name: string, rupees: number, label?: string): MenuItem => ({ name, price: `₹${rupees}`, diet, ...(label ? { label } : {}) });
const veg = item('veg');
const egg = item('egg');
const non = item('non-veg');

export const menuSections: MenuSection[] = [
  {
    id: 'breakfast', label: 'Breakfast', serving: 'morning',
    categories: [
      { title: 'Indian', items: [veg('North Indian Poha', 140), veg('Aloo Stuffed Paratha', 150), veg('Puri Sabji (3 pcs)', 160), veg('Paneer Stuffed Paratha', 180), veg('Cheese Aloo Stuffed Paratha', 190)] },
      { title: 'Dosa', items: [veg('Masala Dosa', 180), egg('Egg Dosa', 180), veg('Ghee Dosa', 200)] },
      { title: 'Eggs', items: [egg('Plain Omelette', 120), egg('Masala Omelette', 150), egg('Bread Omelette', 160), egg('Cheese Omelette', 170), egg('Mushroom & Cheese Omelette', 190)] },
      { title: 'Toast (2 pcs)', items: [veg('Butter Toast', 90), veg('Chilli Cheese Toast', 150)] },
    ],
  },
  {
    id: 'sandwiches', label: 'Sandwiches', serving: 'morning', note: 'Breakfast only.',
    categories: [
      { title: 'Sandwiches', items: [veg('Veg & Cheese Sandwich', 150, 'Veg & Cheese'), egg('Egg & Cheese Sandwich', 170, 'Egg & Cheese'), veg('Masala Paneer Sandwich', 180, 'Masala Paneer'), non('Chicken & Cheese Sandwich', 200, 'Chicken & Cheese')] },
    ],
  },
  {
    id: 'maggi', label: 'Maggi', serving: 'morning', note: 'Breakfast only.',
    categories: [{ title: 'Maggi', items: [egg('Egg Maggi', 120), veg('Cheese Maggi', 130), non('Chicken Maggi', 160)] }],
  },
  {
    id: 'coffee-and-shakes', label: 'Coffee & Shakes', serving: 'all-day',
    categories: [
      { title: 'Coffee & shakes', items: [veg('Espresso', 70), veg('Milk Coffee', 100), veg('Cappuccino', 120), veg('Vanilla Milkshake', 180), veg('Chocolate Milkshake', 180), veg('Cold Coffee', 200)] },
      { title: 'Tea & hot chocolate', items: [veg('Black / Red Tea', 40), veg('Milk Chai', 60), veg('Lemon Honey Tea', 80), veg('Hot Chocolate', 200)] },
      { title: 'Lime & water', items: [veg('Drinking Water, 500 ml', 12), veg('Drinking Water, 1 litre', 24), veg('Fresh Lime: sweet, salt or both', 100)] },
    ],
  },
  {
    id: 'south-indian', label: 'South Indian', serving: 'evening',
    categories: [
      { title: 'Starters', items: [non('Crispy Chicken 65', 280), non('Chicken Hot Pepper', 320)] },
      { title: 'Parotta', items: [egg('Egg Parotta Roll', 150), veg('Paneer Parotta Roll', 180), egg('2 Parotta + Egg Gravy', 180), non('Chicken Parotta Roll', 190), non('2 Parotta + Chicken Gravy', 240)] },
    ],
  },
  {
    id: 'italian-continental', label: 'Italian & Continental', serving: 'evening',
    categories: [
      { title: 'Pasta', items: [veg('Alfredo White Pasta, Veg', 320, 'Alfredo White, Veg'), veg('Arrabbiata Red Pasta, Veg', 320, 'Arrabbiata Red, Veg'), non('Alfredo White Pasta, Chicken', 340, 'Alfredo White, Chicken'), non('Arrabbiata Red Pasta, Chicken', 340, 'Arrabbiata Red, Chicken')] },
      { title: 'French fries', items: [veg('Salted French Fries', 160, 'Salted'), veg('Peri Peri French Fries', 190, 'Peri Peri')] },
    ],
  },
  {
    id: 'indian', label: 'Indian', serving: 'evening',
    categories: [
      { title: 'Snacks & one-plate', items: [veg('Roasted Papad (2 pcs)', 50), veg('Veg Pakoda', 180), veg('XTSY Spl. Dal Khichdi', 260)] },
      { title: 'Veg curries & dal', items: [veg('Yellow Dal Tadka', 240), veg('Mixed Vegetable Gravy', 280), veg('XTSY Spl. Dal Makhani', 280), veg('Matar Mushroom Masala', 300), veg('Kadhai Paneer', 320), veg('Paneer Butter Masala', 320), veg('Paneer Lababdar', 340)] },
      { title: 'Chicken & egg curries', items: [egg('Egg Curry', 200), egg('Egg Masala', 220), non('Chicken Curry', 280), non('Chicken Do Pyaza', 320), non('Chicken Pepper Masala', 320), non('Kadhai Chicken', 340), non('XTSY Chicken Kosha', 340)] },
      { title: 'Rice & breads', items: [veg('Tawa Roti (1 pc)', 40), veg('Butter Tawa Roti (1 pc)', 60), veg('Laccha Paratha', 60), veg('Steamed Rice', 100), veg('Jeera Rice', 140)] },
    ],
  },
  {
    id: 'biryani', label: 'Biryani', serving: 'evening', note: 'Each serves one.',
    categories: [{ title: 'Biryani', items: [veg('XTSY Veg Biryani', 260), egg('XTSY Egg Biryani', 290), non('XTSY Chicken Biryani', 340), non('XTSY Chicken 65 Biryani', 380)] }],
  },
  {
    id: 'chinese', label: 'Chinese', serving: 'evening',
    categories: [
      { title: 'Starters', items: [veg('Paneer Chilli, dry or gravy', 300), veg('Mushroom Chilli, dry or gravy', 300), veg('Hot Schezwan Mushroom, dry', 300), non('Chicken Chilli, dry or gravy', 320), non('Wings of Heaven, 6 pcs', 320), non('Drums of Heaven, 6 pcs', 340), non('Wings of Heaven, 12 pcs', 640), non('Drums of Heaven, 12 pcs', 680)] },
      { title: 'Fried rice', items: [veg('Burned Garlic Veg Fried Rice', 250, 'Burned Garlic Veg'), veg('Hot Schezwan Veg Fried Rice', 250, 'Hot Schezwan Veg'), non('Burned Garlic Chicken Fried Rice', 290, 'Burned Garlic Chicken'), non('Hot Schezwan Chicken Fried Rice', 290, 'Hot Schezwan Chicken')] },
      { title: 'Soups', items: [veg('Manchow Soup, Veg', 160, 'Manchow, Veg'), veg('Hot & Sour Soup, Veg', 160, 'Hot & Sour, Veg'), veg('Clear Soup, Veg', 160), non('Clear Soup, Non-veg', 160), non('Manchow Soup, Chicken', 190, 'Manchow, Chicken'), non('Hot & Sour Soup, Chicken', 190, 'Hot & Sour, Chicken')] },
      { title: 'Hakka noodles', items: [veg('Burned Garlic Veg Hakka Noodles', 260, 'Burned Garlic Veg'), veg('Hot Schezwan Veg Hakka Noodles', 260, 'Hot Schezwan Veg'), non('Burned Garlic Chicken Hakka Noodles', 300, 'Burned Garlic Chicken'), non('Hot Schezwan Chicken Hakka Noodles', 300, 'Hot Schezwan Chicken')] },
    ],
  },
  {
    id: 'tandoori', label: 'Tandoori', serving: 'evening', note: 'Only when the tandoor is open.',
    categories: [
      { title: 'Starters', items: [veg('Tandoori Malai Broccoli', 280), veg('Tandoori Paneer Tikka', 320), non('Tandoori Chicken Tikka', 340)] },
      { title: 'Tandoori gravies', items: [non('Chicken Butter Masala', 340), veg('Paneer Tikka Masala', 340), non('Chicken Tikka Masala', 360)] },
      { title: 'Breads', items: [veg('Tandoori Roti (1 pc)', 40), veg('Plain Naan', 50), veg('Butter Tandoori Roti (1 pc)', 50), veg('Butter Naan', 60), veg('Plain Kulcha', 60), veg('Garlic Naan', 80), veg('Onion Kulcha', 80), veg('Masala Kulcha', 100), veg('Cheese Kulcha', 140)] },
    ],
  },
  {
    id: 'desserts', label: 'Desserts', serving: 'evening',
    categories: [
      { title: 'Ice cream', items: [veg('Ice Cream of Choice, 1 scoop', 100)], note: 'Vanilla or chocolate.' },
      { title: 'Add-ons for desserts', items: [veg('Chocolate Syrup', 25), veg('Cashew / Nuts', 35)] },
    ],
  },
];

export const DIET_LABEL: Record<Diet, string> = { veg: 'Veg', egg: 'Contains egg', 'non-veg': 'Non-veg' };
export const SERVING_LABEL: Record<Serving, string> = { morning: 'Morning', 'all-day': 'All day', evening: 'Evening' };
