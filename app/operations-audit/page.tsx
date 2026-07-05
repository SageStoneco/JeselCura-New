import ServiceLandingPage from "../[slug]/page";
import { pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.operationsAudit);

export default function OperationsAuditPage() {
  return <ServiceLandingPage params={Promise.resolve({ slug: "operations-audit" })} />;
}
