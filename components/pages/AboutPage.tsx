"use client";

import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { ArrowLink, CtaBand, Eyebrow, Icon, Reveal, SectionHead } from "../ui";

const VALUES = [
  "Student success & fairness",
  "Freedom of choice",
  "Family-friendly service",
  "Multicultural & inclusive",
  "Community engagement",
  "Continuous learning",
];

const PILLARS = [
  {
    icon: Sparkles,
    title: "Smart Classes",
    text: "Practical guidance and preparation that helps you make confident, informed decisions about your education and career.",
  },
  {
    icon: Landmark,
    title: "Student Loans & Grants",
    text: "We help eligible domestic students understand and apply for loans and grants, and connect international students with lending options when available.",
  },
  {
    icon: HeartHandshake,
    title: "Student Referral Program",
    text: "Know someone who could use a helping hand? Our referral program rewards students and community members who connect friends and family with ECC.",
  },
];

const ACCREDITATIONS = [
  {
    title: "ICEF Accredited",
    detail: "#5246",
    text: "Recognised by the International Consultants for Education and Fairs — the global standard for education agencies.",
  },
  {
    title: "CICC Licensed Immigration Consultant",
    detail: "Partner network",
    text: "We work alongside licensed immigration consultants for study permit and immigration guidance.",
  },
  {
    title: "Canada Course Education Agent",
    detail: "CCEA · CCG #1529",
    text: "Certified in Canadian education systems, institutions and study pathways.",
  },
  {
    title: "USA Education Agent Training",
    detail: "USATC · USCG #497",
    text: "Trained and certified to advise on study opportunities in the United States.",
  },
];

const AUDIENCES = [
  {
    icon: Users,
    title: "International students",
    text: "End-to-end support from school letter of acceptance and student visa to flights, accommodation and your pathway toward Canadian permanent residency.",
    links: [
      { label: "International schools", href: "/international" },
      { label: "Apply as an international student", href: "/apply/international" },
    ],
  },
  {
    icon: Compass,
    title: "Permanent residents & citizens",
    text: "Over 100 programs across Canadian provinces, with guidance on admissions, student loans, grants and funding — and the freedom to choose your own path.",
    links: [
      { label: "Domestic schools", href: "/domestic" },
      { label: "Apply as a domestic student", href: "/apply/local" },
    ],
  },
  {
    icon: BadgeCheck,
    title: "Agents & partners",
    text: "Join a growing network of global consultants and Canadian marketing partners. We work hand in hand with you and your students at every step.",
    links: [
      { label: "Global team", href: "/global-team" },
      { label: "Become a partner", href: "/contact" },
    ],
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ECC"
        crumb="About"
        title={
          <>
            Your primary resource to <em>global success.</em>
          </>
        }
        intro="ECC Consulting Agency is an education firm working with reputable, recommended universities and colleges across Canada — focused on student success and fairness, and on your freedom of choice."
      >
        <div className="hero-actions hero-actions-tight">
          <Link href="/programs" className="btn btn-primary btn-lg">
            Explore programs <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/ceo" className="btn btn-outline-light btn-lg">
            Meet our CEO
          </Link>
        </div>
      </PageHero>

      {/* Story */}
      <section className="section">
        <div className="container story-grid">
          <Reveal className="story-copy">
            <SectionHead
              eyebrow="Our story"
              title={
                <>
                  Helping students with their <em>future.</em>
                </>
              }
            />
            <p>
              We extend a warm welcome to international students, permanent residents and Canadian citizens. Our
              affiliations with esteemed post-secondary institutions across Canada allow us to offer a wide range of
              programs in business management, information technology, finance, healthcare, hospitality and wellness.
            </p>
            <p>
              Our consultancy is built on top-tier guidance and support throughout your entire academic journey. From
              assessments and registrations to admissions, travel and accommodation arrangements for international
              students — we stay with you from your first question to your first day of class.
            </p>
            <p className="story-highlight">
              <strong>Our mission:</strong> to transform the lives of millions through education.{" "}
              <em>“Education is a never-ending process.”</em>
            </p>
            <div className="story-actions">
              <Link href="/contact" className="btn btn-primary">
                Talk to our team <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/activities" className="arrow-link">
                See our community impact
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="story-visual">
            <div className="story-photo">
              <img
                src="/media/brand/team-students.jpg"
                alt="ECC team members and students"
                loading="lazy"
                width={1200}
                height={1312}
              />
            </div>
            <div className="story-card">
              <ShieldCheck size={26} aria-hidden="true" />
              <div>
                <strong>First registered education consultant in Alberta</strong>
                <span>Founder &amp; CEO Flor Cajes-Sendon</span>
              </div>
            </div>
            <div className="story-card story-card-alt">
              <strong>47</strong>
              <span>
                approved student visas
                <small>2021 – 2023</small>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section section-cream">
        <div className="container">
          <SectionHead
            align="center"
            eyebrow="What drives us"
            title={
              <>
                Mission, vision and the <em>values</em> we live by.
              </>
            }
          />
          <div className="mv-grid">
            <Reveal className="mv-card mv-card-navy">
              <span className="mv-label">Our mission</span>
              <h3>To transform the lives of millions through education.</h3>
              <p>
                We believe education is never-ending — and that the right guidance at the right moment can change a
                person&apos;s entire trajectory.
              </p>
            </Reveal>
            <Reveal delay={90} className="mv-card mv-card-orange">
              <span className="mv-label">Our vision</span>
              <h3>Educational opportunity for everyone who wants to shape their future.</h3>
              <p>
                We share accurate information, deliver high-quality services and support students from start to
                finish — with thorough follow-up and honest assessments.
              </p>
            </Reveal>
            <Reveal delay={180} className="mv-card mv-card-light">
              <span className="mv-label">Our values</span>
              <ul className="mv-values">
                {VALUES.map((value) => (
                  <li key={value}>
                    <CheckCircle2 size={17} aria-hidden="true" /> {value}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="section">
        <div className="container">
          <div className="accred-layout">
            <div>
              <SectionHead
                eyebrow="Accreditations & certifications"
                title={
                  <>
                    Recognised, certified and <em>accountable.</em>
                  </>
                }
                intro="You're trusting us with your future. These credentials reflect our commitment to professional, ethical and up-to-date advice."
              />
              <div className="accred-logos">
                <span className="accred-logo">
                  <img src="/media/brand/icef.png" alt="ICEF Accredited" loading="lazy" />
                </span>
                <span className="accred-logo">
                  <img src="/media/brand/cccg.png" alt="CCCG" loading="lazy" />
                </span>
              </div>
            </div>
            <div className="accred-grid">
              {ACCREDITATIONS.map((item, index) => (
                <Reveal key={item.title} delay={index * 70} className="accred-card">
                  <BadgeCheck size={24} aria-hidden="true" />
                  <span className="accred-detail">{item.detail}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section section-navy">
        <div className="container">
          <SectionHead
            align="center"
            tone="light"
            eyebrow="The ECC difference"
            title={
              <>
                Three pillars of <em>student success.</em>
              </>
            }
            intro="Beyond applications and paperwork, we build long-term support systems around every student."
          />
          <div className="pillars-grid">
            {PILLARS.map((pillar, index) => {
              const PillarIcon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 90} className="pillar-card">
                  <span className="pillar-icon">
                    <PillarIcon size={26} aria-hidden="true" />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-cream" id="services">
        <div className="container">
          <SectionHead
            align="center"
            eyebrow="Our services"
            title={
              <>
                Comprehensive support, <em>start to finish.</em>
              </>
            }
            intro="Every service is delivered by experienced consultants who know the Canadian and international education landscape."
          />
          <div className="services-grid">
            {SERVICES.map((service, index) => (
              <Reveal key={service.title} delay={(index % 4) * 60} className="service-card service-card-plain">
                <span className="service-icon">
                  <Icon name={service.icon} size={24} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="section">
        <div className="container">
          <SectionHead
            align="center"
            eyebrow="Who we help"
            title={
              <>
                A place for every <em>ambition.</em>
              </>
            }
          />
          <div className="audience-grid">
            {AUDIENCES.map((audience, index) => {
              const AudienceIcon = audience.icon;
              return (
                <Reveal key={audience.title} delay={index * 80} className="audience-card">
                  <span className="icon-chip icon-chip-navy">
                    <AudienceIcon size={23} aria-hidden="true" />
                  </span>
                  <h3>{audience.title}</h3>
                  <p>{audience.text}</p>
                  <ul>
                    {audience.links.map((link) => (
                      <li key={link.href}>
                        <ArrowLink href={link.href}>{link.label}</ArrowLink>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="about-team-note">
            <Eyebrow>Our people</Eyebrow>
            <p>
              Behind ECC is a family of consultants, advisors, marketers and ambassadors across Canada and the world.
            </p>
            <div className="about-team-links">
              <Link href="/leadership" className="btn btn-outline btn-sm">
                Leadership team
              </Link>
              <Link href="/global-team" className="btn btn-outline btn-sm">
                Global team
              </Link>
              <Link href="/canada-team" className="btn btn-outline btn-sm">
                Canada team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Let's find your path together."
        text="Tell us where you are today and where you want to be. We'll map out the programs, schools and next steps that get you there."
      />
    </>
  );
}
