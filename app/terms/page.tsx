import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail, LegalPage, type LegalSection } from "@/components/LegalPage";
import { legalPageJsonLd, serializeJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const description =
  "The terms for using Kinsena, the payroll and timekeeping service for Philippine businesses.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_PH",
    url: "/terms",
    title: `Terms of Service | ${site.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms of Service | ${site.name}`,
    description,
  },
};

const sections: LegalSection[] = [
  {
    id: "using-kinsena",
    title: "Using Kinsena",
    body: (
      <>
        <p>
          These terms apply to Kinsena: this website and the Kinsena web app. They form an agreement between Kinsena (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) and the business that signs up (&ldquo;you&rdquo;, the &ldquo;client&rdquo;), and they apply to everyone who uses Kinsena for that business.
        </p>
        <p>
          The plan, limits and fees that apply to you are those on our pricing page or in a written quote or order you accept. If a signed agreement with us says
          something different from these terms, the signed agreement wins. By using Kinsena you agree to these terms and to our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <p>
          We may update these terms. We will post changes here with a new effective date and tell client administrators about material changes before they take
          effect. Using Kinsena after that means you accept the updated terms.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Business authority and accounts",
    body: (
      <>
        <ul>
          <li>The person who signs up confirms they have authority to bind the business to these terms.</li>
          <li>Give us accurate business and contact information, and keep it current.</li>
          <li>
            Your administrators create users, assign roles and decide who can see salaries and government numbers. You are responsible for what your users do in your
            account.
          </li>
          <li>Each user must have their own account. Keep passwords private, and tell us right away if you suspect unauthorized access.</li>
          <li>
            You are responsible for having a lawful basis to process your employees&apos; information in Kinsena, and for telling them how it is used.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You must not:</p>
        <ul>
          <li>use Kinsena for anything unlawful, or to process information you have no right to process;</li>
          <li>try to access another client&apos;s data, or parts of Kinsena your role does not allow;</li>
          <li>probe, scan or test Kinsena for weaknesses, or put an unreasonable load on it, without our written permission;</li>
          <li>upload malware, or copy, modify or reverse engineer the software except where the law allows it;</li>
          <li>work around your plan&apos;s limits, share accounts between users, or resell Kinsena without a written agreement with us.</li>
        </ul>
        <p>If you find a security problem, please tell us at <ContactEmail /> and give us a reasonable time to fix it before telling anyone else.</p>
      </>
    ),
  },
  {
    id: "availability",
    title: "Platform availability",
    body: (
      <>
        <p>
          We work to keep Kinsena available and reliable, but unless a signed agreement promises a service level, we do not guarantee it will be uninterrupted or free
          of errors. We may need to take it down briefly for maintenance and will try to do so outside payroll cutoffs and tell you in advance when we can.
        </p>
        <p>
          We improve Kinsena over time and may change or retire features. If we remove something important to your plan, we will tell you in advance.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <>
        <p>
          Kinsena, including the software, design, logo and documentation, belongs to us. We give you a non-exclusive, non-transferable right to use it for your
          business while your subscription is active.
        </p>
        <p>
          Your data belongs to you. You allow us to host, copy and process it only as needed to provide Kinsena to you and as described in our Privacy Policy. If you
          send us suggestions, we may use them without owing you anything.
        </p>
      </>
    ),
  },
  {
    id: "electronic-transactions",
    title: "Electronic transactions and notices",
    body: (
      <>
        <p>
          You agree to do business with us electronically. Under the Electronic Commerce Act of 2000 (Republic Act No. 8792), electronic records, approvals and
          signatures made in or through Kinsena have the same legal effect as their paper versions.
        </p>
        <p>
          We send notices to your administrators&apos; email addresses or show them in the app. A notice by email counts as received when sent to the latest address
          you gave us. Send notices to us at <ContactEmail />.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers and liability",
    body: (
      <>
        <p>
          <strong>You stay responsible for your payroll and filings.</strong> Kinsena computes pay, contributions and taxes from the settings, rates and government
          tables in your account. The SSS, PhilHealth, Pag-IBIG and tax tables can be edited, and you must check that they match current government issuances. Review
          payroll results, payslips, remittances and BIR forms before you pay employees or file with any agency.
        </p>
        <p>
          To the extent the law allows, Kinsena is provided without warranties beyond those in these terms, and neither side is liable for indirect or consequential
          losses, such as lost profits or penalties caused by information the other side supplied. Our total liability for any claim is limited to the fees you paid us
          for Kinsena in the 12 months before the claim arose.
        </p>
        <p>Nothing in these terms limits liability that cannot be limited under Philippine law, such as liability for fraud or gross negligence.</p>
      </>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <>
        <ul>
          <li>You can stop using Kinsena at any time by telling us. Fees already paid are not refunded unless your agreement says otherwise.</li>
          <li>
            We may suspend access if fees are unpaid, if these terms are seriously breached, or if needed to protect Kinsena or other clients. Where we reasonably can,
            we will warn you first and give you time to fix the problem.
          </li>
          <li>We may end the agreement with 30 days&apos; notice, or immediately for a serious breach that is not fixed after notice.</li>
          <li>
            After your account closes you have 30 days to export your reports. We then delete your data as described in our{" "}
            <Link href="/privacy#delete-your-data">Privacy Policy</Link>.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law, complaints, and contact",
    body: (
      <>
        <p>
          These terms are governed by the laws of the Republic of the Philippines. If you have a complaint, email us at <ContactEmail /> first and we will try to
          resolve it with you in good faith. If we cannot, either side may bring the matter to the proper courts of the Philippines.
        </p>
        <p>Privacy complaints can also be filed with the National Privacy Commission.</p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(legalPageJsonLd("Terms of Service", "/terms", description)) }}
      />
      <LegalPage
        title="Terms of Service"
        intro={<p>These terms explain how your business may use Kinsena and what each of us is responsible for. Please read them with our Privacy Policy.</p>}
        sections={sections}
      />
    </>
  );
}
