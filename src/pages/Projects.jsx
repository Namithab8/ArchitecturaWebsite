import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/content'
import { vsrResidence } from '../data/vsrResidence'
import { vkResidence } from '../data/vkResidence'
import { chintamaniResidence } from '../data/chintamaniResidence'

const filters = ['All Projects', 'Residential', 'Interiors', 'Event Design']

const projectDescriptions = {
  'vsr-residence': {
    category: 'Residential',
    description: vsrResidence.overview.description,
  },
  'vk-residence': {
    category: 'Residential',
    description: vkResidence.overview.description,
  },
  'residence-in-chintamani': {
    category: 'Residential',
    description: chintamaniResidence.overview.description,
  },
  'interior-design': {
    category: 'Interiors',
    description: 'Creating spaces that feel as beautiful as they look.',
  },
  events: {
    category: 'Event Design',
  },
}

const portfolioProjects = projects.map((project) => ({
  ...project,
  ...projectDescriptions[project.slug],
  to: `/projects/${project.slug}`,
}))

export default function Projects() {
  const [filter, setFilter] = useState('All Projects')
  const visibleProjects =
    filter === 'All Projects'
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === filter)

  return (
    <div>
      <section className="mx-auto max-w-[1400px] px-6 pt-28 pb-6 md:px-10 md:pt-32">
        <Reveal>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-[1.02]">
            Our <span className="italic">Projects</span>
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-charcoal/70 md:text-base">
            A collection of thoughtfully designed spaces and experiences — from contemporary residences and refined interiors to immersive event environments. Each project reflects our commitment to creativity, craftsmanship and meaningful design.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-6 md:px-10">
        <div className="flex flex-wrap gap-x-3 gap-y-2 border-y border-stone/70 py-3 sm:gap-x-5">
          {filters.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                filter === category
                  ? 'text-ink border-b border-ink pb-1'
                  : 'text-taupe hover:text-ink'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-16 md:px-10 md:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <Reveal key={project.slug} className="h-full">
              <Link to={project.to} className="group flex h-full flex-col">
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-[6px] bg-[#ece8e1]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="text-[11px] tracking-[0.3em] uppercase text-taupe mb-2">
                    {project.category}
                  </p>
                  <h2 className="min-h-[2.2em] font-serif text-2xl font-light transition-all duration-500 group-hover:italic">
                    {project.title}
                  </h2>
                  <p className="mt-2 min-h-[2.8rem] max-w-xl line-clamp-2 text-sm leading-relaxed text-charcoal/70">
                    {project.subtitle || project.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
