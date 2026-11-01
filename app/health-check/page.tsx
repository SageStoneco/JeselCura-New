import Link from "next/link";
import { HealthCheck } from "@/components/HealthCheck";
import { JsonLd } from "@/components/JsonLd";
import { Emph, GlancePanel, PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.healthCheck);

export default function HealthCheckPage() {
  return (
    <>
      <JsonLd
        variant="breadcrumb"
        title={pageMetadata.healthCheck.title}
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Customer Ops Health Check", path: "/health-check" }]}
      />
      <PageHero
        eyebrow="Free self-assessment"
        title={<>Customer Ops <Emph>Health Check</Emph></>}
        lede={
          <p>
            Ten statements about how your onboarding, support, SOPs, CRM and handoffs run today. Answer honestly; it takes about three minutes,
            and your answers stay in your browser.
          </p>
        }
        aside={
          <GlancePanel
            label="What you get"
            numbered={false}
            items={[
              { title: "A score out of 20", body: "How much of the customer operation runs on systems versus memory" },
              { title: "Your weakest area", body: "Out of onboarding, support, SOPs, CRM, and ownership" },
              { title: "The next step for it", body: "Which fix or service fits, and when the audit makes sense" },
            ]}
            footer={
              <p className="type-fine text-lavender">
                Built from the checklist the <Link href="/operations-audit" className="font-semibold text-cloud underline decoration-coral decoration-2 underline-offset-4">Operations Audit</Link> starts with.
              </p>
            }
          />
        }
      />
      <section className="section">
        <div className="container-shell max-w-4xl">
          <HealthCheck />
        </div>
      </section>
    </>
  );
}
