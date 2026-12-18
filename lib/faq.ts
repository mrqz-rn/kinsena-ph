export type FaqItem = {
  q: string;
  a: string;
};

/** Shared between the FAQ section and FAQPage structured data so they never drift. */
export const faqs: FaqItem[] = [
  {
    q: "Which biometric devices does it work with?",
    a: "Any device that exports a text file with the biometric ID and the punch time, separated by tabs, commas, semicolons or spaces. Re-uploading the same file skips punches already loaded.",
  },
  {
    q: "Can it pay both monthly and daily rated employees?",
    a: "Yes. Pay classes set the frequency and rate type, and each pay template decides which amount SSS, PhilHealth, Pag-IBIG and tax are computed on and in which cutoff.",
  },
  {
    q: "What happens if we find a mistake after computing?",
    a: "Until the journal is posted you can recompute, or reject it with a reason, which clears the unposted results. A posted last pay can only be undone by someone given that permission, and the reason is kept.",
  },
  {
    q: "Who can see salaries?",
    a: "Only the roles you allow. Each role gets the modules and actions you tick, and you can add or remove access for one person without changing their role. Non-HR roles only see employee lookup fields, never salaries, bank accounts or statutory numbers.",
  },
  {
    q: "How are sign-ins and payroll data protected?",
    a: "Staff accounts support two-factor authentication with Google Authenticator (or any TOTP app) plus eight single-use recovery codes, enforced server-side before a session token is issued. Web requests and JSON responses are also encrypted with ephemeral ECDH and AES-256-GCM session keys over HTTPS, and admin password resets require a new password on next sign-in.",
  },
  {
    q: "Can we take the numbers out?",
    a: "Journals, reports and the 13th month list export to Excel. The 2316 comes out as a PDF on the official form.",
  },
  {
    q: "We started mid-year. Will the 13th month be right?",
    a: "Add the earlier months as 13th month adjustments when you go live. They are added to what Kinsena computes from the payrolls it ran.",
  },
];
