export type Faq = { q: string; a: string };

export type Speciality = {
  slug: string;
  title: string;
  short: string;
  icon: string;
  summary: string;
  whoNeeds: string[];
  conditions: { label: string; href?: string }[];
  diagnosis: string[];
  treatments: string[];
  expect: { title: string; text: string }[];
  faqs: Faq[];
  image: string;
  imageAlt: string;
};

export const specialities: Speciality[] = [
  {
    slug: "clinical-haematology",
    title: "Clinical Haematology",
    short: "Diagnosis and medical care for disorders of the blood, marrow and clotting system.",
    icon: "Droplet",
    summary:
      "Clinical haematology looks after the whole blood system — red cells, white cells, platelets and the proteins that control clotting. Care starts with the right diagnosis and a clear, understandable treatment plan.",
    whoNeeds: [
      "Adults with unexplained anaemia, low platelets or abnormal blood counts",
      "People with a blood clotting or bleeding problem",
      "Patients referred after an abnormal blood test or blood film",
      "Anyone who needs a second opinion on a haematology diagnosis",
    ],
    conditions: [
      { label: "Anaemia", href: "/conditions/anaemia" },
      { label: "Low platelets including dengue", href: "/conditions/low-platelets-dengue" },
      { label: "Aplastic anaemia", href: "/conditions/aplastic-anaemia" },
      { label: "Deep vein thrombosis", href: "/conditions/deep-vein-thrombosis" },
      { label: "Haemophilia", href: "/conditions/haemophilia" },
    ],
    diagnosis: [
      "Complete blood count (CBC) with a peripheral blood film review",
      "Bone marrow aspiration or biopsy when the counts need a closer look",
      "Iron studies, vitamin B12, folate and haemolysis tests",
      "Coagulation studies and inherited bleeding disorder testing",
    ],
    treatments: [
      "Iron, vitamin and targeted replacement therapy",
      "Immunosuppressive therapy for aplastic anaemia where appropriate",
      "Clotting factor replacement and long-term bleeding disorder care",
      "Anticoagulation planning and monitoring for blood clots",
    ],
    expect: [
      { title: "Detailed review", text: "Your reports, previous prescriptions and symptoms are reviewed together — not just the latest number." },
      { title: "A clear plan", text: "You leave knowing the diagnosis, the options, and why one option is recommended." },
      { title: "Shared decisions", text: "Costs, safety and your preferences are discussed before treatment starts." },
    ],
    faqs: [
      { q: "Do I need a bone marrow test?", a: "Only when the blood counts and film do not give a clear answer. Most haematology problems are diagnosed with blood tests alone. If a marrow test is needed, local anaesthetic is used and the reason is explained first." },
      { q: "Can I bring my old reports?", a: "Yes — please bring previous blood counts, prescriptions and discharge summaries. Trends over time often matter more than a single report." },
      { q: "Is a second opinion useful?", a: "If you are unsure about a diagnosis or a proposed treatment, a second opinion is reasonable. Bring your reports and a list of your current medicines." },
    ],
    image: "/images/haematology-lab.jpg",
    imageAlt: "Haematology laboratory bench with microscope and blood samples",
  },
  {
    slug: "haemato-oncology",
    title: "Haemato-Oncology",
    short: "Specialist treatment for leukaemia, lymphoma and multiple myeloma.",
    icon: "Microscope",
    summary:
      "Haemato-oncology combines haematology with cancer medicine. It covers blood cancers and related conditions — from an accurate diagnosis and risk assessment to chemotherapy, targeted therapy and supportive care.",
    whoNeeds: [
      "People newly diagnosed with a blood cancer or a suspected one",
      "Patients with leukaemia, lymphoma or multiple myeloma",
      "Families comparing treatment options or seeking a second opinion",
      "Patients needing supportive care during or after chemotherapy",
    ],
    conditions: [
      { label: "Acute leukaemia", href: "/conditions/acute-leukaemia" },
      { label: "Chronic leukaemia", href: "/conditions/chronic-leukaemia" },
      { label: "Hodgkin lymphoma", href: "/conditions/hodgkin-lymphoma" },
      { label: "Non-Hodgkin lymphoma", href: "/conditions/non-hodgkin-lymphoma" },
      { label: "Multiple myeloma", href: "/conditions/multiple-myeloma" },
    ],
    diagnosis: [
      "Blood counts, blood film and bone marrow examination",
      "Immunophenotyping and cytogenetics on blood or marrow",
      "Imaging such as CT, PET-CT or ultrasound where indicated",
      "Lymph node biopsy for suspected lymphoma",
    ],
    treatments: [
      "Chemotherapy regimens tailored to the exact diagnosis",
      "Targeted therapy and oral medicines for suitable blood cancers",
      "Immunotherapy and supportive care to reduce complications",
      "Bone marrow transplant referral when transplant is the best option",
    ],
    expect: [
      { title: "Diagnosis explained", text: "The exact type of blood cancer matters. You are told the diagnosis in plain language and what it means for treatment." },
      { title: "Options and costs", text: "Treatment options, expected duration, side effects and estimated costs are discussed before you decide." },
      { title: "Support alongside treatment", text: "Blood product support, infection prevention and symptom control are planned from the start." },
    ],
    faqs: [
      { q: "Is every blood cancer treated with chemotherapy?", a: "No. Some leukaemias and lymphomas respond to targeted tablets or immunotherapy, and some early-stage conditions are monitored closely. The best choice depends on the exact diagnosis and your general health." },
      { q: "What is supportive care?", a: "Supportive care means preventing and treating the problems that come with cancer or its treatment — infection, anaemia, low platelets, nausea and pain — so treatment can continue safely." },
      { q: "Should I get a second opinion?", a: "Yes, if it helps you feel confident. Blood cancers are uncommon and the exact subtype matters. Bring your biopsy, blood and marrow reports." },
    ],
    image: "/images/haematology-lab.jpg",
    imageAlt: "Microscope and blood samples on a haematology laboratory bench",
  },
  {
    slug: "bone-marrow-transplantation",
    title: "Bone Marrow Transplantation",
    short: "The flagship programme — transplant evaluation, donor search and post-transplant care.",
    icon: "HeartPulse",
    summary:
      "A bone marrow transplant replaces a diseased marrow with healthy blood-forming cells. It is used for some blood cancers, severe aplastic anaemia, thalassaemia and other inherited blood disorders. Dr. Junagade led the first bone marrow transplant in Nashik in 2010 and works with a dedicated transplant team for evaluation, the procedure and follow-up.",
    whoNeeds: [
      "Patients with leukaemia, lymphoma or myeloma where transplant may improve long-term outcomes",
      "Children and adults with severe thalassaemia, sickle cell disease or aplastic anaemia",
      "Families who have been told transplant is an option and want a clear opinion",
      "Patients needing long-term follow-up after a transplant done elsewhere",
    ],
    conditions: [
      { label: "Acute leukaemia", href: "/conditions/acute-leukaemia" },
      { label: "Aplastic anaemia", href: "/conditions/aplastic-anaemia" },
      { label: "Thalassaemia", href: "/conditions/thalassaemia" },
      { label: "Sickle cell disease", href: "/conditions/sickle-cell-disease" },
      { label: "Multiple myeloma", href: "/conditions/multiple-myeloma" },
    ],
    diagnosis: [
      "Transplant suitability assessment covering heart, lung, liver and kidney function",
      "HLA typing of the patient and family donors to find the best match",
      "Disease-status testing to time the transplant correctly",
      "A candid discussion of risks, benefits, alternatives and cost",
    ],
    treatments: [
      "Autologous transplant — the patient's own stem cells are collected and returned after high-dose therapy",
      "Allogeneic transplant — stem cells come from a matched sibling, parent or unrelated donor",
      "Reduced-intensity transplants for suitable older or frailer patients",
      "Donor lymphocyte infusions and post-transplant care where needed",
    ],
    expect: [
      { title: "Evaluation", text: "Tests confirm whether transplant is safe and the right timing, and a donor search begins." },
      { title: "Conditioning", text: "A short course of chemotherapy, with or without radiation, prepares the marrow for the new cells." },
      { title: "Infusion", text: "Healthy stem cells are given through a vein, like a blood transfusion. It is not surgery." },
      { title: "Engraftment & follow-up", text: "The new marrow starts making blood cells in about two to four weeks. Close follow-up continues for months." },
    ],
    faqs: [
      { q: "Is a bone marrow transplant surgery?", a: "No. Stem cells are collected through a needle or from the blood and given into a vein like a transfusion. The word 'transplant' can sound like an operation, but no surgery is involved." },
      { q: "Does a sibling have to be a perfect match?", a: "A matched sibling is ideal, but parents, children and unrelated donors can also match, and half-matched (haploidentical) transplants are now possible for many patients." },
      { q: "What does it cost?", a: "Cost depends on the type of transplant, donor, medicines and complications. You receive an estimate and a clear explanation of insurance and cashless options before treatment starts." },
      { q: "How long is hospital stay?", a: "Usually three to five weeks around the transplant, followed by close outpatient follow-up. The exact stay depends on the diagnosis and recovery." },
    ],
    image: "/images/transplant-unit.jpg",
    imageAlt: "Modern bone marrow transplant isolation room with hospital bed",
  },
  {
    slug: "medical-oncology",
    title: "Medical Oncology",
    short: "Systemic cancer treatment with chemotherapy, targeted therapy and immunotherapy.",
    icon: "Pill",
    summary:
      "Medical oncology uses medicines to treat solid tumours as well as blood cancers. Care is planned with your surgeon, radiation oncologist and pathologist so the treatment sequence fits your diagnosis and goals.",
    whoNeeds: [
      "Patients advised chemotherapy, targeted therapy or immunotherapy",
      "People who want a second opinion on a cancer treatment plan",
      "Patients needing treatment before or after surgery",
      "Anyone seeking clear information about costs and side effects",
    ],
    conditions: [
      { label: "Blood cancers", href: "/specialisations/haemato-oncology" },
      { label: "Solid tumours requiring chemotherapy" },
      { label: "Cancers with a targetable mutation" },
    ],
    diagnosis: [
      "Review of biopsy and pathology reports",
      "Staging scans and organ-function tests",
      "Molecular testing where it changes treatment choices",
    ],
    treatments: [
      "Chemotherapy in day-care with anti-sickness support",
      "Targeted tablets and monoclonal antibodies",
      "Immunotherapy for suitable cancers",
      "Palliative and symptom-focused care when cure is not possible",
    ],
    expect: [
      { title: "Plan before treatment", text: "The goal of treatment — cure, control or comfort — is explained before you start." },
      { title: "Side effects anticipated", text: "Nausea, infection risk and blood count changes are monitored and managed proactively." },
      { title: "Regular review", text: "Response is checked on schedule and the plan adjusted when needed." },
    ],
    faqs: [
      { q: "Can I take treatment in Nashik?", a: "Most chemotherapy, targeted therapy and supportive care can be given locally. Complex radiation or surgery may need a partner centre, and that is explained in advance." },
      { q: "Will I lose my hair?", a: "Some chemotherapy causes hair loss and some does not. It depends on the medicine and dose, and it is usually temporary. You will know what to expect before starting." },
    ],
    image: "/images/consultation.jpg",
    imageAlt: "Doctor discussing a treatment plan with a patient in a modern clinic",
  },
  {
    slug: "inherited-blood-disorders",
    title: "Inherited Blood Disorders",
    short: "Lifelong care for thalassaemia, sickle cell disease and other genetic blood conditions.",
    icon: "Dna",
    summary:
      "Inherited blood disorders are present from birth and often need care across a lifetime. The focus is on regular treatment, preventing complications, genetic counselling for families and timely referral for transplant when it can cure the condition.",
    whoNeeds: [
      "Children and adults with thalassaemia or sickle cell disease",
      "Families with a child diagnosed with an inherited anaemia",
      "Couples seeking genetic counselling before or during pregnancy",
      "Patients with a family history of a blood disorder",
    ],
    conditions: [
      { label: "Thalassaemia", href: "/conditions/thalassaemia" },
      { label: "Sickle cell disease", href: "/conditions/sickle-cell-disease" },
      { label: "Fanconi anaemia", href: "/conditions/fanconi-anaemia" },
      { label: "Haemophilia", href: "/conditions/haemophilia" },
    ],
    diagnosis: [
      "Complete blood count and blood film",
      "Haemoglobin studies (HPLC) for thalassaemia and sickle cell disease",
      "Genetic testing and family screening",
      "Iron load assessment for patients on repeated transfusions",
    ],
    treatments: [
      "Scheduled transfusion programmes with iron chelation",
      "Hydroxyurea and preventive care for sickle cell disease",
      "Vaccination, folic acid and infection prevention",
      "Curative bone marrow transplant assessment where suitable",
    ],
    expect: [
      { title: "A long-term plan", text: "You receive a written schedule for transfusions, tests and follow-up." },
      { title: "Complication checks", text: "Heart, liver and iron levels are reviewed regularly in transfusion-dependent patients." },
      { title: "Family support", text: "Genetic counselling is offered to parents and extended family." },
    ],
    faqs: [
      { q: "Can thalassaemia be cured?", a: "Regular transfusions and chelation control thalassaemia well. A matched bone marrow transplant can cure it in suitable children and young adults, and is best discussed early." },
      { q: "Is sickle cell disease inherited?", a: "Yes. It is passed on when both parents carry the sickle cell gene. Genetic testing and counselling help families understand the risk." },
    ],
    image: "/images/patient-care.jpg",
    imageAlt: "Nurse caring for a patient in a hospital room",
  },
  {
    slug: "thrombosis-anticoagulation",
    title: "Thrombosis & Anticoagulation",
    short: "Diagnosis and safe, long-term management of blood clots and blood thinners.",
    icon: "ShieldCheck",
    summary:
      "Thrombosis means a blood clot inside a vessel — most often in the leg or lung. Anticoagulation prevents clots from growing or returning, but it needs careful dosing and monitoring. This clinic manages both the clot and the medicine that treats it.",
    whoNeeds: [
      "Patients with deep vein thrombosis or pulmonary embolism",
      "People with a clot after surgery, travel or cancer",
      "Patients on warfarin or newer blood thinners needing review",
      "Anyone with recurrent clots or a family history of thrombosis",
    ],
    conditions: [
      { label: "Deep vein thrombosis", href: "/conditions/deep-vein-thrombosis" },
      { label: "Pulmonary embolism", href: "/conditions/pulmonary-embolism" },
      { label: "Recurrent thrombosis" },
    ],
    diagnosis: [
      "Duplex ultrasound of the legs for suspected DVT",
      "CT pulmonary angiography or ventilation-perfusion scan for suspected PE",
      "D-dimer and thrombophilia testing where appropriate",
      "Review of medicines and bleeding risk before starting treatment",
    ],
    treatments: [
      "Anticoagulant tablets or injections with a clear stop date",
      "Warfarin monitoring with a stable INR target",
      "Bridging plans before procedures and surgery",
      "Long-term follow-up to decide when it is safe to stop",
    ],
    expect: [
      { title: "Urgent assessment", text: "Suspected DVT or PE is assessed promptly — same day where possible." },
      { title: "Safe dosing", text: "Dose is adjusted for kidney function, weight, age and other medicines." },
      { title: "Clear instructions", text: "You get written guidance on bleeding warning signs and what to do before dental or surgical procedures." },
    ],
    faqs: [
      { q: "How long do I need blood thinners?", a: "A clot triggered by surgery or immobility often needs about three months. Clots that are unprovoked or recurrent may need longer. The decision is reviewed with you." },
      { q: "Can I stop warfarin on my own?", a: "No. Stopping suddenly can cause a new clot. Call the clinic if you miss a dose or are planning any procedure." },
    ],
    image: "/images/blood-tubes.jpg",
    imageAlt: "Gloved hands placing blood collection tubes in a laboratory rack",
  },
];

export const getSpeciality = (slug: string) =>
  specialities.find((s) => s.slug === slug);
