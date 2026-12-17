// src/lib/mailto.ts

export const CLUB_EMAIL = "ligem002.313@gmail.com";

export type EnquiryFields = {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  studentAge: string;
  belt: string;
  preferredClass: string;
  message: string;
  photoConsent: boolean;
};

const NL = "\r\n"; // RFC 6068 wants CRLF inside mailto: bodies
const MAX_BODY = 1800; // conservative cap — see note at the bottom

/** Reads the current form values. Safe to call on every keystroke. */
export function readEnquiryFields(form: HTMLFormElement): EnquiryFields {
  const data = new FormData(form);
  const get = (k: string) => String(data.get(k) ?? "").trim();
  return {
    parentName: get("parentName"),
    email: get("email"),
    phone: get("phone"),
    studentName: get("studentName"),
    studentAge: get("studentAge"),
    belt: get("belt") || "No experience",
    preferredClass: get("preferredClass") || "Not sure — please advise",
    message: get("message"),
    photoConsent: data.get("photoConsent") === "on",
  };
}

/** Human-readable block — used for the Copy button, and as the mailto body. */
export function buildPlainText(f: EnquiryFields): string {
  const lines = [
    `Parent or guardian: ${f.parentName || "—"}`,
    `Email: ${f.email || "—"}`,
    `Phone: ${f.phone || "—"}`,
    "",
    `Student: ${f.studentName || "—"}`,
    `Age: ${f.studentAge || "—"}`,
    `Current belt: ${f.belt}`,
    `Preferred class: ${f.preferredClass}`,
  ];
  if (f.message) lines.push("", "Notes:", f.message);
  lines.push("", `Photo consent: ${f.photoConsent ? "yes" : "no"}`);
  return lines.join(NL);
}

/**
 * Builds a mailto: URL. The recipient is left unencoded (addr-spec per
 * RFC 6068); only the subject and body are percent-encoded.
 */
export function buildMailtoUrl(f: EnquiryFields, to: string = CLUB_EMAIL): string {
  const subject = `Enquiry: ${f.studentName || "New student"}${f.preferredClass ? ` — ${f.preferredClass}` : ""}`;
  let body = buildPlainText(f);
  if (body.length > MAX_BODY) {
    body =
      body.slice(0, MAX_BODY) +
      NL + NL + "[truncated — ask the sender for the full note, or use the Copy button]";
  }
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Full block for the Copy button — includes To and Subject lines. */
export function buildClipboardBlock(f: EnquiryFields, to: string = CLUB_EMAIL): string {
  const subject = `Enquiry: ${f.studentName || "New student"}${f.preferredClass ? ` — ${f.preferredClass}` : ""}`;
  return [
    `To: ${to}`,
    `Subject: ${subject}`,
    "",
    buildPlainText(f),
  ].join("\n");
}

// src/lib/mailto.ts (add to the bottom)

function buildSubject(f: EnquiryFields): string {
  return `Enquiry: ${f.studentName || "New student"}${f.preferredClass ? ` — ${f.preferredClass}` : ""}`;
}

/** Gmail compose — works in any browser if the user is signed into Google. */
export function buildGmailComposeUrl(f: EnquiryFields, to: string = CLUB_EMAIL): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
    su: buildSubject(f),
    body: buildPlainText(f),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/** Outlook web compose — works if the user is signed into Microsoft 365 / Outlook.com. */
export function buildOutlookComposeUrl(f: EnquiryFields, to: string = CLUB_EMAIL): string {
  const params = new URLSearchParams({
    to,
    subject: buildSubject(f),
    body: buildPlainText(f),
  });
  return `https://outlook.office.com/mail/deeplink/compose?${params.toString()}`;
}