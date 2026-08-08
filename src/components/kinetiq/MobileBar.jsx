import { WHATSAPP_URL } from "./links";

export const MobileBar = () => (
  <div
    className="fixed inset-x-0 bottom-0 z-40 md:hidden"
    style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    data-testid="mobile-conversion-bar"
  >
    <div className="kq-glass mx-3 mb-3 grid grid-cols-2 gap-2 rounded-2xl p-2">
      <a
        href="#contact"
        className="kq-btn kq-btn-primary px-4 py-3.5 text-[11px] uppercase"
        style={{ letterSpacing: "0.14em" }}
        data-testid="mobile-bar-book-btn"
      >
        Book Consultation
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="kq-btn kq-btn-ghost px-4 py-3.5 text-[11px] uppercase"
        style={{ letterSpacing: "0.14em" }}
        data-testid="mobile-bar-whatsapp-btn"
      >
        WhatsApp
      </a>
    </div>
  </div>
);
