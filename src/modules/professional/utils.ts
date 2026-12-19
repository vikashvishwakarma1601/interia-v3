/**
 * Active state for professional sidebar links.
 */
export function isProfessionalNavActive(
  pathname: string,
  href: string,
): boolean {
  const p = pathname.replace(/\/$/, "") || "/";

  if (href === "/professional") {
    return p === "/professional";
  }

  return p === href || p.startsWith(`${href}/`);
}
