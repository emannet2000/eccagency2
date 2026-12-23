export type DestinationKind = "international" | "domestic";
export type TeamGroup = "leadership" | "global" | "canada";
export type TestimonialStatus = "pending" | "approved" | "rejected";
export type ApplicationType = "international" | "local";
export type InquiryStatus = "new" | "in_progress" | "replied" | "archived";

export const APPLICATION_STATUSES = [
  "new",
  "in_review",
  "docs_requested",
  "submitted",
  "offer_received",
  "visa_approved",
  "enrolled",
  "declined",
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface Program {
  id: number;
  name: string;
  category: string;
  description: string;
  domestic: boolean;
  international: boolean;
  featured: boolean;
}

export interface Destination {
  id: number;
  kind: DestinationKind;
  slug: string;
  name: string;
  code: string;
  tagline: string;
  description: string;
  highlights: string[];
  logos: string[];
  sortOrder: number;
}

export interface TeamMember {
  id: number;
  slug: string;
  name: string;
  role: string;
  location: string | null;
  email: string | null;
  photo: string | null;
  group: TeamGroup;
  bio: string | null;
  sortOrder: number;
}

export interface Testimonial {
  id: number;
  name: string;
  quote: string;
  rating: number;
  program: string | null;
  status: TestimonialStatus;
  featured: boolean;
  createdAt: string;
}

export interface Partner {
  id: number;
  name: string;
  category: string;
  logo: string;
  sortOrder: number;
}

export interface BootstrapData {
  programs: Program[];
  destinations: { international: Destination[]; domestic: Destination[] };
  team: { leadership: TeamMember[]; global: TeamMember[]; canada: TeamMember[] };
  testimonials: Testimonial[];
  partners: Partner[];
  meta: {
    programCount: number;
    internationalCount: number;
    domesticCount: number;
    partnerSchoolCount: number;
  };
}

export interface ApplicationRecord {
  id: number;
  reference: string;
  type: ApplicationType;
  firstName: string;
  middleName: string | null;
  lastName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  maritalStatus: string | null;
  nationality: string | null;
  citizenshipStatus: string | null;
  passportNumber: string | null;
  passportExpiry: string | null;
  address: string;
  city: string;
  provinceState: string;
  postalCode: string | null;
  country: string;
  previousResidence: string | null;
  sin: string | null;
  studentIncome: string | null;
  education: string | null;
  englishTest: string | null;
  programFirst: string;
  programSecond: string | null;
  programThird: string | null;
  preferredSchool: string | null;
  deliveryMethod: string | null;
  startDate: string | null;
  source: string | null;
  notes: string | null;
  consent: boolean;
  status: ApplicationStatus;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface InquiryRecord {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  topic: string;
  message: string;
  status: InquiryStatus;
  adminNotes: string | null;
  createdAt: string;
}

export interface SubscriberRecord {
  id: number;
  email: string;
  source: string | null;
  createdAt: string;
}

export interface AdminOverview {
  applications: ApplicationRecord[];
  inquiries: InquiryRecord[];
  testimonials: Testimonial[];
  subscribers: SubscriberRecord[];
}

export interface TrackedApplication {
  reference: string;
  type: ApplicationType;
  firstName: string;
  lastName: string;
  programFirst: string;
  preferredSchool: string | null;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}
