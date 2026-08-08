import { useState } from "react";
import { Reveal } from "./Reveal";
import { WHATSAPP_URL } from "./links";

// FRONTEND-ONLY demo form (MOCKED) — no backend. Submission shows a
// confirmation state locally and does not transmit data anywhere.
export const Consultation = () => {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-16 md:py-28"
      style={{
        background:
          "radial-gradient(65% 60% at 22% 30%, rgba(18,59,99,0.26), transparent 72%), #05070B",
      }}
      data-testid="consultation-section"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="metallic-edge">
            <div
              className="kq-glass grid gap-14 rounded-[1.2rem] p-9 md:p-14 lg:grid-cols-2 lg:gap-20 lg:p-20"
              data-testid="consultation-panel"
            >
              <div>
                <p className="kq-kicker mb-8" data-testid="consultation-label">
                  07 — Start Here
                </p>
                <h2
                  className="font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
                  data-testid="consultation-headline"
                >
                  YOUR FIRST SESSION
                  <br />
                  IS A CONVERSATION.
                </h2>
                <p className="mt-7 max-w-md text-base leading-relaxed text-[#EDEFF2]/65" data-testid="consultation-body">
                  Book a private consultation — no obligation, no sales pitch.
                </p>
              </div>

              <div id="consultation-form">
                {sent ? (
                  <div
                    className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-xl border border-[#2FA9E0]/25 bg-[#0C1118]/50 p-10 text-center"
                    data-testid="consultation-success"
                  >
                    <span className="mb-6 block h-px w-12 bg-[#2FA9E0]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-semibold">REQUEST RECEIVED.</h3>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#EDEFF2]/55">
                      Thank you — this demo form is visual only. Connect a booking or email service to receive real enquiries.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="flex flex-col gap-4" data-testid="consultation-form">
                    <label className="sr-only" htmlFor="cf-name">Name</label>
                    <input id="cf-name" className="kq-field" type="text" placeholder="Name" required data-testid="form-name-input" />
                    <label className="sr-only" htmlFor="cf-email">Email</label>
                    <input id="cf-email" className="kq-field" type="email" placeholder="Email" required data-testid="form-email-input" />
                    <label className="sr-only" htmlFor="cf-phone">Phone</label>
                    <input id="cf-phone" className="kq-field" type="tel" placeholder="Phone" data-testid="form-phone-input" />
                    <label className="sr-only" htmlFor="cf-interest">Training interest</label>
                    <select id="cf-interest" className="kq-field" defaultValue="" required data-testid="form-interest-select">
                      <option value="" disabled>
                        Training Interest
                      </option>
                      <option value="strength">Strength</option>
                      <option value="conditioning">Conditioning</option>
                      <option value="boxing">Boxing</option>
                      <option value="physique">Physique</option>
                      <option value="unsure">Not sure yet</option>
                    </select>
                    <button
                      type="submit"
                      className="kq-btn kq-btn-primary mt-2 px-8 py-4 text-xs uppercase"
                      style={{ letterSpacing: "0.18em" }}
                      data-testid="form-submit-btn"
                    >
                      Request Consultation
                    </button>
                  </form>
                )}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#consultation-form"
                    className="kq-btn kq-btn-primary flex-1 px-6 py-3.5 text-[11px] uppercase"
                    style={{ letterSpacing: "0.16em" }}
                    data-testid="consultation-book-btn"
                  >
                    Book a Private Consultation
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kq-btn kq-btn-ghost flex-1 px-6 py-3.5 text-[11px] uppercase"
                    style={{ letterSpacing: "0.16em" }}
                    data-testid="consultation-whatsapp-btn"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
