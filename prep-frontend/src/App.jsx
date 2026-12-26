import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { AUTH_STATE_CHANGED_EVENT } from "./api/axiosConfig";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import QuestionsPage from "./pages/QuestionsPage";
import CreateQuestionPage from "./pages/CreateQuestionPage";
import NotesPage from "./pages/NotesPage";
import EditNotePage from "./pages/EditNotePage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./routes/ProtectedRoute";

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

function LoginRoute({ destination, sessionExpired }) {
  return destination && !sessionExpired
    ? <Navigate to={destination} replace />
    : <LoginPage />;
}

function AppRoutes() {
  const [sessionExpired, setSessionExpired] = useState(false);
  const [postLoginDestination] = useState(() => localStorage.getItem("postLoginRedirect"));

  useEffect(() => {
    localStorage.removeItem("token");
    if (postLoginDestination) localStorage.removeItem("postLoginRedirect");

    const markSessionExpired = () => setSessionExpired(true);
    window.addEventListener(AUTH_STATE_CHANGED_EVENT, markSessionExpired);

    return () => {
      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, markSessionExpired);
    };
  }, [postLoginDestination]);

  return (
    <>
      <Routes>
        <Route path="/" element={<LoginRoute destination={postLoginDestination} sessionExpired={sessionExpired} />} />
        <Route path="/login" element={<LoginRoute destination={postLoginDestination} sessionExpired={sessionExpired} />} />
        <Route element={<ProtectedRoute sessionExpired={sessionExpired} />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/topics/:topicId/questions" element={<QuestionsPage />} />
            <Route path="/topics/:topicId/questions/new" element={<CreateQuestionPage />} />
            <Route path="/topics/:topicId/notes" element={<NotesPage />} />
            <Route path="/topics/:topicId/notes/edit" element={<EditNotePage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to={sessionExpired ? "/" : "/dashboard"} replace />} />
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
