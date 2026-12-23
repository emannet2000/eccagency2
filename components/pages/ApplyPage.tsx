"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleCheck,
  Clock,
  Copy,
  FileText,
  Globe2,
  Info,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMemo, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  COUNTRIES,
  DELIVERY_METHODS,
  GENDERS,
  MARITAL_STATUSES,
  PROVINCES,
  REFERRAL_SOURCES,
  SITE,
} from "@/lib/constants";
import type { ApplicationType, BootstrapData, Program } from "@/lib/types";
import { Link } from "../router";
import { PageHero } from "../PageHero";
import { CtaBand, Eyebrow, Reveal } from "../ui";

/* -------------------------------------------------------------------------- */
/*                                APPLY LANDING                               */
/* -------------------------------------------------------------------------- */

const OPTIONS = [
  {
    type: "international" as ApplicationType,
    href: "/apply/international",
    icon: Globe2,
    eyebrow: "For international students",
    title: "Study in Canada with confidence.",
    text: "For students living outside Canada (or in Canada on a study permit) who want to study at a Canadian college or university — or one of our global partner schools.",
    points: [
      "School letter of acceptance & admission support",
      "Student visa guidance with licensed consultants",
      "SOP, proof of funds & funding assistance",
      "Flights, accommodation & arrival support",
      "Pathway planning toward permanent residency",
    ],
    time: "About 10 minutes",
    accent: "orange",
  },
  {
    type: "local" as ApplicationType,
    href: "/apply/local",
    icon: MapPin,
    eyebrow: "For PRs & Canadian citizens",
    title: "Upgrade your education. Elevate your career.",
    text: "For permanent residents and Canadian citizens across Canada who want to retrain, upgrade or start a new career path with a college certificate, diploma or degree.",
    points: [
      "Over 100 programs across Canadian provinces",
      "Guidance on student loans and government grants",
      "Admissions support from application to enrolment",
      "Flexible full-time, part-time and online options",
      "Freedom to choose the program that fits your goals",
    ],
    time: "About 8 minutes",
    accent: "teal",
  },
];

export function ApplyLandingPage() {
  return (
    <>
      <PageHero
        eyebrow="Apply now"
        crumb="Apply"
        title={
          <>
            Your next chapter starts with <em>one application.</em>
          </>
        }
        intro="Choose the application that matches you. Both are free, take less than 10 minutes, and a dedicated consultant will follow up to confirm your next steps."
      />

      <section className="section">
        <div className="container">
          <div className="apply-options">
            {OPTIONS.map((option, index) => {
              const OptionIcon = option.icon;
              return (
                <Reveal key={option.type} delay={index * 100} className={`apply-option apply-option-${option.accent}`}>
                  <div className="apply-option-head">
                    <span className="apply-option-icon">
                      <OptionIcon size={26} aria-hidden="true" />
                    </span>
                    <span className="apply-option-time">
                      <Clock size={14} aria-hidden="true" /> {option.time}
                    </span>
                  </div>
                  <span className="apply-option-eyebrow">{option.eyebrow}</span>
                  <h2>{option.title}</h2>
                  <p>{option.text}</p>
                  <ul className="check-list">
                    {option.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={18} aria-hidden="true" /> {point}
                      </li>
                    ))}
                  </ul>
                  <Link href={option.href} className="btn btn-lg btn-block btn-primary">
                    Start {option.type === "international" ? "international" : "domestic"} application{" "}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="apply-track-strip">
            <div>
              <strong>Already started an application?</strong>
              <p>Use your reference number and email to see where things stand.</p>
            </div>
            <Link href="/track" className="btn btn-navy">
              Track my application <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="apply-next-grid">
            <Reveal className="apply-next-card">
              <span className="apply-next-number">01</span>
              <h3>Submit online</h3>
              <p>Complete the short form and receive your personal reference number instantly.</p>
            </Reveal>
            <Reveal delay={80} className="apply-next-card">
              <span className="apply-next-number">02</span>
              <h3>Consultant review</h3>
              <p>Within 1–2 business days, a consultant reviews your goals, eligibility and school options.</p>
            </Reveal>
            <Reveal delay={160} className="apply-next-card">
              <span className="apply-next-number">03</span>
              <h3>Documents &amp; submission</h3>
              <p>We send a tailored checklist, help with funding and visa documents, and submit to your schools.</p>
            </Reveal>
            <Reveal delay={240} className="apply-next-card">
              <span className="apply-next-number">04</span>
              <h3>Offer &amp; next steps</h3>
              <p>We follow up with admissions, celebrate your offer and guide you through enrolment or arrival.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have questions before you apply?"
        text="That's completely normal. Talk to a consultant first — it's free, and there's no obligation to apply."
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 APPLY FORM                                 */
/* -------------------------------------------------------------------------- */

interface FormState {
  firstName: string;
  middleName: string;
  lastName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  maritalStatus: string;
  nationality: string;
  citizenshipStatus: string;
  passportNumber: string;
  passportExpiry: string;
  address: string;
  city: string;
  provinceState: string;
  postalCode: string;
  country: string;
  previousResidence: string;
  sin: string;
  studentIncome: string;
  education: string;
  englishTest: string;
  programFirst: string;
  programSecond: string;
  programThird: string;
  preferredSchool: string;
  deliveryMethod: string;
  startDate: string;
  source: string;
  notes: string;
  consent: boolean;
}

type Errors = Record<string, string>;

const STEP_LABELS = ["About you", "Study plans", "Review & submit"];

function initialForm(type: ApplicationType): FormState {
  return {
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    maritalStatus: "",
    nationality: "",
    citizenshipStatus: "",
    passportNumber: "",
    passportExpiry: "",
    address: "",
    city: "",
    provinceState: "",
    postalCode: "",
    country: type === "local" ? "Canada" : "",
    previousResidence: "",
    sin: "",
    studentIncome: "",
    education: "",
    englishTest: "",
    programFirst: "",
    programSecond: "",
    programThird: "",
    preferredSchool: "",
    deliveryMethod: "Full-time",
    startDate: "",
    source: "",
    notes: "",
    consent: false,
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateStep(step: number, form: FormState, type: ApplicationType): Errors {
  const errors: Errors = {};
  if (step === 0) {
    if (!form.firstName.trim()) errors.firstName = "First name is required.";
    if (!form.lastName.trim()) errors.lastName = "Last name is required.";
    if (!form.dob) errors.dob = "Date of birth is required.";
    else {
      const date = new Date(`${form.dob}T00:00:00`);
      if (Number.isNaN(date.getTime()) || date > new Date()) errors.dob = "Enter a valid date of birth.";
    }
    if (!form.gender) errors.gender = "Select a gender.";
    if (!form.email.trim()) errors.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email.trim())) errors.email = "Enter a valid email address.";
    if (!form.phone.trim()) errors.phone = "Phone number is required.";
    else if (form.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number.";
    if (!form.address.trim()) errors.address = "Street address is required.";
    if (!form.city.trim()) errors.city = "City is required.";
    if (!form.provinceState.trim()) errors.provinceState = type === "local" ? "Select your province." : "Province / state is required.";
    if (!form.country.trim()) errors.country = "Country is required.";
    if (type === "international") {
      if (!form.nationality) errors.nationality = "Country of citizenship is required.";
      if (!form.passportNumber.trim()) errors.passportNumber = "Passport number is required.";
    } else {
      if (form.citizenshipStatus !== "PR" && form.citizenshipStatus !== "Citizen") {
        errors.citizenshipStatus = "Select your status in Canada.";
      }
      if (!form.previousResidence.trim()) errors.previousResidence = "Tell us where you lived for the last 12 months.";
    }
  }
  if (step === 1) {
    if (!form.programFirst) errors.programFirst = "Choose a first-choice program.";
    if (type === "local") {
      if (!form.studentIncome.trim()) errors.studentIncome = "Student income (Line 150) is required.";
      if (!form.education) errors.education = "Select your highest education / qualification.";
    }
  }
  if (step === 2) {
    if (!form.consent) errors.consent = "Please provide consent so we can process your application.";
  }
  return errors;
}

const STEP_ONE_FIELDS = [
  "firstName",
  "lastName",
  "dob",
  "gender",
  "email",
  "phone",
  "address",
  "city",
  "provinceState",
  "country",
  "nationality",
  "passportNumber",
  "citizenshipStatus",
  "previousResidence",
];
const STEP_TWO_FIELDS = ["programFirst", "studentIncome", "education"];

export function ApplyFormPage({ type, data }: { type: ApplicationType; data: BootstrapData }) {
  const isInternational = type === "international";
  const [form, setForm] = useState<FormState>(() => initialForm(type));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState<{ reference: string; email: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const programsByCategory = useMemo(() => {
    const map = new Map<string, Program[]>();
    for (const program of data.programs) {
      const list = map.get(program.category) ?? [];
      list.push(program);
      map.set(program.category, list);
    }
    return Array.from(map.entries());
  }, [data.programs]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setServerError("");
  }

  function bind(key: keyof FormState) {
    return {
      value: form[key] as string,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        update(key, event.target.value as FormState[typeof key]),
    };
  }

  function goNext() {
    const stepErrors = validateStep(step, form, type);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      requestAnimationFrame(() => {
        const firstKey = Object.keys(stepErrors)[0];
        document.getElementById(`field-${firstKey}`)?.focus();
      });
      return;
    }
    setStep((current) => Math.min(2, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setErrors({});
    setServerError("");
    setStep((current) => Math.max(0, current - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpTo(target: number) {
    setErrors({});
    setStep(target);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;
    const stepErrors = validateStep(2, form, type);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setSubmitting(true);
    setServerError("");
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type }),
      });
      const body = (await response.json()) as {
        reference?: string;
        errors?: Errors;
      };
      if (!response.ok || !body.reference) {
        const errs = body.errors ?? { form: "Something went wrong. Please try again." };
        setErrors(errs);
        const keys = Object.keys(errs);
        if (keys.some((key) => STEP_ONE_FIELDS.includes(key))) setStep(0);
        else if (keys.some((key) => STEP_TWO_FIELDS.includes(key))) setStep(1);
        setServerError(errs.form || "Please review the highlighted fields below.");
        return;
      }
      setResult({ reference: body.reference, email: form.email.trim().toLowerCase() });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyReference() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const title = isInternational ? (
    <>
      International student <em>application.</em>
    </>
  ) : (
    <>
      Domestic student <em>application.</em>
    </>
  );

  if (result) {
    return (
      <>
        <PageHero eyebrow={isInternational ? "International application" : "Domestic application"} crumb="Apply" compact title={title} />
        <section className="section">
          <div className="container apply-success-wrap">
            <div className="form-card apply-success">
              <span className="apply-success-icon">
                <CircleCheck size={40} aria-hidden="true" />
              </span>
              <Eyebrow>Application received</Eyebrow>
              <h2>You&apos;re one step closer!</h2>
              <p>
                Thank you, {form.firstName}. Your application has been saved and a consultant will review it within
                1–2 business days. Keep your reference number safe — you&apos;ll need it to track progress.
              </p>
              <div className="reference-box">
                <span>Your reference number</span>
                <strong>{result.reference}</strong>
                <button type="button" className="btn btn-outline-light btn-sm" onClick={copyReference}>
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <ol className="apply-success-steps">
                <li>
                  <strong>Check your inbox</strong>
                  <span>We&apos;ve noted {result.email} for updates about your application.</span>
                </li>
                <li>
                  <strong>Consultant review</strong>
                  <span>We&apos;ll confirm your program and school options and send a document checklist.</span>
                </li>
                <li>
                  <strong>Track anytime</strong>
                  <span>Use your reference number and email on the Track Application page.</span>
                </li>
              </ol>
              <div className="apply-success-actions">
                <Link href={`/track?reference=${encodeURIComponent(result.reference)}&email=${encodeURIComponent(result.email)}`} className="btn btn-primary btn-lg">
                  Track my application <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/" className="btn btn-outline btn-lg">
                  Back to home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={isInternational ? "International application" : "Domestic application"}
        crumb={isInternational ? "Apply / International" : "Apply / Domestic"}
        compact
        title={title}
        intro={
          isInternational
            ? "Tell us about yourself and your study goals. A consultant will confirm your options and guide you through the next steps."
            : "Tell us about yourself and your study goals. A consultant will confirm your options, funding and next steps."
        }
      />

      <section className="section section-cream apply-form-section">
        <div className="container apply-form-layout">
          <div className="apply-form-main">
            <div className="apply-switch" role="group" aria-label="Application type">
              <Link href="/apply/international" className={isInternational ? "is-active" : ""}>
                <Globe2 size={16} aria-hidden="true" /> International student
              </Link>
              <Link href="/apply/local" className={!isInternational ? "is-active" : ""}>
                <MapPin size={16} aria-hidden="true" /> Domestic student (PR / Citizen)
              </Link>
            </div>

            <ol className="stepper" aria-label="Application progress">
              {STEP_LABELS.map((label, index) => (
                <li key={label} className={`stepper-item ${index === step ? "is-current" : ""} ${index < step ? "is-done" : ""}`}>
                  <button
                    type="button"
                    onClick={() => (index < step ? jumpTo(index) : undefined)}
                    disabled={index > step}
                    aria-current={index === step ? "step" : undefined}
                  >
                    <span className="stepper-number">{index < step ? <Check size={15} aria-hidden="true" /> : index + 1}</span>
                    <span className="stepper-label">{label}</span>
                  </button>
                </li>
              ))}
            </ol>

            <form className="form-card apply-form" onSubmit={onSubmit} noValidate>
              {serverError ? (
                <p className="form-alert" role="alert">
                  {serverError}
                </p>
              ) : null}

              {step === 0 ? (
                <fieldset className="form-fieldset">
                  <legend>
                    <span className="form-step-tag">Step 1 of 3</span>
                    Personal information
                  </legend>
                  <p className="form-step-intro">Exactly as it appears on your passport or government ID.</p>
                  <div className="form-grid">
                    <Field label="First name" required error={errors.firstName} htmlFor="field-firstName">
                      <input id="field-firstName" {...bind("firstName")} autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} />
                    </Field>
                    <Field label="Middle name" error={errors.middleName} htmlFor="field-middleName">
                      <input id="field-middleName" {...bind("middleName")} autoComplete="additional-name" />
                    </Field>
                    <Field label="Last name" required error={errors.lastName} htmlFor="field-lastName">
                      <input id="field-lastName" {...bind("lastName")} autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} />
                    </Field>
                    <Field label="Date of birth" required error={errors.dob} htmlFor="field-dob">
                      <input id="field-dob" type="date" {...bind("dob")} max={new Date().toISOString().slice(0, 10)} aria-invalid={Boolean(errors.dob)} />
                    </Field>
                    <Field label="Gender" required error={errors.gender} htmlFor="field-gender">
                      <select id="field-gender" {...bind("gender")} aria-invalid={Boolean(errors.gender)}>
                        <option value="">Select…</option>
                        {GENDERS.map((item) => (
                          <option key={item}>{item}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Marital status" error={errors.maritalStatus} htmlFor="field-maritalStatus">
                      <select id="field-maritalStatus" {...bind("maritalStatus")}>
                        <option value="">Select…</option>
                        {MARITAL_STATUSES.map((item) => (
                          <option key={item}>{item}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Email address" required error={errors.email} htmlFor="field-email">
                      <input id="field-email" type="email" {...bind("email")} autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
                    </Field>
                    <Field label="Mobile phone" required error={errors.phone} htmlFor="field-phone">
                      <input id="field-phone" type="tel" {...bind("phone")} autoComplete="tel" placeholder="+1 403 555 0123" aria-invalid={Boolean(errors.phone)} />
                    </Field>

                    {isInternational ? (
                      <>
                        <Field label="Country of citizenship" required error={errors.nationality} htmlFor="field-nationality">
                          <select id="field-nationality" {...bind("nationality")} aria-invalid={Boolean(errors.nationality)}>
                            <option value="">Select country…</option>
                            {COUNTRIES.filter((c) => c !== "Canada").map((item) => (
                              <option key={item}>{item}</option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Passport number" required error={errors.passportNumber} htmlFor="field-passportNumber">
                          <input id="field-passportNumber" {...bind("passportNumber")} placeholder="e.g. P1234567A" aria-invalid={Boolean(errors.passportNumber)} />
                        </Field>
                        <Field label="Passport expiry date" error={errors.passportExpiry} htmlFor="field-passportExpiry">
                          <input id="field-passportExpiry" type="date" {...bind("passportExpiry")} />
                        </Field>
                      </>
                    ) : (
                      <>
                        <Field label="Status in Canada" required error={errors.citizenshipStatus} htmlFor="field-citizenshipStatus">
                          <select id="field-citizenshipStatus" {...bind("citizenshipStatus")} aria-invalid={Boolean(errors.citizenshipStatus)}>
                            <option value="">Select…</option>
                            <option value="PR">Permanent Resident (PR)</option>
                            <option value="Citizen">Canadian Citizen</option>
                          </select>
                        </Field>
                        <Field label="City / province for the last 12 months" required error={errors.previousResidence} htmlFor="field-previousResidence">
                          <input id="field-previousResidence" {...bind("previousResidence")} placeholder="e.g. Calgary, Alberta" aria-invalid={Boolean(errors.previousResidence)} />
                        </Field>
                        <Field label="SIN (optional)" error={errors.sin} htmlFor="field-sin" hint="Used only to help assess funding eligibility.">
                          <input id="field-sin" {...bind("sin")} placeholder="Optional" inputMode="numeric" />
                        </Field>
                      </>
                    )}
                  </div>

                  <h4 className="form-subhead">Current address</h4>
                  <div className="form-grid">
                    <Field label="Street address" required error={errors.address} htmlFor="field-address" className="field-full">
                      <input id="field-address" {...bind("address")} autoComplete="street-address" aria-invalid={Boolean(errors.address)} />
                    </Field>
                    <Field label="City" required error={errors.city} htmlFor="field-city">
                      <input id="field-city" {...bind("city")} autoComplete="address-level2" aria-invalid={Boolean(errors.city)} />
                    </Field>
                    {isInternational ? (
                      <Field label="Province / state / region" required error={errors.provinceState} htmlFor="field-provinceState">
                        <input id="field-provinceState" {...bind("provinceState")} aria-invalid={Boolean(errors.provinceState)} />
                      </Field>
                    ) : (
                      <Field label="Province / territory" required error={errors.provinceState} htmlFor="field-provinceState">
                        <select id="field-provinceState" {...bind("provinceState")} aria-invalid={Boolean(errors.provinceState)}>
                          <option value="">Select province…</option>
                          {PROVINCES.map((item) => (
                            <option key={item}>{item}</option>
                          ))}
                        </select>
                      </Field>
                    )}
                    <Field label="Postal / ZIP code" error={errors.postalCode} htmlFor="field-postalCode">
                      <input id="field-postalCode" {...bind("postalCode")} autoComplete="postal-code" />
                    </Field>
                    {isInternational ? (
                      <Field label="Country of residence" required error={errors.country} htmlFor="field-country">
                        <select id="field-country" {...bind("country")} aria-invalid={Boolean(errors.country)}>
                          <option value="">Select country…</option>
                          {COUNTRIES.map((item) => (
                            <option key={item}>{item}</option>
                          ))}
                        </select>
                      </Field>
                    ) : (
                      <Field label="Country" htmlFor="field-country">
                        <input id="field-country" value="Canada" readOnly />
                      </Field>
                    )}
                  </div>
                </fieldset>
              ) : null}

              {step === 1 ? (
                <fieldset className="form-fieldset">
                  <legend>
                    <span className="form-step-tag">Step 2 of 3</span>
                    Study plans
                  </legend>
                  <p className="form-step-intro">
                    Not sure which program to pick? Choose your best options for now — your consultant can help you
                    refine them.
                  </p>
                  <div className="form-grid">
                    <Field label="First-choice program" required error={errors.programFirst} htmlFor="field-programFirst" className="field-full">
                      <select id="field-programFirst" {...bind("programFirst")} aria-invalid={Boolean(errors.programFirst)}>
                        <option value="">Select a program…</option>
                        {programsByCategory.map(([category, list]) => (
                          <optgroup key={category} label={category}>
                            {list.map((program) => (
                              <option key={program.id} value={program.name}>
                                {program.name}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </Field>
                    <Field label="Second-choice program (optional)" error={errors.programSecond} htmlFor="field-programSecond">
                      <select id="field-programSecond" {...bind("programSecond")}>
                        <option value="">Select a program…</option>
                        {programsByCategory.map(([category, list]) => (
                          <optgroup key={category} label={category}>
                            {list
                              .filter((program) => program.name !== form.programFirst)
                              .map((program) => (
                                <option key={program.id} value={program.name}>
                                  {program.name}
                                </option>
                              ))}
                          </optgroup>
                        ))}
                      </select>
                    </Field>
                    <Field label="Third-choice program (optional)" error={errors.programThird} htmlFor="field-programThird">
                      <select id="field-programThird" {...bind("programThird")}>
                        <option value="">Select a program…</option>
                        {programsByCategory.map(([category, list]) => (
                          <optgroup key={category} label={category}>
                            {list
                              .filter((program) => program.name !== form.programFirst && program.name !== form.programSecond)
                              .map((program) => (
                                <option key={program.id} value={program.name}>
                                  {program.name}
                                </option>
                              ))}
                          </optgroup>
                        ))}
                      </select>
                    </Field>
                    <Field
                      label="Preferred school (optional)"
                      error={errors.preferredSchool}
                      htmlFor="field-preferredSchool"
                      hint="You can find schools on our International or Domestic Schools pages."
                    >
                      <input id="field-preferredSchool" {...bind("preferredSchool")} placeholder="e.g. Bow Valley College" />
                    </Field>
                    <Field label="Delivery method" error={errors.deliveryMethod} htmlFor="field-deliveryMethod">
                      <select id="field-deliveryMethod" {...bind("deliveryMethod")}>
                        {DELIVERY_METHODS.map((item) => (
                          <option key={item}>{item}</option>
                        ))}
                      </select>
                    </Field>
                    <Field
                      label="Preferred start date (optional)"
                      error={errors.startDate}
                      htmlFor="field-startDate"
                      hint={isInternational ? "Common intakes: January, May/June and September/October." : "Many schools offer monthly or year-round intakes."}
                    >
                      <input id="field-startDate" type="date" {...bind("startDate")} />
                    </Field>
                    <Field label={isInternational ? "English test score (optional)" : "Highest education / qualification"} required={!isInternational} error={isInternational ? errors.englishTest : errors.education} htmlFor={isInternational ? "field-englishTest" : "field-education"}>
                      {isInternational ? (
                        <input id="field-englishTest" {...bind("englishTest")} placeholder="e.g. IELTS 6.5 overall / Duolingo 110" />
                      ) : (
                        <select id="field-education" {...bind("education")} aria-invalid={Boolean(errors.education)}>
                          <option value="">Select…</option>
                          <option>High school (in progress)</option>
                          <option>High school graduate</option>
                          <option>College certificate / diploma</option>
                          <option>Bachelor&apos;s degree</option>
                          <option>Master&apos;s degree</option>
                          <option>Other</option>
                        </select>
                      )}
                    </Field>
                    {isInternational ? (
                      <Field label="Highest education completed (optional)" error={errors.education} htmlFor="field-education">
                        <select id="field-education" {...bind("education")}>
                          <option value="">Select…</option>
                          <option>High school (in progress)</option>
                          <option>High school graduate</option>
                          <option>College certificate / diploma</option>
                          <option>Bachelor&apos;s degree</option>
                          <option>Master&apos;s degree</option>
                          <option>Other</option>
                        </select>
                      </Field>
                    ) : (
                      <Field
                        label="Student income — Line 150"
                        required
                        error={errors.studentIncome}
                        htmlFor="field-studentIncome"
                        hint="From your most recent tax return, if available. Used to assess funding options."
                      >
                        <input id="field-studentIncome" {...bind("studentIncome")} inputMode="decimal" placeholder="$0.00" />
                      </Field>
                    )}
                    <Field label="How did you hear about ECC?" error={errors.source} htmlFor="field-source">
                      <select id="field-source" {...bind("source")}>
                        <option value="">Select…</option>
                        {REFERRAL_SOURCES.map((item) => (
                          <option key={item}>{item}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </fieldset>
              ) : null}

              {step === 2 ? (
                <fieldset className="form-fieldset">
                  <legend>
                    <span className="form-step-tag">Step 3 of 3</span>
                    Review &amp; submit
                  </legend>
                  <p className="form-step-intro">Check your details below. You can go back and edit any section.</p>

                  <div className="review-grid">
                    <ReviewBlock title="About you" onEdit={() => jumpTo(0)}>
                      <ReviewRow label="Full name" value={[form.firstName, form.middleName, form.lastName].filter(Boolean).join(" ")} />
                      <ReviewRow label="Date of birth" value={form.dob} />
                      <ReviewRow label="Gender" value={form.gender} />
                      <ReviewRow label="Email" value={form.email} />
                      <ReviewRow label="Phone" value={form.phone} />
                      {isInternational ? (
                        <>
                          <ReviewRow label="Citizenship" value={form.nationality} />
                          <ReviewRow label="Passport" value={[form.passportNumber, form.passportExpiry].filter(Boolean).join(" · ")} />
                        </>
                      ) : (
                        <>
                          <ReviewRow label="Status in Canada" value={form.citizenshipStatus === "PR" ? "Permanent Resident" : form.citizenshipStatus} />
                          <ReviewRow label="Last 12 months residence" value={form.previousResidence} />
                        </>
                      )}
                      <ReviewRow label="Address" value={[form.address, form.city, form.provinceState, form.postalCode, form.country].filter(Boolean).join(", ")} />
                    </ReviewBlock>

                    <ReviewBlock title="Study plans" onEdit={() => jumpTo(1)}>
                      <ReviewRow label="First choice" value={form.programFirst} />
                      {form.programSecond ? <ReviewRow label="Second choice" value={form.programSecond} /> : null}
                      {form.programThird ? <ReviewRow label="Third choice" value={form.programThird} /> : null}
                      {form.preferredSchool ? <ReviewRow label="Preferred school" value={form.preferredSchool} /> : null}
                      <ReviewRow label="Delivery" value={form.deliveryMethod} />
                      {form.startDate ? <ReviewRow label="Preferred start" value={form.startDate} /> : null}
                      {isInternational && form.englishTest ? <ReviewRow label="English test" value={form.englishTest} /> : null}
                      {!isInternational && form.education ? <ReviewRow label="Education" value={form.education} /> : null}
                      {!isInternational && form.studentIncome ? <ReviewRow label="Student income" value={form.studentIncome} /> : null}
                      {form.source ? <ReviewRow label="Heard about ECC via" value={form.source} /> : null}
                    </ReviewBlock>
                  </div>

                  <div className="field field-full">
                    <label htmlFor="field-notes">Anything else we should know? (optional)</label>
                    <textarea
                      id="field-notes"
                      rows={4}
                      {...bind("notes")}
                      placeholder="Questions, accessibility needs, preferred campus, family accompanying you, funding situation…"
                    />
                  </div>

                  <label className={`consent-box ${errors.consent ? "has-error" : ""}`} htmlFor="field-consent">
                    <input
                      id="field-consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(event) => update("consent", event.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                    />
                    <span>
                      <strong>I consent to ECC Consulting Agency collecting and using the information above</strong> to
                      assess my application, recommend programs and schools, and contact me about my inquiry. I
                      understand my information will not be sold or shared except with relevant institutions and
                      service partners involved in my application.
                    </span>
                  </label>
                  {errors.consent ? <p className="field-error">{errors.consent}</p> : null}
                </fieldset>
              ) : null}

              <div className="form-nav">
                {step > 0 ? (
                  <button type="button" className="btn btn-outline btn-lg" onClick={goBack}>
                    <ArrowLeft size={17} aria-hidden="true" /> Back
                  </button>
                ) : (
                  <span className="form-nav-hint">
                    <ShieldCheck size={16} aria-hidden="true" /> Your details are stored securely
                  </span>
                )}
                {step < 2 ? (
                  <button type="button" className="btn btn-primary btn-lg" onClick={goNext}>
                    Continue <ArrowRight size={17} aria-hidden="true" />
                  </button>
                ) : (
                  <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                    {submitting ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Sparkles size={17} aria-hidden="true" />}
                    {submitting ? "Submitting…" : "Submit application"}
                  </button>
                )}
              </div>
            </form>
          </div>

          <aside className="apply-aside">
            <Reveal className="apply-aside-card apply-aside-help">
              <Eyebrow>Need a hand?</Eyebrow>
              <h3>We&apos;re happy to help.</h3>
              <p>Not sure about a field or which program to choose? Call us or book a free consultation — we&apos;ll walk you through it.</p>
              <a href={SITE.phoneHref} className="btn btn-navy btn-block">
                <Phone size={16} aria-hidden="true" /> {SITE.phone}
              </a>
              <Link href="/contact" className="arrow-link">
                Send us a message
              </Link>
            </Reveal>
            <Reveal delay={80} className="apply-aside-card">
              <h3>
                <FileText size={18} aria-hidden="true" /> Helpful to have ready
              </h3>
              <ul className="apply-aside-list">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" /> Passport or government ID details
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" /> Your education history
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" /> Program or career interests
                </li>
                {isInternational ? (
                  <li>
                    <CheckCircle2 size={17} aria-hidden="true" /> English test score, if you have one
                  </li>
                ) : (
                  <li>
                    <CheckCircle2 size={17} aria-hidden="true" /> Recent tax return (for funding options)
                  </li>
                )}
              </ul>
              <p className="apply-aside-note">Don&apos;t have everything yet? That&apos;s okay — you can apply now and send documents later.</p>
            </Reveal>
            <Reveal delay={140} className="apply-aside-card apply-aside-privacy">
              <Info size={18} aria-hidden="true" />
              <p>Your application is stored securely and reviewed only by ECC&apos;s admissions team.</p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  required,
  error,
  htmlFor,
  hint,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  htmlFor: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={htmlFor}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="field-hint">{hint}</p> : null}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <div className="review-block">
      <div className="review-block-head">
        <h4>{title}</h4>
        <button type="button" className="review-edit" onClick={onEdit}>
          Edit
        </button>
      </div>
      <dl>{children}</dl>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="review-row">
      <dt>{label}</dt>
      <dd>{value || "—"}</dd>
    </div>
  );
}
