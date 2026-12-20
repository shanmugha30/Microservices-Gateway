import { useState } from "react";
import { useLocation } from "react-router-dom";
import { API_BASE_URL } from "../api/axiosConfig";
import Icon from "../components/Icons";

export default function LoginPage() {
  const [redirecting, setRedirecting] = useState(false);
  const location = useLocation();

  function signInWithGoogle() {
    const destination = location.state?.from?.pathname || "/dashboard";
    localStorage.setItem("postLoginRedirect", destination);
    setRedirecting(true);
    window.location.assign(`${API_BASE_URL}/oauth2/authorization/google`);
  }

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[#17182f] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-[30rem] w-[30rem] rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand"><Icon name="spark" size={22} /></span>
          <span className="text-xl font-extrabold tracking-tight">prepwise</span>
        </div>
        <div className="relative max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-violet-100">
            <Icon name="spark" size={15} /> YOUR INTERVIEW PREP SPACE
          </div>
          <h1 className="text-5xl font-bold leading-[1.14] tracking-tight xl:text-6xl">Build confidence, one answer at a time.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">Organize what you learn, practice what matters, and walk into every interview ready.</p>
          <div className="mt-10 flex items-center gap-3 text-sm text-slate-300">
            <span className="flex -space-x-2">
              <span className="h-8 w-8 rounded-full border-2 border-[#17182f] bg-amber-300" />
              <span className="h-8 w-8 rounded-full border-2 border-[#17182f] bg-sky-300" />
              <span className="h-8 w-8 rounded-full border-2 border-[#17182f] bg-emerald-300" />
            </span>
            Made for focused, consistent preparation
          </div>
        </div>
        <p className="relative text-xs text-slate-500">A calmer way to prepare for your next opportunity.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px]">
          <div className="mb-12 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white"><Icon name="spark" size={22} /></span>
            <span className="text-xl font-extrabold tracking-tight text-ink">prepwise</span>
          </div>
          <div className="mb-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.15em] text-brand">Welcome</p>
            <h2 className="text-3xl font-bold tracking-tight text-ink">Sign in to your workspace</h2>
            <p className="mt-3 leading-6 text-muted">Pick up where you left off and keep your preparation moving.</p>
          </div>
          <button
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-wait disabled:opacity-70"
            disabled={redirecting}
            onClick={signInWithGoogle}
            type="button"
          >
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.64 5.93c4.46-4.12 7.13-10.2 7.13-17.58z" />
              <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z" />
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.87l-7.64-5.93c-2.13 1.43-4.86 2.3-8.26 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
            </svg>
            {redirecting ? "Redirecting to Google..." : "Continue with Google"}
          </button>
          <div className="my-8 flex items-center gap-4">
            <span className="h-px flex-1 bg-slate-100" />
            <span className="text-xs font-medium text-slate-400">SECURE SIGN IN</span>
            <span className="h-px flex-1 bg-slate-100" />
          </div>
          <p className="text-center text-xs leading-5 text-slate-400">By continuing, you agree to use this workspace responsibly. Your account is secured through Google.</p>
          <p className="mt-12 text-center text-xs text-slate-400">© {new Date().getFullYear()} Prepwise</p>
        </div>
      </section>
    </main>
  );
}
