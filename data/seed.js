const BRAND_NAMES = {
  dab: 'DAB',
  davey: 'Davey',
  grundfos: 'Grundfos',
  milano: 'Milano',
  pedrollo: 'Pedrollo',
  wilo: 'Wilo',
  ariston: 'Ariston',
  pvc: 'PVC',
  pex: 'PEX',
}

function slugToTitle(slug) {
  if (slug === '247-plumbing-service') return '24/7 Plumbing Service'
  return slug
    .split('-')
    .map((word) => BRAND_NAMES[word] || word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function makeBlocks(paragraphs) {
  return paragraphs.map((text, i) => ({
    _type: 'block',
    _key: `block-${i}`,
    style: 'normal',
    markDefs: [],
    children: [{_type: 'span', _key: `span-${i}`, text, marks: []}],
  }))
}

function serviceDescription(title) {
  return `Professional ${title.toLowerCase()} in Dubai. Handyman Maintenance offers fast, licensed plumbing solutions for homes and businesses across Dubai. Call us for same-day service.`
}

function categoryDescription(title) {
  return `Expert ${title.toLowerCase()} in Dubai. Handyman Maintenance provides reliable, affordable plumbing solutions with 24/7 emergency support across all areas of Dubai.`
}

export const SITE_URL = 'https://handymanmaintenance.ae'

const IMAGES = {
  plumber: 'gallery-pipe-repair.png',
  plumbing: 'service-plumbing.png',
  pipes: 'gallery-pipes.png',
  drain: 'service-drain.png',
  drainCleaning: 'service-drain-cleaning.png',
  drainUnblocking: 'service-drain-unblocking.png',
  pump: 'service-pump.png',
  heater: 'service-heater.png',
  commercial: 'service-commercial.png',
  emergency: 'service-emergency.png',
  electrical: 'service-electrical.png',
  ac: 'service-ac.png',
  painting: 'service-painting.png',
  carpentry: 'service-carpentry.png',
  tiles: 'service-tiles.png',
  plumbing247: 'service-247-plumbing.png',
  residential: 'service-residential.png',
  specialized: 'service-specialized.png',
  about: 'about-plumber-sink.png',
  skyline: 'dubai-skyline.png',
  hero: 'hero-section.png',
  logo: 'logo-mark.png',
  detail: 'service-detail-plumber.png',
}

export const categories = [
  {
    slug: 'commercial-plumbing',
    title: 'Commercial Plumbing',
    description: categoryDescription('Commercial Plumbing'),
    imageUrl: IMAGES.commercial,
  },
  {
    slug: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    description: categoryDescription('Emergency Plumbing'),
    imageUrl: IMAGES.emergency,
  },
  {
    slug: 'general-plumbing-services',
    title: 'General Plumbing Services',
    description: categoryDescription('General Plumbing Services'),
    imageUrl: IMAGES.plumbing,
  },
  {
    slug: 'pump-services',
    title: 'Pump Services',
    description: categoryDescription('Pump Services'),
    imageUrl: IMAGES.pump,
  },
  {
    slug: 'residential-plumbing',
    title: 'Residential Plumbing',
    description: categoryDescription('Residential Plumbing'),
    imageUrl: IMAGES.residential,
  },
  {
    slug: 'specialized-plumbing-services',
    title: 'Specialized Plumbing Services',
    description: categoryDescription('Specialized Plumbing Services'),
    imageUrl: IMAGES.specialized,
  },
  {
    slug: 'home-maintenance',
    title: 'Home Maintenance',
    description: categoryDescription('Home Maintenance'),
    imageUrl: IMAGES.plumbing,
  },
]

export const services = [
  {
    slug: 'plumbing',
    title: 'Plumbing',
    category: 'home-maintenance',
    icon: 'plumbing',
    highlights: ['Leakage & Pipe Repair', 'Drain Blockage', 'Toilet Installation'],
    checklist: [
      'Leakage & Pipe Repair',
      'Drain Blockage Clearing',
      'Toilet Installation & Repair',
      'Water Pump Repair',
      'Water Heater Services',
      '24/7 Emergency Callout',
    ],
    excerpt: 'Licensed plumbing for leaks, drains, toilets, and 24/7 emergencies across Dubai.',
    body: [
      'Handyman Maintenance provides licensed plumbing for villas, apartments, and offices across Dubai. From a dripping tap to a burst pipe, our technicians arrive with the right parts and give a clear price before work starts.',
      'We handle leakage and pipe repair, drain unblocking, toilet installation, water pumps, and water heaters. Same-day and 24/7 emergency callouts are available citywide.',
    ],
    faqs: [
      {
        question: 'How quickly can you respond to plumbing emergencies in Dubai?',
        answer:
          'We offer 24/7 emergency plumbing across Dubai with same-day response for urgent leaks, blockages, and burst pipes.',
      },
      {
        question: 'Are your plumbers licensed in Dubai?',
        answer:
          'Yes. All Handyman Maintenance plumbers are licensed and experienced, serving homes, offices, and villas across Dubai.',
      },
    ],
    imageUrl: IMAGES.plumber,
  },
  {
    slug: 'electrical',
    title: 'Electrical',
    category: 'home-maintenance',
    icon: 'bolt',
    highlights: ['Wiring', 'Light Installation', 'Switches & Sockets'],
    checklist: [
      'Wiring & Rewiring',
      'Light Installation',
      'Switches & Sockets',
      'Breaker & Fuse Repair',
      'Ceiling Fan Installation',
      'Electrical Fault Finding',
    ],
    excerpt: 'Safe electrical wiring, lighting, switches, and socket repairs for homes and offices in Dubai.',
    body: [
      'Our electricians handle wiring, lighting, switches, and sockets in Dubai homes, offices, and villas. We diagnose faults, replace damaged fittings, and complete installations to a professional standard.',
      'Whether you need a new light point, a faulty breaker checked, or extra sockets in a kitchen or office, we provide a clear quote and tidy workmanship.',
    ],
    faqs: [
      {
        question: 'Do you handle both small electrical repairs and new installations?',
        answer:
          'Yes. We install lights, sockets, and switches, and we also repair wiring faults and breakers in homes and offices across Dubai.',
      },
      {
        question: 'Is the work safe for apartments and villas?',
        answer:
          'Our electricians follow safe isolation practices and tidy finishing so the job is suitable for occupied homes, villas, and commercial spaces.',
      },
    ],
    imageUrl: IMAGES.electrical,
  },
  {
    slug: 'ac-services',
    title: 'AC Services',
    category: 'home-maintenance',
    icon: 'snowflake',
    highlights: ['AC Installation', 'AC Repair', 'AC Cleaning'],
    checklist: [
      'AC Installation',
      'AC Repair & Gas Top-up',
      'AC Cleaning & Servicing',
      'Filter Replacement',
      'Thermostat Issues',
      'No-Cooling Diagnostics',
    ],
    excerpt: 'AC installation, repair, and cleaning for split and central units across Dubai.',
    body: [
      'Keep your villa, apartment, or office cool with professional AC installation, repair, and cleaning. We service split units and common residential systems used across Dubai.',
      'If your AC is weak, noisy, leaking, or not cooling, we inspect the unit, explain the fix, and complete the repair or deep clean with clear pricing.',
    ],
    faqs: [
      {
        question: 'Do you service split AC units in Dubai apartments?',
        answer: 'Yes. We install, repair, and clean split AC units in apartments, villas, and offices across Dubai.',
      },
      {
        question: 'Can you come the same day if my AC stops cooling?',
        answer:
          'Same-day AC repair is available for urgent no-cooling and leak issues, subject to technician availability in your area.',
      },
    ],
    imageUrl: IMAGES.ac,
  },
  {
    slug: 'painting',
    title: 'Painting',
    category: 'home-maintenance',
    icon: 'paint',
    highlights: ['Interior & Exterior', 'Wall Paint', 'Touch-ups'],
    checklist: [
      'Interior Painting',
      'Exterior Painting',
      'Wall Paint & Feature Walls',
      'Touch-ups & Patch Repair',
      'Ceiling Painting',
      'Surface Preparation',
    ],
    excerpt: 'Interior and exterior painting, wall finishes, and touch-ups for Dubai homes and offices.',
    body: [
      'Refresh rooms, corridors, and villa exteriors with professional painting. We prepare surfaces, protect furniture and floors, and finish with even coverage.',
      'From a single-wall touch-up to a full apartment repaint, we help you choose the right finish and complete the work with minimal disruption.',
    ],
    faqs: [
      {
        question: 'Do you paint both interiors and villa exteriors?',
        answer: 'Yes. We handle interior rooms, ceilings, and exterior walls, including preparation and touch-ups.',
      },
      {
        question: 'Will you protect furniture and floors during painting?',
        answer:
          'We cover floors and furniture, mask fittings, and clean up after the job so your space is ready to use.',
      },
    ],
    imageUrl: IMAGES.painting,
  },
  {
    slug: 'carpentry',
    title: 'Carpentry',
    category: 'home-maintenance',
    icon: 'saw',
    highlights: ['Door Repair', 'Lock Installation', 'Wardrobes'],
    checklist: [
      'Door Repair & Alignment',
      'Lock Installation',
      'Hinge & Handle Replacement',
      'Wardrobe Repairs',
      'Shelf & Frame Fixes',
      'General Joinery',
    ],
    excerpt: 'Door repair, lock fitting, wardrobes, and general carpentry for Dubai homes and offices.',
    body: [
      'Our carpenters repair doors, fit locks, adjust hinges, and work on wardrobes and other joinery in Dubai properties.',
      'If a door is sticking, a lock needs replacing, or a wardrobe door is off its track, we fix it on site with a clear quote before starting.',
    ],
    faqs: [
      {
        question: 'Can you repair a sticking door or broken lock the same day?',
        answer: 'Many door, hinge, and lock jobs are completed on the same visit. We confirm timing when you book.',
      },
      {
        question: 'Do you work on wardrobes and indoor carpentry?',
        answer:
          'Yes. We repair wardrobe doors, tracks, shelves, and other indoor carpentry in apartments, villas, and offices.',
      },
    ],
    imageUrl: IMAGES.carpentry,
  },
  {
    slug: 'tiles-gypsum',
    title: 'Tiles & Gypsum',
    category: 'home-maintenance',
    icon: 'tiles',
    highlights: ['Tile Fixing', 'Grouting', 'Gypsum Ceiling'],
    checklist: [
      'Tile Fixing & Replacement',
      'Floor & Wall Tiling',
      'Grouting & Re-grouting',
      'Gypsum Ceiling Repair',
      'Gypsum Patching',
      'Bathroom & Kitchen Finishes',
    ],
    excerpt: 'Tile fixing, grouting, and gypsum ceiling repairs for bathrooms, kitchens, and interiors in Dubai.',
    body: [
      'We fix loose or cracked tiles, refresh grout, and repair gypsum ceilings in bathrooms, kitchens, and living areas.',
      'Whether a bathroom floor tile has lifted or a gypsum patch needs matching, our team completes a neat repair that blends with the existing finish.',
    ],
    faqs: [
      {
        question: 'Can you replace a few damaged tiles without redoing the whole floor?',
        answer:
          'Yes. We replace individual cracked or hollow tiles and match grout as closely as possible to the existing finish.',
      },
      {
        question: 'Do you repair gypsum ceilings and cornices?',
        answer: 'We patch gypsum ceilings, repair cracks, and tidy joints so the surface is ready for paint.',
      },
    ],
    imageUrl: IMAGES.tiles,
  },
  {
    slug: 'emergency-plumber',
    title: 'Emergency Plumber',
    category: 'emergency-plumbing',
    icon: 'emergency',
    highlights: ['24/7 Callout', 'Burst Pipe Repair', 'Same-Day Service'],
    excerpt: serviceDescription('Emergency Plumber'),
    imageUrl: IMAGES.emergency,
  },
  {
    slug: 'water-pump-repair',
    title: 'Water Pump Repair',
    category: 'pump-services',
    icon: 'pump',
    highlights: ['Booster Pumps', 'Pressure Switch', 'Motor Repair'],
    excerpt: serviceDescription('Water Pump Repair'),
    imageUrl: IMAGES.pump,
  },
  {
    slug: 'drain-unblocking-service',
    title: 'Drain Unblocking Service',
    category: 'general-plumbing-services',
    icon: 'drain',
    highlights: ['Kitchen Drains', 'Bathroom Drains', 'Hydro Jetting'],
    excerpt: serviceDescription('Drain Unblocking Service'),
    imageUrl: IMAGES.drainUnblocking,
  },
  {
    slug: 'water-heater-repair',
    title: 'Water Heater Repair',
    category: 'specialized-plumbing-services',
    icon: 'heater',
    highlights: ['Installation', 'Leak Repair', 'Maintenance'],
    excerpt: serviceDescription('Water Heater Repair'),
    imageUrl: IMAGES.heater,
  },
  {
    slug: 'blocked-drain-cleaning',
    title: 'Blocked Drain Cleaning',
    category: 'general-plumbing-services',
    icon: 'drain',
    highlights: ['Drain Cleaning', 'Odor Removal', 'Camera Inspection'],
    excerpt: serviceDescription('Blocked Drain Cleaning'),
    imageUrl: IMAGES.drainCleaning,
  },
  {
    slug: '247-plumbing-service',
    title: '24/7 Plumbing Service',
    category: 'emergency-plumbing',
    icon: 'clock',
    highlights: ['Night Callouts', 'Weekend Service', 'Urgent Repairs'],
    excerpt: serviceDescription('24/7 Plumbing Service'),
    imageUrl: IMAGES.plumbing247,
  },
]

export const pages = [
  {
    slug: 'about',
    title: 'About Us',
    bannerSubtitle: "Dubai's trusted plumbing and maintenance experts",
    eyebrow: 'Who We Are',
    excerpt:
      'Handyman Maintenance is a trusted plumbing company in Dubai, delivering professional residential and commercial plumbing services since day one.',
    missionTitle: 'Our Mission',
    missionText:
      'To provide fast, honest, and high-quality plumbing services that keep Dubai homes, offices, and villas running without disruption.',
    visionTitle: 'Our Vision',
    visionText:
      "To be Dubai's most reliable plumbing partner — known for 24/7 emergency response, skilled workmanship, and transparent pricing.",
    imageUrl: IMAGES.about,
    body: makeBlocks([
      "Handyman Maintenance is one of Dubai's most trusted plumbing service providers. We specialize in residential, commercial, and emergency plumbing across all areas of Dubai.",
      'Our team of licensed and experienced plumbers handles everything from routine maintenance to complex pump repairs and water heater installations. We pride ourselves on fast response times, transparent pricing, and quality workmanship.',
      'Whether you need a 24/7 emergency plumber, water pump repair, drain cleaning, or a full bathroom plumbing renovation, Handyman Maintenance is here to help.',
    ]),
  },
  {
    slug: 'contact',
    title: 'Contact Us',
    bannerSubtitle: 'Get in touch for fast plumbing service across Dubai',
    eyebrow: 'Get In Touch',
    excerpt:
      'Get in touch with Handyman Maintenance for fast, reliable plumbing services in Dubai. Available 24/7 for emergencies.',
    quoteFormTitle: 'Send Us a Message',
    quoteFormSubmitLabel: 'Send Message',
    body: makeBlocks([
      'Need a plumber in Dubai? Contact Handyman Maintenance today for fast, professional service. We are available 24/7 for emergency plumbing calls.',
      'Call us or fill out our contact form and we will get back to you promptly. We serve all areas of Dubai including Dubai Marina, JLT, Downtown, Business Bay, JVC, and more.',
    ]),
  },
  {
    slug: 'why-choose-us',
    title: 'Why Choose Us',
    bannerSubtitle: 'A simple process and reliable plumbing you can count on',
    eyebrow: 'Simple Process',
    excerpt: 'See why Dubai homes and businesses choose Handyman Maintenance.',
    body: makeBlocks([]),
  },
  {
    slug: 'service-areas',
    title: 'Service Areas',
    bannerSubtitle: 'Licensed plumbers covering homes and businesses across Dubai',
    eyebrow: 'Dubai Coverage',
    excerpt: 'Handyman Maintenance serves communities across Dubai.',
    imageUrl: IMAGES.skyline,
    body: makeBlocks([]),
  },
  {
    slug: 'services',
    title: 'Our Services',
    bannerSubtitle: 'Professional plumbing for homes, offices, and villas across Dubai',
    excerpt: 'Browse all plumbing and maintenance services in Dubai.',
    body: makeBlocks([]),
  },
  {
    slug: 'categories',
    title: 'Service Categories',
    bannerSubtitle: 'Find the right plumbing service for your property',
    excerpt: 'Explore plumbing service categories in Dubai.',
    body: makeBlocks([]),
  },
  {
    slug: 'blog',
    title: 'Plumbing Blog',
    bannerSubtitle: 'Tips, guides, and expert advice from Handyman Maintenance Dubai',
    excerpt: 'Read plumbing tips, guides, and expert advice.',
    body: makeBlocks([]),
  },
]

export const posts = [
  {
    slug: 'how-to-choose-emergency-plumber-dubai',
    title: 'How to Choose an Emergency Plumber in Dubai',
    publishedAt: '2026-02-10T09:00:00.000Z',
    excerpt:
      'Need an emergency plumber in Dubai fast? Learn what to look for — licensing, response time, pricing, and 24/7 availability — before you call.',
    imageUrl: IMAGES.emergency,
    body: makeBlocks([
      'Plumbing emergencies in Dubai — burst pipes, overflowing toilets, or complete water pump failure — require immediate professional help. Choosing the right emergency plumber can save you time, money, and prevent further property damage.',
      'Always verify that the plumber is licensed and experienced with Dubai properties. Villas, apartments, and commercial buildings in areas like Dubai Marina, JLT, and Downtown have different plumbing systems that require specialist knowledge.',
      'Look for 24/7 availability and fast response times. A reliable emergency plumber should arrive within 60–90 minutes for urgent calls. Ask about upfront pricing before work begins to avoid surprise charges.',
      'Handyman Maintenance offers licensed 24/7 emergency plumbing across all areas of Dubai. Call us anytime for burst pipe repair, drain blockages, and water pump emergencies.',
    ]),
  },
  {
    slug: 'signs-water-pump-needs-repair-dubai',
    title: '7 Signs Your Water Pump Needs Repair in Dubai',
    publishedAt: '2026-02-18T09:00:00.000Z',
    excerpt:
      'Low water pressure, strange noises, or frequent cycling? These are common signs your water pump needs repair in Dubai. Here is what to watch for.',
    imageUrl: IMAGES.pump,
    body: makeBlocks([
      'Water pumps are essential in many Dubai homes and buildings, especially in villas and properties with rooftop water tanks. When a pump starts failing, the signs often appear gradually before a complete breakdown.',
      'Low water pressure throughout your home is one of the most common warning signs. If showers and taps suddenly lose pressure, your booster pump or pressure switch may need attention.',
      'Unusual noises — grinding, rattling, or loud humming — often indicate worn bearings, cavitation, or a failing motor. A pump that cycles on and off rapidly (short cycling) usually points to a pressure switch or tank issue.',
      'Leaks around the pump housing, rust-colored water, or higher electricity bills can also signal problems. Regular water pump maintenance in Dubai can extend the life of Grundfos, DAB, Wilo, and other common pump brands.',
      'Contact Handyman Maintenance for professional water pump repair and maintenance across Dubai.',
    ]),
  },
  {
    slug: 'common-causes-blocked-drains-dubai',
    title: 'Common Causes of Blocked Drains in Dubai Homes',
    publishedAt: '2026-02-25T09:00:00.000Z',
    excerpt:
      'Blocked drains are one of the most common plumbing problems in Dubai. Learn the top causes and how professional drain cleaning can help.',
    imageUrl: IMAGES.drain,
    body: makeBlocks([
      'Blocked drains are a frequent headache for Dubai homeowners and tenants. From kitchen sinks to bathroom showers, blockages can cause slow drainage, bad odors, and even flooding if left untreated.',
      'In kitchens, grease, food particles, and soap buildup are the main culprits. Pouring cooking oil down the drain is a common mistake that leads to stubborn clogs over time.',
      'Bathroom drains often clog due to hair, soap scum, and hard water mineral deposits — a particular issue in Dubai where water hardness can accelerate buildup inside pipes.',
      'Outdoor and floor drains can block from sand, debris, and tree roots in villa gardens. Older buildings in areas like Deira and Bur Dubai may also have aging pipe systems prone to scale buildup.',
      'Professional drain unblocking using hydro-jetting or rooter equipment is often more effective than chemical drain cleaners, which can damage pipes. Handyman Maintenance offers fast drain cleaning services across Dubai.',
    ]),
  },
  {
    slug: 'water-heater-maintenance-tips-dubai',
    title: "Water Heater Maintenance Tips for Dubai's Climate",
    publishedAt: '2026-03-04T09:00:00.000Z',
    excerpt:
      'Extend the life of your water heater in Dubai with these essential maintenance tips. Prevent leaks, improve efficiency, and avoid costly repairs.',
    imageUrl: IMAGES.heater,
    body: makeBlocks([
      'Water heaters work hard in Dubai households, providing hot water year-round. Regular maintenance helps prevent leaks, improves energy efficiency, and extends the lifespan of your unit — whether it is an Ariston, storage tank, or instant heater.',
      'Flush your water heater annually to remove sediment buildup. Hard water in Dubai causes mineral deposits inside the tank that reduce heating efficiency and can corrode the tank lining over time.',
      'Check the pressure relief valve and anode rod periodically. A failing pressure relief valve is a safety hazard, while a depleted anode rod allows the tank to rust from the inside.',
      'Watch for warning signs: rusty water, rumbling sounds, water pooling around the base, or inconsistent hot water temperature. These often indicate it is time for water heater repair or replacement.',
      'Handyman Maintenance provides water heater installation, repair, and maintenance for all major brands across Dubai. Schedule a service before small issues become expensive emergencies.',
    ]),
  },
  {
    slug: 'professional-plumber-vs-diy-dubai',
    title: 'When to Call a Professional Plumber vs DIY Repairs',
    publishedAt: '2026-03-11T09:00:00.000Z',
    excerpt:
      'Some plumbing fixes are safe to DIY, but others need a licensed plumber in Dubai. Know when to call a professional to avoid costly damage.',
    imageUrl: IMAGES.detail,
    body: makeBlocks([
      'It is tempting to fix plumbing problems yourself, especially for minor issues like a dripping tap or a slow drain. However, knowing when to call a professional plumber in Dubai can prevent small problems from becoming expensive disasters.',
      'DIY is generally safe for simple tasks: replacing a shower head, tightening a loose tap handle, or using a plunger on a minor clog. Always turn off the water supply before attempting any repair.',
      'Call a licensed plumber for burst pipes, slab leaks, water heater issues, sewer line problems, and any work involving main water lines or gas-connected appliances. These jobs require specialist tools and expertise.',
      'In Dubai, unlicensed plumbing work can void building warranties and may not meet DEWA or community regulations. Professional plumbers also carry the right parts for common systems found in UAE properties.',
      'Handyman Maintenance offers affordable, licensed plumbing services across Dubai — from simple repairs to complex installations. When in doubt, call us for a professional assessment.',
    ]),
  },
  {
    slug: 'commercial-plumbing-maintenance-checklist-dubai',
    title: 'Commercial Plumbing Maintenance Checklist for Dubai Businesses',
    publishedAt: '2026-03-18T09:00:00.000Z',
    excerpt:
      'A practical plumbing maintenance checklist for Dubai offices, restaurants, and commercial properties. Reduce downtime and avoid emergency repairs.',
    imageUrl: IMAGES.commercial,
    body: makeBlocks([
      'Commercial plumbing systems in Dubai offices, restaurants, retail spaces, and warehouses face heavy daily use. A proactive maintenance plan reduces downtime, prevents health code violations, and saves money on emergency repairs.',
      'Monthly checks should include inspecting visible pipes for leaks, testing all taps and flush valves, checking water pressure, and ensuring floor drains are clear. Restaurants should pay extra attention to grease traps and kitchen drain lines.',
      'Quarterly maintenance should cover water pump and booster system inspections, water heater servicing, backflow preventer testing, and sewer line camera inspections for older commercial buildings.',
      'Keep a log of all plumbing maintenance and repairs. This helps identify recurring issues and is valuable for property management compliance in Dubai business districts like Business Bay, DIFC, and JAFZA.',
      'Handyman Maintenance provides commercial plumbing maintenance contracts for businesses across Dubai. Contact us for a customized maintenance plan for your property.',
    ]),
  },
]

export function imageField(assetId, alt) {
  if (!assetId) return undefined
  return {
    _type: 'image',
    asset: {_type: 'reference', _ref: assetId},
    ...(alt ? {alt} : {}),
  }
}

export function buildCategoryDoc(category, imageAssetId) {
  const title = category.title
  return {
    _id: `category-${category.slug}`,
    _type: 'category',
    title,
    slug: {_type: 'slug', current: category.slug},
    description: category.description,
    image: imageField(imageAssetId),
    body: makeBlocks([
      category.description,
      `Browse our full range of ${title.toLowerCase()} below. Handyman Maintenance serves homes, villas, apartments, offices, and commercial properties across Dubai.`,
    ]),
    seo: {
      metaTitle: `${title} Dubai | Handyman Maintenance`,
      metaDescription: category.description.slice(0, 160),
    },
  }
}

export function buildServiceDoc(service, categoryId, imageAssetId) {
  const title = service.title
  const excerpt = service.excerpt
  return {
    _id: `service-${service.slug}`,
    _type: 'service',
    title,
    slug: {_type: 'slug', current: service.slug},
    category: categoryId ? {_type: 'reference', _ref: categoryId} : undefined,
    icon: service.icon,
    excerpt,
    image: imageField(imageAssetId),
    highlights: service.highlights || [],
    checklist: service.checklist || [],
    faqs: (service.faqs || []).map((faq, index) => ({
      _type: 'faqItem',
      _key: `faq${index + 1}`,
      question: faq.question,
      answer: faq.answer,
    })),
    body: makeBlocks(
      service.body?.length
        ? service.body
        : [
            excerpt,
            `Our licensed technicians in Dubai are trained to handle all types of ${title.toLowerCase()} jobs efficiently and affordably. We use quality parts and modern equipment to ensure long-lasting results.`,
            `Contact Handyman Maintenance today for a free quote on ${title.toLowerCase()} in Dubai. Same-day service available.`,
          ],
    ),
    seo: {
      metaTitle: `${title} Dubai | Handyman Maintenance`,
      metaDescription: excerpt.slice(0, 160),
    },
  }
}

export function buildPageDoc(page, imageAssetId) {
  return {
    _id: `page-${page.slug}`,
    _type: 'page',
    title: page.title,
    slug: {_type: 'slug', current: page.slug},
    excerpt: page.excerpt,
    bannerSubtitle: page.bannerSubtitle,
    eyebrow: page.eyebrow,
    missionTitle: page.missionTitle,
    missionText: page.missionText,
    visionTitle: page.visionTitle,
    visionText: page.visionText,
    quoteFormTitle: page.quoteFormTitle,
    quoteFormSubmitLabel: page.quoteFormSubmitLabel,
    image: imageField(imageAssetId),
    body: page.body,
    seo: {
      metaTitle: `${page.title} | Handyman Maintenance Dubai`,
      metaDescription: (page.excerpt || page.bannerSubtitle || page.title).slice(0, 160),
    },
  }
}

export function buildPostDoc(post, imageAssetId) {
  return {
    _id: `post-${post.slug}`,
    _type: 'post',
    title: post.title,
    slug: {_type: 'slug', current: post.slug},
    publishedAt: post.publishedAt,
    excerpt: post.excerpt,
    image: imageField(imageAssetId),
    body: post.body,
    seo: {
      metaTitle: `${post.title} | Handyman Maintenance Blog`,
      metaDescription: post.excerpt.slice(0, 160),
    },
  }
}

export const siteSettingsDoc = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  siteName: 'Handyman Maintenance',
  siteUrl: SITE_URL,
  tagline: 'Professional Handyman & Maintenance Services in Dubai',
  defaultSeoTitle: 'Handyman Maintenance Dubai | 24/7 Emergency Handyman Services',
  defaultSeoDescription:
    'Handyman Maintenance offers professional plumbing services in Dubai. Emergency plumber, water pump repair, drain cleaning, water heater services & more. Call 24/7.',
  phone: '+971-50-000-0000',
  whatsappMessage: 'Hello Handyman Maintenance, I need a service in Dubai.',
  email: 'info@handymanmaintenance.com',
  address: 'Dubai, United Arab Emirates',
  city: 'Dubai',
  workingHours: '24/7 Emergency Service',
  callButtonLabel: 'Call Now',
  whatsappButtonLabel: 'WhatsApp Now',
  whatsappButtonSubtext: 'Quick Response',
  quoteForm: {
    title: 'Request a Quote',
    submitLabel: 'Submit Now',
    nameLabel: 'Name',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    serviceLabel: 'Service',
    servicePlaceholder: 'Select a service',
    messageLabel: 'Message',
    serviceOptions: [
      'Plumbing',
      'Electrical',
      'AC Services',
      'Painting',
      'Carpentry',
      'Tiles & Gypsum',
      'Emergency Service',
      'Other',
    ],
  },
  trustItems: [
    {_key: 't1', _type: 'trustItem', icon: 'badge', title: 'Qualified Experts', text: 'Skilled and experienced professionals.'},
    {_key: 't2', _type: 'trustItem', icon: 'thumbs', title: 'Quality Work', text: 'We use quality materials and latest tools.'},
    {_key: 't3', _type: 'trustItem', icon: 'clock', title: 'On Time Service', text: 'We value your time and always deliver on time.'},
    {_key: 't4', _type: 'trustItem', icon: 'price', title: 'Affordable Prices', text: 'Top-quality services at very competitive prices.'},
  ],
  howItWorksEyebrow: 'Simple Process',
  howItWorksHeading: 'How It Works',
  howItWorksSteps: [
    {_key: 's1', _type: 'howItWorksStep', step: '01', icon: 'calendar', title: 'Book Appointment', text: 'Call, WhatsApp, or send a request. We confirm a convenient time the same day.'},
    {_key: 's2', _type: 'howItWorksStep', step: '02', icon: 'quote', title: 'Get a Quote', text: 'A licensed plumber inspects the issue and gives a clear, upfront price before work starts.'},
    {_key: 's3', _type: 'howItWorksStep', step: '03', icon: 'van', title: 'Expert Arrives', text: 'Our uniformed technician arrives with the right tools and parts to complete the job.'},
    {_key: 's4', _type: 'howItWorksStep', step: '04', icon: 'check', title: 'Satisfaction', text: 'We test the repair, clean the area, and make sure you are fully satisfied before we leave.'},
  ],
  whyChooseHeading: 'Why Handyman Maintenance',
  whyChoosePoints: [
    'Licensed and experienced plumbers in Dubai',
    '24/7 emergency response across the city',
    'Transparent pricing before any work begins',
    'Quality parts for pumps, heaters, and fixtures',
    'Clean workmanship in villas, apartments, and offices',
    'Same-day service for urgent plumbing issues',
  ],
  aboutStats: [
    {_key: 'a1', _type: 'statItem', value: '2500+', label: 'Happy Customers'},
    {_key: 'a2', _type: 'statItem', value: '3500+', label: 'Projects Completed'},
    {_key: 'a3', _type: 'statItem', value: '5+', label: 'Years Experience'},
    {_key: 'a4', _type: 'statItem', value: '24/7', label: 'Emergency Service'},
  ],
  serviceAreasHeading: 'Areas We Serve',
  serviceAreas: [
    'Dubai Marina',
    'Jumeirah',
    'Business Bay',
    'Downtown Dubai',
    'Palm Jumeirah',
    'JLT',
    'JVC',
    'Al Barsha',
    'Arabian Ranches',
    'Dubai Hills',
    'Deira',
    'Bur Dubai',
    'Silicon Oasis',
    'Motor City',
    'Sports City',
    'Mirdif',
  ],
  needServiceEyebrow: 'Need Any Service?',
  needServiceHeading: 'We Are Just One Call Away',
  labels: {
    readMore: 'Read More',
    whatWeCover: 'What We Cover',
    faqHeading: 'Frequently Asked Questions',
    servicesInCategory: 'Services in this Category',
    getInTouch: 'Get In Touch',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    hoursLabel: 'Working Hours',
    whatsappLinkLabel: 'WhatsApp Now',
    whoWeAre: 'Who We Are',
    missionTitle: 'Our Mission',
    visionTitle: 'Our Vision',
    dubaiCoverage: 'Dubai Coverage',
    noPosts: 'No blog posts yet. Check back soon!',
    pageNotFoundTitle: 'Page Not Found',
    pageNotFoundText: 'The page you are looking for does not exist or has been moved.',
    backToHome: 'Back to Home',
  },
}

export const siteHeaderDoc = {
  _id: 'siteHeader',
  _type: 'siteHeader',
  announcementText: '',
  showPhoneInBar: true,
  logoPrimary: 'Handyman',
  logoSecondary: 'Maintenance',
  logoTagline: '- DUBAI -',
  hideLogoText: true,
  menuItems: [
    {label: 'Home', href: '/', openInNewTab: false, children: []},
    {
      label: 'Services',
      href: '/services/',
      openInNewTab: false,
      children: [
        {label: 'Plumbing', href: '/services/plumbing/', openInNewTab: false},
        {label: 'Electrical', href: '/services/electrical/', openInNewTab: false},
        {label: 'AC Services', href: '/services/ac-services/', openInNewTab: false},
        {label: 'Painting', href: '/services/painting/', openInNewTab: false},
        {label: 'Carpentry', href: '/services/carpentry/', openInNewTab: false},
        {label: 'Tiles & Gypsum', href: '/services/tiles-gypsum/', openInNewTab: false},
      ],
    },
    {label: 'About Us', href: '/about/', openInNewTab: false, children: []},
    {label: 'Why Choose Us', href: '/why-choose-us/', openInNewTab: false, children: []},
    {label: 'Service Areas', href: '/service-areas/', openInNewTab: false, children: []},
    {label: 'Gallery', href: '/gallery/', openInNewTab: false, children: []},
    {label: 'Contact Us', href: '/contact/', openInNewTab: false, children: []},
  ],
  ctaButton: {
    enabled: true,
    label: 'Call Now',
    linkType: 'phone',
    href: '',
    openInNewTab: false,
  },
}

export const homePageDoc = {
  _id: 'homePage',
  _type: 'homePage',
  heroHeadingPrefix: "Dubai's Trusted",
  heroHeadingHighlight: 'Handyman & Maintenance',
  heroHeadingSuffix: 'Experts',
  heroHeading: "Dubai's Trusted Handyman & Maintenance Experts",
  heroText: 'One Call for All Your Home, Office & Villa Maintenance Needs.',
  heroTextHighlights: ['One Call', 'Office'],
  heroButtons: [
    {
      _type: 'ctaButton',
      _key: 'hero-btn-1',
      label: 'WhatsApp Now',
      linkType: 'whatsapp',
      href: '',
      style: 'primary',
      openInNewTab: true,
    },
    {
      _type: 'ctaButton',
      _key: 'hero-btn-2',
      label: 'Call Now',
      linkType: 'phone',
      href: '',
      style: 'secondary',
      openInNewTab: false,
    },
  ],
  heroTrust: [
    {_key: 'ht1', _type: 'trustItem', icon: 'clock', title: '24/7 Emergency Service'},
    {_key: 'ht2', _type: 'trustItem', icon: 'users', title: 'Skilled & Experienced Team'},
    {_key: 'ht3', _type: 'trustItem', icon: 'price', title: 'Affordable Prices'},
    {_key: 'ht4', _type: 'trustItem', icon: 'check', title: '100% Satisfaction'},
  ],
  emergencyCard: {
    enabled: true,
    title: 'Emergency Service',
    subtitle: 'We deliver 7 days a week',
    badge: '24/7',
    icon: 'clock',
  },
  sections: [
    {
      _type: 'homeServices',
      _key: 'services',
      heading: 'Our Services',
      cardButtonLabel: 'Learn More',
      viewAllLabel: 'View All Services',
      viewAllHref: '/services/',
      selectedServices: services.slice(0, 6).map((s, i) => ({
        _type: 'reference',
        _ref: `service-${s.slug}`,
        _key: `s${i + 1}`,
      })),
    },
    {
      _type: 'homeMission',
      _key: 'mission',
      theme: 'gold',
      heading: "Dubai's Trusted Handyman And Maintenance Company",
      description:
        'Handyman Maintenance delivers fast, affordable home and office services across Dubai. From emergency plumbing to electrical, AC, painting, carpentry, and tiles — one call covers your villa, apartment, or workplace.',
      buttonText: 'Contact Us',
      buttonHref: '/contact/',
    },
    {
      _type: 'homeFeature',
      _key: 'approach',
      eyebrow: 'Our Approach',
      heading: 'Handyman Maintenance: Reliable Approach',
      theme: 'dark',
      imagePosition: 'right',
      items: [
        {
          _key: 'ap1',
          _type: 'trustItem',
          icon: 'calendar',
          title: 'Simple And Fast Scheduling',
          text: 'Book by phone or WhatsApp and get a clear arrival window.',
        },
        {
          _key: 'ap2',
          _type: 'trustItem',
          icon: 'clock',
          title: 'On-Time Arrivals',
          text: 'Our team respects your time and updates you if plans change.',
        },
        {
          _key: 'ap3',
          _type: 'trustItem',
          icon: 'van',
          title: 'Fully Equipped Visits',
          text: 'Technicians arrive with tools and common parts ready to work.',
        },
        {
          _key: 'ap4',
          _type: 'trustItem',
          icon: 'quality',
          title: 'Quality You Can Trust',
          text: 'We test the repair and make sure the job is done properly before we leave.',
        },
      ],
      buttonText: 'Contact Us',
      buttonHref: '/contact/',
    },
    {
      _type: 'homeWhyChoose',
      _key: 'why-choose',
      eyebrow: 'Why Choose Us',
      heading: 'Why Handyman Maintenance',
      description:
        'Dubai homes and businesses choose us for fast response, clear pricing, and reliable workmanship.',
      useSitePoints: true,
      buttonText: 'Learn More',
      buttonHref: '/why-choose-us/',
    },
    {
      _type: 'homeFaq',
      _key: 'faq',
      eyebrow: 'FAQs',
      heading: 'Frequently Asked Questions',
      description: 'Quick answers about our handyman and maintenance services in Dubai.',
      faqs: [
        {
          _key: 'faq1',
          _type: 'faqItem',
          question: 'How quickly can you respond to emergencies in Dubai?',
          answer:
            'Handyman Maintenance offers 24/7 emergency service across Dubai with same-day response for urgent plumbing, electrical, and AC calls.',
        },
        {
          _key: 'faq2',
          _type: 'faqItem',
          question: 'Are your technicians licensed in Dubai?',
          answer:
            'Yes. Our technicians are licensed and experienced professionals serving homes, offices, and villas across Dubai.',
        },
        {
          _key: 'faq3',
          _type: 'faqItem',
          question: 'Do you provide a free quote before starting work?',
          answer:
            'Yes. We give a clear quote before work begins so you know the cost upfront — no hidden charges.',
        },
        {
          _key: 'faq4',
          _type: 'faqItem',
          question: 'Which areas in Dubai do you cover?',
          answer:
            'We serve Dubai Marina, Jumeirah, Business Bay, Downtown, JLT, JVC, Al Barsha, and many more areas across Dubai.',
        },
        {
          _key: 'faq5',
          _type: 'faqItem',
          question: 'What services can I book with one call?',
          answer:
            'Plumbing, electrical, AC, painting, carpentry, and tiles & gypsum — one team for home and office maintenance.',
        },
      ],
    },
    {
      _type: 'homeTrust',
      _key: 'trust',
    },
    {
      _type: 'homeServiceAreas',
      _key: 'areas',
      heading: 'Areas We Serve',
      useSiteAreas: true,
      buttonText: 'View All Areas',
      buttonHref: '/service-areas/',
    },
    {
      _type: 'homeCategories',
      _key: 'categories',
      heading: 'Service Categories',
      selectedCategories: categories.map((c, i) => ({
        _type: 'reference',
        _ref: `category-${c.slug}`,
        _key: `c${i + 1}`,
      })),
    },
    {
      _type: 'homeBlog',
      _key: 'blog',
      heading: 'Latest from Blog',
      show: true,
      selectedPosts: posts.map((p, i) => ({
        _type: 'reference',
        _ref: `post-${p.slug}`,
        _key: `p${i + 1}`,
      })),
    },
    {
      _type: 'homeContact',
      _key: 'contact',
      heading: 'Contact Us Today',
      description: 'Tell us what you need and we will get back to you quickly.',
      showForm: true,
      showDetails: true,
    },
    {
      _type: 'homeContactBanner',
      _key: 'cta',
      heading: 'Need a Handyman in Dubai?',
      description:
        'Handyman Maintenance offers fast, affordable services across Dubai. Available 24/7 for emergencies.',
      buttonText: 'Get Free Quote',
      buttonHref: '/contact/',
      showPhone: true,
    },
  ],
}

export const galleryImages = [
  {file: 'gallery-pipe-repair.png', alt: 'Pipe leak repair in Dubai', category: 'plumbing'},
  {file: 'gallery-toilet.png', alt: 'Toilet installation', category: 'residential'},
  {file: 'gallery-drain.png', alt: 'Kitchen drain cleaning', category: 'drains'},
  {file: 'gallery-shower.png', alt: 'Shower mixer replacement', category: 'residential'},
  {file: 'gallery-pump.png', alt: 'Water pump servicing', category: 'pumps'},
  {file: 'gallery-heater.png', alt: 'Water heater installation', category: 'heaters'},
  {file: 'gallery-pipes.png', alt: 'Copper and PVC pipe work', category: 'plumbing'},
  {file: 'gallery-leak.png', alt: 'Bathroom leak detection', category: 'emergency'},
  {file: 'service-plumbing.png', alt: 'Under-sink plumbing repair', category: 'plumbing'},
  {file: 'service-emergency.png', alt: 'Emergency plumber callout', category: 'emergency'},
  {file: 'service-pump.png', alt: 'Industrial water pump repair', category: 'pumps'},
  {file: 'service-drain.png', alt: 'Professional drain unblocking', category: 'drains'},
  {file: 'service-heater.png', alt: 'Electric water heater repair', category: 'heaters'},
  {file: 'service-residential.png', alt: 'Bathroom faucet installation', category: 'residential'},
  {file: 'service-commercial.png', alt: 'Commercial plumbing maintenance', category: 'commercial'},
  {file: 'service-specialized.png', alt: 'Specialized leak detection', category: 'emergency'},
]

export const galleryPageDoc = {
  _id: 'galleryPage',
  _type: 'galleryPage',
  title: 'Gallery',
  subtitle: 'Real plumbing work completed across Dubai',
  filters: [
    {_key: 'f1', _type: 'galleryFilter', id: 'all', label: 'All'},
    {_key: 'f2', _type: 'galleryFilter', id: 'plumbing', label: 'Plumbing'},
    {_key: 'f3', _type: 'galleryFilter', id: 'emergency', label: 'Emergency'},
    {_key: 'f4', _type: 'galleryFilter', id: 'pumps', label: 'Pumps'},
    {_key: 'f5', _type: 'galleryFilter', id: 'heaters', label: 'Heaters'},
    {_key: 'f6', _type: 'galleryFilter', id: 'drains', label: 'Drains'},
    {_key: 'f7', _type: 'galleryFilter', id: 'residential', label: 'Residential'},
    {_key: 'f8', _type: 'galleryFilter', id: 'commercial', label: 'Commercial'},
  ],
  images: [],
  seo: {
    metaTitle: 'Plumbing Gallery Dubai | Handyman Maintenance',
    metaDescription:
      'See Handyman Maintenance at work across Dubai — pipe repairs, drain cleaning, water pumps, heaters, and villa plumbing projects.',
  },
}

export const siteFooterDoc = {
  _id: 'siteFooter',
  _type: 'siteFooter',
  brandTitle: 'Handyman Maintenance Dubai',
  description:
    'Professional handyman and maintenance services in Dubai. Plumbing, electrical, AC, painting, carpentry, and more — available 24/7.',
  columns: [
    {
      title: 'Quick Links',
      links: [
        {label: 'Home', href: '/', openInNewTab: false},
        {label: 'Services', href: '/services/', openInNewTab: false},
        {label: 'About Us', href: '/about/', openInNewTab: false},
        {label: 'Why Choose Us', href: '/why-choose-us/', openInNewTab: false},
        {label: 'Gallery', href: '/gallery/', openInNewTab: false},
        {label: 'Contact Us', href: '/contact/', openInNewTab: false},
      ],
    },
    {
      title: 'Service Categories',
      links: [
        {label: 'Emergency Plumbing', href: '/categories/emergency-plumbing/', openInNewTab: false},
        {label: 'Residential Plumbing', href: '/categories/residential-plumbing/', openInNewTab: false},
        {label: 'Commercial Plumbing', href: '/categories/commercial-plumbing/', openInNewTab: false},
        {label: 'Pump Services', href: '/categories/pump-services/', openInNewTab: false},
        {label: 'View All Categories', href: '/categories/', openInNewTab: false},
      ],
    },
    {
      title: 'Contact',
      links: [
        {label: 'Contact Form', href: '/contact/', openInNewTab: false},
        {label: 'Emergency Plumber', href: '/services/emergency-plumber/', openInNewTab: false},
        {label: '24/7 Plumbing Service', href: '/services/247-plumbing-service/', openInNewTab: false},
      ],
    },
  ],
  copyrightText: '© {year} Handyman Maintenance. All rights reserved.',
  bottomNote: 'Licensed Plumbing Services in Dubai, UAE',
}

export {slugToTitle, makeBlocks, serviceDescription, categoryDescription, IMAGES}
