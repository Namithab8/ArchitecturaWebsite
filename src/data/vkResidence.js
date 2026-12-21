// VK Residence — architectural project case study content.
// Images are served from /public/vk/ using the filenames below.

import vkHero from '../img/VK Residence/hero.jpg'
import vkConcept from '../img/VK Residence/concept-sketch.jpg'
import vkElevation from '../img/VK Residence/elevation.jpg'
import vkMatWhite from '../img/VK Residence/material-white.jpg'
import vkMatWood from '../img/VK Residence/material-wood.jpg'
import vkMatStone from '../img/VK Residence/material-stone.jpg'
import vkMatMetal from '../img/VK Residence/material-metal.jpg'
import vkDetail1 from '../img/VK Residence/detail-01.jpg'
import vkDetail2 from '../img/VK Residence/detail-02.jpg'
import vkDetail3 from '../img/VK Residence/detail-03.jpg'
import vkDetail4 from '../img/VK Residence/detail-04.jpg'
import vkDetail5 from '../img/VK Residence/detail-05.jpg'
import vkAerial from '../img/VK Residence/aerial-view.jpg'

export const vkResidence = {
  slug: 'vk-residence',
  eyebrow: 'Project 02 / Residential',
  title: 'VK Residence',
  meta: 'Contemporary • Modern • Elegant',
  heroImage: vkHero,
  heroDescription:
    'VK Residence is a contemporary home that blends modern design with timeless elegance, featuring fluid forms, warm textures and thoughtful detailing.',

  overview: {
    heading: 'A Contemporary Expression of Fluid Architecture',
    image: vkAerial,
    description:
      'VK Residence explores the harmony between sculptural forms, natural textures and contemporary living. Flowing façade lines, warm walnut finishes, distinctive metal accents and thoughtfully integrated lighting create an elegant architectural identity.',
    info: [
      ['Project Name', 'VK Residence'],
      ['Project Type', 'Residential'],
      ['Design Style', 'Contemporary Modern'],
      ['Project Status', 'Under Construction'],
    ],
  },

  concept: {
    label: 'Concept Sketches — 01',
    heading: 'Concept Sketches',
    image: vkConcept,
    description:
      'The initial concept explores flowing architectural forms, curved projections, vertical metal detailing and interconnected volumes, establishing a distinctive contemporary character.',
  },

  elevation: {
    label: '2D Elevation — 02',
    heading: '2D Elevation',
    image: vkElevation,
    description:
      'The elevation translates the architectural concept into a balanced composition of curved horizontal projections, vertical accents and carefully proportioned openings.',
  },

  materials: {
    label: 'Material Palette — 03',
    heading: 'Material Palette',
    description:
      'A combination of off-white textured surfaces, natural walnut finishes, grey stone and black metal accents creates a warm and sophisticated architectural palette.',
    items: [
      { name: 'Off-White Texture Paint', image: vkMatWhite },
      { name: 'Walnut Wood Finish', image: vkMatWood },
      { name: 'Grey Stone Finish', image: vkMatStone },
      { name: 'Black Metal Accents', image: vkMatMetal },
    ],
  },

  aerial: {
    label: 'Aerial View — 04',
    heading: 'Aerial View',
    image: vkAerial,
    description:
      'The aerial perspective reveals the relationship between architectural volumes, landscaped terraces, rooftop recreational spaces and the surrounding environment.',
  },

  details: {
    label: 'Detail Showcase — 05',
    heading: 'Architectural Details',
    items: [
      { name: 'Curved Façade', image: vkDetail1 },
      { name: 'Walnut Cladding and Lighting', image: vkDetail2 },
      { name: 'Glass Balcony', image: vkDetail3 },
      { name: 'Entrance Gate', image: vkDetail4 },
      { name: 'Landscape Design', image: vkDetail5 },
    ],
  },

  status: {
    label: 'Project Status — 06',
    heading: 'Project Status',
    badge: 'Under Construction',
    subheading: 'A Vision in Progress...',
    description:
      'The design has been developed and the project is currently progressing towards realization.',
    image: vkHero,
  },

  presentation: {
    button: 'View Complete Presentation',
    image: '/vk/presentation.jpg',
    download: '/vk/presentation.jpg',
  },

  cta: {
    heading: "Let's Create a Space That Feels Like You.",
    image: vkHero,
  },
}
