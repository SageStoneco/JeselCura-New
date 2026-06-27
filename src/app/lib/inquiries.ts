// Contact inquiry data layer.
//
// This is the single place that talks to the backend. Today it persists to
// localStorage so the contact form and /inbox work end-to-end immediately.
// Once Supabase is connected, the two functions below are swapped to call the
// edge function (POST/GET /make-server-<id>/inquiries) — nothing else changes.

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  company?: string;
  website?: string;
  topic?: string;
  budget?: string;
  message: string;
  createdAt: string;
};

export type InquiryInput = Omit<Inquiry, "id" | "createdAt">;

const STORAGE_KEY = "jc_inquiries";

function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

export async function submitInquiry(input: InquiryInput): Promise<Inquiry> {
  await delay(900); // simulate network latency / loading state

  const inquiry: Inquiry = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = getStored();
    existing.unshift(inquiry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage failures — submission UX should still succeed
  }

  return inquiry;
}

export async function listInquiries(): Promise<Inquiry[]> {
  await delay(400);
  return getStored();
}

function getStored(): Inquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Inquiry[]) : [];
  } catch {
    return [];
  }
}
