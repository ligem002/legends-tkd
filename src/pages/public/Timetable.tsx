import PageHero from "../../components/ui/PageHero";
import Callout from "../../components/ui/Callout";

type Slot = { cls: string; ages: string; time: string; level: string };
const week: { day: string; slots: Slot[] }[] = [
  { day: "Monday", slots: [
    { cls: "Little Tigers", ages: "4–6", time: "17:00–17:40", level: "Beginner" },
    { cls: "Juniors", ages: "7–12", time: "17:45–18:45", level: "All grades" },
    { cls: "Seniors", ages: "13+", time: "19:00–20:30", level: "All grades" },
  ]},
  { day: "Tuesday", slots: [
    { cls: "Juniors", ages: "7–12", time: "17:45–18:45", level: "All grades" },
    { cls: "Sparring squad", ages: "10+", time: "19:00–20:30", level: "Invitation" },
  ]},
  { day: "Wednesday", slots: [
    { cls: "Little Tigers", ages: "4–6", time: "17:00–17:40", level: "Beginner" },
    { cls: "Juniors", ages: "7–12", time: "17:45–18:45", level: "All grades" },
    { cls: "Adults beginners", ages: "13+", time: "19:00–20:00", level: "White–yellow" },
  ]},
  { day: "Thursday", slots: [
    { cls: "Juniors", ages: "7–12", time: "17:45–18:45", level: "All grades" },
    { cls: "Seniors", ages: "13+", time: "19:00–20:30", level: "All grades" },
  ]},
  { day: "Saturday", slots: [
    { cls: "Family class", ages: "6+", time: "09:00–10:00", level: "All grades" },
    { cls: "Poomsae practice", ages: "10+", time: "10:15–11:15", level: "Green belt+" },
    { cls: "Grading practice", ages: "All", time: "11:30–12:00", level: "Grading candidates" },
  ]},
];

const rows = week.flatMap((d) => d.slots.map((s) => ({ day: d.day, ...s })));

export default function Timetable() {
  return (
    <>
      <PageHero
        hangul="시간표"
        crumb="Timetable"
        title={<>Class <em className="italic text-crimson">times</em>.</>}
        lead="Students are grouped by age and grade. If you are unsure which class fits, send an enquiry and we will place you in the right one."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <table className="w-full overflow-hidden rounded-[18px] bg-white text-[0.92rem] shadow-sm">
          <caption className="sr-only">
            Weekly class timetable, grouped by day, showing class, ages, time and level
          </caption>
          <thead className="hidden md:table-header-group">
            <tr>
              {["Day","Class","Ages","Time","Level"].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="bg-navy px-4 py-3.5 text-left text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr
                key={`${r.day}-${r.cls}-${i}`}
                className="block border border-ink/10 px-4 py-4 mb-3 rounded-[14px] shadow-sm md:table-row md:rounded-none md:border-0 md:border-b md:border-ink/10 md:px-0 md:py-0 md:shadow-none md:mb-0 md:last:border-0 hover:bg-gold/5"
              >
                <th
                  scope="row"
                  data-label="Day"
                  className="flex justify-between gap-4 py-1 text-right font-serif text-lg font-semibold text-ink md:table-cell md:px-4 md:py-3.5 md:text-left md:text-base md:whitespace-nowrap md:before:content-none before:content-[attr(data-label)] before:text-[0.66rem] before:font-semibold before:uppercase before:tracking-[0.14em] before:text-muted before:text-left before:font-sans"
                >
                  {r.day}
                </th>
                {[["Class", r.cls], ["Ages", r.ages], ["Time", r.time], ["Level", r.level]].map(([k, v]) => (
                  <td
                    key={k}
                    data-label={k}
                    className="flex justify-between gap-4 py-1 text-right text-muted md:table-cell md:px-4 md:py-3.5 md:text-left before:content-[attr(data-label)] before:text-[0.66rem] before:font-semibold before:uppercase before:tracking-[0.14em] before:text-muted before:text-left md:before:content-none"
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-10">
          <h2 className="mb-3 font-serif text-2xl font-semibold text-ink">Good to know</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[0.92rem] leading-relaxed text-muted marker:text-gold">
            <li>Doors open 15 minutes before the first class of the evening.</li>
            <li>Arrive in kit, or in comfortable sports clothes for your first few sessions.</li>
            <li>Sessions run during school term time. We break for two weeks at Christmas and Easter.</li>
            <li>Gradings are held in March, July and November — your instructor will tell you when you are ready.</li>
          </ul>
        </div>

        <Callout
          title="Not sure which class to pick?"
          text="Tell us the student's age and experience and we will suggest the right session."
          to="/enquire"
          cta="Ask about classes"
        />
      </section>
    </>
  );
}