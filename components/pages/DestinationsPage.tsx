"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Globe2,
  GraduationCap,
  MapPin,
  Phone,
  School,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { BootstrapData, Destination, DestinationKind } from "@/lib/types";
import { SITE } from "@/lib/constants";
import { Link, useRouter } from "../router";
import { PageHero } from "../PageHero";
import { ArrowLink, CtaBand, Eyebrow, Reveal, SectionHead } from "../ui";

const PROGRAM_TYPES = [
  "Bachelor's Degree",
  "Open Studies",
  "Apprenticeship & Trades",
  "Academic Upgrading",
  "Secondary Graduate Programs",
  "English Language Foundation",
  "Postgraduate Certificate & Diploma",
];

const INTAKES = [
  { term: "Winter", months: "January", note: "Popular start for many diploma and degree programs." },
  { term: "Spring", months: "May / June", note: "A good option for ESL, upgrading and select programs." },
  { term: "Fall", months: "September / October", note: "The largest intake across many Canadian schools." },
];

export function DestinationsPage({ kind, data }: { kind: DestinationKind; data: BootstrapData }) {
  const { location } = useRouter();
  const destinations = data.destinations[kind];
  const isInternational = kind === "international";
  const [activeSlug, setActiveSlug] = useState(destinations[0]?.slug ?? "");

  const slugFromHash = useMemo(() => location.hash.replace(/^#/, ""), [location.hash]);

  useEffect(() => {
    if (slugFromHash && destinations.some((d) => d.slug === slugFromHash)) {
      setActiveSlug(slugFromHash);
    }
  }, [slugFromHash, destinations]);

  const active = destinations.find((d) => d.slug === activeSlug) ?? destinations[0];

  useEffect(() => {
    if (!slugFromHash || active?.slug !== slugFromHash) return;
    const target = document.getElementById(`destination-${slugFromHash}`);
    if (!target) return;
    const raf = requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, [slugFromHash, active?.slug]);

  function select(slug: string) {
    setActiveSlug(slug);
    window.history.replaceState(null, "", `${location.pathname}#${slug}`);
  }

  const applyHref = isInternational ? "/apply/international" : "/apply/local";
  const totalLogos = destinations.reduce((sum, d) => sum + d.logos.length, 0);

  return (
    <>
      <PageHero
        eyebrow={isInternational ? "International Schools" : "Domestic Schools"}
        crumb={isInternational ? "Schools / International" : "Schools / Domestic"}
        title={
          isInternational ? (
            <>
              Your future has <em>no borders.</em>
            </>
          ) : (
            <>
              Quality education, <em>closer to home.</em>
            </>
          )
        }
        intro={
          isInternational
            ? "From world-class universities to career-focused colleges, explore study destinations and partner institutions around the globe — with ECC guiding every application."
            : "From upgrading and certificates to diplomas, degrees and trades, explore colleges and universities across Canada — with ECC helping you choose, apply and fund your studies."
        }
      >
        <div className="page-hero-facts">
          <span>
            <Globe2 size={16} aria-hidden="true" /> {destinations.length} {isInternational ? "destinations" : "provinces"}
          </span>
          <span>
            <School size={16} aria-hidden="true" /> {totalLogos} partner school logos
          </span>
          <span>
            <GraduationCap size={16} aria-hidden="true" /> 100+ programs
          </span>
        </div>
      </PageHero>

      {/* Good to know */}
      <section className="section section-tight">
        <div className="container">
          <div className="good-to-know">
            <Reveal className="gtn-card gtn-card-types">
              <span className="icon-chip icon-chip-navy">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <div>
                <Eyebrow>Program types</Eyebrow>
                <h3>Pathways for every stage</h3>
                <div className="chip-list">
                  {PROGRAM_TYPES.map((type) => (
                    <span key={type} className="chip chip-static">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={90} className="gtn-card gtn-card-intakes">
              <span className="icon-chip icon-chip-orange">
                <CalendarDays size={22} aria-hidden="true" />
              </span>
              <div>
                <Eyebrow>Intakes</Eyebrow>
                <h3>When can you start?</h3>
                <div className="intake-grid">
                  {INTAKES.map((intake) => (
                    <div key={intake.term} className="intake-item">
                      <strong>{intake.term}</strong>
                      <span>{intake.months}</span>
                      <small>{intake.note}</small>
                    </div>
                  ))}
                </div>
                <p className="gtn-note">
                  {isInternational
                    ? "International intake dates and deadlines vary by school and program. Many schools also offer monthly or year-round start dates — confirm your options with a consultant."
                    : "Domestic intake dates vary by school and program. Many schools offer monthly or year-round intakes, making it easier to start when the time is right for you."}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="section section-cream destination-explorer-section">
        <div className="container">
          <SectionHead
            eyebrow={isInternational ? "Destinations" : "Provinces"}
            title={
              isInternational ? (
                <>
                  Choose your <em>destination.</em>
                </>
              ) : (
                <>
                  Choose your <em>province.</em>
                </>
              )
            }
            intro={
              isInternational
                ? "Select a destination to see what it offers and the partner institutions we work with."
                : "Select a province to explore the colleges and universities our students apply to."
            }
          />

          <div className="destination-explorer" id={`destination-${active?.slug ?? ""}`}>
            <div className="destination-tabs" role="tablist" aria-label={isInternational ? "Destinations" : "Provinces"}>
              {destinations.map((destination) => (
                <button
                  key={destination.slug}
                  type="button"
                  role="tab"
                  aria-selected={destination.slug === active?.slug}
                  className={`destination-tab ${destination.slug === active?.slug ? "is-active" : ""}`}
                  onClick={() => select(destination.slug)}
                >
                  <span className="destination-tab-code">{destination.code}</span>
                  <span className="destination-tab-text">
                    <strong>{destination.name}</strong>
                    <small>{destination.logos.length > 0 ? `${destination.logos.length} schools` : "Contact us"}</small>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ))}
              <div className="destination-tab-help">
                <strong>Not sure which {isInternational ? "country" : "province"} fits?</strong>
                <p>We&apos;ll help you compare programs, costs and pathways.</p>
                <Link href="/contact" className="arrow-link">
                  Ask a consultant <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {active ? (
              <DestinationPanel key={active.slug} destination={active} kind={kind} applyHref={applyHref} />
            ) : null}
          </div>
        </div>
      </section>

      <CtaBand
        title={isInternational ? "Ready to study abroad?" : "Ready to go back to school?"}
        text={
          isInternational
            ? "Start with our free online application. A consultant will confirm your school and program eligibility, then guide you through documents, funding and your study permit."
            : "Start with our free online application. A consultant will review your goals, confirm your eligibility, and walk you through admissions and funding options."
        }
      />
    </>
  );
}

function DestinationPanel({
  destination,
  kind,
  applyHref,
}: {
  destination: Destination;
  kind: DestinationKind;
  applyHref: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const logos = showAll ? destination.logos : destination.logos.slice(0, 15);
  const isInternational = kind === "international";

  return (
    <div className="destination-panel" role="tabpanel" aria-label={destination.name}>
      <div className="destination-panel-head">
        <div>
          <Eyebrow>{isInternational ? "International destination" : "Canadian province"}</Eyebrow>
          <h3>
            Study in <em>{destination.name}</em>
          </h3>
          <p className="destination-tagline">{destination.tagline}</p>
        </div>
        <span className="destination-code-big" aria-hidden="true">
          {destination.code}
        </span>
      </div>

      <p className="destination-description">{destination.description}</p>

      <ul className="check-list destination-highlights">
        {destination.highlights.map((highlight) => (
          <li key={highlight}>
            <CheckCircle2 size={18} aria-hidden="true" /> {highlight}
          </li>
        ))}
      </ul>

      {destination.logos.length > 0 ? (
        <>
          <div className="destination-logos-head">
            <h4>Partner schools &amp; institutions</h4>
            <span>{destination.logos.length} institutions</span>
          </div>
          <div className="destination-logos">
            {logos.map((logo, index) => (
              <span key={`${logo}-${index}`} className="logo-tile logo-tile-lg">
                <img src={logo} alt={`${destination.name} partner institution ${index + 1}`} loading="lazy" />
              </span>
            ))}
          </div>
          {destination.logos.length > 15 && !showAll ? (
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowAll(true)}>
              Show all {destination.logos.length} institutions
            </button>
          ) : null}
        </>
      ) : (
        <div className="destination-empty">
          <span className="icon-chip icon-chip-orange">
            <School size={22} aria-hidden="true" />
          </span>
          <div>
            <strong>School list coming soon</strong>
            <p>
              Our team is finalizing our {destination.name} school partners. Contact us and we&apos;ll share the
              current options and help you apply.
            </p>
          </div>
        </div>
      )}

      <div className="destination-panel-actions">
        <Link href={applyHref} className="btn btn-primary btn-lg">
          Apply for {destination.name} <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link href="/contact" className="btn btn-outline btn-lg">
          Book a consultation
        </Link>
        <a href={SITE.phoneHref} className="destination-phone">
          <Phone size={16} aria-hidden="true" /> {SITE.phone}
        </a>
      </div>

      <div className="destination-footnote">
        <span>
          <Clock size={15} aria-hidden="true" /> Intake dates vary by school and program ({isInternational ? "Winter, Spring and Fall" : "monthly and semester intakes"}).
        </span>
        <span>
          <MapPin size={15} aria-hidden="true" /> School logos represent institutions ECC students have applied to or
          partnered with. Confirm current availability with a consultant.
        </span>
      </div>
    </div>
  );
}
