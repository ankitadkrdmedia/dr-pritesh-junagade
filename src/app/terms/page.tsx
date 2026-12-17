import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing your use of Dr. Pritesh Junagade's website and its educational content.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      slug="terms"
      eyebrow="Legal"
      title="Terms of use"
      description="By using this website you agree to these terms. Please read them alongside our medical disclaimer."
      sections={[
        {
          heading: "Acceptance of these terms",
          paragraphs: [
            "This website is provided by the clinic of Dr. Pritesh Junagade, Nashik, for general information and to help patients and referring doctors make contact. By accessing or using the website, you agree to these terms. If you do not agree, please do not use the website.",
          ],
        },
        {
          heading: "No doctor–patient relationship",
          paragraphs: [
            "Using this website, reading its content, submitting a form or sending a WhatsApp or email message does not create a doctor–patient relationship. A relationship begins only after a formal consultation and appropriate registration with the clinic.",
          ],
        },
        {
          heading: "Educational information only",
          paragraphs: [
            "All content on this website — including condition guides, specialisation pages and blog articles — is for general education. It is not a diagnosis, prescription or treatment plan. Always seek advice from a qualified doctor about your own health. In an emergency, go to the nearest hospital.",
          ],
        },
        {
          heading: "Appointments and requests",
          paragraphs: [
            "Submitting a form is a request, not a confirmed booking. Clinic hours, availability and fees may change. While the clinic reviews messages promptly, the website does not provide urgent medical advice and messages may not be monitored outside working hours.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "The name, logo, text, illustrations and design on this website are protected by applicable law. You may share links to the website and print pages for personal, non-commercial use. Republishing or reproducing content in bulk requires written permission.",
          ],
        },
        {
          heading: "Acceptable use",
          bullets: [
            "Do not misuse the website or attempt to gain unauthorised access to it.",
            "Do not post or send unlawful, abusive or misleading content through our forms or messaging channels.",
            "Do not scrape or copy content for commercial use without permission.",
          ],
        },
        {
          heading: "Third-party links and services",
          paragraphs: [
            "The website may link to third-party services such as WhatsApp, email providers or mapping services. Those services are governed by their own terms, and the clinic is not responsible for them.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "The website is provided on an \"as available\" basis. To the extent permitted by law, the clinic is not liable for any loss arising from reliance on the information on this website or from inability to use it. Nothing in these terms limits rights you may have under applicable law.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of India, and disputes are subject to the jurisdiction of the courts at Nashik, Maharashtra.",
          ],
        },
      ]}
    />
  );
}
