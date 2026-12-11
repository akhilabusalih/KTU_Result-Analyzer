import { createBrowserRouter, Outlet } from "react-router";
import { ThemeProvider } from "./context/ThemeContext";
import { NotificationProvider } from "./context/NotificationContext";
import { AuthProvider } from "./context/AuthContext";
import { MobileBlocker } from "./components/MobileBlocker";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Dashboard } from "./pages/Dashboard";
import { Landing } from "./pages/Landing";
import { ProjectOverview } from "./pages/ProjectOverview";
import { Auth } from "./pages/Auth";
import { Results } from "./pages/Results";
import { Analytics } from "./pages/Analytics";
import { StudentManagement } from "./pages/StudentManagement";
import { SubjectConfiguration } from "./pages/SubjectConfiguration";
import { ReportIssue } from "./pages/ReportIssue";
import { HelpAndSupport } from "./pages/HelpAndSupport";
import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";
import { ResultAnalyzer } from "./pages/ResultAnalyzer";
import { NotFound } from "./pages/NotFound";

/**
 * Root layout — lives *inside* React Router's rendering tree so that
 * ThemeProvider context is available to every route component.
 * Placing providers above <RouterProvider> in App.tsx does NOT work with
 * createBrowserRouter because RouterProvider renders into its own context.
 */
function RootLayout() {
  if (import.meta.env.VITE_GITHUB_PAGES === "true") {
    return <ProjectOverview />;
  }

  return (
    <AuthProvider>
      <ThemeProvider>
        <NotificationProvider>
          <MobileBlocker>
            <Outlet />
          </MobileBlocker>
        </NotificationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

function ProtectedLayout() {
  return (
    <ProtectedRoute>
      <Outlet />
    </ProtectedRoute>
  );
}

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      { path: "/", Component: Landing },
      { path: "/project", Component: ProjectOverview },
      { path: "/analyze", Component: ResultAnalyzer },
      { path: "/auth", Component: Auth },
      {
        Component: ProtectedLayout,
        children: [
          { path: "/dashboard", Component: Dashboard },
          { path: "/dashboard/results", Component: Results },
          { path: "/dashboard/analytics", Component: Analytics },
          { path: "/dashboard/students", Component: StudentManagement },
          { path: "/dashboard/subjects", Component: SubjectConfiguration },
          { path: "/dashboard/report-issue", Component: ReportIssue },
          { path: "/dashboard/help-support", Component: HelpAndSupport },
          { path: "/dashboard/profile", Component: Profile },
          { path: "/dashboard/settings", Component: Settings },
        ]
      },
      { path: "*", Component: NotFound },
    ],
  },
], { basename: import.meta.env.BASE_URL });