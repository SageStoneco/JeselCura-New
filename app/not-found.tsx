import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section min-h-[70vh] bg-ivory">
      <div className="container-shell max-w-2xl text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="type-page-title mt-4">This page is not available</h1>
        <p className="type-body-lg mt-5 text-charcoal/72">
          The page may have moved, or the route may no longer be published.
        </p>
        <Link href="/" className="button button-primary mt-8">Return home</Link>
      </div>
    </section>
  );
}
