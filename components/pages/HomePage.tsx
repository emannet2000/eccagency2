"use client";

import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  GraduationCap,
  MapPin,
  Phone,
  Quote,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { BootstrapData } from "@/lib/types";
import { Link } from "../router";

const SLIDES = [
  {
    line1: "ECC CONSULTING AGENCY",
    line2: "YOUR PRIMARY RESOURCE",
    line3: "TO GLOBAL SUCCESS",
    text: "ECC CONSULTING is an educational agency that collaborates with esteemed universities and colleges across the world. Focused on students success and fairness, emphasizing students freedom of choice.",
  },
  {
    line1: "HELPING STUDENTS",
    line2: "PLAN FOR A BETTER FUTURE",
    line3: "",
    text: "Serving individuals and families to support each one's success",
  },
];

const FEATURES = [
  {
    icon: GraduationCap,
    title: "Smart Classes",
    text: "All course modules offered are up to date and available in class or online. Flexible schedule and ongoing academic support from teachers and school administrators",
  },
  {
    icon: Award,
    title: "Student Loans and Grants",
    text: "Eligible individuals may apply for Student Loans or government grants depending on the course they want to take. For Domestic Students Only. For International Students lending assistance can be provided if needed. Contact your agent.",
  },
  {
    icon: BookOpen,
    title: "Student Referral Program",
    text: "Encourage your friends and family to learn and create a better future. We have amazing incentives available when you refer a student to ECC.",
  },
];

const SERVICE_LIST = [
  "International Student Visa",
  "PR and Citizen - Student School Placement",
  "International School Placement with PGWP",
  "Global Education Consultations",
  "Student Loan Funding",
  "Scholarship Funding",
  "SOP Assistance",
  "POF Assistance",
];

const FLAGS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/media/original/flags/flag-${n}.png`);
const SCHOOL_LOGOS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(
  (n) => `/media/original/schools/school-${n}.png`,
);
const VISA_PHOTOS = [
  "C306B550-8D62-4813-81B7-5B350226486B",
  "AEE98827-62E5-4D0E-B157-CFBCB0F5815D",
  "69E9152E-1D83-46A4-BCFC-DE7A6C77142A",
  "46ECD0C0-9454-474B-9C2D-E8EC44DCF541",
  "027C63FB-0431-4AB8-A254-E5C4DB5350AC",
  "7F33084E-43A2-42FF-A0A9-4ED6C87A25F1",
  "7AFCE861-39CD-4782-B4C5-6D2886735984",
].map((name) => `/media/original/visa/${name}.jpeg`);

export function HomePage({ data }: { data: BootstrapData }) {
  const { testimonials } = data;
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((value) => (value + 1) % SLIDES.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[slide];
  const featured = testimonials.slice(0, 6);

  return (
    <div className="orig-home">
      {/* ------------------------------ HERO SLIDER ------------------------------ */}
      <section className="orig-hero">
        <div className="orig-hero-bg" aria-hidden="true" />
        <div className="container orig-hero-inner">
          <div className="orig-hero-slide" key={slide}>
            <h1>
              <span className="orig-hero-line">{current.line1}</span>
              <br />
              {current.line2 ? (
                <>
                  <span className="orig-hero-outline">{current.line2}</span>
                  <br />
                </>
              ) : null}
              {current.line3 ? <span className="orig-hero-line">{current.line3}</span> : null}
            </h1>
            <p>{current.text}</p>
            <div className="orig-hero-actions">
              <Link href="/contact" className="orig-btn orig-btn-orange">
                CONTACT US <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/apply" className="orig-btn orig-btn-outline">
                APPLY NOW
              </Link>
            </div>
          </div>
        </div>
        <div className="orig-hero-dots" role="tablist" aria-label="Hero slides">
          {SLIDES.map((item, index) => (
            <button
              key={item.line1}
              type="button"
              role="tab"
              aria-selected={index === slide}
              aria-label={`Show slide ${index + 1}`}
              className={index === slide ? "is-active" : undefined}
              onClick={() => setSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* ------------------------------ FEATURE CARDS ---------------------------- */}
      <section className="orig-features">
        <div className="container orig-features-grid">
          {FEATURES.map((feature) => {
            const IconCmp = feature.icon;
            return (
              <article key={feature.title} className="orig-feature-card">
                <span className="orig-feature-icon">
                  <IconCmp size={26} aria-hidden="true" />
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* -------------------------------- ABOUT --------------------------------- */}
      <section className="orig-about">
        <div className="container orig-about-grid">
          <div className="orig-about-media">
            <img
              src="/media/original/about.jpg"
              alt="Students walking in front of a university building"
              loading="lazy"
            />
          </div>
          <div className="orig-about-copy">
            <h2>ECC CONSULTING - A PLACE FOR SUCCESS</h2>
            <p>
              Our vision is to promote education opportunities to aspiring individuals who want to make a change in
              their future. We welcome international students, permanent residents, and Canadian citizens.
            </p>
            <p>
              We are affiliated with several reputable post secondary schools in Canada. This allows us to open
              numerous courses in business management, information technology, finance, health care, hospitality, and
              wellness.
            </p>
            <p>
              Our consulting process provides high quality information and support students from start to finish. Our
              process follows thorough process in assessments, registrations, admissions, and also providing support to
              international students&apos; travel and accommodation arrangements.
            </p>
            <p>We are an accredited organization serving individuals and families to support each one&apos;s success</p>
            <Link href="/about" className="orig-btn orig-btn-orange">
              LEARN MORE ABOUT US <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------- FLAGS --------------------------------- */}
      <section className="orig-flags">
        <div className="container">
          <h2>ACCEPTING INTERNATIONAL STUDENTS FROM ALL OVER THE WORLD</h2>
          <div className="orig-flag-row">
            {FLAGS.map((flag, index) => (
              <img key={flag} src={flag} alt={`Study destination ${index + 1}`} loading="lazy" />
            ))}
          </div>
          <Link href="/international" className="orig-btn orig-btn-outline orig-btn-sm">
            EXPLORE INTERNATIONAL SCHOOLS
          </Link>
        </div>
      </section>

      {/* ------------------------------- SERVICES ------------------------------- */}
      <section className="orig-services">
        <div className="container orig-services-grid">
          <div className="orig-services-copy">
            <span className="orig-kicker">WE HAVE MORE TO OFFER INQUIRE TODAY</span>
            <h2>OUR SERVICES</h2>
            <ul className="orig-service-list">
              {SERVICE_LIST.map((service) => (
                <li key={service}>
                  <Check size={16} aria-hidden="true" /> {service}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="orig-btn orig-btn-orange">
              INQUIRE TODAY <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="orig-office">
            <div className="orig-office-map">
              <MapPin size={30} aria-hidden="true" />
              <strong>ECC Consulting Agency</strong>
              <span>16-1305 33 Street NE, Calgary Alberta T2A 5P1</span>
              <span>265 Hawkmere, Chestermere, AB T1X 0B9</span>
              <a href="tel:+14034536780">
                <Phone size={14} aria-hidden="true" /> 403-453-6780
              </a>
            </div>
            <p className="orig-office-caption">OUR OFFICE</p>
          </div>
        </div>
      </section>

      {/* --------------------------- AFFILIATED SCHOOLS ------------------------- */}
      <section className="orig-schools">
        <div className="container">
          <h2>AFFILIATED SCHOOLS</h2>
          <div className="orig-logo-row">
            {SCHOOL_LOGOS.map((logo, index) => (
              <span key={logo} className="orig-logo-tile">
                <img src={logo} alt={`Affiliated school ${index + 1}`} loading="lazy" />
              </span>
            ))}
          </div>
          <Link href="/domestic" className="orig-btn orig-btn-outline orig-btn-sm">
            VIEW DOMESTIC SCHOOLS
          </Link>
        </div>
      </section>

      {/* ----------------------------- ACCREDITATION ---------------------------- */}
      <section className="orig-accred">
        <div className="container">
          <p className="orig-accred-kicker">ICEF ACCREDITED. PARTNER WITH CICC LICENSED IMMIGRATION CONSULTANT</p>
          <h2>
            WE ARE AN ACCREDITED ORGANIZATION SERVING INDIVIDUALS AND FAMILIES TO SUPPORT EACH ONE&apos;S SUCCESS.
          </h2>
          <div className="orig-accred-logos">
            <img src="/media/original/cccg.png" alt="CCG #1529, USCG #497 and ICEF Agency Status #5246" loading="lazy" />
            <img src="/media/original/icef.png" alt="ICEF Accredited" loading="lazy" />
          </div>
        </div>
      </section>

      {/* --------------------------- APPROVED VISA STUDENTS --------------------- */}
      <section className="orig-visa">
        <div className="container">
          <h2>SOME OF OUR STUDENTS WITH APPROVED STUDENT VISA</h2>
          <div className="orig-visa-row">
            {VISA_PHOTOS.map((photo, index) => (
              <figure key={photo}>
                <img src={photo} alt={`Student with approved student visa ${index + 1}`} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ TESTIMONIALS ---------------------------- */}
      <section className="orig-testimonials">
        <div className="container">
          <h2>TESTIMONIALS</h2>
          <p className="orig-testimonials-sub">WHAT OUR STUDENTS SAY ABOUT US</p>
          <div className="orig-testimonials-grid">
            {featured.map((testimonial) => (
              <article key={testimonial.id} className="orig-testimonial">
                <Quote size={22} className="orig-testimonial-quote" aria-hidden="true" />
                <div className="orig-stars" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={14}
                      aria-hidden="true"
                      fill={index < Math.round(testimonial.rating) ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <p>{testimonial.quote}</p>
                <strong>{testimonial.name}</strong>
                {testimonial.program ? <small>{testimonial.program}</small> : null}
              </article>
            ))}
          </div>
          <div className="orig-testimonials-more">
            <Link href="/testimonials" className="orig-btn orig-btn-orange">
              READ ALL TESTIMONIALS <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
