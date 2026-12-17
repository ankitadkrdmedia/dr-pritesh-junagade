import type { Faq } from "./specialisations";

export type Condition = {
  slug: string;
  name: string;
  group: string;
  short: string;
  summary: string;
  symptoms: string[];
  urgent: string[];
  diagnosis: string[];
  treatment: string[];
  faqs: Faq[];
  speciality: string;
};

export const conditionGroups = [
  "Blood cancers",
  "Blood count problems",
  "Clotting and bleeding",
  "Inherited disorders",
  "Special groups",
] as const;

export const conditions: Condition[] = [
  {
    slug: "acute-leukaemia",
    name: "Acute leukaemia",
    group: "Blood cancers",
    short: "A fast-growing cancer of blood-forming cells that needs urgent treatment.",
    summary:
      "Acute leukaemia develops quickly when immature white cells crowd the bone marrow. It is a medical emergency that needs prompt diagnosis and treatment, usually chemotherapy, and sometimes a bone marrow transplant.",
    symptoms: ["Fever or repeated infections", "Easy bruising or bleeding", "Severe tiredness and pallor", "Bone pain or swollen gums"],
    urgent: ["Bleeding that will not stop", "High fever with shivering", "Breathlessness or chest pain"],
    diagnosis: ["Complete blood count and blood film", "Bone marrow aspiration and biopsy", "Immunophenotyping and cytogenetics"],
    treatment: ["Induction chemotherapy to achieve remission", "Consolidation or targeted therapy based on subtype", "Bone marrow transplant for suitable high-risk patients", "Blood product and infection support"],
    faqs: [
      { q: "Is acute leukaemia curable?", a: "Many children and a growing number of adults are cured with modern chemotherapy and transplant where needed. The exact subtype and genetic findings strongly influence the outcome." },
      { q: "How quickly must treatment start?", a: "Usually within days. Acute leukaemia can worsen quickly, so urgent referral to a haematology centre is important." },
    ],
    speciality: "haemato-oncology",
  },
  {
    slug: "chronic-leukaemia",
    name: "Chronic leukaemia",
    group: "Blood cancers",
    short: "Slow-growing leukaemias often managed with tablets and regular monitoring.",
    summary:
      "Chronic leukaemias — such as chronic myeloid leukaemia and chronic lymphocytic leukaemia — progress slowly. Many people live well for years with targeted tablets and regular blood test monitoring.",
    symptoms: ["Often found on a routine blood test", "Tiredness or night sweats", "Weight loss", "Fullness below the ribs from an enlarged spleen"],
    urgent: ["Sudden fever or infection", "Bleeding or bruising", "Rapidly enlarging lymph nodes"],
    diagnosis: ["Blood counts and blood film", "Bone marrow test where needed", "Genetic tests such as BCR-ABL or FISH"],
    treatment: ["Targeted daily tablets for CML", "Watchful waiting for early CLL", "Immunotherapy or chemotherapy when treatment is needed", "Regular monitoring of response"],
    faqs: [
      { q: "Can CML be controlled long term?", a: "Yes. Most people with chronic myeloid leukaemia take a targeted tablet daily and live a normal lifespan, with regular blood tests to check response." },
      { q: "Does everyone need treatment straight away?", a: "Not always. Some slow-growing leukaemias are monitored with blood tests until treatment is clearly needed." },
    ],
    speciality: "haemato-oncology",
  },
  {
    slug: "hodgkin-lymphoma",
    name: "Hodgkin lymphoma",
    group: "Blood cancers",
    short: "A cancer of lymph nodes that is highly treatable, especially when found early.",
    summary:
      "Hodgkin lymphoma usually presents with painless swelling of lymph nodes in the neck, armpit or groin. It is one of the most curable cancers, particularly in young people, with chemotherapy and sometimes radiation.",
    symptoms: ["Painless swollen lymph nodes", "Unexplained fever and night sweats", "Weight loss", "Itching or tiredness"],
    urgent: ["High fever that does not settle", "Difficulty breathing or swallowing", "Rapidly growing neck swelling"],
    diagnosis: ["Excision biopsy of the affected lymph node", "CT or PET-CT staging", "Blood tests and heart assessment before chemotherapy"],
    treatment: ["Chemotherapy combinations given in cycles", "Radiation for selected early-stage disease", "PET-CT response assessment", "Fertility counselling before treatment"],
    faqs: [
      { q: "How is Hodgkin lymphoma different from non-Hodgkin lymphoma?", a: "They are different cancers that look similar under the microscope. Hodgkin lymphoma has characteristic Reed-Sternberg cells and generally responds very well to chemotherapy." },
      { q: "Will treatment affect fertility?", a: "Some regimens can. Fertility preservation options are discussed before treatment begins." },
    ],
    speciality: "haemato-oncology",
  },
  {
    slug: "non-hodgkin-lymphoma",
    name: "Non-Hodgkin lymphoma",
    group: "Blood cancers",
    short: "A group of lymph gland cancers that vary from slow-growing to aggressive.",
    summary:
      "Non-Hodgkin lymphoma is not one disease. There are many subtypes, some slow-growing and some aggressive. Treatment depends on the exact subtype, stage and your general health.",
    symptoms: ["Swollen lymph nodes in the neck, armpit or groin", "Fever, drenching night sweats", "Unexplained weight loss", "Tiredness or repeated infections"],
    urgent: ["Breathlessness", "Rapidly enlarging nodes", "High fever with low blood counts"],
    diagnosis: ["Lymph node or tissue biopsy", "Immunohistochemistry and genetic studies", "PET-CT or CT staging", "Bone marrow test in selected cases"],
    treatment: ["Chemotherapy with rituximab-based regimens for B-cell types", "Radiation for limited-stage disease", "Watchful waiting for some slow-growing lymphomas", "CAR-T or transplant referral for selected relapsed cases"],
    faqs: [
      { q: "Can slow-growing lymphoma be observed?", a: "Yes. Some indolent lymphomas are monitored without treatment until symptoms or organ effects appear." },
      { q: "What is the role of a PET-CT?", a: "It maps active disease before treatment and shows response afterwards, which helps decide whether more treatment is needed." },
    ],
    speciality: "haemato-oncology",
  },
  {
    slug: "multiple-myeloma",
    name: "Multiple myeloma",
    group: "Blood cancers",
    short: "A plasma cell cancer affecting bones, kidneys and the blood.",
    summary:
      "Multiple myeloma is a cancer of plasma cells in the bone marrow. It can cause bone pain, kidney problems, anaemia and infections. Modern combinations and transplant for suitable patients have improved outcomes considerably.",
    symptoms: ["Persistent back or rib pain", "Tiredness and anaemia", "Frequent infections", "Thirst and increased urination"],
    urgent: ["Sudden severe back pain", "Inability to pass urine", "Confusion or severe weakness"],
    diagnosis: ["Blood and urine protein tests", "Bone marrow test", "Whole-body imaging", "Kidney and calcium tests"],
    treatment: ["Combination tablets and injections", "Autologous stem cell transplant for eligible patients", "Bone-protecting medicines", "Maintenance therapy"],
    faqs: [
      { q: "Is myeloma a curable cancer?", a: "It is usually a controllable cancer rather than a curable one. Modern treatment gives long periods of remission and good quality of life for many patients." },
      { q: "Are there tablets for myeloma?", a: "Yes. Several effective tablet combinations are available, often used with injections and steroids." },
    ],
    speciality: "haemato-oncology",
  },
  {
    slug: "anaemia",
    name: "Anaemia",
    group: "Blood count problems",
    short: "Low haemoglobin — common, treatable, and worth finding the cause.",
    summary:
      "Anaemia means a lower than normal haemoglobin level. It is very common and usually treatable, but the cause matters: iron deficiency, vitamin deficiency, chronic disease or blood loss each need a different plan.",
    symptoms: ["Tiredness and weakness", "Pallor and breathlessness on exertion", "Dizziness or palpitations", "Headache or poor concentration"],
    urgent: ["Chest pain or breathlessness at rest", "Black stools or vomiting blood", "Bleeding with severe weakness"],
    diagnosis: ["Complete blood count and blood film", "Iron, ferritin, vitamin B12 and folate", "Occult blood tests or endoscopy for suspected blood loss"],
    treatment: ["Iron replacement, oral or intravenous", "Vitamin B12 and folate supplements", "Treating the underlying cause", "Blood transfusion for severe symptomatic anaemia"],
    faqs: [
      { q: "Is anaemia just low iron?", a: "No. Iron deficiency is the most common cause, but vitamin deficiency, kidney disease, inflammation and inherited conditions also cause anaemia. A CBC and ferritin are a good start." },
      { q: "Can I just take iron tablets on my own?", a: "Only if deficiency is confirmed. Iron is not harmless if you do not need it, and it will not fix anaemia caused by something else." },
    ],
    speciality: "clinical-haematology",
  },
  {
    slug: "low-platelets-dengue",
    name: "Low platelets (including dengue)",
    group: "Blood count problems",
    short: "Thrombocytopenia from dengue or other causes — when to watch and when to act.",
    summary:
      "Platelets help blood clot. Dengue is a common cause of a temporary drop, but low platelets can also come from immune problems, medicines, infection or marrow disorders. Most dengue-related drops recover on their own with close monitoring.",
    symptoms: ["Bleeding gums or nosebleeds", "Easy bruising or red spots on the skin", "Heavy periods", "In dengue: fever, body ache, rash"],
    urgent: ["Bleeding that will not stop", "Severe abdominal pain or persistent vomiting", "Cold hands, fainting or confusion"],
    diagnosis: ["Complete blood count, repeated to track the trend", "Dengue NS1/IgM tests when fever is present", "Blood film and liver tests", "Marrow tests if the cause is unclear"],
    treatment: ["Close monitoring in dengue without unnecessary platelet transfusions", "Treatment of the underlying cause", "Steroids or immune treatment for ITP", "Platelet transfusion only for significant bleeding"],
    faqs: [
      { q: "Is a low platelet count in dengue dangerous?", a: "Usually the count falls for a few days and then recovers. Danger comes from bleeding or plasma leakage, not the number alone. Warning signs and repeat counts guide care." },
      { q: "Should I get a platelet transfusion for a low count?", a: "Not routinely. Transfusions are reserved for bleeding or very low counts in specific situations, because they can cause reactions and are often unnecessary." },
    ],
    speciality: "clinical-haematology",
  },
  {
    slug: "aplastic-anaemia",
    name: "Aplastic anaemia",
    group: "Blood count problems",
    short: "A rare marrow failure where all three blood cell types drop.",
    summary:
      "In aplastic anaemia the bone marrow stops producing enough red cells, white cells and platelets. It can be inherited or acquired, and treatment ranges from immunosuppressive therapy to bone marrow transplant.",
    symptoms: ["Severe tiredness and pallor", "Frequent or unusual infections", "Easy bruising and bleeding", "Fever"],
    urgent: ["High fever", "Bleeding or blood in stool or urine", "Severe breathlessness"],
    diagnosis: ["Complete blood count", "Bone marrow biopsy", "Tests to rule out inherited marrow failure", "Screening for hepatitis and other triggers"],
    treatment: ["Immunosuppressive therapy for suitable patients", "Bone marrow transplant, especially in younger patients with a donor", "Transfusions and infection prevention", "Avoiding unnecessary medicines and toxins"],
    faqs: [
      { q: "Is aplastic anaemia leukaemia?", a: "No. It is a failure of the marrow to make blood cells, not a cancer. Some inherited forms can later evolve, which is why long-term follow-up matters." },
      { q: "Is transplant the only cure?", a: "Transplant can cure aplastic anaemia in suitable patients. For others, immunosuppressive therapy can restore blood counts." },
    ],
    speciality: "clinical-haematology",
  },
  {
    slug: "deep-vein-thrombosis",
    name: "Deep vein thrombosis",
    group: "Clotting and bleeding",
    short: "A blood clot in a deep leg vein that needs prompt treatment.",
    summary:
      "Deep vein thrombosis (DVT) usually causes swelling and pain in one leg. It needs urgent assessment because part of the clot can travel to the lungs. Blood thinners are the main treatment.",
    symptoms: ["Swelling of one leg or ankle", "Calf pain or tenderness", "Warmth and redness of the skin", "Pain when walking"],
    urgent: ["Sudden breathlessness", "Chest pain or coughing blood", "Fainting"],
    diagnosis: ["Duplex ultrasound of the leg veins", "D-dimer blood test when appropriate", "Assessment of risk factors and bleeding risk"],
    treatment: ["Anticoagulant tablets or injections", "Compression stockings once safe", "Review of duration — usually three months or longer", "Thrombophilia testing in selected patients"],
    faqs: [
      { q: "How long does DVT treatment last?", a: "Often about three months if triggered by surgery or immobility. If the clot was unprovoked or recurs, treatment may continue longer." },
      { q: "Can I walk with DVT?", a: "Yes, once treatment has started and your doctor confirms it is safe. Staying mobile actually helps. Avoid long sitting immobility." },
    ],
    speciality: "thrombosis-anticoagulation",
  },
  {
    slug: "pulmonary-embolism",
    name: "Pulmonary embolism",
    group: "Clotting and bleeding",
    short: "A clot in the lung arteries — a medical emergency.",
    summary:
      "A pulmonary embolism (PE) happens when a blood clot travels to the lungs. It can be life-threatening and needs immediate treatment. Most people recover fully with anticoagulation and follow-up.",
    symptoms: ["Sudden breathlessness", "Sharp chest pain worse on breathing", "Coughing blood", "Rapid heartbeat or fainting"],
    urgent: ["Severe breathlessness at rest", "Fainting or collapse", "Bluish lips, chest pain with sweating"],
    diagnosis: ["CT pulmonary angiography", "D-dimer and bedside heart tests", "Leg ultrasound to find a source clot", "Troponin and ECG"],
    treatment: ["Anticoagulation started promptly", "Thrombolysis or clot removal for severe cases", "Oxygen and close monitoring", "Long-term follow-up for clot resolution"],
    faqs: [
      { q: "Can PE happen without a leg clot?", a: "Yes. Sometimes the clot is small or has already moved. Even when no leg clot is found, the treatment is the same." },
      { q: "Can I return to normal activity?", a: "Most people do, gradually. Tell your doctor about persistent breathlessness, as it needs checking." },
    ],
    speciality: "thrombosis-anticoagulation",
  },
  {
    slug: "haemophilia",
    name: "Haemophilia",
    group: "Clotting and bleeding",
    short: "An inherited bleeding disorder that needs lifelong clotting factor care.",
    summary:
      "Haemophilia is an inherited condition where clotting factor VIII or IX is low or missing, so bleeding continues longer than normal. With modern preventive treatment, children and adults can live active lives.",
    symptoms: ["Bleeding into joints or muscles", "Easy bruising", "Prolonged bleeding after injury, dental work or surgery", "Blood in urine or stool"],
    urgent: ["Head injury or severe headache", "Sudden joint swelling with pain", "Uncontrolled bleeding after an accident"],
    diagnosis: ["Clotting tests including aPTT", "Factor VIII and IX levels", "Genetic testing and family counselling"],
    treatment: ["Preventive factor replacement therapy", "Treatment on demand for bleeds", "Physiotherapy for joint health", "Education for home and school safety"],
    faqs: [
      { q: "Can someone with haemophilia play sports?", a: "With preventive treatment, moderate activity such as swimming and cycling is encouraged. Contact sports carry a higher bleeding risk and should be discussed with the care team." },
      { q: "Is haemophilia curable?", a: "It is a lifelong inherited condition, but modern factor and non-factor treatments greatly reduce bleeding and joint damage." },
    ],
    speciality: "inherited-blood-disorders",
  },
  {
    slug: "thalassaemia",
    name: "Thalassaemia",
    group: "Inherited disorders",
    short: "An inherited anaemia needing regular transfusions and iron control.",
    summary:
      "Thalassaemia is an inherited disorder of haemoglobin. Severe forms need regular blood transfusions, which in turn need iron-chelation medicines to protect the heart and liver. Bone marrow transplant can be curative for suitable patients.",
    symptoms: ["Pallor and poor growth in children", "Tiredness and weakness", "Enlarged spleen or liver", "Jaundice"],
    urgent: ["High fever", "Breathlessness or chest pain", "Sudden swelling of the abdomen"],
    diagnosis: ["Complete blood count and blood film", "Haemoglobin HPLC", "Genetic testing", "Iron load assessment with MRI"],
    treatment: ["Regular transfusion programme", "Iron chelation tablets or infusions", "Folic acid and vaccination", "Bone marrow transplant assessment"],
    faqs: [
      { q: "Can thalassaemia be cured?", a: "A matched bone marrow transplant can cure thalassaemia major, and results are best in children and young adults before organ damage develops." },
      { q: "Why is iron chelation needed?", a: "Repeated transfusions add iron to the body, which can damage the heart, liver and glands. Chelation removes the excess." },
    ],
    speciality: "inherited-blood-disorders",
  },
  {
    slug: "sickle-cell-disease",
    name: "Sickle cell disease",
    group: "Inherited disorders",
    short: "An inherited haemoglobin disorder causing pain crises and anaemia.",
    summary:
      "In sickle cell disease, red cells become crescent-shaped and can block blood flow, causing pain crises and organ problems. Preventive care, pain control, hydroxyurea and vaccination reduce complications.",
    symptoms: ["Episodes of severe bone or joint pain", "Frequent infections", "Yellow eyes and gallstones", "Delayed growth in children"],
    urgent: ["Fever above 38°C", "Chest pain or breathlessness", "Severe pain not controlled by home medicines", "Sudden weakness or confusion"],
    diagnosis: ["Complete blood count and blood film", "Haemoglobin HPLC or electrophoresis", "Genetic testing and family screening"],
    treatment: ["Hydroxyurea to reduce crises", "Pain management plan", "Penicillin prophylaxis and vaccines", "Transfusion or transplant for selected patients"],
    faqs: [
      { q: "Is sickle cell disease painful all the time?", a: "No. Pain comes in episodes (crises). Between episodes most people are comfortable, and preventive treatment such as hydroxyurea reduces how often crises occur." },
      { q: "Can sickle cell disease be cured?", a: "For some children and young adults, a matched bone marrow transplant can cure it. Gene therapy is also emerging in selected centres." },
    ],
    speciality: "inherited-blood-disorders",
  },
  {
    slug: "fanconi-anaemia",
    name: "Fanconi anaemia",
    group: "Inherited disorders",
    short: "A rare inherited marrow failure disorder that needs specialist follow-up.",
    summary:
      "Fanconi anaemia is an inherited condition that can cause marrow failure, birth differences and a higher risk of certain cancers. Care is coordinated between haematology, genetics and other specialists.",
    symptoms: ["Bruising or bleeding", "Tiredness from anaemia", "Frequent infections", "Short stature or thumb differences (not always present)"],
    urgent: ["Fever with low counts", "Significant bleeding", "New lump, persistent mouth ulcer or unexplained weight loss"],
    diagnosis: ["Blood counts and blood film", "Bone marrow biopsy", "Chromosomal breakage testing", "Genetic confirmation"],
    treatment: ["Bone marrow transplant for suitable patients", "Supportive transfusions and infection care", "Avoiding DNA-damaging exposures and unnecessary radiation", "Regular cancer screening"],
    faqs: [
      { q: "Is Fanconi anaemia inherited?", a: "Yes. It is usually passed on in an autosomal recessive pattern, meaning both parents carry a gene change. Genetic counselling is important for families." },
      { q: "Does it need lifelong follow-up?", a: "Yes. Regular blood counts and cancer screening are needed even after successful treatment." },
    ],
    speciality: "inherited-blood-disorders",
  },
  {
    slug: "paediatric-blood-disorders",
    name: "Paediatric blood disorders",
    group: "Special groups",
    short: "Blood problems in children — anaemia, bleeding, thalassaemia and more.",
    summary:
      "Children can have many of the same blood conditions as adults, but presentation and treatment differ. Care is planned with paediatricians and families so the child can grow and attend school normally.",
    symptoms: ["Pallor or poor feeding in infants", "Frequent bruising or nosebleeds", "Recurrent infections", "Slow growth or delayed milestones"],
    urgent: ["Bleeding that will not stop", "High fever in a child on treatment", "Severe breathlessness or lethargy"],
    diagnosis: ["Complete blood count with age-appropriate ranges", "Blood film and reticulocyte count", "Iron, vitamin and haemoglobin studies", "Bone marrow testing when indicated"],
    treatment: ["Iron, vitamin or dietary treatment", "Transfusion programmes for thalassaemia", "Preventive care for sickle cell disease", "Bone marrow transplant assessment"],
    faqs: [
      { q: "My child is pale — is it anaemia?", a: "Pallor can have many causes. A simple blood count and iron studies usually settle the question before any treatment is started." },
      { q: "Can children be treated for thalassaemia in Nashik?", a: "Yes. Paediatric thalassaemia care includes transfusions, chelation, vaccinations and early referral for transplant when appropriate." },
    ],
    speciality: "inherited-blood-disorders",
  },
  {
    slug: "blood-problems-in-pregnancy",
    name: "Blood problems in pregnancy",
    group: "Special groups",
    short: "Anaemia, low platelets and clotting concerns during pregnancy.",
    summary:
      "Blood changes are common in pregnancy. Anaemia, low platelets and clotting problems need careful interpretation because normal ranges differ, and the safety of both mother and baby guides treatment.",
    symptoms: ["Tiredness or breathlessness", "Bruising or bleeding", "Swelling of one leg or chest pain", "Persistent vomiting with weakness"],
    urgent: ["Breathlessness at rest", "Chest pain or a swollen painful leg", "Bleeding in pregnancy"],
    diagnosis: ["Complete blood count with pregnancy ranges", "Iron, ferritin and vitamin B12", "Coagulation tests if bleeding or clotting is suspected", "Obstetric review alongside haematology"],
    treatment: ["Iron infusion or tablets for anaemia", "Monitoring of low platelets through delivery", "Anticoagulation for clotting conditions", "Coordinated planning with the obstetric team"],
    faqs: [
      { q: "Is low platelet count in pregnancy dangerous?", a: "Mild lowering is common and usually harmless. Lower levels need monitoring and a delivery plan with the obstetric team." },
      { q: "Can I have an iron infusion in pregnancy?", a: "Yes, when indicated and prescribed, intravenous iron is safe in pregnancy and often works faster than tablets." },
    ],
    speciality: "clinical-haematology",
  },
];

export const getCondition = (slug: string) => conditions.find((c) => c.slug === slug);
