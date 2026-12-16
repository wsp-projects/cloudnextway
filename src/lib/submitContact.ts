export interface ContactSubmissionPayload {
  name: string;
  email: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  source: string;
}

export async function submitContactInquiry(
  payload: ContactSubmissionPayload
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      return {
        ok: false,
        error: data.error || "Unable to send your inquiry right now.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error while sending your inquiry. Please try again.",
    };
  }
}
