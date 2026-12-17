const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export type EnquiryPayload = {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  studentAge: string;
  belt: string;
  preferredClass: string;
  message: string;
  photoConsent: boolean;
  /** Honeypot — must always be empty. */
  website?: string;
  /** Milliseconds between page load and submit, used as a bot signal. */
  elapsedMs?: number;
};

export type EnquiryResult = { ok: true; id: string } | { ok: false; message: string };

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  // No backend yet? Fail soft so the public site still works while Phase 1 ships.
  if (!url || !anonKey) {
    console.warn(
      "[enquiries] Supabase env vars missing — submitting in demo mode. " +
        "Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY."
    );
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, id: `demo-${Date.now()}` };
  }

  try {
    const res = await fetch(`${url}/functions/v1/submit-enquiry`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${anonKey}`,
        apikey: anonKey,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[enquiries] submit failed", res.status, detail);
      return {
        ok: false,
        message:
          "We couldn't send your enquiry just now. Please call us on 0123 456 7890 or try again in a moment.",
      };
    }

    const data = (await res.json()) as { id?: string };
    return { ok: true, id: data.id ?? `enq-${Date.now()}` };
  } catch (err) {
    console.error("[enquiries] network error", err);
    return {
      ok: false,
      message:
        "We couldn't reach the server. Check your connection, or call us on 0123 456 7890.",
    };
  }
}