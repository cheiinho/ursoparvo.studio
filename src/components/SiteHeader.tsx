/** Plain header in the page flow: always visible at the top, never over content. */
export default function SiteHeader({ children }: { children: React.ReactNode }) {
  return <header className="site-header">{children}</header>;
}
