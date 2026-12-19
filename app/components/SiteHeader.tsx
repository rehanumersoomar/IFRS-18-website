"use client";
// "use client" lets this part run in the browser so it can underline
// the link for the page you are on.

import Link from "next/link";
import { usePathname } from "next/navigation";

// The four pages shown in the header. Add or rename pages here.
const PAGES = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function SiteHeader() {
  const currentPath = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-title">
          IFRS 18 Ready
        </Link>
        <nav className="site-nav" aria-label="Main">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              aria-current={currentPath === page.href ? "page" : undefined}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
