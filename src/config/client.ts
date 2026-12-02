// ALL client data. Generated from extracted/REPORT.md. Nothing here is invented.
// TODO items are listed in the report, section 4.

export const business = {
  name: "Damien's Plumbing",
  legalName: "Damien's Plumbing Services Pty Ltd",
  type: 'Plumber',
  phone: { display: '07 3283 5689', tel: '+61732835689' },
  phoneOther: { display: '0412 813 096', tel: '+61412813096' },
  email: 'damien@damiensplumbingservices.com.au',
  locality: 'Clontarf',
  region: 'QLD',
  postcode: '4019',
  // No street address is published, so none is shown and no map is embedded.
  areaServed: ['Brisbane', 'Moreton Bay'],
  member: 'Master Plumbers Association of Queensland',
  licensedInsured: true, // stated on their drain camera, backflow and maintenance pages (no licence number published; TODO)
  ownerYears: 35, // "the owner's extensive experience spanning over 35 years"
  sinceYear: 2005, // "Our business has thrived since 2005"
  licenceNumber: null as string | null, // TODO ask client
  abn: null as string | null, // TODO ask client
  social: {
    facebook: 'https://facebook.com/damiensplumbingservices',
    googleMaps:
      "https://www.google.com/maps/place/Damien's+Plumbing+Services/@-27.2412248,153.092895,16z/data=!3m1!4b1!4m6!3m5!1s0x6b93e5c249bc0001:0x664acdfb07d4951a!8m2!3d-27.2412248!4d153.092895!16s%2Fg%2F11pw2vjnhp",
    yellowPages:
      'https://www.yellowpages.com.au/qld/clontarf/damiens-plumbing-services-pty-ltd-15344231-listing.html',
  },
};

export const hours = [
  { days: 'Monday to Friday', time: '7:00 am to 4:00 pm' },
  { days: 'Saturday', time: '9:00 am to 12:00 pm' },
  { days: 'Sunday', time: 'Closed' },
];
export const afterHoursNote = 'After-hours emergency service for existing customers.';
// schema.org openingHours
export const openingHoursSchema = ['Mo-Fr 07:00-16:00', 'Sa 09:00-12:00'];

export const actions = {
  primary: { label: `Call ${business.phone.display}`, href: `tel:${business.phone.tel}` },
  secondary: { label: 'Request a quote', href: '/contact/' },
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Areas', href: '/service-areas/' },
  { label: 'Contact', href: '/contact/' },
];

export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string; // nav / list name
  h1: string;
  title: string; // <title> (without business name)
  meta: string;
  blurb: string; // one plain sentence for the list
  lead: string;
  photo: string; // key in photos.ts
  photo2?: string;
  facts: { heading: string; items: string[] }[];
  steps?: string[];
  faqs?: Faq[];
  oldPath: string;
};

export const services: Service[] = [
  {
    slug: 'trenchless-pipe-repairs',
    name: 'Trenchless pipe repairs',
    h1: 'Trenchless pipe repairs in Brisbane and Moreton Bay',
    title: 'Trenchless Pipe Repairs, Brisbane',
    meta: 'Cracked or leaking pipes relined from the inside, with no trench through your yard. Brisbane and Moreton Bay. Call 07 3283 5689.',
    blurb: 'Cracked or leaking underground pipes repaired from the inside, without digging up your yard.',
    lead: 'Trenchless repair, also called pipe relining, fixes damaged underground pipes without excavating your yard, driveway or floors. A resin liner goes into the damaged section and hardens into a new, seamless wall inside the old pipe.',
    photo: 'relining',
    photo2: 'pipeTrench',
    facts: [
      {
        heading: 'Signs a pipe is failing',
        items: [
          'Slow drains or recurring blockages',
          'Unpleasant odours',
          'Damp patches in the yard',
          'Unexplained rises in the water bill',
          'Gurgling sounds in the plumbing',
        ],
      },
      {
        heading: 'Where it works',
        items: [
          'Most pipe types, including PVC, clay, concrete and cast iron',
          'Homes, businesses and property managers',
          'Usually only small access points at the ends of the pipe',
        ],
      },
    ],
    steps: [
      'Drain camera inspection to find the damaged section.',
      'Thorough clean of the pipe.',
      'A flexible patch or liner coated in epoxy resin goes in.',
      'The liner cures into a tough waterproof layer.',
      'Post-repair inspection to confirm the repair.',
    ],
    faqs: [
      { q: 'How long does a trenchless repair take?', a: 'Most can be completed within a single day, depending on the length and condition of the pipe.' },
      { q: 'Does it suit every type of pipe?', a: 'It can be used on most types, including PVC, clay, concrete and cast iron. We inspect the system first to confirm the best repair method.' },
      { q: 'How long does a relined pipe last?', a: 'A professionally relined pipe can last 50 years or more when installed correctly and maintained properly.' },
      { q: 'Do you need to dig any holes?', a: 'In most cases only small access points are needed at the ends of the pipe, so disruption to the property is minimal.' },
    ],
    oldPath: '/trenchless-pipeline-patch-repairs',
  },
  {
    slug: 'drain-camera-inspections',
    name: 'Drain camera inspections',
    h1: 'Drain camera inspections in Brisbane and Moreton Bay',
    title: 'Drain Camera Inspections, Brisbane',
    meta: 'A small camera shows what is inside your drain line: blockages, leaks and damage. Brisbane and Moreton Bay. Call 07 3283 5689.',
    blurb: 'A small camera on a flexible line shows exactly what is inside your drain.',
    lead: 'We put a small, flexible camera into the drain line and watch the pictures on a monitor. It shows blockages, leaks and structural damage without digging anything up.',
    photo: 'cameraMonitor',
    photo2: 'drainInterior',
    facts: [
      {
        heading: 'What an inspection tells us',
        items: [
          'The cause of a repeat blockage: tree roots, grease or debris, or a structural fault in the line',
          'The condition of your drain lines, so damaged or corroded sections are caught before they leak',
          'What repair or maintenance is needed next: clearing, a leak repair or replacing a section',
        ],
      },
    ],
    faqs: [],
    oldPath: '/drain-camera-inspections',
  },
  {
    slug: 'leak-detection',
    name: 'Leak detection',
    h1: 'Leak detection in Brisbane and Moreton Bay',
    title: 'Leak Detection, Brisbane',
    meta: 'Hidden leaks found in walls, floors, ceilings and underground pipes, with minimal digging. Brisbane and Moreton Bay. Call 07 3283 5689.',
    blurb: 'Hidden leaks found in walls, ceilings, floors and underground pipes.',
    lead: 'We locate leaks you cannot see, in walls, ceilings, floors and underground pipes, using acoustic listening devices, thermal imaging cameras and moisture meters. That keeps cutting and digging to a minimum.',
    photo: 'leakTimber',
    photo2: 'leakHand',
    facts: [
      {
        heading: 'Signs of a hidden leak',
        items: [
          'A higher water bill you cannot explain',
          'Damp patches on walls or floors',
          'Musty odours, mould or water stains on ceilings',
          'The sound of running water with every tap off',
        ],
      },
      {
        heading: 'Who we do it for',
        items: ['Homeowners', 'Businesses and commercial properties', 'Property managers, landlords and strata-managed buildings'],
      },
    ],
    faqs: [
      { q: 'Can you find a leak without digging or damaging walls?', a: 'Yes. We use non-invasive equipment to locate leaks behind walls, under floors and underground without unnecessary damage.' },
      { q: 'How quickly can you find and fix a leak?', a: 'Most leaks can be located within a few hours. Once found, our plumbers can repair the issue on the same day in most cases.' },
      { q: 'Do you do leak detection for commercial buildings?', a: 'Yes, for commercial, industrial and strata-managed properties.' },
    ],
    oldPath: '/water-leak-detection-services',
  },
  {
    slug: 'roof-inspections-and-reports',
    name: 'Roof inspections and reports',
    h1: 'Roof inspections and reports in Brisbane and Moreton Bay',
    title: 'Roof Inspections and Reports, Brisbane',
    meta: 'Roof plumbing inspected and written up in a clear report. Tiled, metal, flat and commercial roofs. Call 07 3283 5689.',
    blurb: 'Gutters, downpipes, flashing and roof penetrations checked, then written up in a clear report.',
    lead: 'We inspect the plumbing side of your roof: gutters, downpipes, flashing and roof penetrations, plus tiles, metal sheets, ventilation and waterproofing. You get a clear, easy-to-understand report on any issues and the repairs we recommend.',
    photo: 'roofVent',
    photo2: 'downpipe',
    facts: [
      {
        heading: 'Signs to book an inspection',
        items: ['Water stains on ceilings', 'Damp patches on walls', 'Rust around gutters', 'Sagging sections, cracked tiles or moss'],
      },
      {
        heading: 'What we inspect',
        items: ['Tiled, metal, flat and commercial roofs', 'Homes, offices, warehouses and apartment complexes', 'Pre-purchase condition reports'],
      },
    ],
    faqs: [
      { q: 'How often should a roof be inspected?', a: 'We recommend a professional inspection at least once a year, or after major storms or heavy rain.' },
      { q: 'Can you fix a leak during the inspection?', a: 'If we find a small leak we can often repair it on the spot. For bigger damage we give you a detailed quote.' },
      { q: 'Are inspections suitable for buying a property?', a: 'Yes. They work as pre-purchase reports so buyers understand the condition of the roof before they commit.' },
    ],
    oldPath: '/roof-inspection-reports-services',
  },
  {
    slug: 'commercial-plumbing',
    name: 'Commercial plumbing',
    h1: 'Commercial plumbing maintenance in Brisbane and Moreton Bay',
    title: 'Commercial Plumbing, Brisbane',
    meta: 'Inspections, repairs, installations and maintenance for Brisbane and Moreton Bay businesses. Call 07 3283 5689.',
    blurb: 'Inspections, repairs, installations and maintenance for businesses and property managers.',
    lead: 'We look after plumbing for businesses, property managers, landlords and building supervisors across Brisbane and Moreton Bay, from restaurants and offices to warehouses and apartment complexes.',
    photo: 'kitchenSink',
    photo2: 'hotWaterKitchen',
    facts: [
      {
        heading: 'What we do for businesses',
        items: [
          'Plumbing inspections, top to bottom',
          'Repairs, big or small',
          'Installing new fixtures, pipes and systems',
          'Regular maintenance, including trade waste maintenance programs',
          'Backflow prevention testing and repairs',
        ],
      },
      {
        heading: 'Emergencies',
        items: ['After-hours emergency service is available to existing customers.'],
      },
    ],
    faqs: [],
    oldPath: '/commercial-plumbing-services',
  },
  {
    slug: 'maintenance-and-repairs',
    name: 'Maintenance and repairs',
    h1: 'Plumbing maintenance and repairs in Brisbane and Moreton Bay',
    title: 'Plumbing Maintenance and Repairs, Brisbane',
    meta: 'Taps, toilets, showers, sewer lines, leaks and more, fixed properly. Brisbane and Moreton Bay. Call 07 3283 5689.',
    blurb: 'Taps, toilets, showers, sewer lines and everyday faults, fixed properly the first time.',
    lead: 'From a dripping tap to a sewer line, we repair and maintain home and business plumbing. We also offer a free consultation to assess what you need and talk through your options.',
    photo: 'underSink',
    photo2: 'accessibleBathroom',
    facts: [
      {
        heading: 'Repairs and maintenance we do',
        items: [
          'Blocked drains and blocked pipes',
          'Water leak detection',
          'Hot water repairs and maintenance',
          'Roof leaks',
          'Shower repair',
          'Tap repair and replacement',
          'Toilet repair and replacement',
          'Sewer line repair and replacement',
          'Backflow preventer installation and testing',
          'Plumbing for bathroom and kitchen remodels',
        ],
      },
      {
        heading: 'Keep problems small',
        items: [
          'Have your plumbing inspected regularly by a qualified plumber',
          'Fix small leaks as soon as possible',
          'Check pipes for signs of damage',
          'Keep your water heater in good condition',
        ],
      },
    ],
    faqs: [],
    oldPath: '/plumbing-maintenance-repairs',
  },
  {
    slug: 'blocked-drains',
    name: 'Blocked drains',
    h1: 'High-pressure blocked drain clearing in Brisbane and Moreton Bay',
    title: 'Blocked Drains, Brisbane',
    meta: 'High-pressure water jetting clears blocked drains without chemicals or digging. Brisbane and Moreton Bay. Call 07 3283 5689.',
    blurb: 'High-pressure water jetting that clears the blockage and washes the pipe clean, with no chemicals.',
    lead: 'We clear blocked drains with high-pressure water jetting. A powerful jet of water cuts through grease, dirt and roots, and washes away the build-up along the pipe walls. No chemicals and no excavation.',
    photo: 'pumpStation',
    photo2: 'hoseValve',
    facts: [
      {
        heading: 'Signs of a blockage',
        items: ['Slow-draining sinks', 'Unpleasant smells', 'Gurgling from the pipes', 'Toilets that overflow or flush slowly'],
      },
      {
        heading: 'Common causes',
        items: ['Grease and food scraps in kitchens', 'Hair and soap in bathrooms', 'Tree roots in underground pipes'],
      },
    ],
    steps: [
      'We often start with a drain camera inspection to find the cause and the exact location.',
      'High-pressure jetting clears the blockage and cleans the pipe.',
      'A follow-up inspection confirms the drain is clean and flowing.',
    ],
    faqs: [
      { q: 'Is water jetting safe for my pipes?', a: 'Yes. Done by a professional plumber, it is safe for all types of pipes, including PVC, copper and cast iron.' },
      { q: 'How quickly can you clear a blocked drain?', a: 'In most cases within a few hours, depending on the severity and location of the blockage.' },
      { q: 'Can jetting prevent future blockages?', a: 'It removes build-up along the pipe walls, which helps prevent future clogs and improves flow.' },
    ],
    oldPath: '/blocked-drain-clearing-services',
  },
  {
    slug: 'backflow-testing',
    name: 'Backflow testing',
    h1: 'Backflow testing in Brisbane and Moreton Bay',
    title: 'Backflow Testing, Brisbane',
    meta: 'Backflow prevention devices tested, repaired and replaced, with a written report. Brisbane and Moreton Bay. Call 07 3283 5689.',
    blurb: 'Backflow prevention devices tested, repaired and replaced, with a report and reminders.',
    lead: 'When water pressure drops, backflow can let contaminated water into your drinking water system. A backflow prevention device stops that, and it has to be tested to keep working. We are licensed and insured to test, repair and replace them.',
    photo: 'backflowBench',
    photo2: 'backflowTop',
    facts: [
      {
        heading: 'What we do',
        items: ['Annual inspections', 'Testing of all backflow prevention devices', 'Repair and replacement of devices', 'A reminder service, so scheduled tests are never missed', 'A detailed report of our findings'],
      },
      {
        heading: 'Why test regularly',
        items: ['It helps keep your water supply safe', 'It can prevent costly repairs', 'It helps limit risk to your business'],
      },
    ],
    faqs: [],
    oldPath: '/backflow-testing-maintenance',
  },
  {
    slug: 'hot-water-units',
    name: 'Hot water units',
    h1: 'Hot water unit installation and repairs in Brisbane and Moreton Bay',
    title: 'Hot Water Units, Brisbane',
    meta: 'Gas and electric hot water units installed, repaired and replaced. Brisbane and Moreton Bay. Call 07 3283 5689.',
    blurb: 'Gas and electric hot water units installed, repaired, serviced and replaced.',
    lead: 'We supply, install, repair and replace gas and electric hot water units for homes and businesses. That includes safely disconnecting the old unit and testing and commissioning the new one.',
    photo: 'balancingValves',
    photo2: 'hotWaterKitchen',
    facts: [
      {
        heading: 'Signs a unit needs attention',
        items: ['Inconsistent water temperature', 'Rusty or discoloured water', 'Water pooling around the base', 'Strange noises or longer heating times', 'No hot water at all'],
      },
      {
        heading: 'What we work on',
        items: ['Gas storage and continuous flow units', 'Electric units, in sizes for small homes to large commercial properties', 'Repairs to valves, thermostats and elements', 'Annual servicing'],
      },
    ],
    faqs: [
      { q: 'How long does a hot water unit last?', a: 'Most systems last between 8 and 15 years, depending on the model and how well it has been maintained.' },
      { q: 'Can you replace a unit the same day?', a: 'Yes, we offer same-day replacements across Brisbane for most gas and electric systems.' },
      { q: 'What size unit do I need?', a: 'It depends on household size and water use. We assess your needs and recommend a unit to suit.' },
    ],
    oldPath: '/hot-water-servicing-replacements',
  },
];

export const reviews = [
  { name: 'Amanda D.', text: 'Damien is always quick to respond and does a great job. Helped with brand new plumbing for my bathroom renovations and more recently running mains to my bbq and minor repairs to my water heater. Would highly recommend!' },
  { name: 'Mary R.', text: 'Damian attended quickly and efficiently. Great communication. His team was also efficient and friendly. Would highly recommend.' },
  { name: 'Peter K.', text: "Always happy with the work Damien provides. That's why we use him. He gets to the problem and fixes it. No bandaid solutions. Results. Exceptional Plumber" },
  { name: 'Robert M.', text: 'Excellent and prompt service from Damien. Highly recommend.' },
  { name: 'David G.', text: 'was happy with the job Damien had done for us. Communication was very good and would recommend Damien to do a competent job. Thanks Robin' },
];

// Why choose us, each point taken from their homepage.
export const whyChoose = [
  { title: 'Trained in plumbing and gas fitting', text: 'The team is extensively trained in plumbing as well as gas-fitting services, and keeps up with the latest technology and techniques.', photo: 'valveCabinet' },
  { title: 'We treat your place like ours', text: 'Work is done without damaging your property, using environmentally friendly parts and processes.', photo: 'bathroomVanity' },
  { title: 'A quote before work starts', text: "You get a clear quote up front. If anything changes, we confirm it with you before going ahead. No hidden or extra charges.", photo: 'meterTrench' },
  { title: 'We stand behind the job', text: "Every repair, inspection and report is backed by a satisfaction guarantee. If you're not happy, we'll make it right.", photo: 'orangeFitting' },
];

export const about = {
  statement:
    'Damien’s Plumbing is a locally operated, family-owned plumbing business working across Brisbane and Moreton Bay. We look after both homes and businesses, with a team of qualified tradespeople and an owner with over 35 years of experience.',
  paragraphs: [
    'We attend to domestic and commercial maintenance, with specialties in trenchless pipe repairs, high-pressure drain cleaning, drain camera inspection and fault locating, and roof maintenance and reports.',
    'The business has been running since 2005 and is a member of the Master Plumbers Association of Queensland.',
  ],
  offered: [
    'Trenchless pipe repairs',
    'Blocked drains',
    'Trade waste maintenance programs',
    'Drain camera inspection',
    'Leak detection equipment',
    'Pipeline and cable location equipment',
    'Backflow prevention testing and repairs',
    'General plumbing repairs and maintenance',
    'Building roof and plumbing reports',
    'Roof maintenance and inspection',
  ],
};

export const trust = [
  { label: '35+ years', sub: "of the owner's experience" },
  { label: 'Since 2005', sub: 'in business' },
  { label: 'Licensed and insured', sub: 'plumbers' },
  { label: 'Master Plumbers', sub: 'Association of Queensland member' },
  { label: 'Brisbane and Moreton Bay', sub: 'homes and businesses' },
];

export const formFields = {
  services: [...services.map((s) => s.name), 'Something else'],
  times: ['Any time', 'Morning', 'Afternoon'],
};

// Old URL -> new URL (used at launch for public/_redirects)
export const redirects: Record<string, string> = {
  '/professional-plumbers-brisbane': '/about/',
  '/book-plumbing-services-brisbane': '/contact/',
  '/t/tou-and-privacy': '/privacy/',
  ...Object.fromEntries(services.map((s) => [s.oldPath, `/services/${s.slug}/`])),
};
