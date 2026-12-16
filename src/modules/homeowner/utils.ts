/**
 * Active state for homeowner hub sidebar links.
 */
export function isHomeownerNavActive(pathname: string, href: string): boolean {
  const p = pathname.replace(/\/$/, "") || "/";

  if (href === "/homeowner/messages") {
    return p.startsWith("/homeowner/messages");
  }

  if (href === "/homeowner") {
    return p === "/homeowner";
  }

  return p === href || p.startsWith(`${href}/`);
}
