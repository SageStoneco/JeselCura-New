import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { brand } from "../../data/assets";
import { navLinks } from "../../data/site";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../ui/sheet";
import { cn } from "../ui/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border bg-[var(--background)]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--background)]/70"
          : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-7xl items-center justify-between px-6 transition-all duration-300 md:px-10",
          scrolled ? "h-18" : "h-24",
        )}
      >
        <Link to="/" className="flex items-center gap-2" aria-label="Jesel Cura — home">
          <img
            src={brand.wordmarkHorizontal}
            alt="Jesel Cura logo"
            width={340}
            height={64}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className={cn("w-auto max-w-[300px] rounded-md bg-[var(--cream)] px-2.5 py-1.5 object-contain shadow-md ring-1 ring-[var(--gold)]/35 transition-all duration-300 sm:max-w-[340px]", scrolled ? "h-12" : "h-16")}
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative text-sm tracking-wide text-foreground/75 transition-colors hover:text-foreground",
                  "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-[var(--gold)] after:transition-all after:duration-300 hover:after:w-full",
                  isActive && "text-foreground after:w-full",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden rounded-full px-5 transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            <Link to="/contact">Book a Call</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-card">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-full flex-col">
                <img src={brand.monogram} alt="Jesel Cura monogram logo" width={80} height={80} loading="lazy" decoding="async" className="mt-2 mb-8 h-20 w-20 rounded-md bg-[var(--cream)] p-2 object-contain shadow-md ring-1 ring-[var(--gold)]/35" />
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === "/"}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "rounded-lg px-3 py-3 text-lg text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground",
                          isActive && "bg-secondary text-foreground",
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </nav>
                <Button asChild className="mt-6 w-full rounded-full">
                  <Link to="/contact" onClick={() => setOpen(false)}>
                    Book a Call
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
