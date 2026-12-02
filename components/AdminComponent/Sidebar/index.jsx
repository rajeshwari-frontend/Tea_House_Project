import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiLogOut, FiShoppingBag, FiX } from "react-icons/fi";
import { HiOutlineUsers } from "react-icons/hi";
import { IoSettingsOutline } from "react-icons/io5";
import { LuCoffee } from "react-icons/lu";
import { MdDashboard, MdGridView, MdOutlineMail } from "react-icons/md";
import { GiTeapot } from "react-icons/gi";

const menuItems = [
  { title: "Dashboard", path: "/admin", icon: MdDashboard },
  { title: "Orders", path: "/admin/orders", icon: FiShoppingBag },
  { title: "Menu Items", path: "/admin/menu-items", icon: LuCoffee },
  { title: "Categories", path: "/admin/categories", icon: MdGridView },
  { title: "Messages", path: "/admin/messages", icon: MdOutlineMail },
  { title: "Subscribers", path: "/admin/subscribers", icon: HiOutlineUsers },
  { title: "Settings", path: "/admin/settings", icon: IoSettingsOutline },
];

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-56 flex-col justify-between border-r border-white/10 bg-tea-black transition-transform duration-300 md:translate-x-0 ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Link href="/admin" className="flex items-center gap-3">
            <GiTeapot aria-hidden="true" className="text-3xl text-tea-orange" />
            <span>
              <span className="block font-serif text-lg font-semibold text-tea-cream">Tea House</span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-tea-orange">Admin panel</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setIsSidebarOpen(false)}
            className="rounded-md p-2 text-[#bdb4a7] hover:bg-white/5 hover:text-white md:hidden"
          >
            <FiX aria-hidden="true" className="text-xl" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="space-y-1 px-3 py-5">
          {menuItems.map(({ title, path, icon: Icon }) => {
            const isActive = pathname === path;

            return (
              <Link
                key={path}
                href={path}
                onClick={() => setIsSidebarOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-tea-orange/15 text-tea-orange-light"
                    : "text-[#c8c0b5] hover:bg-white/5 hover:text-[#f4eee5]"
                }`}
              >
                <Icon aria-hidden="true" className="text-lg" />
                {title}
              </Link>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        className="flex items-center gap-3 border-t border-white/10 px-6 py-5 text-sm text-tea-muted transition hover:text-tea-orange-light"
      >
        <FiLogOut aria-hidden="true" className="text-lg" />
        Logout
      </button>
    </aside>
  );
}
