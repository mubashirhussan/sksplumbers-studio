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
  return `Professional ${title.toLowerCase()} in Dubai. SKS Plumbers offers fast, licensed plumbing solutions for homes and businesses across Dubai. Call us for same-day service.`
}

function categoryDescription(title) {
  return `Expert ${title.toLowerCase()} in Dubai. SKS Plumbers provides reliable, affordable plumbing solutions with 24/7 emergency support across all areas of Dubai.`
}

export const SITE_URL = 'https://plumbers-dubai.com'

export const categories = [
  {
    slug: 'commercial-plumbing',
    title: 'Commercial Plumbing',
    description: categoryDescription('Commercial Plumbing'),
  },
  {
    slug: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    description: categoryDescription('Emergency Plumbing'),
  },
  {
    slug: 'general-plumbing-services',
    title: 'General Plumbing Services',
    description: categoryDescription('General Plumbing Services'),
  },
  {
    slug: 'pump-services',
    title: 'Pump Services',
    description: categoryDescription('Pump Services'),
  },
  {
    slug: 'residential-plumbing',
    title: 'Residential Plumbing',
    description: categoryDescription('Residential Plumbing'),
  },
  {
    slug: 'specialized-plumbing-services',
    title: 'Specialized Plumbing Services',
    description: categoryDescription('Specialized Plumbing Services'),
  },
]

const serviceCategoryMap = {
  '247-plumbing-service': 'emergency-plumbing',
  'affordable-plumbing-service': 'general-plumbing-services',
  'angle-valve-replacement': 'general-plumbing-services',
  'apartment-plumbing-repair': 'residential-plumbing',
  'ariston-water-heater-repair': 'specialized-plumbing-services',
  'automatic-pump-control-repair': 'pump-services',
  'bathroom-plumbing': 'residential-plumbing',
  'blocked-drain-cleaning': 'general-plumbing-services',
  'boiler-maintenance': 'specialized-plumbing-services',
  'boiler-repair': 'specialized-plumbing-services',
  'booster-and-pressure-pump-services': 'pump-services',
  'booster-pump-repair': 'pump-services',
  'broken-pipe-replacement': 'general-plumbing-services',
  'chilled-water-pump-maintenance': 'pump-services',
  'clogged-pipe-clearing': 'general-plumbing-services',
  'commercial-plumbing': 'commercial-plumbing',
  'commercial-pump-station-maintenance': 'pump-services',
  'copper-pipe-repair': 'general-plumbing-services',
  'dab-water-pump-repair': 'pump-services',
  'davey-water-pump-repair': 'pump-services',
  'dishwasher-plumbing-setup': 'residential-plumbing',
  'drain-unblocking-service': 'general-plumbing-services',
  'emergency-pipe-burst-repair': 'emergency-plumbing',
  'emergency-plumber': 'emergency-plumbing',
  'fast-plumber-dubai': 'emergency-plumbing',
  'faucet-installation': 'residential-plumbing',
  'faucet-repair': 'residential-plumbing',
  'float-switch-repair': 'pump-services',
  'garden-plumbing-services': 'residential-plumbing',
  'grundfos-water-pump-repair': 'pump-services',
  'hydro-jetting-service': 'specialized-plumbing-services',
  'industrial-plumbing-services': 'commercial-plumbing',
  'irrigation-pump-repair': 'pump-services',
  'kitchen-plumbing-services': 'residential-plumbing',
  'leaking-water-heater-fix': 'specialized-plumbing-services',
  'leaking-water-pump-repair': 'pump-services',
  'licensed-plumber-dubai': 'general-plumbing-services',
  'low-water-pressure-solutions': 'specialized-plumbing-services',
  'main-water-line-repair': 'general-plumbing-services',
  'milano-water-pump-repair': 'pump-services',
  'noisy-water-pump-fix': 'pump-services',
  'office-plumbing-services': 'commercial-plumbing',
  'pedrollo-pump-repair': 'pump-services',
  'pex-pipe-repair': 'general-plumbing-services',
  'pipe-leak-repair': 'general-plumbing-services',
  'pipe-repair-and-replacement': 'general-plumbing-services',
  'plumbing-fixture-upgrades': 'general-plumbing-services',
  'plumbing-repair': 'general-plumbing-services',
  'pressure-pump-installation': 'pump-services',
  'professional-plumbing-contractor': 'general-plumbing-services',
  'pvc-pipe-repair': 'general-plumbing-services',
  'residential-plumbing': 'residential-plumbing',
  'restaurant-plumbing-service': 'commercial-plumbing',
  'rooter-service': 'specialized-plumbing-services',
  'same-day-plumber': 'emergency-plumbing',
  'sewage-and-sump-pump-services': 'pump-services',
  'sewage-pump-maintenance': 'pump-services',
  'shower-repair': 'residential-plumbing',
  'sink-repair': 'residential-plumbing',
  'slab-leak-repair': 'specialized-plumbing-services',
  'stuart-turner-pump-repair': 'pump-services',
  'submersible-pump-repair': 'pump-services',
  'sump-pump-repair': 'pump-services',
  'swimming-pool-pump-repair': 'pump-services',
  'toilet-installation': 'residential-plumbing',
  'toilet-repair': 'residential-plumbing',
  'transfer-pump-repair': 'pump-services',
  'villa-plumbing-maintenance': 'residential-plumbing',
  'washing-machine-plumbing-installation': 'residential-plumbing',
  'water-heater-installation': 'specialized-plumbing-services',
  'water-heater-repair': 'specialized-plumbing-services',
  'water-heater-services': 'specialized-plumbing-services',
  'water-leak-detection': 'specialized-plumbing-services',
  'water-pressure-regulator-replacement': 'specialized-plumbing-services',
  'water-pump-installation': 'pump-services',
  'water-pump-maintenance': 'pump-services',
  'water-pump-motor-repair': 'pump-services',
  'water-pump-pressure-switch-replacement': 'pump-services',
  'water-pump-repair': 'pump-services',
  'water-pump-replacement': 'pump-services',
  'water-pump-services': 'pump-services',
  'water-tank-cleaning': 'specialized-plumbing-services',
  'water-tank-leak-repair': 'specialized-plumbing-services',
  'water-tank-pump-repair': 'pump-services',
  'wilo-pump-repair': 'pump-services',
}

export const serviceSlugs = Object.keys(serviceCategoryMap)

export const services = serviceSlugs.map((slug) => {
  const title = slugToTitle(slug)
  return {
    slug,
    title,
    category: serviceCategoryMap[slug],
    excerpt: serviceDescription(title),
  }
})

export const pages = [
  {
    slug: 'about',
    title: 'About Us',
    excerpt:
      'SKS Plumbers is a trusted plumbing company in Dubai, delivering professional residential and commercial plumbing services since day one.',
    body: makeBlocks([
      'SKS Plumbers is one of Dubai\'s most trusted plumbing service providers. We specialize in residential, commercial, and emergency plumbing across all areas of Dubai.',
      'Our team of licensed and experienced plumbers handles everything from routine maintenance to complex pump repairs and water heater installations. We pride ourselves on fast response times, transparent pricing, and quality workmanship.',
      'Whether you need a 24/7 emergency plumber, water pump repair, drain cleaning, or a full bathroom plumbing renovation, SKS Plumbers is here to help.',
    ]),
  },
  {
    slug: 'contact',
    title: 'Contact Us',
    excerpt:
      'Get in touch with SKS Plumbers for fast, reliable plumbing services in Dubai. Available 24/7 for emergencies.',
    body: makeBlocks([
      'Need a plumber in Dubai? Contact SKS Plumbers today for fast, professional service. We are available 24/7 for emergency plumbing calls.',
      'Call us or fill out our contact form and we will get back to you promptly. We serve all areas of Dubai including Dubai Marina, JLT, Downtown, Business Bay, JVC, and more.',
    ]),
  },
]

export const posts = [
  {
    slug: 'how-to-choose-emergency-plumber-dubai',
    title: 'How to Choose an Emergency Plumber in Dubai',
    publishedAt: '2026-02-10T09:00:00.000Z',
    excerpt:
      'Need an emergency plumber in Dubai fast? Learn what to look for — licensing, response time, pricing, and 24/7 availability — before you call.',
    body: makeBlocks([
      'Plumbing emergencies in Dubai — burst pipes, overflowing toilets, or complete water pump failure — require immediate professional help. Choosing the right emergency plumber can save you time, money, and prevent further property damage.',
      'Always verify that the plumber is licensed and experienced with Dubai properties. Villas, apartments, and commercial buildings in areas like Dubai Marina, JLT, and Downtown have different plumbing systems that require specialist knowledge.',
      'Look for 24/7 availability and fast response times. A reliable emergency plumber should arrive within 60–90 minutes for urgent calls. Ask about upfront pricing before work begins to avoid surprise charges.',
      'SKS Plumbers offers licensed 24/7 emergency plumbing across all areas of Dubai. Call us anytime for burst pipe repair, drain blockages, and water pump emergencies.',
    ]),
  },
  {
    slug: 'signs-water-pump-needs-repair-dubai',
    title: '7 Signs Your Water Pump Needs Repair in Dubai',
    publishedAt: '2026-02-18T09:00:00.000Z',
    excerpt:
      'Low water pressure, strange noises, or frequent cycling? These are common signs your water pump needs repair in Dubai. Here is what to watch for.',
    body: makeBlocks([
      'Water pumps are essential in many Dubai homes and buildings, especially in villas and properties with rooftop water tanks. When a pump starts failing, the signs often appear gradually before a complete breakdown.',
      'Low water pressure throughout your home is one of the most common warning signs. If showers and taps suddenly lose pressure, your booster pump or pressure switch may need attention.',
      'Unusual noises — grinding, rattling, or loud humming — often indicate worn bearings, cavitation, or a failing motor. A pump that cycles on and off rapidly (short cycling) usually points to a pressure switch or tank issue.',
      'Leaks around the pump housing, rust-colored water, or higher electricity bills can also signal problems. Regular water pump maintenance in Dubai can extend the life of Grundfos, DAB, Wilo, and other common pump brands.',
      'Contact SKS Plumbers for professional water pump repair and maintenance across Dubai.',
    ]),
  },
  {
    slug: 'common-causes-blocked-drains-dubai',
    title: 'Common Causes of Blocked Drains in Dubai Homes',
    publishedAt: '2026-02-25T09:00:00.000Z',
    excerpt:
      'Blocked drains are one of the most common plumbing problems in Dubai. Learn the top causes and how professional drain cleaning can help.',
    body: makeBlocks([
      'Blocked drains are a frequent headache for Dubai homeowners and tenants. From kitchen sinks to bathroom showers, blockages can cause slow drainage, bad odors, and even flooding if left untreated.',
      'In kitchens, grease, food particles, and soap buildup are the main culprits. Pouring cooking oil down the drain is a common mistake that leads to stubborn clogs over time.',
      'Bathroom drains often clog due to hair, soap scum, and hard water mineral deposits — a particular issue in Dubai where water hardness can accelerate buildup inside pipes.',
      'Outdoor and floor drains can block from sand, debris, and tree roots in villa gardens. Older buildings in areas like Deira and Bur Dubai may also have aging pipe systems prone to scale buildup.',
      'Professional drain unblocking using hydro-jetting or rooter equipment is often more effective than chemical drain cleaners, which can damage pipes. SKS Plumbers offers fast drain cleaning services across Dubai.',
    ]),
  },
  {
    slug: 'water-heater-maintenance-tips-dubai',
    title: 'Water Heater Maintenance Tips for Dubai\'s Climate',
    publishedAt: '2026-03-04T09:00:00.000Z',
    excerpt:
      'Extend the life of your water heater in Dubai with these essential maintenance tips. Prevent leaks, improve efficiency, and avoid costly repairs.',
    body: makeBlocks([
      'Water heaters work hard in Dubai households, providing hot water year-round. Regular maintenance helps prevent leaks, improves energy efficiency, and extends the lifespan of your unit — whether it is an Ariston, storage tank, or instant heater.',
      'Flush your water heater annually to remove sediment buildup. Hard water in Dubai causes mineral deposits inside the tank that reduce heating efficiency and can corrode the tank lining over time.',
      'Check the pressure relief valve and anode rod periodically. A failing pressure relief valve is a safety hazard, while a depleted anode rod allows the tank to rust from the inside.',
      'Watch for warning signs: rusty water, rumbling sounds, water pooling around the base, or inconsistent hot water temperature. These often indicate it is time for water heater repair or replacement.',
      'SKS Plumbers provides water heater installation, repair, and maintenance for all major brands across Dubai. Schedule a service before small issues become expensive emergencies.',
    ]),
  },
  {
    slug: 'professional-plumber-vs-diy-dubai',
    title: 'When to Call a Professional Plumber vs DIY Repairs',
    publishedAt: '2026-03-11T09:00:00.000Z',
    excerpt:
      'Some plumbing fixes are safe to DIY, but others need a licensed plumber in Dubai. Know when to call a professional to avoid costly damage.',
    body: makeBlocks([
      'It is tempting to fix plumbing problems yourself, especially for minor issues like a dripping tap or a slow drain. However, knowing when to call a professional plumber in Dubai can prevent small problems from becoming expensive disasters.',
      'DIY is generally safe for simple tasks: replacing a shower head, tightening a loose tap handle, or using a plunger on a minor clog. Always turn off the water supply before attempting any repair.',
      'Call a licensed plumber for burst pipes, slab leaks, water heater issues, sewer line problems, and any work involving main water lines or gas-connected appliances. These jobs require specialist tools and expertise.',
      'In Dubai, unlicensed plumbing work can void building warranties and may not meet DEWA or community regulations. Professional plumbers also carry the right parts for common systems found in UAE properties.',
      'SKS Plumbers offers affordable, licensed plumbing services across Dubai — from simple repairs to complex installations. When in doubt, call us for a professional assessment.',
    ]),
  },
  {
    slug: 'commercial-plumbing-maintenance-checklist-dubai',
    title: 'Commercial Plumbing Maintenance Checklist for Dubai Businesses',
    publishedAt: '2026-03-18T09:00:00.000Z',
    excerpt:
      'A practical plumbing maintenance checklist for Dubai offices, restaurants, and commercial properties. Reduce downtime and avoid emergency repairs.',
    body: makeBlocks([
      'Commercial plumbing systems in Dubai offices, restaurants, retail spaces, and warehouses face heavy daily use. A proactive maintenance plan reduces downtime, prevents health code violations, and saves money on emergency repairs.',
      'Monthly checks should include inspecting visible pipes for leaks, testing all taps and flush valves, checking water pressure, and ensuring floor drains are clear. Restaurants should pay extra attention to grease traps and kitchen drain lines.',
      'Quarterly maintenance should cover water pump and booster system inspections, water heater servicing, backflow preventer testing, and sewer line camera inspections for older commercial buildings.',
      'Keep a log of all plumbing maintenance and repairs. This helps identify recurring issues and is valuable for property management compliance in Dubai business districts like Business Bay, DIFC, and JAFZA.',
      'SKS Plumbers provides commercial plumbing maintenance contracts for businesses across Dubai. Contact us for a customized maintenance plan for your property.',
    ]),
  },
]

export function buildCategoryDoc(category) {
  const title = category.title
  return {
    _id: `category-${category.slug}`,
    _type: 'category',
    title,
    slug: {_type: 'slug', current: category.slug},
    description: category.description,
    body: makeBlocks([
      category.description,
      `Browse our full range of ${title.toLowerCase()} below. SKS Plumbers serves homes, villas, apartments, offices, and commercial properties across Dubai.`,
    ]),
    seo: {
      metaTitle: `${title} Dubai | SKS Plumbers`,
      metaDescription: category.description.slice(0, 160),
    },
  }
}

export function buildServiceDoc(service, categoryId) {
  const title = service.title
  const excerpt = service.excerpt
  return {
    _id: `service-${service.slug}`,
    _type: 'service',
    title,
    slug: {_type: 'slug', current: service.slug},
    category: {_type: 'reference', _ref: categoryId},
    excerpt,
    body: makeBlocks([
      excerpt,
      `Our licensed plumbers in Dubai are trained to handle all types of ${title.toLowerCase()} jobs efficiently and affordably. We use quality parts and modern equipment to ensure long-lasting results.`,
      `Contact SKS Plumbers today for a free quote on ${title.toLowerCase()} in Dubai. Same-day service available.`,
    ]),
    seo: {
      metaTitle: `${title} Dubai | SKS Plumbers`,
      metaDescription: excerpt.slice(0, 160),
    },
  }
}

export function buildPageDoc(page) {
  return {
    _id: `page-${page.slug}`,
    _type: 'page',
    title: page.title,
    slug: {_type: 'slug', current: page.slug},
    excerpt: page.excerpt,
    body: page.body,
    seo: {
      metaTitle: `${page.title} | SKS Plumbers Dubai`,
      metaDescription: page.excerpt.slice(0, 160),
    },
  }
}

export function buildPostDoc(post) {
  return {
    _id: `post-${post.slug}`,
    _type: 'post',
    title: post.title,
    slug: {_type: 'slug', current: post.slug},
    publishedAt: post.publishedAt,
    excerpt: post.excerpt,
    body: post.body,
    seo: {
      metaTitle: `${post.title} | SKS Plumbers Blog`,
      metaDescription: post.excerpt.slice(0, 160),
    },
  }
}

export const siteSettingsDoc = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  siteName: 'SKS Plumbers',
  siteUrl: SITE_URL,
  tagline: 'Professional Plumbing Services in Dubai',
  defaultSeoTitle: 'SKS Plumbers Dubai | 24/7 Emergency Plumbing Services',
  defaultSeoDescription:
    'SKS Plumbers offers professional plumbing services in Dubai. Emergency plumber, water pump repair, drain cleaning, water heater services & more. Call 24/7.',
  phone: '+971-50-000-0000',
  email: 'info@sksplumbers.com',
  address: 'Dubai, United Arab Emirates',
  city: 'Dubai',
}

export const siteHeaderDoc = {
  _id: 'siteHeader',
  _type: 'siteHeader',
  announcementText: '24/7 Emergency Plumbing in Dubai',
  showPhoneInBar: true,
  logoPrimary: 'SKS',
  logoSecondary: 'Plumbers Dubai',
  menuItems: [
    {label: 'Home', href: '/', openInNewTab: false, children: []},
    {
      label: 'Services',
      href: '/services/',
      openInNewTab: false,
      children: [
        {label: 'Emergency Plumber', href: '/services/emergency-plumber/', openInNewTab: false},
        {label: 'Water Pump Repair', href: '/services/water-pump-repair/', openInNewTab: false},
        {label: 'Drain Unblocking', href: '/services/drain-unblocking-service/', openInNewTab: false},
        {label: 'Water Heater Repair', href: '/services/water-heater-repair/', openInNewTab: false},
        {label: 'View All Services', href: '/services/', openInNewTab: false},
      ],
    },
    {
      label: 'Categories',
      href: '/categories/',
      openInNewTab: false,
      children: [
        {label: 'Emergency Plumbing', href: '/categories/emergency-plumbing/', openInNewTab: false},
        {label: 'Residential Plumbing', href: '/categories/residential-plumbing/', openInNewTab: false},
        {label: 'Commercial Plumbing', href: '/categories/commercial-plumbing/', openInNewTab: false},
        {label: 'Pump Services', href: '/categories/pump-services/', openInNewTab: false},
        {label: 'Specialized Services', href: '/categories/specialized-plumbing-services/', openInNewTab: false},
      ],
    },
    {label: 'Blog', href: '/blog/', openInNewTab: false, children: []},
    {label: 'About', href: '/pages/about/', openInNewTab: false, children: []},
    {label: 'Contact', href: '/pages/contact/', openInNewTab: false, children: []},
  ],
  ctaButton: {
    enabled: true,
    label: 'Get a Quote',
    href: '/pages/contact/',
    openInNewTab: false,
  },
}

export const homePageDoc = {
  _id: 'homePage',
  _type: 'homePage',
  sections: [
    {
      _type: 'homeHeroSection',
      _key: 'hero',
      heading: 'Professional Plumbing Services in Dubai',
      text: 'Licensed plumbers available 24/7. Emergency repairs, water pump services, drain cleaning & more.',
      button1Text: 'Get Free Quote',
      button1Link: '/pages/contact',
      button2Text: 'View All Services',
      button2Link: '/services',
    },
    {
      _type: 'homeServices',
      _key: 'services',
      heading: 'Our Services',
      selectedServices: [
        {_type: 'reference', _ref: 'service-emergency-plumber', _key: 's1'},
        {_type: 'reference', _ref: 'service-water-pump-repair', _key: 's2'},
        {_type: 'reference', _ref: 'service-drain-unblocking-service', _key: 's3'},
        {_type: 'reference', _ref: 'service-water-heater-repair', _key: 's4'},
        {_type: 'reference', _ref: 'service-blocked-drain-cleaning', _key: 's5'},
        {_type: 'reference', _ref: 'service-247-plumbing-service', _key: 's6'},
      ],
    },
    {
      _type: 'homeCategories',
      _key: 'categories',
      heading: 'Service Categories',
      selectedCategories: [
        {_type: 'reference', _ref: 'category-emergency-plumbing', _key: 'c1'},
        {_type: 'reference', _ref: 'category-residential-plumbing', _key: 'c2'},
        {_type: 'reference', _ref: 'category-commercial-plumbing', _key: 'c3'},
        {_type: 'reference', _ref: 'category-pump-services', _key: 'c4'},
        {_type: 'reference', _ref: 'category-specialized-plumbing-services', _key: 'c5'},
        {_type: 'reference', _ref: 'category-general-plumbing-services', _key: 'c6'},
      ],
    },
    {
      _type: 'homeBlog',
      _key: 'blog',
      heading: 'Latest from Blog',
      show: true,
      selectedPosts: [
        {_type: 'reference', _ref: 'post-how-to-choose-emergency-plumber-dubai', _key: 'p1'},
        {_type: 'reference', _ref: 'post-signs-water-pump-needs-repair-dubai', _key: 'p2'},
        {_type: 'reference', _ref: 'post-common-causes-blocked-drains-dubai', _key: 'p3'},
      ],
    },
    {
      _type: 'homeContactBanner',
      _key: 'cta',
      heading: 'Need a Plumber in Dubai?',
      description:
        'SKS Plumbers offers fast, affordable plumbing services across Dubai. Available 24/7 for emergencies.',
      buttonText: 'Get Free Quote',
      showPhone: true,
    },
  ],
}

export const siteFooterDoc = {
  _id: 'siteFooter',
  _type: 'siteFooter',
  brandTitle: 'SKS Plumbers Dubai',
  description:
    'Professional plumbing services in Dubai. Licensed plumbers available 24/7 for emergencies, repairs, and installations.',
  columns: [
    {
      title: 'Quick Links',
      links: [
        {label: 'Home', href: '/', openInNewTab: false},
        {label: 'Services', href: '/services/', openInNewTab: false},
        {label: 'Categories', href: '/categories/', openInNewTab: false},
        {label: 'Blog', href: '/blog/', openInNewTab: false},
        {label: 'About', href: '/pages/about/', openInNewTab: false},
        {label: 'Contact', href: '/pages/contact/', openInNewTab: false},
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
        {label: 'Contact Form', href: '/pages/contact/', openInNewTab: false},
        {label: 'Emergency Plumber', href: '/services/emergency-plumber/', openInNewTab: false},
        {label: '24/7 Plumbing Service', href: '/services/247-plumbing-service/', openInNewTab: false},
      ],
    },
  ],
  copyrightText: '© {year} SKS Plumbers. All rights reserved.',
  bottomNote: 'Licensed Plumbing Services in Dubai, UAE',
}

export {slugToTitle, makeBlocks, serviceDescription, categoryDescription}
