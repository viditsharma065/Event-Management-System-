import { NavLink, useNavigate } from "react-router-dom";
import { LayoutGrid, PlusCircle, CalendarDays, LogOut, Sparkles } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-sky-500/20 text-sky-300 border border-sky-400/30"
        : "text-slate-300 hover:bg-white/5 hover:text-white border border-transparent"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-950 shadow-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            EventSphere <span className="text-sky-400">3D</span>
          </span>
        </div>

        <nav className="flex items-center gap-2">
          <NavLink to="/dashboard" className={linkClass}>
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </NavLink>
          <NavLink to="/create" className={linkClass}>
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Create Event</span>
          </NavLink>
          <NavLink to="/events" className={linkClass}>
            <CalendarDays className="h-4 w-4" />
            <span className="hidden sm:inline">See Events</span>
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {user?.name && (
            <span className="hidden text-sm font-medium text-slate-300 md:inline">
              {user.name}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/15 px-3.5 py-2 text-sm font-medium text-rose-300 transition hover:bg-rose-500/25 hover:text-rose-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
