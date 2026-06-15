import { Property, AppNotification } from './types';

export const mockProperties: Property[] = [
  // --- US CITIES ---
  {
    id: 'prop-us-1',
    title: 'Manhattan Sky Loft',
    type: 'Appartment',
    price: 950000,
    rating: 5,
    address: '350 5th Ave, New York, NY 10118',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Michael Davis',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      role: 'Premier Consultant',
      phone: '+1 (212) 555-0199'
    },
    description: 'Breathtaking highrise sky loft in the absolute heart of New York with gorgeous panoramic views, floor-to-ceiling windows, and luxury smart automation.',
    beds: 2,
    baths: 2,
    sqft: 1450,
    isPopular: true
  },
  {
    id: 'prop-us-2',
    title: 'Hollywood Hills Villa',
    type: 'Villa',
    price: 1250000,
    rating: 5,
    address: '458 Sunset Plaza Dr, Los Angeles, CA 90069',
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Melissa Thorne',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'Elite Agent',
      phone: '+1 (310) 555-0177'
    },
    description: 'One of West Hollywood\'s finest architectural achievements. Featuring dramatic cantilevers, a private swimming pool overlooking the LA skyline, and chefs kitchens.',
    beds: 5,
    baths: 6,
    sqft: 5200,
    isPopular: true
  },
  {
    id: 'prop-us-3',
    title: 'North Shore Lakeside Trust',
    type: 'Home',
    price: 4500.99,
    pricePeriod: 'Total Price',
    rating: 4,
    address: '30 N Wabash Ave, Chicago, IL 60611',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Antonelli brain',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      role: 'Property Owner',
      phone: '+1 (312) 555-0182'
    },
    description: 'A cozy traditional estate close to prestigous Chicago gardens, offering generous living spaces, fireplace, and lovely outdoor lounge patio.',
    beds: 4,
    baths: 3.5,
    sqft: 3200,
    isPopular: true
  },
  {
    id: 'prop-us-4',
    title: 'Houston Space Country Club',
    type: 'Home',
    price: 380000,
    rating: 4,
    address: '2410 Westheimer Rd, Houston, TX 77098',
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      role: 'Senior Partner',
      phone: '+1 (713) 555-0144'
    },
    description: 'Beautiful brick home perfect for families. Features a spectacular open concept kitchen, expansive manicured backyard, and proximity to Houston River.',
    beds: 3,
    baths: 2.5,
    sqft: 2400,
    isPopular: false
  },
  {
    id: 'prop-us-5',
    title: 'Desert Oasis Haven',
    type: 'Villa',
    price: 420000,
    rating: 4,
    address: '1000 N Central Ave, Phoenix, AZ 85004',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Cody Miller',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'Phoenix Consultant',
      phone: '+1 (602) 555-0102'
    },
    description: 'This desert architect masterpiece is situated perfectly in Phoenix, offering sleek lines, an eco-friendly solar layout, and a gorgeous outdoor fireplace lounge.',
    beds: 4,
    baths: 4,
    sqft: 3100,
    isPopular: false
  },
  {
    id: 'prop-us-6',
    title: 'Historic Rittenhouse Manor',
    type: 'Home',
    price: 310000,
    rating: 4,
    address: '210 W Rittenhouse Square, Philadelphia, PA 19103',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Amanda Brooks',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'Regional Manager',
      phone: '+1 (215) 555-0115'
    },
    description: 'Classic redbrick Philadelphia townhouse completely modernized with a high-end chef kitchen, historic structural accents, and beautiful private patio.',
    beds: 3,
    baths: 2,
    sqft: 1950,
    isPopular: false
  },
  {
    id: 'prop-us-7',
    title: 'Riverside Ranch Estate',
    type: 'Home',
    price: 490000,
    rating: 4,
    address: '111 River Walk, San Antonio, TX 78205',
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Hector Gomez',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'San Antonio Real Estate',
      phone: '+1 (210) 555-0210'
    },
    description: 'Stunning modern ranch house in gorgeous San Antonio with immediate access to nature walkways, high ceilings, and beautiful brick finishings.',
    beds: 4,
    baths: 3.5,
    sqft: 2900,
    isPopular: false
  },
  {
    id: 'prop-us-8',
    title: 'La Jolla Riviera Villa',
    type: 'Villa',
    price: 1590000,
    rating: 5,
    address: '1200 Prospect St, San Diego, CA 92037',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Melissa Thorne',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'La Jolla Specialist',
      phone: '+1 (619) 555-0188'
    },
    description: 'Ultra-luxurious beachside villa in beautiful San Diego. Includes state-of-the-art oceanfront decking, infinity pool, and customized structural carpentry.',
    beds: 5,
    baths: 5.5,
    sqft: 4800,
    isPopular: true
  },
  {
    id: 'prop-us-9',
    title: 'Prestige Dallas Meadows House',
    type: 'Home',
    price: 510000,
    rating: 4,
    address: '8100 Preston Rd, Dallas, TX 75225',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      role: 'Senior Partner',
      phone: '+1 (214) 555-0140'
    },
    description: 'Luxury modern meadow estate in high-prestige Dallas area. Expansive glass frontage, grand columns, and exceptional open master suites.',
    beds: 4,
    baths: 4,
    sqft: 3600,
    isPopular: false
  },
  {
    id: 'prop-us-10',
    title: 'Silicon Valley Smart Estate',
    type: 'Villa',
    price: 1150000,
    rating: 5,
    address: '150 Almaden Blvd, San Jose, CA 95113',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Cody Miller',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'Tech Area Expert',
      phone: '+1 (408) 555-0150'
    },
    description: 'Smart tech-enabled architectural villa located in San Jose. State of the art automated systems, media theater, solar charging, and streamlined minimalist design.',
    beds: 5,
    baths: 5,
    sqft: 4500,
    isPopular: false
  },
  {
    id: 'prop-us-11',
    title: 'Austin Hills Modern Cottage',
    type: 'Home',
    price: 620000,
    rating: 4,
    address: '100 Congress Ave, Austin, TX 78701',
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Hector Gomez',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'Austin Representative',
      phone: '+1 (512) 555-0112'
    },
    description: 'Beautiful contemporary cottage home in vibrant Austin. Highlights include a stunning rustic deck, modern custom details, and premium workspace layout.',
    beds: 3,
    baths: 2.5,
    sqft: 2200,
    isPopular: false
  },
  {
    id: 'prop-us-12',
    title: 'Riverfront Florida Condo',
    type: 'Appartment',
    price: 280050,
    rating: 4,
    address: '245 Riverside Ave, Jacksonville, FL 32202',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Roberto Carlos',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'condo representative',
      phone: '+1 (904) 555-0105'
    },
    description: 'Beautifully finished modern waterfront condo overlooking the St. Johns River in Jacksonville. Full pool access, fitness suite, and high ceilings.',
    beds: 2,
    baths: 2,
    sqft: 1300,
    isPopular: false
  },
  {
    id: 'prop-us-13',
    title: 'Victorian Nob Hill Classic',
    type: 'Home',
    price: 1350000,
    rating: 5,
    address: '600 Montgomery St, San Francisco, CA 94111',
    images: [
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Melissa Thorne',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'Bay Area Specialist',
      phone: '+1 (415) 555-0165'
    },
    description: 'Breathtaking fully restored classic Victorian home in San Francisco. Gorgeous structural arches, dual patios, and custom-styled modern fireplace system.',
    beds: 4,
    baths: 3.5,
    sqft: 3400,
    isPopular: true
  },
  {
    id: 'prop-us-14',
    title: 'Emerald Lake Luxury House',
    type: 'Villa',
    price: 890000,
    rating: 5,
    address: '1000 1st Ave, Seattle, WA 98104',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Cody Miller',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'Seattle Agent',
      phone: '+1 (206) 555-0310'
    },
    description: 'Immersive lakefront modern villa in Seattle, built to take full advantage of mountain backdrops. Featuring extensive glass assemblies and pristine wood details.',
    beds: 4,
    baths: 4,
    sqft: 4000,
    isPopular: true
  },
  {
    id: 'prop-us-15',
    title: 'Miami Ocean Bay Apartment',
    type: 'Appartment',
    price: 320000,
    rating: 5,
    address: '150 Ocean Dr, Miami, FL 33139',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Roberto Carlos',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'Miami Agent',
      phone: '+1 (305) 555-0121'
    },
    description: 'Breathtaking ocean views wait for you in this fully furnished premium luxury condo. Fully remodeled, with direct beach access, floor-to-ceiling windows, and private gym membership.',
    beds: 2,
    baths: 2,
    sqft: 1200,
    isPopular: false
  },

  // --- ENGLAND CITIES ---
  {
    id: 'prop-en-1',
    title: 'Belgravia Regency Apartment',
    type: 'Appartment',
    price: 2100000,
    rating: 5,
    address: 'Belgrave Square, London SW1X 8QB, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Alastair Vance',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      role: 'London Estate Master',
      phone: '+44 20 7946 0192'
    },
    description: 'A regal and completely magnificent Belgravia residence in central London. Exceptional scaling, state-of-the-art classical finishes, private lift, and 24-hour concierge.',
    beds: 3,
    baths: 3.5,
    sqft: 2850,
    isPopular: true
  },
  {
    id: 'prop-en-2',
    title: 'Deansgate Skyline Loft',
    type: 'Appartment',
    price: 350000,
    rating: 4,
    address: 'Deansgate Quay, Manchester M3 4LA, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Oliver Croft',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      role: 'Manchester Hub Consultant',
      phone: '+44 161 496 0233'
    },
    description: 'Stylishly designed industrial loft apartment on Manchester\'s historic canalside. Includes raw exposed brickwork walls, custom iron arches, and a stunning roof terracing.',
    beds: 2,
    baths: 2,
    sqft: 1150,
    isPopular: true
  },
  {
    id: 'prop-en-3',
    title: 'Edgbaston High-Tech Barn',
    type: 'Home',
    price: 410000,
    rating: 4,
    address: 'Edgbaston Park Rd, Birmingham B15 2RT, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Clara Harrison',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'Midlands Senior Broker',
      phone: '+44 121 496 0885'
    },
    description: 'This splendidly modernized Edgbaston home in Birmingham centers a vast double-height lounge area, solar power roof system, and large landscaped front lawn.',
    beds: 4,
    baths: 3,
    sqft: 2600,
    isPopular: false
  },
  {
    id: 'prop-en-4',
    title: 'Albert Dock Waterfront Flat',
    type: 'Appartment',
    price: 280000,
    rating: 4,
    address: 'Albert Dock, Liverpool L3 4AD, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Oliver Croft',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      role: 'Liverpool Branch head',
      phone: '+44 151 496 0774'
    },
    description: 'Lovely harborfront dockside apartment in iconic Liverpool docks, capturing spectacular sea breezes. Restored masonry, high timber columns, and fully modern bathroom styling.',
    beds: 2,
    baths: 1,
    sqft: 980,
    isPopular: false
  },
  {
    id: 'prop-en-5',
    title: 'Suburban Garden Estate',
    type: 'Home',
    price: 330000,
    rating: 4,
    address: 'Otley Rd, Leeds LS16 6QY, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Alastair Vance',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      role: 'Leeds Area Specialist',
      phone: '+44 113 496 0883'
    },
    description: 'Charming Leeds garden house styled meticulously in beautiful Yorkshire slate. Offers lovely fireside living room, spacious dining, and stunning private orchard.',
    beds: 3,
    baths: 2,
    sqft: 1750,
    isPopular: false
  },
  {
    id: 'prop-en-6',
    title: 'Harbour Heights Loft',
    type: 'Appartment',
    price: 450000,
    rating: 5,
    address: 'Hotwell Rd, Bristol BS8 4RU, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Clara Harrison',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'West Country Senior Partner',
      phone: '+44 117 496 0199'
    },
    description: 'Impeccable waterside duplex in Bristol with magnificent views of the Clifton Suspension Bridge. Generous high deck, modern kitchen island, and high-contrast styling.',
    beds: 2,
    baths: 2.5,
    sqft: 1400,
    isPopular: false
  },
  {
    id: 'prop-en-7',
    title: 'Moor Edge Peak Lodge',
    type: 'Home',
    price: 390000,
    rating: 4,
    address: 'Ecclesall Rd, Sheffield S11 8PX, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Oliver Croft',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      role: 'Sheffield Partner',
      phone: '+44 114 496 0122'
    },
    description: 'Lovely cottage retreat situated right on the peak boundaries of beautiful Sheffield moorland. Features exquisite stonemasonry, rustic wood interiors, and modern plumbing.',
    beds: 3,
    baths: 2,
    sqft: 1800,
    isPopular: false
  },
  {
    id: 'prop-en-8',
    title: 'Sherwood Forest Country Villa',
    type: 'Villa',
    price: 480000,
    rating: 4,
    address: 'Mansfield Rd, Nottingham NG5 2FP, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Clara Harrison',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'Nottingham senior agent',
      phone: '+44 115 496 0411'
    },
    description: 'Outstanding architecturally-styled contemporary countryside retreat in Nottingham. Grand woodland patio terrace, indoor heated wellness floor, and elegant landscaping.',
    beds: 4,
    baths: 4,
    sqft: 2950,
    isPopular: false
  },
  {
    id: 'prop-en-9',
    title: 'Leicester City Central Flat',
    type: 'Appartment',
    price: 240000,
    rating: 4,
    address: 'Belvoir St, Leicester LE1 6SL, United Kingdom',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      name: 'Alastair Vance',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      role: 'Leicester Consultant',
      phone: '+44 116 496 0524'
    },
    description: 'Perfectly styled modern town center apartment. Featuring immediate proximity to Leicester parks and cafes, custom cabinetry, smart climate control, and high brightness.',
    beds: 2,
    baths: 1,
    sqft: 850,
    isPopular: false
  }
];

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Hot deals in your area!',
    message: 'Check out premium New York skyline suites and central London apartments available on premium lease today.',
    type: 'deal',
    timestamp: '2 mins ago'
  },
  {
    id: 'notif-2',
    title: 'New Listing available',
    message: 'A brand new villa has just been registered in Los Angeles Sunset Hills.',
    type: 'sold',
    timestamp: '1 hour ago'
  },
  {
    id: 'notif-3',
    title: 'Highest rating reviews',
    message: 'Properties in Chicago and Manchester have been highly rated by luxury renters.',
    type: 'rating',
    timestamp: '5 hours ago'
  },
  {
    id: 'notif-4',
    title: 'Livit is now global!',
    message: 'Now completely searching listings in 15 US metropolitan cities and 9 England metropolitan cities.',
    type: 'dream',
    timestamp: '1 day ago'
  }
];
