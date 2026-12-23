"use client";

import { ArrowRight, Compass, FileText, Home, Mail } from "lucide-react";
import { useEffect } from "react";
import { Link } from "../router";

const SUGGESTIONS = [
  { href: "/", label: "Home", icon: Home, text: "Back to the start" },
  { href: "/programs", label: "Programs", icon: FileText, text: "Search career programs" },
  { href: "/international", label: "Schools", icon: Compass, text: "Explore destinations" },
  { href: "/contact", label: "Contact", icon: Mail, text: "Talk to our team" },
];

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Page not found | ECC Consulting Agency";
  }, []);

  return (
    <section className="section not-found">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>
        <h1>
          This page took a <em>study break.</em>
        </h1>
        <p>
          We couldn&apos;t find the page you were looking for. It may have moved, or the link may be out of date. Try one
          of these instead:
        </p>
        <div className="not-found-grid">
          {SUGGESTIONS.map((item) => {
            const ItemIcon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="not-found-card">
                <span className="icon-chip icon-chip-orange">
                  <ItemIcon size={20} aria-hidden="true" />
                </span>
                <strong>{item.label}</strong>
                <small>{item.text}</small>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
        <Link href="/" className="btn btn-primary btn-lg">
          Back to home <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
