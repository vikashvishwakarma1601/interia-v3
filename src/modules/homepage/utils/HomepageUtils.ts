/** Hash links — ensure section ids stay in sync with `HOMEPAGE_SECTION_IDS`. */
export function isHomepageSectionHash(href: string): boolean {
  return href.startsWith("#homepage-");
}
