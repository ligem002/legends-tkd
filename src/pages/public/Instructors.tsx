import PageHero from "../../components/ui/PageHero";
import Callout from "../../components/ui/Callout";

const crew = [
  { name: "Master Dhillion", rank: "7th Dan · Head Instructor", img: "https://picsum.photos/seed/tkd-jiwoo/900/1100", bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", quals: ["ITF 7th Dan", "Certified Instructor" , "Enhanced DBS", "First Aider"] },
  { name: "Martina Quinzo", rank: "2nd Dan · Assistant Instructor", img: "https://picsum.photos/seed/tkd-minseo/800/900", bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", quals: ["ITF 2nd Dan", "Certified Instructor", "Enhanced DBS", "First Aider"] },
  { name: "Yashraj Bhatt", rank: "1st Dan · Assistant Instructor", img: "https://picsum.photos/seed/tkd-sara/800/900", bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", quals: ["ITF 1st Dan", "Enhanced DBS", "First Aider"] },
  { name: "Michal Ligezka", rank: "1st Dan · Supporting Instructor", img: "https://picsum.photos/seed/tkd-daniel/800/900", bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", quals: ["ITF 1st Dan", "Enhanced DBS", "First Aider"] },
];

export default function Instructors() {
  return (
    <>
      <PageHero
        hangul="사범"
        crumb="Instructors"
        title={<>The people on the <em className="italic text-crimson">floor</em>.</>}
        lead="Every instructor is DBS-checked, first-aid trained and coaching qualified. All of them started as students at this club, or at one like it."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {crew.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-[18px] border border-ink/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.name}, ${p.rank}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-crimson">{p.rank}</p>
                <h2 className="mb-2.5 font-serif text-xl font-semibold text-ink">{p.name}</h2>
                <p className="mb-4 text-[0.9rem] leading-relaxed text-muted">{p.bio}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {p.quals.map((q) => (
                    <li key={q} className="rounded-full bg-paper-2 px-2.5 py-1 text-[0.7rem] tracking-wide text-ink-soft">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <Callout
          title="Want to train with them?"
          text="Your first class is free and there is nothing to sign up for on the night. Bring water and comfortable clothes."
          to="/enquire"
          cta="Enquire about joining"
        />
      </section>
    </>
  );
}