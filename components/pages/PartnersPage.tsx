"use client";

import { ArrowRight, Handshake } from "lucide-react";
import type { BootstrapData } from "@/lib/types";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { CtaBand, Eyebrow, Reveal, SectionHead } from "../ui";

const PARTNER_BLURBS: Record<string, string> = {
  ApplyBoard: "A leading international student mobility platform that helps students discover and apply to schools worldwide.",
  BMO: "Banking and financial services partner supporting students with accounts, money transfers and financial planning.",
  "Duolingo English Test": "An affordable, convenient online English proficiency test accepted by many institutions.",
  Edvoy: "A digital education platform connecting students with universities and colleges around the world.",
  Flywire: "A secure global payment platform for international tuition and education-related payments.",
  "Global University Systems": "A global education network connecting students to a broad portfolio of institutions and programs.",
  "IDP | IELTS": "Co-owner of IELTS and a global leader in international education placement and English testing.",
  Konze: "A student services partner supporting students through their study journey.",
  "Onward Immigration & Employment": "Immigration and employment specialists supporting newcomers and students in Canada.",
  Quiec: "A student services partner helping students with their education and settlement needs.",
  "Rogelio Calalo": "Real estate partner providing guidance for students and families looking for housing.",
  "World Epic Travel & Tour": "Travel and tours partner helping students and families with flights, itineraries and group travel.",
  "World Financial Group": "Financial services partner helping families plan for their financial future.",
};

export function PartnersPage({ data }: { data: BootstrapData }) {
  const { partners } = data;

  return (
    <>
      <PageHero
        eyebrow="Service Partners"
        crumb="About / Service Partners"
        title={
          <>
            Trusted partners. <em>Stronger outcomes.</em>
          </>
        }
        intro="We collaborate with leading organizations in education, finance, immigration, travel and housing — so our students get complete, reliable support at every step."
      />

      <section className="section">
        <div className="container">
          <SectionHead
            align="center"
            eyebrow="Our network"
            title={
              <>
                Organizations we&apos;re proud to <em>work with.</em>
              </>
            }
            intro="From applications and English testing to banking, travel and settlement — our service partners extend what we can do for you."
          />
          <div className="partners-page-grid">
            {partners.map((partner, index) => (
              <Reveal key={partner.id} delay={(index % 3) * 70} className="partner-card">
                <div className="partner-card-logo">
                  <img src={partner.logo} alt={`${partner.name} logo`} loading="lazy" />
                </div>
                <div className="partner-card-body">
                  <span className="partner-category">{partner.category}</span>
                  <h3>{partner.name}</h3>
                  <p>{PARTNER_BLURBS[partner.name] ?? "A valued ECC service partner supporting our students and team."}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container partner-cta">
          <Reveal className="partner-cta-copy">
            <Eyebrow>Partner with ECC</Eyebrow>
            <h2>
              Let&apos;s create more <em>student success stories</em> together.
            </h2>
            <p>
              Are you an education institution, financial services provider, immigration firm, travel company or
              student-services organization? We&apos;re always open to thoughtful partnerships that put students first.
            </p>
            <div className="partner-cta-actions">
              <Link href="/contact" className="btn btn-primary">
                Become a service partner <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="mailto:inquiry@eccagency.com" className="btn btn-outline">
                Email our team
              </a>
            </div>
          </Reveal>
          <Reveal delay={100} className="partner-cta-card">
            <span className="icon-chip icon-chip-orange">
              <Handshake size={24} aria-hidden="true" />
            </span>
            <h3>Why partner with ECC?</h3>
            <ul>
              <li>Reach motivated international and domestic students</li>
              <li>Work with an ICEF-accredited, Calgary-based agency</li>
              <li>Collaborate with a global team across 10+ regions</li>
              <li>Join community, education and cultural events</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Have a question for us or our partners?"
        text="Send us a message and we'll connect you with the right person — whether you're a student, an agent or a potential partner."
      />
    </>
  );
}
