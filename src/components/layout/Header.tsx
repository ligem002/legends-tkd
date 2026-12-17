import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Taeguk from "../ui/Taeguk";
import Button, { Arrow } from "../ui/Button";

const links = [
  { to: "/about", label: "About" },
  { to: "/instructors", label: "Instructors" },
  { to: "/timetable", label: "Timetable" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/80 backdrop-blur-md backdrop-saturate-150">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Legends Taekwondo — home">
          <Taeguk className="h-9 w-9 shrink-0 drop-shadow-[0_4px_10px_rgba(13,27,42,0.18)]" />
          <span className="flex flex-col leading-[1.05]">
            <strong className="font-serif text-xl font-bold tracking-[0.14em] text-ink">LEGENDS</strong>
            <span className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">Taekwondo Academy</span>
          </span>
        </Link>

        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-0 border-b border-ink/10 bg-paper px-5 pb-5 pt-2 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `border-b border-ink/10 py-3.5 text-base font-medium transition-colors hover:text-crimson md:border-0 md:py-1 md:text-sm ${
                  isActive ? "text-crimson" : "text-ink-soft"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Button to="/enquire" variant="primary" className="mt-4 md:hidden">
            Join the club <Arrow />
          </Button>
        </nav>

        <div className="hidden md:block">
          <Button to="/enquire" variant="primary" className="px-5 py-2.5 text-xs">
            Join the club <Arrow />
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 flex-col justify-center gap-1.5 rounded-lg border border-ink/10 p-0 md:hidden"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="mx-auto block h-0.5 w-5 rounded bg-ink" />
          <span className="mx-auto block h-0.5 w-5 rounded bg-ink" />
          <span className="mx-auto block h-0.5 w-5 rounded bg-ink" />
        </button>
      </div>
    </header>
  );
}