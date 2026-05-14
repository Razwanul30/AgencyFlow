import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useTheme } from "../context/ThemeContext";

export default function DashboardLayout({
  children,
  activePage,
  onNavigate,
}) {
  const [collapsed, setCollapsed] = useState(false);

  // Mobile sidebar state
  const [mobileOpen, setMobileOpen] = useState(false);

  const { theme } = useTheme();

const light = {
  "--bg": "#f8fafc",
  "--sidebar-bg": "#ffffff",
  "--navbar-bg": "rgba(255,255,255,0.8)",
  "--card-bg": "#ffffff",

  "--text-primary": "#0f172a",
  "--text-secondary": "#64748b",

  "--border": "#e2e8f0",
  "--hover-bg": "#f1f5f9",

  "--accent": "#4f46e5",
  "--accent-light": "#eef2ff",

  "--shadow":
    "0 4px 20px rgba(15, 23, 42, 0.06)",
};

const dark = {
  "--bg": "#0f172a",
  "--sidebar-bg": "#111827",
  "--navbar-bg": "rgba(17,24,39,0.75)",
  "--card-bg": "#1e293b",

  "--text-primary": "#f8fafc",
  "--text-secondary": "#94a3b8",

  "--border": "#1e293b",
  "--hover-bg": "#1e293b",

  "--accent": "#6366f1",
  "--accent-light": "#312e81",

  "--shadow":
    "0 4px 20px rgba(0,0,0,0.35)",
};

  const vars = theme === "dark" ? dark : light;

  return (
    <div
      className="flex min-h-screen bg-[var(--bg)] font-['Inter']"
      style={vars}
    >
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          activePage={activePage}
          onMenuToggle={() => setMobileOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-7 md:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}