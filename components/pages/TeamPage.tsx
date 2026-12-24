"use client";

import { ArrowRight, Mail, MapPin, Users } from "lucide-react";
import type { ReactNode } from "react";
import type { BootstrapData, TeamGroup, TeamMember } from "@/lib/types";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { CtaBand, Eyebrow, Reveal, SectionHead } from "../ui";

export function TeamCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(/\s+/)
    .filter((part) => part.length > 1 && !part.includes("&"))
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <article className="team-card">
      <div className="team-photo">
        {member.photo ? (
          <img src={member.photo} alt={member.name} loading="lazy" width={640} height={760} />
        ) : (
          <div className="team-photo-fallback" aria-hidden="true">
            <img src="/media/brand/ecc-mark.webp" alt="" className="team-fallback-logo" />
            <span className="team-fallback-initials">{initials || "EC"}</span>
          </div>
        )}
        {member.location ? (
          <span className="team-location">
            <MapPin size={13} aria-hidden="true" /> {member.location}
          </span>
        ) : null}
      </div>
      <div className="team-info">
        <h3>{member.name}</h3>
        <p className="team-role">{member.role}</p>
        {member.bio ? <p className="team-bio">{member.bio}</p> : null}
        {member.email ? (
          <a href={`mailto:${member.email}`} className="team-email">
            <Mail size={14} aria-hidden="true" /> {member.email}
          </a>
        ) : null}
      </div>
    </article>
  );
}

const COPY: Record<
  TeamGroup,
  { eyebrow: string; crumb: string; title: ReactNode; intro: string; count: string; note: string }
> = {
  leadership: {
    eyebrow: "Leadership Team",
    crumb: "About / Leadership",
    title: (
      <>
        The people behind <em>ECC.</em>
      </>
    ),
    intro: "A hands-on team of education consultants, marketers and support professionals working together to help every student succeed.",
    count: "Core team",
    note: "Our leadership team works from Calgary and Chestermere, supporting students, agents and partners across Canada and around the world.",
  },
  global: {
    eyebrow: "Global Team",
    crumb: "About / Global Team",
    title: (
      <>
        Local expertise. <em>Global reach.</em>
      </>
    ),
    intro: "Our international consultants, advisors and ambassadors live and work in the regions they serve — bringing local insight to your global education journey.",
    count: "Countries & regions",
    note: "From Australia and the Middle East to the Philippines and the USA, our global team is ready to help you take your next step.",
  },
  canada: {
    eyebrow: "Canada Team",
    crumb: "About / Canada Team",
    title: (
      <>
        On the ground, <em>across Canada.</em>
      </>
    ),
    intro: "Meet our Canada marketing team and student ambassadors — trusted local contacts helping students and families navigate education options from coast to coast.",
    count: "Across Canada",
    note: "Our Canada team supports students in Alberta, British Columbia, Manitoba, Saskatchewan and Ontario. Reach out and we'll connect you with the right person.",
  },
};

export function TeamPage({ group, data, variant = "page" }: { group: TeamGroup; data: BootstrapData; variant?: "page" | "section" }) {
  const members = data.team[group];
  const copy = COPY[group];
  const email = group === "global" ? "consultants@eccagency.com" : group === "canada" ? "agents@eccagency.com" : "consultant@eccagency.com";

  const body = (
    <>
      <div className="team-meta-bar">
        <span className="team-meta-count">
          <Users size={16} aria-hidden="true" /> {members.length} {copy.count.toLowerCase()}
        </span>
        <span className="team-meta-note">{copy.note}</span>
      </div>
      <div className={`team-grid team-grid-${group}`}>
        {members.map((member, index) => (
          <Reveal key={member.id} delay={(index % 4) * 60}>
            <TeamCard member={member} />
          </Reveal>
        ))}
      </div>
      <Reveal className="team-contact-strip">
        <div>
          <Eyebrow>Get in touch</Eyebrow>
          <p>
            Connect with our {group === "global" ? "global consultants" : group === "canada" ? "Canada team" : "leadership team"} at{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </div>
        <Link href="/contact" className="btn btn-primary">
          Contact the team <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </Reveal>
    </>
  );

  if (variant === "section") {
    return <div className="container">{body}</div>;
  }

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} crumb={copy.crumb} title={copy.title} intro={copy.intro} compact />
      <section className="section">
        <div className="container">{body}</div>
      </section>
      <CtaBand
        title={group === "canada" ? "Want to join our Canada team?" : group === "global" ? "Let's grow together." : "Let's talk about your future."}
        text="Whether you're a student, an agent or a partner, we'd love to hear from you and explore how we can work together."
      />
    </>
  );
}

export function TeamHubPage({ data }: { data: BootstrapData }) {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        crumb="About / Team"
        title={
          <>
            One agency. <em>Many faces, one mission.</em>
          </>
        }
        intro="From Calgary to Cebu, Dubai to Melbourne — meet the consultants, advisors and ambassadors who make ECC a global family."
      />
      <section className="section">
        <div className="container">
          <div className="team-hub-grid">
            <Reveal className="team-hub-card">
              <span className="team-hub-count">{data.team.leadership.length}</span>
              <h2>Leadership Team</h2>
              <p>The core team guiding ECC&apos;s mission from Calgary and Chestermere.</p>
              <Link href="/leadership" className="btn btn-navy btn-sm">
                Meet leadership <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={80} className="team-hub-card">
              <span className="team-hub-count">{data.team.global.length}</span>
              <h2>Global Team</h2>
              <p>Consultants and advisors representing ECC across 10+ countries and regions.</p>
              <Link href="/global-team" className="btn btn-navy btn-sm">
                Meet the global team <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={160} className="team-hub-card">
              <span className="team-hub-count">{data.team.canada.length}</span>
              <h2>Canada Team</h2>
              <p>Marketing managers, agents and student ambassadors from Alberta to Ontario.</p>
              <Link href="/canada-team" className="btn btn-navy btn-sm">
                Meet the Canada team <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
