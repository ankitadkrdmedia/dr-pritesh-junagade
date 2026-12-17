import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Dr. Pritesh Junagade's clinic collects, uses and protects your personal and health information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      slug="privacy-policy"
      eyebrow="Legal"
      title="Privacy policy"
      description="Your privacy matters. This policy explains what information this website collects, how it is used, and the choices you have."
      sections={[
        {
          heading: "Who we are",
          paragraphs: [
            "This website is operated by the clinic of Dr. Pritesh Junagade, haematologist, haemato-oncologist and bone marrow transplant specialist, based at Lotus Hospital, Nashik, Maharashtra, India.",
            "This policy applies to information collected through this website. It is a template prepared for the website and should be reviewed by a legal advisor before launch.",
          ],
        },
        {
          heading: "Information we collect",
          paragraphs: ["We aim to collect only the information needed to respond to your request."],
          bullets: [
            "Details you enter in forms — such as your name, phone number, email address, age, preferred language and the reason for your enquiry.",
            "Health information you choose to share with us — such as symptoms, reports or a diagnosis, when asking for an appointment, transplant opinion or referral.",
            "Basic technical information automatically generated when you browse — such as browser type, device type and pages visited, where analytics are enabled.",
          ],
        },
        {
          heading: "How forms work on this website",
          paragraphs: [
            "This website does not store form submissions in a database. When you complete an appointment, referral or other form, the website composes a message on your device and opens WhatsApp or your email app so you can send it to the clinic yourself.",
            "Your message is transmitted through WhatsApp or email only when you press send. WhatsApp and email providers have their own privacy policies that apply to that transmission.",
          ],
        },
        {
          heading: "How we use your information",
          bullets: [
            "To contact you about your appointment, referral or query.",
            "To arrange consultations, tests and treatment planning.",
            "To keep appropriate clinical records as required for medical care.",
            "To improve the content and usability of this website.",
            "To send occasional educational newsletters only if you have subscribed and consented.",
          ],
        },
        {
          heading: "Sharing your information",
          paragraphs: [
            "We do not sell your personal information. With your consent, health information may be shared with members of your care team — such as the hospital, laboratory, blood bank or a referring doctor — to provide treatment. We may also share information where required by law or a valid legal request.",
          ],
        },
        {
          heading: "Data security and retention",
          paragraphs: [
            "We take reasonable steps to protect your information. No method of transmission over the internet is completely secure, so please avoid sending highly sensitive details through public channels unless the clinic asks for them. Clinical records are retained for as long as required by applicable law and professional obligations.",
          ],
        },
        {
          heading: "Your choices",
          paragraphs: [
            "You may ask us to access, correct or remove the information you have sent us, subject to legal and clinical record-keeping requirements. You can unsubscribe from newsletters at any time. To make a request, contact the clinic using the details on this page.",
          ],
        },
        {
          heading: "Children's privacy",
          paragraphs: [
            "Young patients are often cared for at this clinic. Information about a child should be provided by a parent or legal guardian.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy from time to time. The latest version will always be posted on this page with the date it was last updated.",
          ],
        },
      ]}
    />
  );
}
