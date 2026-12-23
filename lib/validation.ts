import type { ApplicationInput } from "./db";
import { APPLICATION_STATUSES, type ApplicationStatus, type ApplicationType } from "./types";

export type FieldErrors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function nullable(value: unknown): string | null {
  const s = str(value);
  return s ? s.slice(0, 500) : null;
}

export function isValidEmail(value: string) {
  return EMAIL_RE.test(value);
}

export function validateApplication(body: unknown): { data?: ApplicationInput; errors: FieldErrors } {
  const errors: FieldErrors = {};
  if (!body || typeof body !== "object") return { errors: { form: "Invalid request body." } };
  const b = body as Record<string, unknown>;

  const type = str(b.type);
  if (type !== "international" && type !== "local") errors.type = "Choose an application type.";

  const firstName = str(b.firstName).slice(0, 100);
  const lastName = str(b.lastName).slice(0, 100);
  const dob = str(b.dob);
  const gender = str(b.gender);
  const email = str(b.email).toLowerCase();
  const phone = str(b.phone);
  const address = str(b.address).slice(0, 300);
  const city = str(b.city).slice(0, 120);
  const provinceState = str(b.provinceState).slice(0, 120);
  const country = str(b.country).slice(0, 120);
  const programFirst = str(b.programFirst);

  if (!firstName) errors.firstName = "First name is required.";
  if (!lastName) errors.lastName = "Last name is required.";
  if (!dob) {
    errors.dob = "Date of birth is required.";
  } else {
    const date = new Date(`${dob}T00:00:00`);
    if (Number.isNaN(date.getTime()) || date > new Date()) errors.dob = "Enter a valid date of birth.";
  }
  if (!gender) errors.gender = "Select a gender.";
  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!phone) errors.phone = "Phone number is required.";
  else if (phone.replace(/[^\d]/g, "").length < 7) errors.phone = "Enter a valid phone number.";
  if (!address) errors.address = "Street address is required.";
  if (!city) errors.city = "City is required.";
  if (!provinceState) errors.provinceState = "Province / state is required.";
  if (!country) errors.country = "Country is required.";
  if (!programFirst) errors.programFirst = "Choose a first-choice program.";

  if (type === "international") {
    if (!str(b.nationality)) errors.nationality = "Country of citizenship is required.";
    if (!str(b.passportNumber)) errors.passportNumber = "Passport number is required.";
  }

  if (type === "local") {
    const status = str(b.citizenshipStatus);
    if (status !== "PR" && status !== "Citizen") errors.citizenshipStatus = "Select your status in Canada.";
    if (!str(b.previousResidence)) errors.previousResidence = "Tell us where you lived for the last 12 months.";
    if (!str(b.studentIncome)) errors.studentIncome = "Student income (Line 150) is required.";
    if (!str(b.education)) errors.education = "Select your highest education / qualification.";
  }

  if (b.consent !== true) errors.consent = "Please provide consent so we can process your application.";

  if (Object.keys(errors).length > 0) return { errors };

  const data: ApplicationInput = {
    type: type as ApplicationType,
    firstName,
    middleName: nullable(b.middleName),
    lastName,
    dob,
    gender: gender.slice(0, 40),
    email,
    phone: phone.slice(0, 60),
    maritalStatus: nullable(b.maritalStatus),
    nationality: nullable(b.nationality),
    citizenshipStatus: nullable(b.citizenshipStatus),
    passportNumber: nullable(b.passportNumber),
    passportExpiry: nullable(b.passportExpiry),
    address,
    city,
    provinceState,
    postalCode: nullable(b.postalCode),
    country,
    previousResidence: nullable(b.previousResidence),
    sin: nullable(b.sin),
    studentIncome: nullable(b.studentIncome),
    education: nullable(b.education),
    englishTest: nullable(b.englishTest),
    programFirst: programFirst.slice(0, 200),
    programSecond: nullable(b.programSecond),
    programThird: nullable(b.programThird),
    preferredSchool: nullable(b.preferredSchool),
    deliveryMethod: nullable(b.deliveryMethod),
    startDate: nullable(b.startDate),
    source: nullable(b.source),
    notes: nullable(b.notes),
    consent: true,
  };

  return { data, errors };
}

export function validateInquiry(body: unknown): {
  data?: { name: string; email: string; phone: string | null; topic: string; message: string };
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  if (!body || typeof body !== "object") return { errors: { form: "Invalid request body." } };
  const b = body as Record<string, unknown>;
  const name = str(b.name).slice(0, 120);
  const email = str(b.email).toLowerCase();
  const phone = nullable(b.phone);
  const topic = str(b.topic).slice(0, 80) || "General inquiry";
  const message = str(b.message).slice(0, 4000);

  if (!name) errors.name = "Name is required.";
  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (phone && phone.replace(/[^\d]/g, "").length < 7) errors.phone = "Enter a valid phone number.";
  if (!message) errors.message = "Tell us how we can help.";
  else if (message.length < 10) errors.message = "Please add a little more detail (at least 10 characters).";

  if (Object.keys(errors).length > 0) return { errors };
  return { data: { name, email, phone, topic, message }, errors };
}

export function validateSubscription(body: unknown): { email?: string; errors: FieldErrors } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const email = str(b.email).toLowerCase();
  if (!email || !isValidEmail(email)) return { errors: { email: "Enter a valid email address." } };
  return { email, errors: {} };
}

export function validateTestimonial(body: unknown): {
  data?: { name: string; quote: string; rating: number; program: string | null };
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const name = str(b.name).slice(0, 100);
  const quote = str(b.quote).slice(0, 1200);
  const program = nullable(b.program);
  const rating = Number(b.rating ?? 5);
  if (!name) errors.name = "Your name is required.";
  if (!quote) errors.quote = "Please share your experience.";
  else if (quote.length < 10) errors.quote = "Please add a little more detail (at least 10 characters).";
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.rating = "Choose a rating from 1 to 5.";
  if (Object.keys(errors).length > 0) return { errors };
  return { data: { name, quote, rating, program }, errors };
}

export function isApplicationStatus(value: unknown): value is ApplicationStatus {
  return typeof value === "string" && (APPLICATION_STATUSES as readonly string[]).includes(value);
}
