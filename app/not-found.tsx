import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section min-h-[70vh] bg-ivory">
      <div className="container-shell max-w-2xl text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-4 text-5xl">This page is not available</h1>
        <p className="mt-5 text-lg leading-8 text-charcoal/70">
          The page may have moved, or the route may no longer be published.
        </p>
        <Link href="/" className="button button-primary mt-8">Return home</Link>
      </div>
    </section>
  );
}
