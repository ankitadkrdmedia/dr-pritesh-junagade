import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "Important information about the educational content on Dr. Pritesh Junagade's website and when to seek urgent medical care.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      slug="disclaimer"
      eyebrow="Legal"
      title="Medical disclaimer"
      description="The information on this website is educational and does not replace medical advice. In an emergency, go to the nearest hospital."
      sections={[
        {
          heading: "General information only",
          paragraphs: [
            "Content on this website — including articles, condition guides, specialisation descriptions, FAQs and testimonials — is provided for general information and education. It is not intended to be a substitute for professional medical advice, diagnosis or treatment.",
          ],
        },
        {
          heading: "Individual results vary",
          paragraphs: [
            "Blood conditions affect people differently. Treatment options, response and outcomes depend on the exact diagnosis, test results, age, other health conditions and personal preferences. Nothing on this website should be taken as a guarantee that a particular treatment will work for you.",
          ],
        },
        {
          heading: "Always seek personalised advice",
          paragraphs: [
            "Before making any decision about your health, speak with a qualified doctor who knows your medical history. Do not ignore advice you have received from a healthcare professional, and do not delay seeking it, because of something you have read here.",
          ],
        },
        {
          heading: "Emergencies",
          paragraphs: [
            "This website and its contact forms are not monitored for emergencies. If you have severe symptoms — such as heavy bleeding, difficulty breathing, a high fever, sudden weakness or confusion — go immediately to the nearest hospital emergency department or call for emergency medical help.",
          ],
        },
        {
          heading: "Medicines and dosages",
          paragraphs: [
            "Never start, stop or change the dose of any medicine based on content from this website. Always confirm medicines and dosages with your treating doctor or pharmacist.",
          ],
        },
        {
          heading: "External links and third-party content",
          paragraphs: [
            "Where this website links to other websites or resources, those are provided for convenience. The clinic does not control their content and is not responsible for it. A link does not imply endorsement.",
          ],
        },
        {
          heading: "Testimonials",
          paragraphs: [
            "Patient stories are shared with documented written consent and may be edited for length and privacy without changing meaning. They describe individual experiences and are not clinical evidence or promises of outcome.",
          ],
        },
      ]}
    />
  );
}
