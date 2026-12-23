import destinationLogos from "./destination-logos.json";
import type { DestinationKind, TeamGroup, TestimonialStatus } from "./types";

const logos = destinationLogos as Record<string, string[]>;

/* -------------------------------------------------------------------------- */
/*                                  PROGRAMS                                  */
/* -------------------------------------------------------------------------- */

const PROGRAM_GROUPS: Record<string, string[]> = {
  "Business & Marketing": [
    "Accounting & Payroll Administration",
    "Accounting Technician",
    "Accounting, Tax & Payroll – Commerce",
    "Business & Digital Marketing Management",
    "Business Administration",
    "Business Administration Management",
    "Business Management (Commerce General)",
    "Computerized Payroll Accounting",
    "Digital & Social Media Marketing",
    "Digital Marketing",
    "Digital Marketing & Social Media Management (Commerce)",
    "Event Specialist",
    "Human Resources & Payroll Coordinator",
    "Logistic & Supply Chain Management",
    "Sales Professional",
    "Social Media & Web Marketing",
    "Social Media Specialist",
  ],
  "Health & Community": [
    "Addiction & Community Health Professional",
    "Addictions & Community Services Worker",
    "Child & Youth Services Worker",
    "Community Service & Addictions Worker",
    "Community Support Worker",
    "Dental Office Administration",
    "Health Care Aide",
    "Medical Office & Unit Clerk",
    "Medical Office Admin & Health Unit Coordinator",
    "Medical Office Administration",
    "Pharmacy Assistant",
    "Rehabilitation Therapy Assistant",
    "Veterinary Health Care Assistant",
  ],
  Technology: [
    "Help Desk Analyst",
    "Mobile Applications Development",
    "Network System Administration",
    "Network Systems Management",
    "Web and Mobile Applications Development",
    "Web Development",
  ],
  "Law & Administration": [
    "Administrative Assistant",
    "Education Assistant",
    "Legal Assistant",
    "Office Administration",
    "Oil & Gas Administration",
    "Paralegal",
    "Professional Legal Assistant",
  ],
  "Design & Creative": ["3D Modeling Animation Art & Design", "Graphic Design", "Graphic Design Technology"],
  "Hospitality & Wellness": ["Hospitality Business Management", "Massage Therapy", "Travel and Tourism"],
};

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "Business & Marketing":
    "Build practical skills in business, finance, marketing or operations — and open doors to roles across every industry. Program length and admission requirements vary by school.",
  "Health & Community":
    "Prepare for a meaningful, people-first career in healthcare, dental, pharmacy or community services. Program length and admission requirements vary by school.",
  Technology:
    "Develop hands-on, in-demand technical skills for the digital economy, from software and mobile apps to networks and IT support. Program length and admission requirements vary by school.",
  "Law & Administration":
    "Gain the professional and administrative skills employers need in legal, education, office and energy-sector workplaces. Program length and admission requirements vary by school.",
  "Design & Creative":
    "Turn ideas into visual experiences through studio-based training in design, animation and digital media. Program length and admission requirements vary by school.",
  "Hospitality & Wellness":
    "Build a career in hospitality, tourism or therapeutic wellness with practical, service-focused training. Program length and admission requirements vary by school.",
};

const FEATURED_PROGRAMS = new Set([
  "Business Administration",
  "Health Care Aide",
  "Network Systems Management",
  "Digital Marketing",
  "Hospitality Business Management",
  "Paralegal",
  "Graphic Design",
  "Veterinary Health Care Assistant",
]);

export interface SeedProgram {
  name: string;
  category: string;
  description: string;
  domestic: number;
  international: number;
  featured: number;
}

export const PROGRAMS: SeedProgram[] = Object.entries(PROGRAM_GROUPS).flatMap(([category, names]) =>
  names.map((name) => ({
    name,
    category,
    description: CATEGORY_DESCRIPTIONS[category],
    domestic: 1,
    international: 1,
    featured: FEATURED_PROGRAMS.has(name) ? 1 : 0,
  })),
);

/* -------------------------------------------------------------------------- */
/*                                DESTINATIONS                                */
/* -------------------------------------------------------------------------- */

export interface SeedDestination {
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

export const DESTINATIONS: SeedDestination[] = [
  {
    kind: "international",
    slug: "usa",
    name: "United States",
    code: "US",
    tagline: "World-class universities, flexible pathways",
    description:
      "From community colleges to research universities, the USA offers a wide range of associate, bachelor's and master's pathways. We help you shortlist schools, prepare documents and understand testing and funding requirements.",
    highlights: ["Associate, bachelor's & master's pathways", "Community college to university transfer options", "Consultant-guided school shortlisting"],
    logos: logos.usa ?? [],
    sortOrder: 1,
  },
  {
    kind: "international",
    slug: "germany",
    name: "Germany",
    code: "DE",
    tagline: "Engineering, business & applied sciences",
    description:
      "Germany combines strong applied-science and business programs with a rich student experience. Ask us about English-taught options, intake timing and pathway requirements.",
    highlights: ["Applied sciences & business", "English-taught program options", "Guidance on entry and funding requirements"],
    logos: logos.germany ?? [],
    sortOrder: 2,
  },
  {
    kind: "international",
    slug: "paris",
    name: "Paris, France",
    code: "FR",
    tagline: "Business, arts & European experience",
    description:
      "Study in one of Europe's most iconic student cities. Explore business, fashion, culinary and creative pathways with our international consultants.",
    highlights: ["Business, arts & creative pathways", "English-taught options available", "Support with applications and arrival"],
    logos: logos.paris ?? [],
    sortOrder: 3,
  },
  {
    kind: "international",
    slug: "dubai",
    name: "Dubai, UAE",
    code: "AE",
    tagline: "International campuses, global careers",
    description:
      "Dubai's international branch campuses and career-focused programs make it an exciting study destination. We help you compare institutions and plan your application.",
    highlights: ["International branch campuses", "Career-focused undergraduate & graduate programs", "Fast-growing global hub"],
    logos: logos.dubai ?? [],
    sortOrder: 4,
  },
  {
    kind: "international",
    slug: "europe",
    name: "Europe",
    code: "EU",
    tagline: "Diverse programs across the continent",
    description:
      "From the Netherlands to Spain and beyond, Europe offers affordable and diverse degree options. Talk to us about country-specific requirements and English-taught programs.",
    highlights: ["Affordable degree options", "Wide choice of countries & languages", "English-taught programs in many countries"],
    logos: logos.europe ?? [],
    sortOrder: 5,
  },
  {
    kind: "international",
    slug: "uk",
    name: "United Kingdom",
    code: "GB",
    tagline: "Globally recognised degrees, rich tradition",
    description:
      "UK universities offer globally respected qualifications and focused degree structures. We guide you through applications, personal statements and funding.",
    highlights: ["Globally recognised qualifications", "Focused three-year bachelor's degrees", "Scholarship & funding guidance"],
    logos: logos.uk ?? [],
    sortOrder: 6,
  },
  {
    kind: "international",
    slug: "australia",
    name: "Australia",
    code: "AU",
    tagline: "Quality education & post-study pathways",
    description:
      "Australia is a popular destination for students seeking internationally recognised education and vibrant city life. Explore undergraduate, postgraduate and pathway programs with ECC.",
    highlights: ["Internationally recognised institutions", "Pathway and English-language programs", "Guidance on visas and pre-departure"],
    logos: logos.australia ?? [],
    sortOrder: 7,
  },
  {
    kind: "international",
    slug: "india",
    name: "India",
    code: "IN",
    tagline: "Emerging global education partnerships",
    description:
      "ECC works with partners in India to create study-abroad pathways and support students considering India as a destination. Contact our South Asia team for current options.",
    highlights: ["Study-abroad pathway advising", "Regional partnerships & support", "Programs vary by institution"],
    logos: logos.india ?? [],
    sortOrder: 8,
  },
  {
    kind: "domestic",
    slug: "alberta",
    name: "Alberta",
    code: "AB",
    tagline: "Home province. Endless pathways.",
    description:
      "Our Calgary and Chestermere offices are proud to support learners across Alberta — from upgrading and certificates to diplomas, degrees and skilled-trades pathways.",
    highlights: ["Home to our Calgary & Chestermere offices", "College, polytechnic & university pathways", "Monthly and semester-based intakes"],
    logos: logos.alberta ?? [],
    sortOrder: 1,
  },
  {
    kind: "domestic",
    slug: "bc",
    name: "British Columbia",
    code: "BC",
    tagline: "Study on the Pacific coast",
    description:
      "British Columbia offers a broad mix of public and private institutions, with strong options in business, healthcare, technology and the trades.",
    highlights: ["Wide choice of colleges & universities", "Strong co-op and career programs", "Year-round and semester intakes"],
    logos: logos.bc ?? [],
    sortOrder: 2,
  },
  {
    kind: "domestic",
    slug: "manitoba",
    name: "Manitoba",
    code: "MB",
    tagline: "Quality education, welcoming communities",
    description:
      "Manitoba's colleges and universities provide accessible, career-focused education in a welcoming province. Ask us about programs, funding and settlement support.",
    highlights: ["Career-focused diplomas & degrees", "Welcoming student communities", "Funding and settlement support"],
    logos: logos.manitoba ?? [],
    sortOrder: 3,
  },
  {
    kind: "domestic",
    slug: "ontario",
    name: "Ontario",
    code: "ON",
    tagline: "Canada's largest selection of schools",
    description:
      "Ontario is home to a vast network of colleges and universities. We'll help you compare programs and find the right fit for your goals and budget.",
    highlights: ["Canada's largest post-secondary network", "Co-op, degree & diploma pathways", "Many campus and program options"],
    logos: logos.ontario ?? [],
    sortOrder: 4,
  },
  {
    kind: "domestic",
    slug: "sask",
    name: "Saskatchewan",
    code: "SK",
    tagline: "Practical programs, close-knit campuses",
    description:
      "Saskatchewan offers practical, career-oriented programs in a supportive learning environment. Contact us for the current school and program list.",
    highlights: ["Career-oriented certificates & diplomas", "Supportive campus communities", "Ask us for the latest school list"],
    logos: logos.sask ?? [],
    sortOrder: 5,
  },
];

/* -------------------------------------------------------------------------- */
/*                                TEAM MEMBERS                                */
/* -------------------------------------------------------------------------- */

export interface SeedTeamMember {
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

export const TEAM: SeedTeamMember[] = [
  // Leadership
  {
    slug: "flor-sendon",
    name: "Flor Cajes-Sendon",
    role: "Founder, President & CEO",
    location: "Calgary, Alberta",
    email: "consultant@eccagency.com",
    photo: "/media/team/flor.jpg",
    group: "leadership",
    bio: "Calgary's first registered education consultant, ICEF #5246 accredited and a graduate of Yale's MBA program (2021).",
    sortOrder: 1,
  },
  {
    slug: "jay-r-sendon",
    name: "Jay-r Sendon",
    role: "Accounts Director",
    location: "Calgary, Alberta",
    email: "accounts@eccagency.com",
    photo: "/media/team/jay-r.jpg",
    group: "leadership",
    bio: null,
    sortOrder: 2,
  },
  {
    slug: "nina-sendon",
    name: "Niña Sendon",
    role: "Marketing Specialist",
    location: "Calgary, Alberta",
    email: null,
    photo: "/media/team/nina.jpg",
    group: "leadership",
    bio: null,
    sortOrder: 3,
  },
  {
    slug: "analiza-rogicio",
    name: "Analiza Rogicio",
    role: "Client Support Manager",
    location: "Calgary, Alberta",
    email: "inquiry@eccagency.com",
    photo: "/media/team/analiza.jpg",
    group: "leadership",
    bio: null,
    sortOrder: 4,
  },
  {
    slug: "rebecca-lyn",
    name: "Rebecca Lyn",
    role: "Office Assistant",
    location: "Calgary, Alberta",
    email: null,
    photo: null,
    group: "leadership",
    bio: null,
    sortOrder: 5,
  },

  // Global team
  {
    slug: "nishant-maroo",
    name: "Nishant Maroo",
    role: "CEO, EPA Global",
    location: "Australia",
    email: "consultants@eccagency.com",
    photo: "/media/team/nishant.jpg",
    group: "global",
    bio: null,
    sortOrder: 1,
  },
  {
    slug: "daniel-haile",
    name: "Daniel Haile",
    role: "ECC Media Partner",
    location: "Ethiopia",
    email: "consultants@eccagency.com",
    photo: "/media/team/daniel.jpg",
    group: "global",
    bio: null,
    sortOrder: 2,
  },
  {
    slug: "amy-jordan",
    name: "Amy Jordan",
    role: "ECC – South Asia Marketing Specialist",
    location: "India",
    email: "consultants@eccagency.com",
    photo: "/media/team/amy.jpg",
    group: "global",
    bio: null,
    sortOrder: 3,
  },
  {
    slug: "marie-nielson",
    name: "Marie Nielson",
    role: "CEO – Building Dreams Philippines",
    location: "Philippines",
    email: "consultants@eccagency.com",
    photo: "/media/team/marie.jpg",
    group: "global",
    bio: null,
    sortOrder: 4,
  },
  {
    slug: "germany-mae-cajes-potot",
    name: "Germany Mae Cajes Potot",
    role: "ECC Dubai Manager",
    location: "Dubai, UAE",
    email: "consultants@eccagency.com",
    photo: "/media/team/germany-mae.jpg",
    group: "global",
    bio: null,
    sortOrder: 5,
  },
  {
    slug: "ahmed-abdelgawad",
    name: "Ahmed Abdelgawad",
    role: "CEO, World Admission",
    location: "Egypt",
    email: "consultants@eccagency.com",
    photo: "/media/team/ahmed.jpg",
    group: "global",
    bio: null,
    sortOrder: 6,
  },
  {
    slug: "yassin-ikriche",
    name: "Yassin Ikriche",
    role: "Middle East & North Africa Partner",
    location: "Europe / MENA",
    email: "consultants@eccagency.com",
    photo: "/media/team/yassin.jpg",
    group: "global",
    bio: null,
    sortOrder: 7,
  },
  {
    slug: "richel-say-queque-motea",
    name: "Richel Say Queque-Motea",
    role: "Student Advisor",
    location: "Cebu, Philippines",
    email: "consultants@eccagency.com",
    photo: "/media/team/richel.jpg",
    group: "global",
    bio: null,
    sortOrder: 8,
  },
  {
    slug: "maureen-callo",
    name: "Maureen Callo",
    role: "Student Advisor",
    location: "Croatia",
    email: "consultants@eccagency.com",
    photo: "/media/team/maureen.jpg",
    group: "global",
    bio: null,
    sortOrder: 9,
  },
  {
    slug: "mildred-bucat",
    name: "Mildred Bucat",
    role: "Student Advisor",
    location: "Philippines",
    email: "consultants@eccagency.com",
    photo: "/media/team/mildred.jpg",
    group: "global",
    bio: null,
    sortOrder: 10,
  },
  {
    slug: "mary-joy-moseley",
    name: "Mary Joy Moseley",
    role: "USA Student Ambassador",
    location: "United States",
    email: "consultants@eccagency.com",
    photo: "/media/team/mary-joy.jpg",
    group: "global",
    bio: null,
    sortOrder: 11,
  },

  // Canada marketing team
  {
    slug: "muhammed-qureshi",
    name: "Muhammed Qureshi",
    role: "Marketing Manager",
    location: "Edmonton, AB",
    email: "agents@eccagency.com",
    photo: "/media/team/mohammad.jpg",
    group: "canada",
    bio: null,
    sortOrder: 1,
  },
  {
    slug: "charlie-russel-apuya",
    name: "Charlie & Russel Apuya",
    role: "Marketing Managers",
    location: "SE Calgary, AB",
    email: "agents@eccagency.com",
    photo: "/media/team/charlie-russel.jpg",
    group: "canada",
    bio: null,
    sortOrder: 2,
  },
  {
    slug: "myrna-kathirkamachand",
    name: "Myrna Kathirkamachand",
    role: "Calgary Agent",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: null,
    group: "canada",
    bio: null,
    sortOrder: 3,
  },
  {
    slug: "madephine-layos",
    name: "Madephine Layos",
    role: "Calgary Agent",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: "/media/team/madephine.jpg",
    group: "canada",
    bio: null,
    sortOrder: 4,
  },
  {
    slug: "joel-salazar",
    name: "Joel Salazar",
    role: "Authorized Agent",
    location: "Manitoba",
    email: "agents@eccagency.com",
    photo: null,
    group: "canada",
    bio: null,
    sortOrder: 5,
  },
  {
    slug: "arlene-deramas",
    name: "Arlene Deramas",
    role: "Authorized Agent",
    location: "Saskatchewan",
    email: "agents@eccagency.com",
    photo: "/media/team/arlene.jpg",
    group: "canada",
    bio: null,
    sortOrder: 6,
  },
  {
    slug: "lerma-artetes",
    name: "Lerma Artetes",
    role: "Calgary Agent",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: "/media/team/lerma.jpg",
    group: "canada",
    bio: null,
    sortOrder: 7,
  },
  {
    slug: "rebecca-manangan",
    name: "Rebecca Manangan",
    role: "Toronto Student Ambassador",
    location: "Toronto, ON",
    email: "rebecca@eccagency.com",
    photo: null,
    group: "canada",
    bio: null,
    sortOrder: 8,
  },
  {
    slug: "jomar-angeles",
    name: "Jomar Angeles",
    role: "Calgary Agent",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: "/media/team/jomar.jpg",
    group: "canada",
    bio: null,
    sortOrder: 9,
  },
  {
    slug: "narcisa-moratin",
    name: "Narcisa Moratin",
    role: "Calgary Agent",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: null,
    group: "canada",
    bio: null,
    sortOrder: 10,
  },
  {
    slug: "camille-quinto",
    name: "Camille Quinto",
    role: "SW Calgary Agent",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: null,
    group: "canada",
    bio: null,
    sortOrder: 11,
  },
  {
    slug: "kat-vergara-doria",
    name: "Kat Vergara-Doria",
    role: "Student Advisor",
    location: "Leduc, AB",
    email: "agents@eccagency.com",
    photo: "/media/team/kat.jpg",
    group: "canada",
    bio: null,
    sortOrder: 12,
  },
  {
    slug: "karyll-timosan",
    name: "Karyll Timosan",
    role: "Domestic & International Agent",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: "/media/team/karyll.jpg",
    group: "canada",
    bio: null,
    sortOrder: 13,
  },
  {
    slug: "ely-evastruz",
    name: "Ely Evastruz",
    role: "Domestic Student Advisor",
    location: "Calgary, AB",
    email: "agents@eccagency.com",
    photo: null,
    group: "canada",
    bio: null,
    sortOrder: 14,
  },
];

/* -------------------------------------------------------------------------- */
/*                                TESTIMONIALS                                */
/* -------------------------------------------------------------------------- */

export interface SeedTestimonial {
  name: string;
  quote: string;
  rating: number;
  program: string | null;
  status: TestimonialStatus;
  featured: number;
  daysAgo: number;
}

export const TESTIMONIALS: SeedTestimonial[] = [
  {
    name: "Leila Jerez",
    quote: "Very humble, reliable and professional!",
    rating: 5,
    program: null,
    status: "approved",
    featured: 1,
    daysAgo: 210,
  },
  {
    name: "Jesnelh Bernardino",
    quote:
      "Very supportive education consulting agency. Shout-out to Miss Flor for being always there all the time to support and guide us.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 1,
    daysAgo: 198,
  },
  {
    name: "Satine Sarabia",
    quote:
      "I would like to extend my appreciation to ECC Consulting and Miss Flor Sendon for being so kind, approachable and supportive all throughout the journey into helping me get through the process of application, submission.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 1,
    daysAgo: 186,
  },
  {
    name: "Bong Gutang",
    quote:
      "As an immigrant from the Philippines it doesn't guarantee you a job according to your completed education back home. You will need to upgrade and go back to school. That is where ECC is good at.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 177,
  },
  {
    name: "Wilcon Cabigon",
    quote:
      "Kind, but very approachable in any way. Just follow the instructions and believe in them. God bless you ECC Consulting Team, especially to Ma'am Flor.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 170,
  },
  {
    name: "Jake Tuazon",
    quote:
      "Thank you so much, ECC Consulting, especially to Madam Flor Cajes Sendon, for your undying support pursuing my goals and dreams. My new journey begins here in Canada as an international student at the age of 40.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 164,
  },
  {
    name: "Luzyia Anne Acosta",
    quote:
      "ECC Consulting was really great at assisting prospective international students. Personally, my family and I did not know what to do first on how to process my student visa, which is why ECC Consulting was referred to us by my aunt.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 158,
  },
  {
    name: "Coleen Palma",
    quote:
      "ECC is a truly excellent company for educational consulting. My application is still being processed with them as I pursue my ambition of studying abroad, specifically in Canada. I wanted to express my gratitude to Ma'am Flor.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 150,
  },
  {
    name: "Analiza Mangangey Darang Rogicio",
    quote:
      "Excellent services offered with an expert and knowledgeable director. Open to all local and international clients with diverse backgrounds. Very welcoming office atmosphere.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 143,
  },
  {
    name: "Ericson Discaya",
    quote: "Very helpful! This is the step to level up your career.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 137,
  },
  {
    name: "Jill Jiya Jilliana",
    quote:
      "Very reliable and dependable in helping clients achieve their dreams. Will recommend for those who are looking to help family members or friends come and study here. God bless!!!",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 130,
  },
  {
    name: "Ezekiela Edu",
    quote:
      "This company will help process your documents from pre-assessment to school acceptance. They have connections to a travel agency and can recommend a reputable immigration consultant.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 124,
  },
  {
    name: "Jasmin Quilantang",
    quote:
      "Very helpful because they will find ways if the customer is not satisfied, and very approachable because even though it's midnight they will still assist you.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 118,
  },
  {
    name: "Ara Hobrero",
    quote: "Very helpful, informative and friendly.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 112,
  },
  {
    name: "Russel Roxas-Apuya",
    quote:
      "I will definitely recommend ECC Consulting to all who want to go back to school, elevate their career and improve their standard of living. This company will give you the right information and will help you find the right program and courses of your choice. Always there to help you from the start of the application process until enrollment.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 106,
  },
  {
    name: "Juveline Layos Bergman",
    quote: "ECC helps to acquire good education.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 100,
  },
  {
    name: "Rika Villa Duldulao",
    quote:
      "Very welcoming and friendly. They will assist you with all your questions. Great service and accommodation.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 94,
  },
  {
    name: "Judith Caspe",
    quote: "Always ready to help anytime you need. Keep it up!",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 88,
  },
  {
    name: "Marlyn Dofeliz Benitoy",
    quote:
      "Very accommodating staff. They give you the right information and ideas about what is best for the students. Client-centred. Keep up the good work.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 82,
  },
  {
    name: "Jomar Angeles",
    quote: "They will take care of you like a family.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 76,
  },
  {
    name: "Marites Cajes Potot",
    quote: "Promotes the value of continuous education.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 70,
  },
  {
    name: "Jhoy Agbada",
    quote: "Always willing to help you.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 64,
  },
  {
    name: "Tholits Carl",
    quote:
      "They really help students by providing information and checking in from time to time on anything they need help with. Thank you, ECC.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 58,
  },
  {
    name: "Mady Abugan-Layos",
    quote:
      "As a student and a marketer, I am so grateful and honoured to be part of the ECC team. The staff were so amazing and passionate about helping others pursue their dreams. Thank you so much for the opportunities and the privilege. You are the BEST ECC — keep soaring and helping others.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 52,
  },
  {
    name: "Arlene Deramas",
    quote: "As a student and marketer, I want to recommend ECC.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 46,
  },
  {
    name: "Sistine Grace Mesina",
    quote:
      "Hello everyone! Thanks to the people behind this company. My first few months here in Canada were great because there's a great opportunity not just to learn, but also to earn (these double grants), and I experienced that so soon as a new permanent resident here in Canada. Thank you so much!",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 40,
  },
  {
    name: "Kristine Soliman",
    quote:
      "ECC can help you pursue your dreams to study and upgrade your education. They are always ready to help and assist you with all your queries in a very quick manner. Ms. Flor is available almost 24/7! She is always ready to attend to all your concerns. Very knowledgeable, and her passion to help is undoubtedly commendable.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 34,
  },
  {
    name: "Richelle Geron",
    quote:
      "To succeed in life you need opportunity — a set of circumstances that makes it possible. That is what ECC laid down for me. Many opportunities paved the way for the impossible to become possible through education. Flor Sendon, CEO, will guide and help you on the right path along with the ECC staff who will answer all your questions 24/7.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 28,
  },
  {
    name: "Jay-r Sendon",
    quote: "A certified agency. Reliable and trusted.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 22,
  },
  {
    name: "Cyriene Castillo Riego",
    quote:
      "ECC Consulting helped me find a school so I can pursue my dream. If you are looking for a school and you can't decide, ECC got you!",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 16,
  },
  {
    name: "Mae Cristine",
    quote:
      "I'm at a loss for words to describe my joy. I'm extremely grateful, particularly to the CEO Flor Sendon, who owns this company, who assisted me greatly in obtaining my sister's student visa in the Philippines. I cried and felt I won the lottery. I searched a number of agencies and couldn't believe that this was the only agency that could secure my sister.",
    rating: 5,
    program: null,
    status: "approved",
    featured: 0,
    daysAgo: 10,
  },
  // Pending submissions included so moderation can be explored out of the box.
  {
    name: "Maria Gonzales",
    quote:
      "The team walked me through every step, from choosing a program to preparing my documents. I always felt informed and supported. Thank you, ECC!",
    rating: 5,
    program: "Health Care Aide",
    status: "pending",
    featured: 0,
    daysAgo: 2,
  },
  {
    name: "Kevin Tran",
    quote:
      "I appreciated how quickly the team replied to my questions and how clearly they explained each stage of the application. Highly recommended.",
    rating: 5,
    program: "Network Systems Management",
    status: "pending",
    featured: 0,
    daysAgo: 1,
  },
];

/* -------------------------------------------------------------------------- */
/*                              SERVICE PARTNERS                              */
/* -------------------------------------------------------------------------- */

export interface SeedPartner {
  name: string;
  category: string;
  logo: string;
  sortOrder: number;
}

export const PARTNERS: SeedPartner[] = [
  { name: "ApplyBoard", category: "Education technology", logo: "/media/partners/applyboard.png", sortOrder: 1 },
  { name: "BMO", category: "Banking & financial services", logo: "/media/partners/bmo.png", sortOrder: 2 },
  { name: "Duolingo English Test", category: "English proficiency testing", logo: "/media/partners/duolingo.png", sortOrder: 3 },
  { name: "Edvoy", category: "Education technology", logo: "/media/partners/edvoy.png", sortOrder: 4 },
  { name: "Flywire", category: "International payments", logo: "/media/partners/flywire.png", sortOrder: 5 },
  { name: "Global University Systems", category: "Global education network", logo: "/media/partners/global-university-systems.png", sortOrder: 6 },
  { name: "IDP | IELTS", category: "English testing & student placement", logo: "/media/partners/idp.png", sortOrder: 7 },
  { name: "Konze", category: "Education technology", logo: "/media/partners/konze.png", sortOrder: 8 },
  { name: "Onward Immigration & Employment", category: "Immigration services", logo: "/media/partners/onward-immigration.png", sortOrder: 9 },
  { name: "Quiec", category: "Student services", logo: "/media/partners/quiec.png", sortOrder: 10 },
  { name: "Rogelio Calalo", category: "Real estate services", logo: "/media/partners/rogelio-calalo.png", sortOrder: 11 },
  { name: "World Epic Travel & Tour", category: "Travel & tours", logo: "/media/partners/world-epic-travel.png", sortOrder: 12 },
  { name: "World Financial Group", category: "Financial services", logo: "/media/partners/wfg.png", sortOrder: 13 },
];

/* -------------------------------------------------------------------------- */
/*                             DEMO ADMIN RECORDS                             */
/* -------------------------------------------------------------------------- */

export const DEMO_SUBSCRIBERS = [
  { email: "amelia.chen@example.com", daysAgo: 1, source: "footer" },
  { email: "daniel.okoro@example.com", daysAgo: 4, source: "footer" },
  { email: "priya.sharma@example.com", daysAgo: 9, source: "footer" },
  { email: "lucas.martin@example.com", daysAgo: 15, source: "home" },
  { email: "sara.ahmed@example.com", daysAgo: 23, source: "footer" },
];
