const reviews = [
  {
    quote:
      "Banku arrived still steaming and the pepper was perfect. My go-to when I do not want to cook.",
    name: "Ama K.",
    role: "Labone",
  },
  {
    quote:
      "We ordered for the office twice this week. Portions are honest and nobody had to chase a rider.",
    name: "Kwesi M.",
    role: "Product lead",
  },
  {
    quote:
      "Jollof tastes like a family pot, not a restaurant shortcut. Delivery was under 35 minutes.",
    name: "Yaa T.",
    role: "Madina",
  },
  {
    quote:
      "Catering for my mum’s birthday was seamless. Guests kept asking who cooked.",
    name: "Jojo E.",
    role: "Spintex",
  },
] as const;

function Stars() {
  return (
    <span className="flex gap-0.5 text-brand-orange" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.8.8-4.2 4.1 1 5.7L10 14.9 4.8 17.4l1-5.7-4.2-4.1 5.8-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-8 bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-brown sm:text-4xl">
          Loved around Accra
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Real feedback from neighbours who order often — we read every message.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <li
              key={r.name}
              className="rounded-2xl border border-cream-dark bg-paper p-6 shadow-sm transition hover:shadow-md"
            >
              <Stars />
              <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                “{r.quote}”
              </p>
              <p className="mt-4 text-sm font-semibold text-brand-brown">{r.name}</p>
              <p className="text-xs text-muted">{r.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
