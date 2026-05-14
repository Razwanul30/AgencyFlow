import { useTheme } from "../context/ThemeContext";

export default function Navbar({
  activePage,
  onMenuToggle,
}) {
  const { theme, toggleTheme } = useTheme();

  const pageTitle = {
    dashboard: "Dashboard",
    projects: "Projects",
    clients: "Clients",
    tasks: "Tasks",
    reports: "Reports",
    settings: "Settings",
  };

  return (
    <header className="sticky top-0 z-40 flex h-[60px] items-center justify-between border-b border-[var(--border)] bg-[var(--navbar-bg)] px-4 md:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          onClick={onMenuToggle}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] md:hidden"
        >
          ☰
        </button>

        <h1 className="m-0 font-['Syne'] text-base font-semibold text-[var(--text-primary)] md:text-[18px]">
          {pageTitle[activePage] || "Dashboard"}
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition hover:bg-[var(--hover-bg)] md:px-3 md:py-[7px] md:text-[13px]"
        >
          {theme === "light" ? "🌙" : "☀️"}

          <span className="hidden sm:block">
            {theme === "light" ? "Dark" : "Light"}
          </span>
        </button>

        {/* Notification bell */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition hover:bg-[var(--hover-bg)]">
          🔔

          <span className="absolute right-[6px] top-[6px] h-2 w-2 rounded-full bg-[var(--accent)]" />
        </button>

        {/* Avatar */}
        <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-white md:text-[13px]">
          AR
        </div>
      </div>
    </header>
  );
}