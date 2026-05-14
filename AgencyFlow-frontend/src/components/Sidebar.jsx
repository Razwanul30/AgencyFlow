import { navItems } from "../assets/data/stats";

export default function Sidebar({
  activePage,
  onNavigate,
  collapsed,
  onToggle,
  mobileOpen,
  onClose,
}) {
  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 min-h-screen flex-shrink-0 overflow-hidden
          border-r border-[var(--border)] bg-[var(--sidebar-bg)]
          transition-all duration-300

          ${collapsed ? "w-16" : "w-[220px]"}

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }

          md:static
        `}
      >
        {/* Logo */}
        <div
          className={`flex items-center gap-2.5 border-b border-[var(--border)] ${
            collapsed
              ? "justify-center px-0 py-5"
              : "justify-start px-5 py-5"
          }`}
        >
          <div className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-[8px] bg-[var(--accent)] text-[14px] font-bold text-white">
            D
          </div>

          {!collapsed && (
            <span className="whitespace-nowrap font-['Syne'] text-[16px] font-bold text-[var(--text-primary)]">
              Dashify
            </span>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-2 py-3">
          {navItems.map((item) => {
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onClose?.();
                }}
                title={collapsed ? item.label : ""}
                className={`mb-[2px] flex w-full items-center rounded-[8px] text-[14px] transition-all duration-150 ${
                  collapsed
                    ? "justify-center px-0 py-2.5"
                    : "justify-start gap-2.5 px-3 py-2.5"
                } ${
                  isActive
                    ? "bg-[var(--accent)] font-semibold text-white"
                    : "bg-transparent font-normal text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]"
                }`}
              >
                <NavIcon name={item.icon} size={18} />

                {!collapsed && (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <button
          onClick={onToggle}
          className="m-3 hidden items-center justify-center rounded-[8px] border border-[var(--border)] bg-transparent px-3 py-2.5 text-[13px] text-[var(--text-secondary)] transition hover:bg-[var(--hover-bg)] md:flex"
        >
          {collapsed ? "→" : "← Collapse"}
        </button>
      </aside>
    </>
  );
}

function NavIcon({ name, size = 18 }) {
  const icons = {
    home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
    folder:
      "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z",
    users:
      "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75 M9 7a4 4 0 100 8 4 4 0 000-8z",
    "check-square":
      "M9 11l3 3L22 4 M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
    "bar-chart-2": "M18 20V10 M12 20V4 M6 20v-6",
    settings:
      "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
    clock: "M12 2a10 10 0 100 20A10 10 0 0012 2z M12 6v6l4 2",
    "check-circle":
      "M22 11.08V12a10 10 0 11-5.93-9.14 M22 4L12 14.01l-3-3",
  };

  const d = icons[name] || icons.home;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-shrink-0"
    >
      {d.split(" M").map((part, i) => (
        <path key={i} d={(i === 0 ? "" : "M") + part} />
      ))}
    </svg>
  );
}