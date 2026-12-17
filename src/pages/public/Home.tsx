import Taeguk from "../../components/ui/Taeguk";
import Button, { Arrow } from "../../components/ui/Button";

const tenets = [
  { kr: "예의", en: "Courtesy" },
  { kr: "염치", en: "Integrity" },
  { kr: "인내", en: "Perseverance" },
  { kr: "극기", en: "Self-Control" },
  { kr: "백절불굴", en: "Indomitable Spirit" },
];

const members = [
  { name: "Legends Taekwondo", rank: "", tag: "", img: "https://picsum.photos/seed/tkd-jiwoo/900/1000", featured: true },
  { name: "Master Dhillion", rank: "7th Dan · Head Instructor", tag: "ITF Certified", img: "https://picsum.photos/seed/tkd-tomas/700/700" },
  { name: "Martina Quinzo", rank: "2nd Dan · Assistant Instructor", tag: "National Medal 2024", img: "https://picsum.photos/seed/tkd-sara/700/700" },
  { name: "Yashraj Bhatt", rank: "1st Dan · Active Competitor | Instructor", tag: "Regional Champion", img: "https://picsum.photos/seed/tkd-daniel/700/700" },
  { name: "Michal Ligezka", rank: "1st Dan · Active Competitor", tag: "Active Competitor", img: "https://picsum.photos/seed/tkd-minseo/700/700" },
  { name: "Florina xxxx", rank: "", tag: "Team Administrator", img: "https://picsum.photos/seed/tkd-aisha/700/700" },
];

const pillars = [
  { title: "Respect in the dojang", kr: "예의", text: "Every class begins and ends with a bow. We teach students to honour their instructors, their training partners and themselves." },
  { title: "Precision over power", kr: "정확", text: "Technique is built slowly. Stances, breathing and line-work come before speed — the power follows naturally." },
  { title: "A lifelong practice", kr: "수련", text: "From white belt to black belt and far beyond. Our syllabus grows with you, for children, adults and competitive athletes." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative mx-auto max-w-6xl overflow-hidden px-5 pb-20 pt-16 sm:px-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[clamp(8rem,22vw,20rem)] font-bold leading-none tracking-wider text-navy/5"
        >
          태권도
        </span>

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
              UK  ITF · Bedfont, London
            </p>
            <h1 className="mb-6 font-serif text-[clamp(2.6rem,5.6vw,4.6rem)] font-semibold leading-[1.02] tracking-tight text-ink">
              Train the body.
              <br />
              Forge the <em className="italic text-crimson">spirit</em>.
            </h1>
            <p className="mb-9 max-w-[34rem] text-base leading-relaxed text-muted">
              A traditional dojang in the heart of Bedfont. We teach ITF
              taekwondo with an emphasis on discipline, respect and technique —
              for beginners, competitors and everyone in between.
            </p>

            <div className="mb-12 flex flex-wrap gap-3">
              <Button to="/enquire" variant="primary">Enquire about joining <Arrow /></Button>
              <Button to="/timetable" variant="ghost">See the timetable</Button>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-ink/10 pt-7 sm:grid-cols-4">
              {[["X","Years teaching"],["X","Active members"],["4","Black belts"],["X","National medals"]].map(([n,l]) => (
                <div key={l}>
                  <dt className="mb-1 font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] font-bold leading-none text-navy">{n}</dt>
                  <dd className="text-xs tracking-wide text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[220px_220px_18px_18px] border-[6px] border-white bg-paper-2 shadow-2xl">
              <img src="https://picsum.photos/seed/tkd-hero/900/1120" alt="Taekwondo student performing a high kick in the dojang" className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/35" />
            </div>
            <div className="absolute -bottom-5 -left-4 grid h-20 w-20 animate-spin-slow place-items-center rounded-full border border-ink/10 bg-white shadow-lg sm:h-24 sm:w-24">
              <Taeguk className="h-14 w-14 sm:h-16 sm:w-16" />
            </div>
          </div>
        </div>
      </section>

      {/* TENETS MARQUEE */}
      <div aria-hidden="true" className="overflow-hidden border-y border-ink/10 bg-white py-4">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...tenets, ...tenets].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-3.5 whitespace-nowrap">
              <span className="font-serif text-[1.35rem] font-semibold text-navy">{t.kr}</span>
              <span className="text-[0.82rem] uppercase tracking-[0.14em] text-muted">{t.en}</span>
              <span className="text-[0.85rem] text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* MEMBERS */}
      <section id="members" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">The dojang family</p>
          <h2 className="mb-4 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-ink">Our members</h2>
          <p className="text-base leading-relaxed text-muted">
            Instructors, competitors and students who make the club what it is.
            Every belt has a story — these are a few of ours.
          </p>
        </div>

        <div className="grid auto-rows-[260px] grid-cols-1 gap-5 [grid-auto-flow:dense] sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <article
              key={m.name}
              className={`group relative overflow-hidden rounded-[18px] bg-ink shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${m.featured ? "sm:col-span-2 sm:row-span-2" : ""}`}
            >
              <img src={m.img} alt={`${m.name}, ${m.rank}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ink/35 to-ink/90" />
              <div className="absolute inset-x-5 bottom-5 z-10 text-white sm:opacity-85 sm:transition-opacity sm:group-hover:opacity-100">
                <span className="mb-1 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">{m.rank}</span>
                <h3 className="mb-1 font-serif text-xl font-semibold leading-tight">{m.name}</h3>
                <span className="text-xs text-white/70">{m.tag}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button to="/instructors" variant="ghost">Meet the instructor team <Arrow /></Button>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="rounded-[18px] bg-white p-8 shadow-sm sm:p-12">
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex min-h-[320px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[18px] bg-[radial-gradient(120%_100%_at_50%_0%,#1c4c8a_0%,#14427a_55%,#0e2a4d_100%)] p-12 text-paper shadow-lg">
              <span aria-hidden="true" className="pointer-events-none absolute select-none font-serif text-[clamp(6rem,12vw,11rem)] font-bold leading-none tracking-wider text-paper/10">도장</span>
              <Taeguk className="relative h-32 w-32 animate-spin-slower drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]" />
              <span className="relative max-w-[16rem] text-center font-serif text-[1.1rem] italic text-paper/85">
                The way of the foot and fist
              </span>
            </div>

            <div>
              <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">Our philosophy</p>
              <h2 className="mb-4 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-ink">
                Five tenets. One <em className="italic text-crimson">path</em>.
              </h2>
              <p className="mb-8 text-base leading-relaxed text-muted">
                Taekwondo is more than a sport. It is a discipline of the body and
                the mind, passed down through generations of Korean masters. We
                teach it the traditional way — with patience, ceremony and care.
              </p>

              <ol className="mb-10 space-y-6">
                {pillars.map((p, i) => (
                  <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/10 pb-6 last:border-0 last:pb-0">
                    <span className="font-serif text-2xl font-semibold leading-none text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="mb-1 flex flex-wrap items-baseline gap-2.5 font-serif text-[1.3rem] font-semibold text-ink">
                        {p.title}{" "}
                        <span className="font-sans text-[0.95rem] font-medium tracking-wide text-crimson">{p.kr}</span>
                      </h3>
                      <p className="text-[0.92rem] leading-relaxed text-muted">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <Button to="/about" variant="primary">More about the club <Arrow /></Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <div className="relative overflow-hidden rounded-[26px] bg-[radial-gradient(120%_120%_at_50%_0%,#1c4c8a_0%,#14427a_55%,#0b2340_100%)] px-6 py-16 text-center text-paper shadow-2xl sm:px-12">
          <span aria-hidden="true" className="pointer-events-none absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full border border-paper/[0.08]" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 h-[320px] w-[320px] rounded-full border border-paper/[0.08]" />

          <p className="relative mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
            Applications open · Autumn intake
          </p>
          <h2 className="relative mb-4 font-serif text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-tight">
            Your first class is free.
          </h2>
          <p className="relative mx-auto mb-9 max-w-[34rem] text-base leading-relaxed text-paper/80">
            Tell us a little about yourself and we will match you with the right
            class. No experience, no uniform, no pressure — just turn up.
          </p>
          <div className="relative flex flex-wrap justify-center gap-3">
            <Button to="/enquire" variant="light">Enquire about joining <Arrow /></Button>
            <Button href="tel:+441234567890" variant="outline">Call 07xxxxxxxxx</Button>
          </div>
        </div>
      </section>
    </>
  );
}