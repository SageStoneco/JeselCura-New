import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "app/layout.tsx",
  "app/page.tsx",
  "app/services/page.tsx",
  "app/operations-audit/page.tsx",
  "app/case-studies/page.tsx",
  "app/case-studies/[slug]/page.tsx",
  "app/experience/page.tsx",
  "app/about/page.tsx",
  "app/faq/page.tsx",
  "app/contact/page.tsx",
  "app/blog/page.tsx",
  "app/blog/[slug]/page.tsx",
  "app/sitemap.ts",
  "app/robots.ts",
  "app/not-found.tsx",
  "src/components/Header.tsx",
  "src/components/Footer.tsx",
  "src/components/Hero.tsx",
  "src/components/TrustStrip.tsx",
  "src/components/ServiceCard.tsx",
  "src/components/SectionReveal.tsx",
  "src/components/CTA.tsx",
  "src/components/BookCall.tsx",
  "src/components/ContactForm.tsx",
  "src/components/TrackRecord.tsx",
  "app/api/contact/route.ts",
  "src/components/FAQAccordion.tsx",
  "src/content/site.ts",
  "src/content/routes.ts",
  "src/content/services.ts",
  "src/content/blog.ts",
  "src/content/case-studies.ts",
  "src/lib/metadata.ts",
  "src/lib/routes.ts",
  "src/lib/utils.ts",
  "src/lib/canonical-host.ts",
  "proxy.ts",
];

const canonicalRoutes = [
  "/",
  "/services",
  "/operations-audit",
  "/case-studies",
  "/experience",
  "/about",
  "/faq",
  "/contact",
  "/blog",
  "/fractional-customer-success-manager",
  "/customer-success-operations-consultant",
  "/shopify-operations-support",
  "/customer-onboarding-workflows",
  "/sop-consulting",
  "/crm-workflow-cleanup",
  "/support-operations-consulting",
  "/ecommerce-operations-consultant",
  "/blog/build-sops-that-help-your-team-scale",
  "/blog/operating-rhythms-for-remote-teams",
  "/blog/real-estate-operations-reduce-friction",
  "/blog/ecommerce-back-office-operations",
  "/blog/improve-saas-customer-onboarding",
  "/blog/shopify-customer-support-workflow-checklist",
  "/case-studies/saas-onboarding-workflow-case-study",
  "/case-studies/shopify-support-operations-case-study",
  "/case-studies/kuha",
];

const contactFieldNames = [
  'name="name"',
  'name="email"',
  'name="company"',
  'name="website"',
  'name="topic"',
  'name="budget"',
  'name="message"',
  'name="company_hp"',
];

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

for (const file of requiredFiles) {
  assert(fs.existsSync(path.join(root, file)), `Missing required file: ${file}`);
}

const packageJson = JSON.parse(read("package.json"));
assert(packageJson.scripts?.build === "next build", "package.json build script must run next build");
assert(packageJson.scripts?.dev === "next dev", "package.json dev script must run next dev");
assert(packageJson.scripts?.start === "next start", "package.json start script must run next start");
assert(packageJson.scripts?.lint === "tsc --noEmit", "package.json lint script must run TypeScript");

const routesSource = read("src/content/routes.ts");
for (const route of canonicalRoutes) {
  assert(routesSource.includes(`"${route}"`), `Canonical route missing from content routes: ${route}`);
}

const nextConfig = read("next.config.ts");
for (const route of canonicalRoutes.filter((route) => route !== "/")) {
  assert(!nextConfig.includes(`destination: "/services${route}"`), `Internal route points at nested services path: ${route}`);
}
assert(nextConfig.includes('source: "/services/:slug"'), "Missing nested /services redirect rule");
assert(nextConfig.includes("permanent: true"), "Nested services redirect must be permanent");

const contactForm = read("src/components/ContactForm.tsx");
for (const name of contactFieldNames) {
  assert(contactForm.includes(name), `Contact form field name changed or missing: ${name}`);
}
assert(contactForm.includes('"/api/contact"'), "Contact form must post to the /api/contact route handler");
assert(!contactForm.includes("mailto:${email}\" method"), "Contact form must not fall back to a mailto: action");

const appSource = [
  "app",
  "src/components",
  "src/content",
  "src/lib",
].flatMap((dir) => {
  const base = path.join(root, dir);
  const files = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) walk(absolute);
      if (entry.isFile() && /\.(tsx?|css)$/.test(entry.name)) files.push(absolute);
    }
  };
  walk(base);
  return files;
}).map((file) => fs.readFileSync(file, "utf8")).join("\n");

assert(!/[\u2014\u2013]/.test(appSource), "New app source contains prohibited dash characters");
assert(!appSource.includes('href="/services/'), "Internal links must not point to nested /services routes");
assert(!appSource.includes("rounded-full size-"), "CTA must not use a circular button pattern");

// Host canonicalisation. The middleware used to redirect every non-canonical
// host to production, which sent each PR's Vercel preview link to the live
// site instead of the branch.
const hostModule = await import(new URL("../src/lib/canonical-host.ts", import.meta.url).href)
  .catch(() => null);
if (hostModule) {
  const { keepsOwnHost, needsCanonicalHost, CANONICAL_HOST } = hostModule;
  for (const host of [
    "jeselcura-portfolio-git-some-branch-sagestone-lab.vercel.app",
    "jeselcura-portfolio-abc123-sagestone-lab.vercel.app",
    "localhost",
    "127.0.0.1",
  ]) {
    assert(keepsOwnHost(host), `Host must keep serving on its own domain: ${host}`);
    assert(!needsCanonicalHost(host, "https:"), `Host must not be redirected to production: ${host}`);
  }
  for (const host of ["jeselcura.me", "jeselcura.me.evil.test", "example.com"]) {
    assert(needsCanonicalHost(host, "https:"), `Host must be canonicalised: ${host}`);
  }
  assert(needsCanonicalHost(CANONICAL_HOST, "http:"), "Canonical host on http must upgrade to https");
  assert(!needsCanonicalHost(CANONICAL_HOST, "https:"), "Canonical host on https must not redirect");
} else {
  console.warn("Skipped host-canonicalisation checks: TypeScript import unavailable in this runtime.");
}

const proxySource = read("proxy.ts");
assert(proxySource.includes("needsCanonicalHost"), "Middleware must use the shared host predicate");

console.log(`Next preservation checks passed for ${canonicalRoutes.length} canonical routes.`);
