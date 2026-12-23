"use client";

import type { ReactNode } from "react";
import { Link } from "./router";

/**
 * Original eccagency.com title bar: background photograph with dark overlay,
 * white uppercase page title and a breadcrumb trail.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumb?: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="orig-page-title">
      <div className="container orig-page-title-inner">
        <h1>{title}</h1>
        <nav className="orig-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">ECC AGENCY</Link>
          <span aria-hidden="true">&gt;</span>
          <span>{crumb ?? eyebrow}</span>
        </nav>
        {intro ? <p className="orig-page-title-intro">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
