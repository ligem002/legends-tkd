import { Link } from "react-router-dom";
import Taeguk from "../ui/Taeguk";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2.5">
          <Link to="/" className="flex items-center gap-3">
            <Taeguk className="h-8 w-8" />
            <span className="flex flex-col leading-none">
              <strong className="font-serif text-base font-bold tracking-[0.14em] text-ink">LEGENDS</strong>
              <span className="text-[0.62rem] uppercase tracking-[0.18em] text-muted">Taekwondo Academy</span>
            </span>
          </Link>
          <p className="text-[0.82rem] text-muted">
            Bedfont, London · Tue/Wed All Members 18:30-19:30, Seniors 19:30-20:30
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[0.82rem] text-muted" aria-label="Footer">
          <Link to="/about" className="hover:text-crimson">About</Link>
          <Link to="/timetable" className="hover:text-crimson">Timetable</Link>
          <Link to="/enquire" className="hover:text-crimson">Free trial</Link>
          <Link to="/privacy" className="hover:text-crimson">Privacy</Link>
          <Link to="/safeguarding" className="hover:text-crimson">Safeguarding</Link>
          <Link to="/photo-consent" className="hover:text-crimson">Photo consent</Link>
        </nav>

        <p className="text-[0.78rem] tracking-wide text-muted">
          © {new Date().getFullYear()} Legends Taekwondo Academy. All rights reserved. <br className="hidden sm:inline" />
        </p>
      </div>
    </footer>
  );
}