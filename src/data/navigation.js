import architectureImg from '../assets/images/architecture.hd.jpg'
import architectureWideImg from '../assets/images/architecture.wide.jpg'
import contactHeroImg from '../assets/images/contact-hero.jpg'
import contactHeroWideImg from '../assets/images/contact-hero.wide.jpg'
import enterpriseImg from '../assets/images/enterprise.hd.jpg'
import enterpriseWideImg from '../assets/images/enterprise.wide.jpg'
import homeHero1Img from '../assets/images/home-hero-1.hd.jpg'
import homeHero1WideImg from '../assets/images/home-hero-1.wide.jpg'
import homeHero2Img from '../assets/images/home-hero-2.hd.jpg'
import homeHero2WideImg from '../assets/images/home-hero-2.wide.jpg'
import meetingImg from '../assets/images/meeting.hd.jpg'
import officeTowerImg from '../assets/images/office-tower.hd.jpg'
import skylineImg from '../assets/images/skyline.hd.jpg'
import teamImg from '../assets/images/team.hd.jpg'
import urbanRetailImg from '../assets/images/urban-retail.hd.jpg'

export const CORPORATE_IMAGES = {
  skyline: skylineImg,
  officeTower: officeTowerImg,
  architecture: architectureImg,
  team: teamImg,
  meeting: meetingImg,
  urbanRetail: urbanRetailImg,
  enterprise: enterpriseImg,
  contactHero: contactHeroImg,
  homeHero1: homeHero1Img,
  homeHero2: homeHero2Img,
}

export const HOME_HERO_IMAGES = [skylineImg, homeHero1Img, homeHero2Img]

// Keep portrait compositions on mobile and use true widescreen artwork for large banners.
export const DESKTOP_HERO_IMAGES = {
  [architectureImg]: architectureWideImg,
  [enterpriseImg]: enterpriseWideImg,
  [contactHeroImg]: contactHeroWideImg,
  [homeHero1Img]: homeHero1WideImg,
  [homeHero2Img]: homeHero2WideImg,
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
  phone: '+91 81398 14458',
  email: 'info@lafath.com',
  whatsappHref: 'https://wa.me/918139814458',
  mapHref: '/contact#map',
  storeHref: 'https://store.lafath.com/',
}
