const highlights = [
  {
    title: "Fresh ingredients",
    body: "We prep in small batches so every plate tastes just-cooked.",
  },
  {
    title: "Fast delivery",
    body: "Hot meals routed to you quickly across Accra and nearby areas.",
  },
  {
    title: "Affordable prices",
    body: "Home-style portions that keep weekday lunches and family dinners easy.",
  },
] as const;

export function About() {
  return (
    <section id="about" className="scroll-mt-8 bg-cream py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-brown sm:text-4xl">
            Made like home, served like a pro
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Order It is a local food vendor dedicated to serving authentic,
            home-style meals with speed and consistency. We bring the taste of
            tradition to your doorstep.
          </p>
        </div>
        <ul className="flex flex-col gap-4">
          {highlights.map((h) => (
            <li
              key={h.title}
              className="rounded-2xl border border-cream-dark bg-paper p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-display text-lg font-semibold text-brand-brown">
                {h.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{h.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
