import { NavLink } from "react-router-dom";
import Icon from "./Icons";

const links = [
  { to: "/dashboard", label: "Overview", icon: "grid" },
];

export default function Sidebar({ open = false, onNavigate }) {
  return (
    <>
      {open && <button className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" aria-label="Close navigation" onClick={onNavigate} />}
      <aside className={`fixed bottom-0 left-0 top-[72px] z-40 w-[250px] border-r border-slate-100 bg-white px-4 py-7 transition-transform lg:sticky lg:top-[72px] lg:z-0 lg:block lg:h-[calc(100vh-72px)] lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Workspace</div>
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={onNavigate}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? "bg-violet-50 text-brand" : "text-slate-600 hover:bg-slate-50 hover:text-ink"}`}
            >
              <Icon name={link.icon} size={18} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 rounded-2xl bg-gradient-to-br from-brand to-indigo-500 p-4 text-white">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15"><Icon name="spark" size={19} /></div>
          <p className="text-sm font-bold">Small steps, big progress.</p>
          <p className="mt-1 text-xs leading-5 text-white/75">Keep your notes and practice questions in one place.</p>
        </div>
      </aside>
    </>
  );
}
