import Dashboard from "../pages/Dashboard";

// Placeholder pages — replace with real pages later
function PlaceholderPage({ name }) {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-3 text-center">
      <span className="text-5xl">🚧</span>

      <p className="font-['Syne'] text-sm text-[var(--text-secondary)] sm:text-base">
        {name} — Coming soon
      </p>
    </div>
  );
}

// Maps page IDs to components (no react-router needed yet)
export default function AppRoutes({ activePage }) {
  const routes = {
    dashboard: <Dashboard />,
    projects: <PlaceholderPage name="Projects" />,
    clients: <PlaceholderPage name="Clients" />,
    tasks: <PlaceholderPage name="Tasks" />,
    reports: <PlaceholderPage name="Reports" />,
    settings: <PlaceholderPage name="Settings" />,
  };

  return routes[activePage] || <Dashboard />;
}