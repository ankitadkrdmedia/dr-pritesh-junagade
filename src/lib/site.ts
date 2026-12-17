/**
 * Central site configuration.
 *
 * ⚠️ PLACEHOLDERS — confirm every value below with the clinic before launch.
 * Phone numbers, email, consultation hours and the exact hospital address
 * were not supplied in the brief.
 */
export const site = {
  name: "Dr. Pritesh Junagade",
  fullTitle: "Dr. Pritesh Junagade | Haematologist, Haemato-Oncologist & Bone Marrow Transplant Specialist, Nashik",
  descriptor: "Haematologist • Haemato-Oncologist • Bone Marrow Transplant Specialist",
  tagline: "Expertise with Compassion.",
  brandLine:
    "Specialised care for blood disorders, blood cancers and bone marrow conditions.",
  address: {
    hospital: "Lotus Hospital",
    line1: "Lotus Hospital, Nashik–Pune Road",
    line2: "Nashik, Maharashtra 422007, India",
    city: "Nashik",
  },
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsapp: "+91 00000 00000",
  whatsappHref: "https://wa.me/910000000000",
  email: "appointments@drpriteshjunagade.com",
  emailHref: "mailto:appointments@drpriteshjunagade.com",
  hours: [
    { day: "Monday – Friday", time: "10:00 am – 6:00 pm" },
    { day: "Saturday", time: "10:00 am – 2:00 pm" },
    { day: "Sunday", time: "Closed" },
  ],
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Lotus+Hospital+Nashik",
  domain: "drpriteshjunagade.com",
  socials: [
    { label: "LinkedIn", href: "#", icon: "linkedin" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "YouTube", href: "#", icon: "youtube" },
  ],
} as const;

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Specialisations", href: "/specialisations" },
  { label: "Conditions", href: "/conditions" },
  {
    label: "Bone Marrow Transplant",
    href: "/specialisations/bone-marrow-transplantation",
  },
  { label: "Patient Care", href: "/patient-care" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/location" },
] as const;

export const footerLinks = {
  explore: [
    { label: "About Dr. Pritesh", href: "/about" },
    { label: "Specialisations", href: "/specialisations" },
    { label: "Conditions we treat", href: "/conditions" },
    { label: "Bone marrow transplant", href: "/specialisations/bone-marrow-transplantation" },
    { label: "Blog & insights", href: "/blog" },
  ],
  patients: [
    { label: "Patient care", href: "/patient-care" },
    { label: "Book an appointment", href: "/appointment" },
    { label: "Patient testimonials", href: "/testimonials" },
    { label: "For referring doctors", href: "/referrals" },
    { label: "Visit Lotus Hospital", href: "/location" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms of use", href: "/terms" },
    { label: "Medical disclaimer", href: "/disclaimer" },
  ],
};

export const medicalDisclaimer =
  "The information on this website is educational and does not replace medical advice. In an emergency, go to the nearest hospital.";
