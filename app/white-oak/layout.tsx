/**
 * White Oak scope (served for the whiteoakpetmemorials.com host via middleware).
 * Chrome is defined per route-group: (marketing) gets the site header/footer,
 * the portal gets its own lighter header.
 */
export default function WhiteOakLayout({ children }: { children: React.ReactNode }) {
  return children;
}
