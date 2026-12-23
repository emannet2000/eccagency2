"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Banknote,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  Code2,
  Coffee,
  FileText,
  Globe2,
  GraduationCap,
  HandCoins,
  Heart,
  HeartHandshake,
  Loader2,
  Mail,
  MapPin,
  Palette,
  Phone,
  Plane,
  Quote,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { SITE } from "@/lib/constants";
import type { Testimonial } from "@/lib/types";
import { Link } from "./router";

/* ---------------------------------- Icons --------------------------------- */

const ICONS: Record<string, LucideIcon> = {
  visa: Plane,
  placement: GraduationCap,
  briefcase: Briefcase,
  globe: Globe2,
  wallet: Wallet,
  award: Award,
  file: FileText,
  handcoins: HandCoins,
  heart: Heart,
  code: Code2,
  scale: Scale,
  palette: Palette,
  coffee: Coffee,
  check: Check,
  shield: ShieldCheck,
  sparkles: Sparkles,
  users: Users,
  book: BookOpen,
  banknote: Banknote,
  clock: Clock,
  calendar: CalendarDays,
  mail: Mail,
  phone: Phone,
  pin: MapPin,
  handshake: HeartHandshake,
  checkCircle: CircleCheck,
  badge: BadgeCheck,
  building: Building2,
};

export function Icon({ name, size = 20, strokeWidth = 1.8, className }: { name: string; size?: number; strokeWidth?: number; className?: string }) {
  const Cmp = ICONS[name] ?? Sparkles;
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

/* ---------------------------------- Reveal -------------------------------- */

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* --------------------------------- Headings ------------------------------- */

export function Eyebrow({ children, tone = "orange" }: { children: ReactNode; tone?: "orange" | "light" | "navy" }) {
  return <span className={`eyebrow eyebrow-${tone}`}>{children}</span>;
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  children?: ReactNode;
}) {
  return (
    <div className={`section-head section-head-${align} section-head-${tone}`}>
      {eyebrow ? <Eyebrow tone={tone === "light" ? "light" : "orange"}>{eyebrow}</Eyebrow> : null}
      <h2 className="section-title">{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
      {children}
    </div>
  );
}

/* ---------------------------------- Stars --------------------------------- */

export function Stars({ rating = 5, size = 15 }: { rating?: number; size?: number }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={size}
          strokeWidth={1.5}
          className={index < Math.round(rating) ? "star star-on" : "star"}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

/* ------------------------------ Testimonials ------------------------------ */

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const initials = testimonial.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return (
    <figure className="testimonial-card">
      <Quote size={28} strokeWidth={1.6} className="testimonial-quote-icon" aria-hidden="true" />
      <Stars rating={testimonial.rating} />
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption>
        <span className="testimonial-avatar" aria-hidden="true">
          {initials || "EC"}
        </span>
        <span>
          <strong>{testimonial.name}</strong>
          {testimonial.program ? <small>{testimonial.program}</small> : <small>ECC student</small>}
        </span>
      </figcaption>
    </figure>
  );
}

/* -------------------------------- Accordion ------------------------------- */

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className={`accordion-item ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span>{item.q}</span>
              <span className="accordion-icon" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div id={`faq-panel-${index}`} className="accordion-panel" role="region" hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------- Newsletter ------------------------------- */

export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (state === "loading") return;
    setState("loading");
    setMessage("");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = (await response.json()) as { ok?: boolean; created?: boolean; errors?: Record<string, string> };
      if (!response.ok) {
        setState("error");
        setMessage(data.errors?.email || data.errors?.form || "Something went wrong. Please try again.");
        return;
      }
      setState("success");
      setMessage(data.created === false ? "You're already on the list — thank you!" : "You're in! Watch your inbox for intake dates, funding tips and deadlines.");
      setEmail("");
    } catch {
      setState("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <form className="newsletter" onSubmit={onSubmit} noValidate>
      <div className="newsletter-row">
        <label className="sr-only" htmlFor={`newsletter-${source}`}>
          Email address
        </label>
        <input
          id={`newsletter-${source}`}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          aria-invalid={state === "error"}
        />
        <button type="submit" className="btn btn-primary btn-sm" disabled={state === "loading"}>
          {state === "loading" ? <Loader2 size={16} className="spin" aria-hidden="true" /> : null}
          {state === "success" ? "Subscribed" : "Subscribe"}
        </button>
      </div>
      {message ? (
        <p className={`form-note ${state === "error" ? "form-note-error" : "form-note-success"}`} role="status">
          {message}
        </p>
      ) : (
        <p className="newsletter-hint">Intake dates, funding tips and deadlines. No spam, unsubscribe anytime.</p>
      )}
    </form>
  );
}

/* --------------------------------- CtaBand -------------------------------- */

export function CtaBand({
  title = "Ready to plan your next chapter?",
  text = "Book a free, no-pressure consultation. We'll help you find the right program, school and funding pathway — whether you're in Calgary or on the other side of the world.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <div className="cta-band-bg" aria-hidden="true" />
      <div className="container cta-band-inner">
        <Reveal className="cta-band-copy">
          <Eyebrow tone="light">Let&apos;s talk</Eyebrow>
          <h2>{title}</h2>
          <p>{text}</p>
        </Reveal>
        <Reveal className="cta-band-actions" delay={120}>
          <Link href="/contact" className="btn btn-primary btn-lg">
            Book a free consultation <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href={SITE.phoneHref} className="btn btn-outline-light btn-lg">
            <Phone size={17} aria-hidden="true" /> {SITE.phone}
          </a>
          <span className="cta-band-note">
            <MapPin size={15} aria-hidden="true" /> Calgary &amp; Chestermere offices · Serving students worldwide
          </span>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- Crumbs -------------------------------- */

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`arrow-link ${className}`.trim()}>
      {children} <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
