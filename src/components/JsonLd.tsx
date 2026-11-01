import { blogPosts } from "@/content/blog";
import { caseStudies } from "@/content/case-studies";
import { kuha } from "@/content/kuha";
import { primaryServices } from "@/content/services";
import { experience, faqItems as siteFaqItems, site, contactInfo, podcast, ventures } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

type FaqItem = { q: string; a: string };
type Crumb = { name: string; path: string };

type JsonLdProps = {
  variant?: "home" | "faq" | "caseStudies" | "contact" | "service" | "breadcrumb" | "about" | "services" | "blog" | "experience" | "creativeWork" | "article";
  path?: string;
  title?: string;
  description?: string;
  faqItems?: FaqItem[];
  breadcrumbs?: Crumb[];
  /** Service price for schema.org offers, when the price is public. */
  priceUsd?: number;
};

const organization = {
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  email: contactInfo.email,
  sameAs: [contactInfo.linkedin],
};

const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: contactInfo.name,
  url: `${site.url}/`,
  jobTitle: contactInfo.role,
  email: contactInfo.email,
  sameAs: [contactInfo.linkedin, contactInfo.upwork],
  worksFor: { "@id": `${ventures.sagestone.url}/#organization` },
  knowsAbout: [
    "Customer Success Operations",
    "Fractional Customer Success",
    "Shopify Operations",
    "Ecommerce Operations",
    "Customer Onboarding",
    "SOP Documentation",
    "CRM Workflow Cleanup",
    "Support Operations",
    "Customer Retention",
    "Remote Team Operations",
  ],
};

const sagestone = {
  "@type": "Organization",
  "@id": `${ventures.sagestone.url}/#organization`,
  name: ventures.sagestone.name,
  legalName: ventures.sagestone.legalName,
  url: `${ventures.sagestone.url}/`,
  description: ventures.sagestone.description,
  founder: { "@id": `${site.url}/#person` },
};

const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: `${site.url}/`,
  description: site.description,
  publisher: { "@id": `${site.url}/#organization` },
};

const professionalService = {
  "@type": "ProfessionalService",
  "@id": `${site.url}/#professional-service`,
  name: "Jesel Cura Customer Success & Operations Consulting",
  url: `${site.url}/`,
  description: site.description,
  founder: { "@id": `${site.url}/#person` },
  provider: { "@id": `${site.url}/#organization` },
  areaServed: "Worldwide",
  serviceType: ["Customer Success Operations", "Operations Audit", "Shopify Operations Support", "Fractional Customer Success Consulting"],
};

function webPageSchema(path: string, title?: string) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title ?? site.name,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#professional-service` },
    publisher: { "@id": `${site.url}/#organization` },
  };
}

function faqSchema(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function JsonLd({ variant = "home", path, title, description, faqItems, breadcrumbs, priceUsd }: JsonLdProps) {
  const pagePath = breadcrumbs?.at(-1)?.path ?? path ?? "/";
  const graph: object[] = [website, organization, person, sagestone, professionalService, webPageSchema(pagePath, title)];

  if (variant === "faq") graph.push(faqSchema(faqItems ?? siteFaqItems));
  if (variant === "caseStudies") {
    graph.push({
      "@type": "CollectionPage",
      name: "Customer Success & Operations Case Studies",
      url: `${site.url}/case-studies`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: caseStudies.map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: study.title,
          url: `${site.url}/case-studies/${study.slug}`,
        })).concat({
          "@type": "ListItem",
          position: caseStudies.length + 1,
          name: kuha.title,
          url: absoluteUrl(kuha.path),
        }),
      },
    });
  }
  if (variant === "contact") {
    graph.push({
      "@type": "ContactPage",
      name: "Book a Discovery Call | Jesel Cura",
      url: absoluteUrl(pagePath),
      about: { "@id": `${site.url}/#professional-service` },
    });
  }
  if (variant === "service") {
    graph.push({
      "@type": "Service",
      name: title,
      description,
      url: absoluteUrl(pagePath),
      provider: { "@id": `${site.url}/#professional-service` },
      areaServed: "Worldwide",
      serviceType: title,
      ...(priceUsd ? { offers: { "@type": "Offer", price: priceUsd, priceCurrency: "USD", url: absoluteUrl(pagePath) } } : {}),
    });
    if (faqItems?.length) graph.push(faqSchema(faqItems));
  }
  if (variant === "about" || variant === "blog") {
    graph.push({
      "@type": "PodcastSeries",
      "@id": `${podcast.url}#podcast`,
      name: podcast.name,
      description: podcast.description,
      url: podcast.url,
      author: { "@id": `${site.url}/#person` },
    });
  }
  if (variant === "about" || variant === "experience") {
    graph.push({
      "@type": "ProfilePage",
      name: title ?? "About Jesel Cura",
      url: absoluteUrl(pagePath),
      mainEntity: {
        "@id": `${site.url}/#person`,
        "@type": "Person",
        name: contactInfo.name,
        jobTitle: contactInfo.role,
        hasOccupation: experience.map((role) => ({
          "@type": "Occupation",
          name: role.role,
          occupationLocation: { "@type": "Organization", name: role.company },
          description: role.scope,
        })),
      },
    });
  }
  if (variant === "services") {
    graph.push({
      "@type": "ItemList",
      name: "Customer success and operations services",
      url: absoluteUrl(pagePath),
      itemListElement: primaryServices.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.shortTitle,
          description: service.summary,
          url: absoluteUrl(`/${service.slug}`),
          provider: { "@id": `${site.url}/#professional-service` },
          areaServed: "Worldwide",
        },
      })),
    });
  }
  if (variant === "blog") {
    graph.push({
      "@type": "Blog",
      "@id": `${site.url}/blog#blog`,
      name: "Customer Success Operations Blog",
      url: `${site.url}/blog`,
      publisher: { "@id": `${site.url}/#organization` },
      blogPost: blogPosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        url: absoluteUrl(`/blog/${post.slug}`),
        author: { "@id": `${site.url}/#person` },
      })),
    });
  }
  if (variant === "creativeWork") {
    // Founder case study. Only the Kuha page uses this today.
    graph.push({
      "@type": "CreativeWork",
      "@id": `${absoluteUrl(pagePath)}#case-study`,
      name: title,
      headline: title,
      description,
      url: absoluteUrl(pagePath),
      inLanguage: "en",
      image: absoluteUrl(site.defaultImage),
      author: { "@type": "Person", "@id": `${site.url}/#person`, name: contactInfo.name },
      publisher: { "@id": `${site.url}/#organization` },
      mainEntityOfPage: { "@id": `${absoluteUrl(pagePath)}#webpage` },
      about: {
        "@type": "SoftwareApplication",
        name: kuha.name,
        url: kuha.url,
        image: absoluteUrl(kuha.logo.src),
        description: kuha.summary,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        creator: { "@id": `${site.url}/#person` },
        offers: { "@type": "AggregateOffer", priceCurrency: "PHP", lowPrice: 0, highPrice: 1999 },
      },
    });
  }
  if (variant === "article") {
    // Client case studies: an Article written by Jesel about one engagement.
    graph.push({
      "@type": "Article",
      "@id": `${absoluteUrl(pagePath)}#article`,
      headline: title,
      description,
      url: absoluteUrl(pagePath),
      inLanguage: "en",
      image: absoluteUrl(`/og?title=${encodeURIComponent(title ?? site.name)}`),
      author: { "@type": "Person", "@id": `${site.url}/#person`, name: contactInfo.name },
      publisher: { "@id": `${site.url}/#organization` },
      mainEntityOfPage: { "@id": `${absoluteUrl(pagePath)}#webpage` },
      about: { "@id": `${site.url}/#professional-service` },
    });
  }
  if (breadcrumbs?.length) graph.push(breadcrumbSchema(breadcrumbs));

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />;
}
