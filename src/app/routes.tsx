import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layout/root-layout";
import { Home } from "./pages/home";
import { About } from "./pages/about";
import { Expertise } from "./pages/expertise";
import { ExperiencePage } from "./pages/experience";
import { Blog } from "./pages/blog";
import { BlogPostPage } from "./pages/blog-post";
import { CaseStudyPage } from "./pages/case-study";
import { CaseStudies } from "./pages/case-studies";
import { FaqPage } from "./pages/faq";
import { Contact } from "./pages/contact";
import { Inbox } from "./pages/inbox";
import { NotFound } from "./pages/not-found";
import { LandingPage } from "./pages/landing-page";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Expertise },
      { path: "expertise", Component: Expertise },
      { path: "experience", Component: ExperiencePage },
      { path: "case-studies", Component: CaseStudies },
      { path: "faq", Component: FaqPage },
      { path: "blog", Component: Blog },
      { path: "blog/:slug", Component: BlogPostPage },
      { path: "case-studies/:slug", Component: CaseStudyPage },
      { path: "work/:slug", Component: CaseStudyPage },
      { path: "fractional-customer-success-consultant", Component: LandingPage },
      { path: "customer-onboarding-consultant", Component: LandingPage },
      { path: "customer-onboarding-workflow-cleanup", Component: LandingPage },
      { path: "customer-success-operations-consultant", Component: LandingPage },
      { path: "support-operations-consultant", Component: LandingPage },
      { path: "support-sops-crm-workflow-improvements", Component: LandingPage },
      { path: "sop-consultant", Component: LandingPage },
      { path: "shopify-operations-support", Component: LandingPage },
      { path: "shopify-ecommerce-operations-support", Component: LandingPage },
      { path: "operations-audit", Component: LandingPage },
      { path: "customer-retention-consultant", Component: LandingPage },
      { path: "contact", Component: Contact },
      { path: "inbox", Component: Inbox },
      { path: "*", Component: NotFound },
    ],
  },
], {
  basename: import.meta.env.BASE_URL,
});
