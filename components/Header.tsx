"use client";

import {
  ArrowRight,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/constants";
import { FacebookIcon, InstagramIcon } from "./BrandIcons";
import { Link, useRouter } from "./router";

export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

/** Primary navigation mirrors the original eccagency.com menu. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About ECC", href: "/about" },
      { label: "Global Team", href: "/global-team" },
      { label: "Service Partners", href: "/partners" },
      { label: "Canada Marketing Team", href: "/canada-team" },
      { label: "The CEO", href: "/ceo" },
      { label: "Leadership Team", href: "/leadership" },
    ],
  },
  {
    label: "International",
    href: "/international",
    children: [
      { label: "USA", href: "/international#usa" },
      { label: "Germany", href: "/international#germany" },
      { label: "Paris", href: "/international#paris" },
      { label: "Dubai", href: "/international#dubai" },
      { label: "Europe", href: "/international#europe" },
      { label: "United Kingdom", href: "/international#uk" },
      { label: "Australia", href: "/international#australia" },
      { label: "India", href: "/international#india" },
    ],
  },
  {
    label: "Domestic",
    href: "/domestic",
    children: [
      { label: "Alberta", href: "/domestic#alberta" },
      { label: "British Columbia", href: "/domestic#bc" },
      { label: "Manitoba", href: "/domestic#manitoba" },
      { label: "Ontario", href: "/domestic#ontario" },
      { label: "Saskatchewan", href: "/domestic#sask" },
    ],
  },
  { label: "Programs", href: "/programs" },
  { label: "Activities", href: "/activities" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact Us", href: "/contact" },
];

function isActive(pathname: string, item: NavItem) {
  const paths = [item.href, ...(item.children?.map((child) => child.href.split("#")[0]) ?? [])];
  return paths.some((href) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)));
}

export function Header() {
  const { location } = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="orig-header">
      <div className="orig-header-row">
        <Link href="/" className="orig-logo" aria-label="ECC Consulting Global — home">
          <img className="orig-logo-lockup" src="/media/brand/ecc-logo.webp" alt="ECC Consulting Global" width={179} height={78} />
          <img className="orig-logo-mark" src="/media/brand/ecc-mark.webp" alt="" width={56} height={56} />
        </Link>

        <div className="orig-header-main">
          <div className="orig-topbar">
            <Link href="/apply/international" className="orig-topbar-accept">
              NOW ACCEPTING INTERNATIONAL STUDENTS
            </Link>
            <div className="orig-topbar-contact">
              <a href={SITE.phoneHref}>
                <Phone size={13} aria-hidden="true" /> Make a call : (403) 453-6780
              </a>
              <span>
                <MapPin size={13} aria-hidden="true" /> 16-1305 33 Street NE Calgary Alberta T2A 5P1
              </span>
            </div>
          </div>

          <div className="orig-navbar">
            <nav className="orig-nav" aria-label="Primary">
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.label} className={item.children ? "has-sub" : undefined}>
                    <Link href={item.href} className={isActive(location.pathname, item) ? "is-active" : undefined}>
                      {item.label}
                    </Link>
                    {item.children ? (
                      <ul className="orig-submenu">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="orig-nav-right">
              <a href="https://www.facebook.com/" className="orig-social" aria-label="Facebook" target="_blank" rel="noreferrer">
                <FacebookIcon size={16} />
              </a>
              <a href="https://www.instagram.com/" className="orig-social" aria-label="Instagram" target="_blank" rel="noreferrer">
                <InstagramIcon size={16} />
              </a>
              <Link href="/programs" className="orig-search" aria-label="Search programs">
                <Search size={17} aria-hidden="true" />
              </Link>
              <Link href="/contact" className="orig-contact-btn">
                CONTACT US <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="orig-menu-toggle"
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="orig-mobile-menu"
                onClick={() => setOpen(true)}
              >
                <Menu size={24} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {open ? (
        <div className="orig-mobile-root" id="orig-mobile-menu">
          <button type="button" className="orig-mobile-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="orig-mobile-panel" role="dialog" aria-modal="true" aria-label="Site navigation">
            <div className="orig-mobile-head">
              <img src="/media/brand/ecc-logo.webp" alt="ECC Consulting Global" width={128} height={56} />
              <button type="button" className="orig-mobile-close" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <nav className="orig-mobile-nav" aria-label="Mobile">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="orig-mobile-group">
                  <Link href={item.href} className="orig-mobile-link orig-mobile-top">
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="orig-mobile-sub">
                      {item.children.map((child) => (
                        <Link key={child.label} href={child.href} className="orig-mobile-link">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <div className="orig-mobile-quick">
                <Link href="/apply/international" className="orig-mobile-link">
                  International Application
                </Link>
                <Link href="/apply/local" className="orig-mobile-link">
                  Local Application Form
                </Link>
                <Link href="/track" className="orig-mobile-link">
                  Track Application
                </Link>
              </div>
            </nav>
            <div className="orig-mobile-foot">
              <a href={SITE.phoneHref} className="orig-btn orig-btn-orange orig-btn-block">
                <Phone size={15} aria-hidden="true" /> (403) 453-6780
              </a>
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
