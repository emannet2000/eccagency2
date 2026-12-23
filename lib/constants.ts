import type { ApplicationStatus, InquiryStatus } from "./types";

export const SITE = {
  name: "ECC Consulting Agency",
  shortName: "ECC Agency",
  tagline: "Your primary resource to global success.",
  phone: "(403) 453-6780",
  phoneHref: "tel:+14034536780",
  email: "inquiry@eccagency.com",
  offices: [
    {
      name: "Calgary Office",
      address: "16-1305 33 Street NE",
      city: "Calgary, Alberta T2A 5P1",
      phone: "(403) 453-6780",
      phoneHref: "tel:+14034536780",
    },
    {
      name: "Chestermere Office",
      address: "265 Hawkmere",
      city: "Chestermere, AB T1X 0B9",
      phone: "(403) 454-8278",
      phoneHref: "tel:+14034548278",
    },
  ],
  emails: [
    { label: "Domestic admissions", address: "domestic.admission@eccagency.com", group: "Students & families" },
    { label: "International admissions", address: "international.admission@eccagency.com", group: "Students & families" },
    { label: "General inquiries", address: "inquiry@eccagency.com", group: "Students & families" },
    { label: "Consultants", address: "consultant@eccagency.com", group: "Partners" },
    { label: "Agents", address: "agents@eccagency.com", group: "Partners" },
    { label: "Accounts", address: "accounts@eccagency.com", group: "Partners" },
  ],
} as const;

export const HOME_STATS = [
  { value: "47", label: "Approved student visas", note: "2021–2023" },
  { value: "100+", label: "Programs available", note: "Across Canada" },
  { value: "30+", label: "Partner institutions", note: "Colleges & universities" },
  { value: "8", label: "Global destinations", note: "Plus Canada" },
];

export const SERVICES = [
  {
    icon: "visa",
    title: "International Student Visa",
    text: "End-to-end guidance with school letters, document preparation and visa filing — working alongside licensed immigration consultants.",
  },
  {
    icon: "placement",
    title: "PR & Citizen School Placement",
    text: "Program and school shortlisting for permanent residents and Canadian citizens, with admissions support from application to enrolment.",
  },
  {
    icon: "briefcase",
    title: "International Placement with PGWP",
    text: "Choose programs that align with Post-Graduation Work Permit pathways and your long-term career goals in Canada.",
  },
  {
    icon: "globe",
    title: "Global Education Consultations",
    text: "One-on-one advising on countries, programs, costs, intakes and funding — so every decision is an informed one.",
  },
  {
    icon: "wallet",
    title: "Student Loan Funding",
    text: "Guidance on student loans, grants and funding options for eligible domestic students, plus lending assistance for international students.",
  },
  {
    icon: "award",
    title: "Scholarship Funding",
    text: "We help you find and apply for scholarships and bursaries that can reduce the cost of your education.",
  },
  {
    icon: "file",
    title: "SOP Assistance",
    text: "Craft a compelling Statement of Purpose that tells your story clearly and meets each school's requirements.",
  },
  {
    icon: "handcoins",
    title: "POF Assistance",
    text: "Proof of Funds preparation and documentation review to help you present a complete, confident application.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    title: "Book a free consultation",
    text: "Tell us about your background, goals and budget — online, by phone or in person at our Calgary or Chestermere office.",
  },
  {
    title: "Find your best-fit program",
    text: "We shortlist programs and schools that match your career goals, eligibility and funding.",
  },
  {
    title: "Apply & get your offer",
    text: "We review your documents, submit your applications and follow up with admissions teams on your behalf.",
  },
  {
    title: "Funding & visa support",
    text: "Domestic students receive loan and grant guidance; international students get visa, SOP and proof-of-funds support.",
  },
  {
    title: "Arrive & thrive",
    text: "From flights and accommodation to enrolment and settling in, we stay with you after you land.",
  },
];

export const PROGRAM_CATEGORIES = [
  {
    name: "Business & Marketing",
    blurb: "Build the commercial, financial and digital skills employers are hiring for.",
    icon: "briefcase",
    accent: "navy",
  },
  {
    name: "Health & Community",
    blurb: "Prepare for meaningful careers in healthcare, dental, pharmacy and social services.",
    icon: "heart",
    accent: "coral",
  },
  {
    name: "Technology",
    blurb: "Develop in-demand skills in software, networks, mobile apps and IT support.",
    icon: "code",
    accent: "teal",
  },
  {
    name: "Law & Administration",
    blurb: "Step into legal, office, education and energy-sector administration roles.",
    icon: "scale",
    accent: "gold",
  },
  {
    name: "Design & Creative",
    blurb: "Turn ideas into visual experiences with design and 3D animation training.",
    icon: "palette",
    accent: "plum",
  },
  {
    name: "Hospitality & Wellness",
    blurb: "Open doors in tourism, hospitality and therapeutic wellness services.",
    icon: "coffee",
    accent: "sky",
  },
] as const;

export const FAQS = [
  {
    q: "Who can ECC help?",
    a: "We support international students, permanent residents and Canadian citizens. Whether you are finishing high school, upgrading your education or changing careers, our team helps you find a program and navigate admissions from start to finish.",
  },
  {
    q: "When are the school intakes?",
    a: "In Canada, common international intakes are Winter (January), Spring (May or June) and Fall (September or October). Many domestic schools offer monthly or year-round intakes. Dates vary by school and program, so confirm your options with a consultant.",
  },
  {
    q: "Can I apply for student loans or grants?",
    a: "Eligible domestic students may apply for student loans or government grants depending on their course and province. International students may be able to access lending assistance if needed — speak with your agent or consultant to review your situation.",
  },
  {
    q: "What is PGWP, and how does ECC help?",
    a: "The Post-Graduation Work Permit allows eligible international graduates of designated learning institutions to gain Canadian work experience. Eligibility rules can change, so we help you confirm a program's PGWP alignment before you apply.",
  },
  {
    q: "What documents do I need to get started?",
    a: "You can start with our online application using your basic personal details, education background and program preferences. A consultant will then send you a tailored checklist — which may include transcripts, passport details, English test results and other supporting documents.",
  },
  {
    q: "How do I check the status of my application?",
    a: "Use the Track Application page with the reference number from your confirmation screen and the email address you applied with. If you have misplaced your reference number, contact our office and we will help.",
  },
  {
    q: "How long does the process take?",
    a: "Timelines vary by school, program, intake and — for international students — visa office processing times. We give you a clear checklist and keep you updated at every stage so there are no surprises.",
  },
];

export const CONTACT_TOPICS = [
  "General inquiry",
  "International admissions",
  "Domestic admissions",
  "Agent / partner opportunity",
  "Application follow-up",
  "Other",
];

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: "New",
  in_review: "In review",
  docs_requested: "Documents requested",
  submitted: "Submitted to school",
  offer_received: "Offer received",
  visa_approved: "Visa approved",
  enrolled: "Enrolled",
  declined: "Closed / declined",
};

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  in_progress: "In progress",
  replied: "Replied",
  archived: "Archived",
};

export const TRACKING_STAGES: { status: ApplicationStatus; label: string; description: string }[] = [
  { status: "new", label: "Application received", description: "Your application is in our queue for review." },
  { status: "in_review", label: "Initial review", description: "A consultant is reviewing your details and goals." },
  { status: "docs_requested", label: "Documents requested", description: "We may need transcripts, ID or other supporting documents." },
  { status: "submitted", label: "Submitted to school", description: "Your application has been sent to your preferred institution." },
  { status: "offer_received", label: "Offer received", description: "An offer or letter of acceptance has been received." },
  { status: "visa_approved", label: "Visa / funding approved", description: "Visa or funding milestone reached (where applicable)." },
  { status: "enrolled", label: "Enrolled", description: "You're ready to begin classes. Congratulations!" },
];

export const GENDERS = ["Female", "Male", "Non-binary", "Prefer not to say"];
export const MARITAL_STATUSES = ["Single", "Married", "Common-law", "Separated", "Divorced", "Widowed", "Prefer not to say"];
export const DELIVERY_METHODS = ["Full-time", "Part-time", "Online", "Hybrid"];
export const EDUCATION_LEVELS = [
  "High school (in progress)",
  "High school graduate",
  "College certificate / diploma",
  "Bachelor's degree",
  "Master's degree",
  "Other",
];
export const REFERRAL_SOURCES = ["Website", "Facebook", "Friend or family", "Google", "Agent", "Walk-in", "Other"];
export const PROVINCES = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
];
export const COUNTRIES = [
  "Canada",
  "Philippines",
  "India",
  "Nigeria",
  "United States",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "United Arab Emirates",
  "China",
  "Pakistan",
  "Bangladesh",
  "Vietnam",
  "Mexico",
  "Brazil",
  "Other",
];
