import { NavLink, Link, Outlet, useLocation } from "react-router";
import {
  FiGrid, FiArrowDownLeft, FiArrowUpRight, FiBriefcase,
  FiSettings, FiArrowLeft, FiFileText, FiLogOut,
} from "react-icons/fi";

const menu = [
  { to: "/dashboard", label: "Dashboard", icon: FiGrid, desktopOnly: true },
  { to: "/dashboard/debit-notes", label: "Debit Notes", icon: FiArrowUpRight, color: "bg-rose-50 text-rose-700 border-rose-100" },
  { to: "/dashboard/credit-notes", label: "Credit Notes", icon: FiArrowDownLeft, color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  { to: "/dashboard/company", label: "Company", icon: FiBriefcase, color: "bg-blue-50 text-blue-700 border-blue-100" },
  { to: "/dashboard/settings", label: "Settings", icon: FiSettings, color: "bg-amber-50 text-amber-700 border-amber-100" },
];

const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
      <FiFileText size={20} />
    </div>
    <span className="text-lg font-semibold text-slate-900">Zyntra</span>
  </div>
);

export default function HomeLayout() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "");
  const isHome = path === "/dashboard";
  const title = menu.find((m) => m.to === path)?.label;

  return (
    <div className="min-h-dvh bg-slate-50 md:flex">
      {/* mobile home: bade buttons */}
      {isHome && (
        <div className="min-h-dvh bg-white p-5 md:hidden">
          <div className="flex items-center justify-between">
            <Logo />
            <Link to="/login" aria-label="Log out" className="rounded-xl p-2.5 text-slate-500">
              <FiLogOut size={22} />
            </Link>
          </div>

          <h1 className="mt-8 text-2xl font-bold text-slate-900">Welcome</h1>
          <p className="mt-1 text-sm text-slate-500">What would you like to do?</p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            {menu.filter((m) => !m.desktopOnly).map(({ to, label, icon: Icon, color }) => (
              <Link
                key={to}
                to={to}
                className={`flex aspect-square flex-col items-center justify-center gap-4 rounded-3xl border ${color} transition active:scale-95`}
              >
                <span className="rounded-2xl bg-white p-4 shadow-sm">
                  <Icon size={32} />
                </span>
                <span className="text-base font-semibold">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-4 md:flex">
        <div className="px-2 py-3">
          <Logo />
        </div>
        <nav className="mt-4 flex-1 space-y-1">
          {menu.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium ${
                  isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              <Icon size={19} /> {label}
            </NavLink>
          ))}
        </nav>
        <Link to="/login" className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium text-red-600 hover:bg-red-50">
          <FiLogOut /> Log out
        </Link>
      </aside>

      {/* content */}
      <main className={`${isHome ? "hidden md:block" : "block"} min-w-0 flex-1`}>
        <header className="sticky top-0 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-4 md:px-8">
          <Link to="/dashboard" aria-label="Back" className="md:hidden">
            <FiArrowLeft size={22} />
          </Link>
          <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        </header>
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}