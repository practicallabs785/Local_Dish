"use client";

import { useEffect } from "react";
import { formatGhs } from "@/lib/menuData";
import { siteConfig, whatsappOrderUrl } from "@/lib/siteConfig";
import { useCart } from "@/components/providers/CartProvider";

export function CartDrawer() {
  const {
    lines,
    subtotalGhs,
    setQty,
    removeLine,
    drawerOpen,
    setDrawerOpen,
  } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const checkoutHref =
    lines.length === 0
      ? whatsappOrderUrl(`Hello ${siteConfig.brandName}! I'd like to place an order.`)
      : whatsappOrderUrl(
          [
            `Hello ${siteConfig.brandName}! I'd like to order:`,
            "",
            ...lines.map(
              (l) => `• ${l.qty}× ${l.name} (${formatGhs(l.priceGhs)} each)`,
            ),
            "",
            `Estimated total: ${formatGhs(subtotalGhs)}`,
          ].join("\n"),
        );

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          drawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-300 ease-out ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!drawerOpen}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-cream-dark px-5 py-4">
          <h2 className="font-display text-xl font-semibold text-brand-brown">
            Your order
          </h2>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-full p-2 text-muted transition hover:bg-cream-dark hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            aria-label="Close cart"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="text-sm text-muted">
              Your cart is empty. Add something delicious from the menu.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {lines.map((line) => (
                <li
                  key={line.id}
                  className="flex gap-3 rounded-2xl border border-cream-dark bg-cream/50 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-ink">{line.name}</p>
                    <p className="text-sm text-muted">
                      {formatGhs(line.priceGhs)} each
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-cream-dark text-lg leading-none transition hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                        onClick={() => setQty(line.id, line.qty - 1)}
                        aria-label={`Decrease ${line.name}`}
                      >
                        −
                      </button>
                      <span className="min-w-[1.5rem] text-center text-sm font-medium">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-cream-dark text-lg leading-none transition hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                        onClick={() => setQty(line.id, line.qty + 1)}
                        aria-label={`Increase ${line.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <p className="text-sm font-semibold text-brand-brown">
                      {formatGhs(line.priceGhs * line.qty)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeLine(line.id)}
                      className="text-xs font-medium text-brand-orange transition hover:text-brand-orange-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-cream-dark bg-cream/40 px-5 py-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span className="text-lg font-semibold text-brand-brown">
              {formatGhs(subtotalGhs)}
            </span>
          </div>
          <a
            href={checkoutHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-whatsapp-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
          >
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Checkout on WhatsApp
          </a>
        </div>
      </aside>
    </>
  );
}
