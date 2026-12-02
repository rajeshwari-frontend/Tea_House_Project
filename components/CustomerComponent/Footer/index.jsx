import Link from "next/link";
import { GiTeapot } from "react-icons/gi";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-tea-deep px-5 py-10 text-tea-cream sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <Link href="/customer" className="flex items-center gap-3">
          <GiTeapot aria-hidden="true" className="text-3xl text-tea-orange" />
          <span className="font-serif text-xl font-semibold">Tea House</span>
        </Link>
        <p className="text-sm text-[#aaa397]">Freshly brewed tea. Fresh moments.</p>
        <p className="text-xs text-[#817a70]">© {new Date().getFullYear()} Tea House</p>
      </div>
    </footer>
  );
}
