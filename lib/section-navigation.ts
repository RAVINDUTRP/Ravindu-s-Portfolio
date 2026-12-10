const navigationRevealClass = "section-navigation-reveal"

export function navigateToSection(href: string): void {
  const section = document.querySelector<HTMLElement>(href)
  if (!section) return

  section.scrollIntoView({ behavior: "auto", block: "start" })
  section.classList.remove(navigationRevealClass)
  window.requestAnimationFrame(() => {
    section.classList.add(navigationRevealClass)
  })
}
