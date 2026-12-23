"use client";

import { CheckCircle2, Loader2, Quote, Search, Send, Star } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import type { BootstrapData } from "@/lib/types";
import { PageHero } from "../PageHero";
import { CtaBand, Eyebrow, Reveal, SectionHead, Stars, TestimonialCard } from "../ui";

export function TestimonialsPage({ data }: { data: BootstrapData }) {
  const { testimonials, programs } = data;
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return testimonials;
    return testimonials.filter(
      (t) => t.name.toLowerCase().includes(needle) || t.quote.toLowerCase().includes(needle) || (t.program ?? "").toLowerCase().includes(needle),
    );
  }, [testimonials, query]);

  const visible = showAll ? filtered : filtered.slice(0, 12);
  const average =
    testimonials.length > 0
      ? testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
      : 5;

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        crumb="Testimonials"
        title={
          <>
            Real students. <em>Real futures.</em>
          </>
        }
        intro="Don't take our word for it — hear from the students, graduates and families who trusted ECC with their education journey."
      />

      <section className="section">
        <div className="container">
          <div className="rating-summary">
            <Reveal className="rating-score">
              <strong>{average.toFixed(1)}</strong>
              <div>
                <Stars rating={5} size={18} />
                <span>Based on {testimonials.length} published reviews</span>
              </div>
            </Reveal>
            <Reveal delay={80} className="rating-facts">
              <div>
                <strong>47</strong>
                <span>approved student visas (2021–2023)</span>
              </div>
              <div>
                <strong>5.0</strong>
                <span>average student rating</span>
              </div>
              <div>
                <strong>15+</strong>
                <span>countries represented</span>
              </div>
            </Reveal>
          </div>

          <div className="testimonials-toolbar">
            <SectionHead
              eyebrow="Student stories"
              title={
                <>
                  What our students <em>say.</em>
                </>
              }
            />
            <div className="program-search programs-search-sm">
              <Search size={18} aria-hidden="true" />
              <label className="sr-only" htmlFor="testimonial-search">
                Search testimonials
              </label>
              <input
                id="testimonial-search"
                type="search"
                placeholder="Search by name or keyword…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setShowAll(false);
                }}
              />
            </div>
          </div>

          {visible.length > 0 ? (
            <div className="testimonials-grid testimonials-grid-all">
              {visible.map((testimonial, index) => (
                <Reveal key={testimonial.id} delay={(index % 3) * 60}>
                  <TestimonialCard testimonial={testimonial} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No reviews match “{query}”</h3>
              <p>Try another name or keyword.</p>
              <button type="button" className="btn btn-primary" onClick={() => setQuery("")}>
                Clear search
              </button>
            </div>
          )}

          {filtered.length > 12 ? (
            <div className="testimonials-more">
              <button type="button" className="btn btn-outline" onClick={() => setShowAll((value) => !value)}>
                {showAll ? "Show fewer reviews" : `Show all ${filtered.length} reviews`}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section section-cream" id="share">
        <div className="container story-share-grid">
          <Reveal className="story-share-copy">
            <Eyebrow>Share your story</Eyebrow>
            <h2>
              Your journey could be the <em>spark</em> for someone else&apos;s.
            </h2>
            <p>
              Did ECC help you get accepted, secure funding, or land in Canada? Tell us about it. Your review will be
              reviewed by our team and published on this page once approved.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" /> Takes less than a minute
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" /> Reviews are moderated before publishing
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" /> Your email is never shown publicly
              </li>
            </ul>
            <div className="story-share-quote">
              <Quote size={22} aria-hidden="true" />
              <p>“The student&apos;s success is the agency&apos;s success.”</p>
              <small>Flor Cajes-Sendon, Founder &amp; CEO</small>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <TestimonialForm programs={programs.map((p) => p.name)} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function TestimonialForm({ programs }: { programs: string[] }) {
  const [name, setName] = useState("");
  const [program, setProgram] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (state === "loading") return;
    setState("loading");
    setErrors({});
    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, program: program || null, rating, quote }),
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

  if (state === "success") {
    return (
      <div className="form-card form-success">
        <span className="form-success-icon">
          <CheckCircle2 size={30} aria-hidden="true" />
        </span>
        <h3>Thank you for sharing!</h3>
        <p>
          Your testimonial has been received and is pending review. Once approved, it will appear with our other
          student stories.
        </p>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            setName("");
            setProgram("");
            setRating(5);
            setQuote("");
            setState("idle");
          }}
        >
          Write another review
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <h3>Write a review</h3>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="t-name">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id="t-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            placeholder="e.g. Maria S."
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="t-program">Program studied (optional)</label>
          <select id="t-program" value={program} onChange={(event) => setProgram(event.target.value)}>
            <option value="">Select a program…</option>
            {programs.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field field-full">
          <span className="field-label" id="t-rating-label">
            Your rating
          </span>
          <div className="star-input" role="radiogroup" aria-labelledby="t-rating-label">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={rating === value}
                aria-label={`${value} star${value > 1 ? "s" : ""}`}
                className={`star-input-button ${value <= rating ? "is-on" : ""}`}
                onClick={() => setRating(value)}
              >
                <Star size={26} strokeWidth={1.6} aria-hidden="true" />
              </button>
            ))}
            <span className="star-input-label">{rating} / 5</span>
          </div>
          {errors.rating ? <p className="field-error">{errors.rating}</p> : null}
        </div>
        <div className="field field-full">
          <label htmlFor="t-quote">
            Your experience <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="t-quote"
            rows={5}
            value={quote}
            onChange={(event) => setQuote(event.target.value)}
            placeholder="What was your experience with ECC like?"
            aria-invalid={Boolean(errors.quote)}
          />
          {errors.quote ? <p className="field-error">{errors.quote}</p> : null}
        </div>
      </div>
      {errors.form ? <p className="form-alert">{errors.form}</p> : null}
      <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={state === "loading"}>
        {state === "loading" ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
        Submit testimonial
      </button>
      <p className="form-fineprint">By submitting, you agree that ECC may publish your name and review on this website.</p>
    </form>
  );
}
