export interface FleetVehicle {
  id: string;
  name: string;
  capacityLabel: string;
  seats: number;
  category: 'tempo' | 'mini-bus' | 'coach';
  categoryLabel: string;
  description: string;
  suitableFor: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'rentals' | 'tours' | 'occasions';
  description: string;
  iconName:
    | 'Heart'
    | 'Car'
    | 'Briefcase'
    | 'Users'
    | 'Sun'
    | 'Home'
    | 'Compass'
    | 'PackageCheck'
    | 'Sparkles'
    | 'Bus'
    | 'Crown'
    | 'BusFront'
    | 'Truck'
    | 'Gem'
    | 'MapPin';
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  summary: string;
  suggestedTripType: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Coaches & Buses' | 'Tempo Travellers' | 'Interiors' | 'Weddings & Groups';
  image: string;
  alt: string;
  caption: string;
}

export const BUSINESS_INFO = {
  name: 'Shree Mahakali Tours And Travels',
  shortName: 'Shree Mahakali',
  tagline: 'Travel Agency · Bus Rental · Car Rental',
  address:
    '3, Shivayu Complex, Radha Swami Narayan Mandir Road, Vandematram Society, Ranip, Ahmedabad, Gujarat 382480',
  shortAddress: '3, Shivayu Complex, Vandematram Society, Ranip, Ahmedabad, Gujarat 382480',
  phoneDisplay: '+91 98256 92935',
  phoneHref: 'tel:+919825692935',
  googleRating: '4.5',
  googleReviewCount: 279,
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Shree+Mahakali+Tours+And+Travels+3+Shivayu+Complex+Ranip+Ahmedabad+Gujarat+382480',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Shree%20Mahakali%20Tours%20And%20Travels%20Shivayu%20Complex%20Ranip%20Ahmedabad%20382480&t=&z=15&ie=UTF8&iwloc=&output=embed',
  description:
    'An established Ahmedabad-based travel and transportation service provider offering bus and car rentals for tours, family trips, corporate transportation, weddings, group travel, and custom outstation journeys.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Services', href: '#services' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: '11-seater-tempo',
    name: '11 Seater Tempo Traveller',
    capacityLabel: '11 Passengers',
    seats: 11,
    category: 'tempo',
    categoryLabel: 'Tempo Traveller',
    description:
      'Compact, comfortable, and agile for close-knit family outings, airport transfers, and weekend pilgrimages or hill getaways.',
    suitableFor: ['Family Trips', 'Day Trips', 'Small Groups'],
    image: '/images/fleet-11-traveller.jpg',
    imageAlt: 'Representative 11 Seater Tempo Traveller exterior',
  },
  {
    id: '17-seater-tempo',
    name: '17 Seater Tempo Traveller',
    capacityLabel: '17 Passengers',
    seats: 17,
    category: 'tempo',
    categoryLabel: 'Tempo Traveller',
    description:
      'Generous headroom, wide aisles, and comfortable seating designed for extended family tours and mid-sized corporate teams.',
    suitableFor: ['Outstation Tours', 'Corporate Teams', 'Family Vacations'],
    image: '/images/fleet-17-traveller.jpg',
    imageAlt: 'Representative 17 Seater Tempo Traveller exterior',
  },
  {
    id: '29-seater-bus',
    name: '29 Seater Bus',
    capacityLabel: '29 Passengers',
    seats: 29,
    category: 'mini-bus',
    categoryLabel: 'Mini Bus',
    description:
      'Balanced mini-coach comfort ideal for wedding guest shuttles, school or college excursions, and regional Gujarat tours.',
    suitableFor: ['Mini Bus Rental', 'Wedding Guests', 'Group Travel'],
    image: '/images/fleet-29-bus.jpg',
    imageAlt: 'Representative 29 Seater Mini Bus exterior',
  },
  {
    id: '37-seater-bus',
    name: '37 Seater Bus',
    capacityLabel: '37 Passengers',
    seats: 37,
    category: 'mini-bus',
    categoryLabel: 'Executive Bus',
    description:
      'Spacious executive seating and luggage room suited for multi-day outstation itineraries, pilgrimage yatras, and corporate retreats.',
    suitableFor: ['Outstation Yatra', 'Corporate Events', 'Group Tours'],
    image: '/images/fleet-37-bus.jpg',
    imageAlt: 'Representative 37 Seater Executive Bus exterior',
  },
  {
    id: '49-seater-coach',
    name: '49 Seater AC Coach',
    capacityLabel: '49 Passengers',
    seats: 49,
    category: 'coach',
    categoryLabel: 'Luxury AC Coach',
    description:
      'Full-size air-conditioned highway coach crafted for long-distance comfort, smooth suspension, and large coordinated group travel.',
    suitableFor: ['Luxury Bus Rental', 'Long Tours', 'Large Conferences'],
    image: '/images/fleet-49-coach.jpg',
    imageAlt: 'Representative 49 Seater Luxury AC Coach exterior',
    featured: true,
  },
  {
    id: '56-seater-wedding-bus',
    name: '56 Seater Wedding Bus',
    capacityLabel: '56 Passengers',
    seats: 56,
    category: 'coach',
    categoryLabel: 'Wedding & Group Coach',
    description:
      'High-capacity coach built to transport large marriage parties, baraat guests, and community tours together in comfort.',
    suitableFor: ['Wedding Transportation', 'Baraat & Reception', 'Large Groups'],
    image: '/images/fleet-56-wedding.jpg',
    imageAlt: 'Representative 56 Seater Wedding Bus exterior',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'bus-rental',
    title: 'Bus Rental',
    category: 'rentals',
    description: 'Dependable buses in multiple seating capacities for local Ahmedabad and outstation travel.',
    iconName: 'Bus',
  },
  {
    id: 'luxury-bus-rental',
    title: 'Luxury Bus Rental',
    category: 'rentals',
    description: 'Air-conditioned premium coaches tailored for smooth highway journeys and VIP group comfort.',
    iconName: 'Crown',
  },
  {
    id: 'mini-bus-rental',
    title: 'Mini Bus Rental',
    category: 'rentals',
    description: 'Practical 29 and 37 seater buses suited for mid-sized delegations and family gatherings.',
    iconName: 'BusFront',
  },
  {
    id: 'tempo-traveller-rental',
    title: 'Tempo Traveller Rental',
    category: 'rentals',
    description: 'Well-maintained 11 and 17 seater Tempo Travellers for comfortable small-group road trips.',
    iconName: 'Truck',
  },
  {
    id: 'car-hire',
    title: 'Car Hire',
    category: 'rentals',
    description: 'Private chauffeured cars for business visits, airport pickups, family errands, and outstation rides.',
    iconName: 'Car',
  },
  {
    id: 'wedding-transportation',
    title: 'Wedding Transportation',
    category: 'occasions',
    description: 'Coordinated coaches, mini buses, and cars for guest transfers, baraats, and multi-venue events.',
    iconName: 'Gem',
  },
  {
    id: 'corporate-travel',
    title: 'Corporate Travel',
    category: 'occasions',
    description: 'Organized group transportation for conferences, offsites, client visits, and team outings.',
    iconName: 'Briefcase',
  },
  {
    id: 'group-travel',
    title: 'Group Travel',
    category: 'occasions',
    description: 'Travel together seamlessly with single-point coordination for large families, clubs, and communities.',
    iconName: 'Users',
  },
  {
    id: 'family-trips',
    title: 'Family Trips',
    category: 'tours',
    description: 'Spacious, relaxed vehicles where elders, children, and luggage all travel comfortably together.',
    iconName: 'Home',
  },
  {
    id: 'ahmedabad-to-dwarka',
    title: 'Ahmedabad to Dwarka Bus Services',
    category: 'tours',
    description: 'Dedicated group and family coach enquiries from Ahmedabad for Dwarka pilgrimage & Saurashtra circuits.',
    iconName: 'MapPin',
  },
  {
    id: 'tours',
    title: 'Tours',
    category: 'tours',
    description: 'Custom multi-day sightseeing and pilgrimage itineraries across Gujarat, Rajasthan, and beyond.',
    iconName: 'Compass',
  },
  {
    id: 'day-trips',
    title: 'Day Trips',
    category: 'tours',
    description: 'Same-day round trips from Ahmedabad to heritage sites, nature retreats, and nearby landmarks.',
    iconName: 'Sun',
  },
  {
    id: 'all-inclusive-packages',
    title: 'All-Inclusive Packages',
    category: 'tours',
    description: 'End-to-end planned travel packages built around your preferred dates, group size, and route.',
    iconName: 'PackageCheck',
  },
  {
    id: 'couples-trips',
    title: 'Couples Trips',
    category: 'occasions',
    description: 'Comfortable private car rentals and curated getaways for peaceful two-person travel.',
    iconName: 'Heart',
  },
  {
    id: 'honeymoons',
    title: 'Honeymoons',
    category: 'occasions',
    description: 'Thoughtfully arranged private travel and package assistance for newlyweds starting their journey.',
    iconName: 'Sparkles',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Comfortable Travel Experience',
    description:
      'Well-kept interiors, comfortable seating, and smooth ride quality designed so passengers arrive refreshed.',
  },
  {
    title: 'Multiple Vehicle Options',
    description:
      'From private cars and 11–17 seater Tempo Travellers to 29, 37, 49, and 56 seater buses for every group size.',
  },
  {
    title: 'Group Transportation Solutions',
    description:
      'Keep your entire family, wedding party, or organization travelling together on a unified schedule.',
  },
  {
    title: 'Family & Corporate Travel',
    description:
      'Adapted equally well to leisure family pilgrimages, wedding hospitality, and disciplined corporate itineraries.',
  },
  {
    title: 'Convenient Booking Enquiries',
    description:
      'Quick quote requests via our website, direct phone call, or structured WhatsApp messages with zero friction.',
  },
  {
    title: 'Customer-Focused Service',
    description:
      'Courteous drivers and cooperative staff recognized by hundreds of Ahmedabad travellers on Google Reviews.',
  },
] as const;

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dwarka',
    name: 'Dwarka',
    region: 'Saurashtra, Gujarat',
    summary:
      'Sacred coastal town of the Dwarkadhish Temple, Gomti Ghat, and Bet Dwarka—ideal for family and group pilgrimage tours from Ahmedabad.',
    suggestedTripType: 'Pilgrimage & Family Tour',
    image: '/images/dest-dwarka.jpg',
    imageAlt: 'Dwarkadhish Temple in Dwarka, Gujarat at golden hour',
  },
  {
    id: 'somnath',
    name: 'Somnath',
    region: 'Veraval Coast, Gujarat',
    summary:
      'Iconic seaside Jyotirlinga temple along the Arabian Sea, often combined with Dwarka and Gir in multi-day custom coach trips.',
    suggestedTripType: 'Spiritual & Coastal Circuit',
    image: '/images/dest-somnath.jpg',
    imageAlt: 'Somnath Temple along the Arabian Sea coast in Gujarat',
  },
  {
    id: 'statue-of-unity',
    name: 'Statue of Unity',
    region: 'Kevadia, Gujarat',
    summary:
      'World-renowned landmark along the Narmada valley—popular for same-day family excursions, school groups, and corporate day trips.',
    suggestedTripType: 'Day Trip & Group Excursion',
    image: '/images/dest-statue-of-unity.jpg',
    imageAlt: 'Statue of Unity overlooking the Narmada river valley in Gujarat',
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    region: 'Rajasthan',
    summary:
      'The City of Lakes, heritage palaces, and scenic Aravalli drives—a favourite weekend getaway and wedding destination from Ahmedabad.',
    suggestedTripType: 'Leisure, Couples & Wedding Travel',
    image: '/images/dest-udaipur.jpg',
    imageAlt: 'Lake Pichola and City Palace in Udaipur, Rajasthan',
  },
  {
    id: 'mount-abu',
    name: 'Mount Abu',
    region: 'Rajasthan',
    summary:
      'Cool hill-station retreat featuring Nakki Lake, Dilwara Temples, and mountain viewpoints just a comfortable highway drive away.',
    suggestedTripType: 'Weekend Family & Group Escape',
    image: '/images/dest-mount-abu.jpg',
    imageAlt: 'Nakki Lake and misty hills of Mount Abu, Rajasthan',
  },
  {
    id: 'diu',
    name: 'Diu',
    region: 'Coastal Union Territory',
    summary:
      'Relaxed coastal beaches, historic Portuguese-era Diu Fort, and palm-lined promenades suited for leisure group trips.',
    suggestedTripType: 'Beach & Coastal Getaway',
    image: '/images/dest-diu.jpg',
    imageAlt: 'Diu Fort overlooking the Arabian Sea coast',
  },
  {
    id: 'gir-national-park',
    name: 'Gir National Park',
    region: 'Sasan Gir, Gujarat',
    summary:
      'Natural home of the Asiatic lion—popular with families, wildlife enthusiasts, and customized Saurashtra group tours.',
    suggestedTripType: 'Wildlife & Nature Tour',
    image: '/images/dest-gir.jpg',
    imageAlt: 'Asiatic lion along a forest trail in Gir National Park, Gujarat',
  },
];

export const GOOGLE_REVIEWS = [
  {
    id: 'review-1',
    quote: 'We received very good service, the driver was also good behaviour.',
    source: 'Google Review',
    rating: 5,
  },
  {
    id: 'review-2',
    quote: 'The bus condition, drivers, and overall services are excellent.',
    source: 'Google Review',
    rating: 5,
  },
  {
    id: 'review-3',
    quote: 'Good behaviour and cooperative staff, strongly recommend.',
    source: 'Google Review',
    rating: 5,
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Highway Luxury AC Coach',
    category: 'Coaches & Buses',
    image: '/images/hero-coach.jpg',
    alt: 'Luxury AC tourist coach bus cruising along a highway',
    caption: 'Long-distance AC coach suited for comfortable outstation and group journeys.',
  },
  {
    id: 'gal-2',
    title: 'Flagship 49 Seater AC Coach',
    category: 'Coaches & Buses',
    image: '/images/fleet-49-coach.jpg',
    alt: '49 Seater luxury AC tourist coach exterior',
    caption: '49 Seater AC Coach category for corporate travel and large family tours.',
  },
  {
    id: 'gal-3',
    title: 'Executive Coach Seating & Cabin',
    category: 'Interiors',
    image: '/images/interior-coach.jpg',
    alt: 'Clean luxury AC coach interior with reclining push-back seats',
    caption: 'Plush push-back seating, overhead AC vents, and wide central aisle.',
  },
  {
    id: 'gal-4',
    title: '56 Seater Wedding & Event Bus',
    category: 'Weddings & Groups',
    image: '/images/fleet-56-wedding.jpg',
    alt: '56 Seater Wedding Bus at a heritage celebration venue',
    caption: 'High-capacity coach transportation tailored for weddings and baraat guests.',
  },
  {
    id: 'gal-5',
    title: '11 Seater Tempo Traveller',
    category: 'Tempo Travellers',
    image: '/images/fleet-11-traveller.jpg',
    alt: '11 Seater Tempo Traveller parked at a landscaped courtyard',
    caption: 'Compact and comfortable 11 Seater Tempo Traveller for family and day trips.',
  },
  {
    id: 'gal-6',
    title: '29 Seater Mini Coach',
    category: 'Coaches & Buses',
    image: '/images/fleet-29-bus.jpg',
    alt: '29 Seater Mini Coach exterior parked on a tree-lined avenue',
    caption: 'Agile 29 Seater Mini Coach suited for regional tours and wedding guest shuttles.',
  },
  {
    id: 'gal-7',
    title: '17 Seater Tempo Traveller',
    category: 'Tempo Travellers',
    image: '/images/fleet-17-traveller.jpg',
    alt: '17 Seater high-roof Tempo Traveller exterior',
    caption: '17 Seater high-roof Tempo Traveller ideal for Gujarat & Rajasthan circuits.',
  },
  {
    id: 'gal-8',
    title: 'Fleet Lineup & Dispatch Yard',
    category: 'Weddings & Groups',
    image: '/images/about-fleet.jpg',
    alt: 'Lineup of tourist buses and Tempo Travellers ready for dispatch',
    caption: 'Coordinated bus and Tempo Traveller options for groups of every size.',
  },
  {
    id: 'gal-9',
    title: '37 Seater Executive Bus',
    category: 'Coaches & Buses',
    image: '/images/fleet-37-bus.jpg',
    alt: '37 Seater AC executive tourist bus on highway',
    caption: 'Spacious 37 Seater Bus crafted for corporate offsites and multi-day tours.',
  },
];
