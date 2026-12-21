// Residence in Chintamani — architectural project case study content.
// Images are served from /public/chintamani/ using the filenames below.

import chintamaniHero from '../img/Residence in Chintamani/hero.jpg'
import chintamaniConcept from '../img/Residence in Chintamani/concept-sketch.jpg'
import chintamaniElevation from '../img/Residence in Chintamani/elevation.jpg'
import chintamaniMatTerracotta from '../img/Residence in Chintamani/material-terracotta.jpg'
import chintamaniMatCladding from '../img/Residence in Chintamani/material-cladding.jpg'
import chintamaniMatPaint from '../img/Residence in Chintamani/material-paint.jpg'
import chintamaniMatWood from '../img/Residence in Chintamani/material-wood.jpg'
import chintamaniMatStoneBase from '../img/Residence in Chintamani/material-stone-base.jpg'
import chintamaniAerial from '../img/Residence in Chintamani/aerial-view.jpg'
import chintamaniDetail1 from '../img/Residence in Chintamani/detail-01.jpg'
import chintamaniDetail2 from '../img/Residence in Chintamani/detail-02.jpg'
import chintamaniDetail3 from '../img/Residence in Chintamani/detail-03.jpg'
import chintamaniDetail4 from '../img/Residence in Chintamani/detail-04.jpg'
import chintamaniDetail5 from '../img/Residence in Chintamani/detail-05.jpg'
import chintamaniPresentation from '../img/Residence in Chintamani/WhatsApp Image 2026-12-19 at 3.24.19 PM.jpeg'

export const chintamaniResidence = {
  slug: 'residence-in-chintamani',
  eyebrow: 'Project 03 / Residential',
  title: 'Residence in Chintamani',
  meta: 'Traditional • Modern • Elegant',
  heroImage: chintamaniHero,
  heroDescription:
    'A perfect blend of tradition and modern living. A spacious and elegant residence designed with classical architectural elements, expansive open spaces and a serene landscape, offering the ideal living experience in Chintamani.',

  overview: {
    heading: 'Where Tradition Meets Modern Living',
    image: chintamaniAerial,
    description:
      'Residence in Chintamani celebrates the beauty of traditional architecture through terracotta-tiled roofs, handcrafted timber columns and natural stone finishes. Expansive verandas, landscaped gardens and thoughtfully planned outdoor spaces create a seamless connection between architecture and nature.',
    info: [
      ['Project Name', 'Residence in Chintamani'],
      ['Project Type', 'Residential'],
      ['Design Style', 'Traditional Contemporary'],
      ['Location', 'Chintamani, Karnataka'],
      ['Project Status', 'Under Construction'],
    ],
  },

  concept: {
    label: 'Concept Sketches — 01',
    heading: 'Concept Sketches',
    image: chintamaniConcept,
    description:
      'The initial concept explores layered rooflines, traditional architectural proportions, open verandas and interconnected spaces that establish the distinctive character of the residence.',
  },

  elevation: {
    label: 'Front Elevation — 02',
    heading: 'Front Elevation',
    image: chintamaniElevation,
    description:
      'The front elevation highlights the relationship between sloping terracotta roofs, decorative columns, spacious balconies and carefully balanced architectural elements.',
  },

  materials: {
    label: 'Material Palette — 03',
    heading: 'Material Palette',
    description:
      'A carefully selected combination of terracotta, natural stone, textured surfaces and rich wooden finishes brings warmth and traditional character to the residence.',
    items: [
      { name: 'Terracotta Roof Tiles', image: chintamaniMatTerracotta },
      { name: 'Stone Cladding', image: chintamaniMatCladding },
      { name: 'Premium Texture Paint', image: chintamaniMatPaint },
      { name: 'Wood Finish', image: chintamaniMatWood },
      { name: 'Stone Base', image: chintamaniMatStoneBase },
    ],
  },

  aerial: {
    label: 'Aerial View — 04',
    heading: 'Aerial View',
    image: chintamaniAerial,
    description:
      'The aerial perspective reveals the complete architectural composition, showcasing layered terracotta roofs, landscaped gardens, a swimming pool and traditional outdoor pavilions surrounded by greenery.',
  },

  details: {
    label: 'Detail Showcase — 05',
    heading: 'Architectural Details',
    items: [
      { name: 'Curved Roof and Lighting', image: chintamaniDetail1 },
      { name: 'Traditional Balcony Detailing', image: chintamaniDetail2 },
      { name: 'Decorative Timber Columns', image: chintamaniDetail3 },
      { name: 'Main Entrance', image: chintamaniDetail4 },
      { name: 'Garden Gazebo', image: chintamaniDetail5 },
    ],
  },

  status: {
    label: 'Project Status — 06',
    heading: 'Project Status',
    badge: 'Under Construction',
    subheading: 'A Vision in Progress...',
    description:
      'The design has been developed and the project is currently progressing towards realization.',
    image: chintamaniHero,
  },

  presentation: {
    button: 'View Complete Presentation',
    image: chintamaniPresentation,
    download: chintamaniPresentation,
  },

  cta: {
    heading: "Let's Create a Space That Feels Like You.",
    image: chintamaniHero,
  },
}
