"use client";

import {
  ArrowRight,
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  Loader2,
  Mail,
  Phone,
  Search,
  XCircle,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { APPLICATION_STATUS_LABELS, SITE, TRACKING_STAGES } from "@/lib/constants";
import type { TrackedApplication } from "@/lib/types";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { CtaBand, Eyebrow, Reveal } from "../ui";

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
}

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-CA", { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export function TrackPage() {
  const searchParams = useSearchParams();
  const [reference, setReference] = useState(() => (searchParams.get("reference") ?? "").toUpperCase());
  const [email, setEmail] = useState(() => searchParams.get("email") ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [application, setApplication] = useState<TrackedApplication | null>(null);
  const autoRan = useRef("");

  async function lookup(ref: string, mail: string) {
    setLoading(true);
    setError("");
    setApplication(null);
    try {
      const params = new URLSearchParams({ reference: ref.trim(), email: mail.trim() });
      const response = await fetch(`/api/applications/track?${params.toString()}`);
      const body = (await response.json()) as { application?: TrackedApplication; errors?: Record<string, string> };
      if (!response.ok || !body.application) {
        setError(body.errors?.form || "We couldn't find that application. Please check your details and try again.");
        return;
      }
      setApplication(body.application);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const ref = (searchParams.get("reference") ?? "").trim();
    const mail = (searchParams.get("email") ?? "").trim();
    if (!ref || !mail) return;
    const key = `${ref.toLowerCase()}|${mail.toLowerCase()}`;
    if (autoRan.current === key) return;
    autoRan.current = key;
    setReference(ref.toUpperCase());
    setEmail(mail);
    void lookup(ref, mail);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (loading) return;
    if (!reference.trim() || !email.trim()) {
      setError("Enter both your reference number and the email you applied with.");
      return;
    }
    void lookup(reference, email);
  }

  const currentIndex = application ? TRACKING_STAGES.findIndex((stage) => stage.status === application.status) : -1;
  const isClosed = application?.status === "declined";

  return (
    <>
      <PageHero
        eyebrow="Track application"
        crumb="Track application"
        compact
        title={
          <>
            Where are you in <em>your journey?</em>
          </>
        }
        intro="Enter your reference number and the email address you applied with to see your latest status. Your reference number starts with ECC- and was shown when you submitted your application."
      />

      <section className="section section-cream">
        <div className="container track-layout">
          <Reveal className="track-form-wrap">
            <form className="form-card" onSubmit={onSubmit} noValidate>
              <Eyebrow>Application status</Eyebrow>
              <h2>Look up your application</h2>
              <div className="form-grid">
                <div className="field field-full">
                  <label htmlFor="track-reference">Reference number</label>
                  <input
                    id="track-reference"
                    value={reference}
                    onChange={(event) => setReference(event.target.value.toUpperCase())}
                    placeholder="ECC-INT-XXXXXX"
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </div>
                <div className="field field-full">
                  <label htmlFor="track-email">Email address used to apply</label>
                  <input
                    id="track-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
              </div>
              {error ? (
                <p className="form-alert" role="alert">
                  {error}
                </p>
              ) : null}
              <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                {loading ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
                {loading ? "Checking status…" : "View my status"}
              </button>
              <p className="form-fineprint">
                Demo tip: try <strong>ECC-INT-8F3K2A</strong> with <strong>maria.santos@example.com</strong>, or submit
                a new application to get your own reference number.
              </p>
            </form>
          </Reveal>

          <div className="track-result-wrap">
            {application ? (
              <Reveal className="track-result">
                <div className="track-result-head">
                  <div>
                    <span className="track-ref">{application.reference}</span>
                    <h2>
                      {application.firstName} {application.lastName}
                    </h2>
                    <p className="track-program">
                      {application.programFirst}
                      {application.preferredSchool ? <span> · {application.preferredSchool}</span> : null}
                    </p>
                  </div>
                  <span className={`status-pill status-pill-${application.status}`}>
                    {APPLICATION_STATUS_LABELS[application.status]}
                  </span>
                </div>

                <div className="track-meta">
                  <span>
                    <CalendarDays size={15} aria-hidden="true" /> Applied {formatDate(application.createdAt)}
                  </span>
                  <span>
                    <Clock size={15} aria-hidden="true" /> Last updated {formatDateTime(application.updatedAt)}
                  </span>
                  <span>
                    <Mail size={15} aria-hidden="true" /> {application.type === "international" ? "International applicant" : "Domestic applicant"}
                  </span>
                </div>

                {isClosed ? (
                  <div className="track-closed">
                    <XCircle size={24} aria-hidden="true" />
                    <div>
                      <strong>This application is closed</strong>
                      <p>
                        Please contact our office at <a href={SITE.phoneHref}>{SITE.phone}</a> or{" "}
                        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> so we can help you explore other options.
                      </p>
                    </div>
                  </div>
                ) : (
                  <ol className="track-timeline">
                    {TRACKING_STAGES.map((stage, index) => {
                      const state = index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming";
                      return (
                        <li key={stage.status} className={`track-step track-step-${state}`}>
                          <span className="track-step-marker">
                            {state === "done" ? <Check size={15} aria-hidden="true" /> : state === "current" ? <CircleCheck size={18} aria-hidden="true" /> : index + 1}
                          </span>
                          <div>
                            <strong>{stage.label}</strong>
                            <p>{stage.description}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}

                <div className="track-result-foot">
                  <p>
                    <strong>What happens next?</strong>{" "}
                    {isClosed
                      ? "Reach out to our team to discuss your options."
                      : currentIndex >= 6
                        ? "You're all set — welcome to your new chapter! Contact us if you need anything before classes begin."
                        : "A consultant will contact you if anything is needed. Most updates happen within 1–3 business days."}
                  </p>
                  <div className="track-result-actions">
                    <a href={SITE.phoneHref} className="btn btn-outline btn-sm">
                      <Phone size={15} aria-hidden="true" /> Call ECC
                    </a>
                    <Link href="/contact" className="btn btn-primary btn-sm">
                      Message us <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ) : (
              <Reveal className="track-placeholder" delay={80}>
                <div className="track-placeholder-art" aria-hidden="true">
                  <span className="track-dot track-dot-1" />
                  <span className="track-dot track-dot-2" />
                  <span className="track-dot track-dot-3" />
                  <span className="track-dot track-dot-4" />
                  <span className="track-dot track-dot-5" />
                </div>
                <h3>Your application journey, step by step</h3>
                <p>Once you look up your application, you&apos;ll see a live timeline showing every milestone from review to enrolment.</p>
                <ul className="track-legend">
                  {TRACKING_STAGES.map((stage) => (
                    <li key={stage.status}>{stage.label}</li>
                  ))}
                </ul>
              </Reveal>
            )}

            <Reveal delay={120} className="track-help">
              <div>
                <strong>Lost your reference number?</strong>
                <p>
                  Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone} with your full name and
                  date of birth, and we&apos;ll track it down for you.
                </p>
              </div>
              <Link href="/apply" className="btn btn-navy btn-sm">
                Start a new application
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions about your application?"
        text="Our client support team is here to help — by phone, email or in person at our Calgary or Chestermere office."
      />
    </>
  );
}
