import { FiMenu, FiSearch } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";

export default function Navbar({ isSidebarOpen, setIsSidebarOpen }) {
  return (
    <header className="mb-6 flex items-center gap-3 rounded-xl border border-white/10 bg-tea-black p-3 sm:p-4">
      <button
        type="button"
        aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isSidebarOpen}
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xl text-tea-orange-light transition hover:bg-white/5 md:hidden"
      >
        <FiMenu aria-hidden="true" />
      </button>

      <label className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-white/10 bg-tea-panel px-3 py-2.5 text-[#aaa397] sm:max-w-md">
        <FiSearch aria-hidden="true" />
        <input
          type="search"
          placeholder="Search the dashboard"
          className="w-full bg-transparent text-sm text-[#f4eee5] outline-none placeholder:text-[#817a70]"
        />
      </label>

      <div className="ml-auto flex shrink-0 items-center gap-2 text-[#d99a5b] sm:gap-3">
        <FaRegUserCircle aria-hidden="true" className="text-2xl" />
        <span className="hidden text-sm font-medium text-[#f4eee5] sm:inline">Rajeshwari</span>
      </div>
    </header>
  );
}
