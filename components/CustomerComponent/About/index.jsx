import Image from "next/image";
import Link from "next/link";

const reasons = [
  "Premium tea leaves, thoughtfully sourced",
  "Fresh ingredients in every brew",
  "A welcoming place to pause and connect",
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-tea-panel px-5 py-16 text-[#fff8ee] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <Image
            src="/image.png"
            alt="The warm and welcoming Tea House storefront"
            width={900}
            height={700}
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl shadow-black/30"
          />
          <p className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-[#11120f]/90 px-4 py-2 text-xs font-medium text-[#f4eee5] backdrop-blur sm:bottom-6 sm:left-6">
            Made with care in Chennai
          </p>
        </div>

        <div className="max-w-xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-tea-orange">
            Our story
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            A good cup makes room for a <span className="italic text-tea-orange-light">good day.</span>
          </h2>
          <p className="mt-5 text-base leading-8 text-tea-muted">
            Tea House is a cozy corner for freshly brewed tea and slower
            moments. We bring together quality leaves, familiar spices, and a
            little care in every cup.
          </p>

          <ul className="mt-7 space-y-4">
            {reasons.map((reason, index) => (
              <li key={reason} className="flex items-center gap-4 text-sm text-[#eee4d7]">
                <span className="font-serif text-sm text-[#d99a5b]">0{index + 1}</span>
                {reason}
              </li>
            ))}
          </ul>

          <Link
            href="/customer/menu"
            className="mt-8 inline-flex items-center gap-3 border-b border-[#d99a5b]/70 pb-1 text-sm font-semibold text-[#e6ad73] transition hover:text-[#f2c895]"
          >
            Find your favorite tea <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
