"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { CONTACT_TOPICS, FAQS, SITE } from "@/lib/constants";
import { PageHero } from "../PageHero";
import { Accordion, Eyebrow, Reveal, SectionHead } from "../ui";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (state === "loading") return;
    setErrors({});
    setState("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, topic, message }),
      });
      const body = (await response.json()) as { ok?: boolean; errors?: Record<string, string> };
      if (!response.ok) {
        setErrors(body.errors ?? { form: "Something went wrong. Please try again." });
        setState("idle");
        return;
      }
      setState("success");
    } catch {
      setErrors({ form: "Network error. Please try again." });
      setState("idle");
    }
  }

  function resetForm() {
    setName("");
    setEmail("");
    setPhone("");
    setTopic(CONTACT_TOPICS[0]);
    setMessage("");
    setState("idle");
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        crumb="Contact"
        compact
        title={
          <>
            Let&apos;s talk about <em>your future.</em>
          </>
        }
        intro="Questions about programs, applications, funding or visas? Send us a message, call us, or visit our Calgary or Chestermere office — we usually reply within one business day."
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-form-wrap">
            {state === "success" ? (
              <div className="form-card form-success">
                <span className="form-success-icon">
                  <CheckCircle2 size={30} aria-hidden="true" />
                </span>
                <h3>Message sent — thank you!</h3>
                <p>
                  We&apos;ve received your message and a member of our team will get back to you within one business
                  day. For urgent questions, call us at <a href={SITE.phoneHref}>{SITE.phone}</a>.
                </p>
                <button type="button" className="btn btn-outline" onClick={resetForm}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="form-card" onSubmit={onSubmit} noValidate>
                <Eyebrow>Send a message</Eyebrow>
                <h2>How can we help?</h2>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="c-name">
                      Full name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <p className="field-error">{errors.name}</p> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? <p className="field-error">{errors.email}</p> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="c-phone">
                      Phone number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      autoComplete="tel"
                      placeholder="(403) 555-0123"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="c-topic">What is this about?</label>
                    <select id="c-topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
                      {CONTACT_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field field-full">
                    <label htmlFor="c-message">
                      Your message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Tell us a little about your goals, your education background and how we can help."
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message ? <p className="field-error">{errors.message}</p> : null}
                  </div>
                </div>
                {errors.form ? <p className="form-alert">{errors.form}</p> : null}
                <button type="submit" className="btn btn-primary btn-lg" disabled={state === "loading"}>
                  {state === "loading" ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
                  Send message
                </button>
                <p className="form-fineprint">
                  By submitting this form you agree to be contacted by ECC Consulting Agency about your inquiry. We never
                  share your information.
                </p>
              </form>
            )}
          </Reveal>

          <div className="contact-aside">
            <Reveal className="contact-offices">
              {SITE.offices.map((office) => {
                const mapQuery = encodeURIComponent(`${office.address}, ${office.city}`);
                return (
                  <div key={office.name} className="office-card">
                    <span className="icon-chip icon-chip-orange">
                      <MapPin size={20} aria-hidden="true" />
                    </span>
                    <div className="office-card-body">
                      <h3>{office.name}</h3>
                      <p>
                        {office.address}
                        <br />
                        {office.city}
                      </p>
                      <div className="office-links">
                        <a href={office.phoneHref}>
                          <Phone size={15} aria-hidden="true" /> {office.phone}
                        </a>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Get directions <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>

            <Reveal delay={80} className="contact-hours">
              <span className="icon-chip icon-chip-navy">
                <Clock size={20} aria-hidden="true" />
              </span>
              <div>
                <h3>Office hours</h3>
                <p>
                  Monday – Friday: 9:00 am – 5:30 pm (MT)
                  <br />
                  Saturday: By appointment · Sunday: Closed
                </p>
              </div>
            </Reveal>

            <Reveal delay={140} className="contact-emails">
              <h3>
                <Mail size={18} aria-hidden="true" /> Email us directly
              </h3>
              <p className="contact-emails-intro">Reach the right team faster by choosing the right inbox:</p>
              <ul>
                {SITE.emails.map((item) => (
                  <li key={item.address}>
                    <a href={`mailto:${item.address}`}>
                      <span>
                        <strong>{item.label}</strong>
                        <small>{item.address}</small>
                      </span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-cream" id="questions">
        <div className="container faq-grid">
          <div>
            <SectionHead
              eyebrow="Common questions"
              title={
                <>
                  Quick answers, <em>before you ask.</em>
                </>
              }
              intro="Here are the questions our team hears most often. Can't find your answer? Send us a message — we're happy to help."
            />
            <div className="faq-contact-card">
              <div>
                <strong>Prefer to talk it through?</strong>
                <p>Call us at {SITE.phone} or apply online in about 10 minutes.</p>
              </div>
              <a href={SITE.phoneHref} className="btn btn-primary btn-sm">
                <Phone size={15} aria-hidden="true" /> Call now
              </a>
            </div>
          </div>
          <Reveal delay={80}>
            <Accordion items={FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
