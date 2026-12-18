import type { Metadata } from "next";
import { ContactEmail, LegalPage, type LegalSection } from "@/components/LegalPage";
import { legalPageJsonLd, serializeJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const description =
  "How Kinsena collects, uses, protects and deletes personal information, under the Philippine Data Privacy Act of 2012.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_PH",
    url: "/privacy",
    title: `Privacy Policy | ${site.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${site.name}`,
    description,
  },
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are and when this applies",
    body: (
      <>
        <p>
          Kinsena (&ldquo;Kinsena&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) provides web-based timekeeping, payroll and government reporting for businesses in the
          Philippines. Kinsena is made up of this website and the Kinsena web app used by HR and payroll teams.
        </p>
        <p>This policy applies to:</p>
        <ul>
          <li>people who visit this website or contact us, for example to book a demo;</li>
          <li>people who use Kinsena for a business that subscribes to it (our &ldquo;clients&rdquo;), such as administrators, HR, payroll officers and timekeepers;</li>
          <li>employees whose records a client keeps in Kinsena.</li>
        </ul>
        <p>
          It does not cover how a client handles employee information outside Kinsena. That is governed by the client&apos;s own privacy notice. We follow the Data
          Privacy Act of 2012 (Republic Act No. 10173), its Implementing Rules and Regulations, and the issuances of the National Privacy Commission (NPC).
        </p>
      </>
    ),
  },
  {
    id: "our-role",
    title: "Our role",
    body: (
      <>
        <p>
          <strong>For employee and payroll records, the client decides and we process.</strong> The client is the personal information controller: it decides which
          employees to add, what to record and why. Kinsena is a personal information processor: we store and process that information only to provide the service, on
          the client&apos;s documented instructions.
        </p>
        <p>
          <strong>For our own records, we decide.</strong> We are the personal information controller for information about website visitors, people who contact us, and
          the business details and user accounts we need to run each client&apos;s subscription.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>
          <strong>When you contact us:</strong> your name, work email, phone number, company, position and anything you write to us.
        </p>
        <p>
          <strong>User accounts:</strong> name, username, email, role and permissions, and the password you choose, which we store only in hashed form. We record when a
          user signs in and keep an activity log of key actions in the app, such as posting a payroll or changing a salary.
        </p>
        <p>
          <strong>Employee and payroll records a client enters,</strong> which can include:
        </p>
        <ul>
          <li>name, employee number, birth date, sex, civil status, address and contact details;</li>
          <li>employment details: company, branch, department, position, employment status, hire and separation dates;</li>
          <li>pay details: salary or rate, allowances, deductions, loans, payment method and payroll results;</li>
          <li>government numbers: TIN, SSS, PhilHealth and Pag-IBIG numbers, and tax status;</li>
          <li>attendance: punch times from biometric exports, schedules, leaves, overtime and daily time records;</li>
          <li>documents a client uploads to an employee&apos;s file, and signature images of the client&apos;s signatories for BIR forms.</li>
        </ul>
        <p>
          Kinsena reads the punch times exported from biometric devices. It does not receive or store fingerprints, face scans or other biometric templates.
        </p>
        <p>
          <strong>Technical information:</strong> our hosting providers keep standard server logs (IP address, browser and the pages or endpoints requested). Kinsena uses
          your IP address for a short time to limit repeated failed sign-in attempts.
        </p>
      </>
    ),
  },
  {
    id: "delete-your-data",
    title: "How to delete your data",
    body: (
      <>
        <p>
          <strong>If you are an employee of a client,</strong> ask your employer first. Your employer controls your records in Kinsena and may need to keep payroll and
          tax records for the periods the law requires. If you contact us, we will pass your request to your employer and help them act on it.
        </p>
        <p>
          <strong>If you are a client,</strong> your administrators can correct records and deactivate users in the app. To delete your whole account, email us from an
          administrator&apos;s address. You can export your reports first. We delete your data from our live systems within 60 days after your account closes, and
          from backups within a further 30 days, unless the law requires us to keep something longer.
        </p>
        <p>
          <strong>If you contacted us or booked a demo,</strong> email <ContactEmail /> and we will delete what we hold about you and confirm when it is done.
        </p>
      </>
    ),
  },
  {
    id: "sensitive-information",
    title: "Sensitive personal information",
    body: (
      <>
        <p>
          Under the Data Privacy Act, government-issued numbers (TIN, SSS, PhilHealth, Pag-IBIG), age, civil status and some leave reasons are sensitive personal
          information. Payroll cannot be run or reported to the government without some of them.
        </p>
        <ul>
          <li>We process sensitive personal information only to compute payroll and produce the reports and forms the client asks for.</li>
          <li>Access inside a client&apos;s account follows the roles and permissions the client sets, so salaries and government numbers can be limited to the people who need them.</li>
          <li>We do not sell it, use it for advertising, or use it to build profiles of employees for our own purposes.</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use information",
    body: (
      <>
        <p>We use information to:</p>
        <ul>
          <li>provide Kinsena: compute timekeeping and payroll, generate payslips, journals, government reports and BIR forms;</li>
          <li>keep accounts secure, for example by checking sign-ins and logging key actions;</li>
          <li>answer questions, run demos and give support;</li>
          <li>tell clients about their subscription, changes to the service and security matters;</li>
          <li>keep the service reliable and improve it, using aggregated information that does not identify employees;</li>
          <li>meet our legal obligations and protect our rights.</li>
        </ul>
        <p>
          Our basis for processing is the contract with the client, the client&apos;s legal obligations as an employer, our legitimate interest in running a secure
          service, and, where needed, consent.
        </p>
      </>
    ),
  },
  {
    id: "client-data",
    title: "Customer and client data",
    body: (
      <>
        <p>
          The records a client puts into Kinsena belong to the client. We process them only to provide the service. Our team looks at a client&apos;s data only when
          needed to give support the client asked for, to fix a problem, to keep the service secure, or when the law requires it. Everyone on our team who can access
          client data is bound to keep it confidential.
        </p>
        <p>
          The client is responsible for having a lawful basis to process its employees&apos; information, for telling employees how their information is used,
          and for the accuracy of what it enters.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies, analytics, and advertising",
    body: (
      <>
        <p>
          This website does not set cookies and does not use analytics, advertising or tracking tools. The Kinsena web app keeps you signed in by storing a sign-in
          token in your browser&apos;s local storage. It is removed when you sign out. We do not use advertising cookies or share information with advertising networks.
        </p>
        <p>If we add analytics in the future, we will update this policy first.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <>
        <p>We protect information with organizational, physical and technical measures, including:</p>
        <ul>
          <li>encrypted connections (HTTPS) between your browser and Kinsena, and encrypted connections to the database;</li>
          <li>passwords stored only as hashes;</li>
          <li>role-based access with per-user permissions, set by each client;</li>
          <li>an activity log of key actions, and limits on repeated failed sign-ins;</li>
        </ul>
        <p>No system is completely secure. Keep your password private and tell us right away if you think your account has been misused.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing and service providers",
    body: (
      <>
        <p>We do not sell personal information. We share it only:</p>
        <ul>
          <li>
            with service providers that host Kinsena for us: Render (application and website servers) and TiDB Cloud by PingCAP on Amazon Web Services (database).
            Both currently run in Singapore, so information is stored outside the Philippines. We choose providers that protect information to standards at least
            equal to ours, and they may use it only to provide their service to us;
          </li>
          <li>when the client tells us to, for example when it downloads a government file and submits it;</li>
          <li>when the law, a court or a government agency requires it;</li>
          <li>with a buyer or successor if Kinsena is sold or merged, who must keep protecting it under this policy.</li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    title: "Retention",
    body: (
      <>
        <ul>
          <li>Client records are kept while the client&apos;s account is active, then deleted as described in &ldquo;How to delete your data&rdquo;.</li>
          <li>Activity log history is kept for the period included in the client&apos;s plan.</li>
          <li>Information from people who contacted us is kept for up to two years after our last contact, unless they become a client.</li>
          <li>Server logs kept by our hosting providers are kept for their standard periods.</li>
        </ul>
        <p>
          Employers must keep payroll and tax records for the periods set by the Labor Code and BIR regulations. Clients should export what they need to keep before
          closing their account.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the Data Privacy Act you have the right to:</p>
        <ul>
          <li>be informed about how your personal information is processed;</li>
          <li>access your personal information and correct it if it is wrong;</li>
          <li>object to processing, and ask for it to be erased or blocked where the law allows;</li>
          <li>get a copy of your information in a commonly used format (data portability);</li>
          <li>be indemnified for damages from inaccurate or unauthorized use;</li>
          <li>file a complaint with the National Privacy Commission.</li>
        </ul>
        <p>
          To use these rights, email <ContactEmail />. If your records are held by an employer that uses Kinsena, we will forward your request to them, since they
          decide on those records, and help them respond.
        </p>
      </>
    ),
  },
  {
    id: "security-incidents",
    title: "Security incidents",
    body: (
      <p>
        If a security incident affects personal information in Kinsena, we will contain it, investigate it and tell the affected clients without undue delay, with the
        details they need to meet their own obligations. Where we are the personal information controller, we will notify the National Privacy Commission and the
        affected people within the periods the NPC requires.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Updates",
    body: (
      <p>
        We may update this policy as Kinsena or the law changes. We will post the new version here with a new effective date. If a change materially affects how we
        handle client data, we will tell client administrators by email or in the app before it takes effect.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(legalPageJsonLd("Privacy Policy", "/privacy", description)) }}
      />
      <LegalPage
        title="Privacy Policy"
        intro={
          <p>
            This policy explains what personal information Kinsena handles, why, and what you can do about it. Questions and requests go to our Data Protection Officer at{" "}
            <ContactEmail />.
          </p>
        }
        sections={sections}
      />
    </>
  );
}
