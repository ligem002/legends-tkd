import Taeguk from "../../components/ui/Taeguk";
import PageHero from "../../components/ui/PageHero";
import Button, { Arrow } from "../../components/ui/Button";

const values = [
  { title: "Traditional roots", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore" },
  { title: "Focused classes", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore" },
  { title: "Every age welcome", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore" },
  { title: "Competition pathway", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore" },
];

export default function About() {
  return (
    <>
      <PageHero
        hangul="소개"
        crumb="About"
        title={<>A dojang built on <em className="italic text-crimson">respect</em>.</>}
        lead="Legends Taekwondo has taught in Bedfont for over fourteen years. We are a small club with a simple belief: a good martial arts school should make people braver, calmer and kinder."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="mb-16 grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative max-w-[420px]">
            <img
              src="https://picsum.photos/seed/tkd-about/900/1100"
              alt="Students lined up at the start of a class"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[220px_220px_18px_18px] border-[6px] border-white object-cover shadow-2xl"
            />
            <Taeguk className="absolute -bottom-5 -right-5 h-20 w-20 rounded-full border border-ink/10 bg-white p-2.5 shadow-lg" />
          </div>

          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">Our story</p>
            <h2 className="mb-6 font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-tight text-ink">
              From a church hall to a full-time dojang
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-muted">
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            </div>

            <h3 className="mb-4 mt-8 font-serif text-xl font-semibold text-ink">
              What to expect in your first month
            </h3>
            <ol className="mb-8 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-muted marker:text-gold">
              <li>A free trial class, in comfortable sports clothes — no uniform needed.</li>
              <li>A short induction with the instructor: etiquette, safety, basic stances.</li>
              <li>Weekly classes at your level, with a grading not expected before month three.</li>
            </ol>

            <Button to="/enquire" variant="primary">Book a free trial <Arrow /></Button>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <article
              key={v.title}
              className="rounded-[18px] border border-ink/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="mb-2 font-serif text-xl font-semibold text-ink">
                {v.title}
              </h3>
              <p className="text-[0.9rem] leading-relaxed text-muted">{v.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}