// Countries and restaurants Rima has visited. This one file drives the
// globe, the country maps, the restaurant cards and the "Places" stamps.
//
// PLACEHOLDER DATA: restaurant names, menus, prices and ratings below are
// examples. Replace them with Rima's real visits.
//
// id       → ISO 3166-1 numeric code (how the world map identifies countries)
// slug     → the country's page address, e.g. #/places/ghana
// center   → [longitude, latitude] where the country pin sits on the globe
// coords   → [longitude, latitude] of each restaurant
// currency → shown before every menu price
// short     → optional shorter label for the globe
// labelSide → optional 'left' to flip the globe label when pins crowd together

const img = (name) => `/images/${name}.jpg`;

export const countries = [
  {
    id: '288',
    name: 'Ghana',
    slug: 'ghana',
    labelSide: 'left',
    center: [-1.03, 7.95],
    currency: 'GH₵',
    visited: '2026',
    restaurants: [
      {
        id: 'palm-room',
        name: 'The Palm Room',
        city: 'Accra',
        coords: [-0.19, 5.6],
        cuisine: 'Modern Ghanaian',
        rating: 4.8,
        priceLevel: 3,
        spend: 260,
        visitedOn: 'Aug 2026',
        image: img('thai-spread'),
        note: 'The jollof here is smoky in a way that ruins every other jollof for a week. Book the terrace at sunset.',
        menu: [
          { name: 'Smoky party jollof, grilled chicken', price: 145, must: true },
          { name: 'Kelewele with roasted groundnuts', price: 55 },
          { name: 'Grilled tilapia, banku & pepper', price: 210 },
          { name: 'Sobolo spritz', price: 45 },
        ],
      },
      {
        id: 'ashanti-table',
        name: 'Ashanti Table',
        city: 'Kumasi',
        coords: [-1.62, 6.69],
        cuisine: 'Ghanaian home cooking',
        rating: 4.6,
        priceLevel: 2,
        spend: 140,
        visitedOn: 'Aug 2026',
        image: img('meatballs'),
        note: 'Feels like eating in someone’s auntie’s kitchen, in the best way. The light soup is worth the drive alone.',
        menu: [
          { name: 'Fufu with goat light soup', price: 95, must: true },
          { name: 'Waakye bowl, shito & egg', price: 70 },
          { name: 'Palm nut soup with snails', price: 120 },
          { name: 'Fresh coconut', price: 20 },
        ],
      },
      {
        id: 'castle-view',
        name: 'Castle View Seafood',
        city: 'Cape Coast',
        coords: [-1.25, 5.11],
        cuisine: 'Coastal seafood',
        rating: 4.4,
        priceLevel: 3,
        spend: 300,
        visitedOn: 'Sep 2026',
        image: img('grill-platter'),
        note: 'Ocean breeze, plastic chairs, perfect lobster. Bring cash and patience.',
        menu: [
          { name: 'Charcoal-grilled lobster', price: 380, must: true },
          { name: 'Shrimp & red red', price: 160 },
          { name: 'Fried yam with shito', price: 50 },
        ],
      },
    ],
  },
  {
    id: '566',
    name: 'Nigeria',
    slug: 'nigeria',
    center: [8.0, 9.4],
    currency: '₦',
    visited: '2025',
    restaurants: [
      {
        id: 'island-pepper',
        name: 'Island Pepper',
        city: 'Lagos',
        coords: [3.42, 6.45],
        cuisine: 'Nigerian contemporary',
        rating: 4.7,
        priceLevel: 3,
        spend: 35000,
        visitedOn: 'Dec 2025',
        image: img('grill-platter'),
        note: 'The suya board is a whole event. Loud room, great playlist, order more than you think.',
        menu: [
          { name: 'Suya tasting board', price: 18500, must: true },
          { name: 'Ofada rice & ayamase', price: 14000 },
          { name: 'Peppered asun', price: 9500 },
          { name: 'Chapman', price: 4500 },
        ],
      },
      {
        id: 'jabi-lakeside',
        name: 'Jabi Lakeside',
        city: 'Abuja',
        coords: [7.42, 9.07],
        cuisine: 'Nigerian grill & soups',
        rating: 4.3,
        priceLevel: 2,
        spend: 25000,
        visitedOn: 'Dec 2025',
        image: img('meatballs'),
        note: 'Catfish pepper soup by the water. Spicy enough to make you reconsider your life choices.',
        menu: [
          { name: 'Catfish pepper soup', price: 16000, must: true },
          { name: 'Pounded yam & egusi', price: 12500 },
          { name: 'Small chops platter', price: 8000 },
        ],
      },
    ],
  },
  {
    id: '826',
    name: 'United Kingdom',
    slug: 'united-kingdom',
    short: 'UK',
    labelSide: 'left',
    center: [-2.0, 53.0],
    currency: '£',
    visited: '2025',
    restaurants: [
      {
        id: 'soho-supper',
        name: 'Soho Supper Rooms',
        city: 'London',
        coords: [-0.13, 51.51],
        cuisine: 'Modern European',
        rating: 4.5,
        priceLevel: 3,
        spend: 55,
        visitedOn: 'Jun 2025',
        image: img('creamy-tagliatelle'),
        note: 'Tiny, candlelit, and the pasta is rolled by hand in the window. Sit at the counter.',
        menu: [
          { name: 'Hand-rolled tagliatelle, beef shin ragù', price: 19, must: true },
          { name: 'Burrata, blood orange, chilli', price: 12 },
          { name: 'Brown butter tart', price: 9 },
        ],
      },
      {
        id: 'old-town-larder',
        name: 'The Old Town Larder',
        city: 'Edinburgh',
        coords: [-3.19, 55.95],
        cuisine: 'Scottish brunch',
        rating: 4.2,
        priceLevel: 2,
        spend: 28,
        visitedOn: 'Jul 2025',
        image: img('egg-avocado-toast'),
        note: 'Rainy-morning brunch done right. The haggis bon bons convert sceptics.',
        menu: [
          { name: 'Smoked salmon & egg on rye', price: 11 },
          { name: 'Haggis bon bons', price: 8, must: true },
          { name: 'Cranachan', price: 7 },
        ],
      },
    ],
  },
  {
    id: '250',
    name: 'France',
    slug: 'france',
    labelSide: 'left',
    center: [2.4, 46.6],
    currency: '€',
    visited: '2024',
    restaurants: [
      {
        id: 'petit-comptoir',
        name: 'Le Petit Comptoir',
        city: 'Paris',
        coords: [2.35, 48.86],
        cuisine: 'Neighbourhood bistro',
        rating: 4.6,
        priceLevel: 3,
        spend: 60,
        visitedOn: 'Apr 2024',
        image: img('french-toast'),
        note: 'Brioche French toast for breakfast, steak frites for dinner. I went twice in one day. No regrets.',
        menu: [
          { name: 'Brioche French toast, berries', price: 14, must: true },
          { name: 'Steak frites, béarnaise', price: 28 },
          { name: 'Crème brûlée', price: 9 },
          { name: 'Glass of Bordeaux', price: 11 },
        ],
      },
      {
        id: 'vieux-port',
        name: 'Vieux Port Kitchen',
        city: 'Marseille',
        coords: [5.37, 43.3],
        cuisine: 'Provençal seafood',
        rating: 4.4,
        priceLevel: 3,
        spend: 70,
        visitedOn: 'May 2024',
        image: img('shrimp-spaghetti'),
        note: 'Bouillabaisse served in two acts: broth first, then the fish. Order it a day ahead.',
        menu: [
          { name: 'Bouillabaisse for one', price: 42, must: true },
          { name: 'Panisse fries', price: 9 },
          { name: 'Tarte tropézienne', price: 10 },
        ],
      },
    ],
  },
  {
    id: '380',
    name: 'Italy',
    slug: 'italy',
    center: [12.6, 42.8],
    currency: '€',
    visited: '2024',
    restaurants: [
      {
        id: 'nonna-lucia',
        name: 'Trattoria Nonna Lucia',
        city: 'Rome',
        coords: [12.48, 41.89],
        cuisine: 'Roman trattoria',
        rating: 4.9,
        priceLevel: 2,
        spend: 35,
        visitedOn: 'Sep 2024',
        image: img('pesto-farfalle'),
        note: 'The best cacio e pepe of my life, served by a man who refused to tell me his secret.',
        menu: [
          { name: 'Cacio e pepe', price: 14, must: true },
          { name: 'Supplì al telefono', price: 6 },
          { name: 'Tiramisù', price: 8 },
        ],
      },
      {
        id: 'forno-vesuvio',
        name: 'Forno Vesuvio',
        city: 'Naples',
        coords: [14.27, 40.85],
        cuisine: 'Neapolitan pizza',
        rating: 4.7,
        priceLevel: 1,
        spend: 18,
        visitedOn: 'Sep 2024',
        image: img('bbq-pizza'),
        note: 'Ninety seconds in the oven, gone in four minutes. Queue early.',
        menu: [
          { name: 'Pizza margherita', price: 9, must: true },
          { name: 'Frittatina di pasta', price: 4 },
          { name: 'Babà al rum', price: 5 },
        ],
      },
    ],
  },
  {
    id: '784',
    name: 'United Arab Emirates',
    slug: 'united-arab-emirates',
    short: 'UAE',
    center: [54.3, 24.1],
    currency: 'AED',
    visited: '2023',
    restaurants: [
      {
        id: 'marina-ember',
        name: 'Marina Ember',
        city: 'Dubai',
        coords: [55.27, 25.2],
        cuisine: 'Levantine grill',
        rating: 4.5,
        priceLevel: 4,
        spend: 320,
        visitedOn: 'Nov 2023',
        image: img('grilled-plate'),
        note: 'Rooftop, skyline, and a mixed grill that arrives on a plank the size of a door.',
        menu: [
          { name: 'Mixed grill platter for two', price: 185, must: true },
          { name: 'Hummus with spiced lamb', price: 65 },
          { name: 'Pistachio kunafa', price: 45 },
        ],
      },
      {
        id: 'saadiyat-garden',
        name: 'Saadiyat Garden Café',
        city: 'Abu Dhabi',
        coords: [54.37, 24.47],
        cuisine: 'All-day brunch',
        rating: 4.3,
        priceLevel: 2,
        spend: 120,
        visitedOn: 'Nov 2023',
        image: img('rainbow-bowl'),
        note: 'Bright, calm, very green. The shakshuka comes bubbling in the pan.',
        menu: [
          { name: 'Shakshuka, sourdough', price: 58, must: true },
          { name: 'Rainbow grain bowl', price: 62 },
          { name: 'Saffron panna cotta', price: 40 },
        ],
      },
    ],
  },
];

export const allRestaurants = countries.flatMap((c) =>
  c.restaurants.map((r) => ({ ...r, country: c.name, countryId: c.id, currency: c.currency })),
);

export const findRestaurant = (id) => allRestaurants.find((r) => r.id === id);

export const findCountry = (id) => countries.find((c) => c.id === id);

/** Each city visited in a country, once. */
export const citiesOf = (country) => [...new Set(country.restaurants.map((r) => r.city))];

/** "GH₵ 145", "₦18,500", "£19", "AED 185" */
export const formatPrice = (currency, value) =>
  `${currency}${currency.length > 1 ? ' ' : ''}${value.toLocaleString('en')}`;

/** Ask the map section to open a country (used by the plate and place pages). */
export const openCountryOnMap = (id) => {
  window.dispatchEvent(new CustomEvent('ri:open-country', { detail: id }));
};
