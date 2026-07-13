import Link from "next/link";

export function MobileCTABar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-cream/95 px-4 pt-3 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <Link href="/contact" className="button button-primary w-full">
        Book a call
      </Link>
    </div>
  );
}
