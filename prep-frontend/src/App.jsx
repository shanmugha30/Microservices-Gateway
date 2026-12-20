import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import QuestionsPage from "./pages/QuestionsPage";
import CreateQuestionPage from "./pages/CreateQuestionPage";
import NotesPage from "./pages/NotesPage";
import EditNotePage from "./pages/EditNotePage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./routes/ProtectedRoute";

function getOAuthToken(location) {
  const query = new URLSearchParams(location.search);
  const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
  return (
    query.get("token") ||
    query.get("jwt") ||
    query.get("access_token") ||
    hash.get("token") ||
    hash.get("jwt") ||
    hash.get("access_token")
  );
}

function OAuthTokenHandler() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = getOAuthToken(location);
    if (!token) return;

    localStorage.setItem("token", token.replace(/^Bearer\s+/i, ""));
    const destination = localStorage.getItem("postLoginRedirect") || "/dashboard";
    localStorage.removeItem("postLoginRedirect");
    window.history.replaceState(window.history.state, "", location.pathname);
    navigate(destination, { replace: true });
  }, [location, navigate]);

  return null;
}

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <div className="mx-auto flex max-w-[1440px]">
        <Sidebar open={sidebarOpen} onNavigate={closeSidebar} />
        <main className="min-w-0 flex-1 px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function LoginRoute() {
  return localStorage.getItem("token") ? <Navigate to="/dashboard" replace /> : <LoginPage />;
}

function AppRoutes() {
  return (
    <>
      <OAuthTokenHandler />
      <Routes>
        <Route path="/" element={<LoginRoute />} />
        <Route path="/login" element={<LoginRoute />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/topics/:topicId/questions" element={<QuestionsPage />} />
            <Route path="/topics/:topicId/questions/new" element={<CreateQuestionPage />} />
            <Route path="/topics/:topicId/notes" element={<NotesPage />} />
            <Route path="/topics/:topicId/notes/edit" element={<EditNotePage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to={localStorage.getItem("token") ? "/dashboard" : "/"} replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppRoutes />
    </BrowserRouter>
  );
}
