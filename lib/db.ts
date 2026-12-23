import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import {
  DEMO_SUBSCRIBERS,
  DESTINATIONS,
  PARTNERS,
  PROGRAMS,
  TEAM,
  TESTIMONIALS,
} from "./seed-data";
import type {
  AdminOverview,
  ApplicationRecord,
  ApplicationStatus,
  ApplicationType,
  BootstrapData,
  Destination,
  DestinationKind,
  InquiryRecord,
  InquiryStatus,
  Partner,
  Program,
  SubscriberRecord,
  TeamGroup,
  TeamMember,
  Testimonial,
  TestimonialStatus,
  TrackedApplication,
} from "./types";

type Db = Database.Database;

const globalForDb = globalThis as unknown as { __eccDb?: Db };

function databasePath() {
  return process.env.DATABASE_PATH || path.join(process.cwd(), "data", "ecc.db");
}

function isoDaysAgo(daysAgo: number, hoursOffset = 0) {
  return new Date(Date.now() - daysAgo * 86_400_000 + hoursOffset * 3_600_000).toISOString();
}

function createSchema(db: Db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS programs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      domestic INTEGER NOT NULL DEFAULT 1,
      international INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS destinations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kind TEXT NOT NULL CHECK (kind IN ('international', 'domestic')),
      slug TEXT NOT NULL,
      name TEXT NOT NULL,
      code TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      highlights TEXT NOT NULL,
      logos TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      UNIQUE (kind, slug)
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      location TEXT,
      email TEXT,
      photo TEXT,
      group_name TEXT NOT NULL CHECK (group_name IN ('leadership', 'global', 'canada')),
      bio TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      quote TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      program TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS partner_logos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      logo TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL CHECK (type IN ('international', 'local')),
      first_name TEXT NOT NULL,
      middle_name TEXT,
      last_name TEXT NOT NULL,
      dob TEXT NOT NULL,
      gender TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      marital_status TEXT,
      nationality TEXT,
      citizenship_status TEXT,
      passport_number TEXT,
      passport_expiry TEXT,
      address TEXT NOT NULL,
      city TEXT NOT NULL,
      province_state TEXT NOT NULL,
      postal_code TEXT,
      country TEXT NOT NULL,
      previous_residence TEXT,
      sin TEXT,
      student_income TEXT,
      education TEXT,
      english_test TEXT,
      program_first TEXT NOT NULL,
      program_second TEXT,
      program_third TEXT,
      preferred_school TEXT,
      delivery_method TEXT,
      start_date TEXT,
      source TEXT,
      notes TEXT,
      consent INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'new',
      admin_notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      topic TEXT NOT NULL DEFAULT 'General inquiry',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'replied', 'archived')),
      admin_notes TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      source TEXT,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_applications_created ON applications (created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries (created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_testimonials_status ON testimonials (status);
  `);
}

interface DemoApplication {
  reference: string;
  type: ApplicationType;
  firstName: string;
  middleName: string | null;
  lastName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  maritalStatus: string;
  nationality: string | null;
  citizenshipStatus: string | null;
  passportNumber: string | null;
  passportExpiry: string | null;
  address: string;
  city: string;
  provinceState: string;
  postalCode: string;
  country: string;
  previousResidence: string | null;
  studentIncome: string | null;
  education: string;
  programFirst: string;
  programSecond: string | null;
  preferredSchool: string;
  deliveryMethod: string;
  startDate: string;
  source: string;
  notes: string;
  status: ApplicationStatus;
  daysAgo: number;
}

const DEMO_APPLICATIONS: DemoApplication[] = [
  {
    reference: "ECC-INT-8F3K2A",
    type: "international",
    firstName: "Maria",
    middleName: "Cruz",
    lastName: "Santos",
    dob: "1998-04-12",
    gender: "Female",
    email: "maria.santos@example.com",
    phone: "+63 917 555 0142",
    maritalStatus: "Single",
    nationality: "Philippines",
    citizenshipStatus: null,
    passportNumber: "P4829103A",
    passportExpiry: "2031-08-20",
    address: "18 Mabini Street, Barangay San Antonio",
    city: "Manila",
    provinceState: "Metro Manila",
    postalCode: "1203",
    country: "Philippines",
    previousResidence: null,
    studentIncome: null,
    education: "Bachelor's degree",
    programFirst: "Health Care Aide",
    programSecond: "Medical Office Administration",
    preferredSchool: "Bow Valley College",
    deliveryMethod: "Full-time",
    startDate: "2027-01-11",
    source: "Facebook",
    notes: "Looking to move to Calgary with my family. Interested in January intake.",
    status: "in_review",
    daysAgo: 2,
  },
  {
    reference: "ECC-INT-5H7Q9M",
    type: "international",
    firstName: "Arjun",
    middleName: null,
    lastName: "Mehta",
    dob: "2001-11-03",
    gender: "Male",
    email: "arjun.mehta@example.com",
    phone: "+91 98765 43210",
    maritalStatus: "Single",
    nationality: "India",
    citizenshipStatus: null,
    passportNumber: "Z8391042",
    passportExpiry: "2032-02-14",
    address: "402 Sunrise Residency, Satellite Road",
    city: "Ahmedabad",
    provinceState: "Gujarat",
    postalCode: "380015",
    country: "India",
    previousResidence: null,
    studentIncome: null,
    education: "Bachelor's degree",
    programFirst: "Network Systems Management",
    programSecond: "Help Desk Analyst",
    preferredSchool: "Seneca Polytechnic",
    deliveryMethod: "Full-time",
    startDate: "2027-01-11",
    source: "Agent",
    notes: "IELTS 7.0 overall. Transcripts available on request.",
    status: "docs_requested",
    daysAgo: 5,
  },
  {
    reference: "ECC-LOC-3T6R8X",
    type: "local",
    firstName: "Liam",
    middleName: null,
    lastName: "MacLeod",
    dob: "2004-06-28",
    gender: "Male",
    email: "liam.macleod@example.com",
    phone: "(403) 555-0187",
    maritalStatus: "Single",
    nationality: "Canada",
    citizenshipStatus: "Citizen",
    passportNumber: null,
    passportExpiry: null,
    address: "224 Riverbend Way SE",
    city: "Calgary",
    provinceState: "Alberta",
    postalCode: "T2C 3Z9",
    country: "Canada",
    previousResidence: "Calgary, Alberta",
    studentIncome: "$18,400",
    education: "High school graduate",
    programFirst: "Business Administration",
    programSecond: "Digital Marketing",
    preferredSchool: "SAIT",
    deliveryMethod: "Full-time",
    startDate: "2027-01-11",
    source: "Friend or family",
    notes: "Applying for student funding. Interested in transferring to a university later.",
    status: "submitted",
    daysAgo: 8,
  },
  {
    reference: "ECC-INT-9N2V4C",
    type: "international",
    firstName: "Ifeoma",
    middleName: "Adaeze",
    lastName: "Okafor",
    dob: "1996-09-17",
    gender: "Female",
    email: "ifeoma.okafor@example.com",
    phone: "+234 803 555 0119",
    maritalStatus: "Married",
    nationality: "Nigeria",
    citizenshipStatus: null,
    passportNumber: "A09182736",
    passportExpiry: "2030-05-30",
    address: "14 Adeola Odeku Street, Victoria Island",
    city: "Lagos",
    provinceState: "Lagos",
    postalCode: "101241",
    country: "Nigeria",
    previousResidence: null,
    studentIncome: null,
    education: "Bachelor's degree",
    programFirst: "Digital Marketing",
    programSecond: "Business & Digital Marketing Management",
    preferredSchool: "Humber Polytechnic",
    deliveryMethod: "Full-time",
    startDate: "2027-05-10",
    source: "Website",
    notes: "Five years of marketing experience. Hoping to bring my family after graduation.",
    status: "offer_received",
    daysAgo: 13,
  },
  {
    reference: "ECC-LOC-4W8P2D",
    type: "local",
    firstName: "Sophie",
    middleName: null,
    lastName: "Tremblay",
    dob: "2005-02-09",
    gender: "Female",
    email: "sophie.tremblay@example.com",
    phone: "(613) 555-0144",
    maritalStatus: "Single",
    nationality: "Canada",
    citizenshipStatus: "PR",
    passportNumber: null,
    passportExpiry: null,
    address: "88 Rideau Terrace",
    city: "Ottawa",
    provinceState: "Ontario",
    postalCode: "K1M 0A2",
    country: "Canada",
    previousResidence: "Ottawa, Ontario",
    studentIncome: "$9,800",
    education: "High school graduate",
    programFirst: "Health Care Aide",
    programSecond: "Medical Office Administration",
    preferredSchool: "Algonquin College",
    deliveryMethod: "Full-time",
    startDate: "2027-01-11",
    source: "Google",
    notes: "Recent PR. Interested in healthcare programs with clinical placements.",
    status: "new",
    daysAgo: 1,
  },
  {
    reference: "ECC-INT-6J9B3L",
    type: "international",
    firstName: "Daniel",
    middleName: null,
    lastName: "Kim",
    dob: "2000-12-21",
    gender: "Male",
    email: "daniel.kim@example.com",
    phone: "+82 10 5550 1928",
    maritalStatus: "Single",
    nationality: "Other",
    citizenshipStatus: null,
    passportNumber: "M92048175",
    passportExpiry: "2031-10-05",
    address: "27 Yeonhui-ro, Seodaemun-gu",
    city: "Seoul",
    provinceState: "Seoul",
    postalCode: "03782",
    country: "Other",
    previousResidence: null,
    studentIncome: null,
    education: "College certificate / diploma",
    programFirst: "Hospitality Business Management",
    programSecond: "Event Specialist",
    preferredSchool: "Niagara College Canada",
    deliveryMethod: "Full-time",
    startDate: "2026-09-07",
    source: "Agent",
    notes: "Visa approved. Arriving in August — needs housing information.",
    status: "visa_approved",
    daysAgo: 21,
  },
];

function seedDatabase(db: Db) {
  const seeded = db.prepare("SELECT value FROM meta WHERE key = 'seeded'").get() as { value: string } | undefined;
  if (seeded) return;

  const seed = db.transaction(() => {
    const insertProgram = db.prepare(
      `INSERT INTO programs (name, category, description, domestic, international, featured)
       VALUES (@name, @category, @description, @domestic, @international, @featured)`,
    );
    for (const program of PROGRAMS) insertProgram.run(program);

    const insertDestination = db.prepare(
      `INSERT INTO destinations (kind, slug, name, code, tagline, description, highlights, logos, sort_order)
       VALUES (@kind, @slug, @name, @code, @tagline, @description, @highlights, @logos, @sortOrder)`,
    );
    for (const destination of DESTINATIONS) {
      insertDestination.run({
        ...destination,
        highlights: JSON.stringify(destination.highlights),
        logos: JSON.stringify(destination.logos),
      });
    }

    const insertTeam = db.prepare(
      `INSERT INTO team_members (slug, name, role, location, email, photo, group_name, bio, sort_order)
       VALUES (@slug, @name, @role, @location, @email, @photo, @group, @bio, @sortOrder)`,
    );
    for (const member of TEAM) insertTeam.run({ ...member, group: member.group });

    const insertTestimonial = db.prepare(
      `INSERT INTO testimonials (name, quote, rating, program, status, featured, created_at)
       VALUES (@name, @quote, @rating, @program, @status, @featured, @createdAt)`,
    );
    for (const t of TESTIMONIALS) {
      insertTestimonial.run({
        name: t.name,
        quote: t.quote,
        rating: t.rating,
        program: t.program,
        status: t.status,
        featured: t.featured,
        createdAt: isoDaysAgo(t.daysAgo),
      });
    }

    const insertPartner = db.prepare(
      `INSERT INTO partner_logos (name, category, logo, sort_order) VALUES (@name, @category, @logo, @sortOrder)`,
    );
    for (const partner of PARTNERS) insertPartner.run(partner);

    const insertApplication = db.prepare(
      `INSERT INTO applications (
        reference, type, first_name, middle_name, last_name, dob, gender, email, phone, marital_status,
        nationality, citizenship_status, passport_number, passport_expiry, address, city, province_state,
        postal_code, country, previous_residence, sin, student_income, education, english_test,
        program_first, program_second, program_third, preferred_school, delivery_method, start_date,
        source, notes, consent, status, admin_notes, created_at, updated_at
      ) VALUES (
        @reference, @type, @firstName, @middleName, @lastName, @dob, @gender, @email, @phone, @maritalStatus,
        @nationality, @citizenshipStatus, @passportNumber, @passportExpiry, @address, @city, @provinceState,
        @postalCode, @country, @previousResidence, @sin, @studentIncome, @education, @englishTest,
        @programFirst, @programSecond, @programThird, @preferredSchool, @deliveryMethod, @startDate,
        @source, @notes, @consent, @status, @adminNotes, @createdAt, @updatedAt
      )`,
    );
    for (const app of DEMO_APPLICATIONS) {
      const createdAt = isoDaysAgo(app.daysAgo, -3);
      insertApplication.run({
        ...app,
        sin: null,
        englishTest: app.type === "international" ? "IELTS 6.5" : null,
        programThird: null,
        consent: 1,
        adminNotes: null,
        createdAt,
        updatedAt: isoDaysAgo(Math.max(0, app.daysAgo - 1), 2),
      });
    }

    const insertInquiry = db.prepare(
      `INSERT INTO inquiries (name, email, phone, topic, message, status, admin_notes, created_at)
       VALUES (@name, @email, @phone, @topic, @message, @status, @adminNotes, @createdAt)`,
    );
    const demoInquiries = [
      {
        name: "Amelia Chen",
        email: "amelia.chen@example.com",
        phone: "(587) 555-0123",
        topic: "International admissions",
        message:
          "Hi! I'm finishing my bachelor's degree in Vietnam and would like to know which January intake programs in healthcare I might qualify for. Could we book a consultation next week?",
        status: "new",
        adminNotes: null,
        daysAgo: 0,
      },
      {
        name: "Marcus Johnson",
        email: "marcus.johnson@example.com",
        phone: "(403) 555-0199",
        topic: "Domestic admissions",
        message:
          "I'm a permanent resident in Calgary looking to retrain as a paralegal. Can you help me understand funding options and which schools offer evening classes?",
        status: "in_progress",
        adminNotes: "Called and left a voicemail. Send funding guide.",
        daysAgo: 2,
      },
      {
        name: "Priya Sharma",
        email: "priya@globalpathways.example.com",
        phone: "+91 98200 55123",
        topic: "Agent / partner opportunity",
        message:
          "We are an education consultancy in Mumbai with 40+ students interested in Canadian diplomas. We'd love to learn more about becoming an ECC recruitment partner.",
        status: "replied",
        adminNotes: "Sent partner overview deck and booked intro call.",
        daysAgo: 6,
      },
      {
        name: "Elena Garcia",
        email: "elena.garcia@example.com",
        phone: "(587) 555-0176",
        topic: "Application follow-up",
        message:
          "Hello, I submitted my international application last week for Digital Marketing. Could you confirm whether my transcripts were received?",
        status: "new",
        adminNotes: null,
        daysAgo: 1,
      },
    ];
    for (const inquiry of demoInquiries) {
      const { daysAgo, ...data } = inquiry;
      insertInquiry.run({ ...data, createdAt: isoDaysAgo(daysAgo, -2) });
    }

    const insertSubscriber = db.prepare(
      "INSERT INTO subscribers (email, source, created_at) VALUES (@email, @source, @createdAt)",
    );
    for (const sub of DEMO_SUBSCRIBERS) {
      insertSubscriber.run({ email: sub.email, source: sub.source, createdAt: isoDaysAgo(sub.daysAgo, -1) });
    }

    db.prepare("INSERT INTO meta (key, value) VALUES ('seeded', @value)").run({ value: new Date().toISOString() });
  });

  seed();
}

export function getDb(): Db {
  if (globalForDb.__eccDb) return globalForDb.__eccDb;
  const dbPath = databasePath();
  if (dbPath !== ":memory:") fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  createSchema(db);
  seedDatabase(db);
  globalForDb.__eccDb = db;
  return db;
}

/* -------------------------------------------------------------------------- */
/*                                ROW MAPPERS                                 */
/* -------------------------------------------------------------------------- */

type Raw = Record<string, unknown>;

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function nullableStr(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function parseJsonArray(value: unknown): string[] {
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function mapProgram(row: Raw): Program {
  return {
    id: Number(row.id),
    name: str(row.name),
    category: str(row.category),
    description: str(row.description),
    domestic: Boolean(row.domestic),
    international: Boolean(row.international),
    featured: Boolean(row.featured),
  };
}

function mapDestination(row: Raw): Destination {
  return {
    id: Number(row.id),
    kind: str(row.kind) as DestinationKind,
    slug: str(row.slug),
    name: str(row.name),
    code: str(row.code),
    tagline: str(row.tagline),
    description: str(row.description),
    highlights: parseJsonArray(row.highlights),
    logos: parseJsonArray(row.logos),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapTeamMember(row: Raw): TeamMember {
  return {
    id: Number(row.id),
    slug: str(row.slug),
    name: str(row.name),
    role: str(row.role),
    location: nullableStr(row.location),
    email: nullableStr(row.email),
    photo: nullableStr(row.photo),
    group: str(row.group_name) as TeamGroup,
    bio: nullableStr(row.bio),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapTestimonial(row: Raw): Testimonial {
  return {
    id: Number(row.id),
    name: str(row.name),
    quote: str(row.quote),
    rating: Number(row.rating ?? 5),
    program: nullableStr(row.program),
    status: str(row.status) as TestimonialStatus,
    featured: Boolean(row.featured),
    createdAt: str(row.created_at),
  };
}

function mapPartner(row: Raw): Partner {
  return {
    id: Number(row.id),
    name: str(row.name),
    category: str(row.category),
    logo: str(row.logo),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapApplication(row: Raw): ApplicationRecord {
  return {
    id: Number(row.id),
    reference: str(row.reference),
    type: str(row.type) as ApplicationType,
    firstName: str(row.first_name),
    middleName: nullableStr(row.middle_name),
    lastName: str(row.last_name),
    dob: str(row.dob),
    gender: str(row.gender),
    email: str(row.email),
    phone: str(row.phone),
    maritalStatus: nullableStr(row.marital_status),
    nationality: nullableStr(row.nationality),
    citizenshipStatus: nullableStr(row.citizenship_status),
    passportNumber: nullableStr(row.passport_number),
    passportExpiry: nullableStr(row.passport_expiry),
    address: str(row.address),
    city: str(row.city),
    provinceState: str(row.province_state),
    postalCode: nullableStr(row.postal_code),
    country: str(row.country),
    previousResidence: nullableStr(row.previous_residence),
    sin: nullableStr(row.sin),
    studentIncome: nullableStr(row.student_income),
    education: nullableStr(row.education),
    englishTest: nullableStr(row.english_test),
    programFirst: str(row.program_first),
    programSecond: nullableStr(row.program_second),
    programThird: nullableStr(row.program_third),
    preferredSchool: nullableStr(row.preferred_school),
    deliveryMethod: nullableStr(row.delivery_method),
    startDate: nullableStr(row.start_date),
    source: nullableStr(row.source),
    notes: nullableStr(row.notes),
    consent: Boolean(row.consent),
    status: str(row.status) as ApplicationStatus,
    adminNotes: nullableStr(row.admin_notes),
    createdAt: str(row.created_at),
    updatedAt: str(row.updated_at),
  };
}

function mapInquiry(row: Raw): InquiryRecord {
  return {
    id: Number(row.id),
    name: str(row.name),
    email: str(row.email),
    phone: nullableStr(row.phone),
    topic: str(row.topic),
    message: str(row.message),
    status: str(row.status) as InquiryStatus,
    adminNotes: nullableStr(row.admin_notes),
    createdAt: str(row.created_at),
  };
}

function mapSubscriber(row: Raw): SubscriberRecord {
  return {
    id: Number(row.id),
    email: str(row.email),
    source: nullableStr(row.source),
    createdAt: str(row.created_at),
  };
}

/* -------------------------------------------------------------------------- */
/*                               PUBLIC QUERIES                               */
/* -------------------------------------------------------------------------- */

export function getBootstrapData(): BootstrapData {
  const db = getDb();
  const programs = (db.prepare("SELECT * FROM programs ORDER BY id ASC").all() as Raw[]).map(mapProgram);
  const destinations = (db.prepare("SELECT * FROM destinations ORDER BY sort_order ASC").all() as Raw[]).map(
    mapDestination,
  );
  const team = (db.prepare("SELECT * FROM team_members ORDER BY sort_order ASC, id ASC").all() as Raw[]).map(
    mapTeamMember,
  );
  const testimonials = (
    db
      .prepare("SELECT * FROM testimonials WHERE status = 'approved' ORDER BY featured DESC, created_at DESC")
      .all() as Raw[]
  ).map(mapTestimonial);
  const partners = (db.prepare("SELECT * FROM partner_logos ORDER BY sort_order ASC").all() as Raw[]).map(
    mapPartner,
  );

  const international = destinations.filter((d) => d.kind === "international");
  const domestic = destinations.filter((d) => d.kind === "domestic");

  return {
    programs,
    destinations: { international, domestic },
    team: {
      leadership: team.filter((m) => m.group === "leadership"),
      global: team.filter((m) => m.group === "global"),
      canada: team.filter((m) => m.group === "canada"),
    },
    testimonials,
    partners,
    meta: {
      programCount: programs.length,
      internationalCount: international.length,
      domesticCount: domestic.length,
      partnerSchoolCount: destinations.reduce((sum, d) => sum + d.logos.length, 0),
    },
  };
}

export function getApprovedTestimonials(): Testimonial[] {
  return (
    getDb()
      .prepare("SELECT * FROM testimonials WHERE status = 'approved' ORDER BY featured DESC, created_at DESC")
      .all() as Raw[]
  ).map(mapTestimonial);
}

/* -------------------------------------------------------------------------- */
/*                              APPLICATIONS                                  */
/* -------------------------------------------------------------------------- */

export interface ApplicationInput {
  type: ApplicationType;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  maritalStatus?: string | null;
  nationality?: string | null;
  citizenshipStatus?: string | null;
  passportNumber?: string | null;
  passportExpiry?: string | null;
  address: string;
  city: string;
  provinceState: string;
  postalCode?: string | null;
  country: string;
  previousResidence?: string | null;
  sin?: string | null;
  studentIncome?: string | null;
  education?: string | null;
  englishTest?: string | null;
  programFirst: string;
  programSecond?: string | null;
  programThird?: string | null;
  preferredSchool?: string | null;
  deliveryMethod?: string | null;
  startDate?: string | null;
  source?: string | null;
  notes?: string | null;
  consent: boolean;
}

function generateReference(type: ApplicationType) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i += 1) code += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `ECC-${type === "international" ? "INT" : "LOC"}-${code}`;
}

export function createApplication(input: ApplicationInput): ApplicationRecord {
  const db = getDb();
  const now = new Date().toISOString();
  const exists = db.prepare("SELECT 1 FROM applications WHERE reference = ?");

  let reference = generateReference(input.type);
  for (let attempt = 0; attempt < 8 && exists.get(reference); attempt += 1) {
    reference = generateReference(input.type);
  }

  const result = db
    .prepare(
      `INSERT INTO applications (
        reference, type, first_name, middle_name, last_name, dob, gender, email, phone, marital_status,
        nationality, citizenship_status, passport_number, passport_expiry, address, city, province_state,
        postal_code, country, previous_residence, sin, student_income, education, english_test,
        program_first, program_second, program_third, preferred_school, delivery_method, start_date,
        source, notes, consent, status, admin_notes, created_at, updated_at
      ) VALUES (
        @reference, @type, @firstName, @middleName, @lastName, @dob, @gender, @email, @phone, @maritalStatus,
        @nationality, @citizenshipStatus, @passportNumber, @passportExpiry, @address, @city, @provinceState,
        @postalCode, @country, @previousResidence, @sin, @studentIncome, @education, @englishTest,
        @programFirst, @programSecond, @programThird, @preferredSchool, @deliveryMethod, @startDate,
        @source, @notes, @consent, 'new', NULL, @now, @now
      )`,
    )
    .run({
      reference,
      type: input.type,
      firstName: input.firstName,
      middleName: input.middleName || null,
      lastName: input.lastName,
      dob: input.dob,
      gender: input.gender,
      email: input.email,
      phone: input.phone,
      maritalStatus: input.maritalStatus || null,
      nationality: input.nationality || null,
      citizenshipStatus: input.citizenshipStatus || null,
      passportNumber: input.passportNumber || null,
      passportExpiry: input.passportExpiry || null,
      address: input.address,
      city: input.city,
      provinceState: input.provinceState,
      postalCode: input.postalCode || null,
      country: input.country,
      previousResidence: input.previousResidence || null,
      sin: input.sin || null,
      studentIncome: input.studentIncome || null,
      education: input.education || null,
      englishTest: input.englishTest || null,
      programFirst: input.programFirst,
      programSecond: input.programSecond || null,
      programThird: input.programThird || null,
      preferredSchool: input.preferredSchool || null,
      deliveryMethod: input.deliveryMethod || null,
      startDate: input.startDate || null,
      source: input.source || null,
      notes: input.notes || null,
      consent: input.consent ? 1 : 0,
      now,
    });

  return getApplicationById(Number(result.lastInsertRowid)) as ApplicationRecord;
}

export function getApplicationById(id: number): ApplicationRecord | null {
  const row = getDb().prepare("SELECT * FROM applications WHERE id = ?").get(id) as Raw | undefined;
  return row ? mapApplication(row) : null;
}

export function trackApplication(reference: string, email: string): TrackedApplication | null {
  const row = getDb()
    .prepare("SELECT * FROM applications WHERE UPPER(reference) = UPPER(?) AND LOWER(email) = LOWER(?)")
    .get(reference.trim(), email.trim()) as Raw | undefined;
  if (!row) return null;
  const app = mapApplication(row);
  return {
    reference: app.reference,
    type: app.type,
    firstName: app.firstName,
    lastName: app.lastName,
    programFirst: app.programFirst,
    preferredSchool: app.preferredSchool,
    status: app.status,
    createdAt: app.createdAt,
    updatedAt: app.updatedAt,
  };
}

export function updateApplication(
  id: number,
  updates: { status?: ApplicationStatus; adminNotes?: string | null },
): ApplicationRecord | null {
  const existing = getApplicationById(id);
  if (!existing) return null;
  getDb()
    .prepare("UPDATE applications SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?")
    .run(updates.status ?? existing.status, updates.adminNotes === undefined ? existing.adminNotes : updates.adminNotes, new Date().toISOString(), id);
  return getApplicationById(id);
}

export function deleteApplication(id: number) {
  return getDb().prepare("DELETE FROM applications WHERE id = ?").run(id).changes > 0;
}

/* -------------------------------------------------------------------------- */
/*                                 INQUIRIES                                  */
/* -------------------------------------------------------------------------- */

export interface InquiryInput {
  name: string;
  email: string;
  phone?: string | null;
  topic: string;
  message: string;
}

export function createInquiry(input: InquiryInput): InquiryRecord {
  const now = new Date().toISOString();
  const result = getDb()
    .prepare(
      `INSERT INTO inquiries (name, email, phone, topic, message, status, admin_notes, created_at)
       VALUES (@name, @email, @phone, @topic, @message, 'new', NULL, @now)`,
    )
    .run({
      name: input.name,
      email: input.email,
      phone: input.phone || null,
      topic: input.topic,
      message: input.message,
      now,
    });
  return mapInquiry(getDb().prepare("SELECT * FROM inquiries WHERE id = ?").get(result.lastInsertRowid) as Raw);
}

export function getInquiryById(id: number): InquiryRecord | null {
  const row = getDb().prepare("SELECT * FROM inquiries WHERE id = ?").get(id) as Raw | undefined;
  return row ? mapInquiry(row) : null;
}

export function updateInquiry(
  id: number,
  updates: { status?: InquiryStatus; adminNotes?: string | null },
): InquiryRecord | null {
  const existing = getInquiryById(id);
  if (!existing) return null;
  getDb()
    .prepare("UPDATE inquiries SET status = ?, admin_notes = ? WHERE id = ?")
    .run(
      updates.status ?? existing.status,
      updates.adminNotes === undefined ? existing.adminNotes : updates.adminNotes,
      id,
    );
  return getInquiryById(id);
}

export function deleteInquiry(id: number) {
  return getDb().prepare("DELETE FROM inquiries WHERE id = ?").run(id).changes > 0;
}

/* -------------------------------------------------------------------------- */
/*                                TESTIMONIALS                                */
/* -------------------------------------------------------------------------- */

export interface TestimonialInput {
  name: string;
  quote: string;
  rating: number;
  program?: string | null;
}

export function createTestimonial(input: TestimonialInput): Testimonial {
  const result = getDb()
    .prepare(
      `INSERT INTO testimonials (name, quote, rating, program, status, featured, created_at)
       VALUES (@name, @quote, @rating, @program, 'pending', 0, @createdAt)`,
    )
    .run({
      name: input.name,
      quote: input.quote,
      rating: input.rating,
      program: input.program || null,
      createdAt: new Date().toISOString(),
    });
  return mapTestimonial(
    getDb().prepare("SELECT * FROM testimonials WHERE id = ?").get(result.lastInsertRowid) as Raw,
  );
}

export function getTestimonialById(id: number): Testimonial | null {
  const row = getDb().prepare("SELECT * FROM testimonials WHERE id = ?").get(id) as Raw | undefined;
  return row ? mapTestimonial(row) : null;
}

export function updateTestimonialStatus(id: number, status: TestimonialStatus): Testimonial | null {
  const existing = getTestimonialById(id);
  if (!existing) return null;
  getDb().prepare("UPDATE testimonials SET status = ? WHERE id = ?").run(status, id);
  return getTestimonialById(id);
}

export function deleteTestimonial(id: number) {
  return getDb().prepare("DELETE FROM testimonials WHERE id = ?").run(id).changes > 0;
}

/* -------------------------------------------------------------------------- */
/*                                SUBSCRIBERS                                 */
/* -------------------------------------------------------------------------- */

export function addSubscriber(email: string, source?: string | null): { created: boolean } {
  const result = getDb()
    .prepare("INSERT OR IGNORE INTO subscribers (email, source, created_at) VALUES (?, ?, ?)")
    .run(email.trim().toLowerCase(), source || null, new Date().toISOString());
  return { created: result.changes > 0 };
}

export function deleteSubscriber(id: number) {
  return getDb().prepare("DELETE FROM subscribers WHERE id = ?").run(id).changes > 0;
}

/* -------------------------------------------------------------------------- */
/*                               ADMIN OVERVIEW                               */
/* -------------------------------------------------------------------------- */

export function getAdminOverview(): AdminOverview {
  const db = getDb();
  return {
    applications: (db.prepare("SELECT * FROM applications ORDER BY created_at DESC").all() as Raw[]).map(
      mapApplication,
    ),
    inquiries: (db.prepare("SELECT * FROM inquiries ORDER BY created_at DESC").all() as Raw[]).map(mapInquiry),
    testimonials: (db.prepare("SELECT * FROM testimonials ORDER BY created_at DESC").all() as Raw[]).map(
      mapTestimonial,
    ),
    subscribers: (db.prepare("SELECT * FROM subscribers ORDER BY created_at DESC").all() as Raw[]).map(
      mapSubscriber,
    ),
  };
}
