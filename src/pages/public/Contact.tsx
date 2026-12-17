import PageHero from "../../components/ui/PageHero";
import Button, { Arrow } from "../../components/ui/Button";
import { CLUB_EMAIL } from "../../lib/mailto";
// …

const ADDRESS = "Bedfont Community Hall, 12 Hatton Road, Bedfont, TW14 8AA";

export default function Contact() {
  const mapSrc =
    "https://www.openstreetmap.org/export/embed.html?bbox=-0.4350%2C51.4450%2C-0.4150%2C51.4550&layer=mapnik&marker=51.4500%2C-0.4250";

  return (
    <>
      <PageHero
        hangul="오시는 길"
        crumb="Contact"
        title={<>Find the <em className="italic text-crimson">dojang</em>.</>}
        lead="We train in Bedfont, five minutes from the A30 and ten from Hatton Cross station. Free parking on site."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="mb-6 font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold text-ink">
              Where to find us
            </h2>

            <dl className="mb-8 grid gap-5">
              {[
                ["Address", ADDRESS],
                ["Phone", <a href="tel:+441234567890" className="text-navy underline underline-offset-2 hover:text-crimson">07xxxxxxxx</a>],
                ["Email", <a href={`mailto:${CLUB_EMAIL}`} className="text-navy underline underline-offset-2 hover:text-crimson">{CLUB_EMAIL}</a>],
                ["Opening hours", "Tue-Wed 18:30-19:30 (all members), 19:30-20:30 (seniors)"],
                ["Parking", "Free car park near the entrance to the hall, plenty of spaces."],
                ["Public transport", "Hatton Cross (Piccadilly line) is a 12-minute walk. Buses 90, 203 and H25 stop nearby."],
                ["Accessibility", "Step-free access from the car park, accessible toilet on site. Tell us if you need anything else."],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <dt className="mb-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">{k}</dt>
                  <dd className="text-[0.94rem] leading-relaxed text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>

            <Button to="/enquire" variant="primary">Send an enquiry <Arrow /></Button>
          </div>

          <div className="min-h-[320px] overflow-hidden rounded-[18px] border-[6px] border-white bg-paper-2 shadow-md md:min-h-[420px]">
            <iframe
              title="Map showing the location of Legends Taekwondo in Bedfont"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full border-0 md:min-h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}