import type { Faq } from "./specialisations";

export type ArticleSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  reviewed: string;
  image: string;
  imageAlt: string;
  sections: ArticleSection[];
  takeaways: string[];
  faqs: Faq[];
};

export const articleCategories = [
  "Blood counts",
  "Bone marrow transplant",
  "Living with a blood disorder",
  "Understanding treatment",
] as const;

export const articles: Article[] = [
  {
    slug: "understanding-your-complete-blood-count",
    title: "Understanding your complete blood count",
    excerpt:
      "A CBC is one of the most common blood tests. Here is what haemoglobin, white cells and platelets actually tell your doctor.",
    category: "Blood counts",
    readTime: "5 min read",
    date: "2026-11-18",
    reviewed: "2026-11-20",
    image: "/images/haematology-lab.jpg",
    imageAlt: "Microscope and blood samples on a haematology laboratory bench",
    sections: [
      {
        heading: "What a CBC measures",
        paragraphs: [
          "A complete blood count looks at the three main cell types in blood: red cells that carry oxygen, white cells that fight infection, and platelets that help clotting. Each result is compared with a reference range for your age and sex.",
          "One number in isolation rarely tells the whole story. Doctors read the CBC together with your symptoms, a blood film, and previous results to see whether a value is stable or changing.",
        ],
        bullets: [
          "Haemoglobin — oxygen-carrying protein in red cells",
          "MCV — average red cell size, useful for classifying anaemia",
          "White cell count and differential — infection and immune clues",
          "Platelets — clotting cells, affected by infection, immunity and marrow conditions",
        ],
      },
      {
        heading: "When a result needs a closer look",
        paragraphs: [
          "A single mildly abnormal value is often temporary. Persistent abnormalities, very low counts, or a combination of changes across cell lines deserve haematology review.",
          "Bring your old reports. A platelet count that has fallen over months means something different from the same count on a single test.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not start iron, vitamin B12 or folic acid on your own just because a number looks low. Iron can build up when it is not needed, and the wrong supplement can mask the real cause. Confirm the deficiency first.",
        ],
      },
    ],
    takeaways: [
      "A CBC is read as a pattern, not as one isolated number.",
      "Trends over time are often more useful than a single report.",
      "Do not self-treat abnormal counts without confirming the cause.",
    ],
    faqs: [
      { q: "Do I need to fast for a CBC?", a: "Usually no. A CBC can be done at any time. If iron studies are also ordered, your doctor will tell you about fasting." },
      { q: "Can stress change my blood count?", a: "Stress and infection can temporarily raise white cells and affect other counts. That is why a repeat test is often advised." },
    ],
  },
  {
    slug: "preparing-for-a-bone-marrow-transplant-consultation",
    title: "Preparing for a bone marrow transplant consultation",
    excerpt:
      "What to bring, what the team will assess, and the questions worth asking before you decide on a transplant.",
    category: "Bone marrow transplant",
    readTime: "6 min read",
    date: "2026-10-29",
    reviewed: "2026-11-02",
    image: "/images/transplant-unit.jpg",
    imageAlt: "Modern bone marrow transplant isolation room with a hospital bed",
    sections: [
      {
        heading: "What the consultation is for",
        paragraphs: [
          "A transplant consultation is not an instruction to proceed. It is an assessment of whether transplant is the best option for your diagnosis, whether a suitable donor exists, and whether your body can tolerate the treatment.",
          "The team reviews your diagnosis, disease status, previous treatments and general health. Heart, lung, liver and kidney tests are commonly part of the work-up.",
        ],
      },
      {
        heading: "What to bring",
        paragraphs: [
          "Bring copies of your diagnosis reports, biopsy and genetic results, treatment summaries and a list of current medicines. If a family donor is being considered, their details and availability help the discussion.",
        ],
        bullets: [
          "Biopsy, blood and marrow reports",
          "Discharge summaries and chemotherapy records",
          "Current prescriptions and allergy list",
          "Questions you want answered — in writing",
        ],
      },
      {
        heading: "Questions worth asking",
        paragraphs: [
          "Ask what the goal of transplant is for your condition, what the likely hospital stay is, and what the main risks are in your case. Ask about cost, insurance and cashless facilities, and what follow-up will look like.",
          "It is reasonable to take time to think. A second opinion is a normal part of serious decisions.",
        ],
      },
    ],
    takeaways: [
      "A transplant consultation is an assessment, not a commitment.",
      "Reports and treatment records let the team estimate risk more accurately.",
      "Ask about goals, risks, cost and follow-up before deciding.",
    ],
    faqs: [
      { q: "How is a donor found?", a: "Siblings are tested first. If no sibling matches, parents, children or unrelated donor registries can be searched. Half-matched transplants are also possible." },
      { q: "How long does the work-up take?", a: "Usually one to two weeks, depending on test availability and your general health." },
    ],
  },
  {
    slug: "living-well-with-thalassaemia",
    title: "Living well with thalassaemia: a practical guide",
    excerpt:
      "Regular transfusions and iron chelation can keep thalassaemia well controlled. A guide for patients and families.",
    category: "Living with a blood disorder",
    readTime: "5 min read",
    date: "2026-09-24",
    reviewed: "2026-09-28",
    image: "/images/blood-tubes.jpg",
    imageAlt: "Gloved hands handling blood collection tubes in a laboratory",
    sections: [
      {
        heading: "Keeping transfusions on schedule",
        paragraphs: [
          "For thalassaemia major and some severe thalassaemia intermedia, regular transfusions keep haemoglobin at a level that supports growth, school and work. Missing appointments can lead to tiredness and complications.",
          "Your team will set a haemoglobin target for you, usually before each transfusion, and adjust the interval as needed.",
        ],
      },
      {
        heading: "Why iron chelation matters",
        paragraphs: [
          "Every transfused unit adds iron that the body cannot remove on its own. Over years, excess iron can affect the heart, liver and hormone glands. Chelation medicines remove that iron and are a core part of treatment.",
          "Take chelation as prescribed and keep monitoring appointments — blood tests, heart and liver checks and an MRI iron assessment when advised.",
        ],
        bullets: [
          "Do not skip chelation because you feel well",
          "Tell your doctor about new medicines or supplements",
          "Keep vaccinations up to date",
          "Ask about bone marrow transplant early if it may be an option",
        ],
      },
      {
        heading: "For families",
        paragraphs: [
          "Thalassaemia is inherited. Testing parents and siblings and speaking with a genetic counsellor helps families plan. Children with well-controlled thalassaemia can attend school, play and grow normally.",
        ],
      },
    ],
    takeaways: [
      "Regular transfusions plus chelation are the foundation of thalassaemia care.",
      "Iron overload can be silent — monitoring is essential even when you feel well.",
      "Bone marrow transplant can be curative for selected patients and is best discussed early.",
    ],
    faqs: [
      { q: "Can people with thalassaemia exercise?", a: "Yes, with a plan suited to your heart function and haemoglobin level. Your doctor will advise." },
      { q: "Is genetic counselling available for families?", a: "Yes. Testing and counselling help couples and families understand inheritance and options." },
    ],
  },
  {
    slug: "dengue-and-low-platelets-when-to-worry",
    title: "Dengue and low platelets: when to worry",
    excerpt:
      "Most platelet drops in dengue recover without transfusions. Knowing the warning signs is what keeps patients safe.",
    category: "Blood counts",
    readTime: "4 min read",
    date: "2026-08-14",
    reviewed: "2026-08-18",
    image: "/images/blood-tubes.jpg",
    imageAlt: "Blood collection tubes in a rack at a laboratory",
    sections: [
      {
        heading: "Why platelets fall in dengue",
        paragraphs: [
          "Dengue can lower platelet production and increase destruction for a few days. The count often reaches its lowest point around the time the fever settles, then recovers.",
          "A lower number on its own is not the whole picture. Doctors watch for bleeding, fluid leakage and signs of shock alongside the count.",
        ],
      },
      {
        heading: "Warning signs that need urgent care",
        paragraphs: [
          "Go to hospital promptly if you have severe abdominal pain, persistent vomiting, bleeding from the gums or nose, black stools, cold clammy skin, difficulty breathing or confusion.",
        ],
        bullets: [
          "Severe tummy pain or persistent vomiting",
          "Bleeding that does not stop",
          "Cold hands and feet, fainting or confusion",
          "Breathlessness or chest pain",
        ],
      },
      {
        heading: "What about platelet transfusions?",
        paragraphs: [
          "Platelet transfusions are not routinely needed for a low count alone. They are reserved for significant bleeding or very low counts in specific situations. Unnecessary transfusions carry their own risks.",
          "Keep hydrated, rest, take only medicines your doctor approves, and repeat the blood count as advised.",
        ],
      },
    ],
    takeaways: [
      "Dengue platelets usually recover on their own within days.",
      "Warning signs matter more than a single platelet number.",
      "Platelet transfusion is not automatic for a low count.",
    ],
    faqs: [
      { q: "Should I take paracetamol for dengue fever?", a: "Paracetamol is generally used for fever and pain. Avoid aspirin and ibuprofen unless your doctor specifically approves them, because they can increase bleeding risk." },
      { q: "How often should I repeat my platelet count?", a: "Follow your doctor's advice. Daily counts are often advised while the fever is active and the count is falling." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
