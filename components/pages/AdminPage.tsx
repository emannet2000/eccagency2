"use client";

import {
  AlertCircle,
  ArrowRight,
  Check,
  CircleCheck,
  Download,
  Eye,
  EyeOff,
  FileText,
  Inbox,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Quote,
  RefreshCw,
  Search,
  Trash2,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  APPLICATION_STATUS_LABELS,
  INQUIRY_STATUS_LABELS,
  TRACKING_STAGES,
} from "@/lib/constants";
import type {
  AdminOverview,
  ApplicationRecord,
  ApplicationStatus,
  InquiryRecord,
  InquiryStatus,
  SubscriberRecord,
  Testimonial,
  TestimonialStatus,
} from "@/lib/types";
import { APPLICATION_STATUSES } from "@/lib/types";
import { Link } from "../router";
import { Stars } from "../ui";

type Tab = "overview" | "applications" | "inquiries" | "testimonials" | "subscribers";

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "applications", label: "Applications", icon: FileText },
  { id: "inquiries", label: "Inquiries", icon: Inbox },
  { id: "testimonials", label: "Testimonials", icon: Quote },
  { id: "subscribers", label: "Subscribers", icon: Mail },
];

const TESTIMONIAL_STATUS_LABELS: Record<TestimonialStatus, string> = {
  pending: "Pending review",
  approved: "Approved",
  rejected: "Rejected",
};

function formatDate(iso: string, withTime = false) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

export function AdminPage() {
  const [auth, setAuth] = useState<"loading" | "guest" | "authed">("loading");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [demoPasscode, setDemoPasscode] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [pendingOpenId, setPendingOpenId] = useState<number | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const loadOverview = useCallback(async (): Promise<boolean> => {
    const response = await fetch("/api/admin/overview", { cache: "no-store" });
    if (response.status === 401) {
      setOverview(null);
      setAuth("guest");
      return false;
    }
    if (!response.ok) throw new Error("Failed to load dashboard");
    const data = (await response.json()) as AdminOverview & { demoPasscode?: boolean };
    setOverview(data);
    setDemoPasscode(Boolean(data.demoPasscode));
    setAuth("authed");
    return true;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const demoResponse = await fetch("/api/admin/login");
        if (demoResponse.ok) {
          const demoData = (await demoResponse.json()) as { demo?: boolean };
          if (!cancelled) setDemoPasscode(Boolean(demoData.demo));
        }
        if (!cancelled) await loadOverview();
      } catch {
        if (!cancelled) {
          setAuth("guest");
          setLoginError("Could not reach the server. Please refresh and try again.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadOverview]);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    if (loggingIn) return;
    setLoginError("");
    setLoggingIn(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok) {
        setLoginError(data.error || "Login failed.");
        return;
      }
      setPasscode("");
      await loadOverview();
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function onLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setOverview(null);
    setAuth("guest");
  }

  async function onRefresh() {
    setRefreshing(true);
    try {
      const ok = await loadOverview();
      if (ok) notify("success", "Dashboard refreshed.");
    } catch {
      notify("error", "Could not refresh the dashboard.");
    } finally {
      setRefreshing(false);
    }
  }

  function handleUnauthorized() {
    setOverview(null);
    setAuth("guest");
    setLoginError("Your session expired. Please sign in again.");
  }

  const counts = useMemo(() => {
    if (!overview) return { newApps: 0, newInquiries: 0, pendingTestimonials: 0 };
    return {
      newApps: overview.applications.filter((a) => a.status === "new").length,
      newInquiries: overview.inquiries.filter((i) => i.status === "new").length,
      pendingTestimonials: overview.testimonials.filter((t) => t.status === "pending").length,
    };
  }, [overview]);

  /* ------------------------------- Auth views ------------------------------ */

  if (auth === "loading") {
    return (
      <div className="admin-gate">
        <div className="admin-gate-card admin-loading">
          <Loader2 size={28} className="spin" aria-hidden="true" />
          <p>Loading team dashboard…</p>
        </div>
      </div>
    );
  }

  if (auth === "guest" || !overview) {
    return (
      <div className="admin-gate">
        <div className="admin-gate-top">
          <Link href="/" className="brand" aria-label="Back to ECC website">
            <span className="brand-mark brand-mark-dark">
              <img src="/media/brand/ecc-mark.webp" alt="" width={42} height={42} />
            </span>
            <span className="brand-text brand-text-light">
              <strong>
                ECC<span>.</span>
              </strong>
              <span>Team Dashboard</span>
            </span>
          </Link>
          <Link href="/" className="admin-back-link">
            ← Back to website
          </Link>
        </div>
        <form className="admin-gate-card" onSubmit={onLogin} noValidate>
          <span className="admin-gate-icon">
            <Lock size={26} aria-hidden="true" />
          </span>
          <h1>Team sign in</h1>
          <p>Enter the ECC team passcode to manage applications, inquiries and student stories.</p>
          <div className="field">
            <label htmlFor="admin-passcode">Passcode</label>
            <div className="password-wrap">
              <input
                id="admin-passcode"
                type={showPasscode ? "text" : "password"}
                value={passcode}
                onChange={(event) => setPasscode(event.target.value)}
                placeholder="Enter passcode"
                autoComplete="current-password"
                autoFocus
                aria-invalid={Boolean(loginError)}
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                onClick={() => setShowPasscode((value) => !value)}
              >
                {showPasscode ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>
          {loginError ? (
            <p className="form-alert" role="alert">
              {loginError}
            </p>
          ) : null}
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loggingIn || !passcode}>
            {loggingIn ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Lock size={17} aria-hidden="true" />}
            {loggingIn ? "Signing in…" : "Sign in"}
          </button>
          {demoPasscode ? (
            <p className="admin-demo-hint">
              Demo passcode: <code>ecc2026</code> — set <code>ADMIN_PASSCODE</code> in your environment to change it.
            </p>
          ) : null}
        </form>
      </div>
    );
  }

  /* ------------------------------ Dashboard UI ----------------------------- */

  const { applications, inquiries, testimonials, subscribers } = overview;

  return (
    <div className="admin-root">
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <Link href="/" className="brand" aria-label="ECC website">
            <span className="brand-mark brand-mark-sm">
              <img src="/media/brand/ecc-mark.webp" alt="" width={38} height={38} />
            </span>
            <span className="brand-text brand-text-light">
              <strong>
                ECC<span>.</span>
              </strong>
              <span>Team Dashboard</span>
            </span>
          </Link>
          <div className="admin-topbar-actions">
            <button type="button" className="admin-top-btn" onClick={onRefresh} disabled={refreshing}>
              <RefreshCw size={16} className={refreshing ? "spin" : ""} aria-hidden="true" /> Refresh
            </button>
            <Link href="/" className="admin-top-btn">
              View website
            </Link>
            <button type="button" className="admin-top-btn admin-top-btn-logout" onClick={onLogout}>
              <LogOut size={16} aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar" aria-label="Dashboard sections">
          <nav className="admin-tabs">
            {TABS.map((item) => {
              const TabIcon = item.icon;
              const badge =
                item.id === "applications" ? counts.newApps : item.id === "inquiries" ? counts.newInquiries : item.id === "testimonials" ? counts.pendingTestimonials : 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`admin-tab ${tab === item.id ? "is-active" : ""}`}
                  onClick={() => setTab(item.id)}
                  aria-current={tab === item.id ? "page" : undefined}
                >
                  <TabIcon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                  {badge > 0 ? <span className="admin-tab-badge">{badge}</span> : null}
                </button>
              );
            })}
          </nav>
          <div className="admin-sidebar-note">
            <strong>Signed in as team</strong>
            <p>Changes save instantly to the ECC SQLite database.</p>
          </div>
        </aside>

        <main className="admin-main">
          {tab === "overview" ? (
            <AdminOverviewTab
              overview={overview}
              counts={counts}
              onGoTo={(next, options) => {
                if (options?.openApplicationId) setPendingOpenId(options.openApplicationId);
                setTab(next);
              }}
            />
          ) : null}
          {tab === "applications" ? (
            <ApplicationsTab
              applications={applications}
              setOverview={setOverview}
              notify={notify}
              onUnauthorized={handleUnauthorized}
              initialOpenId={pendingOpenId}
              clearInitialOpen={() => setPendingOpenId(null)}
            />
          ) : null}
          {tab === "inquiries" ? (
            <InquiriesTab inquiries={inquiries} setOverview={setOverview} notify={notify} onUnauthorized={handleUnauthorized} />
          ) : null}
          {tab === "testimonials" ? (
            <TestimonialsTab testimonials={testimonials} setOverview={setOverview} notify={notify} onUnauthorized={handleUnauthorized} />
          ) : null}
          {tab === "subscribers" ? (
            <SubscribersTab subscribers={subscribers} setOverview={setOverview} notify={notify} onUnauthorized={handleUnauthorized} />
          ) : null}
        </main>
      </div>

      {toast ? (
        <div className={`admin-toast admin-toast-${toast.type}`} role="status">
          {toast.type === "success" ? <CircleCheck size={18} aria-hidden="true" /> : <AlertCircle size={18} aria-hidden="true" />}
          {toast.text}
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  OVERVIEW                                  */
/* -------------------------------------------------------------------------- */

function AdminOverviewTab({
  overview,
  counts,
  onGoTo,
}: {
  overview: AdminOverview;
  counts: { newApps: number; newInquiries: number; pendingTestimonials: number };
  onGoTo: (tab: Tab, options?: { openApplicationId?: number }) => void;
}) {
  const { applications, inquiries, testimonials, subscribers } = overview;
  const pipeline = APPLICATION_STATUSES.map((status) => ({
    status,
    count: applications.filter((a) => a.status === status).length,
  }));
  const maxCount = Math.max(1, ...pipeline.map((p) => p.count));
  const approvedTestimonials = testimonials.filter((t) => t.status === "approved").length;

  return (
    <div className="admin-tab-panel">
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">Overview</span>
          <h1>Good day, ECC team.</h1>
          <p>Here&apos;s what&apos;s happening with applications, inquiries and student stories.</p>
        </div>
      </div>

      <div className="admin-stats">
        <div className="admin-stat admin-stat-navy">
          <span className="admin-stat-icon">
            <FileText size={20} aria-hidden="true" />
          </span>
          <strong>{applications.length}</strong>
          <span>Total applications</span>
          <small>{counts.newApps} new awaiting review</small>
        </div>
        <div className="admin-stat admin-stat-orange">
          <span className="admin-stat-icon">
            <Inbox size={20} aria-hidden="true" />
          </span>
          <strong>{inquiries.length}</strong>
          <span>Total inquiries</span>
          <small>{counts.newInquiries} new messages</small>
        </div>
        <div className="admin-stat admin-stat-teal">
          <span className="admin-stat-icon">
            <Quote size={20} aria-hidden="true" />
          </span>
          <strong>{approvedTestimonials}</strong>
          <span>Published testimonials</span>
          <small>{counts.pendingTestimonials} pending approval</small>
        </div>
        <div className="admin-stat admin-stat-plum">
          <span className="admin-stat-icon">
            <Mail size={20} aria-hidden="true" />
          </span>
          <strong>{subscribers.length}</strong>
          <span>Newsletter subscribers</span>
          <small>Growing every week</small>
        </div>
      </div>

      <div className="admin-overview-grid">
        <section className="admin-card">
          <div className="admin-card-head">
            <h2>Application pipeline</h2>
            <button type="button" className="admin-link-btn" onClick={() => onGoTo("applications")}>
              View all <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="pipeline-list">
            {pipeline.map((item) => (
              <div key={item.status} className="pipeline-row">
                <span className="pipeline-label">{APPLICATION_STATUS_LABELS[item.status]}</span>
                <div className="pipeline-bar">
                  <span className={`pipeline-fill pipeline-fill-${item.status}`} style={{ width: `${(item.count / maxCount) * 100}%` }} />
                </div>
                <span className="pipeline-count">{item.count}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-card-head">
            <h2>Recent applications</h2>
            <button type="button" className="admin-link-btn" onClick={() => onGoTo("applications")}>
              View all <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
          <ul className="admin-recent-list">
            {applications.slice(0, 5).map((app) => (
              <li key={app.id}>
                <button type="button" onClick={() => onGoTo("applications", { openApplicationId: app.id })}>
                  <span className="admin-recent-avatar">
                    {app.firstName[0]}
                    {app.lastName[0]}
                  </span>
                  <span className="admin-recent-main">
                    <strong>
                      {app.firstName} {app.lastName}
                    </strong>
                    <small>
                      {app.programFirst} · {timeAgo(app.createdAt)}
                    </small>
                  </span>
                  <span className={`status-pill status-pill-${app.status}`}>{APPLICATION_STATUS_LABELS[app.status]}</span>
                </button>
              </li>
            ))}
            {applications.length === 0 ? <li className="admin-empty">No applications yet.</li> : null}
          </ul>
        </section>

        <section className="admin-card">
          <div className="admin-card-head">
            <h2>Latest inquiries</h2>
            <button type="button" className="admin-link-btn" onClick={() => onGoTo("inquiries")}>
              View all <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
          <ul className="admin-recent-list">
            {inquiries.slice(0, 4).map((inquiry) => (
              <li key={inquiry.id}>
                <button type="button" onClick={() => onGoTo("inquiries")}>
                  <span className="admin-recent-avatar admin-recent-avatar-alt">
                    <MessageSquare size={16} aria-hidden="true" />
                  </span>
                  <span className="admin-recent-main">
                    <strong>{inquiry.name}</strong>
                    <small>
                      {inquiry.topic} · {timeAgo(inquiry.createdAt)}
                    </small>
                  </span>
                  <span className={`status-pill inquiry-pill-${inquiry.status}`}>{INQUIRY_STATUS_LABELS[inquiry.status]}</span>
                </button>
              </li>
            ))}
            {inquiries.length === 0 ? <li className="admin-empty">No inquiries yet.</li> : null}
          </ul>
        </section>

        <section className="admin-card admin-card-note">
          <div className="admin-card-head">
            <h2>Pending moderation</h2>
            <button type="button" className="admin-link-btn" onClick={() => onGoTo("testimonials")}>
              Review <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
          {counts.pendingTestimonials === 0 ? (
            <p className="admin-empty">All caught up — no testimonials are waiting for review.</p>
          ) : (
            <ul className="admin-pending-list">
              {testimonials
                .filter((t) => t.status === "pending")
                .slice(0, 3)
                .map((t) => (
                  <li key={t.id}>
                    <strong>{t.name}</strong>
                    <p>“{t.quote.length > 110 ? `${t.quote.slice(0, 110)}…` : t.quote}”</p>
                  </li>
                ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                APPLICATIONS                                */
/* -------------------------------------------------------------------------- */

type SetOverview = (updater: (current: AdminOverview | null) => AdminOverview | null) => void;

async function apiCall<T>(
  url: string,
  options: RequestInit,
  onUnauthorized: () => void,
): Promise<{ ok: boolean; status: number; data: T | null }> {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers ?? {}) },
  });
  if (response.status === 401) {
    onUnauthorized();
    return { ok: false, status: 401, data: null };
  }
  let data: T | null = null;
  try {
    data = (await response.json()) as T;
  } catch {
    data = null;
  }
  return { ok: response.ok, status: response.status, data };
}

function ApplicationsTab({
  applications,
  setOverview,
  notify,
  onUnauthorized,
  initialOpenId,
  clearInitialOpen,
}: {
  applications: ApplicationRecord[];
  setOverview: SetOverview;
  notify: (type: "success" | "error", text: string) => void;
  onUnauthorized: () => void;
  initialOpenId: number | null;
  clearInitialOpen: () => void;
}) {
  const [statusFilter, setStatusFilter] = useState<"all" | ApplicationStatus>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "international" | "local">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(initialOpenId);
  const [busyId, setBusyId] = useState<number | null>(null);

  useEffect(() => {
    if (initialOpenId !== null) {
      setSelectedId(initialOpenId);
      clearInitialOpen();
    }
  }, [initialOpenId, clearInitialOpen]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return applications.filter((app) => {
      const matchStatus = statusFilter === "all" || app.status === statusFilter;
      const matchType = typeFilter === "all" || app.type === typeFilter;
      const matchQuery =
        !needle ||
        `${app.firstName} ${app.lastName} ${app.email} ${app.reference} ${app.programFirst} ${app.preferredSchool ?? ""}`
          .toLowerCase()
          .includes(needle);
      return matchStatus && matchType && matchQuery;
    });
  }, [applications, statusFilter, typeFilter, query]);

  const selected = selectedId === null ? null : applications.find((app) => app.id === selectedId) ?? null;

  function replaceApplication(updated: ApplicationRecord) {
    setOverview((current) => (current ? { ...current, applications: current.applications.map((a) => (a.id === updated.id ? updated : a)) } : current));
  }

  async function updateStatus(app: ApplicationRecord, status: ApplicationStatus, silent = false) {
    setBusyId(app.id);
    const result = await apiCall<{ application?: ApplicationRecord; error?: string }>(
      "/api/admin/applications",
      { method: "PATCH", body: JSON.stringify({ id: app.id, status }) },
      onUnauthorized,
    );
    setBusyId(null);
    if (result.status === 401) return false;
    if (!result.ok || !result.data?.application) {
      notify("error", result.data?.error || "Could not update the status.");
      return false;
    }
    replaceApplication(result.data.application);
    if (!silent) notify("success", `Status updated to “${APPLICATION_STATUS_LABELS[status]}”.`);
    return true;
  }

  async function handleDelete(app: ApplicationRecord) {
    if (!window.confirm(`Delete application ${app.reference} from ${app.firstName} ${app.lastName}? This cannot be undone.`)) return;
    const response = await fetch(`/api/admin/applications?id=${app.id}`, { method: "DELETE" });
    if (response.status === 401) {
      onUnauthorized();
      return;
    }
    if (!response.ok) {
      notify("error", "Could not delete the application.");
      return;
    }
    setOverview((current) => (current ? { ...current, applications: current.applications.filter((a) => a.id !== app.id) } : current));
    setSelectedId(null);
    notify("success", "Application deleted.");
  }

  return (
    <div className="admin-tab-panel">
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">Applications</span>
          <h1>Student applications</h1>
          <p>Review, update status and add internal notes. Changes are visible to students on the Track Application page.</p>
        </div>
      </div>

      <div className="admin-filters">
        <div className="program-search admin-search">
          <Search size={17} aria-hidden="true" />
          <label className="sr-only" htmlFor="admin-app-search">
            Search applications
          </label>
          <input
            id="admin-app-search"
            type="search"
            placeholder="Search name, email, reference, program…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as typeof typeFilter)} aria-label="Filter by application type" className="admin-select">
          <option value="all">All types</option>
          <option value="international">International</option>
          <option value="local">Domestic</option>
        </select>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)} aria-label="Filter by status" className="admin-select">
          <option value="all">All statuses</option>
          {APPLICATION_STATUSES.map((status) => (
            <option key={status} value={status}>
              {APPLICATION_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      <div className="admin-card admin-table-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Applicant</th>
                <th>Type</th>
                <th>Program</th>
                <th>Submitted</th>
                <th>Status</th>
                <th className="admin-th-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.id}>
                  <td>
                    <code className="admin-ref">{app.reference}</code>
                  </td>
                  <td>
                    <strong className="admin-name">
                      {app.firstName} {app.lastName}
                    </strong>
                    <small className="admin-sub">{app.email}</small>
                  </td>
                  <td>
                    <span className={`type-badge type-badge-${app.type}`}>{app.type === "international" ? "International" : "Domestic"}</span>
                  </td>
                  <td>
                    <span className="admin-program">{app.programFirst}</span>
                    {app.preferredSchool ? <small className="admin-sub">{app.preferredSchool}</small> : null}
                  </td>
                  <td>
                    <span className="admin-date">{formatDate(app.createdAt)}</span>
                    <small className="admin-sub">{timeAgo(app.createdAt)}</small>
                  </td>
                  <td>
                    <select
                      className={`admin-status-select status-select-${app.status}`}
                      value={app.status}
                      disabled={busyId === app.id}
                      aria-label={`Status for ${app.firstName} ${app.lastName}`}
                      onChange={(event) => void updateStatus(app, event.target.value as ApplicationStatus)}
                    >
                      {APPLICATION_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {APPLICATION_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="admin-td-right">
                    <button type="button" className="admin-icon-btn" onClick={() => setSelectedId(app.id)} aria-label={`View application ${app.reference}`}>
                      <Eye size={17} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <div className="admin-empty admin-empty-lg">
              <Inbox size={26} aria-hidden="true" />
              <strong>No applications match these filters</strong>
              <p>Try a different status, type or search term.</p>
            </div>
          ) : null}
        </div>
        <div className="admin-table-foot">Showing {filtered.length} of {applications.length} applications</div>
      </div>

      {selected ? (
        <ApplicationModal
          key={selected.id}
          application={selected}
          busy={busyId === selected.id}
          onClose={() => setSelectedId(null)}
          onSaveStatus={(status) => updateStatus(selected, status)}
          onSaveNotes={async (adminNotes) => {
            setBusyId(selected.id);
            const result = await apiCall<{ application?: ApplicationRecord; error?: string }>(
              "/api/admin/applications",
              { method: "PATCH", body: JSON.stringify({ id: selected.id, adminNotes }) },
              onUnauthorized,
            );
            setBusyId(null);
            if (result.status === 401) return;
            if (!result.ok || !result.data?.application) {
              notify("error", result.data?.error || "Could not save notes.");
              return;
            }
            replaceApplication(result.data.application);
            notify("success", "Internal notes saved.");
          }}
          onDelete={() => void handleDelete(selected)}
        />
      ) : null}
    </div>
  );
}

function ApplicationModal({
  application,
  busy,
  onClose,
  onSaveStatus,
  onSaveNotes,
  onDelete,
}: {
  application: ApplicationRecord;
  busy: boolean;
  onClose: () => void;
  onSaveStatus: (status: ApplicationStatus) => Promise<boolean>;
  onSaveNotes: (notes: string) => Promise<void>;
  onDelete: () => void;
}) {
  const [status, setStatus] = useState<ApplicationStatus>(application.status);
  const [notes, setNotes] = useState(application.adminNotes ?? "");
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const stageIndex = TRACKING_STAGES.findIndex((stage) => stage.status === status);

  return (
    <div className="admin-modal-root" role="dialog" aria-modal="true" aria-label={`Application ${application.reference}`}>
      <button type="button" className="admin-modal-backdrop" aria-label="Close details" onClick={onClose} />
      <div className="admin-modal">
        <div className="admin-modal-head">
          <div>
            <span className="admin-eyebrow">Application details</span>
            <h2>
              {application.firstName} {application.middleName ? `${application.middleName} ` : ""}
              {application.lastName}
            </h2>
            <p>
              <code className="admin-ref">{application.reference}</code> · {application.type === "international" ? "International" : "Domestic"} · Submitted {formatDate(application.createdAt, true)}
            </p>
          </div>
          <button type="button" className="admin-icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="admin-modal-body">
          <section className="admin-detail-section">
            <h3>Update status</h3>
            <div className="admin-status-editor">
              <select
                className={`admin-status-select status-select-${status}`}
                value={status}
                disabled={busy}
                onChange={(event) => setStatus(event.target.value as ApplicationStatus)}
                aria-label="Application status"
              >
                {APPLICATION_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {APPLICATION_STATUS_LABELS[item]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={busy || status === application.status}
                onClick={() => void onSaveStatus(status)}
              >
                {busy ? <Loader2 size={15} className="spin" aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
                Save status
              </button>
            </div>
            <div className="admin-mini-timeline" aria-hidden="true">
              {TRACKING_STAGES.map((stage, index) => (
                <span
                  key={stage.status}
                  className={`admin-mini-step ${index < stageIndex ? "is-done" : ""} ${stage.status === status ? "is-current" : ""}`}
                  title={stage.label}
                  style={{ flex: 1 }}
                />
              ))}
            </div>
          </section>

          <div className="admin-detail-grid">
            <DetailGroup title="Personal information">
              <Detail label="Full name" value={`${application.firstName} ${application.middleName ?? ""} ${application.lastName}`.replace(/\s+/g, " ").trim()} />
              <Detail label="Date of birth" value={application.dob} />
              <Detail label="Gender" value={application.gender} />
              <Detail label="Marital status" value={application.maritalStatus} />
              <Detail label="Email" value={application.email} href={`mailto:${application.email}`} />
              <Detail label="Phone" value={application.phone} href={`tel:${application.phone}`} />
              <Detail label="Address" value={[application.address, application.city, application.provinceState, application.postalCode, application.country].filter(Boolean).join(", ")} />
              {application.type === "international" ? (
                <>
                  <Detail label="Citizenship" value={application.nationality} />
                  <Detail label="Passport number" value={application.passportNumber} />
                  <Detail label="Passport expiry" value={application.passportExpiry} />
                  <Detail label="English test" value={application.englishTest} />
                </>
              ) : (
                <>
                  <Detail label="Status in Canada" value={application.citizenshipStatus === "PR" ? "Permanent Resident" : application.citizenshipStatus} />
                  <Detail label="Last 12 months residence" value={application.previousResidence} />
                  <Detail label="SIN" value={application.sin} />
                  <Detail label="Student income (Line 150)" value={application.studentIncome} />
                </>
              )}
            </DetailGroup>

            <DetailGroup title="Study plans">
              <Detail label="First choice" value={application.programFirst} />
              <Detail label="Second choice" value={application.programSecond} />
              <Detail label="Third choice" value={application.programThird} />
              <Detail label="Preferred school" value={application.preferredSchool} />
              <Detail label="Delivery method" value={application.deliveryMethod} />
              <Detail label="Preferred start" value={application.startDate} />
              <Detail label="Education" value={application.education} />
              <Detail label="Heard about ECC via" value={application.source} />
              <Detail label="Applicant notes" value={application.notes} />
            </DetailGroup>
          </div>

          <section className="admin-detail-section">
            <h3>Internal notes</h3>
            <textarea
              className="admin-notes"
              rows={4}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Add internal notes about this applicant — not visible to students."
            />
            <div className="admin-notes-actions">
              <button
                type="button"
                className="btn btn-navy btn-sm"
                disabled={busy || savingNotes}
                onClick={async () => {
                  setSavingNotes(true);
                  await onSaveNotes(notes);
                  setSavingNotes(false);
                }}
              >
                {busy || savingNotes ? <Loader2 size={15} className="spin" aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
                Save notes
              </button>
              <span className="admin-muted">Last updated {formatDate(application.updatedAt, true)}</span>
            </div>
          </section>
        </div>

        <div className="admin-modal-foot">
          <button type="button" className="btn btn-danger-outline btn-sm" onClick={onDelete}>
            <Trash2 size={15} aria-hidden="true" /> Delete application
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="admin-detail-section">
      <h3>{title}</h3>
      <dl className="admin-detail-list">{children}</dl>
    </section>
  );
}

function Detail({ label, value, href }: { label: string; value: string | null | undefined; href?: string }) {
  return (
    <div className="admin-detail-row">
      <dt>{label}</dt>
      <dd>
        {value ? (
          href ? (
            <a href={href}>{value}</a>
          ) : (
            value
          )
        ) : (
          <span className="admin-muted">—</span>
        )}
      </dd>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 INQUIRIES                                  */
/* -------------------------------------------------------------------------- */

const INQUIRY_STATUSES: InquiryStatus[] = ["new", "in_progress", "replied", "archived"];

function InquiriesTab({
  inquiries,
  setOverview,
  notify,
  onUnauthorized,
}: {
  inquiries: InquiryRecord[];
  setOverview: SetOverview;
  notify: (type: "success" | "error", text: string) => void;
  onUnauthorized: () => void;
}) {
  const [filter, setFilter] = useState<"all" | InquiryStatus>("all");
  const filtered = inquiries.filter((item) => filter === "all" || item.status === filter);

  return (
    <div className="admin-tab-panel">
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">Inquiries</span>
          <h1>Contact form messages</h1>
          <p>Messages submitted through the website contact form. Update the status as your team follows up.</p>
        </div>
      </div>

      <div className="admin-filters">
        <div className="filter-chips admin-filter-chips">
          <button type="button" className={`filter-chip ${filter === "all" ? "is-active" : ""}`} onClick={() => setFilter("all")}>
            All <span>{inquiries.length}</span>
          </button>
          {INQUIRY_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-chip ${filter === status ? "is-active" : ""}`}
              onClick={() => setFilter(status)}
            >
              {INQUIRY_STATUS_LABELS[status]} <span>{inquiries.filter((i) => i.status === status).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="inquiry-list">
        {filtered.map((inquiry) => (
          <InquiryCard key={inquiry.id} inquiry={inquiry} setOverview={setOverview} notify={notify} onUnauthorized={onUnauthorized} />
        ))}
        {filtered.length === 0 ? (
          <div className="admin-card admin-empty admin-empty-lg">
            <Inbox size={26} aria-hidden="true" />
            <strong>No inquiries in this view</strong>
            <p>Try another status filter.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function InquiryCard({
  inquiry,
  setOverview,
  notify,
  onUnauthorized,
}: {
  inquiry: InquiryRecord;
  setOverview: SetOverview;
  notify: (type: "success" | "error", text: string) => void;
  onUnauthorized: () => void;
}) {
  const [notes, setNotes] = useState(inquiry.adminNotes ?? "");
  const [busy, setBusy] = useState(false);

  function replace(updated: InquiryRecord) {
    setOverview((current) => (current ? { ...current, inquiries: current.inquiries.map((i) => (i.id === updated.id ? updated : i)) } : current));
  }

  async function update(payload: { status?: InquiryStatus; adminNotes?: string }) {
    setBusy(true);
    const result = await apiCall<{ inquiry?: InquiryRecord; error?: string }>(
      "/api/admin/inquiries",
      { method: "PATCH", body: JSON.stringify({ id: inquiry.id, ...payload }) },
      onUnauthorized,
    );
    setBusy(false);
    if (result.status === 401) return;
    if (!result.ok || !result.data?.inquiry) {
      notify("error", result.data?.error || "Could not update the inquiry.");
      return;
    }
    replace(result.data.inquiry);
    notify("success", payload.status ? `Marked as “${INQUIRY_STATUS_LABELS[payload.status]}”.` : "Notes saved.");
  }

  async function remove() {
    if (!window.confirm(`Delete the inquiry from ${inquiry.name}? This cannot be undone.`)) return;
    setBusy(true);
    const result = await apiCall<{ ok?: boolean }>(`/api/admin/inquiries?id=${inquiry.id}`, { method: "DELETE" }, onUnauthorized);
    setBusy(false);
    if (result.status === 401) return;
    if (!result.ok) {
      notify("error", "Could not delete the inquiry.");
      return;
    }
    setOverview((current) => (current ? { ...current, inquiries: current.inquiries.filter((i) => i.id !== inquiry.id) } : current));
    notify("success", "Inquiry deleted.");
  }

  return (
    <article className={`admin-card inquiry-card inquiry-card-${inquiry.status}`}>
      <div className="inquiry-head">
        <div className="inquiry-person">
          <span className="admin-recent-avatar admin-recent-avatar-alt">
            {inquiry.name
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase())
              .join("")}
          </span>
          <div>
            <h3>{inquiry.name}</h3>
            <small>
              {formatDate(inquiry.createdAt, true)} · {timeAgo(inquiry.createdAt)}
            </small>
          </div>
        </div>
        <span className="admin-topic">{inquiry.topic}</span>
      </div>
      <p className="inquiry-message">{inquiry.message}</p>
      <div className="inquiry-contact-row">
        <a href={`mailto:${inquiry.email}`}>
          <Mail size={15} aria-hidden="true" /> {inquiry.email}
        </a>
        {inquiry.phone ? (
          <a href={`tel:${inquiry.phone}`}>
            <Phone size={15} aria-hidden="true" /> {inquiry.phone}
          </a>
        ) : null}
      </div>
      <div className="inquiry-controls">
        <div className="inquiry-status">
          <label htmlFor={`inquiry-status-${inquiry.id}`}>Status</label>
          <select
            id={`inquiry-status-${inquiry.id}`}
            className={`admin-status-select status-select-${inquiry.status}`}
            value={inquiry.status}
            disabled={busy}
            onChange={(event) => void update({ status: event.target.value as InquiryStatus })}
          >
            {INQUIRY_STATUSES.map((status) => (
              <option key={status} value={status}>
                {INQUIRY_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </div>
        <div className="inquiry-notes">
          <label htmlFor={`inquiry-notes-${inquiry.id}`}>Internal notes</label>
          <textarea
            id={`inquiry-notes-${inquiry.id}`}
            rows={2}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Add a note about your follow-up…"
          />
        </div>
        <div className="inquiry-actions">
          <button type="button" className="btn btn-navy btn-sm" disabled={busy} onClick={() => void update({ adminNotes: notes })}>
            {busy ? <Loader2 size={15} className="spin" aria-hidden="true" /> : <Check size={15} aria-hidden="true" />} Save notes
          </button>
          <button type="button" className="admin-icon-btn admin-icon-btn-danger" onClick={() => void remove()} aria-label={`Delete inquiry from ${inquiry.name}`}>
            <Trash2 size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                                TESTIMONIALS                                */
/* -------------------------------------------------------------------------- */

function TestimonialsTab({
  testimonials,
  setOverview,
  notify,
  onUnauthorized,
}: {
  testimonials: Testimonial[];
  setOverview: SetOverview;
  notify: (type: "success" | "error", text: string) => void;
  onUnauthorized: () => void;
}) {
  const [filter, setFilter] = useState<"all" | TestimonialStatus>("all");
  const [busyId, setBusyId] = useState<number | null>(null);
  const filtered = testimonials.filter((item) => filter === "all" || item.status === filter);

  async function changeStatus(testimonial: Testimonial, status: TestimonialStatus) {
    setBusyId(testimonial.id);
    const result = await apiCall<{ testimonial?: Testimonial; error?: string }>(
      "/api/admin/testimonials",
      { method: "PATCH", body: JSON.stringify({ id: testimonial.id, status }) },
      onUnauthorized,
    );
    setBusyId(null);
    if (result.status === 401) return;
    if (!result.ok || !result.data?.testimonial) {
      notify("error", result.data?.error || "Could not update the testimonial.");
      return;
    }
    const updated = result.data.testimonial;
    setOverview((current) => (current ? { ...current, testimonials: current.testimonials.map((t) => (t.id === updated.id ? updated : t)) } : current));
    notify("success", status === "approved" ? `“${testimonial.name}” is now published.` : status === "rejected" ? "Testimonial rejected." : "Testimonial moved back to pending.");
  }

  async function remove(testimonial: Testimonial) {
    if (!window.confirm(`Delete the testimonial from ${testimonial.name}? This cannot be undone.`)) return;
    setBusyId(testimonial.id);
    const result = await apiCall<{ ok?: boolean }>(`/api/admin/testimonials?id=${testimonial.id}`, { method: "DELETE" }, onUnauthorized);
    setBusyId(null);
    if (result.status === 401) return;
    if (!result.ok) {
      notify("error", "Could not delete the testimonial.");
      return;
    }
    setOverview((current) => (current ? { ...current, testimonials: current.testimonials.filter((t) => t.id !== testimonial.id) } : current));
    notify("success", "Testimonial deleted.");
  }

  return (
    <div className="admin-tab-panel">
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">Testimonials</span>
          <h1>Moderate student stories</h1>
          <p>Approve new submissions to publish them on the website. Rejected or pending reviews stay hidden.</p>
        </div>
      </div>

      <div className="admin-filters">
        <div className="filter-chips admin-filter-chips">
          <button type="button" className={`filter-chip ${filter === "all" ? "is-active" : ""}`} onClick={() => setFilter("all")}>
            All <span>{testimonials.length}</span>
          </button>
          {(["pending", "approved", "rejected"] as TestimonialStatus[]).map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-chip ${filter === status ? "is-active" : ""}`}
              onClick={() => setFilter(status)}
            >
              {TESTIMONIAL_STATUS_LABELS[status]} <span>{testimonials.filter((t) => t.status === status).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="admin-testimonial-grid">
        {filtered.map((testimonial) => (
          <article key={testimonial.id} className={`admin-card moderation-card moderation-${testimonial.status}`}>
            <div className="moderation-head">
              <div>
                <h3>{testimonial.name}</h3>
                <small>
                  {testimonial.program ? `${testimonial.program} · ` : ""}
                  {formatDate(testimonial.createdAt)}
                </small>
              </div>
              <span className={`status-pill testimonial-pill-${testimonial.status}`}>{TESTIMONIAL_STATUS_LABELS[testimonial.status]}</span>
            </div>
            <Stars rating={testimonial.rating} />
            <p className="moderation-quote">“{testimonial.quote}”</p>
            <div className="moderation-actions">
              {testimonial.status !== "approved" ? (
                <button type="button" className="btn btn-primary btn-sm" disabled={busyId === testimonial.id} onClick={() => void changeStatus(testimonial, "approved")}>
                  <Check size={15} aria-hidden="true" /> Approve
                </button>
              ) : null}
              {testimonial.status !== "pending" ? (
                <button type="button" className="btn btn-outline btn-sm" disabled={busyId === testimonial.id} onClick={() => void changeStatus(testimonial, "pending")}>
                  Move to pending
                </button>
              ) : null}
              {testimonial.status !== "rejected" ? (
                <button type="button" className="btn btn-outline btn-sm" disabled={busyId === testimonial.id} onClick={() => void changeStatus(testimonial, "rejected")}>
                  <XCircle size={15} aria-hidden="true" /> Reject
                </button>
              ) : null}
              <button type="button" className="admin-icon-btn admin-icon-btn-danger moderation-delete" disabled={busyId === testimonial.id} onClick={() => void remove(testimonial)} aria-label={`Delete testimonial from ${testimonial.name}`}>
                {busyId === testimonial.id ? <Loader2 size={16} className="spin" aria-hidden="true" /> : <Trash2 size={16} aria-hidden="true" />}
              </button>
            </div>
          </article>
        ))}
        {filtered.length === 0 ? (
          <div className="admin-card admin-empty admin-empty-lg">
            <Quote size={26} aria-hidden="true" />
            <strong>No testimonials in this view</strong>
            <p>Try another status filter.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 SUBSCRIBERS                                */
/* -------------------------------------------------------------------------- */

function SubscribersTab({
  subscribers,
  setOverview,
  notify,
  onUnauthorized,
}: {
  subscribers: SubscriberRecord[];
  setOverview: SetOverview;
  notify: (type: "success" | "error", text: string) => void;
  onUnauthorized: () => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = subscribers.filter((subscriber) => subscriber.email.toLowerCase().includes(query.trim().toLowerCase()));

  function exportCsv() {
    const rows = [["email", "source", "subscribed_at"], ...filtered.map((s) => [s.email, s.source ?? "", s.createdAt])];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ecc-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify("success", "Subscriber list exported as CSV.");
  }

  async function remove(subscriber: SubscriberRecord) {
    if (!window.confirm(`Remove ${subscriber.email} from the newsletter list?`)) return;
    const result = await apiCall<{ ok?: boolean }>(`/api/admin/subscribers?id=${subscriber.id}`, { method: "DELETE" }, onUnauthorized);
    if (result.status === 401) return;
    if (!result.ok) {
      notify("error", "Could not remove the subscriber.");
      return;
    }
    setOverview((current) => (current ? { ...current, subscribers: current.subscribers.filter((s) => s.id !== subscriber.id) } : current));
    notify("success", "Subscriber removed.");
  }

  return (
    <div className="admin-tab-panel">
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">Subscribers</span>
          <h1>Newsletter list</h1>
          <p>People who signed up for intake dates, funding tips and deadlines from the website.</p>
        </div>
        <button type="button" className="btn btn-navy admin-export-btn" onClick={exportCsv} disabled={filtered.length === 0}>
          <Download size={16} aria-hidden="true" /> Export CSV
        </button>
      </div>

      <div className="admin-filters">
        <div className="program-search admin-search">
          <Search size={17} aria-hidden="true" />
          <label className="sr-only" htmlFor="admin-sub-search">
            Search subscribers
          </label>
          <input
            id="admin-sub-search"
            type="search"
            placeholder="Search by email…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="admin-card admin-table-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Email address</th>
                <th>Source</th>
                <th>Subscribed</th>
                <th className="admin-th-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((subscriber) => (
                <tr key={subscriber.id}>
                  <td>
                    <strong className="admin-name">{subscriber.email}</strong>
                  </td>
                  <td>
                    <span className="chip chip-static chip-sm">{subscriber.source || "website"}</span>
                  </td>
                  <td>
                    <span className="admin-date">{formatDate(subscriber.createdAt)}</span>
                    <small className="admin-sub">{timeAgo(subscriber.createdAt)}</small>
                  </td>
                  <td className="admin-td-right">
                    <button type="button" className="admin-icon-btn admin-icon-btn-danger" onClick={() => void remove(subscriber)} aria-label={`Remove ${subscriber.email}`}>
                      <Trash2 size={17} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <div className="admin-empty admin-empty-lg">
              <Users size={26} aria-hidden="true" />
              <strong>No subscribers found</strong>
              <p>Try a different search term.</p>
            </div>
          ) : null}
        </div>
        <div className="admin-table-foot">Showing {filtered.length} of {subscribers.length} subscribers</div>
      </div>
    </div>
  );
}
