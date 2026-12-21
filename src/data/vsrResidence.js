import heroImg from '../img/vsr/VSR modern corner villa at dusk.png'
import conceptImg from '../img/vsr/55a95e87-7b9b-4fed-9b38-4f93adce0ffc.png'
import elevationImg from '../img/vsr/bf5c9f7d-24db-4065-ab70-1201e2a20301.png'
import matWhite from '../img/vsr/Warm white matte plaster texture.png'
import matWood from '../img/vsr/Warm honey-brown teak wood grain.png'
import matStone from '../img/vsr/Charcoal stone with subtle pale veins.png'
import matGlass from '../img/vsr/Pale aqua glass texture.png'
import aerialImg from '../img/vsr/d7fbcc87-3dfb-4e25-a9cf-75576f2d0d5b.png'
import developmentImg from '../img/vsr/93a47ea1-2cc2-402f-b26a-549bcd0649a1.png'
import detail1 from '../img/vsr/detail-01-curved-facade.jpg'
import detail2 from '../img/vsr/detail-02-walnut-lighting.jpg'
import detail3 from '../img/vsr/detail-03-glass-balcony.jpg'
import detail4 from '../img/vsr/detail-04-vk-entrance.jpg'
import detail5 from '../img/vsr/detail-05-landscape-planters.jpg'

// VSR Residence — architectural project case study content.
// Drop extracted images from the presentation board into /public/vsr/
// using the filenames below, then the page picks them up automatically.

export const vsrResidence = {
  slug: 'vsr-residence',
  eyebrow: 'Project 01 / Residential',
  title: 'VSR Residence',
  meta: 'Contemporary • Modern • Elegant',
  heroImage: heroImg,
  heroDescription:
    'A contemporary architectural expression that blends modern aesthetics with functional living, designed to create a timeless home.',

  overview: {
    heading: 'A Contemporary Vision for Modern Living',
    image: aerialImg,
    description:
      'VSR Residence brings together clean architectural lines, natural materials and thoughtfully designed living spaces. Expansive balconies, glass railings, warm wooden finishes and refined structural detailing create a harmonious balance between contemporary elegance and everyday functionality.',
    info: [
      ['Project Name', 'VSR Residence'],
      ['Project Type', 'Residential'],
      ['Design Style', 'Contemporary Modern'],
      ['Project Status', 'Under Construction'],
    ],
  },

  concept: {
    label: 'Concept Sketches — 01',
    heading: 'Concept Sketches',
    image: conceptImg,
    description:
      'The initial concept explores the relationship between geometric forms, projecting balconies, vertical elements and open spaces, establishing the architectural identity of the residence.',
  },

  elevation: {
    label: '2D Elevation — 02',
    heading: '2D Elevation',
    image: elevationImg,
    description:
      'The elevation translates the architectural concept into a structured composition of balanced proportions, horizontal projections and vertical architectural features.',
  },

  materials: {
    label: 'Material Palette — 03',
    heading: 'Material Palette',
    description:
      'A carefully selected combination of textured white surfaces, warm wood finishes, natural stone and transparent glass creates a timeless architectural palette.',
    items: [
      { name: 'White Texture Paint', image: matWhite },
      { name: 'Wood Finish Cladding', image: matWood },
      { name: 'Stone Finish', image: matStone },
      { name: 'Glass Railing', image: matGlass },
    ],
  },

  development: {
    label: 'Design Development — 04',
    heading: 'Design Development',
    image: developmentImg,
    description:
      'The design development process explores the integration of architectural volumes, floor arrangements, façade elements and material finishes into a cohesive residence.',
  },

  details: {
    label: 'Detail Showcase — 05',
    heading: 'Architectural Details',
    items: [
      { name: 'Balcony and Glass Railing', image: detail3 },
      { name: 'Wooden Cladding and Wall Lighting', image: detail2 },
      { name: 'Entrance Canopy and Pergola', image: detail5 },
      { name: 'Vertical Façade and Balcony Details', image: detail1 },
      { name: 'Main Entrance Gate and Nameplate', image: detail4 },
    ],
  },

  status: {
    label: 'Project Status — 06',
    heading: 'Project Status',
    badge: 'Under Construction',
    subheading: 'A Vision in Progress...',
    description:
      'The design has been developed and the project is currently progressing towards realization.',
    image: heroImg,
  },

  presentation: {
    button: 'View Complete Presentation',
    image: '/vsr/presentation-board.jpg',
    download: '/vsr/presentation-board.jpg',
  },

  cta: {
    heading: "Let's Create a Space That Feels Like You.",
    image: heroImg,
  },
}
