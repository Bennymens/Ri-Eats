// Site copy lives here. Restaurant, country and menu data lives in ./world.js.
// Anything marked PLACEHOLDER should be swapped for Rima's real details.

import { allRestaurants, countries, findRestaurant } from './world';

const img = (name) => `/images/${name}.jpg`;

export const site = {
  brand: 'Ri',
  fullName: 'Rima',
  title: 'Ri loves to explore',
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
  { restaurant: 'palm-room', slug: 'smoky-party-jollof', dish: 'Smoky Party Jollof', image: img('thai-spread'), color: 'var(--butter)' },
  { restaurant: 'nonna-lucia', slug: 'cacio-e-pepe', dish: 'Cacio e Pepe', image: img('pesto-farfalle'), color: 'var(--tomato)' },
  { restaurant: 'island-pepper', slug: 'suya-tasting-board', dish: 'Suya Tasting Board', image: img('grill-platter'), color: 'var(--mint)' },
  { restaurant: 'petit-comptoir', slug: 'brioche-french-toast', dish: 'Brioche French Toast', image: img('french-toast'), color: 'var(--pink)' },
  { restaurant: 'marina-ember', slug: 'rooftop-mixed-grill', dish: 'Rooftop Mixed Grill', image: img('grilled-plate'), color: 'var(--lilac)' },
];

export const featuredPlates = featured.map((f) => {
  const r = findRestaurant(f.restaurant);
  return { ...r, slug: f.slug, title: f.dish, image: f.image, color: f.color };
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
    slug: '48-hours-11-meals-lagos',
    title: '48 hours, 11 meals: eating my way through Lagos',
    titlePrefix: '48 hours, 11 meals: eating my way through ',
    titleAccent: 'Lagos',
    excerpt: 'Suya at midnight, small chops at noon, and the jollof debate settled (for now).',
    image: img('grill-platter'),
    secondaryImage: img('thai-spread'),
    secondaryCaption: 'Late-evening table spread in Victoria Island — smoky, sharp, and gone in ten minutes.',
    date: 'Dec 14, 2026',
    read: '7 min read',
    location: 'Lagos, Nigeria',
    tag: 'City Dispatch',
    lead: 'If you land in Lagos with a neat, color-coded itinerary, the city will politely laugh and hand you a paper plate of hot puff-puff before you even leave Victoria Island.',
    sections: [
      {
        heading: 'Midnight smoke on the corner',
        paragraphs: [
          'My first stop wasn’t a white-tablecloth dining room—it was a roadside suya stand two blocks off Adeola Odeku at 11:45 p.m. The air smelled like roasted groundnuts, woodsmoke, and yaji spice sharp enough to wake up a red-eye flight.',
          'You point at the cut you want, wait while the mallam slices it thin on a weathered board, and eat it straight out of brown kraft paper with raw red onions and tomatoes. It costs less than a London coffee and sets the standard for every grill you’ll visit the rest of the weekend.',
        ],
      },
      {
        quote: 'In Lagos, the best table isn’t the hardest reservation—it’s whichever kitchen still has firewood glowing after ten.',
      },
      {
        heading: 'The noon small-chops ritual & the jollof question',
        paragraphs: [
          'By Saturday noon we were three tables deep in Victoria Island: crispy spring rolls, peppered gizzard skewered with sweet plantain, and a pot of party jollof that tasted unmistakably of charred bottom-of-the-pot tomato base.',
          'Everyone asks who makes the best jollof, as if there’s a single trophy. There isn’t. The real answer is whichever pot was cooked low over real flame, served with fried plantain caramelized at the edges and cold Chapman in a tall glass.',
        ],
      },
      {
        heading: 'What I’d order again tomorrow',
        notes: [
          { label: 'Beef suya + extra yaji', detail: 'Best eaten standing up within five minutes of leaving the grill.' },
          { label: 'Smoky party jollof & dodo', detail: 'Ask for the slightly crisp edges from the bottom of the pot.' },
          { label: 'Peppered snail', detail: 'Fiery, garlicky, and worth ordering a second round of cold drinks.' },
        ],
      },
    ],
  },
  {
    slug: 'why-i-always-book-the-window-seat',
    title: 'Why I always book the window seat',
    titlePrefix: 'Why I always book the ',
    titleAccent: 'window seat',
    excerpt: 'Clouds, a little quiet, and planning dinner reservations at 35,000 feet.',
    image: img('kitchen-tablet'),
    secondaryImage: img('pancake-pour'),
    secondaryCaption: 'First morning back on solid ground: slow breakfast and a fresh notebook.',
    date: 'Nov 30, 2026',
    read: '4 min read',
    location: 'In Transit',
    tag: 'Travel Notes',
    lead: 'People argue passionately for the aisle—easy bathroom access, no climbing over strangers. They’re not wrong, and I still pick 14A every single time.',
    sections: [
      {
        heading: 'Two hours of uninterrupted menu reading',
        paragraphs: [
          'A window seat turns a flight into a tiny moving booth. With one shoulder against the cabin wall and no Wi-Fi pulling at your sleeves, it’s the best place in the world to actually plan where you’re going to eat when you land.',
          'I keep an offline folder of saved spots, neighborhood maps, and screenshots of handwritten specials boards. By the time the captain announces descent, I already know which bakery opens at seven and which side street has the best lunch counter.',
        ],
      },
      {
        quote: 'Every great food trip starts before landing—usually somewhere over the Atlantic with a pen and a half-finished list.',
      },
      {
        heading: 'The first meal rule',
        paragraphs: [
          'My only non-negotiable when stepping off a plane: never eat your first meal inside the hotel. Drop your bag, walk fifteen minutes in whatever direction smells like garlic or coffee, and sit wherever locals are already leaning over small tables.',
          'Jet lag fades a lot faster when there’s a warm bowl in front of you and a street corner to watch.',
        ],
      },
      {
        heading: 'My pre-landing checklist',
        notes: [
          { label: 'One anchor reservation', detail: 'Book one dinner you’re genuinely excited about; leave the rest open.' },
          { label: 'A morning bakery pin', detail: 'Jet-lagged 6:30 a.m. walks are best rewarded with warm pastry.' },
          { label: 'Cash in small notes', detail: 'The best street stalls and espresso bars rarely want a tap.' },
        ],
      },
    ],
  },
  {
    slug: 'how-i-rate-a-restaurant',
    title: 'How I rate a restaurant (and why price matters)',
    titlePrefix: 'How I rate a restaurant ',
    titleAccent: '(and why price matters)',
    excerpt: 'Five stars is easy when someone else is paying. Here’s my honest scoring system.',
    image: img('breakfast-plate'),
    secondaryImage: img('creamy-tagliatelle'),
    secondaryCaption: 'A $19 pasta that outperforms places charging triple—value is part of the flavor.',
    date: 'Nov 09, 2026',
    read: '6 min read',
    location: 'London & Beyond',
    tag: 'The Method',
    lead: 'Most restaurant reviews treat the bill like an awkward footnote. On this site, what you pay is half the story—because a great $14 plate hits differently than a merely good $140 one.',
    sections: [
      {
        heading: 'Paying my own bill changes everything',
        paragraphs: [
          'Every single place on the map is somewhere I walked in, ordered off the regular menu, and paid the check myself. No hosted tastings, no comped bottles, no chef sending out three extra courses because someone mentioned a blog.',
          'When it’s your own card on the tray, you notice immediately if the bread service felt stingy, if the pasta was under-seasoned, or if a $120 tasting menu left you wanting a slice of pizza on the walk home.',
        ],
      },
      {
        quote: 'A 4.8 for a neighborhood noodle shop means something very different than a 4.8 for a special-occasion room—and both belong on the same map.',
      },
      {
        heading: 'The four things I actually score',
        paragraphs: [
          'First is the one dish you’d cross town for. Every memorable restaurant has at least one plate that sticks in your head weeks later. Second is consistency across the table: are the sides and sauces cared for, or just the headline mains?',
          'Third is warmth—not stiff choreography, just whether the room makes you glad you came. And fourth is the bill: did the meal feel generous for what it cost?',
        ],
      },
      {
        heading: 'What the numbers mean',
        notes: [
          { label: '4.8 – 5.0 · Go out of your way', detail: 'Worth building an afternoon—or a flight—around.' },
          { label: '4.4 – 4.7 · Always a good night', detail: 'Reliable, delicious, and easy to recommend to friends.' },
          { label: 'Under 4.3 · Good if you’re nearby', detail: 'Solid neighborhood stop, just not a cross-town pilgrimage.' },
        ],
      },
    ],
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
