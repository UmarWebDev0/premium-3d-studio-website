/** Single source of truth for studio identity. Replace the placeholders before going live. */
export const SITE = {
  name: "Vermeil",
  descriptor: "Creative Digital Studio",
  // Placeholder contact details — swap for your real ones.
  email: "hello@yourdomain.com",
  phone: "Add your phone number",
  location: "Add your city · Working worldwide",
  hours: "Mon – Fri, add your hours",
  socials: ["Instagram", "LinkedIn", "Behance", "GitHub"].map((label) => ({ label, url: "" })),
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Process", to: "/process" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];
