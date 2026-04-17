"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  formatGhs,
  menuCategories,
  menuItems,
  type MenuCategoryId,
} from "@/lib/menuData";
import { useCart } from "@/components/providers/CartProvider";

export function MenuSection() {
  const [active, setActive] = useState<MenuCategoryId>("rice");
  const { addItem } = useCart();

  const filtered = useMemo(
    () => menuItems.filter((i) => i.category === active),
    [active],
  );

  return (
    <section id="menu" className="scroll-mt-8 bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-brown sm:text-4xl">
            Menu
          </h2>
          <p className="mt-3 text-muted">
            Tap a category, pick a plate, and we will prep it fresh for pickup or
            delivery.
          </p>
        </div>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuCategories.map((cat) => {
            const selected = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 ${
                  selected
                    ? "bg-brand-brown text-paper shadow-md"
                    : "bg-cream text-brand-brown hover:bg-cream-dark"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-cream-dark bg-cream/40 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold text-brand-brown">
                  {item.name}
                </h3>
                <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-base font-bold text-ink">
                    {formatGhs(item.priceGhs)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addItem(item)}
                    className="rounded-xl bg-brand-orange px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-orange-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                  >
                    Order
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
