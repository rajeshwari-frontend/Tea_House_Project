"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GiTeapot } from "react-icons/gi";

const navigationLinks = [
  { label: "Home", href: "/customer" },
  { label: "About", href: "/customer/about" },
  { label: "Menu", href: "/customer/menu" },
  { label: "Contact", href: "/customer/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-tea-black/95 text-tea-cream shadow-lg shadow-black/10 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-y-3 px-5 py-3 sm:flex sm:justify-between sm:px-8 lg:px-12">
        <Link href="/customer" className="flex items-center gap-2.5">
          <GiTeapot aria-hidden="true" className="text-2xl text-tea-orange" />
          <span className="font-serif text-xl font-semibold tracking-wide text-tea-orange-light sm:text-2xl">
            Tea House
          </span>
        </Link>

        <nav aria-label="Main navigation" className="col-span-2 row-start-2 sm:col-auto sm:row-auto">
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 lg:gap-8">
            {navigationLinks.map(({ label, href }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`block border-b-2 px-2 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "border-tea-orange text-tea-orange-light"
                        : "border-transparent text-[#d3ccc1] hover:text-tea-orange-light"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href="/customer/menu"
          className="justify-self-end rounded-lg bg-tea-orange px-4 py-2.5 text-xs font-bold text-[#17140f] transition hover:bg-tea-orange-light sm:px-5 sm:text-sm"
        >
          Order now
        </Link>
      </div>
    </header>
  );
}
