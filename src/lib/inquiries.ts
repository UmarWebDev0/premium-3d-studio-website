/** Local-only storage used until a backend is connected. Nothing leaves the browser. */
export type Inquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  services: string[];
  timeline: string;
  budget: string;
  message: string;
  status: "New" | "Reviewing" | "Quoted" | "Closed";
};

const KEY = "vermeil.inquiries";

export function readInquiries(): Inquiry[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function writeInquiries(list: Inquiry[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export const inquiryText = (i: Inquiry) =>
  [
    `Name: ${i.name}`,
    `Email: ${i.email}`,
    i.company ? `Company: ${i.company}` : null,
    i.phone ? `Phone: ${i.phone}` : null,
    `Services: ${i.services.join(", ")}`,
    i.timeline ? `Timeline: ${i.timeline}` : null,
    i.budget ? `Budget: ${i.budget}` : null,
    "",
    i.message,
  ]
    .filter((l) => l !== null)
    .join("\n");
