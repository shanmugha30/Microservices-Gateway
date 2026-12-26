import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { AUTH_STATE_CHANGED_EVENT } from "../api/axiosConfig";
import Icon from "./Icons";

export default function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function signOut() {
    setLogoutError("");
    try {
      await api.post("/auth/logout");
      window.dispatchEvent(new Event(AUTH_STATE_CHANGED_EVENT));
      navigate("/", { replace: true });
    } catch (error) {
      setLogoutError(error.response?.data?.message || "Sign out failed. Please try again.");
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-7">
        <div className="flex items-center gap-3">
          <button
            className="icon-button lg:hidden"
            aria-label="Open navigation"
            onClick={onMenuClick}
            type="button"
          >
            <Icon name="menu" />
          </button>
          <Link className="flex items-center gap-2.5" to="/dashboard">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
              <Icon name="spark" size={21} />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-ink">prepwise</span>
          </Link>
        </div>
        <div className="relative">
          <button
            className="flex items-center gap-3 rounded-full p-1.5 pr-2 text-left transition hover:bg-slate-50"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Account options"
            type="button"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-brand">P</span>
            <span className="hidden text-sm font-semibold text-ink sm:block">My workspace</span>
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-12 w-44 rounded-xl border border-slate-100 bg-white p-1.5 shadow-lg">
              <button onClick={signOut} type="button" className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
                <Icon name="logout" size={16} /> Sign out
              </button>
              {logoutError && <p className="px-3 py-2 text-xs text-red-600" role="alert">{logoutError}</p>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
