"use client";

import { useState } from "react";
import MenuItemCard from "@/components/CustomerComponent/MenuItemCard";
import SectionHeading from "@/components/CustomerComponent/SectionHeading";

const menuItems = [
  { id: 1, name: "Masala Tea", price: 40 },
  { id: 2, name: "Ginger Tea", price: 45 },
  { id: 3, name: "Green Tea", price: 50 },
  { id: 4, name: "Lemon Tea", price: 35 },
  { id: 5, name: "Herbal Tea", price: 60 },
];

export default function Menu() {
  const [orderedItem, setOrderedItem] = useState(null);

  return (
    <section id="menu" className="bg-tea-black px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="From our tea bar"
          title="Find your favorite."
          description="Freshly brewed with quality leaves, warming spices, and plenty of care."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {menuItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              isOrdered={orderedItem === item.id}
              onOrder={setOrderedItem}
            />
          ))}
        </div>

        {orderedItem !== null && (
          <p role="status" className="mt-6 text-center text-sm text-emerald-300">
            Added to your order. We’ll have it brewing soon.
          </p>
        )}
      </div>
    </section>
  );
}
