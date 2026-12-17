import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  hangul: string;
  title: ReactNode;
  lead: string;
  crumb: string;
}

export default function PageHero({ hangul, title, lead, crumb }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 px-5 py-14 sm:px-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 select-none font-serif text-[clamp(6rem,16vw,13rem)] font-bold leading-none text-navy/5"
      >
        {hangul}
      </span>
      <div className="relative mx-auto max-w-6xl">
        <nav className="mb-5 flex gap-2 text-[0.78rem] text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-crimson hover:underline">Home</Link>
          <span aria-hidden="true" className="opacity-50">/</span>
          <span>{crumb}</span>
        </nav>
        <h1 className="mb-4 max-w-[20ch] font-serif text-[clamp(2.1rem,4.6vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-ink">
          {title}
        </h1>
        <p className="max-w-[46rem] text-base leading-relaxed text-muted">{lead}</p>
      </div>
    </section>
  );
}