/**
 * Sample testimonial content for layout purposes only.
 * Replace with consented patient feedback before launch — never publish
 * a quote without documented written consent.
 */
export type Testimonial = {
  initials: string;
  condition: string;
  year: string;
  quote: string;
  location?: string;
};

export const testimonials: Testimonial[] = [
  {
    initials: "R. M.",
    condition: "Bone marrow transplant",
    year: "2025",
    quote:
      "We came for a transplant opinion after a diagnosis of aplastic anaemia. Dr. Junagade took the time to explain the procedure, the risks and the cost in a way our whole family understood. The care and follow-up gave us confidence when we needed it most.",
  },
  {
    initials: "S. P.",
    condition: "Thalassaemia",
    year: "2024",
    quote:
      "My daughter has been under his care for her thalassaemia for several years. The transfusion plan and iron chelation are explained clearly every time, and he always listens to our concerns. She is growing up normally and attends school regularly.",
  },
  {
    initials: "A. K.",
    condition: "Deep vein thrombosis",
    year: "2025",
    quote:
      "I was referred with a clot in my leg and was worried about taking blood thinners. Dr. Junagade explained why the medicine was needed, how long I would take it and what warning signs to watch for. The follow-up was thorough and reassuring.",
  },
  {
    initials: "V. D.",
    condition: "Multiple myeloma",
    year: "2024",
    quote:
      "The diagnosis was frightening, but every step of treatment was explained before it started — what it would do, the side effects and what it would cost. The team helped us manage the treatment and stay hopeful.",
  },
  {
    initials: "M. J.",
    condition: "Acute leukaemia",
    year: "2025",
    quote:
      "We were advised to seek a second opinion and we are glad we did. Dr. Junagade went through the reports in detail and gave us a clear plan without creating false hope. The support during chemotherapy was exceptional.",
  },
  {
    initials: "N. S.",
    condition: "Low platelets",
    year: "2024",
    quote:
      "During dengue my platelet count dropped and I panicked. I was seen the same day and told exactly what to monitor at home and when to return. The reassurance and clear advice made a difficult week much easier.",
  },
];

export const testimonialConditions = [
  "All",
  "Bone marrow transplant",
  "Thalassaemia",
  "Deep vein thrombosis",
  "Multiple myeloma",
  "Acute leukaemia",
  "Low platelets",
] as const;
