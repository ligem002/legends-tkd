// src/pages/public/Enquire.tsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../../components/ui/PageHero";
import Button, { Arrow } from "../../components/ui/Button";
import { fieldClass, labelClass } from "../../components/ui/formStyles";
import { submitEnquiry, type EnquiryPayload } from "../../lib/enquiries";
import {
  CLUB_EMAIL,
  buildClipboardBlock,
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildOutlookComposeUrl,
  readEnquiryFields,
  type EnquiryFields,
} from "../../lib/mailto";

type Status = "idle" | "submitting" | "success" | "error";

const belts = ["No experience","White belt","Yellow belt","Green belt","Blue belt","Red belt","Black belt"];
const classes = ["Little Tigers (4–6)","Juniors (7–12)","Seniors (13+)","Adults beginners","Sparring squad","Not sure — please advise"];

export default function Enquire() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [mailtoHref, setMailtoHref] = useState(`mailto:${CLUB_EMAIL}`);
  const [gmailHref, setGmailHref] = useState(buildGmailComposeUrl({} as EnquiryFields));
  const [outlookHref, setOutlookHref] = useState(buildOutlookComposeUrl({} as EnquiryFields));
  const [copied, setCopied] = useState(false);
  const [triedMailto, setTriedMailto] = useState(false);

  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  // Keep the mailto: link in sync as the visitor types.
  function syncMailto(form: HTMLFormElement) {
  const fields = readEnquiryFields(form);
  setMailtoHref(buildMailtoUrl(fields));
  setGmailHref(buildGmailComposeUrl(fields));
  setOutlookHref(buildOutlookComposeUrl(fields));
}

  async function copyDetails() {
    const form = formRef.current;
    if (!form) return;
    const block = buildClipboardBlock(readEnquiryFields(form));
    try {
      await navigator.clipboard.writeText(block);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (http, older browser, permission denied) — fall back to a prompt.
      window.prompt(`Copy these details into an email to ${CLUB_EMAIL}`, block);
    }
  }

function handleOpenMailto() {
  setTriedMailto(true);
  // Hide the hint if the visitor comes back and clicks again later
  window.setTimeout(() => setTriedMailto(true), 0);
}

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const data = new FormData(e.currentTarget);
    const payload: EnquiryPayload = {
      parentName: String(data.get("parentName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      studentName: String(data.get("studentName") ?? "").trim(),
      studentAge: String(data.get("studentAge") ?? "").trim(),
      belt: String(data.get("belt") ?? ""),
      preferredClass: String(data.get("preferredClass") ?? ""),
      message: String(data.get("message") ?? "").trim(),
      photoConsent: data.get("photoConsent") === "on",
      website: String(data.get("website") ?? ""),
      elapsedMs: Date.now() - startedAt.current,
    };

    if (payload.website) { setStatus("success"); return; }
    if ((payload.elapsedMs ?? 0) < 2500) {
      setError("That was very quick — please check your details and submit again.");
      setStatus("error");
      return;
    }
    if (!payload.parentName || !payload.email || !payload.phone || !payload.studentName) {
      setError("Please fill in your name, email, phone and the student's name.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    const result = await submitEnquiry(payload);
    if (result.ok) {
      setReference(result.id);
      setStatus("success");
      formRef.current?.reset();
      // Reset mailto link too, since the form is now empty
      setMailtoHref(`mailto:${CLUB_EMAIL}`);
    } else {
      setError(result.message);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
        <div className="rounded-[18px] border border-ink/10 bg-white p-8 text-center shadow-md sm:p-12">
          <span aria-hidden="true" className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-navy/10 text-2xl text-navy">
            ✓
          </span>
          <h1
            ref={successRef}
            tabIndex={-1}
            className="mb-3 font-serif text-[clamp(1.5rem,3vw,2rem)] font-semibold text-ink outline-none"
          >
            Thank you — we've got your enquiry.
          </h1>
          <p className="mb-3 text-[0.95rem] leading-relaxed text-muted">
            An instructor will reply within one working day, usually much sooner.
            If you'd rather talk it through, call us on{" "}
            <a href="tel:+441234567890" className="text-navy underline underline-offset-2">0123 456 7890</a>.
          </p>
          {reference ? <p className="mb-6 text-[0.75rem] tracking-wider text-muted">Reference: {reference}</p> : null}
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/timetable" variant="ghost">See the timetable</Button>
            <Button to="/" variant="primary">Back to home <Arrow /></Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        hangul="문의"
        crumb="Enquire"
        title={<>Book a free <em className="italic text-crimson">trial</em>.</>}
        lead="Fill this in and an instructor will get back to you within one working day. No obligation — the first class is free."
      />

      <section className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          onInput={(e) => syncMailto(e.currentTarget)}
          noValidate
          aria-describedby={status === "error" ? "form-error" : undefined}
          className="rounded-[18px] border border-ink/10 bg-white p-6 shadow-md sm:p-9"
        >
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <fieldset className="mb-7 border-0 p-0">
            <legend className="mb-4 font-serif text-xl font-semibold text-ink">Your details</legend>

            <div className="mb-4">
              <label htmlFor="parentName" className={labelClass}>
                Parent or guardian name <span className="text-crimson">*</span>
              </label>
              <input id="parentName" name="parentName" type="text" autoComplete="name" required className={fieldClass} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email <span className="text-crimson">*</span>
                </label>
                <input id="email" name="email" type="email" autoComplete="email" required aria-describedby="email-hint" className={fieldClass} />
                <p id="email-hint" className="mt-1.5 text-xs text-muted">We reply to this address within one working day.</p>
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone <span className="text-crimson">*</span>
                </label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" required className={fieldClass} />
              </div>
            </div>
          </fieldset>

          <fieldset className="mb-7 border-0 p-0">
            <legend className="mb-4 font-serif text-xl font-semibold text-ink">The student</legend>

            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="studentName" className={labelClass}>
                  Student's name <span className="text-crimson">*</span>
                </label>
                <input id="studentName" name="studentName" type="text" required className={fieldClass} />
              </div>
              <div>
                <label htmlFor="studentAge" className={labelClass}>
                  Age <span className="text-crimson">*</span>
                </label>
                <input id="studentAge" name="studentAge" type="number" min={4} max={99} required className={fieldClass} />
              </div>
            </div>

            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="belt" className={labelClass}>Current belt</label>
                <select id="belt" name="belt" defaultValue="No experience" className={fieldClass}>
                  {belts.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="preferredClass" className={labelClass}>Preferred class</label>
                <select id="preferredClass" name="preferredClass" defaultValue={classes[5]} className={fieldClass}>
                  {classes.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Anything we should know? <span className="font-normal text-muted">(optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Previous experience, medical needs, preferred days…"
                className={`${fieldClass} min-h-[110px] resize-y`}
              />
            </div>
          </fieldset>

          <div className="mb-6 grid gap-3">
            <label className="grid cursor-pointer grid-cols-[auto_1fr] items-start gap-3 text-[0.85rem] leading-relaxed text-muted">
              <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 accent-crimson" />
              <span>
                I've read the{" "}
                <Link to="/privacy" target="_blank" rel="noreferrer" className="text-navy underline underline-offset-2">
                  privacy notice
                </Link>{" "}
                and I'm happy for Legends Taekwondo to contact me about this enquiry.{" "}
                <span className="text-crimson">*</span>
              </span>
            </label>

            <label className="grid cursor-pointer grid-cols-[auto_1fr] items-start gap-3 text-[0.85rem] leading-relaxed text-muted">
              <input type="checkbox" name="photoConsent" className="mt-0.5 h-4 w-4 accent-crimson" />
              <span>
                I consent to photographs of this student being used on the club
                website and social media. I can change this at any time — see{" "}
                <Link to="/photo-consent" target="_blank" rel="noreferrer" className="text-navy underline underline-offset-2">
                  photo consent
                </Link>.
              </span>
            </label>
          </div>

          {status === "error" && error ? (
            <p id="form-error" role="alert" className="mb-5 rounded-[10px] border border-crimson/25 bg-crimson/[0.08] px-4 py-3 text-[0.86rem] leading-relaxed text-[#8c0e17]">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" variant="primary" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : <>Send enquiry <Arrow /></>}
            </Button>
            <p className="min-w-[14rem] flex-1 text-[0.75rem] text-muted">
              We only use your details to answer this enquiry. No marketing unless
              you opt in later.
            </p>
          </div>

          <p className="sr-only" aria-live="polite">
            {status === "submitting" ? "Sending your enquiry." : ""}
          </p>

         {/* ---------- Option 4 fallback: send via the visitor's own mail app or webmail ---------- */}
          <div className="mt-7 border-t border-ink/10 pt-6">
            <p className="mb-1 text-sm font-semibold text-ink-soft">
              Prefer to email us directly?
            </p>
            <p className="mb-4 text-[0.82rem] leading-relaxed text-muted">
              Everything you've typed above is included. Pick whichever works on your device.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={mailtoHref}
                onClick={handleOpenMailto}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-transparent px-6 py-3.5 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink/[0.04]"
              >
                Open in mail app
              </a>

              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-transparent px-6 py-3.5 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink/[0.04]"
              >
                Send via Gmail
              </a>

              <a
                href={outlookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-transparent px-6 py-3.5 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink/[0.04]"
              >
                Send via Outlook
              </a>

              <button
                type="button"
                onClick={copyDetails}
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-transparent px-6 py-3.5 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink/[0.04]"
              >
                {copied ? "Copied ✓" : "Copy details"}
              </button>
            </div>

            {triedMailto ? (
              <p
                role="status"
                className="mt-4 rounded-[10px] border border-gold/30 bg-gold/[0.08] px-4 py-3 text-[0.82rem] leading-relaxed text-ink-soft"
              >
                If nothing opened, your device probably has no mail app set up. Use{" "}
                <span className="font-semibold">Send via Gmail</span>,{" "}
                <span className="font-semibold">Send via Outlook</span>, or{" "}
                <span className="font-semibold">Copy details</span> instead — all three work
                everywhere.
              </p>
            ) : null}

            <p className="mt-3 text-[0.75rem] text-muted">
              Or write to us directly at{" "}
              <a
                href={`mailto:${CLUB_EMAIL}`}
                className="text-navy underline underline-offset-2 hover:text-crimson"
              >
                {CLUB_EMAIL}
              </a>
              . Emails sent this way don't reach our inbox automatically — you'll need to
              hit send in your app. We reply within one working day either way.
            </p>

            <p className="sr-only" aria-live="polite">
              {copied ? "Enquiry details copied to clipboard." : ""}
            </p>
          </div>
        </form>
      </section>
    </>
  );
}