export function scrollToAnchor(target) {
  if (target.id === 'projects-showcase') {
    const heading = target.querySelector('h2')
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0

    if (heading) {
      const top = heading.getBoundingClientRect().top + window.scrollY - headerHeight - 12
      window.scrollTo({ top, behavior: 'smooth' })
      return
    }
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
