"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/AdminComponent/Sidebar";
import DashboardNavbar from "@/components/AdminComponent/Dashboard/Navbar";
import LoginForm from "@/components/login";

export default function AdminLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();
  const isDashboardPage = pathname === "/admin";

  if (!isLoggedIn) {
    return <LoginForm onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <main className="dashboard-layout bg-tea-deep text-tea-cream">
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <div className="dashboard-content">
        {isDashboardPage ? (
          <DashboardNavbar
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />
        ) : (
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isSidebarOpen}
            onClick={() => setIsSidebarOpen(true)}
            className="mb-3 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-tea-panel text-xl text-tea-orange-light md:hidden"
          >
            ☰
          </button>
        )}

        {children}
      </div>
    </main>
  );
}
