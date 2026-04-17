const services = [
  {
    title: "Takeaway orders",
    body: "Swing by, grab your bag, and head out — packed to stay hot on the ride home.",
  },
  {
    title: "Delivery service",
    body: "Track-friendly handoffs across Accra so lunch meetings still start on time.",
  },
  {
    title: "Event catering",
    body: "Buffet-style spreads and plated options for birthdays, naming ceremonies, and more.",
  },
  {
    title: "Corporate meal plans",
    body: "Repeatable weekly menus for teams who want variety without the admin headache.",
  },
] as const;

export function Services() {
  return (
    <section id="services" className="scroll-mt-8 bg-cream-dark/40 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-brown sm:text-4xl">
          Services
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          From a quick solo lunch to a full guest list, we keep portions steady and
          flavours bold.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li
              key={s.title}
              className="rounded-2xl border border-cream-dark bg-paper p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-display text-lg font-semibold text-brand-brown">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
