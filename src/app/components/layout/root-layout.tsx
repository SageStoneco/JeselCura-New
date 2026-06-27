import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Header } from "./header";
import { Footer } from "./footer";
import { PersonJsonLd } from "../common/person-json-ld";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PersonJsonLd />
      <ScrollToTop />
      <PersonJsonLd />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
