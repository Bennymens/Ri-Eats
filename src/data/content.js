// Site copy lives here. Restaurant, country and menu data lives in ./world.js.
// Anything marked PLACEHOLDER should be swapped for Rima's real details.

import { allRestaurants, countries, findRestaurant } from './world';

const img = (name) => `/images/${name}.jpg`;

export const site = {
  brand: 'Ri',
  fullName: 'Rima',
  title: 'Eat with Ri',
  tagline: 'Restaurants, plates & places. One table at a time, around the world.',
  logo: '/brand/logo.png',
  portrait: '/brand/rima.jpg',
  cutout: '/brand/rima-cutout.png',
  email: 'hello@eatwithri.com', // PLACEHOLDER
  instagram: '@eatwithri', // PLACEHOLDER
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'TikTok', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'Pinterest', href: '#' },
  ],
};

export const nav = [
  { label: 'Plates', href: '#plates' },
  { label: 'Places', href: '#places' },
  { label: 'Journal', href: '#journal' },
  { label: 'Map', href: '#map' },
  { label: 'About', href: '#about' },
];

export const heroImages = [
  { src: img('pesto-farfalle'), alt: '', depth: 0.6 },
  { src: img('thai-spread'), alt: '', depth: 1.2 },
  { src: img('shrimp-spaghetti'), alt: '', depth: 0.9 },
  { src: img('panna-cotta'), alt: '', depth: 1.5 },
];

export const marqueeWords = [
  'Table for Two',
  'Window Seat',
  'Chef’s Kiss',
  'Second Dessert',
  'Now Boarding',
  'Ask for the Menu',
];

// The intro statement. Strings are words; objects are inline image pills.
export const introStatement = [
  'I',
  'fly',
  'for',
  'food.',
  'Every',
  'trip',
  'starts',
  'with',
  'a',
  'reservation',
  { src: img('grilled-plate'), alt: 'Grilled plate' },
  'and',
  'ends',
  'with',
  'a',
  'list',
  'of',
  'plates',
  'I’ll',
  'still',
  'be',
  'dreaming',
  'about',
  'years',
  'later.',
  'These',
  'are',
  'the',
  'tables',
  'worth',
  'the',
  'flight',
  { src: img('french-toast'), alt: 'French toast' },
  '—',
  'what',
  'to',
  'order,',
  'what',
  'it',
  'costs,',
  'and',
  'whether',
  'it’s',
  'worth',
  'it.',
];

// Featured plates point at restaurants in world.js, so they stay in sync with the map.
const featured = [
  { restaurant: 'palm-room', dish: 'Smoky Party Jollof', image: img('thai-spread'), color: 'var(--butter)' },
  { restaurant: 'nonna-lucia', dish: 'Cacio e Pepe', image: img('pesto-farfalle'), color: 'var(--tomato)' },
  { restaurant: 'island-pepper', dish: 'Suya Tasting Board', image: img('grill-platter'), color: 'var(--mint)' },
  { restaurant: 'petit-comptoir', dish: 'Brioche French Toast', image: img('french-toast'), color: 'var(--pink)' },
  { restaurant: 'marina-ember', dish: 'Rooftop Mixed Grill', image: img('grilled-plate'), color: 'var(--lilac)' },
];

export const featuredPlates = featured.map((f) => {
  const r = findRestaurant(f.restaurant);
  return { ...r, title: f.dish, image: f.image, color: f.color };
});

export const cravingIndex = [
  { label: 'Brunch Spots', count: 14, image: img('french-toast') },
  { label: 'Pasta Places', count: 11, image: img('creamy-tagliatelle') },
  { label: 'Fire & Grill', count: 9, image: img('grilled-plate') },
  { label: 'By the Sea', count: 7, image: img('shrimp-spaghetti') },
  { label: 'Street Food', count: 12, image: img('thai-spread') },
  { label: 'Something Sweet', count: 8, image: img('panna-cotta') },
];

const avgRating =
  allRestaurants.reduce((sum, r) => sum + r.rating, 0) / Math.max(allRestaurants.length, 1);

export const stats = [
  { value: countries.length, label: 'Countries eaten through' },
  { value: allRestaurants.length, label: 'Restaurants reviewed (so far)' },
  { value: 48, label: 'Flights, window seat every time' }, // PLACEHOLDER
  { value: avgRating, decimals: 1, suffix: '/5', label: 'Average rating I give' },
];

// Upcoming trips, laid out like a tour list. PLACEHOLDER
export const trips = [
  { date: 'JAN', year: '2027', city: 'Lisbon', country: 'Portugal', status: 'booked' },
  { date: 'MAR', year: '2027', city: 'Tokyo', country: 'Japan', status: 'recs' },
  { date: 'MAY', year: '2027', city: 'Mexico City', country: 'Mexico', status: 'recs' },
  { date: 'AUG', year: '2027', city: 'Cape Town', country: 'South Africa', status: 'dreaming' },
];

export const journal = [
  {
    title: '48 hours, 11 meals: eating my way through Lagos',
    excerpt: 'Suya at midnight, small chops at noon, and the jollof debate settled (for now).',
    image: img('grill-platter'),
    date: 'Dec 14, 2026',
    read: '7 min read',
  },
  {
    title: 'Why I always book the window seat',
    excerpt: 'Clouds, a little quiet, and planning dinner reservations at 35,000 feet.',
    image: img('kitchen-tablet'),
    date: 'Nov 30, 2026',
    read: '4 min read',
  },
  {
    title: 'How I rate a restaurant (and why price matters)',
    excerpt: 'Five stars is easy when someone else is paying. Here’s my honest scoring system.',
    image: img('breakfast-plate'),
    date: 'Nov 09, 2026',
    read: '6 min read',
  },
];

export const gallery = [
  [img('egg-avocado-toast'), img('bbq-pizza'), img('meatballs')],
  [img('pesto-farfalle'), img('thai-spread'), img('french-toast')],
  [img('creamy-tagliatelle'), img('citrus-salad'), img('rainbow-bowl')],
];

export const about = {
  heading: 'Hi, I’m Rima.',
  body: [
    'Ri to friends, and to most waiters by the second visit. I plan trips around reservations, not landmarks, and I’ve never met a menu I didn’t want to read twice.',
    'Every restaurant here is somewhere I’ve actually sat down, ordered too much and paid the bill. You get honest ratings, real prices and the one dish you shouldn’t leave without.',
  ],
};
