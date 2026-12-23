export const CORPORATE_IMAGES = {
  skyline:
    'https://media.istockphoto.com/id/1351571961/photo/looking-directly-up-at-the-skyline-of-the-financial-district-in-central-london.webp?a=1&b=1&s=612x612&w=0&k=20&c=9x8J8P4v7zjtLX3I2Her_fndxqoX_hZ5Rzs0IroQhQI=',
  officeTower:
    'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  architecture:
    'https://images.unsplash.com/photo-1548783300-70b41bc84f56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  team: 'https://plus.unsplash.com/premium_photo-1661758211006-d41106e4be4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  meeting:
    'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  urbanRetail:
    'https://images.unsplash.com/photo-1552337223-9710a0e01fbc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  enterprise:
    'https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'News', to: '/news' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export const BUSINESSES = [
  {
    id: 'boutique',
    name: 'LAFATH Boutique',
    shortName: 'Boutique',
    to: '/businesses/boutique',
    status: 'Live',
    isLive: true,
    category: 'Fashion & Retail',
    image: CORPORATE_IMAGES.urbanRetail,
    imageAlt: 'LAFATH Boutique flagship retail space',
    description:
      'Curated womenswear and boutique collections crafted with timeless elegance, quality fabrics, and modern tailoring.',
    actionLabel: 'Visit Store',
  },
  {
    id: 'men',
    name: 'LAFATH Men',
    shortName: 'Men',
    to: '/businesses/men',
    status: 'Coming Soon',
    isLive: false,
    category: 'Menswear',
    image: CORPORATE_IMAGES.architecture,
    imageAlt: 'LAFATH Men contemporary retail space',
    description:
      'Refined everyday essentials and tailored menswear designed for understated confidence and lasting comfort.',
    actionLabel: 'Coming Soon',
  },
  {
    id: 'trading',
    name: 'LAFATH Trading',
    shortName: 'Trading',
    to: '/businesses/trading',
    status: 'Coming Soon',
    isLive: false,
    category: 'Commerce & Supply',
    image: CORPORATE_IMAGES.meeting,
    imageAlt: 'LAFATH Trading commercial team and global supply operations',
    description:
      'Reliable wholesale sourcing, distribution, and commercial partnerships built on transparency and timely delivery.',
    actionLabel: 'Coming Soon',
  },
  {
    id: 'garage',
    name: 'LAFATH Garage',
    shortName: 'Garage',
    to: '/businesses/garage',
    status: 'Coming Soon',
    isLive: false,
    category: 'Automotive Care',
    image: CORPORATE_IMAGES.enterprise,
    imageAlt: 'LAFATH Garage modern facility and operations',
    description:
      'Dedicated automotive maintenance, diagnostics, and detailing focused on precision workmanship and trust.',
    actionLabel: 'Coming Soon',
  },
]

export const CONTACT_INFO = {
  domain: 'group.lafath.com',
  phone: '+971 00 000 0000',
  email: 'info@lafath.com',
  whatsappHref: 'https://wa.me/',
  mapHref: '/contact#map',
  storeHref: '/businesses/boutique',
}
