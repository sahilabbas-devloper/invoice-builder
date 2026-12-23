import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/Home", label: "Home" },
  { to: "/Purchase", label: "Purchase" },
  { to: "/View", label: "View" },
  { to: "/Invoice", label: "Invoice" },
];

const css = `
@keyframes navDrop { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
.nav-drop { animation: navDrop .45s ease both; }
@media (prefers-reduced-motion: reduce) { .nav-drop { animation: none; } }
`;

function Logo() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#047857" />
      <path d="M12 9h11l6 6v16H12z" fill="#fff" />
      <path d="M23 9v6h6z" fill="#a7f3d0" />
      <path d="M16 23l3 3 6-7" fill="none" stroke="#047857" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header() {
  const [open, setopen] = useState(false);
  const [hover, sethover] = useState(null);
  const { pathname } = useLocation();

  const active = links.findIndex((l) => l.to.toLowerCase() === pathname.toLowerCase());
  const pill = hover ?? active;

  const toggle = () => setopen(!open);
  const close = () => setopen(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white">
      <style>{css}</style>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">

        <Link to="/Home" onClick={close} className="nav-drop group flex items-center gap-2.5">
          <Logo />
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Invoice<span className="text-emerald-700">Gen</span>
          </span>
        </Link>

        <nav onMouseLeave={() => sethover(null)} className="relative hidden rounded-full bg-gray-100 p-1 md:flex">
          <span
            className={`absolute left-1 top-1 h-9 w-24 rounded-full bg-white shadow transition-all duration-300 ease-out ${pill < 0 ? "opacity-0" : "opacity-100"}`}
            style={{ transform: `translateX(${Math.max(pill, 0) * 100}%)` }}
          />
          {links.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              onMouseEnter={() => sethover(i)}
              aria-current={active === i ? "page" : undefined}
              style={{ animationDelay: `${i * 90}ms` }}
              className={`nav-drop relative z-10 flex h-9 w-24 items-center justify-center text-sm font-semibold transition-colors ${pill === i ? "text-emerald-700" : "text-gray-600"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link to="/Purchase" className="nav-drop hidden rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 md:block">
          + New Invoice
        </Link>

        <button
          type="button"
          onClick={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={`h-10 w-10 rounded-lg border border-gray-200 text-xl text-gray-800 transition-transform duration-300 md:hidden ${open ? "rotate-90" : ""}`}
        >
          {open ? "\u2715" : "\u2630"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-gray-200 bg-white p-3 shadow-lg md:hidden">
          {links.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={close}
              style={{ animationDelay: `${i * 80}ms` }}
              className={`nav-drop rounded-xl px-4 py-3 font-semibold ${active === i ? "bg-emerald-50 text-emerald-700" : "text-gray-700 hover:bg-gray-50"}`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/Purchase" onClick={close} style={{ animationDelay: "320ms" }} className="nav-drop mt-2 rounded-lg bg-emerald-700 py-3 text-center font-semibold text-white">
            + New Invoice
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;