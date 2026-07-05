import { lazy, Suspense } from "react";
import type { ComponentType, ReactNode } from "react";
import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layout/root-layout";

const Home = lazy(() => import("./pages/home").then((m) => ({ default: m.Home })));
const About = lazy(() => import("./pages/about").then((m) => ({ default: m.About })));
const Expertise = lazy(() => import("./pages/expertise").then((m) => ({ default: m.Expertise })));
const ExperiencePage = lazy(() => import("./pages/experience").then((m) => ({ default: m.ExperiencePage })));
const Blog = lazy(() => import("./pages/blog").then((m) => ({ default: m.Blog })));
const BlogPostPage = lazy(() => import("./pages/blog-post").then((m) => ({ default: m.BlogPostPage })));
const CaseStudyPage = lazy(() => import("./pages/case-study").then((m) => ({ default: m.CaseStudyPage })));
const CaseStudies = lazy(() => import("./pages/case-studies").then((m) => ({ default: m.CaseStudies })));
const FaqPage = lazy(() => import("./pages/faq").then((m) => ({ default: m.FaqPage })));
const Contact = lazy(() => import("./pages/contact").then((m) => ({ default: m.Contact })));
const Inbox = lazy(() => import("./pages/inbox").then((m) => ({ default: m.Inbox })));
const NotFound = lazy(() => import("./pages/not-found").then((m) => ({ default: m.NotFound })));
const LandingPage = lazy(() => import("./pages/landing-page").then((m) => ({ default: m.LandingPage })));

function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

const withSuspense = (Component: ComponentType) => () => <LazyPage><Component /></LazyPage>;

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: withSuspense(Home) },
      { path: "about", Component: withSuspense(About) },
      { path: "services", Component: withSuspense(Expertise) },
      { path: "expertise", Component: withSuspense(Expertise) },
      { path: "experience", Component: withSuspense(ExperiencePage) },
      { path: "case-studies", Component: withSuspense(CaseStudies) },
      { path: "faq", Component: withSuspense(FaqPage) },
      { path: "blog", Component: withSuspense(Blog) },
      { path: "blog/:slug", Component: withSuspense(BlogPostPage) },
      { path: "case-studies/:slug", Component: withSuspense(CaseStudyPage) },
      { path: "work/:slug", Component: withSuspense(CaseStudyPage) },
      { path: "fractional-customer-success-manager", Component: withSuspense(LandingPage) },
      { path: "shopify-operations-support", Component: withSuspense(LandingPage) },
      { path: "customer-onboarding-workflows", Component: withSuspense(LandingPage) },
      { path: "sop-consulting", Component: withSuspense(LandingPage) },
      { path: "crm-workflow-cleanup", Component: withSuspense(LandingPage) },
      { path: "support-operations-consulting", Component: withSuspense(LandingPage) },
      { path: "ecommerce-operations-consultant", Component: withSuspense(LandingPage) },
      { path: "fractional-customer-success-consultant", Component: withSuspense(LandingPage) },
      { path: "customer-onboarding-consultant", Component: withSuspense(LandingPage) },
      { path: "customer-onboarding-workflow-cleanup", Component: withSuspense(LandingPage) },
      { path: "customer-success-operations-consultant", Component: withSuspense(LandingPage) },
      { path: "support-operations-consultant", Component: withSuspense(LandingPage) },
      { path: "support-sops-crm-workflow-improvements", Component: withSuspense(LandingPage) },
      { path: "sop-consultant", Component: withSuspense(LandingPage) },
      { path: "shopify-ecommerce-operations-support", Component: withSuspense(LandingPage) },
      { path: "operations-audit", Component: withSuspense(LandingPage) },
      { path: "customer-retention-consultant", Component: withSuspense(LandingPage) },
      { path: "contact", Component: withSuspense(Contact) },
      { path: "inbox", Component: withSuspense(Inbox) },
      { path: "*", Component: withSuspense(NotFound) },
    ],
  },
], { basename: import.meta.env.BASE_URL });
