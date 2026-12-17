import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PageHero from "../../components/ui/PageHero";

type Section = { heading: string; body: ReactNode };

const proseP = "mb-4 text-[0.98rem] leading-relaxed text-muted";
const proseH2 = "mb-3 mt-9 font-serif text-[1.6rem] font-semibold text-ink";
const proseList = "mb-4 list-disc space-y-1.5 pl-5 text-[0.98rem] leading-relaxed text-muted marker:text-gold";
const proseLink = "text-navy underline underline-offset-2 hover:text-crimson";

function LegalPage({
  hangul,
  title,
  lead,
  updated,
  crumb,
  sections,
}: {
  hangul: string;
  title: string;
  lead: string;
  updated: string;
  crumb: string;
  sections: Section[];
}) {
  return (
    <>
      <PageHero hangul={hangul} crumb={crumb} title={title} lead={lead} />
      <section className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
        <article>
          <p className="mb-6 text-[0.75rem] uppercase tracking-[0.1em] text-gold">
            Last updated: {updated}
          </p>
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className={proseH2}>{s.heading}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
export function Privacy() {
  return (
    <LegalPage
      hangul="개인정보" crumb="Privacy" title="Privacy notice"
      lead="What we collect, why we hold it, and how parents can ask us to delete it."
      updated="13 December 2026"
      sections={[
        { heading: "Who we are", body: <p className={proseP}>Legends Taekwondo is a taekwondo club based in Bedfont, London. We are the data controller for the information described here. Questions go to <a href="mailto:privacy@legendstkd.co.uk" className={proseLink}>privacy@legendstkd.co.uk</a>.</p> },
        { heading: "What we collect", body: <ul className={proseList}><li>Parent or guardian name, email address and phone number.</li><li>Student name, date of birth and current belt.</li><li>Medical information you choose to tell us, so we can keep a student safe.</li><li>Payment status. Bank details are held by GoCardless, never by us.</li><li>Photo consent: a simple yes or no, recorded against the student.</li></ul> },
        { heading: "Why we hold it", body: <p className={proseP}>To run classes, keep students safe, take payments and contact you about club business. Our lawful bases are contract (membership), legitimate interests (safeguarding) and consent (photos and marketing email).</p> },
        { heading: "Children's data", body: <p className={proseP}>Most of our members are under 18, so the account is always held by a parent or guardian. We collect the minimum needed to teach safely, and we never take photographs of a child without recorded parental consent.</p> },
        { heading: "Who we share it with", body: <><ul className={proseList}><li>GoCardless — for Direct Debit collection.</li><li>Brevo — for transactional and club emails.</li><li>Supabase — our database and file storage provider.</li></ul><p className={proseP}>We do not sell data, and we do not share it for advertising.</p></> },
        { heading: "How long we keep it", body: <p className={proseP}>Enquiries are deleted after 12 months if the family does not join. Member records are kept while the student trains and for 12 months afterwards, except payment records, which we keep for six years as required by HMRC.</p> },
        { heading: "Your rights", body: <p className={proseP}>You can ask for a copy of your data, ask us to correct it, or ask us to delete it. Email <a href="mailto:privacy@legendstkd.co.uk" className={proseLink}>privacy@legendstkd.co.uk</a> and we will respond within one month. If you are unhappy with our response you can complain to the Information Commissioner's Office (ico.org.uk).</p> },
      ]}
    />
  );
}

export function Safeguarding() {
  return (
    <LegalPage
      hangul="보호" crumb="Safeguarding" title="Safeguarding"
      lead="How we keep children and vulnerable adults safe in the dojang."
      updated="13 December 2026"
      sections={[
        { heading: "Our commitment", body: <p className={proseP}>Every child has the right to train in a safe, positive environment. Safeguarding is the responsibility of every instructor and volunteer at the club, not one person.</p> },
        { heading: "Checks and training", body: <ul className={proseList}><li>All instructors hold an enhanced DBS check, renewed every three years.</li><li>All instructors hold a current first aid certificate, including paediatric first aid for junior classes.</li><li>At least one instructor on the floor holds Safeguarding Level 2.</li><li>No instructor is alone with a single child in a closed room.</li></ul> },
        { heading: "Club rules", body: <ul className={proseList}><li>Parents are welcome to watch any class, at any time, without notice.</li><li>Physical contact is limited to what is needed to demonstrate a technique.</li><li>Bullying, name-calling and rough play outside the rules are not tolerated.</li><li>Students are never asked to keep a secret from their parents.</li></ul> },
        { heading: "If you are worried", body: <p className={proseP}>Speak to the instructor on duty, or contact our club welfare officer at <a href="mailto:welfare@legendstkd.co.uk" className={proseLink}>welfare@legendstkd.co.uk</a>. If a child is at immediate risk, call 999. Concerns can also be raised directly with the local authority or the NSPCC on 0808 800 5000.</p> },
      ]}
    />
  );
}

export function PhotoConsent() {
  return (
    <LegalPage
      hangul="사진" crumb="Photo consent" title="Photo consent"
      lead="How we ask before we use a photograph of a student, and how to change your mind."
      updated="13 December 2026"
      sections={[
        { heading: "What we ask", body: <p className={proseP}>When a family joins, we record a simple yes or no against each student. Without a yes, we do not publish photographs of that student anywhere.</p> },
        { heading: "What consent covers", body: <ul className={proseList}><li>Photographs and short video clips on this website.</li><li>The club's Instagram and Facebook accounts.</li><li>Printed material such as posters and grading certificates.</li></ul> },
        { heading: "What it never covers", body: <ul className={proseList}><li>Full names next to a child's photograph.</li><li>Any identifying detail: school, address, date of birth.</li><li>Use by any third party for advertising.</li></ul> },
        { heading: "Changing your mind", body: <p className={proseP}>Email <a href="mailto:privacy@legendstkd.co.uk" className={proseLink}>privacy@legendstkd.co.uk</a> with the student's name and we will remove the images from the website and social accounts within five working days. Printed material already distributed cannot be recalled, but no new printing will use the image.</p> },
        { heading: "Photos taken by other parents", body: <p className={proseP}>We ask all parents not to photograph other people's children. If you see this happening, tell an instructor. We will ask the parent to delete the images.</p> },
      ]}
    />
  );
}