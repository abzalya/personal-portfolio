import Link from "next/link";

const PAGES = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/#projects" },
  { name: "Photographs", href: "/photographs" },
  { name: "CV", href: "/cv" },
];

export default function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <Link className="site-name" href="/">
        Abzal Amirbay
      </Link>
      <nav className="site-nav" aria-label="Site">
        {PAGES.map((page) =>
          page.name === current ? (
            <span key={page.name} aria-current="page">
              {page.name}
            </span>
          ) : (
            <Link key={page.name} href={page.href}>
              {page.name}
            </Link>
          )
        )}
      </nav>
    </header>
  );
}
