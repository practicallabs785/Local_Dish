import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[min(100svh,52rem)] items-center overflow-hidden"
    >
      <Image
        src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1920&q=80"
        alt="Colourful spread of African-inspired dishes"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-brown/95 via-brand-brown/80 to-brand-brown/40"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
        <p className="mb-3 inline-flex rounded-full bg-paper/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cream backdrop-blur">
          Accra · Fresh daily
        </p>
        <h1 className="font-display max-w-xl text-4xl font-semibold leading-tight tracking-tight text-paper sm:text-5xl lg:text-6xl">
          Local Taste. Delivered Fast.
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/90 sm:text-lg">
          Fresh, delicious local dishes made daily and delivered to your doorstep.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="#menu"
            className="inline-flex items-center justify-center rounded-2xl bg-brand-orange px-6 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-brand-orange/25 transition hover:-translate-y-0.5 hover:bg-brand-orange-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-brown"
          >
            Order now
          </Link>
          <Link
            href="#menu"
            className="inline-flex items-center justify-center rounded-2xl border border-cream/40 bg-paper/10 px-6 py-3.5 text-center text-sm font-semibold text-paper backdrop-blur transition hover:bg-paper/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-brown"
          >
            View menu
          </Link>
        </div>
      </div>
    </section>
  );
}
