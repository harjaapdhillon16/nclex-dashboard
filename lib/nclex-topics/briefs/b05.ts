import type { Brief } from "../index";

export const BRIEFS_05: Record<string, Brief> = {
  "M02-G-024": {
    summary: "Multiple myeloma is a malignancy of plasma cells in bone marrow that destroys bone and impairs immunity and kidneys. NCLEX focuses on bone pain, hypercalcemia, renal protection and infection prevention.",
    key: [
      "Malignant plasma cells overproduce abnormal monoclonal immunoglobulin (M protein) and crowd out normal marrow",
      "Osteolytic lesions cause bone pain, pathologic fractures and hypercalcemia",
      "Bence Jones protein in urine can damage kidneys (renal failure risk)",
      "Anemia, leukopenia and thrombocytopenia result from marrow crowding; immunity is impaired",
    ],
    assess: [
      "Bone pain, especially back and ribs, worse with movement; pathologic fractures",
      "Hypercalcemia signs: confusion, constipation, polyuria, thirst, muscle weakness",
      "Fatigue, pallor, recurrent infections, bruising or bleeding",
      "Decreased urine output or rising creatinine",
    ],
    care: [
      "Maintain hydration (about 3 L/day) to flush calcium and protein and protect the kidneys",
      "Handle and reposition gently; use pain control and supportive braces to prevent fractures",
      "Encourage weight-bearing activity as allowed; avoid prolonged immobility that raises calcium release",
      "Protect from infection with hand hygiene and neutropenic precautions as needed",
      "Monitor calcium, creatinine, CBC and neurologic status",
    ],
    labs: [
      "Serum calcium 8.5-10.5 mg/dL (typical adult range); elevated in myeloma bone destruction",
      "Creatinine 0.6-1.2 mg/dL (typical adult range); a rise signals renal damage",
      "Serum/urine electrophoresis shows M protein; Bence Jones protein in urine; low Hgb and platelets",
    ],
    meds: [
      "Bisphosphonates (zoledronic acid): slow bone loss; monitor renal function and watch for jaw osteonecrosis",
      "Proteasome inhibitors/immunomodulators (bortezomib, lenalidomide): monitor neuropathy, clots and cytopenias",
    ],
    teach: [
      "Drink plenty of fluids and avoid NSAIDs and dehydration that harm the kidneys",
      "Use safe body mechanics and avoid heavy lifting or twisting to prevent fractures",
      "Report new bone pain, fever or reduced urine output promptly",
    ],
    redFlags: [
      "Sudden severe back pain or leg weakness/numbness suggests spinal cord compression -> notify provider immediately",
      "Confusion, severe constipation or polyuria suggests hypercalcemia -> notify provider and expect IV fluids",
      "Fever -> assess for infection and report immediately",
    ],
    priority: "Keep the patient well hydrated and handle bones gently to protect kidneys and prevent pathologic fractures.",
  },
  "M02-G-025": {
    summary: "Tumor lysis syndrome is a metabolic emergency from rapid cancer cell death that releases potassium, phosphate and uric acid into blood. It can cause lethal dysrhythmias and acute kidney injury.",
    key: [
      "Occurs after chemotherapy or radiation in fast-growing, bulky cancers (leukemia, lymphoma)",
      "Hallmarks: hyperkalemia, hyperphosphatemia, hyperuricemia and hypocalcemia",
      "Phosphate binds calcium, causing low calcium; uric acid crystals injure kidneys",
      "Prevention with hydration and allopurinol/rasburicase before treatment is key",
    ],
    assess: [
      "Muscle cramps, weakness, paresthesias and tetany from hypocalcemia",
      "Nausea, vomiting, diarrhea and decreased urine output",
      "Peaked T waves and widened QRS on ECG; irregular rhythm",
    ],
    care: [
      "Start IV hydration before chemotherapy and maintain high urine output",
      "Monitor potassium, phosphate, calcium, uric acid and creatinine frequently",
      "Place on cardiac monitor and treat hyperkalemia per orders",
      "Strict intake and output; report urine output below 30 mL/hr",
      "Anticipate dialysis for severe renal failure or refractory electrolyte imbalance",
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); high in TLS",
      "Phosphorus 2.5-4.5 mg/dL and uric acid about 3.5-7.2 mg/dL (typical adult range); both rise",
      "Calcium 8.5-10.5 mg/dL (typical adult range); falls as phosphate rises",
    ],
    meds: [
      "Allopurinol: prevents uric acid formation; give before chemotherapy",
      "Rasburicase: breaks down uric acid; check for G6PD deficiency first",
      "Phosphate binders and IV calcium gluconate as ordered for symptomatic hypocalcemia",
    ],
    teach: [
      "Explain the need to drink fluids as directed during chemotherapy",
      "Report muscle cramps, palpitations, nausea or low urine output at once",
    ],
    redFlags: [
      "Peaked T waves, widened QRS or dysrhythmia -> notify provider and treat hyperkalemia emergently",
      "Seizures, tetany or laryngospasm -> hypocalcemia emergency, call provider",
      "Oliguria or anuria -> notify provider for acute kidney injury",
    ],
    priority: "Hydrate aggressively and monitor potassium and ECG after chemotherapy in high-risk patients.",
  },
  "M02-G-026": {
    summary: "Breast cancer is the most common cancer in women in the US, usually in the upper outer quadrant. NCLEX emphasizes screening, hormone-receptor therapy and postmastectomy arm care.",
    key: [
      "Most common types are ductal carcinoma, often hormone-receptor positive",
      "Risk factors: age, family history, BRCA1/BRCA2 mutation, early menarche, late menopause, nulliparity",
      "Axillary lymph node status is a major prognostic factor",
      "Treatment may include surgery, radiation, chemotherapy, hormone therapy and targeted therapy",
    ],
    assess: [
      "Painless, hard, fixed, irregular breast lump",
      "Skin dimpling, nipple retraction or discharge, peau d'orange skin",
      "Enlarged axillary nodes",
    ],
    care: [
      "Elevate the affected arm on pillows after mastectomy or axillary node dissection",
      "Do not take blood pressure, draw blood or give injections in the affected arm",
      "Monitor surgical drains: record output and keep them compressed",
      "Encourage gradual range-of-motion exercises as allowed",
      "Offer emotional support and referral to support groups",
    ],
    meds: [
      "Tamoxifen: for estrogen-receptor positive cancer; monitor for thromboembolism and endometrial cancer",
      "Aromatase inhibitors (anastrozole): monitor bone density; used after menopause",
      "Trastuzumab: for HER2-positive cancer; monitor for cardiac toxicity",
    ],
    teach: [
      "Perform monthly breast self-awareness and follow recommended mammogram and clinical exam schedule",
      "Protect the affected arm from cuts, burns and tight jewelry or clothing",
      "Report arm swelling, redness or warmth promptly",
    ],
    redFlags: [
      "Sudden arm swelling, redness or fever -> possible lymphedema or infection, notify provider",
      "Expanding hematoma or bright red drainage after surgery -> apply pressure and notify surgeon",
    ],
    priority: "Protect the arm on the surgical side from pressure, injections and injury to prevent lymphedema.",
  },
  "M02-G-030": {
    summary: "Cervical cancer is a largely preventable cancer caused by persistent high-risk HPV infection. NCLEX tests screening, vaccination and radiation implant precautions.",
    key: [
      "Persistent high-risk HPV (types 16 and 18) causes most cases",
      "Screening with Pap test and HPV testing detects precancer early",
      "HPV vaccine is recommended routinely at ages 11-12",
      "Risk factors: multiple partners, early sexual activity, smoking, immunosuppression",
    ],
    assess: [
      "Often asymptomatic early; abnormal Pap result",
      "Postcoital or intermenstrual bleeding",
      "Watery, foul-smelling vaginal discharge; pelvic pain in advanced disease",
    ],
    care: [
      "Prepare the patient for colposcopy and cervical biopsy; explain expected spotting",
      "Follow radiation safety (time, distance, shielding) with internal implants",
      "Keep the patient on bed rest with a Foley during brachytherapy; check implant is in place",
      "Assess for bleeding, infection and bowel or bladder complications",
      "Provide emotional support regarding fertility and sexuality",
    ],
    teach: [
      "Follow cervical screening guidelines and complete the HPV vaccine series",
      "Avoid smoking and use condoms to lower HPV risk",
      "After biopsy, avoid tampons, douching and intercourse as instructed",
    ],
    redFlags: [
      "Heavy vaginal bleeding after biopsy or implant -> notify provider immediately",
      "Dislodged radiation implant -> do not touch with bare hands; use long-handled forceps and lead container and notify radiation safety",
      "Fever or foul discharge -> notify provider for infection",
    ],
    priority: "Prevention through HPV vaccination and regular screening is the key; protect staff from radiation with time, distance and shielding.",
  },
  "M02-G-031": {
    summary: "Ovarian cancer is often diagnosed late because early symptoms are vague, giving it a high mortality rate. NCLEX focuses on risk factors, vague symptoms and CA-125 monitoring.",
    key: [
      "Called the silent killer; most cases found at advanced stage",
      "Risk factors: family history, BRCA1/BRCA2, nulliparity, infertility, increasing age",
      "No effective routine screening test for average-risk women",
      "Treatment is surgery (hysterectomy, bilateral salpingo-oophorectomy) plus chemotherapy",
    ],
    assess: [
      "Abdominal bloating, early satiety and pelvic pressure",
      "Increased abdominal girth or ascites",
      "Urinary urgency, constipation, vague abdominal pain",
    ],
    labs: [
      "CA-125 typically below 35 U/mL (typical adult range); used to monitor treatment response, not to screen",
    ],
    care: [
      "Assess abdominal girth and weight daily if ascites is present",
      "Provide preoperative bowel preparation and postoperative care for abdominal surgery",
      "Monitor for chemotherapy toxicity such as neutropenia, nausea and neuropathy",
      "Support coping with loss of fertility and body image changes",
    ],
    meds: [
      "Platinum/taxane chemotherapy (cisplatin, paclitaxel): monitor kidney function, hearing, neuropathy and blood counts",
    ],
    teach: [
      "Report persistent bloating, pelvic pain or early satiety lasting more than a few weeks",
      "Discuss genetic counseling if there is a family history of breast or ovarian cancer",
    ],
    redFlags: [
      "Sudden severe abdominal pain, rigidity or vomiting -> possible bowel obstruction or perforation, notify provider",
      "Shortness of breath from large ascites or pleural effusion -> raise head of bed and notify provider",
    ],
    priority: "Recognize that vague, persistent GI and pelvic symptoms in women may signal ovarian cancer and need prompt evaluation.",
  },
  "M02-G-032": {
    summary: "Endometrial cancer arises from the uterine lining and is the most common gynecologic cancer in the US. Abnormal postmenopausal bleeding is the classic early sign.",
    key: [
      "Driven by prolonged unopposed estrogen exposure",
      "Risk factors: obesity, diabetes, nulliparity, late menopause, tamoxifen use, estrogen-only therapy",
      "Usually found early because of bleeding, giving a good prognosis",
      "Diagnosis by endometrial biopsy; treatment is hysterectomy with bilateral salpingo-oophorectomy",
    ],
    assess: [
      "Postmenopausal vaginal bleeding (any amount)",
      "Abnormal heavy or irregular bleeding in perimenopausal women",
      "Pelvic pain or pressure in advanced disease",
    ],
    care: [
      "Prepare patient for endometrial biopsy or transvaginal ultrasound",
      "Provide routine preoperative and postoperative hysterectomy care",
      "Monitor vaginal bleeding, vital signs and pain after surgery",
      "Encourage early ambulation and incentive spirometry to prevent complications",
      "Support emotional needs about surgical menopause",
    ],
    meds: [
      "Progestin therapy: may be used for hormone-sensitive disease; monitor for thromboembolism and fluid retention",
    ],
    teach: [
      "Report any postmenopausal bleeding immediately",
      "Maintain a healthy weight and manage diabetes to lower risk",
      "Women on tamoxifen should report abnormal vaginal bleeding promptly",
    ],
    redFlags: [
      "Heavy vaginal bleeding with dizziness or low blood pressure -> call provider, anticipate IV fluids",
      "Unilateral leg swelling or pain after surgery -> possible DVT, notify provider",
    ],
    priority: "Any postmenopausal vaginal bleeding must be reported and evaluated for endometrial cancer.",
  },
  "M02-G-033": {
    summary: "Pancreatic cancer is an aggressive cancer, usually adenocarcinoma of the pancreatic head, often found late. NCLEX emphasizes painless jaundice, pain control and nutrition.",
    key: [
      "Risk factors: smoking, chronic pancreatitis, diabetes, obesity, family history",
      "Head tumors obstruct the bile duct causing painless jaundice",
      "Prognosis is poor because it is diagnosed at late stages",
      "Whipple procedure (pancreaticoduodenectomy) is the main surgery for resectable tumors",
    ],
    assess: [
      "Painless jaundice, dark urine and clay-colored stools",
      "Deep epigastric or back pain, worse lying flat and relieved leaning forward",
      "Weight loss, anorexia, new-onset diabetes, steatorrhea",
    ],
    labs: [
      "CA 19-9 typically below 37 U/mL (typical adult range); elevated in pancreatic cancer and used for monitoring",
      "Elevated bilirubin and alkaline phosphatase indicate bile duct obstruction",
    ],
    care: [
      "Manage pain proactively with scheduled analgesics and anticipate high opioid needs",
      "Monitor blood glucose and give insulin as ordered",
      "Provide small frequent high-calorie meals; give pancreatic enzymes with meals",
      "After Whipple, monitor for anastomotic leak, infection and delayed gastric emptying",
      "Offer palliative care and emotional support",
    ],
    meds: [
      "Pancreatic enzymes (pancrelipase): give with meals and snacks; do not crush enteric-coated forms",
    ],
    teach: [
      "Take enzymes with the first bite of food and monitor stool for improved consistency",
      "Report persistent pain, jaundice or uncontrolled blood sugar",
    ],
    redFlags: [
      "Fever, rigors and worsening jaundice -> possible cholangitis, notify provider immediately",
      "Hyperglycemia or hypoglycemia symptoms -> check blood glucose and treat per protocol",
    ],
    priority: "Control pain and nutrition: scheduled analgesia, enzyme replacement with meals and glucose monitoring.",
  },
  "M02-G-034": {
    summary: "Liver cancer is most often hepatocellular carcinoma arising in cirrhotic livers or chronic hepatitis B or C. NCLEX stresses bleeding risk, ascites and AFP monitoring.",
    key: [
      "Major risk factors: cirrhosis, chronic hepatitis B or C, alcohol use, aflatoxin",
      "Hepatitis B vaccination reduces risk",
      "Liver also receives metastases from other cancers (GI, breast, lung)",
      "Treatment: resection, transplant, ablation, embolization or systemic therapy",
    ],
    assess: [
      "Right upper quadrant pain, hepatomegaly, jaundice",
      "Ascites, weight loss and fatigue",
      "Easy bruising and bleeding from impaired clotting",
    ],
    labs: [
      "Alpha-fetoprotein (AFP) typically below 10 ng/mL (typical adult range); elevated in hepatocellular carcinoma",
      "Prolonged PT/INR, low albumin and elevated bilirubin show reduced liver function",
    ],
    care: [
      "Assess for bleeding and apply prolonged pressure after venipuncture",
      "Monitor abdominal girth and daily weight for ascites",
      "After liver biopsy, lie on the right side and monitor for hemorrhage",
      "Provide small frequent meals and manage ascites with sodium restriction",
      "Monitor for hepatic encephalopathy (confusion, asterixis)",
    ],
    meds: [
      "Avoid or limit acetaminophen and hepatotoxic drugs; monitor liver enzymes",
      "Lactulose: used for hepatic encephalopathy; goal 2-3 soft stools daily",
    ],
    teach: [
      "Avoid alcohol and unnecessary over-the-counter drugs",
      "Use a soft toothbrush and electric razor to prevent bleeding",
      "Report vomiting blood, black stools or increasing confusion",
    ],
    redFlags: [
      "Hematemesis or black tarry stools -> possible varices bleeding, call emergency team",
      "New confusion or drowsiness -> possible hepatic encephalopathy, notify provider",
    ],
    priority: "Prevent and monitor for bleeding: impaired clotting makes biopsy sites and varices life-threatening.",
  },
  "M02-G-040": {
    summary: "Basal cell carcinoma is the most common skin cancer and rarely metastasizes. It arises on sun-exposed skin and is highly curable with early removal.",
    key: [
      "Arises from basal cells of the epidermis; slow growing and locally invasive",
      "Main risk factor is cumulative ultraviolet sun exposure; fair skin raises risk",
      "Rarely metastasizes but can destroy local tissue if untreated",
      "Treated by excision, Mohs surgery, curettage, cryotherapy or topical agents",
    ],
    assess: [
      "Pearly, waxy or translucent papule with rolled borders and telangiectasia",
      "Central ulceration that bleeds or crusts and does not heal",
      "Most often on face, nose, ears and neck",
    ],
    care: [
      "Assess and document lesion size, color, borders and location",
      "Prepare the patient for biopsy and keep the site clean and covered afterward",
      "Provide postoperative wound care and monitor for infection or bleeding",
      "Assess the rest of the skin for additional lesions at each visit",
    ],
    teach: [
      "Use sunscreen SPF 30 or higher and protective clothing; avoid tanning beds",
      "Perform monthly skin self-examination and annual dermatology checks",
      "Report any sore that does not heal in several weeks",
    ],
    redFlags: [
      "Rapidly enlarging or bleeding lesion -> report to provider for evaluation",
      "Signs of wound infection after removal (redness, warmth, pus, fever) -> notify provider",
    ],
    priority: "Teach sun protection and prompt evaluation of any non-healing, pearly or ulcerated skin lesion.",
  },
  "M02-G-041": {
    summary: "Squamous cell carcinoma of the skin arises from epidermal keratinocytes and can metastasize, unlike basal cell carcinoma. It is linked to sun exposure and chronic skin damage.",
    key: [
      "Second most common skin cancer; higher metastatic risk than basal cell carcinoma",
      "Risk factors: UV exposure, actinic keratosis, immunosuppression, chronic wounds, arsenic",
      "Actinic keratoses are premalignant lesions that can progress",
      "Treated by excision, Mohs surgery, curettage or radiation",
    ],
    assess: [
      "Scaly, red, firm nodule or flat lesion with a crusted or ulcerated surface",
      "Non-healing sore on sun-exposed skin, lips or ears",
      "Lesion that is tender or grows quickly",
    ],
    care: [
      "Inspect all skin and note any lesion that bleeds, crusts or is non-healing",
      "Prepare for biopsy and provide wound care afterward",
      "Assess regional lymph nodes for enlargement",
      "Monitor wound healing and for infection after excision",
    ],
    teach: [
      "Apply broad-spectrum sunscreen daily and avoid peak sun hours",
      "Perform monthly self skin checks and see a provider for any changing lesion",
      "Immunosuppressed patients need more frequent skin examinations",
    ],
    redFlags: [
      "Enlarged hard lymph nodes near the lesion -> report for possible metastasis",
      "Rapidly growing painful lesion -> prompt provider evaluation",
    ],
    priority: "Unlike basal cell carcinoma, squamous cell carcinoma can spread, so early detection and removal matter.",
  },
  "M02-G-042": {
    summary: "Melanoma is the most dangerous skin cancer, arising from melanocytes and able to metastasize early. NCLEX tests the ABCDE warning signs and the importance of early excision.",
    key: [
      "Prognosis depends on tumor thickness (Breslow depth); early excision is curative",
      "ABCDE: Asymmetry, Border irregularity, Color variation, Diameter over 6 mm, Evolving",
      "Risk factors: intense intermittent sun exposure, sunburns, fair skin, many moles, family history",
      "Biopsy must be excisional with narrow margins; avoid shave biopsy of suspected melanoma",
    ],
    assess: [
      "Changing mole that is itchy, bleeding or irregular in color",
      "New dark lesion or one that looks different from other moles",
      "Enlarged regional lymph nodes",
    ],
    care: [
      "Perform a full skin assessment including scalp, soles and nails",
      "Prepare for wide excision and sentinel lymph node biopsy",
      "Provide wound care and monitor for infection and lymphedema",
      "Support coping with diagnosis and long-term follow-up",
    ],
    meds: [
      "Immune checkpoint inhibitors (pembrolizumab, nivolumab): monitor for immune-related colitis, hepatitis, pneumonitis and thyroid problems",
    ],
    teach: [
      "Check skin monthly using the ABCDE criteria and report any change",
      "Use sunscreen SPF 30 or higher, wear protective clothing, avoid tanning beds",
      "Schedule regular dermatology follow-up after treatment",
    ],
    redFlags: [
      "Any mole with ABCDE changes -> refer for biopsy promptly",
      "Severe diarrhea, cough or yellow skin on immunotherapy -> notify provider immediately",
    ],
    priority: "Any changing mole needs prompt biopsy; early detection and excision are the key to survival.",
  },
  "M02-G-043": {
    summary: "Cancer staging describes how far a cancer has spread, guiding treatment and prognosis. NCLEX commonly tests the TNM system and the difference between grading and staging.",
    key: [
      "TNM: T = tumor size/extent, N = regional lymph node involvement, M = distant metastasis",
      "Stages generally range from 0 (in situ) to IV (distant spread)",
      "Grading describes how abnormal tumor cells look (differentiation), not how far it has spread",
      "Well-differentiated cells look more normal and usually grow slower than poorly differentiated cells",
    ],
    assess: [
      "Imaging (CT, MRI, PET), biopsy and tumor markers establish extent of disease",
      "Lymph node status and presence of metastases determine stage",
      "Patient performance status helps guide treatment choices",
    ],
    care: [
      "Explain staging tests and prepare the patient for procedures",
      "Provide emotional support while waiting for results",
      "Clarify that stage and grade are different concepts when teaching",
      "Help the patient understand the plan of care after staging is completed",
    ],
    teach: [
      "Explain that staging determines the best treatment and expected outcomes",
      "Encourage questions and use of a patient navigator or support resources",
    ],
    redFlags: [
      "Patient with unmanaged anxiety or distress after staging results -> arrange counseling or social work",
      "New neurologic changes or severe pain suggesting metastasis -> notify provider",
    ],
    priority: "Remember TNM: tumor size, node involvement and metastasis define the stage, which is different from tumor grade.",
  },
  "M02-G-044": {
    summary: "Chemotherapy uses cytotoxic drugs that kill rapidly dividing cells, causing both tumor response and toxicity to normal tissue. NCLEX focuses on handling, extravasation and managing bone marrow and GI toxicity.",
    key: [
      "Targets rapidly dividing cells: marrow, GI mucosa, hair follicles",
      "Nadir is the lowest blood count point, usually 7-14 days after dosing",
      "Hazardous drugs require PPE, closed-system handling and spill precautions",
      "Vesicant drugs can cause severe tissue necrosis if they extravasate",
    ],
    assess: [
      "Neutropenia, anemia and thrombocytopenia on CBC",
      "Nausea, vomiting, mucositis and diarrhea",
      "Alopecia, fatigue and neuropathy",
    ],
    labs: [
      "ANC below 500/mm3 is severe neutropenia; platelets below 20,000/mm3 raise spontaneous bleeding risk (typical thresholds)",
      "Hgb about 12-16 g/dL female and 14-18 g/dL male (typical adult range); monitor for anemia",
    ],
    care: [
      "Verify a patent IV with a blood return before giving vesicants",
      "Stop the infusion immediately if extravasation is suspected and follow protocol",
      "Give antiemetics before chemotherapy and monitor blood counts before each cycle",
      "Use neutropenic precautions and hand hygiene during nadir",
      "Use double-check verification and wear chemotherapy-rated gloves and gown",
    ],
    meds: [
      "Antiemetics (ondansetron, aprepitant): give before chemotherapy to prevent nausea",
      "Growth factors (filgrastim): stimulate white cells; monitor bone pain",
      "Doxorubicin: monitor cumulative cardiac toxicity; cisplatin: monitor kidney function and hearing",
    ],
    teach: [
      "Take temperature if feeling unwell and report fever 100.4 F (38 C) or higher",
      "Use a soft toothbrush and rinse mouth often to prevent mucositis",
      "Avoid crowds, sick contacts and live vaccines during treatment",
    ],
    redFlags: [
      "Fever 100.4 F or higher during chemotherapy -> emergency; notify provider immediately",
      "Burning, swelling or pain at IV site during infusion -> stop infusion, suspect extravasation",
      "Bleeding or severe diarrhea -> notify provider",
    ],
    priority: "Fever during chemotherapy is an emergency, and any suspected extravasation requires stopping the infusion immediately.",
  },
  "M02-G-045": {
    summary: "Radiation therapy uses ionizing radiation to destroy cancer cells with local effects at the treatment site. NCLEX tests safety principles for internal radiation and skin care for external beam therapy.",
    key: [
      "External beam radiation does not make the patient radioactive",
      "Internal radiation (brachytherapy) with sealed sources can make the patient or body fluids temporarily radioactive",
      "Radiation safety uses time, distance and shielding (ALARA)",
      "Side effects are local to the treated area and cumulative",
    ],
    assess: [
      "Skin erythema, dryness and desquamation in the treatment field",
      "Fatigue, taste changes and mucositis for head and neck fields",
      "Site-specific effects: nausea or diarrhea (abdomen), dyspnea (chest)",
    ],
    care: [
      "Cluster care to limit time in the room and keep maximum distance from internal sources",
      "Use a private room with a lead apron for internal radiation; pregnant staff must not care for these patients",
      "Keep skin markings; clean gently with mild soap and avoid lotions, heat and tight clothing in the field",
      "Monitor for bone marrow suppression with blood counts",
      "Provide small frequent meals and mouth care",
    ],
    teach: [
      "Avoid sun exposure and do not use adhesives, creams or heat on the treated skin",
      "Wear loose cotton clothing over the treatment area",
      "Rest, hydrate and report burns, blistering or severe diarrhea",
    ],
    redFlags: [
      "Dislodged brachytherapy source -> do not touch it; use long forceps to place in lead container and notify radiation safety",
      "Moist desquamation or signs of infection -> notify provider",
      "Pregnant visitors or children must not stay in the room",
    ],
    priority: "Protect staff with time, distance and shielding, and protect the patient's treated skin from irritation.",
  },
  "M02-G-046": {
    summary: "Immunotherapy harnesses the immune system to attack cancer, including checkpoint inhibitors and CAR T-cell therapy. NCLEX emphasizes recognizing immune-related adverse events and cytokine release syndrome.",
    key: [
      "Checkpoint inhibitors (pembrolizumab, nivolumab) release brakes on T cells",
      "Immune-related adverse events can affect skin, GI tract, liver, lungs and endocrine glands",
      "CAR T-cell therapy can cause cytokine release syndrome and neurotoxicity",
      "Toxicities can appear weeks to months after starting therapy",
    ],
    assess: [
      "Rash, diarrhea, cough or dyspnea and fatigue",
      "Jaundice or dark urine suggesting hepatitis",
      "Fever, hypotension, hypoxia (cytokine release syndrome); confusion or tremor (neurotoxicity)",
    ],
    labs: [
      "Monitor liver enzymes, TSH and cortisol; thyroid and adrenal dysfunction are common immune-related effects",
    ],
    care: [
      "Obtain baseline and ongoing vital signs, liver and thyroid labs",
      "Monitor infusion reactions: fever, chills, hypotension; stop infusion and notify provider",
      "Use tocilizumab and corticosteroids for cytokine release syndrome as ordered",
      "Teach patients to report symptoms early because immune effects can progress quickly",
    ],
    meds: [
      "Corticosteroids: treat immune-related toxicity; monitor glucose and infection risk",
      "Tocilizumab: used for severe cytokine release syndrome after CAR T therapy",
    ],
    teach: [
      "Report new diarrhea, rash, cough, vision change or extreme fatigue right away",
      "Carry a wallet card noting immunotherapy treatment",
    ],
    redFlags: [
      "Severe diarrhea or abdominal pain -> possible immune colitis, notify provider immediately",
      "Fever with hypotension after CAR T infusion -> cytokine release syndrome, rapid response",
      "New confusion or seizure -> neurotoxicity, notify provider",
    ],
    priority: "Teach and monitor for immune-related side effects, because early reporting prevents serious organ damage.",
  },
  "M02-G-047": {
    summary: "Bone marrow transplant (hematopoietic stem cell transplant) replaces diseased marrow with healthy stem cells after high-dose conditioning. NCLEX emphasizes infection protection, bleeding risk and graft-versus-host disease.",
    key: [
      "Allogeneic uses donor cells; autologous uses the patient's own cells",
      "Conditioning chemotherapy or radiation destroys the recipient's marrow",
      "Engraftment is when new cells begin producing blood cells, usually 2-4 weeks after infusion",
      "Pancytopenia leaves the patient highly susceptible to infection and bleeding until engraftment",
    ],
    assess: [
      "Fever, chills or signs of infection during neutropenia",
      "Mucositis, nausea, vomiting and diarrhea from conditioning",
      "Rash, jaundice or diarrhea suggesting graft-versus-host disease",
    ],
    care: [
      "Place in protective isolation or private room; strict hand hygiene",
      "Infuse stem cells like a blood product; monitor for fever, dyspnea and hypotension",
      "Monitor CBC, platelets and bleeding precautions",
      "Provide mouth care and nutritional support",
      "Monitor for hepatic veno-occlusive disease: weight gain, painful hepatomegaly, jaundice",
    ],
    meds: [
      "Immunosuppressants (cyclosporine, tacrolimus): monitor drug levels, kidney function and blood pressure",
      "Antimicrobial prophylaxis: give as ordered to prevent infection during immunosuppression",
    ],
    teach: [
      "Avoid crowds, sick contacts, raw foods and standing water",
      "Report fever, bleeding, rash or diarrhea immediately",
      "Complete follow-up visits and understand lifelong infection risk",
    ],
    redFlags: [
      "Fever 100.4 F (38 C) or higher during neutropenia -> emergency, notify provider",
      "Skin rash, jaundice or severe diarrhea -> possible graft-versus-host disease, notify provider",
      "Bleeding or platelets critically low -> apply bleeding precautions and notify provider",
    ],
    priority: "Protect from infection and bleeding until engraftment, and watch for graft-versus-host disease.",
  },
  "M02-G-048": {
    summary: "Transfusion reactions range from mild febrile reactions to life-threatening hemolytic reactions. The first nursing action for any suspected reaction is to stop the transfusion.",
    key: [
      "Acute hemolytic reaction (ABO incompatibility) is the most dangerous",
      "Febrile non-hemolytic reaction: fever and chills without hemolysis",
      "Allergic reaction: urticaria and itching; anaphylaxis is severe",
      "Other reactions: TACO (circulatory overload), TRALI, bacterial contamination",
    ],
    assess: [
      "Fever, chills, flank or back pain, hypotension, dark urine (hemolytic)",
      "Hives, itching, wheezing (allergic)",
      "Dyspnea, cough, crackles, hypertension (TACO)",
    ],
    care: [
      "STOP the transfusion immediately and keep the IV open with normal saline using new tubing",
      "Stay with the patient, check vital signs and notify the provider",
      "Verify patient and blood product identification; send blood bag, tubing and samples to the blood bank",
      "Obtain urine sample for hemoglobin and monitor kidney function",
      "Document the reaction and treatments given",
    ],
    meds: [
      "Diphenhydramine for mild allergic reactions; epinephrine for anaphylaxis per orders",
      "Acetaminophen for febrile reaction after hemolysis is ruled out; diuretics for volume overload",
    ],
    teach: [
      "Instruct the patient to report chills, itching, back pain or shortness of breath at once",
      "Explain that vital signs are monitored closely, especially in the first 15 minutes",
    ],
    redFlags: [
      "Hypotension, flank pain, red-brown urine or chills -> suspected hemolytic reaction, stop transfusion and call rapid response",
      "Wheezing, stridor or swelling -> anaphylaxis, stop transfusion and give epinephrine as ordered",
      "Sudden dyspnea and crackles -> circulatory overload or TRALI, stop and raise head of bed",
    ],
    priority: "At the first sign of any reaction, stop the transfusion, keep the line open with saline and notify the provider.",
  },
  "M02-G-049": {
    summary: "Febrile neutropenia is fever with a very low neutrophil count, commonly after chemotherapy, and is a life-threatening emergency. Prompt antibiotics are time-critical.",
    key: [
      "Defined as temperature 100.4 F (38 C) or higher with ANC below 500/mm3 (or expected to fall)",
      "Infection can progress to sepsis quickly because signs of inflammation may be absent",
      "Obtain cultures before antibiotics, but do not delay antibiotics",
      "Avoid rectal temperatures, suppositories and enemas",
    ],
    assess: [
      "Fever, chills and malaise; may have minimal localizing signs",
      "Tachycardia, hypotension, altered mental status suggest sepsis",
      "Check mouth, skin, IV sites and perineum for infection sources",
    ],
    labs: [
      "ANC below 500/mm3 (typical definition of severe neutropenia); normal ANC is about 1,500-8,000/mm3",
      "Obtain blood cultures from each lumen of central line and peripheral site, lactate and CBC",
    ],
    care: [
      "Give broad-spectrum IV antibiotics within 60 minutes of arrival per protocol",
      "Notify the provider immediately for any fever in a patient on chemotherapy",
      "Use protective isolation, strict hand hygiene and no fresh flowers or raw foods",
      "Monitor vital signs frequently and watch for sepsis",
      "Avoid invasive procedures such as rectal temperatures and urinary catheters when possible",
    ],
    meds: [
      "Empiric antipseudomonal beta-lactam (cefepime, piperacillin-tazobactam): give promptly",
      "Filgrastim: stimulates neutrophil recovery; monitor for bone pain",
    ],
    teach: [
      "Check temperature when feeling ill; report 100.4 F (38 C) or higher immediately",
      "Do not take acetaminophen before calling, since it may mask fever",
      "Practice meticulous hand and mouth hygiene",
    ],
    redFlags: [
      "Fever with low ANC -> medical emergency, call provider and start antibiotics immediately",
      "Hypotension, confusion or rapid breathing -> sepsis, activate rapid response",
    ],
    priority: "Any fever in a neutropenic patient is an emergency: cultures, then antibiotics within one hour.",
  },
  "M02-G-050": {
    summary: "Oncologic emergencies are life-threatening complications of cancer or its treatment that require immediate recognition. NCLEX commonly tests spinal cord compression, SVC syndrome, tumor lysis and hypercalcemia.",
    key: [
      "Spinal cord compression: back pain progressing to weakness, sensory loss and bowel or bladder dysfunction",
      "Superior vena cava syndrome: facial and neck swelling, dyspnea from venous obstruction",
      "Tumor lysis syndrome and hypercalcemia of malignancy are metabolic emergencies",
      "Others: febrile neutropenia, DIC, SIADH, cardiac tamponade",
    ],
    assess: [
      "New severe back pain with leg weakness or numbness",
      "Facial edema, distended neck veins, dyspnea and cough",
      "Confusion, constipation, polyuria (hypercalcemia); hyponatremia with SIADH",
    ],
    care: [
      "Recognize the emergency and notify the provider immediately",
      "For spinal cord compression, keep patient flat and immobilized and expect steroids and radiation",
      "For SVC syndrome, raise head of bed, give oxygen and avoid IV in upper extremities per orders",
      "For hypercalcemia, give IV normal saline and bisphosphonates as ordered",
      "Prepare for rapid treatment with radiation, chemotherapy or stenting as indicated",
    ],
    meds: [
      "Dexamethasone: reduces edema in cord compression and SVC syndrome; monitor glucose",
      "Zoledronic acid or calcitonin: lowers calcium; monitor renal function",
    ],
    teach: [
      "Teach cancer patients to report new back pain, weakness, swelling of the face or sudden confusion",
      "Explain that early treatment of these emergencies prevents permanent damage",
    ],
    redFlags: [
      "New leg weakness or loss of bowel/bladder control -> immediate provider notification, prevent permanent paralysis",
      "Facial swelling with stridor or dyspnea -> airway emergency, call rapid response",
      "Sudden confusion or seizure -> check calcium and sodium and notify provider",
    ],
    priority: "Recognize the early warning signs and escalate immediately, since delay can cause permanent neurologic damage or death.",
  },
  "M02-H-001": {
    summary: "Osteoporosis is reduced bone mass and deteriorated bone architecture, raising fracture risk, especially in postmenopausal women. NCLEX focuses on prevention, fall safety and bisphosphonate administration.",
    key: [
      "Risk factors: postmenopause, age, low calcium or vitamin D, smoking, alcohol, sedentary lifestyle, steroid use",
      "Often silent until fracture occurs (hip, vertebra, wrist)",
      "Diagnosed by DEXA scan; T-score of -2.5 or lower indicates osteoporosis",
      "Weight-bearing exercise and adequate calcium and vitamin D help prevent loss",
    ],
    assess: [
      "Loss of height and kyphosis (dowager hump)",
      "Back pain or sudden fracture after minor trauma",
      "Assess fall risk, diet and medication history",
    ],
    care: [
      "Implement fall precautions: remove hazards, ensure good lighting and assistive devices",
      "Encourage weight-bearing exercise such as walking",
      "Provide calcium and vitamin D rich foods or supplements as ordered",
      "Use gentle handling and body mechanics when moving the patient",
    ],
    meds: [
      "Alendronate: give first thing in the morning with a full glass of water, upright for 30 minutes, on an empty stomach",
      "Calcium and vitamin D supplements: calcium carbonate with meals, citrate any time",
    ],
    teach: [
      "Stop smoking, limit alcohol and caffeine, and do weight-bearing exercise regularly",
      "Report thigh or groin pain and jaw pain with bisphosphonates",
      "Make the home safe: remove loose rugs and install grab bars",
    ],
    redFlags: [
      "Sudden severe back pain after bending or lifting -> possible vertebral fracture, notify provider",
      "Chest pain or severe heartburn on bisphosphonate -> esophagitis, hold the dose and notify provider",
    ],
    priority: "Prevent fractures by promoting calcium, vitamin D, weight-bearing exercise and fall prevention.",
  },
  "M02-H-002": {
    summary: "Osteoarthritis is a degenerative joint disease caused by cartilage breakdown, most common in weight-bearing joints. It is non-systemic and worsens with activity.",
    key: [
      "Wear-and-tear cartilage degeneration; risk rises with age, obesity and joint injury",
      "Commonly affects knees, hips, hands (DIP/PIP) and spine",
      "Pain worsens with activity and improves with rest; morning stiffness lasts under 30 minutes",
      "Heberden nodes (DIP) and Bouchard nodes (PIP) are classic findings",
    ],
    assess: [
      "Joint pain, crepitus and limited range of motion",
      "Asymmetric joint involvement without systemic symptoms",
      "Bony enlargement of finger joints",
    ],
    care: [
      "Encourage weight loss and low-impact exercise (swimming, walking)",
      "Apply heat for stiffness and cold for acute inflammation",
      "Teach joint protection and energy conservation and use assistive devices",
      "Schedule rest periods and pace activities",
    ],
    meds: [
      "Acetaminophen: first-line analgesic; max 3-4 g/day and watch liver function",
      "NSAIDs: take with food; monitor for GI bleeding, kidney and cardiovascular risk",
      "Intra-articular corticosteroid or hyaluronic acid injections as ordered",
    ],
    teach: [
      "Maintain a healthy weight to reduce joint stress",
      "Use a cane on the side opposite the affected joint",
      "Avoid overuse and alternate rest with activity",
    ],
    redFlags: [
      "Hot, red, swollen joint with fever -> possible septic arthritis, notify provider",
      "Black tarry stools or abdominal pain on NSAIDs -> GI bleed, notify provider",
    ],
    priority: "Reduce joint stress through weight control, pacing activity and safe pain management.",
  },
  "M02-H-003": {
    summary: "Rheumatoid arthritis is a chronic systemic autoimmune disease causing symmetric joint inflammation and deformity. NCLEX contrasts it with osteoarthritis and focuses on DMARD safety.",
    key: [
      "Autoimmune synovial inflammation affecting small joints symmetrically",
      "Morning stiffness lasts over 30-60 minutes and improves with activity",
      "Systemic features: fatigue, low-grade fever, nodules, and lung, heart and eye involvement",
      "Early DMARD treatment prevents joint destruction",
    ],
    assess: [
      "Symmetric painful, warm, swollen joints of hands and feet",
      "Deformities such as ulnar deviation and swan-neck",
      "Rheumatoid nodules, fatigue, weight loss",
    ],
    labs: [
      "Rheumatoid factor and anti-CCP antibody positive; elevated ESR and CRP indicate inflammation",
      "ESR about 0-20 mm/hr and CRP below 1 mg/dL (typical adult range); both rise in flares",
    ],
    care: [
      "Balance rest and activity; rest inflamed joints and use splints",
      "Apply warmth (warm baths in the morning) for stiffness",
      "Use range-of-motion exercises and occupational therapy for joint protection",
      "Monitor for infection and medication side effects",
    ],
    meds: [
      "Methotrexate: monitor CBC and liver function; folic acid supplement; teratogenic",
      "Biologics (etanercept, adalimumab): screen for TB and hepatitis B, report infection signs",
      "Corticosteroids: taper slowly and monitor glucose and bone density",
    ],
    teach: [
      "Take DMARDs consistently even when feeling well and avoid live vaccines on biologics",
      "Report fever or infection symptoms promptly",
      "Avoid pregnancy while on methotrexate",
    ],
    redFlags: [
      "Fever or signs of infection on immunosuppressants -> notify provider immediately",
      "Sudden severe pain in neck with numbness -> possible cervical subluxation, notify provider",
    ],
    priority: "Treat early with DMARDs and monitor for infection, because immunosuppressive therapy raises risk.",
  },
  "M02-H-004": {
    summary: "Gout is a metabolic arthritis caused by uric acid crystal deposition in joints, often presenting as sudden severe pain in the great toe. Management focuses on acute pain control and long-term urate lowering.",
    key: [
      "Hyperuricemia leads to monosodium urate crystals in joints",
      "Triggers: purine-rich foods (organ meats, shellfish), alcohol, dehydration, diuretics",
      "Acute attacks often start at night in the first metatarsophalangeal joint",
      "Tophi are chronic urate deposits in soft tissue",
    ],
    assess: [
      "Sudden severe hot, red, swollen, exquisitely tender joint",
      "Low-grade fever during attacks",
      "Tophi on ears, elbows or fingers",
    ],
    labs: [
      "Uric acid about 3.5-7.2 mg/dL (typical adult range); gout risk rises above 6.8 mg/dL",
    ],
    care: [
      "Rest and elevate the affected joint; avoid pressure from bedding",
      "Encourage fluids of 2-3 L/day to lower uric acid and prevent kidney stones",
      "Apply ice for acute attack as tolerated",
      "Provide low-purine diet teaching and limit alcohol",
    ],
    meds: [
      "Colchicine: give at the first sign of attack; monitor for diarrhea and nausea",
      "Allopurinol: lowers uric acid long term; do not start during acute attack, report rash",
      "NSAIDs (indomethacin) for acute pain; avoid aspirin because it raises uric acid",
    ],
    teach: [
      "Avoid organ meats, anchovies, shellfish and alcohol, especially beer",
      "Maintain hydration and healthy weight",
      "Report skin rash while taking allopurinol immediately",
    ],
    redFlags: [
      "Rash with fever on allopurinol -> stop and notify provider (hypersensitivity)",
      "Severe diarrhea, vomiting or muscle pain with colchicine -> hold and notify provider",
    ],
    priority: "Manage the acute attack with rest and anti-inflammatory therapy, then teach diet, fluids and long-term urate control.",
  },
  "M02-H-005": {
    summary: "Osteomyelitis is a bone infection, most often caused by Staphylococcus aureus, that requires prolonged antibiotic therapy. NCLEX stresses early recognition, immobilization and long-term IV antibiotics.",
    key: [
      "Spread occurs from open wounds, surgery, adjacent infection or bloodstream",
      "Diabetic foot ulcers and open fractures are major risks",
      "Acute infection needs 4-6 weeks of IV antibiotics; chronic disease may need surgical debridement",
      "MRI is the most sensitive imaging; bone biopsy confirms the organism",
    ],
    assess: [
      "Localized bone pain, warmth, swelling and tenderness",
      "Fever, chills and malaise",
      "Drainage from wound or sinus tract",
    ],
    labs: [
      "WBC about 4,500-11,000/mm3 (typical adult range) and ESR/CRP elevated with infection",
      "Positive blood or bone culture identifies the organism",
    ],
    care: [
      "Immobilize and support the affected limb and handle gently",
      "Administer IV antibiotics on time and monitor drug levels as ordered",
      "Provide sterile wound care and monitor drainage",
      "Maintain a PICC or central line and watch for line complications",
      "Encourage a high-protein, high-calorie, vitamin C diet",
    ],
    meds: [
      "IV antibiotics for 4-6 weeks: monitor for allergic reactions, renal function and C. difficile",
      "Vancomycin: monitor trough levels, creatinine and infuse slowly to avoid red man syndrome",
    ],
    teach: [
      "Complete the entire antibiotic course even when feeling better",
      "Care for the PICC line and report fever, redness or swelling",
      "Report new pain, drainage or fever promptly",
    ],
    redFlags: [
      "Sudden severe pain, deformity or crepitus -> possible pathologic fracture, immobilize and notify provider",
      "Fever with hypotension -> sepsis, notify provider immediately",
    ],
    priority: "Give prolonged IV antibiotics on schedule and protect the infected bone from further injury.",
  },
  "M02-H-006": {
    summary: "Osteosarcoma is a malignant bone tumor most common in adolescents and young adults, often near the knee. It frequently metastasizes to the lungs.",
    key: [
      "Most common primary malignant bone tumor in adolescents, often distal femur or proximal tibia",
      "Treatment includes neoadjuvant chemotherapy, surgical resection or limb salvage",
      "Lungs are the most common metastasis site",
      "Alkaline phosphatase is often elevated",
    ],
    assess: [
      "Persistent bone pain that worsens at night",
      "Palpable mass or swelling near a joint",
      "Pathologic fracture after minor injury",
    ],
    labs: [
      "Alkaline phosphatase about 44-147 U/L (typical adult range); often elevated in osteosarcoma",
    ],
    care: [
      "Provide pain control and handle the limb carefully to prevent fracture",
      "Monitor chemotherapy toxicities and blood counts",
      "After surgery, monitor neurovascular status and wound healing",
      "Support body image and coping, particularly for adolescents",
      "Provide rehabilitation, prosthetic care and psychological support after amputation",
    ],
    meds: [
      "Methotrexate with leucovorin rescue: monitor kidney function and hydrate well",
      "Doxorubicin and cisplatin: monitor cardiac, kidney and hearing toxicity",
    ],
    teach: [
      "Report persistent bone pain or swelling without injury",
      "Teach infection prevention during chemotherapy",
      "Connect family with oncology and rehab support services",
    ],
    redFlags: [
      "Sudden sharp pain or deformity -> possible pathologic fracture, immobilize and notify provider",
      "Cough, chest pain or dyspnea -> possible lung metastasis, notify provider",
    ],
    priority: "Recognize persistent nighttime bone pain in adolescents and protect the limb while supporting chemotherapy and surgery.",
  },
  "M02-H-007": {
    summary: "A bone fracture is a break in bone continuity from trauma or weakened bone. Priority is neurovascular assessment, immobilization and prevention of complications.",
    key: [
      "Types: simple/closed, open/compound, comminuted, greenstick, spiral, transverse, pathologic",
      "Immobilize the joint above and below the fracture before moving the patient",
      "Healing stages: hematoma, soft callus, hard callus, remodeling",
      "Complications: compartment syndrome, fat embolism, DVT/PE, infection, nonunion",
    ],
    assess: [
      "Pain, swelling, deformity, bruising and loss of function",
      "Crepitus and abnormal movement at the site",
      "Neurovascular check: pulse, color, temperature, capillary refill, sensation, movement",
    ],
    care: [
      "Immobilize with splint without realigning; check neurovascular status before and after",
      "Apply ice and elevate the limb above the heart to reduce swelling",
      "Give analgesics and monitor for increasing pain unrelieved by medication",
      "Prepare for reduction, casting or surgery as ordered",
      "Encourage early mobility and use of assistive devices as ordered",
    ],
    meds: [
      "Opioids and NSAIDs for pain; monitor respiratory status and bleeding risk",
      "Prophylactic anticoagulants (enoxaparin) after lower-extremity fractures: monitor for bleeding",
    ],
    teach: [
      "Elevate the limb and report numbness, tingling, color change or increasing pain",
      "Follow weight-bearing restrictions and use crutches correctly",
      "Eat adequate protein, calcium and vitamin D for healing",
    ],
    redFlags: [
      "Pain unrelieved by medication with pallor or loss of pulse -> possible compartment syndrome, notify provider immediately",
      "Sudden dyspnea, chest pain or confusion -> possible embolism, call rapid response",
    ],
    priority: "Immobilize the fracture and assess neurovascular status frequently, reporting changes immediately.",
  },
  "M02-H-008": {
    summary: "An open fracture breaks the skin, exposing bone to contamination and creating high infection risk. It is a surgical emergency needing antibiotics, tetanus prophylaxis and debridement.",
    key: [
      "Bone or wound communicates with the external environment",
      "High risk for osteomyelitis, sepsis and tetanus",
      "Treat with antibiotics promptly, tetanus update and surgical irrigation/debridement",
      "Control bleeding with direct pressure; do not push exposed bone back in",
    ],
    assess: [
      "Visible wound with bone protruding or deep laceration at fracture site",
      "Bleeding, severe pain and deformity",
      "Distal pulses, sensation and motor function",
    ],
    care: [
      "Cover the wound with sterile saline-moistened dressing and immobilize in the position found",
      "Control bleeding with direct pressure and monitor for shock",
      "Assess neurovascular status frequently",
      "Administer IV antibiotics and tetanus prophylaxis promptly as ordered",
      "Prepare for surgical debridement and fixation",
    ],
    meds: [
      "IV cephalosporin (and aminoglycoside for severe wounds): give as soon as possible",
      "Tetanus toxoid or immune globulin per immunization status",
    ],
    teach: [
      "Explain need for surgery and prolonged antibiotic therapy",
      "Teach signs of infection and pin or wound site care",
    ],
    redFlags: [
      "Heavy bleeding or signs of shock -> direct pressure, call for help, IV access",
      "Fever, purulent drainage or foul odor -> possible infection, notify provider",
      "Cool, pale limb with weak pulses -> vascular injury, notify provider immediately",
    ],
    priority: "Cover with a sterile moist dressing, control bleeding, immobilize and give antibiotics and tetanus promptly.",
  },
  "M02-H-009": {
    summary: "A closed fracture leaves the skin intact, so infection risk is lower, but swelling can still threaten circulation. Priority is neurovascular monitoring and immobilization.",
    key: [
      "Skin remains intact over the fracture",
      "Swelling and bleeding inside tissue can compress nerves and vessels",
      "Treatment: closed reduction, casting or splint, or internal fixation",
      "Elevate and apply ice for first 24-48 hours to limit edema",
    ],
    assess: [
      "Pain, swelling, bruising and deformity without a skin break",
      "Check 6 Ps: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia",
      "Compare to the unaffected limb",
    ],
    care: [
      "Immobilize the limb and elevate to heart level or above",
      "Assess neurovascular status frequently and document findings",
      "Apply ice wrapped in cloth for 20 minutes at a time",
      "Administer analgesics and monitor pain trends",
      "Prepare patient for reduction and casting or surgery",
    ],
    meds: [
      "Analgesics (acetaminophen, opioids as ordered): treat pain, but pain not relieved by medication is a warning sign",
    ],
    teach: [
      "Keep limb elevated and move fingers or toes often",
      "Report increasing pain, numbness, color change or swelling",
      "Do not insert objects under the cast to scratch",
    ],
    redFlags: [
      "Severe pain unrelieved by opioids, especially with pain on passive stretch -> possible compartment syndrome, notify provider immediately",
      "Pale, cold, pulseless extremity -> vascular compromise, notify provider",
    ],
    priority: "Monitor neurovascular status closely; escalating pain is the earliest sign of compartment syndrome.",
  },
  "M02-H-010": {
    summary: "Compartment syndrome is increased pressure within a muscle compartment that compromises circulation and can cause permanent muscle and nerve damage within hours. It is a surgical emergency.",
    key: [
      "Causes: fractures, crush injuries, tight casts or dressings, reperfusion after ischemia",
      "Earliest and most important sign is pain out of proportion that is not relieved by opioids",
      "Pain on passive stretch is a hallmark; pulses may still be present until late",
      "Treatment is fasciotomy; irreversible damage can occur after about 6 hours",
    ],
    assess: [
      "Severe, increasing pain unrelieved by analgesics",
      "Tense, swollen, tight compartment with pain on passive movement",
      "Paresthesia, pallor, paralysis; pulselessness is a late sign",
    ],
    care: [
      "Notify the provider immediately and do not elevate above heart level",
      "Loosen or bivalve the cast or remove constricting dressings as ordered",
      "Keep limb at heart level to avoid reducing arterial flow",
      "Assess 6 Ps frequently and document",
      "Prepare for fasciotomy and monitor for myoglobinuria and kidney injury",
    ],
    teach: [
      "Teach patients with casts to report severe pain, numbness or swelling immediately",
      "Emphasize not waiting for medication to work",
    ],
    redFlags: [
      "Pain out of proportion not relieved by opioids -> notify provider immediately",
      "Paresthesia, pallor or pulselessness -> limb threatening emergency, call rapid response",
      "Dark urine -> rhabdomyolysis, notify provider",
    ],
    priority: "Treat pain unrelieved by analgesics as compartment syndrome until proven otherwise and call the provider at once.",
  },
  "M02-H-011": {
    summary: "Fat embolism syndrome occurs when fat globules from fractured long bones enter the bloodstream, typically 24-72 hours after injury. It causes respiratory, neurologic and skin findings.",
    key: [
      "Risk is highest after long-bone and pelvic fractures",
      "Classic triad: respiratory distress, neurologic changes, petechial rash",
      "Early immobilization and fixation reduce risk",
      "Treatment is supportive: oxygen, fluids and ventilatory support",
    ],
    assess: [
      "Sudden dyspnea, tachypnea, hypoxemia and tachycardia",
      "Confusion, restlessness, decreased level of consciousness",
      "Petechiae on chest, axillae and conjunctivae; fever",
    ],
    care: [
      "Administer high-flow oxygen and prepare for possible intubation",
      "Notify provider and rapid response immediately",
      "Position with head elevated and handle fractured limbs carefully",
      "Give IV fluids as ordered and monitor oxygen saturation and neurologic status",
      "Immobilize long-bone fractures promptly and handle gently",
    ],
    labs: [
      "PaO2 below 60 mm Hg indicates significant hypoxemia (typical threshold); monitor ABGs",
    ],
    meds: [
      "Corticosteroids may be used in some cases; monitor glucose and infection risk",
    ],
    teach: [
      "Explain the importance of keeping the fracture immobilized",
      "Report breathing difficulty, confusion or rash right away",
    ],
    redFlags: [
      "Sudden shortness of breath, hypoxia or confusion within 72 hours of a fracture -> give oxygen and call rapid response",
      "Petechial rash with respiratory distress -> notify provider immediately",
    ],
    priority: "Suspect fat embolism with sudden hypoxia, confusion and petechiae after a long-bone fracture and give oxygen immediately.",
  },
  "M02-H-012": {
    summary: "Pulmonary embolism after fracture occurs when a deep vein clot travels to the lung, often after lower-extremity or pelvic fractures and immobility. It is life-threatening and needs urgent treatment.",
    key: [
      "Risk factors: immobility, lower-limb surgery or fracture, hypercoagulability, obesity",
      "Prevention: early mobility, anticoagulants, compression devices and hydration",
      "Classic presentation: sudden dyspnea, pleuritic chest pain and tachycardia",
      "Diagnosis by CT pulmonary angiography",
    ],
    assess: [
      "Sudden shortness of breath, pleuritic chest pain, cough and hemoptysis",
      "Tachycardia, tachypnea, low oxygen saturation, anxiety",
      "Unilateral calf swelling, warmth or tenderness (DVT)",
    ],
    labs: [
      "D-dimer below 500 ng/mL (typical adult range); elevated results prompt imaging when suspicion is low to moderate",
      "ABG often shows hypoxemia with respiratory alkalosis",
    ],
    care: [
      "Elevate head of bed, give oxygen and stay with the patient",
      "Notify provider and rapid response immediately",
      "Establish IV access and anticipate anticoagulation per orders",
      "Do not massage the legs or use sequential devices if DVT is suspected",
      "Prevent with early ambulation, leg exercises and compression devices",
    ],
    meds: [
      "Heparin or low-molecular-weight heparin: monitor aPTT or anti-Xa, platelets and bleeding",
      "Warfarin or direct oral anticoagulants: monitor INR for warfarin; antidote protamine for heparin, vitamin K for warfarin",
    ],
    teach: [
      "Move legs, drink fluids and walk as soon as allowed after fracture surgery",
      "Report calf pain or swelling and any chest pain or shortness of breath",
      "Take anticoagulants as prescribed and watch for bleeding",
    ],
    redFlags: [
      "Sudden dyspnea, chest pain and hypoxia -> apply oxygen and call rapid response",
      "Hypotension or syncope -> massive PE, activate emergency response",
      "Bleeding on anticoagulants -> hold dose and notify provider",
    ],
    priority: "Give oxygen, call the provider and anticipate anticoagulation when sudden dyspnea follows a fracture.",
  },
  "M02-H-013": {
    summary: "Amputation is surgical removal of a limb, often due to vascular disease, trauma or infection. NCLEX emphasizes stump care, phantom limb pain and preventing contractures.",
    key: [
      "Common causes: peripheral arterial disease, diabetes, trauma, tumor",
      "Phantom limb pain is real pain felt in the missing limb",
      "Residual limb must be shaped with compression to prepare for prosthesis",
      "Prevent hip and knee flexion contractures with positioning",
    ],
    assess: [
      "Residual limb wound, drainage, swelling and color",
      "Pain level and phantom sensations",
      "Grief, body image and coping responses",
    ],
    care: [
      "Monitor for hemorrhage and keep a tourniquet at the bedside initially",
      "Elevate residual limb for first 24 hours only, then lie prone to prevent hip flexion contracture",
      "Wrap residual limb in a figure-eight pattern with elastic bandage as ordered",
      "Treat phantom pain with medication and acknowledge that the pain is real",
      "Encourage range of motion and early physical therapy",
    ],
    meds: [
      "Opioids, gabapentin or antidepressants for neuropathic phantom limb pain; monitor sedation and respiratory status",
    ],
    teach: [
      "Inspect the residual limb daily with a mirror and keep it clean and dry",
      "Do not use a pillow under the residual limb after the early period",
      "Report redness, drainage or fever; expect gradual shrinking before prosthesis fitting",
    ],
    redFlags: [
      "Bright red bleeding from the stump -> apply direct pressure, call for help",
      "Fever, foul drainage or spreading redness -> infection, notify provider",
    ],
    priority: "Prevent hemorrhage and contractures, and treat phantom limb pain as real.",
  },
  "M02-H-014": {
    summary: "Total hip replacement replaces the hip joint with a prosthesis for severe arthritis or fracture. Postoperative priority is preventing dislocation, infection and thromboembolism.",
    key: [
      "Posterior approach hip precautions: no flexion beyond 90 degrees, no adduction past midline, no internal rotation",
      "Use an abduction pillow or wedge between legs when lying",
      "Risks: dislocation, DVT/PE, infection, bleeding",
      "Early ambulation with physical therapy improves recovery",
    ],
    assess: [
      "Shortening, external rotation or sudden severe pain with inability to move suggests dislocation",
      "Neurovascular status of operative leg",
      "Incision, drainage and signs of infection or bleeding",
    ],
    care: [
      "Keep the operative leg abducted and in neutral rotation using an abduction pillow",
      "Use raised toilet seat, avoid sitting in low chairs and avoid crossing legs",
      "Administer anticoagulants and apply compression devices as ordered",
      "Encourage ambulation and incentive spirometry to prevent complications",
      "Monitor incision and drain output",
    ],
    meds: [
      "Enoxaparin or other anticoagulants: monitor for bleeding and platelet count",
      "Analgesics: schedule pain medication before therapy sessions",
    ],
    teach: [
      "Follow hip precautions for the period prescribed, usually 6-12 weeks",
      "Do not bend past 90 degrees, cross legs or twist the operative leg",
      "Report severe sudden pain, leg shortening, fever, drainage or calf swelling",
    ],
    redFlags: [
      "Sudden hip pain with leg shortened and externally rotated -> possible dislocation, keep still and notify provider",
      "Calf pain, swelling or chest pain/dyspnea -> DVT or PE, notify provider",
    ],
    priority: "Maintain hip precautions, especially abduction and no flexion past 90 degrees, to prevent dislocation.",
  },
  "M02-H-015": {
    summary: "Total knee replacement relieves pain from severe arthritis by resurfacing the knee joint. Recovery depends on early motion, pain control and prevention of clots.",
    key: [
      "Continuous passive motion machine or early range-of-motion exercises improve flexion",
      "Early ambulation with weight-bearing as tolerated per surgeon",
      "Risks: DVT, infection, stiffness, bleeding",
      "Elevate leg and apply ice to reduce swelling",
    ],
    assess: [
      "Neurovascular status of the operative leg",
      "Incision, drain output and swelling",
      "Pain level and ability to flex and extend the knee",
    ],
    care: [
      "Encourage early physical therapy and knee exercises as ordered",
      "Use ice and elevation to control swelling",
      "Give pain medication before therapy for better participation",
      "Administer anticoagulants and use compression devices",
      "Do not place a pillow under the knee, which promotes flexion contracture",
    ],
    meds: [
      "Anticoagulants (enoxaparin, rivaroxaban): monitor for bleeding and report signs of DVT",
      "Opioids and NSAIDs: manage pain; monitor sedation and GI bleeding",
    ],
    teach: [
      "Do kneeling and exercises as prescribed and continue physical therapy at home",
      "Report increased redness, drainage, fever or calf pain and swelling",
      "Use walker or crutches as instructed",
    ],
    redFlags: [
      "Calf pain, warmth and swelling -> possible DVT, notify provider",
      "Fever, purulent drainage or increasing redness -> infection, notify provider",
      "Sudden dyspnea or chest pain -> possible PE, call rapid response",
    ],
    priority: "Start early movement and prevent clots, since mobility and anticoagulation drive a successful recovery.",
  },
  "M02-H-016": {
    summary: "Arthroplasty is surgical reconstruction or replacement of a joint to restore function and relieve pain. NCLEX focuses on joint-specific precautions, infection prevention and clot prevention.",
    key: [
      "Includes total hip, knee, shoulder and other joint replacements",
      "Indications: severe osteoarthritis, rheumatoid arthritis, fracture or avascular necrosis",
      "Major complications: infection, dislocation, DVT/PE, loosening",
      "Prophylactic antibiotics are given before surgery and before future invasive procedures as advised",
    ],
    assess: [
      "Neurovascular status distal to the joint",
      "Incision, drainage, swelling and pain",
      "Mobility and understanding of precautions",
    ],
    care: [
      "Follow the specific joint precautions and positioning orders",
      "Administer antibiotics before surgery and anticoagulants after surgery as ordered",
      "Provide pain management and encourage physical therapy",
      "Use incentive spirometry and monitor for respiratory complications",
      "Monitor for infection, dislocation and neurovascular compromise",
    ],
    meds: [
      "Anticoagulants: monitor for bleeding and platelets (heparin-induced thrombocytopenia with heparins)",
      "Perioperative antibiotics (cefazolin): give within 60 minutes before incision",
    ],
    teach: [
      "Follow activity restrictions and attend physical therapy",
      "Tell dentists and providers about the joint replacement before procedures",
      "Report fever, drainage, severe pain or leg swelling",
    ],
    redFlags: [
      "Acute severe pain with deformity or loss of function -> possible dislocation, notify provider",
      "Fever and wound drainage -> infection, notify provider",
      "Sudden chest pain or dyspnea -> PE, call rapid response",
    ],
    priority: "Know the joint-specific precautions and prevent infection and clots after joint replacement.",
  },
  "M02-H-017": {
    summary: "Traction applies a pulling force to reduce or immobilize fractures and relieve muscle spasm. Nursing priorities are maintaining continuous, correct pull and preventing skin and neurovascular complications.",
    key: [
      "Skin traction (Buck's) applies pull via tape or boots; skeletal traction uses pins through bone",
      "Weights must hang freely and never be lifted, rested or removed unless ordered",
      "Maintain correct alignment and keep ropes in pulleys",
      "Skeletal traction pin sites require care to prevent osteomyelitis",
    ],
    assess: [
      "Neurovascular status of the affected limb",
      "Skin integrity under the traction and over bony prominences",
      "Pin sites for redness, swelling or drainage",
    ],
    care: [
      "Keep weights hanging free off the floor and ropes moving freely in pulleys",
      "Maintain body alignment and countertraction",
      "Perform pin site care per policy and monitor for infection",
      "Prevent complications with turning, skin care, incentive spirometry and range of motion for unaffected joints",
      "Increase fluids and fiber to prevent constipation",
    ],
    teach: [
      "Do not adjust or remove the weights or ropes",
      "Report numbness, tingling, pain or skin irritation",
      "Use overhead trapeze to assist with repositioning",
    ],
    redFlags: [
      "Weights on the floor or rope off pulley -> correct immediately to restore pull",
      "Redness, drainage or fever at pin site -> notify provider for infection",
      "Pale, cool limb or loss of sensation -> notify provider immediately",
    ],
    priority: "Keep traction continuous and weights hanging freely, while checking neurovascular status and skin often.",
  },
  "M02-H-018": {
    summary: "Cast care protects a healing fracture and prevents complications such as compartment syndrome and skin breakdown. NCLEX stresses neurovascular checks and what the patient can safely do.",
    key: [
      "Plaster casts take 24-72 hours to dry; handle with palms, not fingertips",
      "Fiberglass casts dry quickly and are lighter",
      "Elevate cast above heart level for the first 24-48 hours",
      "Never insert objects inside the cast",
    ],
    assess: [
      "Neurovascular status: pain, pallor, pulses, paresthesia, paralysis",
      "Cast edges, skin irritation and drainage or odor",
      "Cast tightness, cracks or softening",
    ],
    care: [
      "Elevate extremity on pillows and apply ice over the cast as ordered",
      "Allow plaster to air dry uncovered and turn patient to expose all sides",
      "Petal rough edges and check skin around the cast",
      "Monitor for increasing pain unrelieved by analgesics",
      "Teach isometric exercises for muscles within the cast",
    ],
    teach: [
      "Keep the cast dry; cover during bathing and do not use powders or lotions",
      "Do not scratch inside with objects; use a cool hair dryer to relieve itching",
      "Return for severe pain, swelling, numbness, odor or drainage",
    ],
    redFlags: [
      "Increasing pain, numbness, cold or pale toes/fingers -> possible compartment syndrome, notify provider",
      "Foul odor or drainage through the cast -> possible infection, notify provider",
    ],
    priority: "Check neurovascular status regularly and report severe pain unrelieved by medication immediately.",
  },
  "M02-H-019": {
    summary: "External fixation stabilizes fractures using pins through bone connected to an external frame. Nursing care centers on pin-site infection prevention and neurovascular monitoring.",
    key: [
      "Pins and rods hold bones in alignment outside the body",
      "Used for open fractures, severe trauma and limb lengthening",
      "Pin site infection can lead to osteomyelitis",
      "Frame should never be used to lift or turn the patient",
    ],
    assess: [
      "Pin site redness, drainage, odor or loosening",
      "Neurovascular status of the extremity",
      "Pain, fever and frame stability",
    ],
    care: [
      "Perform pin site care per protocol with sterile technique and monitor for infection",
      "Elevate limb to reduce edema and check neurovascular status",
      "Never adjust the clamps or frame without an order",
      "Encourage mobility within weight-bearing limits",
      "Provide pain relief and emotional support for body image changes",
    ],
    meds: [
      "Antibiotics for pin site infection: culture drainage and give as ordered",
    ],
    teach: [
      "Learn pin care and signs of infection",
      "Do not use the frame as a handle or to lift the limb",
      "Report fever, drainage, loose pins or increasing pain",
    ],
    redFlags: [
      "Purulent drainage, redness or fever -> pin site infection, notify provider",
      "Loose pin or frame -> notify provider, do not tighten",
      "Numbness, pallor or pulselessness -> circulatory compromise, call provider immediately",
    ],
    priority: "Prevent pin-site infection with consistent care and monitor neurovascular status, never adjusting the frame yourself.",
  },
  "M02-H-020": {
    summary: "Internal fixation uses plates, screws, rods or pins to stabilize fractures inside the body, permitting earlier mobility. Postoperative care focuses on neurovascular status, infection and weight-bearing limits.",
    key: [
      "Open reduction internal fixation (ORIF) realigns and secures bone fragments",
      "Allows earlier mobilization than casting alone",
      "Complications: infection, hardware failure, nonunion, DVT, compartment syndrome",
      "Follow surgeon's weight-bearing instructions exactly",
    ],
    assess: [
      "Neurovascular status of the limb",
      "Incision, drain output and signs of infection",
      "Pain and swelling",
    ],
    care: [
      "Elevate the limb and apply ice to control swelling",
      "Monitor neurovascular status and compare with the other limb",
      "Give prophylactic anticoagulants and antibiotics as ordered",
      "Promote early range of motion and mobilization with physical therapy",
      "Provide pain control and monitor drain output",
    ],
    meds: [
      "Postoperative antibiotics: complete as ordered to prevent infection of hardware",
      "Anticoagulants: monitor for bleeding and signs of DVT",
    ],
    teach: [
      "Follow weight-bearing limits and use crutches or walker correctly",
      "Report fever, wound drainage, increasing pain or numbness",
      "Tell providers about implanted hardware before procedures",
    ],
    redFlags: [
      "Severe pain unrelieved by medication with tight swelling -> possible compartment syndrome, notify provider",
      "Fever and purulent drainage -> deep infection, notify provider",
    ],
    priority: "Monitor neurovascular status and infection after fixation, and enforce weight-bearing restrictions.",
  },
  "M02-H-021": {
    summary: "Spinal disorders include herniated discs, stenosis, deformities and trauma that can compress the cord or nerves. NCLEX emphasizes neurologic checks, spinal alignment and recognizing cord compression.",
    key: [
      "Common causes: degeneration, trauma, deformity, tumor, infection",
      "Nerve root compression causes radicular pain, numbness or weakness",
      "Cord compression can cause bowel or bladder dysfunction and paralysis",
      "After spinal surgery, log-roll to keep spine aligned",
    ],
    assess: [
      "Back or neck pain radiating to a limb",
      "Muscle weakness, sensory changes and reflex changes",
      "Bowel and bladder function",
    ],
    care: [
      "Perform serial neurologic checks and compare sides",
      "Log-roll patient and keep spine in alignment",
      "Use a firm mattress and teach proper body mechanics",
      "Administer analgesics, muscle relaxants and apply heat or cold as ordered",
      "Prepare for MRI, myelogram or surgical intervention as needed",
    ],
    meds: [
      "Muscle relaxants (cyclobenzaprine): monitor sedation and anticholinergic effects",
      "NSAIDs and short courses of corticosteroids: monitor GI and glucose effects",
    ],
    teach: [
      "Use proper body mechanics: bend knees, keep objects close, avoid twisting",
      "Maintain healthy weight and do core strengthening exercises as advised",
      "Report new weakness, numbness or loss of bladder or bowel control",
    ],
    redFlags: [
      "New urinary retention, incontinence or saddle numbness -> cauda equina syndrome, emergency",
      "Progressive leg weakness -> cord compression, notify provider immediately",
    ],
    priority: "Recognize bowel or bladder dysfunction and progressive weakness as spinal emergencies and escalate immediately.",
  },
  "M02-H-022": {
    summary: "A herniated disc occurs when the nucleus pulposus protrudes through the annulus, compressing a nerve root, most often at L4-L5 or L5-S1. Sciatica is the classic complaint.",
    key: [
      "Lumbar herniation causes sciatica: pain radiating down the leg",
      "Cervical herniation causes neck pain radiating to the arm",
      "Most improve with conservative care in 6-8 weeks",
      "Surgery (discectomy, laminectomy) for severe deficits or failed therapy",
    ],
    assess: [
      "Sharp radiating pain worsened by coughing, sneezing or straining",
      "Numbness, tingling or muscle weakness in the affected dermatome",
      "Positive straight leg raise test",
    ],
    care: [
      "Encourage short rest then gradual activity; avoid prolonged bed rest",
      "Apply heat or ice and administer analgesics",
      "After surgery, log-roll, monitor neurovascular status and watch for CSF leak",
      "Check bowel, bladder and leg strength regularly",
      "Teach proper lifting and posture",
    ],
    meds: [
      "NSAIDs, muscle relaxants and short steroid courses: monitor GI, sedation and glucose",
      "Epidural steroid injections: monitor for headache and infection",
    ],
    teach: [
      "Lift with legs, not back; avoid twisting and prolonged sitting",
      "Do core strengthening and maintain healthy weight",
      "Report loss of bladder or bowel control, leg weakness or saddle numbness",
    ],
    redFlags: [
      "Urinary retention, incontinence or saddle anesthesia -> cauda equina syndrome, emergency",
      "Clear drainage on dressing and headache after spinal surgery -> CSF leak, notify surgeon",
    ],
    priority: "Report any bladder or bowel dysfunction or progressive weakness immediately because it signals cauda equina syndrome.",
  },
  "M02-H-023": {
    summary: "Scoliosis is a lateral curvature of the spine, most often found in adolescent girls and detected by screening. Treatment depends on curve severity and includes observation, bracing or surgery.",
    key: [
      "Idiopathic adolescent scoliosis is the most common type",
      "Screening: Adams forward bend test shows rib or flank asymmetry",
      "Curves 25-40 degrees in growing children usually need bracing; over 45-50 degrees may need fusion",
      "Brace is worn up to 23 hours per day",
    ],
    assess: [
      "Uneven shoulders, hips or waist; one prominent scapula",
      "Rib hump on forward bending",
      "Back pain or breathing difficulty in severe curves",
    ],
    care: [
      "Perform school screening and refer for radiograph if asymmetry",
      "Teach brace use: wear over a cotton shirt, check skin for redness and do not use powders or lotions",
      "After spinal fusion, log-roll and monitor neurologic status",
      "Provide pain control and support body-image concerns",
    ],
    meds: [
      "Opioids and muscle relaxants after fusion: monitor respiratory status and bowel function (constipation)",
    ],
    teach: [
      "Wear the brace as prescribed and keep skin clean and dry",
      "Continue exercise and school activities as permitted",
      "Report new numbness, tingling, leg weakness or breathing difficulty",
    ],
    redFlags: [
      "New leg weakness or numbness after spinal surgery -> neurologic compromise, notify surgeon immediately",
      "Absent bowel sounds or abdominal distention after surgery -> possible ileus or SMA syndrome, notify provider",
    ],
    priority: "Screen early with the forward bend test, and support brace adherence and neurologic monitoring after surgery.",
  },
  "M02-H-024": {
    summary: "Kyphosis is an exaggerated forward curvature of the thoracic spine, giving a rounded upper back. It is common with osteoporosis, poor posture or congenital and degenerative disease.",
    key: [
      "Increased thoracic curvature; dowager hump in older women with osteoporosis",
      "Causes: osteoporotic compression fractures, poor posture, Scheuermann disease, congenital",
      "Severe cases can reduce lung capacity and cause back pain",
      "Treatment: bracing, exercise, pain control, treat osteoporosis, surgery if severe",
    ],
    assess: [
      "Rounded upper back and forward head posture",
      "Back pain, fatigue and decreased height",
      "Decreased chest expansion and dyspnea in severe cases",
    ],
    care: [
      "Encourage posture exercises and strengthening of back muscles",
      "Provide pain relief and teach safe body mechanics",
      "Promote deep breathing and incentive spirometry if lung capacity is reduced",
      "Implement fall prevention and osteoporosis management",
    ],
    meds: [
      "Bisphosphonates and calcium/vitamin D: treat underlying osteoporosis; monitor adherence and side effects",
    ],
    teach: [
      "Practice good posture and do back-strengthening exercises",
      "Take calcium and vitamin D and do weight-bearing exercise",
      "Report new back pain or height loss",
    ],
    redFlags: [
      "Sudden severe back pain after minor trauma -> possible compression fracture, notify provider",
      "Progressive shortness of breath -> restrictive lung effect, notify provider",
    ],
    priority: "Address underlying causes such as osteoporosis and teach posture, exercise and fall prevention.",
  },
  "M02-H-025": {
    summary: "Lordosis is an exaggerated inward curvature of the lumbar spine, causing a swayback posture. It may be caused by obesity, pregnancy, poor posture or muscle weakness.",
    key: [
      "Excessive lumbar curve with protruding abdomen and buttocks",
      "Common contributors: obesity, pregnancy, weak abdominal muscles, tight hip flexors",
      "Often mild and managed with exercise and weight loss",
      "Severe or painful cases need evaluation for underlying disease",
    ],
    assess: [
      "Exaggerated lower back curve and low back pain",
      "Pelvic tilt and prominent abdomen",
      "Pain relief when lying with knees flexed",
    ],
    care: [
      "Encourage core and abdominal strengthening and hip flexor stretching",
      "Promote weight reduction when appropriate",
      "Teach posture correction and proper body mechanics",
      "Administer analgesics or apply heat as ordered",
    ],
    teach: [
      "Avoid high heels and prolonged standing in one position",
      "Perform pelvic tilt exercises regularly",
      "Report pain radiating down the leg, numbness or weakness",
    ],
    redFlags: [
      "Progressive weakness, numbness or loss of bladder/bowel control -> cord or nerve compression, notify provider",
      "Severe persistent pain or fever -> evaluate for infection or fracture",
    ],
    priority: "Teach posture correction, core strengthening and weight management to reduce lumbar strain.",
  },
  "M02-H-026": {
    summary: "Carpal tunnel syndrome is compression of the median nerve in the wrist causing hand pain, numbness and weakness. It is associated with repetitive wrist movements, pregnancy and diabetes.",
    key: [
      "Median nerve compression affects thumb, index, middle and half of ring finger",
      "Risk factors: repetitive hand use, pregnancy, obesity, diabetes, rheumatoid arthritis, hypothyroidism",
      "Symptoms often worse at night",
      "Treatment: splinting, ergonomic changes, steroid injection, surgical release",
    ],
    assess: [
      "Numbness, tingling and burning in first three fingers",
      "Positive Phalen test and Tinel sign",
      "Hand weakness, dropping objects, thenar muscle wasting",
    ],
    care: [
      "Apply a wrist splint in neutral position, especially at night",
      "Teach ergonomic modification of work stations and frequent breaks",
      "After release surgery, elevate hand and monitor neurovascular status and bleeding",
      "Encourage finger range-of-motion exercises",
      "Provide analgesics and cold therapy",
    ],
    meds: [
      "NSAIDs: take with food and monitor GI effects",
      "Corticosteroid injection: monitor for infection and temporary pain increase",
    ],
    teach: [
      "Avoid repetitive wrist flexion and take frequent breaks",
      "Wear the splint as prescribed and keep wrist neutral",
      "Report worsening numbness, weakness or signs of wound infection",
    ],
    redFlags: [
      "Increasing numbness or weakness, or cool, pale fingers after surgery -> notify surgeon immediately",
      "Fever, redness or drainage at the incision -> notify provider",
    ],
    priority: "Keep the wrist in neutral position with splinting and modify repetitive activities to relieve median nerve compression.",
  },
  "M02-H-027": {
    summary: "Muscular dystrophy is a group of inherited disorders causing progressive muscle weakness and wasting. Duchenne type is X-linked, affects boys and leads to respiratory and cardiac complications.",
    key: [
      "Duchenne is X-linked recessive; symptoms appear in early childhood",
      "Progressive weakness begins in the pelvic girdle and proximal muscles",
      "Death usually results from respiratory or cardiac failure",
      "No cure; management is supportive and preserves function",
    ],
    assess: [
      "Gowers sign: child uses hands to climb up the legs when rising",
      "Waddling gait, frequent falls and calf pseudohypertrophy",
      "Respiratory weakness, cardiomyopathy, scoliosis",
    ],
    labs: [
      "Creatine kinase (CK) markedly elevated (normal about 30-200 U/L, typical adult range); genetic testing confirms the diagnosis",
    ],
    care: [
      "Encourage activity as tolerated to delay contractures and maintain function",
      "Support respiratory function with deep breathing, cough assist and ventilatory support",
      "Use range-of-motion exercises, splinting and physical therapy",
      "Prevent obesity and pressure injury; monitor cardiac status",
      "Provide family support, genetic counseling and equipment resources",
    ],
    meds: [
      "Corticosteroids (prednisone, deflazacort): monitor weight gain, bone density, glucose and growth",
    ],
    teach: [
      "Encourage low-impact activity and avoid prolonged bed rest",
      "Learn airway clearance and report fever, cough or breathing difficulty",
      "Discuss genetic counseling for family members",
    ],
    redFlags: [
      "Respiratory infection or increasing dyspnea -> notify provider promptly",
      "Palpitations, edema or fatigue -> possible heart failure, notify provider",
    ],
    priority: "Support breathing and mobility, preventing complications while providing family education.",
  },
  "M02-H-028": {
    summary: "Fibromyalgia is a chronic condition of widespread musculoskeletal pain, fatigue and tender points without joint inflammation. Care focuses on symptom management and lifestyle modification.",
    key: [
      "Chronic widespread pain, fatigue, non-restorative sleep and cognitive difficulty",
      "No inflammation or joint damage; labs and imaging are normal",
      "More common in women; stress, sleep disturbance and trauma can trigger flares",
      "Treatment combines graded exercise, sleep hygiene, cognitive behavioral therapy and medication",
    ],
    assess: [
      "Diffuse pain lasting more than 3 months",
      "Fatigue, sleep problems, morning stiffness",
      "Headaches, irritable bowel, depression or anxiety",
    ],
    care: [
      "Encourage regular low-impact aerobic exercise such as walking or swimming",
      "Teach sleep hygiene and stress management",
      "Apply heat and massage for comfort",
      "Validate the patient's symptoms and screen for depression",
      "Pace activity and avoid overexertion",
    ],
    meds: [
      "Duloxetine or milnacipran (SNRIs): monitor for suicidality, nausea and serotonin syndrome",
      "Pregabalin or gabapentin: monitor sedation, dizziness and weight gain",
      "Avoid long-term opioids as they are generally not recommended",
    ],
    teach: [
      "Exercise gradually and keep a consistent sleep schedule",
      "Use relaxation techniques and track symptom triggers",
      "Understand that the condition is real, chronic and manageable",
    ],
    redFlags: [
      "Suicidal thoughts or severe depression -> notify provider immediately",
      "New fever, joint swelling or weight loss -> investigate for other disease",
    ],
    priority: "Encourage gentle graded exercise, sleep hygiene and validation, since fibromyalgia is managed rather than cured.",
  },
  "M02-H-029": {
    summary: "Lupus-related joint disorders involve inflammatory arthritis in systemic lupus erythematosus, typically nonerosive and symmetric. Joint pain is among the most common lupus complaints.",
    key: [
      "Arthritis affects small joints of hands, wrists and knees symmetrically",
      "Usually less deforming than rheumatoid arthritis",
      "Flares are triggered by sun exposure, infection, stress and some drugs",
      "Treat with NSAIDs, hydroxychloroquine and immunosuppressants",
    ],
    assess: [
      "Joint pain, swelling and morning stiffness",
      "Butterfly rash, photosensitivity, fatigue and fever",
      "Signs of organ involvement: edema, dyspnea, chest pain",
    ],
    labs: [
      "ANA positive; anti-dsDNA and anti-Smith are specific; low complement (C3, C4) and elevated ESR indicate activity",
    ],
    care: [
      "Pace activity with rest periods and use warm compresses on joints",
      "Encourage gentle range-of-motion exercises",
      "Teach sun protection and avoidance of triggers",
      "Monitor kidney function and blood pressure",
    ],
    meds: [
      "Hydroxychloroquine: needs regular eye exams for retinal toxicity",
      "NSAIDs: use cautiously with kidney involvement; corticosteroids: taper slowly",
      "Immunosuppressants (methotrexate, mycophenolate): monitor for infection and blood counts",
    ],
    teach: [
      "Wear sunscreen and protective clothing and avoid peak sun",
      "Report fever, new rash, swelling or dark urine",
      "Keep immunizations up to date, avoiding live vaccines on immunosuppressants",
    ],
    redFlags: [
      "Foamy urine, edema or hypertension -> lupus nephritis, notify provider",
      "Chest pain or dyspnea -> possible pleuritis or pericarditis, notify provider",
      "Fever on immunosuppressants -> possible infection, notify provider immediately",
    ],
    priority: "Control flares by avoiding sun and triggers, and monitor kidneys and for infection on immunosuppressants.",
  },
  "M02-H-030": {
    summary: "Fracture complications range from early life-threatening events to late problems. The NCLEX tests recognition of compartment syndrome, fat embolism, DVT/PE, infection and delayed healing.",
    key: [
      "Early: compartment syndrome, fat embolism, hemorrhage, nerve injury, DVT/PE",
      "Late: infection (osteomyelitis), delayed union, nonunion, avascular necrosis, malunion",
      "Smoking, diabetes and poor nutrition impair healing",
      "Frequent neurovascular checks catch problems early",
    ],
    assess: [
      "Pain unrelieved by analgesics, pallor, paresthesia (compartment syndrome)",
      "Sudden dyspnea, confusion and petechiae (fat embolism)",
      "Calf pain and swelling or chest pain (DVT/PE)",
    ],
    care: [
      "Perform serial neurovascular assessments and compare to the other limb",
      "Immobilize fractures early and keep casts and dressings from being too tight",
      "Prevent DVT with early mobility, compression devices and anticoagulants",
      "Monitor wounds and pin sites for infection",
      "Support nutrition with protein, calcium and vitamin D",
    ],
    teach: [
      "Stop smoking to improve bone healing",
      "Report severe pain, numbness, color change, fever or drainage",
      "Follow weight-bearing restrictions and attend follow-up visits",
    ],
    redFlags: [
      "Pain out of proportion with pallor or paresthesia -> compartment syndrome, notify provider immediately",
      "Sudden dyspnea, hypoxia or confusion -> fat embolism or PE, give oxygen and call rapid response",
      "Fever with wound drainage -> infection, notify provider",
    ],
    priority: "Frequent neurovascular checks and rapid escalation of new pain, dyspnea or confusion prevent fracture complications from becoming fatal.",
  },
  "M02-I-001": {
    summary: "Atopic dermatitis (eczema) is a chronic, relapsing, intensely itchy inflammatory skin disease linked to allergy and asthma. Care targets moisturizing, trigger avoidance and breaking the itch-scratch cycle.",
    key: [
      "Part of the atopic triad with asthma and allergic rhinitis",
      "Skin barrier dysfunction causes dryness; flares are triggered by allergens, irritants and stress",
      "Infants show facial and extensor involvement; older children show flexural areas",
      "Scratching leads to lichenification and secondary infection",
    ],
    assess: [
      "Intense itching with red, dry, scaly patches",
      "Weeping, crusting lesions during flares; thickened skin when chronic",
      "Signs of secondary infection such as honey-colored crusts or pustules",
    ],
    care: [
      "Moisturize with fragrance-free emollients several times daily, especially after bathing",
      "Use lukewarm short baths with mild soap and pat dry",
      "Keep nails short and use cotton gloves at night to limit scratching",
      "Identify and avoid triggers such as wool, harsh soaps and allergens",
      "Apply topical steroids as ordered to affected areas",
    ],
    meds: [
      "Topical corticosteroids: use lowest effective strength, avoid long-term use on face and skin folds",
      "Calcineurin inhibitors (tacrolimus): monitor for burning; use sun protection",
      "Antihistamines: for itching and sleep; watch sedation",
    ],
    teach: [
      "Apply moisturizer immediately after bathing to lock in moisture",
      "Wear soft cotton clothing and avoid overheating",
      "Report signs of infection such as fever, oozing or pustules",
    ],
    redFlags: [
      "Fever with widespread painful blisters -> possible eczema herpeticum, notify provider immediately",
      "Honey-colored crusts or increasing redness -> secondary bacterial infection, notify provider",
    ],
    priority: "Keep skin hydrated and break the itch-scratch cycle to prevent infection.",
  },
  "M02-I-002": {
    summary: "Psoriasis is a chronic immune-mediated skin disease with rapid skin cell turnover producing silvery scaly plaques. It is non-contagious and associated with psoriatic arthritis.",
    key: [
      "Plaque psoriasis is most common, on elbows, knees, scalp and lower back",
      "Triggers: stress, infection, skin injury (Koebner phenomenon), certain drugs, cold weather",
      "Chronic and relapsing but not contagious",
      "Associated with psoriatic arthritis and cardiovascular risk",
    ],
    assess: [
      "Well-defined red plaques with silvery-white scale",
      "Pitted, thickened nails",
      "Joint stiffness and pain suggest psoriatic arthritis",
    ],
    care: [
      "Apply moisturizers and prescribed topical agents to affected areas",
      "Promote moderate sun exposure or phototherapy as ordered",
      "Avoid skin trauma and scratching",
      "Provide emotional support for body image concerns",
      "Monitor for medication side effects and joint involvement",
    ],
    meds: [
      "Topical steroids and vitamin D analogs (calcipotriene): apply as ordered and avoid overuse",
      "Methotrexate: monitor CBC and liver function; teratogenic",
      "Biologics (TNF inhibitors, IL-17 inhibitors): screen for TB and monitor infection",
    ],
    teach: [
      "Keep skin moisturized and avoid known triggers",
      "Reassure that psoriasis is not contagious",
      "Report joint pain, widespread redness or fever",
    ],
    redFlags: [
      "Widespread red, peeling skin with fever (erythrodermic psoriasis) -> emergency, notify provider",
      "Signs of infection on biologics -> notify provider immediately",
    ],
    priority: "Reassure the patient that psoriasis is not contagious, and monitor immunosuppressive therapy for infection.",
  },
  "M02-I-003": {
    summary: "Cellulitis is an acute bacterial infection of the skin and subcutaneous tissue, usually Streptococcus or Staphylococcus. It requires prompt antibiotics and monitoring for spread.",
    key: [
      "Entry through breaks in skin; risk factors include diabetes, edema and obesity",
      "Lower legs are the most common site",
      "Mark the redness border to track spread",
      "Elevate the limb and give antibiotics; severe cases need IV therapy",
    ],
    assess: [
      "Red, warm, swollen, tender area with poorly defined edges",
      "Fever, chills, enlarged lymph nodes",
      "Streaking redness suggests lymphangitis",
    ],
    care: [
      "Mark the border of erythema and reassess for spread",
      "Elevate the affected limb and apply warm compresses as ordered",
      "Administer antibiotics on schedule and monitor vital signs",
      "Treat any underlying wound, tinea or edema",
      "Monitor blood glucose in diabetic patients",
    ],
    meds: [
      "Oral or IV antibiotics (cephalexin, clindamycin, vancomycin for MRSA): complete the full course",
    ],
    teach: [
      "Complete all antibiotics and elevate the limb",
      "Keep skin moisturized and treat cuts and athlete's foot promptly",
      "Report spreading redness, fever or worsening pain",
    ],
    redFlags: [
      "Rapidly spreading redness, severe pain or bullae -> possible necrotizing infection, notify provider immediately",
      "Fever, hypotension or confusion -> sepsis, activate rapid response",
    ],
    priority: "Mark the border, elevate the limb and give antibiotics promptly, watching for spread or sepsis.",
  },
  "M02-I-004": {
    summary: "Impetigo is a contagious superficial bacterial skin infection common in young children, caused by Staphylococcus aureus or group A Streptococcus. It features honey-colored crusts.",
    key: [
      "Highly contagious through direct contact and shared items",
      "Honey-colored crusted lesions around nose and mouth",
      "Poststreptococcal glomerulonephritis is a possible complication",
      "Contact precautions and hand hygiene prevent spread",
    ],
    assess: [
      "Vesicles that rupture and form honey-colored crusts",
      "Mild itching or burning",
      "Check urine and blood pressure if streptococcal for glomerulonephritis",
    ],
    care: [
      "Soak crusts gently with warm water and soap and remove them before applying ointment",
      "Apply topical mupirocin or give oral antibiotics as ordered",
      "Use contact precautions and strict hand hygiene",
      "Keep fingernails short and discourage scratching",
      "Exclude from school until 24 hours of antibiotic therapy",
    ],
    meds: [
      "Mupirocin: apply to small localized lesions",
      "Oral antibiotics (cephalexin): complete full course to avoid complications",
    ],
    teach: [
      "Wash hands often and do not share towels, linens or clothing",
      "Launder items in hot water",
      "Report dark urine, swelling or high blood pressure (glomerulonephritis)",
    ],
    redFlags: [
      "Cola-colored urine, facial edema or hypertension -> possible glomerulonephritis, notify provider",
      "Fever or spreading cellulitis -> notify provider",
    ],
    priority: "Prevent spread with contact precautions and hand hygiene while treating with prescribed antibiotics.",
  },
  "M02-I-005": {
    summary: "Scabies is a contagious skin infestation by the Sarcoptes scabiei mite causing intense itching, worst at night. Treatment of the patient and close contacts with scabicide is essential.",
    key: [
      "Spread by prolonged skin-to-skin contact; common in institutional settings",
      "Mites burrow in finger webs, wrists, waist, genitals",
      "Treat all household members and close contacts simultaneously",
      "Itching may persist for weeks after successful treatment",
    ],
    assess: [
      "Intense nocturnal itching",
      "Burrows and papules in web spaces, wrists and waistline",
      "Excoriations with secondary infection",
    ],
    care: [
      "Use contact precautions and gown and gloves until treated",
      "Apply permethrin cream to entire body from neck down and wash off after 8-14 hours",
      "Wash clothing, bedding and towels in hot water and dry on high heat",
      "Bag unwashable items for at least 72 hours",
      "Treat close contacts at the same time",
    ],
    meds: [
      "Permethrin 5% cream: apply from neck to toes; repeat in 1-2 weeks per protocol",
      "Ivermectin oral: used for resistant or crusted scabies",
    ],
    teach: [
      "Treat all household contacts even without symptoms",
      "Itching can persist for up to 4 weeks and does not mean treatment failure",
      "Clean linens and clothing thoroughly in hot water",
    ],
    redFlags: [
      "Crusted (Norwegian) scabies in immunocompromised patients -> highly contagious, strict isolation and notify provider",
      "Secondary skin infection with fever -> notify provider",
    ],
    priority: "Treat the patient and all close contacts at the same time and decontaminate bedding and clothing.",
  },
  "M02-I-006": {
    summary: "Pediculosis is infestation with lice (head, body or pubic) that causes itching and is spread by close contact or shared items. Treatment uses pediculicides and nit removal.",
    key: [
      "Head lice spread by direct head-to-head contact, not poor hygiene",
      "Body lice live in clothing seams and can transmit disease",
      "Pubic lice are usually sexually transmitted",
      "Nits are eggs attached firmly to the hair shaft",
    ],
    assess: [
      "Scalp itching and visible nits or lice",
      "Excoriations and secondary infection",
      "Small bite marks or irritation at hair-bearing areas",
    ],
    care: [
      "Apply pediculicide as directed and repeat in 7-10 days if ordered",
      "Remove nits with a fine-toothed comb",
      "Wash clothing, bedding and towels in hot water and dry on high heat",
      "Soak combs and brushes in hot water; seal non-washable items in a bag for 2 weeks",
      "Examine and treat household contacts as needed",
    ],
    meds: [
      "Permethrin 1% or pyrethrin products: apply, wait per directions, rinse; avoid use of conditioner beforehand",
      "Do not use lindane in infants or small children because of neurotoxicity",
    ],
    teach: [
      "Do not share combs, hats or clothing",
      "Lice infestation is not related to poor hygiene",
      "Follow the product directions exactly and repeat the treatment as directed",
    ],
    redFlags: [
      "Signs of secondary bacterial infection (pus, fever) -> notify provider",
      "Seizure or neurologic symptoms after lindane use -> stop and seek emergency care",
    ],
    priority: "Treat with pediculicide, remove nits and decontaminate personal items without stigma.",
  },
  "M02-I-007": {
    summary: "Candidiasis is a fungal infection caused by Candida species affecting mucous membranes and skin, especially in immunosuppressed, diabetic or antibiotic-treated patients. Common forms are oral thrush and vaginal infection.",
    key: [
      "Risk factors: antibiotics, corticosteroids, diabetes, HIV, inhaled steroids and chemotherapy",
      "Oral thrush: white patches that scrape off leaving red base",
      "Vaginal candidiasis: thick white curd-like discharge with itching",
      "Control blood glucose and rinse mouth after inhaled steroids",
    ],
    assess: [
      "White plaques on tongue and oral mucosa with soreness",
      "Red, moist skin with satellite lesions in skin folds",
      "Vulvar itching and cottage cheese discharge",
    ],
    care: [
      "Provide oral hygiene and keep skin folds clean and dry",
      "Give antifungal therapy as ordered and assess response",
      "Encourage good glycemic control in diabetes",
      "Monitor for esophageal involvement if swallowing is painful",
    ],
    meds: [
      "Nystatin suspension: swish and swallow, hold in mouth as long as possible",
      "Fluconazole: monitor liver function and drug interactions",
      "Topical azoles (clotrimazole): apply to affected skin or vagina",
    ],
    teach: [
      "Rinse mouth with water after using inhaled corticosteroids",
      "Keep skin dry, wear cotton underwear and change wet clothing promptly",
      "Complete the antifungal course even if symptoms resolve",
    ],
    redFlags: [
      "Difficulty or pain with swallowing -> possible esophageal candidiasis, notify provider",
      "Fever with immunosuppression -> possible invasive candidiasis, notify provider immediately",
    ],
    priority: "Identify risk factors, give antifungals as ordered, and teach hygiene and mouth rinsing after inhaled steroids.",
  },
  "M02-I-008": {
    summary: "Herpes zoster (shingles) is a painful vesicular rash caused by reactivation of varicella-zoster virus along a dermatome. The rash is contagious to those without immunity to chickenpox.",
    key: [
      "Reactivation of latent varicella-zoster virus in a sensory nerve ganglion",
      "Unilateral dermatomal rash that does not cross midline",
      "Antivirals work best if started within 72 hours of rash onset",
      "Postherpetic neuralgia is a common complication in older adults",
    ],
    assess: [
      "Burning or tingling pain before rash appears",
      "Clustered vesicles in a band on one side of the body",
      "Fever, malaise; check for eye involvement if rash near the nose",
    ],
    care: [
      "Use contact precautions and airborne precautions if disseminated; keep lesions covered",
      "Keep pregnant women and immunocompromised persons without immunity away",
      "Administer antivirals promptly and provide analgesics",
      "Apply cool compresses and use loose clothing",
      "Refer to ophthalmology for any eye involvement",
    ],
    meds: [
      "Acyclovir, valacyclovir or famciclovir: ensure hydration and monitor kidney function",
      "Gabapentin or pregabalin for neuropathic pain: monitor sedation",
    ],
    teach: [
      "Cover lesions and avoid contact with susceptible people until crusted",
      "The recombinant zoster vaccine is recommended for adults 50 and older",
      "Report vision changes, severe pain or fever",
    ],
    redFlags: [
      "Rash near the eye or tip of the nose -> possible herpes zoster ophthalmicus, urgent referral",
      "Disseminated rash or confusion in immunocompromised -> notify provider immediately",
    ],
    priority: "Start antivirals within 72 hours, protect susceptible contacts and treat pain aggressively.",
  },
  "M02-I-009": {
    summary: "Herpes simplex is a viral infection (HSV-1 oral, HSV-2 genital) causing recurrent painful vesicles. It remains latent in nerve ganglia and can be transmitted even without visible lesions.",
    key: [
      "HSV-1 usually causes oral lesions; HSV-2 genital lesions, though either can occur at either site",
      "Lifelong infection with recurrences triggered by stress, illness, sun exposure",
      "Transmission can occur during asymptomatic shedding",
      "Neonatal herpes is a serious risk if mother has active genital lesions at delivery",
    ],
    assess: [
      "Painful grouped vesicles that rupture into ulcers",
      "Tingling or burning before outbreak (prodrome)",
      "Fever, malaise, lymphadenopathy during first outbreak",
    ],
    care: [
      "Use standard and contact precautions; wear gloves when touching lesions",
      "Administer antivirals as ordered and provide analgesia",
      "Keep lesions clean and dry; use sitz baths for genital lesions",
      "Counsel on safer sex and partner notification",
      "Pregnant women with active lesions at labor are usually delivered by cesarean",
    ],
    meds: [
      "Acyclovir, valacyclovir: shorten outbreaks, ensure hydration and monitor kidney function",
      "Topical lidocaine for comfort as ordered",
    ],
    teach: [
      "Avoid sexual contact during outbreaks and use condoms to reduce transmission",
      "Wash hands after touching lesions and avoid touching the eyes",
      "Tell pregnant partners and obstetric providers about the infection",
    ],
    redFlags: [
      "Eye pain or vision change with lesions -> herpetic keratitis, urgent referral",
      "Severe headache, fever or confusion -> possible HSV encephalitis, notify provider immediately",
      "Active genital lesions in labor -> notify provider for cesarean planning",
    ],
    priority: "Teach that herpes is lifelong and transmissible even without lesions, and protect newborns by alerting providers in pregnancy.",
  },
  "M02-I-010": {
    summary: "Pressure injuries are localized skin and tissue damage over bony prominences from prolonged pressure or shear. Prevention through repositioning and skin care is a core nursing priority.",
    key: [
      "Stage 1: intact skin with non-blanchable redness; Stage 2: partial thickness with blister or shallow open wound",
      "Stage 3: full-thickness loss showing fat; Stage 4: exposed muscle, tendon or bone",
      "Unstageable: depth hidden by slough or eschar; deep tissue injury: persistent purple or maroon area",
      "Reposition at least every 2 hours; every 1 hour in a chair",
    ],
    assess: [
      "Skin over sacrum, heels, hips, elbows and ears each shift",
      "Use Braden scale to identify risk",
      "Wound size, depth, drainage, odor and surrounding skin",
    ],
    care: [
      "Reposition at least every 2 hours using 30-degree side-lying and pressure-relieving surfaces",
      "Keep skin clean and dry; avoid massaging bony prominences",
      "Keep head of bed at or below 30 degrees unless contraindicated to reduce shear",
      "Provide adequate protein, calories and fluids",
      "Use moist wound healing dressings and debride necrotic tissue per orders",
    ],
    labs: [
      "Albumin about 3.5-5.0 g/dL (typical adult range); low albumin and prealbumin indicate poor nutrition and impaired healing",
    ],
    teach: [
      "Teach family and patient to change positions frequently and shift weight in chairs",
      "Inspect skin daily and report redness that does not fade",
      "Maintain nutrition and hydration",
    ],
    redFlags: [
      "Foul odor, purulent drainage, fever or spreading redness -> infected wound, notify provider",
      "Exposed bone or tendon -> notify provider, wound care specialist and prepare for surgical evaluation",
    ],
    priority: "Prevent pressure injuries by repositioning at least every 2 hours and assessing skin each shift.",
  },
  "M02-I-011": {
    summary: "Burn injuries damage skin and deeper tissue from heat, chemicals, electricity or radiation, and can cause fluid loss, infection and airway compromise. The priority is airway, fluids and wound care.",
    key: [
      "Stop the burning process, ensure airway and begin fluid resuscitation",
      "Rule of nines estimates total body surface area burned",
      "Inhalation injury suspected with facial burns, singed nasal hair, soot, hoarseness",
      "Emergent phase: fluid shift and hypovolemia; acute phase: infection and wound healing",
    ],
    assess: [
      "Airway patency, breathing and signs of inhalation injury",
      "Burn depth, size and location; circumferential burns threaten circulation",
      "Urine output, vital signs and pain",
    ],
    care: [
      "Remove clothing and jewelry, cool minor burns with cool running water and cover with clean dry cloth",
      "Give 100% oxygen for suspected inhalation injury and anticipate early intubation",
      "Start IV fluids (Lactated Ringer's) per formula; target urine output about 0.5 mL/kg/hr (30-50 mL/hr)",
      "Provide pain control, tetanus prophylaxis and wound care with sterile technique",
      "Provide high-calorie, high-protein nutrition",
    ],
    meds: [
      "Opioids IV for pain: titrate carefully and monitor respiratory status",
      "Silver sulfadiazine: monitor for leukopenia; contraindicated with sulfa allergy",
    ],
    teach: [
      "Teach burn prevention, smoke detectors and safe water heater temperature",
      "Explain wound care and signs of infection",
      "Encourage range-of-motion and compression garment use during recovery",
    ],
    redFlags: [
      "Hoarseness, stridor or singed nasal hair -> impending airway obstruction, call for intubation",
      "Urine output below 30 mL/hr -> inadequate resuscitation, notify provider",
      "Fever, purulent drainage or color change in wound -> infection or sepsis, notify provider",
    ],
    priority: "Airway first: suspect inhalation injury early, then fluid resuscitation guided by urine output.",
  },
  "M02-I-012": {
    summary: "First-degree (superficial) burns involve only the epidermis, producing red, dry, painful skin without blisters. They heal in days without scarring.",
    key: [
      "Epidermis only; sunburn is a classic example",
      "Red, dry, painful skin that blanches with pressure",
      "Heals in 3-6 days without scarring",
      "Not counted in total body surface area calculation for fluid resuscitation",
    ],
    assess: [
      "Redness, mild swelling and tenderness",
      "No blisters",
      "Pain level",
    ],
    care: [
      "Cool the area with cool running water or cool compresses",
      "Apply moisturizer or aloe and keep skin clean",
      "Give NSAIDs or acetaminophen for pain",
      "Protect from further sun exposure",
    ],
    meds: [
      "NSAIDs or acetaminophen for pain: take as directed",
      "Topical aloe or moisturizer: apply to soothe the skin",
    ],
    teach: [
      "Use sunscreen SPF 30 or higher and cover up outdoors",
      "Drink fluids and avoid ice directly on the skin",
      "Report blistering, fever or spreading redness",
    ],
    redFlags: [
      "Large blisters or severe pain -> reassess depth, notify provider",
      "Fever or spreading redness -> possible infection, notify provider",
    ],
    priority: "Cool the area and provide comfort and sun protection teaching, since superficial burns heal without scarring.",
  },
  "M02-I-013": {
    summary: "Second-degree (partial-thickness) burns involve the epidermis and part of the dermis, causing blisters and severe pain. Superficial ones heal in 2-3 weeks; deep ones may need grafting.",
    key: [
      "Blisters, moist, pink to red, very painful skin",
      "Superficial partial thickness heals in about 2-3 weeks with little scarring",
      "Deep partial thickness takes longer and may scar or need grafting",
      "High risk of infection if blisters rupture",
    ],
    assess: [
      "Intact or ruptured blisters with weeping, moist wound bed",
      "Severe pain and sensitivity to air",
      "Body surface area involved, signs of infection",
    ],
    care: [
      "Cool with running water for minor burns and cover with non-adherent dressing",
      "Leave small blisters intact; debride large or ruptured blisters per protocol",
      "Apply topical antimicrobial as ordered and change dressings with sterile technique",
      "Administer analgesics before dressing changes",
      "Monitor fluids if more than 10-15% TBSA is involved",
    ],
    meds: [
      "Silver sulfadiazine or other topical antimicrobial: monitor WBC and check sulfa allergy",
      "Premedicate with analgesia before dressing changes",
    ],
    teach: [
      "Keep dressings clean and dry and avoid popping blisters",
      "Report increased pain, redness, drainage or fever",
      "Use sunscreen on healing skin for a year",
    ],
    redFlags: [
      "Purulent drainage, fever or spreading cellulitis -> infection, notify provider",
      "Burns on face, hands, feet, genitals or joints -> refer to burn center",
    ],
    priority: "Protect blisters, control pain and use sterile technique to prevent infection in partial-thickness burns.",
  },
  "M02-I-014": {
    summary: "Third-degree (full-thickness) burns destroy epidermis and dermis, appearing leathery, white, brown or black and painless. They require surgical debridement and skin grafting.",
    key: [
      "Nerve endings are destroyed, so the burn center is painless; surrounding partial burns are painful",
      "Eschar (dry leathery tissue) forms and is a risk for constriction",
      "Needs excision and skin grafts; burn center referral",
      "Major risks: fluid loss, infection, hypothermia and contractures",
    ],
    assess: [
      "Dry, leathery, white, tan, brown or black skin without sensation",
      "Circumferential burns: check pulses, capillary refill and compartment syndrome",
      "Airway status and signs of inhalation injury",
    ],
    care: [
      "Establish airway, give oxygen and start IV fluid resuscitation immediately",
      "Monitor urine output (0.5 mL/kg/hr), vital signs and pulses distal to burns",
      "Cover with clean dry sheet, prevent hypothermia and give tetanus as needed",
      "Prepare for escharotomy if circulation or breathing is compromised",
      "Provide high-protein, high-calorie nutrition",
    ],
    meds: [
      "Mafenide acetate: penetrates eschar; monitor for metabolic acidosis and pain on application",
      "IV opioids: titrate for pain as surrounding tissue is painful",
    ],
    teach: [
      "Explain the need for grafting, wound care and rehabilitation",
      "Teach compression garments, positioning and exercises to prevent contractures",
      "Support body image and emotional recovery",
    ],
    redFlags: [
      "Loss of distal pulses or cool, pale extremity under eschar -> notify provider for escharotomy",
      "Hoarseness or stridor -> airway emergency, prepare for intubation",
      "Fever, hypotension or confusion -> sepsis, notify provider immediately",
    ],
    priority: "Secure the airway and begin fluid resuscitation, then protect circulation and prevent infection in full-thickness burns.",
  },
  "M02-I-015": {
    summary: "Fourth-degree burns extend through skin into muscle, tendon and bone, causing devastating tissue destruction. They often need amputation or extensive reconstruction.",
    key: [
      "Involve underlying muscle, fascia, tendon or bone; charred appearance",
      "Common with electrical burns and prolonged flame exposure",
      "No sensation at the site; often require amputation or major reconstruction",
      "Electrical burns can cause hidden deep injury, rhabdomyolysis and dysrhythmias",
    ],
    assess: [
      "Charred, blackened tissue with exposed muscle or bone",
      "Cardiac rhythm and dark or red-brown urine in electrical injuries",
      "Distal perfusion and compartment signs",
    ],
    care: [
      "Ensure airway, breathing and circulation and start aggressive fluids",
      "Apply cardiac monitoring and maintain high urine output to protect the kidneys",
      "Prepare for surgery, debridement, possible amputation and burn center transfer",
      "Provide pain control and sterile wound care",
      "Support psychological adjustment and rehabilitation",
    ],
    meds: [
      "IV opioids and sedation: titrate carefully and monitor breathing",
      "Broad-spectrum antibiotics as ordered for infection",
    ],
    teach: [
      "Explain the surgical plan, prolonged recovery and rehabilitation needs",
      "Connect family to counseling and support resources",
    ],
    redFlags: [
      "Dark or red-brown urine -> myoglobinuria, increase fluids and notify provider",
      "Dysrhythmias after electrical injury -> notify provider and continue monitoring",
      "Signs of sepsis -> rapid response",
    ],
    priority: "Stabilize airway, circulation and urine output first, then arrange urgent surgical care at a burn center.",
  },
  "M02-I-016": {
    summary: "Wound infection occurs when microorganisms invade tissue and delay healing, usually 3-7 days after surgery or injury. Early recognition, culture and prompt treatment prevent sepsis.",
    key: [
      "Risk factors: diabetes, poor nutrition, obesity, immunosuppression, contamination, long surgery",
      "Classic signs: redness, warmth, swelling, pain and purulent drainage",
      "Culture wound before starting antibiotics when possible",
      "Hand hygiene and aseptic technique are the best prevention",
    ],
    assess: [
      "Increasing pain, erythema, warmth and swelling at the site",
      "Purulent or foul-smelling drainage; fever",
      "Elevated white blood cell count",
    ],
    care: [
      "Obtain wound culture before antibiotics and document wound appearance",
      "Use sterile technique for dressing changes",
      "Administer antibiotics as ordered and monitor vital signs",
      "Support nutrition and glycemic control",
      "Open and drain infected wounds as ordered",
    ],
    labs: [
      "WBC about 4,500-11,000/mm3 (typical adult range); elevated with infection",
      "Wound culture and sensitivity guide antibiotic choice",
    ],
    meds: [
      "Antibiotics by culture result: give on time and monitor for allergy and C. difficile diarrhea",
    ],
    teach: [
      "Keep the wound clean and dry and wash hands before and after care",
      "Report fever, increased redness, pain or drainage",
      "Eat protein and vitamin C-rich foods; control blood sugar",
    ],
    redFlags: [
      "Fever with tachycardia and hypotension -> sepsis, activate rapid response",
      "Crepitus or rapidly spreading redness with severe pain -> necrotizing infection, notify provider immediately",
    ],
    priority: "Culture before antibiotics, use sterile technique and escalate quickly if systemic signs appear.",
  },
  "M02-I-017": {
    summary: "Surgical wound dehiscence is partial or complete separation of wound edges, typically 5-10 days after surgery. It signals the need for protection of the wound and provider notification.",
    key: [
      "Risk factors: obesity, malnutrition, diabetes, infection, coughing, vomiting, straining",
      "Early sign is increased serosanguineous drainage",
      "Support the abdomen with an abdominal binder and pillow when coughing",
      "Can progress to evisceration, a surgical emergency",
    ],
    assess: [
      "Sudden pink or serosanguineous drainage",
      "Separation of incision edges and a feeling of something giving way",
      "Signs of infection and increased pain",
    ],
    care: [
      "Cover with sterile saline-moistened gauze and notify the provider",
      "Place patient in low Fowler position with knees bent to relieve tension",
      "Monitor vital signs and prepare for possible surgical repair",
      "Prevent recurrence by splinting abdomen during cough and treating nutrition",
      "Document wound appearance and drainage",
    ],
    teach: [
      "Splint the incision with a pillow when coughing or moving",
      "Avoid lifting, straining and heavy activity as directed",
      "Report bleeding, new drainage or sudden pain",
    ],
    redFlags: [
      "Sudden gush of serosanguineous drainage -> assess for dehiscence, notify provider",
      "Bowel or tissue visible -> evisceration, cover with moist sterile dressing and call for help",
    ],
    priority: "Cover the wound with moist sterile saline dressing and notify the provider immediately.",
  },
  "M02-I-018": {
    summary: "Evisceration is protrusion of abdominal organs through a surgical incision and is a surgical emergency. The nurse covers the organs with moist sterile saline dressings and stays with the patient.",
    key: [
      "Complication following dehiscence of an abdominal wound",
      "Never push organs back into the abdomen",
      "Keep bowel moist and covered with sterile saline-soaked gauze",
      "Patient is made NPO and prepared for emergency surgery",
    ],
    assess: [
      "Visible bowel or tissue protruding through incision",
      "Sudden drainage, pain or sense of tearing",
      "Signs of shock: tachycardia and hypotension",
    ],
    care: [
      "Stay with the patient and call for help immediately",
      "Place patient in low Fowler position with knees bent",
      "Cover the protruding organs with sterile towels soaked in sterile normal saline",
      "Keep NPO, monitor vital signs and start IV access",
      "Notify the surgeon and prepare for emergency return to surgery",
    ],
    teach: [
      "Reassure and explain steps to reduce anxiety",
      "After repair, splint the abdomen during coughing and avoid straining",
    ],
    redFlags: [
      "Organs protruding through incision -> cover with moist saline dressing, call for help, notify surgeon",
      "Hypotension and tachycardia -> shock, start fluids and call rapid response",
    ],
    priority: "Do not push organs back; cover with moist sterile saline dressings, position low Fowler with knees flexed and call the surgeon.",
  },
  "M02-I-019": {
    summary: "Skin cancer includes basal cell carcinoma, squamous cell carcinoma and melanoma, mostly caused by ultraviolet exposure. Prevention, early detection and prompt biopsy are central.",
    key: [
      "Basal cell is the most common and rarely metastasizes; melanoma is the most deadly",
      "UV exposure, fair skin, tanning beds and immunosuppression raise risk",
      "ABCDE criteria screen moles for melanoma",
      "Biopsy confirms the diagnosis; treat by excision, Mohs surgery or other therapy",
    ],
    assess: [
      "New or changing mole, non-healing sore, pearly or scaly lesion",
      "ABCDE changes: Asymmetry, Border, Color, Diameter over 6 mm, Evolving",
      "Enlarged lymph nodes near the lesion",
    ],
    care: [
      "Perform a full skin check at each visit and document lesions",
      "Prepare patients for biopsy and provide wound care",
      "Teach sun protection and skin self-examination",
      "Provide emotional support and coordinate follow-up",
    ],
    teach: [
      "Use sunscreen SPF 30 or higher and wear hats and long sleeves",
      "Avoid tanning beds and midday sun",
      "Check skin monthly and see a dermatologist yearly",
    ],
    redFlags: [
      "Any changing, bleeding or rapidly growing mole -> prompt biopsy referral",
      "Hard enlarged lymph nodes -> possible metastasis, notify provider",
    ],
    priority: "Teach sun protection and ABCDE skin checks to detect skin cancer early.",
  },
  "M02-I-020": {
    summary: "Stevens-Johnson syndrome is a severe, drug-induced mucocutaneous reaction with painful blisters and skin detachment under 10% of body surface area. It is an emergency requiring drug withdrawal and burn-style care.",
    key: [
      "Most often triggered by drugs: sulfonamides, allopurinol, anticonvulsants (carbamazepine, lamotrigine), NSAIDs",
      "Skin detachment is under 10% BSA; 10-30% is SJS/TEN overlap; over 30% is toxic epidermal necrolysis",
      "Stop the offending drug immediately",
      "Treated like a burn: fluids, wound care and infection prevention",
    ],
    assess: [
      "Flu-like prodrome followed by painful red or purpuric macules and blisters",
      "Erosions of mouth, eyes and genitals",
      "Positive Nikolsky sign: skin sloughs with gentle pressure",
    ],
    care: [
      "Stop the suspected drug and notify the provider immediately",
      "Provide fluid and electrolyte replacement and maintain urine output",
      "Provide nonadherent dressings, pain control and sterile technique",
      "Consult ophthalmology early for eye involvement",
      "Provide oral care and nutrition support; monitor for sepsis",
    ],
    meds: [
      "Opioid analgesia for painful skin and mucosal lesions: monitor respiratory status",
      "Topical antimicrobials and IV antibiotics for infection as ordered",
    ],
    teach: [
      "Record and avoid the offending drug permanently and wear an allergy alert",
      "Report new rash, fever, mouth sores or eye pain after starting any medication",
    ],
    redFlags: [
      "Skin blistering with mucosal lesions and fever after new drug -> stop drug and call provider immediately",
      "Hypotension, rising temperature or confusion -> sepsis, activate rapid response",
    ],
    priority: "Stop the suspected drug immediately and manage as a burn patient with fluids, wound care and infection prevention.",
  },
  "M02-I-021": {
    summary: "Toxic epidermal necrolysis is the most severe form of the SJS spectrum, with skin detachment over 30% body surface area. It is life-threatening and managed in burn or intensive care units.",
    key: [
      "Drug-induced reaction causing full-thickness epidermal necrosis and sloughing",
      "Skin loss over 30% BSA defines TEN",
      "High mortality from sepsis, fluid loss and organ failure",
      "Immediate withdrawal of the causative drug is essential",
    ],
    assess: [
      "Widespread painful skin detachment and positive Nikolsky sign",
      "Mucosal erosions of mouth, eyes, genitals and airway",
      "Fever, hypotension, tachycardia and decreased urine output",
    ],
    care: [
      "Stop the offending drug and transfer to burn unit or ICU",
      "Resuscitate with IV fluids and monitor urine output and electrolytes",
      "Use sterile technique and nonadherent dressings; avoid adhesive tape",
      "Keep warm environment and provide pain management",
      "Arrange ophthalmology consult; monitor for infection and sepsis",
    ],
    meds: [
      "IV fluids and electrolytes: replace losses guided by urine output",
      "Opioids: titrate for severe pain; broad-spectrum antibiotics only if infection is evident",
    ],
    teach: [
      "Teach family the importance of avoiding the causative drug for life",
      "Explain long-term eye, skin and mucosal follow-up",
    ],
    redFlags: [
      "Rapid skin sloughing with fever and hypotension -> activate rapid response and transfer to critical care",
      "Respiratory distress or airway involvement -> airway emergency, call for help",
    ],
    priority: "Stop the causative drug, support fluids and airway, and care for the patient like a major burn.",
  },
  "M02-I-022": {
    summary: "Contact dermatitis is skin inflammation from an irritant or an allergen, causing red, itchy lesions where skin touched the substance. The main treatment is identifying and avoiding the trigger.",
    key: [
      "Irritant dermatitis: direct damage from soaps, chemicals, wet work",
      "Allergic dermatitis is a delayed (type IV) hypersensitivity, e.g., poison ivy, nickel, latex",
      "Rash appears 24-72 hours after allergen contact",
      "Avoidance of the trigger is key; patch testing identifies allergens",
    ],
    assess: [
      "Red, itchy, vesicular or scaly rash limited to the exposed area",
      "Linear streaks with plant contact",
      "Latex allergy symptoms in healthcare workers",
    ],
    care: [
      "Remove the allergen: wash skin with soap and water and launder clothing",
      "Apply cool compresses and calamine or topical steroids as ordered",
      "Prevent scratching and keep nails short",
      "Use latex-free supplies for patients and staff with latex allergy",
    ],
    meds: [
      "Topical corticosteroids: apply thin layer to rash; systemic prednisone taper for severe cases",
      "Oral antihistamines: reduce itching; monitor drowsiness",
    ],
    teach: [
      "Identify and avoid the trigger and wear protective gloves",
      "Do not scratch; use cool compresses",
      "Seek care if rash spreads to face, genitals or becomes infected",
    ],
    redFlags: [
      "Facial swelling or breathing difficulty after exposure -> anaphylaxis risk, call emergency services",
      "Fever, pus or spreading redness -> secondary infection, notify provider",
    ],
    priority: "Identify and remove the trigger and protect the skin; latex allergy can progress to anaphylaxis.",
  },
  "M02-I-023": {
    summary: "Fungal skin infections (tinea) include ringworm, athlete's foot, jock itch and tinea versicolor. They are treated with topical or oral antifungals and keeping skin dry.",
    key: [
      "Tinea corporis (body), pedis (foot), cruris (groin), capitis (scalp), unguium (nails)",
      "Fungi thrive in warm, moist environments",
      "Scalp and nail infections need oral antifungals",
      "Diabetes and immunosuppression raise risk",
    ],
    assess: [
      "Ring-shaped scaly lesions with central clearing",
      "Itchy, peeling, cracked skin between toes",
      "Hair loss patches (scalp) and thick discolored nails",
    ],
    care: [
      "Keep skin clean and dry, especially skin folds and between toes",
      "Apply topical antifungal as ordered for the full course",
      "Prevent spread by not sharing towels, combs or shoes",
      "Monitor blood glucose and foot health in diabetic patients",
    ],
    meds: [
      "Topical azoles or terbinafine: apply 1-2 weeks beyond clearing of lesions",
      "Oral terbinafine or griseofulvin: monitor liver function; take griseofulvin with fatty food",
    ],
    teach: [
      "Wear cotton clothing and breathable shoes and change socks daily",
      "Use sandals in public showers and dry feet well",
      "Complete the antifungal course even when the rash clears",
    ],
    redFlags: [
      "Spreading redness, pus or fever -> secondary bacterial infection, notify provider",
      "Dark urine or jaundice on oral antifungal -> liver toxicity, notify provider",
    ],
    priority: "Keep affected skin dry, complete the entire antifungal course and prevent spread of infection.",
  },
  "M02-I-024": {
    summary: "Diabetic foot ulcers result from neuropathy, poor circulation and unnoticed trauma, and they are a leading cause of amputation. Prevention through daily foot care and glucose control is key.",
    key: [
      "Neuropathy causes loss of protective sensation; ulcers are often painless",
      "Peripheral arterial disease and infection delay healing",
      "Plantar surfaces and pressure points are common sites",
      "Offloading, debridement, glycemic control and infection treatment are core",
    ],
    assess: [
      "Inspect both feet daily for blisters, cracks, calluses and ulcers",
      "Ulcer size, depth, drainage, odor and surrounding redness",
      "Pulses, capillary refill and monofilament sensation",
    ],
    care: [
      "Relieve pressure with offloading devices or total contact cast",
      "Cleanse with normal saline and apply appropriate moist dressings",
      "Control blood glucose and treat infection with antibiotics as ordered",
      "Debride necrotic tissue per orders",
      "Provide nutrition support and coordinate podiatry referral",
    ],
    labs: [
      "Hemoglobin A1C below 7% is a typical goal for many adults with diabetes; higher values mean poor control and impaired healing",
      "Elevated WBC and CRP suggest infection; X-ray or MRI evaluates osteomyelitis",
    ],
    meds: [
      "Antibiotics for infected ulcers: culture first when possible and monitor renal function",
      "Insulin or oral agents: adjust glucose control to promote healing",
    ],
    teach: [
      "Inspect feet daily with a mirror and never walk barefoot",
      "Wear well-fitting shoes and cotton or wool socks",
      "Report any blister, cut, redness or drainage at once; do not cut calluses or use heating pads",
    ],
    redFlags: [
      "Red, warm swollen foot with fever or foul drainage -> infection, notify provider immediately",
      "Black, cold or pulseless foot -> gangrene or ischemia, notify provider urgently",
    ],
    priority: "Teach daily foot inspection and protective footwear because neuropathy hides injury.",
  },
  "M02-I-025": {
    summary: "Venous ulcers result from chronic venous insufficiency and venous hypertension, typically on the lower leg near the ankle. Compression therapy and leg elevation are the cornerstones of care.",
    key: [
      "Located on the medial malleolus (gaiter area)",
      "Wound is shallow, irregular and moist with significant drainage",
      "Treat with compression therapy after confirming adequate arterial flow (ABI)",
      "Elevate legs above heart level when resting",
    ],
    assess: [
      "Edema, brownish hyperpigmentation and stasis dermatitis",
      "Pulses present; pain relieved by elevation",
      "Ulcer with irregular borders and moderate to heavy drainage",
    ],
    care: [
      "Apply compression bandages or stockings as ordered after confirming arterial pulses",
      "Elevate legs above heart level when seated or lying",
      "Apply moist dressings that absorb exudate and keep the wound moist",
      "Encourage walking and calf exercises to promote venous return",
      "Monitor for infection and promote nutrition",
    ],
    teach: [
      "Wear compression stockings daily, put on in the morning before getting out of bed",
      "Avoid prolonged standing or sitting with legs crossed",
      "Moisturize skin and report increasing pain, odor or redness",
    ],
    redFlags: [
      "Fever, spreading redness or purulent drainage -> infection, notify provider",
      "Cold, pale leg or severe pain with compression -> arterial compromise, remove compression and notify provider",
    ],
    priority: "Compression therapy and leg elevation heal venous ulcers, but verify arterial flow first.",
  },
  "M02-I-026": {
    summary: "Arterial ulcers result from poor arterial blood supply, producing painful, punched-out wounds on toes and feet. Care focuses on improving circulation, and compression is contraindicated.",
    key: [
      "Located at toes, heels and lateral foot over pressure points",
      "Wound is deep, pale with a punched-out appearance and little drainage",
      "Pain is severe and worsens with elevation, relieved by dependent position",
      "Revascularization may be required; compression is contraindicated",
    ],
    assess: [
      "Cool, pale, shiny, hairless skin with weak or absent pulses",
      "Rest pain at night and claudication",
      "Delayed capillary refill and dependent rubor",
    ],
    care: [
      "Keep legs dependent (below heart level) to improve flow; do not elevate",
      "Do not apply compression, heat or massage",
      "Protect the foot from trauma and keep wounds clean and dry",
      "Assess pulses, ABI and skin temperature regularly",
      "Prepare for revascularization or surgery as ordered",
    ],
    meds: [
      "Antiplatelets (aspirin, clopidogrel): monitor for bleeding",
      "Statins and antihypertensives: manage atherosclerosis risk factors",
      "Cilostazol: for claudication; contraindicated in heart failure",
    ],
    teach: [
      "Stop smoking, since nicotine constricts blood vessels",
      "Avoid tight clothing and cold exposure; inspect feet daily",
      "Follow exercise program and report non-healing wounds or color changes",
    ],
    redFlags: [
      "Sudden cold, pale, painful, pulseless limb -> acute arterial occlusion, emergency",
      "Blackened toes or foul wound -> gangrene or infection, notify provider immediately",
    ],
    priority: "Improve arterial flow with dependent positioning, smoking cessation and no compression.",
  },
  "M02-J-001": {
    summary: "Systemic lupus erythematosus is a chronic autoimmune disease causing inflammation in skin, joints, kidneys, heart, lungs and brain, with periods of flare and remission. NCLEX focuses on triggers, labs and nephritis monitoring.",
    key: [
      "Autoimmune disease more common in young women, especially Black women",
      "Butterfly (malar) rash and photosensitivity are classic",
      "Flares are triggered by sun, infection, stress and some drugs",
      "Lupus nephritis is a leading cause of morbidity",
    ],
    assess: [
      "Malar rash, oral ulcers, photosensitivity, joint pain",
      "Fatigue, fever, hair loss, Raynaud phenomenon",
      "Edema, foamy urine, hypertension, chest pain",
    ],
    labs: [
      "ANA positive; anti-dsDNA and anti-Smith are specific for lupus",
      "Low C3 and C4 complement and elevated ESR indicate active disease; proteinuria suggests nephritis",
    ],
    care: [
      "Monitor kidney function, blood pressure, urine protein and CBC",
      "Plan rest periods and pace activities to manage fatigue",
      "Teach sun protection and avoidance of triggers",
      "Assess for infection since immunosuppression increases risk",
      "Provide emotional support and counseling regarding chronic illness",
    ],
    meds: [
      "Hydroxychloroquine: annual eye exams for retinal toxicity",
      "Corticosteroids: monitor glucose, blood pressure, bone loss and infection",
      "Immunosuppressants (cyclophosphamide, mycophenolate): monitor CBC and infection; teratogenic",
    ],
    teach: [
      "Use sunscreen SPF 30 or higher, wear protective clothing and avoid peak sun",
      "Discuss pregnancy planning with the provider because flares and risks increase",
      "Report fever, edema, foamy urine, chest pain or new rash",
    ],
    redFlags: [
      "Edema, hypertension and foamy urine -> lupus nephritis, notify provider",
      "Pleuritic chest pain or dyspnea -> pericarditis or pleuritis, notify provider",
      "Seizure, psychosis or severe headache -> CNS lupus, call emergency help",
    ],
    priority: "Prevent flares with sun avoidance and adherence, and monitor kidney function and infection signs.",
  },
  "M02-J-003": {
    summary: "Sjogren syndrome is an autoimmune disorder attacking moisture-producing glands, causing dry eyes and dry mouth. Management is symptom relief and prevention of dental and eye complications.",
    key: [
      "Autoimmune destruction of lacrimal and salivary glands",
      "Mostly affects middle-aged women; may accompany RA or lupus",
      "Raises risk for dental caries and lymphoma",
      "Treatment is supportive: lubrication, saliva stimulation and immunosuppressants for severe cases",
    ],
    assess: [
      "Dry, gritty, burning eyes",
      "Dry mouth, difficulty swallowing dry food, dental caries",
      "Dry skin, vaginal dryness, parotid gland enlargement",
    ],
    labs: [
      "Positive anti-SSA (Ro) and anti-SSB (La) antibodies and positive ANA support the diagnosis",
    ],
    care: [
      "Provide artificial tears and eye ointment and protect the eyes",
      "Encourage frequent sips of water, sugar-free gum or lozenges and good oral hygiene",
      "Use humidifier and avoid dry environments",
      "Recommend regular dental and eye examinations",
    ],
    meds: [
      "Pilocarpine or cevimeline: stimulate saliva; monitor for sweating, bradycardia and avoid in asthma or narrow-angle glaucoma",
      "Avoid anticholinergics and antihistamines that worsen dryness",
    ],
    teach: [
      "Brush with fluoride toothpaste and see a dentist regularly",
      "Avoid smoking, alcohol and dry, windy environments",
      "Report eye pain, vision change or swollen glands",
    ],
    redFlags: [
      "Eye pain, redness or vision loss -> possible corneal ulcer, urgent eye evaluation",
      "Persistent gland swelling or night sweats -> evaluate for lymphoma, notify provider",
    ],
    priority: "Protect the eyes and teeth from dryness damage through lubrication, hydration and dental care.",
  },
  "M02-J-004": {
    summary: "Scleroderma is a chronic autoimmune disease of excessive collagen deposition leading to skin thickening and organ fibrosis. Localized forms affect skin; systemic forms involve internal organs.",
    key: [
      "Excess collagen causes tight, thickened skin and organ fibrosis",
      "Raynaud phenomenon is often an early sign",
      "Limited type (CREST) is slower; diffuse type involves lungs, kidneys and heart",
      "Scleroderma renal crisis is treated with ACE inhibitors",
    ],
    assess: [
      "Tight, shiny skin over fingers and face; skin pitting on fingertips",
      "Raynaud attacks: white, blue then red fingers with cold or stress",
      "Dysphagia, reflux, dyspnea and hypertension",
    ],
    care: [
      "Keep the patient warm and protect hands and feet from cold",
      "Monitor blood pressure, kidney function and respiratory status",
      "Provide skin care with moisturizers and prevent ulcers on fingertips",
      "Encourage small meals, upright after eating and elevated head of bed for reflux",
      "Support range of motion and occupational therapy",
    ],
    meds: [
      "ACE inhibitors (captopril, lisinopril): treat scleroderma renal crisis; monitor potassium and creatinine",
      "Calcium channel blockers (nifedipine): treat Raynaud; monitor blood pressure and edema",
      "Proton pump inhibitors: control reflux",
    ],
    teach: [
      "Avoid cold exposure, smoking and caffeine; wear gloves and warm socks",
      "Eat small meals and stay upright after eating",
      "Check blood pressure and report headache, vision changes or swelling",
    ],
    redFlags: [
      "Sudden severe hypertension with headache or reduced urine -> renal crisis, notify provider immediately",
      "Digital ulcers with blackening -> ischemia, notify provider",
      "Worsening dyspnea or dry cough -> interstitial lung disease or pulmonary hypertension, notify provider",
    ],
    priority: "Protect from cold, control blood pressure with ACE inhibitors and monitor kidneys and lungs.",
  },
  "M02-J-005": {
    summary: "Systemic sclerosis is scleroderma with internal organ involvement, causing fibrosis of skin, lungs, heart, GI tract and kidneys. Early recognition of organ complications determines outcomes.",
    key: [
      "Diffuse and limited forms; systemic disease involves internal organs",
      "Interstitial lung disease and pulmonary hypertension are leading causes of death",
      "Renal crisis presents with abrupt hypertension and kidney failure",
      "Esophageal dysmotility causes reflux and dysphagia",
    ],
    assess: [
      "Skin tightening, digital ulcers, telangiectasias, Raynaud phenomenon",
      "Dyspnea, dry cough and decreased exercise tolerance",
      "Reflux, early satiety, diarrhea or constipation and weight loss",
    ],
    labs: [
      "Anti-centromere (limited type) and anti-Scl-70 (diffuse type) antibodies; ANA positive",
      "Monitor creatinine and blood pressure for renal involvement",
    ],
    care: [
      "Monitor blood pressure and kidney function closely",
      "Assess respiratory status and arrange pulmonary function testing",
      "Protect from cold and prevent skin injury and fingertip ulcers",
      "Provide small frequent meals and raise head of bed",
      "Provide psychological support and referral to rehabilitation",
    ],
    meds: [
      "ACE inhibitors: first-line for renal crisis; monitor potassium and creatinine",
      "Immunosuppressants (mycophenolate, cyclophosphamide): monitor infection and CBC",
      "Avoid high-dose corticosteroids, which can precipitate renal crisis",
    ],
    teach: [
      "Avoid cold, smoking and trauma to the fingers",
      "Monitor home blood pressure and report sudden increases",
      "Report worsening shortness of breath, swallowing problems or finger sores",
    ],
    redFlags: [
      "Sudden severe hypertension, headache or decreased urine -> scleroderma renal crisis, emergency",
      "Increasing dyspnea or chest pain -> lung or heart involvement, notify provider",
    ],
    priority: "Monitor blood pressure and kidneys, because scleroderma renal crisis is treated with ACE inhibitors and is an emergency.",
  },
  "M02-J-007": {
    summary: "Anaphylaxis is a rapid, life-threatening systemic allergic reaction (type I hypersensitivity) causing airway swelling, bronchospasm and shock. Immediate IM epinephrine is the first-line treatment.",
    key: [
      "Triggers: foods, insect stings, drugs (penicillin), latex, contrast media",
      "Mediated by IgE-triggered mast cell release of histamine",
      "Epinephrine IM in the mid-outer thigh is the first and most important drug",
      "Biphasic reactions can recur hours later, so observe after treatment",
    ],
    assess: [
      "Hives, flushing, angioedema of lips, tongue and face",
      "Wheezing, stridor, hoarseness, dyspnea",
      "Hypotension, tachycardia, dizziness, loss of consciousness",
    ],
    care: [
      "Remove the trigger, call for help and assess airway, breathing and circulation",
      "Give epinephrine IM immediately (0.3-0.5 mg of 1 mg/mL for adults) and repeat in 5-15 minutes if needed",
      "Place supine with legs elevated unless airway distress, and give high-flow oxygen",
      "Establish IV access and give normal saline bolus for hypotension",
      "Monitor for biphasic reaction and prepare for intubation if airway is compromised",
    ],
    meds: [
      "Epinephrine IM: first-line; monitor for tachycardia, tremor and hypertension",
      "Diphenhydramine, albuterol and corticosteroids are adjuncts and never replace epinephrine",
    ],
    teach: [
      "Carry two epinephrine auto-injectors at all times and know how to use them",
      "Avoid known triggers and wear medical alert identification",
      "Call 911 after using epinephrine even if symptoms improve",
    ],
    redFlags: [
      "Stridor, swollen tongue or inability to speak -> airway emergency, epinephrine and call for intubation",
      "Hypotension or collapse -> anaphylactic shock, IM epinephrine and fluids immediately",
    ],
    priority: "Give IM epinephrine immediately at the first sign of anaphylaxis; antihistamines and steroids are secondary.",
  },
  "M02-J-009": {
    summary: "HIV attacks CD4 T cells, leading to AIDS when the CD4 count falls below 200 or opportunistic infections appear. Antiretroviral therapy suppresses the virus, and adherence is critical.",
    key: [
      "Transmitted via blood, sexual contact and perinatal exposure; not by casual contact",
      "Standard precautions are used for all patients",
      "AIDS defined by CD4 below 200 cells/mm3 or an AIDS-defining illness",
      "Undetectable viral load on treatment means virus is not sexually transmitted (U=U)",
    ],
    assess: [
      "Fatigue, weight loss, night sweats, recurrent infections",
      "Oral thrush, persistent diarrhea, lymphadenopathy",
      "Signs of opportunistic infections: Pneumocystis pneumonia, TB, CMV, toxoplasmosis",
    ],
    labs: [
      "CD4 count normal about 500-1,500 cells/mm3 (typical adult range); below 200 defines AIDS",
      "Viral load goal is undetectable; monitor for treatment failure",
    ],
    care: [
      "Use standard precautions and protective measures for neutropenia or low CD4",
      "Monitor for opportunistic infections and give prophylaxis as ordered",
      "Promote adherence, nutrition and mental health support",
      "Provide confidential counseling, partner notification and testing support",
      "Monitor weight, hydration and skin integrity",
    ],
    meds: [
      "Antiretroviral therapy (ART): lifelong; missed doses cause resistance, take at same time daily",
      "Trimethoprim-sulfamethoxazole: prophylaxis for Pneumocystis when CD4 is below 200; watch for rash",
      "Post-exposure prophylaxis starts as soon as possible, ideally within 72 hours",
    ],
    teach: [
      "Take ART exactly as prescribed and never stop without provider advice",
      "Use condoms and avoid sharing needles; discuss PrEP for partners",
      "Avoid raw eggs, undercooked meat and unpasteurized foods",
    ],
    redFlags: [
      "Fever with cough and dyspnea -> possible Pneumocystis pneumonia, notify provider",
      "Severe headache, confusion or seizure -> possible CNS infection, notify provider immediately",
      "Needlestick exposure -> wash, report and start post-exposure prophylaxis promptly",
    ],
    priority: "Adhere to antiretroviral therapy and prevent opportunistic infections, using standard precautions for all patients.",
  },
  "M02-J-010": {
    summary: "Immunodeficiency disorders are conditions in which the immune system is absent or ineffective, either primary (inherited) or secondary (acquired). The main concern is recurrent or severe infection.",
    key: [
      "Primary: inherited defects such as SCID, DiGeorge and agammaglobulinemia",
      "Secondary: HIV, chemotherapy, steroids, malnutrition, diabetes, splenectomy",
      "Live vaccines are contraindicated in severely immunocompromised patients",
      "Prevent infection with hand hygiene and protective precautions",
    ],
    assess: [
      "Frequent, severe or unusual infections",
      "Poor wound healing, chronic diarrhea, failure to thrive",
      "Fever may be the only sign of infection",
    ],
    labs: [
      "WBC about 4,500-11,000/mm3 and ANC above 1,500/mm3 (typical adult range); immunoglobulin levels and lymphocyte counts guide diagnosis",
    ],
    care: [
      "Use strict hand hygiene and protective environment precautions as needed",
      "Avoid exposure to infected people, live plants and raw foods",
      "Monitor temperature and signs of infection frequently",
      "Administer immunoglobulin replacement as ordered",
      "Avoid live vaccines and rectal procedures",
    ],
    meds: [
      "Intravenous immunoglobulin: monitor for infusion reactions, headache and kidney function",
      "Prophylactic antimicrobials: give as ordered",
    ],
    teach: [
      "Practice hand hygiene and avoid crowds and sick contacts",
      "Report any fever or infection signs promptly",
      "Do not receive live vaccines; household members should keep vaccines current",
    ],
    redFlags: [
      "Fever in an immunodeficient patient -> treat as emergency, notify provider",
      "Hypotension and confusion -> sepsis, activate rapid response",
    ],
    priority: "Prevent infection and treat any fever promptly; avoid live vaccines in immunocompromised patients.",
  },
  "M02-J-011": {
    summary: "Allergic reactions are exaggerated immune responses to harmless substances, ranging from mild rash to anaphylaxis. The nurse must identify triggers, treat symptoms and recognize progression.",
    key: [
      "Immediate allergic reactions are IgE-mediated (type I) and occur within minutes",
      "Common triggers: foods, drugs, insect venom, latex, pollen",
      "Always verify allergies before giving any medication or food",
      "Mild reactions can progress to anaphylaxis",
    ],
    assess: [
      "Urticaria, itching, sneezing, watery eyes",
      "Angioedema, wheezing, abdominal cramping and vomiting",
      "Respiratory distress, hypotension and syncope indicate anaphylaxis",
    ],
    care: [
      "Stop the suspected trigger such as infusion or medication",
      "Assess airway, breathing and vital signs and notify the provider",
      "Administer antihistamines and corticosteroids as ordered for mild reactions",
      "Give epinephrine IM immediately if respiratory or circulatory symptoms appear",
      "Document the allergen and reaction and update the allergy record",
    ],
    meds: [
      "Diphenhydramine: relieves itching and hives; monitor sedation",
      "Epinephrine: reserved for anaphylaxis; give IM without delay",
    ],
    teach: [
      "Wear medical alert identification and avoid known allergens",
      "Read labels and carry prescribed epinephrine auto-injector",
      "Tell all providers about drug and food allergies",
    ],
    redFlags: [
      "Throat tightness, wheeze or hypotension -> anaphylaxis, IM epinephrine and call for help",
      "Rash after new drug -> stop drug and notify provider",
    ],
    priority: "Stop the trigger, assess airway, and give epinephrine immediately if breathing or circulation is affected.",
  },
  "M02-J-012": {
    summary: "Organ transplant rejection is immune attack on a transplanted organ and may be hyperacute, acute or chronic. Lifelong immunosuppression prevents rejection but raises infection and cancer risk.",
    key: [
      "Hyperacute: within minutes to hours, from preformed antibodies, requires immediate organ removal",
      "Acute: days to months, usually treatable with increased immunosuppression",
      "Chronic: gradual decline over months to years",
      "Adherence to immunosuppressants is critical; infection is a major risk",
    ],
    assess: [
      "Kidney: fever, tenderness over graft, decreased urine output, rising creatinine, hypertension, weight gain",
      "Heart or lung: dyspnea, fatigue, dysrhythmias, decreased function",
      "Liver: jaundice, elevated liver enzymes, abdominal pain",
    ],
    labs: [
      "Creatinine 0.6-1.2 mg/dL (typical adult range); rise suggests kidney graft rejection",
      "Monitor drug levels (tacrolimus, cyclosporine) as ordered",
    ],
    care: [
      "Monitor organ-specific function and vital signs frequently",
      "Administer immunosuppressants on time every day and monitor drug levels",
      "Use infection control measures and avoid exposure to infection",
      "Report signs of rejection to the provider immediately",
      "Monitor for medication toxicity and cancer risk",
    ],
    meds: [
      "Tacrolimus or cyclosporine: monitor levels, kidney function, tremor and avoid grapefruit juice",
      "Mycophenolate and azathioprine: monitor CBC and infection; teratogenic",
      "Corticosteroids: monitor glucose, blood pressure and infection",
    ],
    teach: [
      "Take immunosuppressants exactly as directed for life and never stop abruptly",
      "Avoid crowds and sick people, grapefruit juice and live vaccines",
      "Report fever, decreased urine, swelling, pain at graft site or weight gain",
    ],
    redFlags: [
      "Fever, graft tenderness or decreased urine output (kidney) -> possible rejection, notify provider immediately",
      "Fever or infection signs on immunosuppressants -> notify provider promptly",
    ],
    priority: "Ensure lifelong adherence to immunosuppressants and report early signs of rejection or infection immediately.",
  },
  "M02-J-013": {
    summary: "Graft-versus-host disease occurs when donor immune cells attack the recipient's tissues after allogeneic stem cell transplant. It commonly affects skin, liver and gastrointestinal tract.",
    key: [
      "Donor T cells recognize recipient tissue as foreign",
      "Acute GVHD usually occurs within 100 days: rash, jaundice, diarrhea",
      "Chronic GVHD occurs later and may resemble autoimmune disease",
      "Prevention uses immunosuppressants; treatment uses corticosteroids and other immunosuppression",
    ],
    assess: [
      "Maculopapular rash, often palms and soles, that may blister",
      "Elevated bilirubin and jaundice",
      "Watery or bloody diarrhea, abdominal pain, nausea",
    ],
    labs: [
      "Total bilirubin about 0.1-1.2 mg/dL (typical adult range); rises with liver GVHD",
      "Monitor liver enzymes and stool volume for staging",
    ],
    care: [
      "Assess skin, liver and GI function daily and report changes",
      "Protect skin integrity and manage fluid and electrolyte loss",
      "Administer immunosuppressants as ordered and monitor drug levels",
      "Use infection precautions and provide mouth and eye care",
      "Support nutrition, often with parenteral support if severe diarrhea",
    ],
    meds: [
      "Corticosteroids: first-line; monitor infection, glucose and mood",
      "Cyclosporine or tacrolimus: monitor levels, kidney function and blood pressure",
    ],
    teach: [
      "Report rash, diarrhea, yellow skin or dry eyes and mouth immediately",
      "Take immunosuppressants as prescribed and avoid sun exposure",
      "Maintain infection precautions and attend follow-up",
    ],
    redFlags: [
      "New rash, jaundice or severe diarrhea after transplant -> notify provider immediately",
      "Fever with immunosuppression -> possible infection, emergency evaluation",
    ],
    priority: "Report skin rash, jaundice and diarrhea early after transplant, because early treatment limits organ damage.",
  },
  "M02-J-014": {
    summary: "Hypersensitivity reactions are exaggerated immune responses classified into four types (I-IV). Knowing the mechanism and example of each type is a common NCLEX question.",
    key: [
      "Type I (immediate, IgE): anaphylaxis, allergic rhinitis, asthma",
      "Type II (cytotoxic): transfusion reaction, hemolytic disease of the newborn",
      "Type III (immune complex): serum sickness, lupus nephritis",
      "Type IV (delayed, T-cell): contact dermatitis, tuberculin skin test, transplant rejection",
    ],
    assess: [
      "Type I: hives, wheezing, hypotension within minutes",
      "Type II: fever, hemolysis and flank pain after transfusion",
      "Type III/IV: rash, joint pain or delayed skin reaction after 24-72 hours",
    ],
    care: [
      "Stop the offending agent and assess airway, breathing and circulation",
      "Give epinephrine IM for anaphylaxis; stop blood transfusion for suspected reaction",
      "Administer antihistamines, steroids or other medications as ordered",
      "Document the reaction and update allergy records",
    ],
    meds: [
      "Epinephrine IM for type I anaphylaxis: first-line",
      "Corticosteroids and immunosuppressants for types II-IV as ordered; monitor for infection",
    ],
    teach: [
      "Identify and avoid triggers and carry an allergy alert",
      "Report new rash, fever or joint pain after starting any drug",
    ],
    redFlags: [
      "Airway swelling or hypotension -> anaphylaxis, IM epinephrine and call for help",
      "Fever, back pain and dark urine during transfusion -> stop transfusion and notify provider",
    ],
    priority: "Match the reaction to its type, and treat life-threatening type I reactions with immediate IM epinephrine.",
  },
  "M02-J-015": {
    summary: "Autoimmune disorders occur when the immune system attacks the body's own tissues, producing chronic inflammation and organ damage. Examples include lupus, rheumatoid arthritis, multiple sclerosis and type 1 diabetes.",
    key: [
      "Loss of self-tolerance causes immune attack on normal tissue",
      "More common in women; course is chronic with flares and remissions",
      "Treatment uses immunosuppressants, which raise infection risk",
      "Autoantibodies such as ANA and rheumatoid factor support diagnosis",
    ],
    assess: [
      "Fatigue, joint pain, low-grade fever and rash",
      "Organ-specific signs: neurologic, thyroid, kidney or GI changes",
      "Periodic flares often triggered by stress, infection or sun",
    ],
    labs: [
      "ANA, rheumatoid factor and specific autoantibodies support diagnosis; ESR and CRP rise with inflammation",
      "ESR about 0-20 mm/hr (typical adult range); elevated in active disease",
    ],
    care: [
      "Pace activities with rest periods and manage fatigue",
      "Monitor for infection and medication side effects",
      "Identify and help patient avoid triggers",
      "Provide emotional support and coping strategies for chronic illness",
    ],
    meds: [
      "Corticosteroids: taper slowly; monitor glucose, blood pressure, bone density and infection",
      "DMARDs and biologics: screen for TB and hepatitis B and avoid live vaccines",
    ],
    teach: [
      "Take medications exactly as prescribed and never stop steroids abruptly",
      "Report fever, infection signs or new symptoms promptly",
      "Practice stress management and avoid known flare triggers",
    ],
    redFlags: [
      "Fever on immunosuppressants -> possible infection, notify provider immediately",
      "Sudden organ-specific symptoms such as vision loss or weakness -> emergency evaluation",
    ],
    priority: "Control flares with adherence and trigger avoidance, and watch closely for infection on immunosuppressants.",
  },
  "M02-K-003": {
    summary: "Syphilis is a sexually transmitted infection caused by Treponema pallidum that progresses through stages and can be cured with penicillin. It can be transmitted to the fetus.",
    key: [
      "Primary: painless chancre; secondary: rash on palms and soles; latent: no symptoms; tertiary: gummas, neurologic and cardiac damage",
      "Highly infectious in primary and secondary stages",
      "Penicillin G benzathine IM is the treatment of choice",
      "Congenital syphilis is preventable with screening and treatment in pregnancy",
    ],
    assess: [
      "Painless genital or oral ulcer (chancre)",
      "Diffuse rash including palms and soles, condylomata lata, fever",
      "Neurologic signs, aortic aneurysm in late disease",
    ],
    labs: [
      "Nontreponemal tests (RPR, VDRL) screen and track treatment response; treponemal tests (FTA-ABS) confirm",
    ],
    care: [
      "Administer penicillin G benzathine IM as ordered",
      "Counsel about abstaining until treatment complete and partners treated",
      "Report to the health department and facilitate partner notification",
      "Screen for other STIs including HIV",
      "Screen pregnant women at first prenatal visit",
    ],
    meds: [
      "Penicillin G benzathine IM: deep IM injection; assess for allergy and observe for Jarisch-Herxheimer reaction (fever, chills)",
      "Penicillin-allergic pregnant women should be desensitized, not given alternatives",
    ],
    teach: [
      "Complete treatment, avoid sex until cleared and have partners treated",
      "Use condoms and follow up with repeat blood tests",
      "Expect fever and chills in the first day after treatment (Jarisch-Herxheimer)",
    ],
    redFlags: [
      "Neurologic symptoms, vision changes or hearing loss -> neurosyphilis, notify provider",
      "Pregnancy with positive test -> notify provider immediately to prevent congenital syphilis",
    ],
    priority: "Treat with IM penicillin, notify partners and screen for coinfection; prevent congenital syphilis through prenatal screening.",
  },
  "M02-K-004": {
    summary: "Gonorrhea is a sexually transmitted infection caused by Neisseria gonorrhoeae. It is often asymptomatic in women, can cause pelvic inflammatory disease and is treated with ceftriaxone.",
    key: [
      "Commonly coinfects with chlamydia, so both are treated",
      "Untreated infection can cause PID, infertility, ectopic pregnancy and epididymitis",
      "Neonates are at risk for ophthalmia neonatorum; prophylactic eye ointment at birth",
      "Reportable to the health department; partners must be treated",
    ],
    assess: [
      "Men: purulent urethral discharge and dysuria",
      "Women: often asymptomatic; may have vaginal discharge, pelvic pain, abnormal bleeding",
      "Sore throat or rectal symptoms depending on exposure site",
    ],
    labs: [
      "Nucleic acid amplification test (NAAT) on urine or swab confirms infection; test for other STIs including HIV and syphilis",
    ],
    care: [
      "Administer prescribed antibiotic therapy and observe for allergic reaction",
      "Treat partners and report the case per law",
      "Counsel on abstaining until treatment complete and partners treated",
      "Test for other STIs and arrange follow-up",
    ],
    meds: [
      "Ceftriaxone IM: recommended treatment; check allergy history",
      "Doxycycline is added if chlamydia is not excluded; avoid in pregnancy",
    ],
    teach: [
      "Complete treatment and avoid sex for 7 days after treatment and until partners treated",
      "Use condoms consistently and get regular screening",
      "Seek care for pelvic pain, fever or testicular pain",
    ],
    redFlags: [
      "Severe pelvic pain, fever or vomiting -> possible PID, notify provider promptly",
      "Joint pain with skin lesions -> disseminated gonococcal infection, notify provider",
    ],
    priority: "Treat the patient and partners promptly, and always consider and treat chlamydia coinfection.",
  },
  "M02-K-005": {
    summary: "Chlamydia is the most commonly reported bacterial STI, caused by Chlamydia trachomatis, and is often silent. Untreated infection can cause PID and infertility.",
    key: [
      "Most infections are asymptomatic, especially in women",
      "Screen sexually active women under 25 yearly",
      "Treated with doxycycline or azithromycin",
      "Neonates may develop conjunctivitis or pneumonia if exposed at birth",
    ],
    assess: [
      "Cervicitis, vaginal discharge, dysuria, spotting",
      "Men: urethral discharge and dysuria; epididymitis",
      "Pelvic pain and fever if PID develops",
    ],
    labs: [
      "NAAT on urine, vaginal or cervical swab is the preferred test; test for gonorrhea and other STIs",
    ],
    care: [
      "Administer antibiotics and ensure adherence",
      "Treat all sexual partners from the last 60 days and report the case",
      "Counsel abstinence until treatment is complete and partners treated",
      "Retest in about 3 months because of high reinfection rates",
    ],
    meds: [
      "Doxycycline: take with fluids, avoid in pregnancy and protect skin from the sun",
      "Azithromycin: single dose option; safe in pregnancy",
    ],
    teach: [
      "Take all medication and avoid sex for 7 days after treatment and until partners treated",
      "Use condoms and undergo regular screening",
      "Return for retesting in 3 months",
    ],
    redFlags: [
      "Severe lower abdominal pain, fever or abnormal bleeding -> possible PID, notify provider",
      "Testicular pain or swelling -> epididymitis, notify provider",
    ],
    priority: "Screen sexually active young women, treat patient and partners, and test for other STIs.",
  },
  "M02-K-007": {
    summary: "HPV infection is the most common STI, with high-risk types causing cervical and other cancers and low-risk types causing genital warts. Vaccination and screening are the main prevention strategies.",
    key: [
      "High-risk types 16 and 18 cause most cervical cancers; types 6 and 11 cause most genital warts",
      "Most infections clear spontaneously",
      "HPV vaccine is recommended at ages 11-12 (can start at 9) and catch-up through age 26",
      "Pap and HPV testing detect cervical changes",
    ],
    assess: [
      "Cauliflower-like genital warts",
      "Often asymptomatic; abnormal Pap results",
      "Oral or anal lesions depending on exposure",
    ],
    care: [
      "Promote HPV vaccination and cervical cancer screening schedule",
      "Counsel about safe sex and partner notification",
      "Support patient with treatment of warts (topical agents, cryotherapy)",
      "Provide emotional support and clear information about HPV and cancer risk",
    ],
    meds: [
      "Imiquimod or podofilox: apply as directed to warts; avoid in pregnancy",
      "HPV vaccine: series of 2-3 doses depending on age; not recommended in pregnancy",
    ],
    teach: [
      "Complete the HPV vaccine series and attend regular Pap screening",
      "Condoms reduce but do not eliminate risk",
      "Avoid smoking, which raises cervical cancer risk",
    ],
    redFlags: [
      "Abnormal bleeding or persistent pelvic pain -> evaluate for cervical cancer",
      "Rapidly growing or bleeding lesions -> notify provider",
    ],
    priority: "Prevent HPV-related cancer through vaccination at ages 11-12 and regular cervical cancer screening.",
  },
  "M02-K-008": {
    summary: "Trichomoniasis is a common STI caused by the protozoan Trichomonas vaginalis. It produces frothy vaginal discharge and is treated with metronidazole for the patient and partners.",
    key: [
      "Caused by a protozoan; transmitted by sexual contact",
      "Women have symptoms more often than men",
      "Partners must be treated at the same time to prevent reinfection",
      "Avoid alcohol during and 24-72 hours after metronidazole",
    ],
    assess: [
      "Frothy, yellow-green, malodorous vaginal discharge",
      "Vulvar itching, dysuria, strawberry cervix",
      "Men are often asymptomatic",
    ],
    labs: [
      "Wet mount shows motile trichomonads; vaginal pH above 4.5; NAAT is more sensitive",
    ],
    care: [
      "Administer metronidazole or tinidazole as ordered",
      "Treat all sexual partners simultaneously",
      "Test for other STIs and counsel on safe sex",
      "Retest in 3 months because of high reinfection rates",
    ],
    meds: [
      "Metronidazole: avoid alcohol for 24 hours after dose (72 hours for tinidazole) because of disulfiram-like reaction; metallic taste is common",
    ],
    teach: [
      "Avoid alcohol while taking metronidazole and for the specified period afterward",
      "Abstain from sex until the patient and partners are treated",
      "Use condoms and get retested as advised",
    ],
    redFlags: [
      "Flushing, vomiting or palpitations after alcohol with metronidazole -> disulfiram-like reaction, stop alcohol and notify provider",
      "Pregnancy with symptoms -> notify provider because of preterm birth risk",
    ],
    priority: "Treat the patient and all partners together with metronidazole and warn against alcohol.",
  },
  "M02-K-010": {
    summary: "Clostridioides difficile infection is a toxin-mediated colitis, often after antibiotic use, causing watery diarrhea. Contact precautions with soap-and-water hand hygiene are essential because spores resist alcohol.",
    key: [
      "Risk factors: recent antibiotics, hospitalization, older age, PPIs",
      "Spore-forming bacteria spread through the fecal-oral route and contaminated surfaces",
      "Alcohol-based hand rubs do not kill spores; wash with soap and water",
      "Use contact precautions (gown, gloves), a private room and bleach-based cleaning",
    ],
    assess: [
      "Frequent watery, foul-smelling diarrhea",
      "Abdominal cramping, fever, leukocytosis",
      "Dehydration; severe cases show distention and ileus",
    ],
    labs: [
      "Stool test for C. difficile toxin or PCR confirms infection",
      "WBC elevated above 11,000/mm3 (typical adult range) in moderate to severe disease; monitor creatinine and electrolytes",
    ],
    care: [
      "Place on contact (enteric) precautions in a private room with dedicated equipment",
      "Perform hand hygiene with soap and water",
      "Replace fluids and electrolytes and monitor intake and output",
      "Review and stop unnecessary antibiotics and avoid antimotility drugs",
      "Clean room with bleach-based disinfectant",
    ],
    meds: [
      "Fidaxomicin or oral vancomycin: first-line; metronidazole is an alternative for mild cases",
      "Avoid loperamide and other antimotility agents because they can cause toxic megacolon",
    ],
    teach: [
      "Wash hands with soap and water after toileting and before eating",
      "Use a separate bathroom if possible and clean with bleach products",
      "Tell providers about C. difficile history before future antibiotics",
    ],
    redFlags: [
      "Severe abdominal distention with decreased diarrhea and fever -> toxic megacolon, notify provider immediately",
      "Hypotension and rising lactate -> sepsis, rapid response",
    ],
    priority: "Use contact precautions and soap-and-water hand washing, since alcohol rub does not kill C. difficile spores.",
  },
  "M02-K-011": {
    summary: "MRSA is Staphylococcus aureus resistant to methicillin and other beta-lactam antibiotics, causing skin and serious invasive infections. Contact precautions and hand hygiene prevent spread.",
    key: [
      "Spread by direct contact and contaminated surfaces or equipment",
      "Hospital-acquired and community-associated forms exist",
      "Use contact precautions: gown and gloves, dedicated equipment",
      "Treat with antibiotics such as vancomycin, linezolid, doxycycline or TMP-SMX depending on severity",
    ],
    assess: [
      "Red, painful, swollen skin abscess or boil that may look like a spider bite",
      "Fever, purulent drainage, pneumonia or bloodstream infection signs",
      "Risk: recent hospitalization, athletes, crowded living, invasive devices",
    ],
    labs: [
      "Culture and sensitivity confirm MRSA",
      "Vancomycin trough or AUC-guided levels are monitored per protocol",
    ],
    care: [
      "Place on contact precautions with dedicated stethoscope and equipment",
      "Perform hand hygiene before and after contact",
      "Obtain cultures and incise and drain abscesses as ordered",
      "Administer antibiotics on schedule",
      "Educate patient and visitors on infection control",
    ],
    meds: [
      "Vancomycin IV: infuse slowly over at least 60 minutes to avoid red man syndrome; monitor levels, creatinine and hearing",
      "Linezolid: monitor platelets and avoid with serotonergic drugs",
    ],
    teach: [
      "Wash hands often and keep wounds covered with clean dry bandages",
      "Do not share razors, towels or personal items",
      "Complete the full antibiotic course",
    ],
    redFlags: [
      "Fever, hypotension or confusion -> sepsis, activate rapid response",
      "Rapidly spreading redness or severe pain -> deep infection, notify provider immediately",
    ],
    priority: "Use contact precautions and hand hygiene, and give antibiotics on schedule while monitoring vancomycin safety.",
  },
  "M02-K-012": {
    summary: "Vancomycin-resistant Enterococcus (VRE) is an Enterococcus strain resistant to vancomycin that colonizes the gut and causes urinary, wound or bloodstream infection. Contact precautions are the main control.",
    key: [
      "Risk factors: prolonged hospital stay, previous vancomycin use, immunosuppression, invasive devices",
      "Spreads via contaminated hands and equipment",
      "Use contact precautions and dedicated equipment; wash hands with soap and water or alcohol rub",
      "Treat with linezolid or daptomycin when infection occurs",
    ],
    assess: [
      "Signs of urinary tract, wound or bloodstream infection",
      "Fever and leukocytosis",
      "Colonization may cause no symptoms",
    ],
    labs: [
      "Culture and sensitivity identify VRE; screening rectal swab may be done on admission in high-risk units",
    ],
    care: [
      "Place on contact precautions in a private room or cohort with other VRE patients",
      "Use dedicated stethoscope, thermometer and blood pressure cuff",
      "Hand hygiene before and after contact; clean surfaces with approved disinfectant",
      "Limit unnecessary vancomycin and other antibiotic use",
      "Administer antibiotics as ordered and monitor for response",
    ],
    meds: [
      "Linezolid: monitor platelets and avoid with serotonergic drugs; daptomycin: monitor CK for myopathy",
    ],
    teach: [
      "Wash hands thoroughly after using the toilet and before eating",
      "Visitors should wear gowns and gloves as instructed and wash hands on leaving",
      "Tell future healthcare providers about VRE history",
    ],
    redFlags: [
      "Fever, hypotension or confusion -> possible sepsis, notify provider immediately",
      "Purulent wound drainage or catheter site redness -> notify provider",
    ],
    priority: "Strict contact precautions, dedicated equipment and hand hygiene prevent VRE transmission.",
  },
  "M02-K-013": {
    summary: "Sepsis is life-threatening organ dysfunction caused by a dysregulated response to infection, and septic shock includes persistent hypotension. Early recognition, cultures, antibiotics and fluids within the first hour are critical.",
    key: [
      "Hour-1 bundle: lactate, blood cultures, broad-spectrum antibiotics, fluids and vasopressors if needed",
      "Early signs: fever or hypothermia, tachycardia, tachypnea, altered mental status",
      "Septic shock: hypotension needing vasopressors with lactate above 2 mmol/L despite fluids",
      "Older adults and immunosuppressed may not have fever",
    ],
    assess: [
      "Temperature above 100.4 F or below 96.8 F, heart rate over 90, respiratory rate over 20",
      "New confusion, mottled skin, low urine output",
      "Hypotension with warm flushed skin early, then cool clammy skin",
    ],
    labs: [
      "Lactate normal below 2 mmol/L (typical adult range); above 2 signals hypoperfusion and above 4 is severe",
      "WBC above 12,000 or below 4,000/mm3; blood cultures before antibiotics; monitor creatinine and platelets",
    ],
    care: [
      "Draw blood cultures and lactate, then give broad-spectrum IV antibiotics within 1 hour",
      "Give 30 mL/kg isotonic crystalloid for hypotension or lactate of 4 or higher",
      "Monitor vital signs, urine output (goal at least 0.5 mL/kg/hr) and mental status closely",
      "Give oxygen and prepare for intubation if respiratory failure",
      "Remove or treat source such as infected lines or abscess",
    ],
    meds: [
      "Broad-spectrum antibiotics: give promptly after cultures; do not delay for results",
      "Norepinephrine: first-line vasopressor if hypotension persists after fluids; use central line when possible",
      "Hydrocortisone may be added in refractory shock",
    ],
    teach: [
      "Teach family to recognize and report fever with confusion, rapid heartbeat or low urine output",
      "Emphasize hand hygiene, wound care and completing antibiotic courses",
    ],
    redFlags: [
      "Systolic BP below 90 mm Hg or mean arterial pressure below 65 with suspected infection -> activate rapid response and start sepsis bundle",
      "New confusion or oliguria -> organ dysfunction, notify provider immediately",
    ],
    priority: "Recognize sepsis early and begin the bundle: cultures, lactate, antibiotics and fluids within one hour.",
  },
};
