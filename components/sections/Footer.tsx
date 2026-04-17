import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

const quickLinks = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cream-dark bg-cream-dark/30 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <Link
            href="#top"
            className="font-display text-xl font-semibold text-brand-brown focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            {siteConfig.brandName}
          </Link>
          <p className="mt-2 max-w-xs text-sm text-muted">
            Authentic plates, quick handoffs, and delivery you can plan around.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Quick links
          </p>
          <ul className="mt-3 flex flex-col gap-2">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-brand-brown transition hover:text-brand-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Social
          </p>
          <ul className="mt-3 flex flex-col gap-2">
            <li>
              <a
                href={siteConfig.social.instagram}
                className="text-sm font-medium text-brand-brown transition hover:text-brand-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.facebook}
                className="text-sm font-medium text-brand-brown transition hover:text-brand-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.tiktok}
                className="text-sm font-medium text-brand-brown transition hover:text-brand-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-center text-xs text-muted sm:px-6">
        © {year} {siteConfig.brandName}. All rights reserved.
      </p>
    </footer>
  );
}
