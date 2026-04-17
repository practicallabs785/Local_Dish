const steps = [
  {
    step: "1",
    title: "Choose your meal",
    body: "Browse rice plates, soups, grills, and sides — everything is cooked to order.",
  },
  {
    step: "2",
    title: "Place your order",
    body: "Add to cart and send your list on WhatsApp. We confirm timing and address.",
  },
  {
    step: "3",
    title: "Get it delivered fast",
    body: "Your food leaves our kitchen sealed, labelled, and routed to you while it is hot.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-8 bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-brown sm:text-4xl">
          How it works
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.step} className="relative flex gap-4">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-orange text-lg font-bold text-white shadow-md"
                aria-hidden
              >
                {s.step}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-brand-brown">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
