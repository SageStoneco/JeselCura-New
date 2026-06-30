import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { brand } from "../data/assets";
import { Button } from "../components/ui/button";
import { Container } from "../components/common/container";
import { useSeo } from "../lib/seo";

export function NotFound() {
  useSeo({
    title: "Page not found | Jesel Cura",
    description: "The page you're looking for doesn't exist or may have moved.",
    noindex: true,
  });
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <img src={brand.monogram} alt="Jesel Cura monogram logo" width={80} height={80} loading="lazy" decoding="async" className="mb-8 h-20 w-20 object-contain opacity-80" />
      <p className="eyebrow text-[var(--gold)]">404 — Page not found</p>
      <h1 className="mt-4 max-w-xl text-balance">This page seems to have wandered off-process.</h1>
      <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
        The page you're looking for doesn't exist or may have moved. Let's get you
        back to something useful.
      </p>
      <Button asChild size="lg" className="mt-8 rounded-full px-7">
        <Link to="/">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
      </Button>
    </Container>
  );
}
