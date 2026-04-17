import { siteConfig, whatsappOrderUrl } from "@/lib/siteConfig";

export function Contact() {
  const waHref = whatsappOrderUrl(
    `Hello ${siteConfig.brandName}! I'd like to get in touch about an order.`,
  );

  return (
    <section id="contact" className="scroll-mt-8 bg-brand-brown py-16 text-paper sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Contact & hours
        </h2>
        <p className="mt-3 max-w-2xl text-cream/90">
          Call, email, or WhatsApp — we respond fastest on WhatsApp during service hours.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-paper/15 bg-paper/5 p-6 backdrop-blur">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cream/70">
                Phone
              </p>
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="mt-1 inline-block text-lg font-semibold text-paper underline-offset-4 transition hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cream/70">
                Email
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 inline-block font-medium text-cream/95 underline-offset-4 transition hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cream/70">
                Location
              </p>
              <p className="mt-1 text-cream/95">{siteConfig.location}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cream/70">
                Opening hours
              </p>
              <p className="mt-1 text-cream/95">{siteConfig.hours}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-paper/15 bg-paper/5 p-6 backdrop-blur">
            <p className="text-sm leading-relaxed text-cream/90">
              Ready to order? Send your cart on WhatsApp and we will confirm your total,
              delivery window, and payment options.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-whatsapp px-5 py-4 text-center text-base font-bold text-white shadow-lg transition hover:bg-whatsapp-hover focus:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40"
            >
              <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
