import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "./links";

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`kq-nav fixed inset-x-0 top-0 z-50 ${scrolled || open ? "is-scrolled" : ""}`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#top" aria-label="KINETIQ home" data-testid="nav-logo-link" className="flex items-center">
          <img
            src="/assets/kinetiq-logo.png"
            alt="KINETIQ"
            className="h-10 w-auto md:h-11"
            data-testid="nav-logo"
          />
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link" data-testid={`nav-link-${l.label.toLowerCase()}`}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="kq-btn kq-btn-primary px-6 py-2.5 text-xs uppercase"
            style={{ letterSpacing: "0.18em" }}
            data-testid="nav-book-consultation-btn"
          >
            Book Consultation
          </a>
        </nav>

        <button
          className="flex h-11 w-11 items-center justify-center text-[#EDEFF2] md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          className="kq-glass mx-4 mb-4 flex flex-col gap-1 rounded-2xl p-6 md:hidden"
          aria-label="Mobile"
          data-testid="nav-mobile-menu"
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="nav-link py-3 text-sm"
              data-testid={`nav-mobile-link-${l.label.toLowerCase()}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="kq-btn kq-btn-primary mt-4 px-6 py-3.5 text-xs uppercase"
            style={{ letterSpacing: "0.18em" }}
            data-testid="nav-mobile-book-btn"
          >
            Book Consultation
          </a>
        </nav>
      )}
    </header>
  );
};
