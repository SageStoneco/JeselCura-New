import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { canonicalRoutes, HOMEPAGE_DESCRIPTION, HOMEPAGE_TITLE, SITE_URL, canonical, sitemapXml } from './seo-routes.mjs';

const pages = [
  ['/', HOMEPAGE_TITLE, HOMEPAGE_DESCRIPTION, 'Fractional Customer Success & Operations Consultant', ['Jesel helps lean SaaS, Shopify, and ecommerce teams clean up onboarding, support workflows, SOPs, customer handoffs, and retention operations so founders and operators can scale with less chaos.', 'Support includes operations audits, Shopify operations support, fractional customer success consulting, customer onboarding workflow cleanup, SOP development, CRM workflow improvements, and practical customer retention operations.'], ['Who I help', 'SaaS founders and operators', 'Customer success and support teams', 'Shopify and ecommerce brands', 'Lean teams that need operational support before a full-time hire']],
  ['/about', 'About Jesel Cura | CS & Operations Consultant', 'Learn how Jesel Cura helps SaaS, Shopify, and e-commerce businesses improve customer onboarding, support workflows, SOPs, retention, and operational consistency.', 'About Jesel Cura', ['Jesel Cura is a customer success and operations consultant helping SaaS, Shopify, ecommerce, service, and real estate teams create calmer systems for recurring work.', 'Her work blends customer experience, support operations, onboarding, SOPs, reporting, and cross-functional coordination so small teams can deliver consistently without relying on memory or heroic follow-through.'], ['How I work', 'Practical workflow review', 'Clear ownership and handoffs', 'Useful SOPs and documentation', 'Implementation support that fits lean teams']],
  ['/services', 'Customer Success & Operations Consulting Services | Jesel Cura', 'Explore operations audits, optimization sprints, onboarding support, SOP development, and fractional customer success operations support for SaaS and e-commerce teams.', 'Customer Success and Operations Consulting Services', ['Services are designed for teams that need cleaner customer onboarding, support workflows, Shopify operations, SOPs, CRM processes, retention routines, and day-to-day operational execution with clearer priorities, ownership, communication, and follow-through.', 'Engagements can start with a focused operations audit, continue through an optimization sprint, or become ongoing fractional customer success and operations support.'], ['Core services', 'Customer success operations audits', 'Shopify operations support', 'SOP and process documentation', 'Fractional customer success operations']],
  ['/experience', 'Customer Success & Operations Experience | Jesel Cura', 'Explore Jesel Cura’s experience across customer success, onboarding, support workflows, SOPs, Shopify operations, and operational execution.', 'Customer Success and Operations Experience', ['Jesel Cura brings hands-on experience across operations leadership, customer support, ecommerce operations, onboarding, SOP development, CRM maintenance, and remote team coordination.', 'This background supports SaaS founders, Shopify teams, ecommerce operators, customer success teams, and service businesses that need practical operating systems rather than abstract recommendations.'], ['Experience areas', 'Customer success and support operations', 'Shopify and ecommerce operations', 'SOP and process documentation', 'Remote team coordination']],
  ['/blog', 'CS & Operations Insights | Jesel Cura Blog', 'Practical articles on onboarding, support operations, SOPs, retention workflows, Shopify operations, and customer success for lean teams.', 'Customer Success and Operations Insights', ['Read practical articles on SaaS onboarding, Shopify customer support workflows, SOP development, CRM cleanup, customer retention operations, and founder operations support.', 'Each article is written for lean teams that need clearer workflows and useful implementation guidance.'], ['Topics', 'Customer onboarding workflow support', 'Shopify support operations', 'SOP development', 'Retention operations']],
  ['/customer-onboarding-consultant', 'Customer Onboarding Consultant for SaaS & Service Teams | Jesel Cura', 'Improve onboarding workflows, welcome sequences, customer handoffs, documentation, and activation steps with practical customer onboarding consulting.', 'Customer Onboarding Consultant for Smoother Customer Handoffs', ['Customer onboarding consulting helps teams clarify the steps, owners, templates, and CRM updates that move customers from signup or sale to first value.', 'Jesel helps improve onboarding workflows without adding unnecessary complexity.'], ['Support includes', 'Onboarding workflow review', 'Customer handoff checklists', 'Welcome and follow-up templates', 'SOP documentation']],
  ['/customer-onboarding-workflow-cleanup', 'Customer Onboarding Workflow Cleanup | Jesel Cura', 'Clean up SaaS onboarding workflows, handoffs, activation checklists, CRM stages, templates, SOPs, and follow-up routines.', 'Customer Onboarding Workflow Cleanup', ['Customer onboarding workflow cleanup clarifies the steps, owners, templates, CRM statuses, and SOPs that move a new customer toward first value.', 'This focused support helps lean SaaS and service teams remove unclear handoffs, duplicated work, and customer communication gaps.'], ['Cleanup includes', 'Current onboarding journey review', 'Customer handoff and owner map', 'Activation checklist recommendations', 'Templates, CRM notes, and SOPs']],
  ['/support-sops-crm-workflow-improvements', 'Support SOPs & CRM Workflow Improvements | Customer Success Operations', 'Improve support SOPs, CRM workflows, escalation paths, documentation, and retention follow-up routines for lean customer success teams.', 'Support SOPs & CRM Workflow Improvements', ['Support SOPs and CRM workflow improvements help teams make recurring customer work easier to answer, track, hand off, and improve.', 'This support creates searchable SOPs, clearer escalation paths, CRM recommendations, ownership notes, and retention follow-up rhythms.'], ['Improvements include', 'Support SOP cleanup', 'CRM workflow and field recommendations', 'Escalation path documentation', 'Knowledge base structure']],
  ['/support-operations-consultant', 'Support Operations Consultant for SaaS & Ecommerce Teams | Jesel Cura', 'Support operations consulting for cleaner helpdesk workflows, response processes, macros, SOPs, escalation paths, and support quality.', 'Support Operations Consultant for Cleaner Customer Support', ['Support operations consulting improves the systems behind customer support: categories, macros, escalation paths, SOPs, handoffs, and quality routines.', 'The goal is calmer support work and more consistent customer communication.'], ['Support includes', 'Helpdesk workflow cleanup', 'Response templates and macros', 'Escalation paths', 'Support SOPs']],
  ['/customer-success-operations-consultant', 'Customer Success and Operations Consulting | Jesel Cura', 'Customer Success and Operations Consulting for teams improving onboarding, support workflows, CRM processes, SOPs, customer handoffs, and retention routines.', 'Customer Success and Operations Consulting', ['Operational support for teams that want customer success to feel organized, visible, and repeatable from documentation and reporting to lifecycle touchpoints and customer handoffs.', 'Jesel helps lean teams improve CS workflows, customer handoffs, lifecycle touchpoints, operational consistency, and the routines that keep customer work moving.', 'Customer success operations consulting focuses on the workflows, ownership rules, documentation, reporting, and lifecycle routines that allow a team to deliver a consistent customer experience.', 'The work can turn into lifecycle stage definitions, handoff checklists, knowledge base cleanup, CRM field recommendations, recurring reporting views, meeting cadences, and SOPs for common customer moments.'], ['Services included', 'CS workflow review and operating rhythm design', 'Documentation cleanup and SOPs', 'Customer handoff maps and ownership checkpoints', 'Reporting recommendations for status, follow-ups, and risks']],
  ['/sop-consultant', 'SOP Consultant for Customer Success & Operations Teams | Jesel Cura', 'SOP consulting for onboarding, support, customer handoffs, admin workflows, recurring operations, and clearer internal documentation.', 'SOP Consultant for Clearer Operations', ['SOP consulting turns recurring customer success, support, ecommerce, and admin work into practical documentation your team can actually use.', 'Jesel focuses on concise workflows, ownership, handoffs, and process visibility.'], ['Support includes', 'SOP audits', 'Process documentation', 'Knowledge base structure', 'Workflow maintenance routines']],
  ['/customer-retention-consultant', 'Customer Retention Consultant for SaaS & Ecommerce Teams | Jesel Cura', 'Customer retention consulting for better customer health workflows, onboarding, support consistency, retention touchpoints, and lifecycle processes.', 'Customer Retention Consultant for Better Customer Experience', ['Customer retention consulting helps teams create stronger customer health workflows, lifecycle touchpoints, support follow-up, and post-purchase routines.', 'The work connects onboarding, support, CRM visibility, and customer communication so retention operations are easier to run.'], ['Support includes', 'Retention touchpoint mapping', 'Customer health workflows', 'Lifecycle communication', 'CRM follow-up routines']],
  ['/contact', 'Contact Jesel Cura | Discovery Call', 'Contact Jesel Cura to discuss customer success consulting, operations support, onboarding workflows, SOPs, Shopify operations, and ecommerce support.', 'Contact Jesel Cura', ['Reach out to discuss customer success consulting, operations support, onboarding workflows, SOPs, Shopify support operations, CRM cleanup, and ecommerce customer experience.', 'Jesel reviews each message and replies within one to two business days with the next best step, whether that is a discovery call, an audit, or a focused operations sprint.'], ['What happens next', 'Share the operational challenges you want to improve', 'Schedule a short discovery call', 'Choose the engagement that fits the current need']],
  ['/faq', 'Customer Success Consulting FAQ | Jesel Cura', 'Get answers about working with Jesel Cura for customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support.', 'Frequently Asked Questions', ['These FAQs explain how Jesel supports customer success, onboarding, support operations, Shopify operations, SOP development, operations audits, and fractional consulting engagements.', 'The work is practical and implementation-focused: review what exists, identify bottlenecks, document repeatable workflows, improve customer communication, and support the team through adoption.'], ['Common questions', 'What does a customer success operations consultant do?', 'Can you help with Shopify support workflows?', 'Do you create SOPs and templates?', 'How does an operations audit work?']],
  ['/case-studies', 'Customer Success & Operations Case Studies | Jesel Cura', 'See how Jesel Cura helps SaaS and e-commerce teams improve onboarding, support operations, SOPs, retention workflows, and customer experience.', 'Customer Success and Operations Case Studies', ['Browse case studies showing how customer onboarding, Shopify support operations, SOPs, handoffs, and retention workflows can become clearer for lean teams.', 'Each example focuses on operational context, the workflow challenge, the scope of support, and practical outcomes such as clearer ownership, better documentation, and more consistent customer communication.'], ['Featured studies', 'SaaS onboarding workflow case study', 'Shopify support operations case study', 'Customer success and operations improvements']],
  ['/operations-audit', 'Customer Success Operations Audit | Jesel Cura', 'Audit SaaS or Shopify onboarding, support workflows, SOPs, handoffs, and operations bottlenecks with a prioritized action plan.', 'Customer Success and Operations Audit', ['A customer success and operations audit reviews the workflows that affect onboarding, support, customer handoffs, SOPs, CRM visibility, and retention follow-through.', 'The output is a prioritized action plan that shows what to fix first, what documentation is missing, where ownership is unclear, and how the team can reduce repeated manual work.'], ['Audit focus areas', 'Onboarding workflow review', 'Support process and escalation review', 'SOP and documentation gaps', 'CRM and reporting visibility']],
  ['/shopify-operations-support', 'Shopify Operations Support | Jesel Cura', 'Shopify operations support for ecommerce teams improving support workflows, SOPs, order issue processes, and customer experience.', 'Shopify Operations Support for Growing Ecommerce Teams', ['Shopify operations support helps ecommerce teams improve customer support workflows, order issue processes, refund and return handoffs, Shopify SOPs, and post-purchase communication.', 'The goal is to make recurring backend work easier to run, easier to document, and easier to hand off as the store, support volume, and operational complexity grow.'], ['Shopify support includes', 'Order issue and fulfillment workflow cleanup', 'Support categories, macros, and escalation paths', 'Shopify SOPs for recurring admin tasks', 'Post-purchase customer communication templates']],
  ['/shopify-ecommerce-operations-support', 'Shopify & Ecommerce Operations Support | Jesel Cura', 'Shopify & Ecommerce Operations Support for customer communication, support workflows, SOPs, CRM/customer data organization, follow-ups, and operational clarity.', 'Shopify & Ecommerce Operations Support', ['Behind-the-scenes operations support for Shopify and ecommerce brands that need clearer support workflows, order communication, SOPs, customer data hygiene, follow-ups, and operational visibility.', 'Jesel helps brands make recurring customer and order operations easier to run, easier to document, and easier to hand off without changing the brand voice.', 'This support covers the operational moments customers notice: order questions answered clearly, fulfillment issues escalated to the right person, refund and return policies applied consistently, and customer records kept clean enough to trust.', 'The work can include reviewing helpdesk categories, Shopify admin routines, customer tags, support macros, fulfillment issue handoffs, post-purchase follow-up, refund and return SOPs, and open-loop tracking.'], ['Services included', 'Support workflow cleanup for order and customer questions', 'Customer and order communication templates', 'Shopify, helpdesk, and CRM data hygiene recommendations', 'SOPs for recurring ecommerce support and operations tasks']],
  ['/fractional-customer-success-consultant', 'Fractional Customer Success & Operations Consultant | Jesel Cura', 'Fractional customer success consulting for SaaS, Shopify, and ecommerce teams that need cleaner onboarding, support workflows, SOPs, CRM visibility, and retention operations.', 'Fractional Customer Success & Operations Consultant', ['Fractional customer success consulting gives SaaS teams practical support for customer onboarding, customer handoffs, CRM workflows, support operations, SOPs, and retention routines.', 'This engagement is useful when the team needs senior operational help before hiring full-time or when founders need customer-facing workflows to stop depending on memory.', 'The work clarifies what should happen for each customer, documents how the team should handle recurring moments, and builds lightweight routines that people can maintain after the engagement ends.', 'For SaaS teams, that may mean mapping the path from sales handoff to onboarding, activation, adoption, and renewal follow-up. For Shopify and ecommerce teams, it may mean post-purchase communication, escalation paths, customer record cleanup, repeat support answers, and retention touchpoints.'], ['Fractional support includes', 'Customer onboarding maps and checklists', 'Customer success workflow recommendations', 'CRM cleanup plans and follow-up routines', 'Support documentation and communication templates']],
  ['/blog/shopify-customer-support-workflow-checklist', 'Shopify Support Workflow Checklist | Jesel Cura', 'Use this Shopify customer support workflow checklist to organize order issues, support categories, SOPs, escalation paths, and customer communication.', 'Shopify Customer Support Workflow Checklist', ['A Shopify customer support workflow checklist helps ecommerce teams standardize how order issues, fulfillment questions, refunds, returns, product questions, and escalations are handled.', 'Start by defining support categories, customer-facing templates, internal escalation paths, ownership, response expectations, and SOPs for recurring Shopify admin tasks that teammates can follow consistently during busy support periods.'], ['Checklist sections', 'Support inbox categories', 'Order issue decision tree', 'Refund, return, and replacement SOPs', 'Escalation notes and ownership']],
  ['/blog/improve-saas-customer-onboarding', 'Improve SaaS Customer Onboarding | Jesel Cura', 'Learn how to improve SaaS customer onboarding with clearer handoffs, activation steps, customer communication, SOPs, and retention workflows.', 'How to Improve SaaS Customer Onboarding', ['Improving SaaS customer onboarding starts with a clear path from sale or signup to activation, including owners, customer milestones, communication templates, and internal handoffs.', 'Teams should document the onboarding stages, remove unclear steps, track customer status in the CRM, create reusable checklists, and review where customers stall or ask repeated questions.'], ['Onboarding improvements', 'Map the current customer journey', 'Clarify activation milestones', 'Document handoffs and owners', 'Create reusable email and task templates']],
  ['/case-studies/shopify-support-operations-case-study', 'Shopify Support Ops Case Study | Jesel Cura', 'A Shopify support operations case study focused on support workflows, order issue processes, SOPs, escalation paths, and customer experience.', 'Shopify Support Operations Case Study', ['This Shopify support operations case study outlines how a growing ecommerce team can improve recurring support workflows, order issue handling, SOPs, escalation paths, and post-purchase communication.', 'The engagement focuses on reviewing support categories, documenting repeatable processes, clarifying ownership, and creating templates that make customer communication more consistent across busy sales and fulfillment periods.'], ['Scope of support', 'Support queue and order issue review', 'Shopify SOP outline', 'Escalation path documentation', 'Customer communication templates']],
  ['/case-studies/saas-onboarding-workflow-case-study', 'SaaS Onboarding Case Study | Jesel Cura', 'A SaaS onboarding workflow case study focused on customer handoffs, activation steps, CRM workflows, SOPs, and customer success operations.', 'SaaS Onboarding Workflow Case Study', ['This SaaS onboarding workflow case study shows how customer handoffs, activation steps, CRM visibility, onboarding SOPs, and customer communication can be clarified for a lean team.', 'The work centers on identifying unclear ownership, reducing repeated manual follow-up, documenting the customer journey, and creating practical workflows the team can maintain.'], ['Scope of support', 'Customer journey and handoff review', 'Activation checklist recommendations', 'CRM workflow cleanup plan', 'Reusable onboarding templates']],
];

const esc = (s) => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jesel Cura",
    jobTitle: "Fractional Customer Success & Operations Consultant",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/assets/og-image.svg`,
    description:
      "Helps lean SaaS, Shopify, and ecommerce teams clean up onboarding, support workflows, SOPs, CRM workflows, customer handoffs, and retention operations.",
    sameAs: ["https://www.linkedin.com/in/jeselcura"],
    email: "hello@jeselcura.me",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jesel Cura",
    url: `${SITE_URL}/`,
    description: "Fractional customer success and operations consulting for SaaS, Shopify, and ecommerce teams.",
    publisher: { "@type": "Person", name: "Jesel Cura", url: `${SITE_URL}/` },
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Jesel Cura Customer Success & Operations Consulting",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/assets/og-image.svg`,
    description:
      "Fractional customer success and operations consulting for SaaS, Shopify, and ecommerce teams that need clearer onboarding, support workflows, SOPs, CRM workflows, customer handoffs, and retention operations.",
    founder: { "@type": "Person", name: "Jesel Cura", url: `${SITE_URL}/` },
    areaServed: "Worldwide",
    serviceType: ["Operations Audit", "Shopify Operations Support", "Fractional Customer Success & Operations Partner"],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      [
        "What does a customer success operations consultant do?",
        "A customer success operations consultant improves the workflows behind onboarding, support, customer communication, SOPs, CRM follow-up, and retention so teams can serve customers more consistently.",
      ],
      [
        "Can you help with Shopify support workflows?",
        "Yes. Shopify operations support can include helpdesk categories, response templates, escalation paths, order issue workflows, return or refund coordination, and Shopify SOPs.",
      ],
      [
        "Do you create SOPs and process documentation?",
        "Yes. SOP development and process documentation are core parts of the work, especially for onboarding, support operations, customer handoffs, CRM workflows, and recurring admin tasks.",
      ],
    ].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  },
];


const serviceJsonLdByPath = {
  '/fractional-customer-success-consultant': [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Fractional Customer Success Consulting",
      url: `${SITE_URL}/fractional-customer-success-consultant`,
      description: "Fractional customer success consulting for SaaS, Shopify, and ecommerce teams that need cleaner onboarding, support workflows, SOPs, CRM visibility, and retention operations.",
      provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
      areaServed: "Worldwide",
      serviceType: "Fractional Customer Success Consulting",
    },
  ],
  '/customer-success-operations-consultant': [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Customer Success Operations Consulting",
      url: `${SITE_URL}/customer-success-operations-consultant`,
      description: "Customer success operations consulting for teams improving customer onboarding, support workflows, CRM processes, SOPs, handoffs, and retention routines.",
      provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
      areaServed: "Worldwide",
      serviceType: "Customer Success Operations Consulting",
    },
  ],
  '/shopify-ecommerce-operations-support': [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Shopify Ecommerce Operations Support",
      url: `${SITE_URL}/shopify-ecommerce-operations-support`,
      description: "Shopify & Ecommerce Operations Support for customer communication, support workflows, SOPs, CRM/customer data organization, follow-ups, and operational clarity.",
      provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
      areaServed: "Worldwide",
      serviceType: "Shopify Ecommerce Operations Support",
    },
  ],
};


const faqByPath = {
  '/fractional-customer-success-consultant': [
    ['What does a fractional customer success consultant do?', 'A fractional customer success consultant helps teams improve customer onboarding, support operations, customer handoffs, CRM visibility, SOPs, and retention routines without adding a full-time leadership hire.'],
    ['Do you only work with SaaS teams?', 'No. SaaS teams are a strong fit, and Jesel also supports ecommerce and Shopify teams with customer communication, post-purchase workflows, and operational follow-through.'],
    ['Can you work inside our existing CRM and support tools?', 'Yes. Jesel usually starts by improving workflows, ownership, views, templates, and documentation in the tools your team already uses.'],
  ],
  '/customer-success-operations-consultant': [
    ['What is customer success operations consulting?', 'It is practical support for the systems behind customer success: workflows, documentation, handoffs, reporting, lifecycle touchpoints, and the routines that keep customer work consistent.'],
    ['Can you help if we already have a CS team?', 'Yes. Jesel supports existing CS teams that need cleaner processes, documentation, reporting visibility, and cross-functional handoffs.'],
    ['Is this a strategy engagement or implementation support?', 'It can be both. The work typically starts with clarity and prioritization, then moves into practical documentation, workflow, and implementation support.'],
  ],
  '/shopify-ecommerce-operations-support': [
    ['What is Shopify ecommerce operations support?', 'It is practical support for the workflows behind the customer experience, including support processes, order communication, SOPs, customer data hygiene, follow-ups, and operational clarity.'],
    ['Is this Shopify development?', 'No. This focuses on operations, customer communication, support workflows, documentation, and data hygiene.'],
    ['Can you help with support macros and SOPs?', 'Yes. Deliverables can include support categories, macros, escalation notes, refund or return SOPs, order issue workflows, and follow-up routines.'],
  ],
};

const jsonLdTags = (schemas) => schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('</script', '<\\/script')}</script>`).join('\n    ');


const breadcrumbSchema = (path, title) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    ...(path.startsWith('/blog/') ? [{ '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` }] : []),
    ...(path.startsWith('/case-studies/') ? [{ '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${SITE_URL}/case-studies` }] : []),
    ...(path !== '/' ? [{ '@type': 'ListItem', position: path.startsWith('/blog/') || path.startsWith('/case-studies/') ? 3 : 2, name: title, item: canonical(path) }] : []),
  ],
});

const articleSchema = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: p[3],
  description: p[2],
  author: { '@type': 'Person', name: 'Jesel Cura', url: `${SITE_URL}/` },
  publisher: { '@type': 'Person', name: 'Jesel Cura', url: `${SITE_URL}/` },
  mainEntityOfPage: { '@type': 'WebPage', '@id': canonical(p[0]) },
  datePublished: '2026-06-28',
  dateModified: '2026-06-30',
  image: `${SITE_URL}/assets/og-image.svg`,
  url: canonical(p[0]),
});

const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Jesel Cura',
  description: 'About Jesel Cura, a fractional customer success manager and operations consultant helping SaaS, Shopify, and service-based teams improve customer operations.',
  url: `${SITE_URL}/about`,
  mainEntity: { '@type': 'Person', name: 'Jesel Cura', url: `${SITE_URL}/`, sameAs: ['https://www.linkedin.com/in/jeselcura'], image: `${SITE_URL}/assets/og-image.svg` },
};

const dedicatedSeoSections = {
  '/fractional-customer-success-consultant': {
    who: ['SaaS founders who need customer success structure before hiring full time', 'Ecommerce and Shopify teams managing repeat customer questions and follow-ups', 'Lean CS or support teams that need workflows, not more meetings'],
    problems: ['Customer onboarding depends on memory or founder involvement', 'Support, success, and operations handoffs are inconsistent', 'CRM records do not clearly show customer status, owner, or next action'],
    services: ['Onboarding workflow mapping and cleanup', 'Customer handoff checklists', 'Support operations routines, templates, and escalation paths', 'Retention touchpoint planning and customer follow-up routines'],
    outcomes: ['A clearer customer journey from signup or purchase through follow-up', 'Less founder dependency for repeatable customer work', 'More consistent customer communication and internal ownership'],
    process: ['Audit the current customer journey, tools, documentation, and responsibilities', 'Prioritize workflow gaps that create customer or team friction', 'Build practical SOPs, templates, handoffs, CRM views, and routines'],
  },
  '/customer-success-operations-consultant': {
    who: ['Founders and operators building the first version of CS operations', 'Customer success leaders who need process, documentation, and reporting support', 'Teams with handoffs across sales, onboarding, support, and account ownership'],
    problems: ['CS workflows vary from person to person', 'Documentation exists but is hard to find, trust, or maintain', 'Customer handoffs lose context between teams'],
    services: ['CS workflow review and operating rhythm design', 'Documentation cleanup, SOPs, and internal knowledge base structure', 'Customer handoff maps and ownership checkpoints', 'Reporting recommendations for customer status, follow-ups, and risks'],
    outcomes: ['More consistent customer experiences across lifecycle stages', 'Clearer owner, status, and next-step visibility', 'Better handoffs between customer-facing and operations teams'],
    process: ['Review current CS workflows, customer journey stages, tools, and documentation', 'Identify where ownership, reporting, or lifecycle follow-through breaks down', 'Create workflow maps, SOPs, templates, reporting views, and handoff routines'],
  },
  '/shopify-ecommerce-operations-support': {
    who: ['Shopify founders and ecommerce operators managing growing support volume', 'Brands that need repeatable workflows for order issues and customer communication', 'Small teams preparing to delegate support or operations more confidently'],
    problems: ['Order and customer questions are handled differently each time', 'Support workflows, tags, macros, and escalations are unclear', 'Customer data is duplicated, outdated, or hard to trust'],
    services: ['Support workflow cleanup for order, shipping, return, refund, and product questions', 'Customer and order communication templates', 'Shopify, helpdesk, and CRM/customer data hygiene recommendations', 'SOPs for recurring ecommerce support and operations tasks'],
    outcomes: ['Faster, more consistent customer responses', 'Clearer internal ownership for order and support issues', 'Cleaner customer records and follow-up visibility'],
    process: ['Review Shopify operations, helpdesk categories, customer messages, SOPs, and data handoffs', 'Identify the highest-friction support, order communication, and follow-up gaps', 'Create practical SOPs, templates, tags, workflows, and data hygiene recommendations'],
  },
};

const list = (items) => `<ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;

const body = (p) => {
  const faqs = faqByPath[p[0]];
  const faqSection = faqs ? `<section><h2>FAQs</h2>${faqs.map(([q,a]) => `<article><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join('')}</section>` : '';
  const dedicated = dedicatedSeoSections[p[0]];
  if (dedicated) {
    return `<main id="seo-content" class="seo-prerender"><section><h1>${esc(p[3])}</h1>${p[4].map(x=>`<p>${esc(x)}</p>`).join('')}</section><section><h2>Who it helps</h2>${list(dedicated.who)}</section><section><h2>Problems solved</h2>${list(dedicated.problems)}</section><section><h2>Services included</h2>${list(dedicated.services)}</section><section><h2>Outcomes</h2>${list(dedicated.outcomes)}</section><section><h2>Process</h2>${list(dedicated.process)}</section>${faqSection}<section><h2>CTA</h2><p><a href="/contact">Book a discovery call</a> to discuss customer success and operations support.</p></section><section><h2>Helpful next steps</h2><p>Compare <a href="/services">customer success and operations services</a>, start with an <a href="/operations-audit">operations audit</a>, review <a href="/case-studies">case studies</a>, read the <a href="/faq">FAQ</a>, or <a href="/contact">contact Jesel</a>.</p></section></main>`;
  }
  return `<main id="seo-content" class="seo-prerender"><section><h1>${esc(p[3])}</h1>${p[4].map(x=>`<p>${esc(x)}</p>`).join('')}</section><section><h2>${esc(p[5][0])}</h2>${list(p[5].slice(1))}</section><section><h2>Helpful next steps</h2><p>Compare <a href="/services">customer success and operations services</a>, start with an <a href="/operations-audit">operations audit</a>, review <a href="/case-studies">case studies</a>, read the <a href="/faq">FAQ</a>, or <a href="/contact">contact Jesel</a>.</p></section>${faqSection}</main>`;
};

function render(template, p) {
  const url = canonical(p[0]);
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(p[1])}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${esc(p[2])}" />`)
    .replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${esc(p[1])}" />`)
    .replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${esc(p[2])}" />`)
    .replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title" content=".*?" \/>/s, `<meta name="twitter:title" content="${esc(p[1])}" />`)
    .replace(/<meta name="twitter:description" content=".*?" \/>/s, `<meta name="twitter:description" content="${esc(p[2])}" />`)
    .replace('<div id="root"></div>', `<div id="root">${body(p)}</div>`);
  const schemas = p[0] === '/' ? homeJsonLd : [...(p[0] === '/about' ? [aboutPageSchema] : []), ...(p[0].startsWith('/blog/') ? [articleSchema(p)] : []), ...(serviceJsonLdByPath[p[0]] ?? []), ...(faqByPath[p[0]] ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqByPath[p[0]].map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }] : []), ...(p[0] !== '/' ? [breadcrumbSchema(p[0], p[3])] : [])];
  if (schemas) {
    html = html.replace('</head>', `    ${jsonLdTags(schemas)}\n  </head>`);
  }
  return html;
}


const generatedSeoPages = {
  '/fractional-customer-success-manager': ['Fractional Customer Success Manager for Lean SaaS & Ecommerce Teams | Jesel Cura', 'Ongoing fractional customer success manager support for SaaS, Shopify, and ecommerce teams that need onboarding, support operations, SOPs, CRM visibility, and retention routines without hiring full time.', 'Fractional Customer Success Manager for Lean SaaS & Ecommerce Teams', 'Ongoing customer success operations support without hiring full-time, with cleaner onboarding, stronger handoffs, CRM visibility, SOPs, and retention routines.'],
  '/shopify-operations-support': ['Shopify Operations Support for Growing Ecommerce Teams | Jesel Cura', 'Shopify operations support for support workflows, order and customer handoffs, inbox organization, repeatable support processes, SOPs, and customer experience operations.', 'Shopify Operations Support for Growing Ecommerce Teams', 'Support workflows, order and customer handoffs, inbox organization, repeatable support processes, and customer experience operations for growing Shopify teams.'],
  '/customer-onboarding-workflows': ['Customer Onboarding Workflow Consulting | Jesel Cura', 'Customer onboarding workflow consulting for cleaner onboarding steps, handoffs, documentation, checklists, CRM visibility, and customer communication.', 'Customer Onboarding Workflow Consulting', 'Cleaner onboarding steps, handoffs, documentation, checklists, and visibility so customers understand what happens next and teams know who owns each step.'],
  '/sop-consulting': ['SOP Consulting for Small Teams | Jesel Cura', 'SOP consulting for small teams that need repeatable workflows, documentation, handoff notes, checklists, and process clarity before delegating work.', 'SOP Consulting for Small Teams', 'Document repeatable workflows so growing teams can delegate more clearly without burying people in process nobody uses.'],
  '/crm-workflow-cleanup': ['CRM Workflow Cleanup for Customer Success and Operations Teams | Jesel Cura', 'CRM workflow cleanup for cleaner records, better ownership, reliable follow-ups, lifecycle visibility, handoffs, and customer success operations.', 'CRM Workflow Cleanup for Customer Success and Operations Teams', 'Cleaner records, better ownership, reliable follow-ups, and lifecycle visibility for teams that need to trust what the CRM says.'],
  '/support-operations-consulting': ['Support Operations Consulting for Lean Teams | Jesel Cura', 'Support operations consulting for inbox flows, ticket routing, escalation paths, response consistency, macros, SOPs, and support documentation.', 'Support Operations Consulting for Lean Teams', 'Inbox flows, ticket routing, escalation paths, response consistency, and support documentation for teams that want customers to get clearer answers faster.'],
  '/ecommerce-operations-consultant': ['Ecommerce Operations Consultant for Growing Teams | Jesel Cura', 'Ecommerce operations consulting for back-office workflows, support operations, customer communication, fulfillment handoffs, SOPs, and process documentation.', 'Ecommerce Operations Consultant for Growing Teams', 'Back-office workflows, support operations, customer communication, fulfillment handoffs, and process documentation for growing ecommerce teams.'],
  '/blog/build-sops-that-help-your-team-scale': ['How to Build SOPs That Help Your Team Scale | Jesel Cura', 'A practical guide to building SOPs for scaling teams without creating documentation nobody uses.', 'How to Build SOPs That Help Your Team Scale', 'Learn how to document triggers, owners, steps, exceptions, and definitions of done so SOPs support delegation and consistency.'],
  '/blog/operating-rhythms-for-remote-teams': ['Operating Rhythms for Remote Teams | Jesel Cura', 'How remote teams can use operating rhythms to clarify ownership, follow-ups, customer work, and weekly priorities.', 'Operating Rhythms for Remote Teams', 'Use lightweight weekly, daily, and customer operations rhythms to reduce ambiguity without adding unnecessary meetings.'],
  '/blog/real-estate-operations-reduce-friction': ['How Real Estate Operations Teams Can Reduce Friction | Jesel Cura', 'Operational improvements for real estate teams that need clearer handoffs, vendor coordination, recurring process documentation, and customer communication.', 'How Real Estate Operations Teams Can Reduce Friction', 'Reduce real estate operations friction with clearer maintenance, vendor, leasing, tenant, owner, and open-loop workflows.'],
  '/blog/ecommerce-back-office-operations': ['Ecommerce Back-Office Operations: What to Clean Up Before Scaling | Jesel Cura', 'A checklist for ecommerce back-office operations, including support workflows, customer communication, fulfillment handoffs, SOPs, and CRM/customer data cleanup.', 'Ecommerce Back-Office Operations: What to Clean Up Before Scaling', 'Clean up ecommerce back-office operations before volume increases by improving support categories, fulfillment handoffs, Shopify routines, and SOPs.'],
};

for (const [path, [title, description, h1, intro]] of Object.entries(generatedSeoPages)) {
  if (!pages.some((p) => p[0] === path)) {
    pages.push([path, title, description, h1, [intro, 'Jesel Cura helps SaaS, Shopify, ecommerce, service-based, and real estate teams improve onboarding workflows, support operations, SOP documentation, CRM visibility, customer handoffs, and retention routines.'], ['Helpful links', 'Explore customer success and operations consulting services', 'Start with a customer success operations audit', 'Book a discovery call for customer success operations support']]);
  }
}

const dist = 'dist';
const template = readFileSync(join(dist, 'index.html'), 'utf8');
for (const p of pages) {
  const out = p[0] === '/' ? join(dist, 'index.html') : join(dist, p[0], 'index.html');
  const cleanUrlOut = p[0] === '/' ? null : join(dist, `${p[0]}.html`);
  const html = render(template, p);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  if (cleanUrlOut) {
    mkdirSync(dirname(cleanUrlOut), { recursive: true });
    writeFileSync(cleanUrlOut, html);
  }
}
const pageByPath = new Map(pages.map((p) => [p[0], p]));
const missingSitemapPages = canonicalRoutes.filter((path) => !pageByPath.has(path));
if (missingSitemapPages.length) {
  console.warn(`Sitemap-only routes without prerender content: ${missingSitemapPages.join(', ')}`);
}
const sitemap = sitemapXml(canonicalRoutes);
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
writeFileSync(join('public', 'sitemap.xml'), sitemap);
writeFileSync('sitemap.xml', sitemap);
console.log(`Prerendered ${pages.length} SEO pages and regenerated dist/sitemap.xml`);
