# Dashify — React Dashboard

A clean, production-ready React dashboard with a collapsible sidebar, dark/light mode, and fake data for frontend-only development. Backend integration can be added later by updating the `services/` layer.

---

## Folder Structure

```
src/
├── components/
│   ├── Sidebar.jsx       # Collapsible nav sidebar
│   └── Navbar.jsx        # Top bar with theme toggle & avatar
├── pages/
│   └── Dashboard.jsx     # Main dashboard with stats + projects table
├── layouts/
│   └── DashboardLayout.jsx  # Wraps all pages with Sidebar + Navbar
├── routes/
│   └── AppRoutes.jsx     # Maps page IDs to page components
├── context/
│   └── ThemeContext.jsx  # Global dark/light theme state
├── hooks/
│   └── (useTheme lives in ThemeContext for now)
├── assets/
│   └── (images, icons, logo)
|   ├── data/
|        └── stats.js # Fake data for frontend testing
│            
└── App.jsx               # Root — wires everything together
```

---

## Getting Started

### 1. Create the project

```bash
npm create vite@latest my-dashboard -- --template react
cd my-dashboard
npm install
```

### 2. Copy the files

Drop all the provided files into `src/` following the folder structure above.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## How It Works

### Data flow

```
data/stats.js  →  pages/Dashboard.jsx
                        ↓
              layouts/DashboardLayout.jsx
              (wraps page with Sidebar + Navbar)
                        ↓
              routes/AppRoutes.jsx
              (decides which page to show)
                        ↓
              context/ThemeContext.jsx
              (theme available everywhere via useTheme())
```

### Navigation

Navigation is handled without React Router for now. `AppRoutes.jsx` maps a string ID (like `"dashboard"`, `"projects"`) to the matching page component. When you're ready to add React Router, replace `AppRoutes.jsx` with proper `<Route>` definitions.

### Theme

The `ThemeProvider` wraps the whole app in `App.jsx`. Any component can access the current theme and toggle it with:

```js
import { useTheme } from "../context/ThemeContext";

const { theme, toggleTheme } = useTheme();
```

---

## Adding a New Page

**Step 1** — Create the page file:
```
src/pages/Projects.jsx
```

**Step 2** — Add the route in `AppRoutes.jsx`:
```js
import Projects from "../pages/Projects";

const routes = {
  dashboard: <Dashboard />,
  projects:  <Projects />,   // ← add this
  ...
};
```

**Step 3** — Add a nav item in `data/stats.js`:
```js
export const navItems = [
  ...
  { id: "projects", label: "Projects", icon: "folder" },
];
```

That's it — the sidebar picks it up automatically.

---

## Connecting a Backend Later

All API calls will live in `src/services/`. The pages currently import from `data/stats.js`. When your backend is ready:

1. Write the fetch logic in `services/projectService.js`:
```js
export async function getProjects() {
  const res = await fetch("/api/projects");
  return res.json();
}
```

2. Update the page to call the service instead of importing fake data:
```js
// Before
import { recentProjects } from "../data/stats";

// After
import { getProjects } from "../services/projectService";
```

No other files need to change.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Dev server & bundler |
| CSS-in-JS (inline styles) | Styling with CSS variables |
| Google Fonts | Syne (headings) + DM Sans (body) |

No external UI libraries used — everything is built from scratch.

---

## Pages Status

| Page | Status |
|---|---|
| Dashboard | ✅ Done |
| Projects | 🚧 Placeholder |
| Clients | 🚧 Placeholder |
| Tasks | 🚧 Placeholder |
| Reports | 🚧 Placeholder |
| Settings | 🚧 Placeholder |
