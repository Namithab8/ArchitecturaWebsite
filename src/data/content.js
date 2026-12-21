import amalfiImg from '../img/vsr/Vrs .jpeg'
import vkImg from '../img/VK Residence/hero.jpg'
import chintamaniImg from '../img/Residence in Chintamani/hero.jpg'
import alpineImg from '../img/Interior Design/WhatsApp Image 2026-12-16 at 4.13.42 PM.jpeg'
import eventsImg from '../img/Events/WhatsApp Image 2026-12-16 at 2.24.17 PM.jpeg'

const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const projects = [
  {
    slug: 'vsr-residence',
    title: 'VSR Residence',
    category: 'Destination Wedding',
    location: 'Positano, Italy',
    year: '2025',
    image: amalfiImg,
    gallery: [
      amalfiImg,
      img('photo-1469371670807-013ccf25f16a'),
      img('photo-1522673607200-164d1b6ce486'),
      img('photo-1606216794074-735e91aa2c92'),
    ],
    description:
      'A contemporary residence that combines clean architectural lines, expansive balconies, warm wooden finishes and thoughtfully designed living spaces, creating a harmonious balance between modern elegance and everyday comfort.',
    details: {
      guests: '12 guests',
      venue: 'Private Villa, Positano',
      style: 'Coastal Minimal',
    },
  },
  {
    slug: 'vk-residence',
    title: 'VK Residence',
    category: 'Residential',
    location: 'India',
    year: '2025',
    image: vkImg,
    gallery: [vkImg],
    description:
      'A contemporary residence featuring sculptural forms, warm natural textures and refined architectural detailing, creating a seamless balance between modern sophistication and everyday living.',
    details: {
      guests: 'Family Residence',
      venue: 'Private Residence',
      style: 'Contemporary Modern',
    },
  },
  {
    slug: 'residence-in-chintamani',
    title: 'Residence in Chintamani',
    category: 'Residential',
    location: 'Chintamani, India',
    year: '2025',
    image: chintamaniImg,
    gallery: [chintamaniImg],
    description:
      'A harmonious blend of traditional architecture and modern living, featuring sloping tiled roofs, spacious verandas, elegant craftsmanship and beautifully integrated landscaped surroundings.',
    details: {
      guests: 'Family Residence',
      venue: 'Chintamani, Karnataka',
      style: 'Traditional Contemporary',
    },
  },
  {
    slug: 'interior-design',
    title: 'Interior Design',
    category: 'Mountain Wedding',
    location: 'Zermatt, Switzerland',
    year: '2024',
    image: alpineImg,
    gallery: [
      alpineImg,
      img('photo-1519225421980-715cb0215aed'),
      img('photo-1522673607200-164d1b6ce486'),
    ],
    description:
      'Thoughtfully designed interiors that combine refined materials, elegant furnishings, functional layouts and ambient lighting to create comfortable, sophisticated and timeless living spaces.',
    details: {
      guests: '80 guests',
      venue: 'Chalet Zermatt, Switzerland',
      style: 'Alpine Rustic',
    },
  },
  {
    slug: 'events',
    title: 'Events',
    category: 'Desert Wedding',
    location: 'Jaisalmer, India',
    year: '2024',
    image: eventsImg,
    gallery: [
      eventsImg,
      img('photo-1511285560929-80b456fea0bc'),
      img('photo-1606216794074-735e91aa2c92'),
    ],
    description:
      'Immersive event experiences brought to life through creative architectural installations, artistic floral arrangements, bespoke décor and thoughtfully curated details that make every celebration memorable.',
    details: {
      guests: '250 guests',
      venue: 'Desert Camp, Jaisalmer',
      style: 'Desert Bohemian',
    },
  },
]

export const services = [
  {
    slug: 'wedding-planning',
    title: 'Wedding Planning',
    tagline: 'End-to-end design and management of your celebration.',
    image: img('photo-1511285560929-80b456fea0bc'),
    description:
      'From the first moodboard to the final farewell, our planning team orchestrates every detail — venues, vendors, timelines and guest experiences — so you can be fully present on your day.',
    offerings: [
      'Full-service planning & design',
      'Destination wedding management',
      'Vendor curation & negotiation',
      'Budget planning & allocation',
      'Guest logistics & hospitality',
    ],
  },
  {
    slug: 'floral-design',
    title: 'Floral Design',
    tagline: 'Botanical installations, mandaps and installations.',
    image: img('photo-1469371670807-013ccf25f16a'),
    description:
      'Our floral atelier composes seasonal arrangements — from intimate ceremony installations to grand ballroom ceilings — using sustainably sourced, garden-fresh blooms.',
    offerings: [
      'Ceremony & mandap florals',
      'Table centrepieces & installations',
      'Bridal bouquets & boutonnieres',
      'Entrance & stage design',
      'Sustainable sourcing',
    ],
  },
  {
    slug: 'photography-cinematography',
    title: 'Photography & Cinematography',
    tagline: 'Timeless imagery and cinematic films of your day.',
    image: img('photo-1519741497674-611481863552'),
    description:
      'An in-house team of photographers and filmmakers captures every emotion — from quiet first looks to the last dance — delivered as fine-art albums and cinematic films.',
    offerings: [
      'Fine-art wedding photography',
      'Cinematic wedding films',
      'Pre-wedding & engagement shoots',
      'Drone & aerial coverage',
      'Album design & delivery',
    ],
  },
  {
    slug: 'catering-experiences',
    title: 'Catering & Experiences',
    tagline: 'Curated menus and unforgettable guest experiences.',
    image: img('photo-1555244162-803834f70033'),
    description:
      'From multi-course plated dinners to live stations and late-night snack bars, our culinary team crafts menus around your story, culture and palate.',
    offerings: [
      'Multi-cuisine menu design',
      'Live cooking stations',
      'Signature cocktails & mixology',
      'Late-night snack experiences',
      'Dietary & cultural customization',
    ],
  },
  {
    slug: 'decor-styling',
    title: 'Décor & Styling',
    tagline: 'Spatial design that transforms venues into worlds.',
    image: img('photo-1519167758481-83f550bb49b3'),
    description:
      'Lighting, furniture, textiles and bespoke installations are layered to create immersive environments — from candlelit courtyards to mirrored ballrooms.',
    offerings: [
      'Lighting design',
      'Furniture & lounge styling',
      'Custom installations',
      'Tabletop & linen styling',
      'Theme & concept development',
    ],
  },
  {
    slug: 'entertainment',
    title: 'Entertainment',
    tagline: 'Artists, performers and experiences that move the room.',
    image: img('photo-1492684223066-81342ee5ff30'),
    description:
      'We curate performers and experiences — classical musicians, folk artists, DJs and interactive acts — matched to your venue, culture and energy.',
    offerings: [
      'Live bands & classical ensembles',
      'DJs & sound engineering',
      'Folk & cultural performers',
      'Interactive guest experiences',
      'Stage & production management',
    ],
  },
]

export const posts = [
  {
    slug: 'timeless-wedding-trends-2026',
    title: 'Timeless Wedding Trends for 2026',
    category: 'Trends',
    date: 'December 2025',
    readTime: '6 min read',
    image: img('photo-1519225421980-715cb0215aed'),
    excerpt:
      'Quiet luxury, garden ceremonies and candlelit dinners — the trends defining the coming wedding season.',
  },
  {
    slug: 'destination-wedding-planning-guide',
    title: 'The Art of Destination Wedding Planning',
    category: 'Planning',
    date: 'November 2025',
    readTime: '8 min read',
    image: img('photo-1519741497674-611481863552'),
    excerpt:
      'From guest logistics to local vendor curation — everything you need to plan a seamless celebration abroad.',
  },
  {
    slug: 'seasonal-floral-guide',
    title: 'A Seasonal Guide to Wedding Florals',
    category: 'Florals',
    date: 'October 2025',
    readTime: '5 min read',
    image: img('photo-1469371670807-013ccf25f16a'),
    excerpt:
      'What is in season, what lasts, and how to choose blooms that feel as considered as they look.',
  },
  {
    slug: 'lighting-your-wedding',
    title: 'Lighting: The Invisible Designer of Your Wedding',
    category: 'Design',
    date: 'September 2025',
    readTime: '7 min read',
    image: img('photo-1519167758481-83f550bb49b3'),
    excerpt:
      'How candlelight, uplighting and intelligent design transform a venue after sunset.',
  },
  {
    slug: 'cultural-wedding-traditions',
    title: 'Honouring Cultural Traditions in Modern Weddings',
    category: 'Culture',
    date: 'August 2025',
    readTime: '6 min read',
    image: img('photo-1583939003579-730e3918a45a'),
    excerpt:
      'Blending heritage rituals with contemporary design — a guide to meaningful, personal celebrations.',
  },
  {
    slug: 'sustainable-wedding-practices',
    title: 'Sustainable Practices for Thoughtful Weddings',
    category: 'Sustainability',
    date: 'July 2025',
    readTime: '5 min read',
    image: img('photo-1522673607200-164d1b6ce486'),
    excerpt:
      'Local sourcing, zero-waste florals and conscious catering — celebrating without compromise.',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const getService = (slug) => services.find((s) => s.slug === slug)
export const getPost = (slug) => posts.find((p) => p.slug === slug)
