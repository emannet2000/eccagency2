"use client";

import { ArrowRight, Briefcase, Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PROGRAM_CATEGORIES } from "@/lib/constants";
import type { BootstrapData, Program } from "@/lib/types";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { ArrowLink, CtaBand, Icon, Reveal, SectionHead } from "../ui";

const CATEGORY_ICON: Record<string, string> = {
  "Business & Marketing": "briefcase",
  "Health & Community": "heart",
  Technology: "code",
  "Law & Administration": "scale",
  "Design & Creative": "palette",
  "Hospitality & Wellness": "coffee",
};

const CATEGORY_SLUG: Record<string, string> = {
  "Business & Marketing": "business",
  "Health & Community": "health",
  Technology: "technology",
  "Law & Administration": "law",
  "Design & Creative": "design",
  "Hospitality & Wellness": "hospitality",
};

function ProgramCard({ program, index }: { program: Program; index: number }) {
  return (
    <Reveal as="article" delay={(index % 6) * 45} className={`program-card program-${CATEGORY_SLUG[program.category] ?? "business"}`}>
      <div className="program-card-top">
        <span className="program-icon">
          <Icon name={CATEGORY_ICON[program.category] ?? "sparkles"} size={21} />
        </span>
        <span className="program-category">{program.category}</span>
        {program.featured ? <span className="program-featured">Popular</span> : null}
      </div>
      <h3>{program.name}</h3>
      <p>{program.description}</p>
      <div className="program-card-actions">
        <Link href="/apply/international" className="program-link">
          International <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link href="/apply/local" className="program-link program-link-alt">
          Domestic <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}

export function ProgramsPage({ data }: { data: BootstrapData }) {
  const searchParams = useSearchParams();
  const { programs } = data;

  const categoryParam = searchParams.get("category") || "All";
  const queryParam = searchParams.get("q") || "";
  const initial = useMemo(
    () => ({
      category: PROGRAM_CATEGORIES.some((c) => c.name === categoryParam) ? categoryParam : "All",
      q: queryParam,
    }),
    [categoryParam, queryParam],
  );

  const [category, setCategory] = useState(initial.category);
  const [query, setQuery] = useState(initial.q);

  useEffect(() => {
    setCategory(initial.category);
    setQuery(initial.q);
  }, [initial]);

  const categories = useMemo(
    () => ["All", ...PROGRAM_CATEGORIES.map((c) => c.name)],
    [],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    map.set("All", programs.length);
    for (const program of programs) map.set(program.category, (map.get(program.category) ?? 0) + 1);
    return map;
  }, [programs]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = programs.filter((program) => {
      const inCategory = category === "All" || program.category === category;
      const inQuery =
        !needle ||
        program.name.toLowerCase().includes(needle) ||
        program.category.toLowerCase().includes(needle) ||
        program.description.toLowerCase().includes(needle);
      return inCategory && inQuery;
    });
    return [...matches].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [programs, category, query]);

  function syncUrl(nextCategory: string, nextQuery: string) {
    const params = new URLSearchParams();
    if (nextCategory !== "All") params.set("category", nextCategory);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const search = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
  }

  function chooseCategory(next: string) {
    setCategory(next);
    syncUrl(next, query);
  }

  function changeQuery(next: string) {
    setQuery(next);
    syncUrl(category, next);
  }

  function reset() {
    setCategory("All");
    setQuery("");
    syncUrl("All", "");
  }

  const hasFilters = category !== "All" || query.trim().length > 0;

  return (
    <>
      <PageHero
        eyebrow="Programs"
        crumb="Programs"
        compact
        title={
          <>
            Find a program that fits <em>your goals.</em>
          </>
        }
        intro={`Search ${programs.length} career-focused programs across business, healthcare, technology, law, design and hospitality. Filter by category or search by name — then apply in minutes.`}
      />

      <section className="section section-cream programs-explorer-section">
        <div className="container">
          <div className="programs-toolbar">
            <div className="program-search">
              <Search size={19} aria-hidden="true" />
              <label className="sr-only" htmlFor="program-search">
                Search programs
              </label>
              <input
                id="program-search"
                type="search"
                placeholder="Search programs — e.g. “Health Care Aide”, “marketing”, “network”…"
                value={query}
                onChange={(event) => changeQuery(event.target.value)}
              />
              {query ? (
                <button type="button" className="program-search-clear" aria-label="Clear search" onClick={() => changeQuery("")}>
                  <X size={17} aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <div className="programs-count" role="status">
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span>
                Showing <strong>{filtered.length}</strong> of {programs.length} programs
              </span>
            </div>
          </div>

          <div className="filter-chips" role="group" aria-label="Filter by category">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                className={`filter-chip ${category === name ? "is-active" : ""}`}
                aria-pressed={category === name}
                onClick={() => chooseCategory(name)}
              >
                {name}
                <span>{counts.get(name) ?? 0}</span>
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="programs-grid">
              {filtered.map((program, index) => (
                <ProgramCard key={program.id} program={program} index={index} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="icon-chip icon-chip-orange">
                <Briefcase size={24} aria-hidden="true" />
              </span>
              <h3>No programs match that search</h3>
              <p>Try a different keyword or category — or tell us what you&apos;re looking for and we&apos;ll help you find it.</p>
              <div className="empty-state-actions">
                <button type="button" className="btn btn-primary" onClick={reset}>
                  Clear filters
                </button>
                <Link href="/contact" className="btn btn-outline">
                  Ask a consultant
                </Link>
              </div>
            </div>
          )}

          {hasFilters && filtered.length > 0 ? (
            <div className="programs-reset">
              <button type="button" className="arrow-link arrow-link-button" onClick={reset}>
                Clear filters &amp; show all programs
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="program-help-grid">
            <Reveal className="program-help-card">
              <SectionHead
                eyebrow="Not sure what to study?"
                title={
                  <>
                    Start with your <em>strengths.</em>
                  </>
                }
                intro="Tell us what you enjoy, your education background and your career goals. We'll shortlist programs and schools that fit — and explain the funding options."
              />
              <div className="program-help-actions">
                <Link href="/contact" className="btn btn-primary">
                  Book a free consultation <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link href="/domestic" className="arrow-link">
                  Browse schools by province
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100} className="program-types-card">
              <h3>Program types available</h3>
              <ul>
                {["Bachelor's Degree", "Postgraduate Certificate & Diploma", "Open Studies", "Apprenticeship & Trades", "Academic Upgrading", "English Language Foundation"].map((item) => (
                  <li key={item}>
                    <Icon name="checkCircle" size={17} /> {item}
                  </li>
                ))}
              </ul>
              <p>Availability varies by school. Ask your consultant which type fits your goals.</p>
              <ArrowLink href="/about#services">See how we support you</ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Found a program you love?"
        text="Apply online in about 10 minutes. We'll confirm your eligibility, help with documents, and keep you updated at every stage."
      />
    </>
  );
}
