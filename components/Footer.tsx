"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { FacebookIcon, InstagramIcon } from "./BrandIcons";
import { Link } from "./router";

const EMAILS = [
  { label: "Domestic", address: "domestic.admission@eccagency.com" },
  { label: "International", address: "international.admission@eccagency.com" },
  { label: "Consultant", address: "consultant@eccagency.com" },
  { label: "Inquiry", address: "inquiry@eccagency.com" },
  { label: "Agents", address: "agents@eccagency.com" },
  { label: "Accounts", address: "accounts@eccagency.com" },
];

const IMPORTANT_LINKS = [
  { label: "International Form", href: "/apply/international" },
  { label: "Local Application Form", href: "/apply/local" },
  { label: "Contact Us", href: "/contact" },
  { label: "Programs", href: "/programs" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Track Application", href: "/track" },
];

export function Footer() {
  return (
    <footer className="orig-footer">
      <div className="orig-footer-main">
        <div className="container orig-footer-grid">
          <div className="orig-footer-col">
            <h3>Contact Us</h3>
            <p>
              <MapPin size={14} aria-hidden="true" /> 16-1305 33 Street NE
              <br />
              Calgary Alberta T2A 5P1
              <br />
              <Phone size={14} aria-hidden="true" /> 403-453-6780
            </p>
            <p>
              <MapPin size={14} aria-hidden="true" /> 265 Hawkmere
              <br />
              Chestermere, AB T1X 0B9
              <br />
              <Phone size={14} aria-hidden="true" /> 403-454-8278
            </p>
          </div>

          <div className="orig-footer-col">
            <h3>Send Us an Email</h3>
            <ul className="orig-footer-emails">
              {EMAILS.map((item) => (
                <li key={item.address}>
                  <a href={`mailto:${item.address}`}>
                    <Mail size={13} aria-hidden="true" /> {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="orig-footer-col">
            <h3>Important Links</h3>
            <ul className="orig-footer-links">
              {IMPORTANT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="orig-footer-col">
            <h3>Social Media</h3>
            <div className="orig-footer-social">
              <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">
                <FacebookIcon size={22} />
              </a>
              <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
                <InstagramIcon size={22} />
              </a>
            </div>
            <p className="orig-footer-phone">
              <a href={SITE.phoneHref}>Call us: {SITE.phone}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="orig-footer-bottom">
        <div className="container orig-footer-bottom-inner">
          <span>
            Copyright © {new Date().getFullYear()} <Link href="/">ECC Agency</Link>, All Rights Reserved.
          </span>
          <span className="orig-footer-bottom-links">
            <Link href="/apply/international">International Form</Link>
            <Link href="/apply/local">Local Application Form</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/admin">Team Login</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
