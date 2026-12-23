/** Public routes and legacy eccagency.com paths. */

export const ALIASES: Record<string, string> = {
  "/home": "/",
  "/home-2": "/",
  "/about-us": "/about",
  "/about-ecc": "/about",
  "/the-ceo": "/ceo",
  "/global-agents": "/global-team",
  "/international-agents": "/global-team",
  "/canada-marketing-team": "/canada-team",
  "/service-partners": "/partners",
  "/international-schools": "/international",
  "/domestic-schools": "/domestic",
  "/activities-ecc": "/activities",
  "/our-activities": "/activities",
  "/contact-us": "/contact",
  "/international-form": "/apply/international",
  "/local-application-form": "/apply/local",
  "/application-form": "/apply",
  "/apply-now": "/apply",
  "/services": "/about#services",
  "/our-services": "/about#services",
  "/our-team-member": "/leadership",
  "/our-team": "/leadership",
  "/testimonial": "/testimonials",
  "/faq": "/contact#questions",
};

const TITLES: Record<string, string> = {
  "/": "ECC Consulting Agency — Your primary resource to global success",
  "/about": "About ECC",
  "/ceo": "Message from the CEO",
  "/leadership": "Leadership Team",
  "/global-team": "Global Team",
  "/canada-team": "Canada Team",
  "/team": "Our Team",
  "/programs": "Programs",
  "/international": "International Schools",
  "/domestic": "Domestic Schools",
  "/partners": "Service Partners",
  "/activities": "Activities",
  "/testimonials": "Testimonials",
  "/contact": "Contact",
  "/apply": "Apply",
  "/apply/international": "International Application",
  "/apply/local": "Domestic Application",
  "/track": "Track your application",
  "/admin": "Team dashboard",
};

const BRAND = "ECC Consulting Agency";

export function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function resolvePath(pathname: string) {
  const normalized = normalizePath(pathname);
  const alias = ALIASES[normalized];
  if (!alias) return { pathname: normalized, hash: "" };
  const [aliasPath, aliasHash] = alias.split("#");
  return { pathname: aliasPath || "/", hash: aliasHash ? `#${aliasHash}` : "" };
}

export function documentTitle(pathname: string) {
  const { pathname: path } = resolvePath(pathname);
  if (path.startsWith("/admin")) return `Team dashboard | ${BRAND}`;
  const title = TITLES[path];
  if (!title) return `Page not found | ${BRAND}`;
  if (path === "/") return title;
  return `${title} | ${BRAND}`;
}
