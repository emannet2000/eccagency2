"use client";

import { ArrowRight, CalendarDays, HeartHandshake, PartyPopper, Sparkles, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { CtaBand, Eyebrow, Reveal, SectionHead } from "../ui";

const GALLERY = [
  { src: "/media/events/christmas-party.jpg", title: "ECC Christmas Party", caption: "Celebrating the season with team, students and friends.", size: "wide" },
  { src: "/media/events/agents-funday.jpg", title: "Student & Agent Fun Day", caption: "A day of games, food and connection with our agents and students.", size: "tall" },
  { src: "/media/events/community-support.jpg", title: "Community Support", caption: "Showing up for our neighbours when it matters most.", size: "normal" },
  { src: "/media/events/christmas-dinner.jpg", title: "Holiday Dinner", caption: "Good food, laughter and a family-style celebration.", size: "normal" },
  { src: "/media/events/giving-back.jpg", title: "Giving Back", caption: "Sponsorships and donations that strengthen our community.", size: "normal" },
  { src: "/media/events/funday-2.jpg", title: "Fun Day Highlights", caption: "Teamwork, smiles and a little friendly competition.", size: "wide" },
  { src: "/media/events/christmas-party-2.jpg", title: "Christmas Party Moments", caption: "Dancing, prizes and holiday cheer.", size: "normal" },
  { src: "/media/events/outreach.jpg", title: "Community Outreach", caption: "Volunteering our time for causes close to our hearts.", size: "normal" },
  { src: "/media/events/community-2.jpg", title: "Together in the Community", caption: "Building stronger relationships beyond the office.", size: "normal" },
  { src: "/media/events/christmas-party-3.jpg", title: "Celebrating Together", caption: "ECC values fun, community and employee well-being.", size: "normal" },
];

const VALUES = [
  {
    icon: PartyPopper,
    title: "Fun at work",
    text: "We believe a joyful team delivers better service. From holiday parties to casual get-togethers, we make time to celebrate.",
  },
  {
    icon: HeartHandshake,
    title: "Community first",
    text: "Sponsorships, sports events, cultural events and educational outreach are part of our DNA — as volunteers and as partners.",
  },
  {
    icon: Users,
    title: "Well-being matters",
    text: "Our family-friendly, supportive environment helps our team thrive. When our people are well, our students are well served.",
  },
  {
    icon: Sparkles,
    title: "Always learning",
    text: "We attend international conferences and continuing education trainings so our advice stays accurate and current.",
  },
];

export function ActivitiesPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((current) => (current === null ? null : (current + 1) % GALLERY.length));
      if (event.key === "ArrowLeft") setLightbox((current) => (current === null ? null : (current - 1 + GALLERY.length) % GALLERY.length));
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [lightbox]);

  const active = lightbox === null ? null : GALLERY[lightbox];

  return (
    <>
      <PageHero
        eyebrow="Activities"
        crumb="Activities"
        title={
          <>
            Work hard. Give back. <em>Have fun.</em>
          </>
        }
        intro="At ECC, we value fun, community and employee well-being. Throughout the year we organize events, support local causes and celebrate the milestones that matter."
      />

      <section className="section">
        <div className="container">
          <SectionHead
            align="center"
            eyebrow="Life at ECC"
            title={
              <>
                More than an agency — <em>a community.</em>
              </>
            }
            intro="Education changes lives, and so does the community around it. Here's a glimpse of the moments that bring our team, students and partners together."
          />

          <div className="gallery-mosaic">
            {GALLERY.map((item, index) => (
              <Reveal key={item.src} delay={(index % 4) * 60} className={`gallery-item gallery-${item.size}`}>
                <button type="button" className="gallery-button" onClick={() => setLightbox(index)} aria-label={`View ${item.title}`}>
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span className="gallery-caption">
                    <strong>{item.title}</strong>
                    <small>{item.caption}</small>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container">
          <div className="values-layout">
            <Reveal>
              <SectionHead
                tone="light"
                eyebrow="What we value"
                title={
                  <>
                    People first, <em>always.</em>
                  </>
                }
                intro="Our culture shapes the way we serve students. We bring the same care to our team that we bring to every application."
              />
              <Link href="/about" className="btn btn-primary">
                Learn about ECC <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
            <div className="values-grid">
              {VALUES.map((value, index) => {
                const ValueIcon = value.icon;
                return (
                  <Reveal key={value.title} delay={index * 70} className="value-card">
                    <span className="pillar-icon">
                      <ValueIcon size={24} aria-hidden="true" />
                    </span>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="activities-cta">
            <Reveal className="activities-cta-copy">
              <Eyebrow>Community engagement</Eyebrow>
              <h2>
                Sponsoring, volunteering and <em>showing up.</em>
              </h2>
              <p>
                ECC supports community engagement, sponsorships, sports events, cultural events and educational events.
                We&apos;ve joined international conferences and continue to invest in our own learning — because strong
                communities and strong students go hand in hand.
              </p>
              <div className="activities-cta-actions">
                <Link href="/contact" className="btn btn-primary">
                  Invite ECC to your event <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link href="/partners" className="btn btn-outline">
                  View our service partners
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100} className="activities-highlight-card">
              <span className="icon-chip icon-chip-orange">
                <CalendarDays size={22} aria-hidden="true" />
              </span>
              <h3>Highlights from our year</h3>
              <ul>
                <li>
                  <strong>Christmas Party</strong>
                  <span>Team, students, agents and families celebrating together.</span>
                </li>
                <li>
                  <strong>Student &amp; Agent Fun Day</strong>
                  <span>A community day of food, games and connection.</span>
                </li>
                <li>
                  <strong>Community Support &amp; Outreach</strong>
                  <span>Giving back to the communities we call home.</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Come say hello."
        text="Drop by our Calgary or Chestermere office, or join us at an upcoming community event. We'd love to meet you."
      />

      {active ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setLightbox(null)}>
          <button type="button" className="lightbox-close" aria-label="Close image viewer" onClick={() => setLightbox(null)}>
            <X size={24} aria-hidden="true" />
          </button>
          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <img src={active.src} alt={active.title} />
            <figcaption>
              <strong>{active.title}</strong>
              <span>{active.caption}</span>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}
