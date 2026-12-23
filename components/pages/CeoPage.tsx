"use client";

import { ArrowRight, Award, BadgeCheck, GraduationCap, HeartHandshake, Quote, ShieldCheck, Sparkles } from "lucide-react";
import type { BootstrapData, TeamMember } from "@/lib/types";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { CtaBand, Eyebrow, Reveal, SectionHead } from "../ui";
import { TeamCard } from "./TeamPage";

const QUOTES = [
  { quote: "Our mission is to transform the lives of millions through education.", label: "Our mission" },
  { quote: "Education is a never-ending process.", label: "Our philosophy" },
  { quote: "The student's success is the agency's success.", label: "Our promise" },
];

const CREDENTIALS = [
  { icon: ShieldCheck, title: "First registered education consultant", detail: "Alberta, Canada" },
  { icon: BadgeCheck, title: "ICEF Accredited", detail: "#5246" },
  { icon: GraduationCap, title: "Yale University — MBA", detail: "Graduated December 2021" },
  { icon: Award, title: "Certified Education Agent", detail: "CCEA Canada · USATC USA" },
];

export function CeoPage({ data }: { data: BootstrapData }) {
  const leadership: TeamMember[] = data.team.leadership;

  return (
    <>
      <PageHero
        eyebrow="Message from the CEO"
        crumb="About / CEO"
        compact
        title={
          <>
            Building an agency <em>you can call family.</em>
          </>
        }
        intro="A note from Flor Cajes-Sendon, Founder, President & CEO of ECC Consulting Agency."
      />

      <section className="section ceo-section">
        <div className="container ceo-grid">
          <div className="ceo-aside">
            <Reveal className="ceo-portrait">
              <img src="/media/brand/flor.jpg" alt="Flor Cajes-Sendon, Founder and CEO" width={1080} height={1080} />
              <div className="ceo-nameplate">
                <strong>Flor Cajes-Sendon</strong>
                <span>Founder, President &amp; CEO</span>
              </div>
            </Reveal>
            <Reveal delay={100} className="ceo-credential-list">
              {CREDENTIALS.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div key={item.title} className="ceo-credential">
                    <span className="icon-chip icon-chip-orange">
                      <ItemIcon size={19} aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </span>
                  </div>
                );
              })}
            </Reveal>
          </div>

          <Reveal delay={80} className="ceo-letter">
            <Eyebrow>A message from Flor</Eyebrow>
            <h2>
              “ECC Consulting Agency serves as your premier destination for <em>educational consulting</em> and student
              placement services in Canada.”
            </h2>
            <p>
              Our overarching goal is to provide educational opportunities to aspiring individuals who are eager to
              shape their future. I am committed to delivering top-tier services, disseminating accurate information,
              and supporting students throughout their entire journey — with meticulous follow-up and honest
              assessment at every stage.
            </p>
            <p>
              Holding the distinction of being Calgary&apos;s first registered education consultant, accredited with
              ICEF (#5246), and a certified graduate of the Canada Course Education Agent (CCEA) and USA Education
              Agent Training Course (USATC), I bring extensive knowledge and experience to every student we serve. But
              more than credentials, I believe in being a dedicated, humble person who always prioritizes the success
              of students and our team.
            </p>
            <blockquote className="ceo-pullquote">
              <Quote size={24} aria-hidden="true" />
              <p>“The student&apos;s success is the agency&apos;s success.”</p>
            </blockquote>
            <p>
              The ECC team is self-disciplined, focused and forthright — an agency built like a family. An agency for
              everyone: accessible communication, low service charges, and high-quality service. We value
              multiculturalism, diversity of faith and background, individualism and respect for all.
            </p>
            <p>
              Supporting community engagement, sponsorships, sports, cultural and educational events is part of who
              we are. We&apos;ve joined international conferences and continue our own education so our students
              benefit from the most current advice.
            </p>
            <p>
              ECC has successfully assisted five students from the Philippines in obtaining approved student visas,
              with 47 approved student visas overall from 2021 to 2023. Whether you&apos;re a client or an agent, I
              work closely with you every step of the way.
            </p>
            <div className="ceo-signoff">
              <span className="ceo-signature">Flor Cajes-Sendon</span>
              <span>Founder, President &amp; CEO · ECC Consulting Agency</span>
            </div>

            <div className="ceo-stats">
              <div>
                <strong>47</strong>
                <span>Approved student visas, 2021–2023</span>
              </div>
              <div>
                <strong>5</strong>
                <span>Approved study visas from the Philippines in 2021</span>
              </div>
              <div>
                <strong>1st</strong>
                <span>Registered education consultant in Alberta</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-navy quotes-band">
        <div className="container">
          <SectionHead
            align="center"
            tone="light"
            eyebrow="In her words"
            title={
              <>
                The principles behind <em>every student.</em>
              </>
            }
          />
          <div className="quotes-grid">
            {QUOTES.map((item, index) => (
              <Reveal key={item.label} delay={index * 90} className="quote-card">
                <Sparkles size={22} aria-hidden="true" />
                <p>“{item.quote}”</p>
                <span>{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <SectionHead
              eyebrow="Our leadership"
              title={
                <>
                  The team who makes it <em>happen.</em>
                </>
              }
              intro="A hands-on leadership team supporting students, agents and partners every day."
            />
            <Reveal delay={100}>
              <Link href="/leadership" className="btn btn-outline">
                Meet the leadership team <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="team-grid team-grid-leadership">
            {leadership.map((member, index) => (
              <Reveal key={member.id} delay={index * 70}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container service-strip">
          <Reveal className="service-strip-card">
            <span className="icon-chip icon-chip-navy">
              <HeartHandshake size={22} aria-hidden="true" />
            </span>
            <div>
              <strong>Have questions about your application?</strong>
              <p>Our client support team replies quickly — and we speak your language.</p>
            </div>
            <Link href="/contact" className="btn btn-primary btn-sm">
              Contact us <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
