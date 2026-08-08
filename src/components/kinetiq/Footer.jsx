import { NAV_LINKS, WHATSAPP_URL, EMAIL } from "./links";

// ------------------------------------------------------------------
// PLACEHOLDER contact details — no real email, phone, address or
// social handles have been supplied. Replace before going live.
// ------------------------------------------------------------------
export const Footer = () => (
  <footer
    className="border-t border-[#EDEFF2]/6 pb-24 pt-14 md:pb-14"
    style={{ background: "#05070B" }}
    data-testid="site-footer"
  >
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <img
            src="/assets/kinetiq-logo.png"
            alt="KINETIQ"
            className="h-12 w-auto"
            loading="lazy"
            data-testid="footer-logo"
          />
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.38em] text-[#2FA9E0]" data-testid="footer-tagline">
            Power. Precision. Motion.
          </p>
        </div>

        <nav className="flex flex-col gap-4" aria-label="Footer">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link" data-testid={`footer-link-${l.label.toLowerCase()}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4 text-sm text-[#EDEFF2]/55" data-testid="footer-contact">
          <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-[#EDEFF2]" data-testid="footer-email-link">
            {EMAIL}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#EDEFF2]"
            data-testid="footer-whatsapp-link"
          >
            WhatsApp
          </a>
          <span data-testid="footer-location">UAE — location to be announced</span>
          <div className="mt-2 flex gap-6">
            {/* PLACEHOLDER social links — real handles to be supplied */}
            <a href="#top" className="nav-link" aria-label="Instagram (placeholder)" data-testid="footer-social-instagram">
              Instagram
            </a>
            <a href="#top" className="nav-link" aria-label="X (placeholder)" data-testid="footer-social-x">
              X
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-[#EDEFF2]/6 pt-8">
        <p className="text-xs tracking-[0.2em] text-[#EDEFF2]/35" data-testid="footer-copyright">
          © 2026 KINETIQ
        </p>
      </div>
    </div>
  </footer>
);
