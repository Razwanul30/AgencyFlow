import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import DashboardLayout from "./layouts/DashboardLayout";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <ThemeProvider>
      <DashboardLayout activePage={activePage} onNavigate={setActivePage}>
        <AppRoutes activePage={activePage} />
      </DashboardLayout>
    </ThemeProvider>
  );
}
