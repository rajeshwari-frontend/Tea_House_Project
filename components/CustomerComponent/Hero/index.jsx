import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-tea-black px-5 py-16 text-[#fff8ee] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="absolute -right-28 top-10 -z-10 h-80 w-80 rounded-full bg-tea-orange/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-tea-orange-light">
            A little warmth in every cup
          </p>
          <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Slow down.
            <span className="mt-2 block italic text-tea-orange-light">
              Sip something lovely.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-tea-muted sm:text-lg">
            Handcrafted tea, fresh ingredients, and the kind of moments you
            want to linger in.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/customer/menu"
              className="inline-flex items-center gap-3 rounded-lg bg-tea-orange px-6 py-3.5 text-sm font-bold text-[#17140f] transition hover:bg-tea-orange-light"
            >
              Explore our menu <span aria-hidden="true">→</span>
            </Link>
            <a
              href="#about"
              className="text-sm font-semibold text-[#eee4d7] transition hover:text-[#e6ad73]"
            >
              Discover our story <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-3 rounded-[2rem] border border-[#d99a5b]/20" />
          <img
            src="https://t4.ftcdn.net/jpg/20/48/96/31/360_F_2048963114_yXOAXhqFb5dHEKYzY3WQMJXLfLKjJqpM.jpg"
            alt="Freshly poured chai with warm spices"
            className="relative aspect-[4/3] w-full rounded-[1.5rem] object-cover shadow-2xl shadow-black/50"
          />
          <div className="absolute bottom-4 right-4 rounded-xl border border-black/5 bg-[#fff8ee] px-5 py-3 text-[#28231c] shadow-xl sm:right-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#986a43]">
              Freshly brewed
            </p>
            <p className="mt-1 font-serif text-lg">Every single day</p>
          </div>
        </div>
      </div>
    </section>
  );
}
