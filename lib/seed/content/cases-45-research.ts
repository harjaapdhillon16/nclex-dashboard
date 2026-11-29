/**
 * Comprehensive NGN Research Dossiers & Unfolding 6-Step Case Studies
 * for all 45 Final Case Study Topics across the 8 Body Systems.
 */
import type { SeedCaseStudy, NcjmmStep } from "@/lib/questions/types";

export type CaseTopicDossier = {
  no: number; // 1..45
  systemGroup: string; // e.g. "1. Renal / Urinary System"
  system: string; // e.g. "Renal and Urinary"
  category: string; // e.g. "Physiological Adaptation"
  topic: string; // exact topic name
  title: string; // clinical case study title
  summary: string;
  patientProfile: string; // age, presentation, setting, key vitals
  labsAndDiagnostics: string[]; // 4-6 specific lab/diagnostic hallmarks with numbers
  ncjmmBlueprint: {
    recognizeCues: string;
    analyzeCues: string;
    prioritizeHypotheses: string;
    generateSolutions: string;
    takeAction: string;
    evaluateOutcomes: string;
  };
  pharmacologyAndAntidotes: string[];
  redFlagsAndComplications: string[];
  researchBodyMarkdown: string; // Rich markdown research dossier combining table + NCJMM steps + priorities
};

export type RawCaseSpec = {
  no: number;
  systemGroup: string;
  system: string;
  category: string;
  topic: string;
  title: string;
  difficulty: "moderate" | "difficult" | "advanced";
  summary: string;
  patient: {
    name: string;
    age: string;
    gender: string;
    setting: string;
    chiefComplaint: string;
    history: string;
    meds: string[];
    allergies: string;
    vitals: Record<string, string>;
  };
  vitalsTrend: [string, string, string, string][];
  labRows: [string, string, string, string][];
  labsAndDiagnostics: string[];
  nursesNote0800: string;
  hpNote: string;
  ordersText: string;
  nursesNote1015: string;
  progressNote1130: string;
  ncjmmBlueprint: {
    recognizeCues: string;
    analyzeCues: string;
    prioritizeHypotheses: string;
    generateSolutions: string;
    takeAction: string;
    evaluateOutcomes: string;
  };
  pharmacologyAndAntidotes: string[];
  redFlagsAndComplications: string[];
  q1Recognize: {
    abnormalCues: [string, string, string, string];
    normalCues: [string, string];
  };
  q2Analyze: {
    col1Label: string;
    col2Label: string;
    col3Label: string;
    rows: { text: string; col: "c1" | "c2" | "c3"; explanation: string }[];
  };
  q3Prioritize: {
    topRisk: string;
    distractorRisks: [string, string, string];
    evidence1: string;
    distractorEv1: [string, string];
    evidence2: string;
    distractorEv2: [string, string];
  };
  q4Solutions: {
    indicated: [string, string, string, string];
    contraindicated: [string, string];
  };
  q5Bowtie: {
    condition: string;
    distractorConditions: [string, string, string];
    actions: [string, string];
    distractorActions: [string, string, string];
    parameters: [string, string];
    distractorParameters: [string, string, string];
  };
  q6Evaluate: {
    effective: [string, string, string];
    ineffective: [string, string];
    unrelated: string;
  };
};

export const RAW_SPECS_01_15: RawCaseSpec[] = [
  /* ================================================================== */
  /* 1. RENAL / URINARY SYSTEM (Topics 1–5)                             */
  /* ================================================================== */
  {
    no: 1,
    systemGroup: "1. Renal / Urinary System",
    system: "Renal and Urinary",
    category: "Physiological Adaptation",
    topic: "Acute Kidney Injury (AKI)",
    title: "Case 01: Acute Kidney Injury (AKI) — Contrast & Hypoperfusion-Induced Oliguric Renal Failure",
    difficulty: "difficult",
    summary:
      "A 68-year-old man develops acute oliguria, rising serum creatinine, hyperkalemia, and pulmonary congestion 36 hours after emergency iodinated contrast CT and transient intraoperative hypotension.",
    patient: {
      name: "Arthur Pendelton",
      age: "68 years",
      gender: "Male",
      setting: "Surgical Step-Down Unit",
      chiefComplaint: "Decreased urine output, ankle swelling, and new shortness of breath when lying flat",
      history: "Hypertension, type 2 diabetes mellitus, emergency laparoscopic colectomy 36 hours ago following contrast CT abdomen",
      meds: ["Lisinopril 20 mg PO daily (held post-op)", "Metformin 1000 mg PO BID (held)", "Ketorolac 15 mg IV q6h PRN ordered post-op"],
      allergies: "Sulfa antibiotics (hives)",
      vitals: { Temperature: "37.1 °C (98.8 °F)", "Heart rate": "104/min", "Respiratory rate": "24/min", "Blood pressure": "162/94 mm Hg", SpO2: "91% on room air" },
    },
    vitalsTrend: [
      ["Heart rate", "104/min", "110/min, peaked T waves", "88/min, normal T waves"],
      ["Respiratory rate", "24/min", "28/min", "18/min"],
      ["Blood pressure", "162/94 mm Hg", "174/98 mm Hg", "138/82 mm Hg"],
      ["SpO2", "91% on room air", "89% on 2 L/min NC", "96% on 2 L/min NC"],
      ["Urine output (hourly)", "12 mL/hr", "10 mL/hr", "55 mL/hr"],
    ],
    labRows: [
      ["Serum Creatinine", "0.7–1.3 mg/dL", "2.9 mg/dL (H) [baseline 1.0]", "3.4 mg/dL (H)"],
      ["BUN", "10–20 mg/dL", "58 mg/dL (H)", "66 mg/dL (H)"],
      ["Serum Potassium", "3.5–5.0 mEq/L", "5.9 mEq/L (H)", "6.3 mEq/L (C)"],
      ["Serum Bicarbonate (HCO3)", "22–26 mEq/L", "17 mEq/L (L)", "15 mEq/L (L)"],
      ["Urine Sodium & Sediment", "FEna <1% prerenal", "FEna 2.6%; muddy brown granular casts", "Pending repeat"],
    ],
    labsAndDiagnostics: [
      "Serum creatinine surge from 1.0 to 3.4 mg/dL within 48 hours (KDIGO Stage 3 AKI)",
      "Oliguria with urine output < 0.3 mL/kg/hr (10–12 mL/hr) for > 12 hours",
      "Fractional excretion of sodium (FEna) > 2% (2.6%) with muddy brown granular casts indicating acute tubular necrosis (ATN)",
      "Hyperkalemia (K+ 6.3 mEq/L) with peaked T waves and high-anion-gap metabolic acidosis (HCO3 15 mEq/L)",
      "Daily weight gain of +2.4 kg in 24 hours with Bibasilar crackles and JVD",
    ],
    nursesNote0800:
      "Client reports feeling 'puffy and winded' since 0600. Foley catheter drained only 35 mL of dark amber urine over the past 3 hours (11.6 mL/hr). +2 pitting edema noted in bilateral lower extremities and sacrum. Jugular venous distention visible at 45 degrees. Auscultation reveals fine crackles halfway up bilateral lung fields. Daily weight increased by 2.4 kg since yesterday morning.",
    hpNote:
      "68-year-old male 36 hours post-colectomy. Received 150 mL IV iodinated contrast pre-op and experienced 25 minutes of MAP < 55 mm Hg intraoperatively; also received 3 doses of IV ketorolac yesterday. Currently in oliguric intrarenal AKI (ATN) with hypervolemia and electrolyte derangement.",
    ordersText:
      "1. Discontinue ketorolac and all nephrotoxic agents immediately. 2. Place on continuous 12-lead ECG telemetry. 3. Administer 10% calcium gluconate 10 mL IV slow push over 3–5 minutes for ECG changes. 4. Administer regular insulin 10 units IV with 50 mL of 50% dextrose (D50W) IV. 5. Administer furosemide 80 mg IV push once. 6. Strict fluid restriction of 1,000 mL/24 hr and hourly urine output monitoring.",
    nursesNote1015:
      "Telemetry alarm sounds: heart rate 110/min with tall, narrow peaked T waves and prolonged PR interval across precordial leads. Repeat stat potassium is 6.3 mEq/L, HCO3 15 mEq/L. Urine output over the past hour was 10 mL. Client sitting at 30 degrees complaining of worsening orthopnea, SpO2 89% on 2 L/min nasal cannula.",
    progressNote1130:
      "Following IV calcium gluconate, IV regular insulin + D50W, and IV furosemide 80 mg, telemetry shows resolution of peaked T waves and narrowing of PR interval. Repeat potassium is 4.9 mEq/L; point-of-care blood glucose is 62 mg/dL with mild diaphoresis. Urine output increased to 55 mL over the past hour, and SpO2 is 96% on 2 L/min NC with HOB elevated to 60 degrees.",
    ncjmmBlueprint: {
      recognizeCues: "Identify oliguria (10–12 mL/hr), +2.4 kg acute weight gain, bibasilar crackles, JVD, Cr 3.4 mg/dL, and K+ 6.3 mEq/L.",
      analyzeCues: "Distinguish intrarenal ATN (muddy brown casts, FEna > 2%) from prerenal azotemia and link ketorolac + contrast to tubular injury.",
      prioritizeHypotheses: "Prioritize lethal ventricular dysrhythmia from hyperkalemia and acute pulmonary edema from fluid retention.",
      generateSolutions: "Plan immediate discontinuation of NSAIDs (ketorolac), myocardial stabilization with IV calcium gluconate, intracellular K+ shift, and loop diuresis.",
      takeAction: "Administer IV calcium gluconate first for peaked T waves, give IV regular insulin + D50W, and elevate HOB while giving IV furosemide.",
      evaluateOutcomes: "Verify T-wave normalization, K+ reduction to 4.9 mEq/L, and diuresis to 55 mL/hr while catching post-insulin hypoglycemia (BG 62 mg/dL).",
    },
    pharmacologyAndAntidotes: [
      "10% Calcium Gluconate (10 mL IV over 3–5 min): Stabilizes cardiac myocyte threshold potential; does NOT lower serum K+.",
      "Regular Insulin 10 units IV + Dextrose 50% (50 mL IV): Drives potassium intracellularly via Na+/K+-ATPase pump within 15–30 minutes.",
      "Furosemide (40–80 mg IV push): Loop diuretic to offload pulmonary edema and promote kaliuresis in volume-overloaded AKI.",
      "Nephrotoxin Stewardship: Immediately stop NSAIDs (ketorolac), aminoglycosides, ACE inhibitors/ARBs, and avoid repeat iodinated contrast.",
    ],
    redFlagsAndComplications: [
      "Tall peaked T waves, widened QRS, or sine-wave pattern heralding ventricular fibrillation or asystole",
      "Refractory pulmonary edema and hypoxemia requiring urgent hemodialysis (AEIOU indications)",
      "Iatrogenic hypoglycemia 30–60 minutes after IV insulin + D50W therapy",
      "Uremic pericarditis (pericardial friction rub) or uremic encephalopathy",
    ],
    q1Recognize: {
      abnormalCues: [
        "Urine output of 35 mL over 3 hours (11.6 mL/hr) with dark amber color",
        "Weight gain of 2.4 kg in 24 hours with +2 pitting edema and JVD at 45°",
        "Fine crackles auscultated halfway up bilateral lung fields with SpO2 91% on room air",
        "Recent administration of IV iodinated contrast and postoperative IV ketorolac",
      ],
      normalCues: [
        "Oral temperature of 37.1 °C (98.8 °F)",
        "History of laparoscopic surgical incision intact without erythema",
      ],
    },
    q2Analyze: {
      col1Label: "Intrarenal tubular injury (ATN)",
      col2Label: "Life-threatening electrolyte/acid-base complication",
      col3Label: "Hypervolemic fluid overload",
      rows: [
        { text: "Muddy brown granular casts and FEna 2.6%", col: "c1", explanation: "Muddy brown casts and FEna > 2% are pathognomonic for intrarenal acute tubular necrosis (ATN) rather than simple prerenal dehydration." },
        { text: "Serum creatinine rise from 1.0 to 3.4 mg/dL post-contrast and ketorolac", col: "c1", explanation: "Reflects acute loss of glomerular filtration rate following ischemic, contrast, and NSAID-mediated tubular damage." },
        { text: "Serum potassium 6.3 mEq/L with tall peaked T waves", col: "c2", explanation: "Impaired distal tubular potassium excretion causes severe hyperkalemia that destabilizes cardiac conduction." },
        { text: "Serum bicarbonate 15 mEq/L", col: "c2", explanation: "Failure of the kidneys to excrete titratable acids and regenerate bicarbonate produces metabolic acidosis." },
        { text: "+2.4 kg daily weight gain with JVD and bibasilar crackles", col: "c3", explanation: "Oliguria with ongoing fluid intake expands intravascular volume, causing pulmonary venous congestion." },
      ],
    },
    q3Prioritize: {
      topRisk: "fatal cardiac dysrhythmia and acute decompensated pulmonary edema",
      distractorRisks: ["hypovolemic shock from osmotic diuresis", "nephrogenic diabetes insipidus", "post-renal bladder outlet rupture"],
      evidence1: "serum potassium of 6.3 mEq/L with tall peaked T waves on telemetry",
      distractorEv1: ["temperature of 37.1 °C (98.8 °F)", "history of sulfa allergy"],
      evidence2: "oliguria (10 mL/hr) accompanied by +2.4 kg weight gain and lung crackles",
      distractorEv2: ["held home dose of metformin", "intact abdominal surgical dressings"],
    },
    q4Solutions: {
      indicated: [
        "Discontinue the scheduled/PRN IV ketorolac order immediately and verify no other nephrotoxins are active.",
        "Prepare to administer 10% calcium gluconate IV slow push while monitoring continuous ECG.",
        "Administer IV regular insulin followed immediately by IV 50% dextrose as prescribed.",
        "Enforce strict fluid restriction (1,000 mL/24 hr), elevate the head of bed, and measure hourly urine output.",
      ],
      contraindicated: [
        "Infuse a rapid 1,000 mL bolus of lactated Ringer's solution to flush the renal tubules.",
        "Administer oral spironolactone 50 mg stat to increase urine output.",
      ],
    },
    q5Bowtie: {
      condition: "Oliguric Intrarenal AKI with Hyperkalemic Cardiotoxicity",
      distractorConditions: ["Prerenal Dehydration with Hypokalemia", "Postrenal Benign Prostatic Obstruction", "Syndrome of Inappropriate Antidiuretic Hormone (SIADH)"],
      actions: [
        "Administer 10% calcium gluconate 10 mL IV slowly over 3–5 minutes for peaked T waves",
        "Give regular insulin 10 units IV with D50W 50 mL IV and furosemide 80 mg IV push",
      ],
      distractorActions: [
        "Administer ketorolac 30 mg IV push for postoperative flank discomfort",
        "Infuse 0.9% sodium chloride at 250 mL/hr continuously",
        "Add potassium chloride 40 mEq/L to the maintenance IV bag",
      ],
      parameters: [
        "Continuous 12-lead ECG morphology (T-wave configuration and QRS duration)",
        "Serial serum potassium, blood glucose levels, and hourly urine output",
      ],
      distractorParameters: [
        "Serum amylase and lipase every 2 hours",
        "Pupillary light reflex and Babinski sign",
        "Fasting lipid panel and HbA1c",
      ],
    },
    q6Evaluate: {
      effective: [
        "Resolution of peaked T waves and normalization of PR interval on telemetry",
        "Decrease in serum potassium from 6.3 mEq/L to 4.9 mEq/L",
        "Increase in urine output from 10 mL/hr to 55 mL/hr with SpO2 improving to 96%",
      ],
      ineffective: [
        "Point-of-care blood glucose of 62 mg/dL accompanied by new diaphoresis",
        "Persistent metabolic acidosis with serum bicarbonate remaining at 15 mEq/L",
      ],
      unrelated: "History of sulfa antibiotic allergy documented on admission band",
    },
  },
  {
    no: 2,
    systemGroup: "1. Renal / Urinary System",
    system: "Renal and Urinary",
    category: "Physiological Adaptation",
    topic: "Chronic Kidney Disease (CKD)",
    title: "Case 02: Chronic Kidney Disease (CKD Stage 5 / ESRD) — Uremic Pericarditis, Anemia, and AV Fistula Protection",
    difficulty: "difficult",
    summary:
      "A 62-year-old woman with Stage 5 CKD who missed two consecutive hemodialysis sessions presents with uremic frost, a scratchy pericardial friction rub, hyperphosphatemia/hypocalcemia, and a functioning left forearm AV fistula.",
    patient: {
      name: "Dolores Vance",
      age: "62 years",
      gender: "Female",
      setting: "Inpatient Renal Telemetry Unit",
      chiefComplaint: "Chest ache that improves when leaning forward, metallic taste, generalized itching, and severe fatigue",
      history: "Stage 5 CKD (ESRD) secondary to diabetic nephropathy; thrice-weekly hemodialysis via left radiocephalic AV fistula (missed last 2 sessions due to transportation loss)",
      meds: ["Epoetin alfa 10,000 units IV at dialysis", "Sevelamer carbonate 800 mg PO TID with meals", "Calcitriol 0.25 mcg PO daily"],
      allergies: "No known drug allergies",
      vitals: { Temperature: "37.3 °C (99.1 °F)", "Heart rate": "98/min", "Respiratory rate": "22/min", "Blood pressure": "178/102 mm Hg (right arm)", SpO2: "93% on room air" },
    },
    vitalsTrend: [
      ["Blood pressure (Right arm)", "178/102 mm Hg", "92/60 mm Hg (pulsus paradoxus 16 mm Hg)", "134/78 mm Hg"],
      ["Heart rate", "98/min", "118/min, muffled heart sounds", "84/min, clear heart sounds"],
      ["Respiratory rate", "22/min", "26/min", "16/min"],
      ["SpO2", "93% on room air", "91% on 2 L/min NC", "97% on room air"],
      ["Left AV fistula assessment", "Thrill & bruit present", "Thrill & bruit present", "Thrill & bruit strong, intact"],
    ],
    labRows: [
      ["BUN / Creatinine", "10–20 / 0.6–1.1 mg/dL", "114 mg/dL (C) / 9.8 mg/dL (C)", "48 mg/dL (H) / 4.2 mg/dL (H) post-HD"],
      ["eGFR", "> 60 mL/min/1.73m²", "6 mL/min/1.73m² (C)", "14 mL/min/1.73m² post-HD"],
      ["Potassium", "3.5–5.0 mEq/L", "5.8 mEq/L (H)", "4.3 mEq/L"],
      ["Calcium / Phosphorus", "8.5–10.2 / 2.5–4.5 mg/dL", "7.4 mg/dL (L) / 7.6 mg/dL (H)", "8.4 mg/dL / 4.8 mg/dL"],
      ["Hemoglobin / Platelets", "12–16 g/dL / 150–400k", "8.2 g/dL (L) / 185,000 (qualitative uremic dysfunction)", "8.9 g/dL"],
    ],
    labsAndDiagnostics: [
      "eGFR 6 mL/min/1.73m², BUN 114 mg/dL, Creatinine 9.8 mg/dL indicating severe uremia (Stage 5 ESRD)",
      "Precordial scratchy leathery pericardial friction rub best heard at left lower sternal border leaning forward (uremic pericarditis)",
      "Renal osteodystrophy profile: Hyperphosphatemia (7.6 mg/dL) with reciprocal hypocalcemia (7.4 mg/dL) and positive Chvostek sign",
      "Normocytic anemia of CKD (Hgb 8.2 g/dL) due to deficient renal erythropoietin production",
      "Uremic platelet dysfunction causing prolonged mucosal oozing despite normal platelet count (185,000/µL)",
    ],
    nursesNote0800:
      "Client admitted after missing 2 hemodialysis treatments. Reports retrosternal chest pain (6/10) that worsens when lying supine and eases when sitting upright and leaning forward. Fine white crystalline powder noted on facial skin (uremic frost) with excoriations from pruritus. Scratchy, triphasic leathery friction rub auscultated at the left lower sternal border. Palpable thrill and audible bruit verified over left forearm AV fistula; 'Limb Alert: No BP/IV/Venipuncture' band placed on left arm.",
    hpNote:
      "62-year-old female with ESRD on chronic hemodialysis. Presents with classic uremic syndrome including uremic pericarditis, fluid overload, hyperphosphatemia, hypocalcemia (positive Chvostek twitch), and anemia. Urgent heparin-free hemodialysis is indicated.",
    ordersText:
      "1. Urgent inpatient hemodialysis (heparin-free protocol to prevent hemorrhagic pericardial effusion). 2. Strictly protect left upper extremity AV fistula: no blood pressures, IV lines, or phlebotomy; palpate thrill and auscultate bruit q4h. 3. Sevelamer carbonate 800 mg PO TID with meals. 4. Hold antihypertensives prior to hemodialysis. 5. Monitor for cardiac tamponade (Beck triad and pulsus paradoxus). 6. Administer epoetin alfa 10,000 units IV post-dialysis if BP < 160/90 mm Hg.",
    nursesNote1015:
      "Prior to transport to dialysis, client suddenly becomes dyspneic and lightheaded. Right-arm BP drops from 178/102 to 92/60 mm Hg with a narrowed pulse pressure and pulsus paradoxus of 16 mm Hg. Jugular veins are markedly distended, and the previously loud pericardial friction rub is now absent with distant, muffled heart sounds.",
    progressNote1130:
      "Emergent bedside echocardiography-guided pericardiocentesis drained 320 mL of serosanguinous fluid, followed by heparin-free hemodialysis removing 2.2 L of ultrafiltrate. Right-arm BP is now 134/78 mm Hg, HR 84/min with clear heart sounds. Left forearm AV fistula has a strong thrill and bruit. Client asks if she can take her sevelamer 2 hours after eating dinner instead of with her meal.",
    ncjmmBlueprint: {
      recognizeCues: "Identify pericardial friction rub relieved by leaning forward, BUN 114 mg/dL, uremic frost, Ca 7.4 / Phos 7.6 mg/dL, and left forearm AV fistula.",
      analyzeCues: "Connect missed dialysis to uremic pericarditis, reciprocal hypocalcemia from hyperphosphatemia, and risk of hemorrhagic cardiac tamponade.",
      prioritizeHypotheses: "Prioritize progression of uremic pericarditis into acute cardiac tamponade (Beck triad: hypotension, JVD, muffled heart sounds).",
      generateSolutions: "Plan urgent heparin-free hemodialysis, strict AV fistula limb precautions, phosphate binders WITH meals, and holding pre-HD antihypertensives.",
      takeAction: "Recognize disappearing friction rub + Beck triad as cardiac tamponade, notify provider for urgent pericardiocentesis, and ensure heparin-free HD.",
      evaluateOutcomes: "Confirm hemodynamic restoration after pericardiocentesis and HD while correcting the client's misunderstanding about taking sevelamer with meals.",
    },
    pharmacologyAndAntidotes: [
      "Sevelamer carbonate / Calcium acetate: Phosphate binders MUST be administered WITH meals to bind dietary phosphorus in the GI tract.",
      "Epoetin alfa (EPO): Stimulates bone marrow erythropoiesis; target Hgb 10–11.5 g/dL (black-box warning: Hgb > 11.5–12 increases stroke/MI/thrombosis risk; monitor BP).",
      "Heparin-Free Hemodialysis: Mandatory in uremic pericarditis because systemic anticoagulation can precipitate fatal hemorrhagic cardiac tamponade.",
      "Pre-Dialysis Medication Hold: Hold antihypertensives ( prevent intradialytic hypotension) and dialyzable water-soluble antibiotics before HD.",
    ],
    redFlagsAndComplications: [
      "Disappearance of a pericardial friction rub accompanied by hypotension, JVD, and muffled heart sounds (Beck triad of cardiac tamponade)",
      "Loss of thrill or bruit over an AV fistula (thrombosis) or pale, cold, painful fingers distal to the fistula (arterial steal syndrome)",
      "Uncontrolled hypertension or rapid hemoglobin rise (> 1 g/dL in 2 weeks) on epoetin alfa",
      "Uremic bleeding due to qualitative platelet dysfunction (treated with dialysis or desmopressin/DDAVP)",
    ],
    q1Recognize: {
      abnormalCues: [
        "Scratchy leathery pericardial friction rub at left lower sternal border relieved by leaning forward",
        "BUN 114 mg/dL and serum creatinine 9.8 mg/dL with uremic frost on facial skin",
        "Serum phosphorus 7.6 mg/dL and serum calcium 7.4 mg/dL with positive Chvostek sign",
        "Missed two consecutive hemodialysis sessions with BP 178/102 mm Hg",
      ],
      normalCues: [
        "Palpable thrill and audible bruit over the left forearm radiocephalic AV fistula",
        "Blood pressure obtained on the right upper extremity while left arm wears a Limb Alert band",
      ],
    },
    q2Analyze: {
      col1Label: "Uremic toxin accumulation",
      col2Label: "CKD-mineral and bone disorder (CKD-MBD)",
      col3Label: "Erythropoietin deficiency",
      rows: [
        { text: "Precordial friction rub and chest pain relieved by leaning forward", col: "c1", explanation: "Accumulated uremic toxins irritate the visceral and parietal pericardium, causing uremic pericarditis." },
        { text: "Uremic frost on skin, metallic taste (dysgeusia), and qualitative platelet oozing", col: "c1", explanation: "Extreme azotemia (BUN > 100 mg/dL) causes urea crystallization in sweat and impairs platelet aggregation." },
        { text: "Serum phosphorus 7.6 mg/dL and serum calcium 7.4 mg/dL", col: "c2", explanation: "Failed renal phosphate excretion and impaired 1,25-dihydroxyvitamin D activation cause hyperphosphatemia and hypocalcemia." },
        { text: "Positive Chvostek facial twitch on percussion", col: "c2", explanation: "Neuromuscular excitability secondary to hypocalcemia from CKD mineral-bone disorder." },
        { text: "Normocytic hemoglobin of 8.2 g/dL", col: "c3", explanation: "Fibrotic renal parenchyma produces insufficient erythropoietin to stimulate red blood cell production." },
      ],
    },
    q3Prioritize: {
      topRisk: "acute cardiac tamponade from hemorrhagic uremic pericardial effusion",
      distractorRisks: ["polyuric hypovolemic shock", "hypercalcemic parathyroid crisis", "right-arm AV fistula thrombosis"],
      evidence1: "Right-arm BP drop to 92/60 mm Hg with pulsus paradoxus of 16 mm Hg",
      distractorEv1: ["oral temperature of 37.3 °C (99.1 °F)", "intact thrill and bruit in left forearm"],
      evidence2: "marked jugular venous distention with loss of the friction rub and muffled heart sounds",
      distractorEv2: ["platelet count of 185,000/µL", "scheduled sevelamer carbonate order"],
    },
    q4Solutions: {
      indicated: [
        "Coordinate urgent heparin-free hemodialysis and prepare for emergent bedside pericardiocentesis.",
        "Prohibit blood pressures, venipunctures, and IV insertions in the left arm and verify thrill/bruit every 4 hours.",
        "Administer sevelamer carbonate strictly with meals to bind dietary phosphorus in the gut.",
        "Hold routine antihypertensive medications prior to the hemodialysis session.",
      ],
      contraindicated: [
        "Administer a full intravenous heparin bolus at the start of hemodialysis to keep the circuit patent.",
        "Titrate epoetin alfa to rapidly raise the client's hemoglobin above 13.5 g/dL.",
      ],
    },
    q5Bowtie: {
      condition: "Uremic Pericarditis Complicated by Acute Cardiac Tamponade",
      distractorConditions: ["Nephrotic Syndrome with Pulmonary Embolism", "AV Fistula Arterial Steal Syndrome", "Acute Pyelonephritis with Urosepsis"],
      actions: [
        "Prepare client for emergent pericardiocentesis and initiate heparin-free hemodialysis",
        "Maintain strict left-arm AV fistula precautions and hold antihypertensive drugs",
      ],
      distractorActions: [
        "Administer high-dose IV unfractionated heparin infusion",
        "Inflate a blood pressure cuff on the left forearm to check collateral flow",
        "Administer sevelamer on an empty stomach 2 hours after meals",
      ],
      parameters: [
        "Blood pressure, pulse pressure, pulsus paradoxus, and heart sound clarity (Beck triad)",
        "Left forearm AV fistula thrill, bruit, and distal capillary refill",
      ],
      distractorParameters: [
        "Urine ketonuria and serum carcinoembryonic antigen (CEA)",
        "Fasting serum cholesterol and triglycerides",
        "Gastric residual volume every 4 hours",
      ],
    },
    q6Evaluate: {
      effective: [
        "Right-arm blood pressure restored to 134/78 mm Hg with clear, unmuffled heart sounds",
        "Reduction of BUN from 114 to 48 mg/dL and potassium from 5.8 to 4.3 mEq/L post-dialysis",
        "Strong palpable thrill and audible bruit preserved over the left forearm AV fistula",
      ],
      ineffective: [
        "Client statement that she plans to take sevelamer 2 hours after dinner rather than with meals",
        "Persistent anemia with hemoglobin at 8.9 g/dL requiring ongoing erythropoietin therapy",
      ],
      unrelated: "No known drug allergies noted in the electronic medical record",
    },
  },
  {
    no: 3,
    systemGroup: "1. Renal / Urinary System",
    system: "Renal and Urinary",
    category: "Physiological Adaptation",
    topic: "Acute Glomerulonephritis",
    title: "Case 03: Acute Post-Streptococcal Glomerulonephritis (APSGN) — Nephritic Syndrome & Hypertensive Encephalopathy",
    difficulty: "moderate",
    summary:
      "A 14-year-old adolescent presents 2 weeks after an untreated streptococcal pharyngitis with cola-colored hematuria, periorbital edema, severe hypertension, elevated ASO titers, and acute headache with visual blurring.",
    patient: {
      name: "Lucas Bennett",
      age: "14 years",
      gender: "Male",
      setting: "Pediatric Acute Care Unit",
      chiefComplaint: "Puffy eyes in the morning, dark tea-colored urine, and a pounding frontal headache",
      history: "Previously healthy; had a severe sore throat and fever 16 days ago that resolved without antibiotics",
      meds: ["None at home"],
      allergies: "No known allergies",
      vitals: { Temperature: "37.2 °C (99.0 °F)", "Heart rate": "86/min", "Respiratory rate": "20/min", "Blood pressure": "168/108 mm Hg", SpO2: "98% on room air" },
    },
    vitalsTrend: [
      ["Blood pressure", "168/108 mm Hg", "182/116 mm Hg", "132/84 mm Hg"],
      ["Heart rate", "86/min", "78/min", "82/min"],
      ["Respiratory rate", "20/min", "22/min", "18/min"],
      ["Urine color & output", "Cola-colored, 20 mL/hr", "Smoky brown, 18 mL/hr", "Light amber, 48 mL/hr"],
      ["Neurological status", "Mild frontal headache", "Severe headache, blurred vision, photophobia", "Alert, headache 1/10, clear vision"],
    ],
    labRows: [
      ["Urinalysis", "Negative blood/protein", "+3 hematuria, +2 proteinuria, dysmorphic RBCs & RBC casts", "+1 hematuria, trace protein"],
      ["Antistreptolysin O (ASO) Titer", "< 200 IU/mL", "640 IU/mL (H)", "620 IU/mL (H)"],
      ["Serum Complement C3", "80–160 mg/dL", "34 mg/dL (L)", "42 mg/dL (L)"],
      ["BUN / Serum Creatinine", "7–18 / 0.5–1.0 mg/dL", "38 mg/dL (H) / 1.7 mg/dL (H)", "24 mg/dL (H) / 1.2 mg/dL (H)"],
      ["Serum Sodium / Potassium", "135–145 / 3.5–5.0 mEq/L", "133 mEq/L / 5.2 mEq/L (H)", "137 mEq/L / 4.5 mEq/L"],
    ],
    labsAndDiagnostics: [
      "Urinalysis showing cola/tea-colored urine with dysmorphic RBCs, red blood cell (RBC) casts, and moderate (+2) proteinuria",
      "Elevated Antistreptolysin O (ASO) titer (640 IU/mL) confirming recent Group A beta-hemolytic streptococcal infection",
      "Depressed serum C3 complement level (34 mg/dL) consumed by immune-complex deposition in the glomerular basement membrane",
      "Severe acute hypertension (168/108 to 182/116 mm Hg) with periorbital edema worse in the morning",
      "Azotemia (BUN 38 mg/dL, Creatinine 1.7 mg/dL) with oliguria",
    ],
    nursesNote0800:
      "14-year-old male admitted with bilateral periorbital edema most prominent upon awakening and dark smoky 'cola-colored' urine. Mother states he recovered from a bad sore throat 2 weeks ago without seeing a provider. BP is 168/108 mm Hg. Trace pretibial edema noted. Lungs have mild bibasilar crackles. Client reports a dull frontal headache (4/10).",
    hpNote:
      "Adolescent with Acute Post-Streptococcal Glomerulonephritis (APSGN), a type III immune-complex hypersensitivity reaction causing glomerular inflammation, sodium/water retention, and nephritic sediment (RBC casts).",
    ordersText:
      "1. Strict bed rest and seizure precautions during acute hypertensive phase. 2. Furosemide 40 mg IV push now. 3. Hydralazine 10 mg IV slow push PRN for BP > 160/100 mm Hg. 4. Penicillin V 500 mg PO BID for 10 days to eradicate residual nephritogenic streptococci. 5. Sodium-restricted (< 2 g/day) and fluid-restricted diet (insensible losses + previous day's urine output). 6. Daily morning weights and strict I&O.",
    nursesNote1015:
      "Client calls out that his headache is now 9/10 and his vision is blurry with spots. BP has climbed to 182/116 mm Hg, HR 78/min. Brisk 3+ deep tendon reflexes noted bilaterally. Urine remains smoky brown at 18 mL over the past hour.",
    progressNote1130:
      "Following IV furosemide 40 mg and IV hydralazine 10 mg, seizure precautions were reinforced with padded side rails and dimmed room lighting. At 1130, BP has decreased to 132/84 mm Hg, urine output increased to 48 mL over the past hour (light amber), and the client reports his headache is 1/10 with normal vision. Mother asks if she should encourage him to drink 3 liters of water today to 'flush out the strep.'",
    ncjmmBlueprint: {
      recognizeCues: "Identify periorbital morning edema, cola-colored urine, RBC casts, BP 168/108 mm Hg, ASO 640 IU/mL, and low C3 (34 mg/dL) 2 weeks post-pharyngitis.",
      analyzeCues: "Differentiate nephritic syndrome (RBC casts, moderate proteinuria, HTN) from nephrotic syndrome (massive proteinuria >3.5 g, hypoalbuminemia).",
      prioritizeHypotheses: "Prioritize hypertensive encephalopathy and seizures as BP reaches 182/116 mm Hg with severe headache and visual blurring.",
      generateSolutions: "Implement seizure precautions, administer IV loop diuretic (furosemide) and IV vasodilator (hydralazine), and restrict sodium and fluids.",
      takeAction: "Administer IV hydralazine and furosemide immediately for hypertensive encephalopathy while maintaining bed rest and seizure safety.",
      evaluateOutcomes: "Confirm BP reduction to 132/84 mm Hg and resolution of visual blurring while teaching the mother why fluid restriction—not high fluid intake—is required.",
    },
    pharmacologyAndAntidotes: [
      "Furosemide (IV loop diuretic): First-line agent to treat sodium/water retention, reduce plasma volume, and lower blood pressure in APSGN.",
      "Hydralazine or Labetalol / Nifedipine: Direct antihypertensives to prevent hypertensive encephalopathy and seizures.",
      "Penicillin V (or erythromycin if allergic): Eliminates residual Group A streptococci from the pharynx and prevents transmission to contacts.",
      "Dietary Stewardship: Restrict sodium and fluids during oliguria; restrict protein only if severe azotemia/elevated BUN develops.",
    ],
    redFlagsAndComplications: [
      "Hypertensive encephalopathy (severe headache, blurred vision, confusion, hyperreflexia, generalized tonic-clonic seizures)",
      "Acute decompensated heart failure and pulmonary edema from volume overload",
      "Progression to rapidly progressive (crescentic) glomerulonephritis with anuria",
      "Hyperkalemia during the acute oliguric phase",
    ],
    q1Recognize: {
      abnormalCues: [
        "Cola-colored urine with red blood cell (RBC) casts and dysmorphic RBCs",
        "Blood pressure of 168/108 mm Hg with bilateral morning periorbital edema",
        "Elevated ASO titer (640 IU/mL) and decreased serum C3 complement (34 mg/dL)",
        "History of untreated severe pharyngitis 16 days prior to admission",
      ],
      normalCues: [
        "Oral temperature of 37.2 °C (99.0 °F)",
        "Oxygen saturation of 98% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Immune-complex glomerular injury",
      col2Label: "Sodium/water retention & hypertensive crisis",
      col3Label: "Impaired nitrogenous waste clearance",
      rows: [
        { text: "ASO titer 640 IU/mL and depressed C3 complement of 34 mg/dL", col: "c1", explanation: "Antigen-antibody complexes from Group A strep deposit in the glomeruli and consume complement C3." },
        { text: "Cola-colored urine containing RBC casts and +2 proteinuria", col: "c1", explanation: "Glomerular capillary wall inflammation lets red cells leak into the tubules, where they mold into RBC casts." },
        { text: "BP 182/116 mm Hg with 9/10 headache and blurred vision", col: "c2", explanation: "Severe volume-mediated hypertension exceeds cerebral autoregulation, causing hypertensive encephalopathy." },
        { text: "Periorbital edema prominent in the morning with oliguria (18–20 mL/hr)", col: "c2", explanation: "Reduced GFR causes avid renal sodium and water retention that settles in low-tissue-turgor periorbital spaces overnight." },
        { text: "BUN 38 mg/dL and serum creatinine 1.7 mg/dL", col: "c3", explanation: "Decreased glomerular filtration impairs clearance of urea and creatinine." },
      ],
    },
    q3Prioritize: {
      topRisk: "hypertensive encephalopathy and generalized tonic-clonic seizures",
      distractorRisks: ["hypovolemic shock from massive polyuria", "thromboembolism from massive nephrotic hypoalbuminemia", "septic shock from urinary catheterization"],
      evidence1: "blood pressure surging to 182/116 mm Hg with 3+ hyperreflexia",
      distractorEv1: ["temperature of 37.2 °C (99.0 °F)", "heart rate of 78/min"],
      evidence2: "acute escalation of headache to 9/10 accompanied by blurred vision and photophobia",
      distractorEv2: ["prescription for oral penicillin V", "trace pretibial edema"],
    },
    q4Solutions: {
      indicated: [
        "Administer prescribed IV furosemide and IV hydralazine immediately and recheck BP in 15–30 minutes.",
        "Institute seizure precautions (padded side rails, suction/oxygen at bedside, low-stimulation environment).",
        "Enforce sodium restriction (< 2 g/day) and fluid restriction matched to insensible losses plus urine output.",
        "Perform daily morning weights on the same scale using the same clothing.",
      ],
      contraindicated: [
        "Encourage the client to drink 3,000 mL of oral fluids daily to flush the kidneys.",
        "Administer a high-sodium, high-potassium diet to replace urinary electrolyte losses.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Post-Streptococcal Glomerulonephritis with Hypertensive Encephalopathy",
      distractorConditions: ["Minimal Change Nephrotic Syndrome", "Uncomplicated Lower Cystitis", "Nephrolithiasis with Renal Colic"],
      actions: [
        "Administer IV furosemide 40 mg and IV hydralazine 10 mg as ordered",
        "Implement seizure precautions and enforce strict sodium and fluid restrictions",
      ],
      distractorActions: [
        "Infuse 25% intravenous albumin followed by 2 L normal saline bolus",
        "Encourage ambulation in the hallway and unrestricted water intake",
        "Hold all diuretics and antihypertensives until C3 complement normalizes",
      ],
      parameters: [
        "Blood pressure trends and neurological status (headache severity, vision, seizure activity)",
        "Daily weights, strict intake/output, and urine color/sediment",
      ],
      distractorParameters: [
        "Serum troponin and creatine kinase-MB every 2 hours",
        "Stool guaiac and abdominal girth",
        "Peak expiratory flow rate (PEFR)",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure decreased from 182/116 mm Hg to 132/84 mm Hg",
        "Headache reduced to 1/10 with complete resolution of blurred vision",
        "Urine output increased to 48 mL/hr with color clearing from smoky brown to light amber",
      ],
      ineffective: [
        "Mother's plan to encourage 3 liters of water today (requires immediate education on fluid restriction)",
        "Serum creatinine still mildly elevated at 1.2 mg/dL requiring continued monitoring",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },
  {
    no: 4,
    systemGroup: "1. Renal / Urinary System",
    system: "Renal and Urinary",
    category: "Reduction of Risk Potential",
    topic: "Urinary Tract Infection (UTI)",
    title: "Case 04: Complicated Urinary Tract Infection (UTI) & Acute Pyelonephritis in an Older Adult",
    difficulty: "moderate",
    summary:
      "An 81-year-old woman presents with acute confusion (delirium), fever, right costovertebral angle (CVA) tenderness, positive leukocyte esterase/nitrites, and WBC casts progressing toward early urosepsis.",
    patient: {
      name: "Evelyn Harper",
      age: "81 years",
      gender: "Female",
      setting: "Emergency Department to Medical Unit",
      chiefComplaint: "Sudden confusion, new urinary incontinence, chills, and right flank pain",
      history: "Hypertension, mild osteoarthritis; baseline alert and oriented ×4, lives independently",
      meds: ["Hydrochlorothiazide 12.5 mg PO daily", "Acetaminophen 500 mg PO PRN"],
      allergies: "Fluoroquinolones (tendonitis)",
      vitals: { Temperature: "38.9 °C (102.0 °F)", "Heart rate": "112/min", "Respiratory rate": "22/min", "Blood pressure": "104/62 mm Hg", SpO2: "95% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "38.9 °C (102.0 °F)", "39.3 °C (102.7 °F)", "37.6 °C (99.7 °F)"],
      ["Heart rate", "112/min", "122/min", "88/min"],
      ["Blood pressure", "104/62 mm Hg", "92/54 mm Hg (MAP 67)", "118/72 mm Hg"],
      ["Respiratory rate", "22/min", "24/min", "18/min"],
      ["Mental status", "Oriented ×1 (person only), restless", "Disoriented, attempting to climb out of bed", "Alert and oriented ×4"],
    ],
    labRows: [
      ["Urinalysis", "Negative", "Cloudy, foul-smelling; Nitrites (+), Leukocyte Esterase (3+), >100 WBC/hpf, WBC casts", "Clearing"],
      ["WBC Count", "4.5–11.0 × 10³/µL", "16.8 × 10³/µL (H) with 14% bands", "11.9 × 10³/µL (H)"],
      ["Serum Lactate", "0.5–2.0 mmol/L", "2.6 mmol/L (H)", "1.3 mmol/L"],
      ["Urine & Blood Cultures", "No growth", "Collected prior to antibiotics (>100,000 CFU/mL E. coli prelim)", "Final sensitivities pending"],
      ["Serum Creatinine", "0.6–1.1 mg/dL", "1.3 mg/dL (H)", "0.9 mg/dL"],
    ],
    labsAndDiagnostics: [
      "Older adult hallmark presentation: Acute-onset confusion/delirium and new incontinence rather than classic dysuria alone",
      "Urinalysis positive for nitrites (Gram-negative bacteria like E. coli), leukocyte esterase, pyuria (>100 WBC/hpf), and WBC casts",
      "White blood cell (WBC) casts on microscopy: Pathognomonic distinction proving upper-tract pyelonephritis vs. lower cystitis",
      "Costovertebral angle (CVA) percussion tenderness with high fever (39.3 °C) and leukocytosis with left shift (14% bands)",
      "Sequence rule: Obtain clean-catch or straight-cath urine culture and blood cultures BEFORE administering the first antibiotic dose",
    ],
    nursesNote0800:
      "81-year-old female brought in by daughter after being found confused, trying to put her shoes in the refrigerator, and incontinent of foul-smelling cloudy urine. At baseline she is alert, oriented ×4, and drives her own car. Currently oriented to person only, febrile at 38.9 °C, HR 112/min, BP 104/62 mm Hg. Marked wincing upon gentle percussion over the right costovertebral angle (CVA). Mucous membranes dry.",
    hpNote:
      "Older adult with acute complicated UTI / right pyelonephritis and acute hypoactive/hyperactive delirium. Urine microscopy reveals WBC casts confirming renal parenchymal involvement.",
    ordersText:
      "1. Obtain clean-catch (or in-and-out straight catheter) urine culture and 2 sets of blood cultures STAT prior to antibiotics. 2. Ceftriaxone 1 g IV every 24 hours (start immediately after cultures collected). 3. 0.9% Sodium chloride 1,000 mL IV bolus over 1 hour, then 100 mL/hr. 4. Phenazopyridine 200 mg PO TID for 2 days for dysuria. 5. Fall precautions with bed alarm and sitter as needed. 6. Avoid indwelling Foley catheter placement.",
    nursesNote1015:
      "Before cultures and fluids are started, client's temperature spikes to 39.3 °C (102.7 °F), HR 122/min, BP 92/54 mm Hg, and lactate returns at 2.6 mmol/L. She is agitated and trying to climb over the side rails to go to the bathroom.",
    progressNote1130:
      "Urine and blood cultures were collected first, followed within 15 minutes by IV ceftriaxone 1 g and 1,000 mL 0.9% NaCl bolus. At 1130, BP is 118/72 mm Hg, HR 88/min, T 37.6 °C, lactate 1.3 mmol/L, and the client is now alert and oriented ×4. After taking her first dose of phenazopyridine, she calls the nurse in alarm because her urine in the commode hat is bright reddish-orange.",
    ncjmmBlueprint: {
      recognizeCues: "Identify acute-onset delirium in an 81-year-old, right CVA tenderness, fever 38.9 °C, positive nitrites/leukocyte esterase, and WBC casts.",
      analyzeCues: "Recognize that WBC casts + CVA tenderness + fever confirm upper-tract pyelonephritis and that acute confusion is the cardinal UTI sign in older adults.",
      prioritizeHypotheses: "Prioritize progression to urosepsis and fall injury from acute delirium as BP drops to 92/54 mm Hg and lactate rises to 2.6 mmol/L.",
      generateSolutions: "Plan specimen collection (urine & blood cultures) BEFORE antibiotics, rapid crystalloid resuscitation, IV ceftriaxone, and fall safety without an indwelling Foley.",
      takeAction: "Obtain urine and blood cultures immediately, start the 1,000 mL 0.9% NaCl bolus and IV ceftriaxone, and ensure bedside safety.",
      evaluateOutcomes: "Verify return to baseline orientation ×4 and normotension while teaching the client that reddish-orange urine is an expected, harmless effect of phenazopyridine.",
    },
    pharmacologyAndAntidotes: [
      "Ceftriaxone (3rd-gen cephalosporin): Empiric parenteral therapy for pyelonephritis (safe alternative given client's fluoroquinolone tendonitis allergy).",
      "Phenazopyridine (Pyridium): Urinary tract analgesic (NOT an antibiotic); turns urine/tears bright orange-red (stains contact lenses/underwear); limit to 2 days.",
      "Nitrofurantoin (Macrobid) Caveat: Used only for uncomplicated lower cystitis; contraindicated if CrCl < 30–60 mL/min or in systemic pyelonephritis (does not reach renal tissue levels).",
      "Fluoroquinolones (Ciprofloxacin): Black-box warning for tendon rupture (especially in older adults > 60 or on steroids) and worsening delirium.",
    ],
    redFlagsAndComplications: [
      "Urosepsis and septic shock (hypotension, tachycardia, lactate > 2 mmol/L, rigors)",
      "Falls and hip fractures precipitated by UTI-induced acute delirium and urinary urgency in older adults",
      "Mistaking phenazopyridine orange urine for gross hematuria, or taking phenazopyridine in place of the antibiotic",
      "Indwelling Foley catheter insertion worsening CAUTI risk when an in-and-out specimen or commode suffices",
    ],
    q1Recognize: {
      abnormalCues: [
        "Acute change from alert/oriented ×4 at baseline to disoriented (oriented ×1) with new incontinence",
        "Right costovertebral angle (CVA) tenderness with fever of 38.9 °C (102.0 °F)",
        "Urinalysis positive for nitrites, 3+ leukocyte esterase, >100 WBC/hpf, and WBC casts",
        "WBC count 16.8 × 10³/µL with 14% immature bands and lactate 2.6 mmol/L",
      ],
      normalCues: [
        "Baseline history of living independently and driving her own car",
        "Pulse oximetry reading of 95% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Upper-tract renal parenchymal infection (pyelonephritis)",
      col2Label: "Older-adult systemic & septic response",
      col3Label: "Lower-tract bacteriuria marker",
      rows: [
        { text: "White blood cell (WBC) casts on urine microscopy", col: "c1", explanation: "WBC casts form exclusively inside the renal tubules and definitively distinguish upper-tract pyelonephritis from lower cystitis." },
        { text: "Right costovertebral angle (CVA) percussion pain and fever 39.3 °C", col: "c1", explanation: "Inflammation and edema of the renal capsule cause CVA tenderness and systemic pyrexia." },
        { text: "Sudden onset of confusion/delirium in a previously oriented 81-year-old", col: "c2", explanation: "In older adults, acute delirium is frequently the earliest and most prominent manifestation of a UTI." },
        { text: "BP 92/54 mm Hg, HR 122/min, and serum lactate 2.6 mmol/L", col: "c2", explanation: "Indicates systemic inflammatory vasodilation and tissue hypoperfusion characteristic of early urosepsis." },
        { text: "Positive urinary nitrites", col: "c3", explanation: "Gram-negative Enterobacterales (such as E. coli) reduce dietary urinary nitrates into nitrites in the bladder." },
      ],
    },
    q3Prioritize: {
      topRisk: "progression to uroseptic shock and fall-related injury from acute delirium",
      distractorRisks: ["irreversible Alzheimer dementia", "chronic stress urinary incontinence", "tendon rupture from ceftriaxone"],
      evidence1: "blood pressure dropping to 92/54 mm Hg with HR 122/min and lactate 2.6 mmol/L",
      distractorEv1: ["history of mild osteoarthritis", "home use of acetaminophen PRN"],
      evidence2: "acute disorientation with the client attempting to climb over the bed rails",
      distractorEv2: ["documented allergy to fluoroquinolones", "SpO2 of 95% on room air"],
    },
    q4Solutions: {
      indicated: [
        "Obtain the urine culture and two sets of blood cultures BEFORE administering the first dose of IV ceftriaxone.",
        "Infuse the prescribed 1,000 mL 0.9% sodium chloride IV bolus rapidly and monitor blood pressure response.",
        "Implement high-risk fall precautions, assist with toileting, and avoid placing an indwelling Foley catheter.",
        "Educate the client that phenazopyridine is a short-term urinary analgesic that will turn urine bright orange-red.",
      ],
      contraindicated: [
        "Administer IV ceftriaxone immediately and wait 4 hours before collecting the urine culture specimen.",
        "Request an order to switch ceftriaxone to oral ciprofloxacin due to the client's age.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Pyelonephritis with Delirium and Early Urosepsis",
      distractorConditions: ["Uncomplicated Stress Incontinence", "Chronic Interstitial Cystitis", "Nephrotic Syndrome"],
      actions: [
        "Collect urine and blood cultures first, then immediately administer IV ceftriaxone and 0.9% NaCl bolus",
        "Institute fall precautions for acute delirium and teach that phenazopyridine turns urine orange-red",
      ],
      distractorActions: [
        "Insert a permanent indwelling Foley catheter to prevent incontinence",
        "Administer ciprofloxacin 400 mg IV push stat",
        "Apply physical four-point leather restraints for confusion",
      ],
      parameters: [
        "Level of orientation (resolution of delirium) and hemodynamic stability (BP, HR, lactate)",
        "Temperature curve, CVA flank pain, and urine culture sensitivity results",
      ],
      distractorParameters: [
        "Serum ammonia and hepatic transaminases",
        "Daily peak expiratory flow measurements",
        "Thyroid-stimulating hormone (TSH) and free T4",
      ],
    },
    q6Evaluate: {
      effective: [
        "Return of mental status to alert and oriented ×4 (baseline)",
        "Blood pressure improved to 118/72 mm Hg with lactate normalizing to 1.3 mmol/L",
        "Temperature decreased from 39.3 °C to 37.6 °C with heart rate 88/min",
      ],
      ineffective: [
        "Client alarm over bright reddish-orange urine after phenazopyridine (requires teaching that this is expected)",
        "WBC count still mildly elevated at 11.9 × 10³/µL requiring completion of the antibiotic course",
      ],
      unrelated: "History of mild osteoarthritis treated with PRN acetaminophen at home",
    },
  },
  {
    no: 5,
    systemGroup: "1. Renal / Urinary System",
    system: "Renal and Urinary",
    category: "Pharmacological and Parenteral Therapies",
    topic: "Hyperkalemia",
    title: "Case 05: Severe Hyperkalemia — Spironolactone + ACE Inhibitor Toxicity With Sine-Wave Cardiotoxicity",
    difficulty: "advanced",
    summary:
      "A 71-year-old man taking lisinopril, spironolactone, and a potassium-chloride salt substitute presents with ascending lower-extremity weakness, bradycardia, widened QRS complex, and serum potassium of 6.8 mEq/L.",
    patient: {
      name: "Raymond Ortiz",
      age: "71 years",
      gender: "Male",
      setting: "Emergency Department Resuscitation Bay",
      chiefComplaint: "Heavy, weak legs unable to stand from his chair and palpitations",
      history: "HFrEF (EF 35%), Stage 3b CKD (baseline Cr 1.8 mg/dL), hypertension; recently started using 'NoSalt' potassium-chloride salt substitute liberally on all meals",
      meds: ["Lisinopril 40 mg PO daily", "Spironolactone 50 mg PO daily", "Carvedilol 12.5 mg PO BID"],
      allergies: "No known allergies",
      vitals: { Temperature: "36.7 °C (98.1 °F)", "Heart rate": "48/min, irregular", "Respiratory rate": "20/min", "Blood pressure": "98/58 mm Hg", SpO2: "96% on room air" },
    },
    vitalsTrend: [
      ["Heart rate & ECG", "48/min; tall peaked T waves, flat P waves, QRS 0.16 sec", "54/min; QRS narrowing to 0.10 sec after calcium", "74/min; normal sinus rhythm, QRS 0.08 sec"],
      ["Blood pressure", "98/58 mm Hg", "108/64 mm Hg", "122/74 mm Hg"],
      ["Serum Potassium", "6.8 mEq/L (C)", "6.7 mEq/L (after calcium; shifting started)", "4.8 mEq/L (after insulin/D50, albuterol, lokelma)"],
      ["Blood Glucose", "118 mg/dL", "164 mg/dL", "96 mg/dL"],
      ["Lower-extremity motor strength", "2/5 bilateral flaccid weakness", "3/5 strength", "5/5 full strength"],
    ],
    labRows: [
      ["Serum Potassium (venous, non-hemolyzed)", "3.5–5.0 mEq/L", "6.8 mEq/L (C)", "4.8 mEq/L"],
      ["12-Lead ECG", "QRS < 0.12 s, normal T", "Tall tented T waves, loss of P waves, widened QRS (0.16 s)", "Normal sinus rhythm, P waves restored, QRS 0.08 s"],
      ["Serum Creatinine", "0.7–1.3 mg/dL", "2.4 mg/dL (H)", "2.0 mg/dL (H)"],
      ["Venous pH / HCO3", "7.35–7.45 / 22–26", "7.29 (L) / 18 mEq/L (L)", "7.37 / 22 mEq/L"],
      ["Point-of-Care Glucose", "70–110 mg/dL", "118 mg/dL", "96 mg/dL"],
    ],
    labsAndDiagnostics: [
      "Critical serum potassium of 6.8 mEq/L confirmed on non-hemolyzed venous draw",
      "Progressive hyperkalemic ECG sequence: Tall peaked/tented T waves → prolonged PR & flattened/absent P waves → widened QRS (0.16 s) → sine-wave/VF",
      "Pharmacologic triad trigger: ACE inhibitor (lisinopril) + potassium-sparing diuretic (spironolactone) + KCl salt substitute ('NoSalt')",
      "Neuromuscular manifestation: Ascending flaccid skeletal muscle weakness (2/5 leg strength) and paresthesias",
      "Three-step treatment hierarchy: 1) Stabilize myocardium (Calcium gluconate) → 2) Shift K+ into cells (Regular insulin + D50W, high-dose nebulized albuterol, NaHCO3 if acidotic) → 3) Eliminate K+ from body (Furosemide, Sodium zirconium cyclosilicate / Patiromer, or Hemodialysis)",
    ],
    nursesNote0800:
      "71-year-old male brought to ED by paramedics after developing severe bilateral leg weakness and near-syncope. Wife notes he started using a salt substitute ('NoSalt') heavily this week while taking lisinopril and spironolactone. Heart rate is 48/min, BP 98/58 mm Hg. Bilateral lower extremity strength is 2/5 with diminished deep tendon reflexes. Bedside cardiac monitor shows tall, tented T waves, absent P waves, and a widened QRS complex of 0.16 seconds.",
    hpNote:
      "Life-threatening hyperkalemia (K+ 6.8 mEq/L) with conduction delay and impending sine-wave ventricular arrest triggered by RAAS blockade plus exogenous KCl salt substitute in a client with Stage 3b CKD.",
    ordersText:
      "1. Hold lisinopril and spironolactone immediately. 2. Administer 10% calcium gluconate 10 mL IV over 2–3 minutes STAT FIRST. 3. Administer regular insulin 10 units IV push with 50 mL of 50% dextrose (D50W) IV push. 4. Administer albuterol 10 mg via continuous nebulizer. 5. Administer sodium zirconium cyclosilicate (Lokelma) 10 g PO suspension and furosemide 40 mg IV push. 6. Recheck ECG continuously, blood glucose q30min × 2 hr, and repeat serum potassium in 1 hour.",
    nursesNote1015:
      "Three minutes after completing IV 10% calcium gluconate, the QRS complex narrows from 0.16 to 0.10 seconds and P waves reappear, though repeat stat potassium is still 6.7 mEq/L. Nurse is now preparing to administer the IV regular insulin + D50W, nebulized albuterol, and oral sodium zirconium cyclosilicate.",
    progressNote1130:
      "One hour after IV regular insulin + D50W, nebulized albuterol, IV furosemide, and oral sodium zirconium cyclosilicate, repeat serum potassium is 4.8 mEq/L and blood glucose is 96 mg/dL. Telemetry shows normal sinus rhythm at 74/min with QRS 0.08 seconds. Lower-extremity motor strength has returned to 5/5. Client asks if he can keep using his salt substitute once he reduces his spironolactone dose.",
    ncjmmBlueprint: {
      recognizeCues: "Identify K+ 6.8 mEq/L, widened QRS (0.16 s), absent P waves, tall peaked T waves, HR 48/min, 2/5 leg weakness, and use of KCl salt substitute + lisinopril + spironolactone.",
      analyzeCues: "Understand why repeat K+ remains 6.7 mEq/L right after calcium gluconate (calcium only stabilizes cardiac membranes; it does not shift or excrete potassium).",
      prioritizeHypotheses: "Prioritize imminent sine-wave ventricular fibrillation/asystole requiring immediate membrane stabilization before shifting or elimination.",
      generateSolutions: "Sequence care properly: 1st IV calcium gluconate, 2nd IV regular insulin + D50W and nebulized albuterol, 3rd potassium binder + loop diuretic.",
      takeAction: "Administer IV calcium gluconate first, then shift K+ intracellularly with IV regular insulin + D50W and remove K+ via furosemide and GI binder.",
      evaluateOutcomes: "Confirm ECG normalization and K+ decrease to 4.8 mEq/L while educating the client to permanently avoid potassium-based salt substitutes.",
    },
    pharmacologyAndAntidotes: [
      "10% Calcium Gluconate IV: Immediate priority #1 when ECG changes are present; antagonizes membrane excitability within 1–3 minutes (duration 30–60 min; does NOT lower serum K+).",
      "IV Regular Insulin (10 units) + D50W (25 g) & High-Dose Albuterol (10–20 mg neb): Temporary intracellular shift via Na+/K+-ATPase pump (lowers K+ by 0.5–1.2 mEq/L for 2–4 hours).",
      "Sodium Zirconium Cyclosilicate (Lokelma) / Patiromer / Furosemide / Hemodialysis: Only therapies that actually remove total-body potassium via stool, urine, or dialysate.",
      "RAAS + Salt-Substitute Interaction: ACE inhibitors, ARBs, and spironolactone block aldosterone-mediated K+ excretion; KCl salt substitutes deliver massive hidden potassium loads.",
    ],
    redFlagsAndComplications: [
      "Loss of P waves and widening of the QRS complex (> 0.12 s) merging with the T wave into a pre-arrest sine wave",
      "Administering sodium polystyrene sulfonate / potassium binders FIRST and delaying IV calcium gluconate during an active ECG emergency",
      "Extravasation necrosis from IV calcium chloride in a peripheral vein (calcium gluconate is preferred for peripheral IV lines)",
      "Delayed hypoglycemia up to 2–4 hours after IV insulin + D50W in clients with impaired renal insulin clearance",
    ],
    q1Recognize: {
      abnormalCues: [
        "Serum potassium of 6.8 mEq/L with tall tented T waves, absent P waves, and QRS 0.16 seconds",
        "Concurrent use of lisinopril, spironolactone, and a potassium-chloride salt substitute ('NoSalt')",
        "Heart rate of 48/min with blood pressure 98/58 mm Hg",
        "Ascending bilateral lower-extremity flaccid muscle weakness (2/5 strength)",
      ],
      normalCues: [
        "Oral temperature of 36.7 °C (98.1 °F)",
        "Pulse oximetry reading of 96% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Direct cause of potassium retention/load",
      col2Label: "Myocardial & neuromuscular depolarization toxicity",
      col3Label: "Expected response to IV calcium gluconate alone",
      rows: [
        { text: "Daily spironolactone + lisinopril combined with KCl salt substitute", col: "c1", explanation: "Aldosterone antagonism and ACE inhibition block renal potassium excretion while the salt substitute adds exogenous KCl." },
        { text: "Absent P waves and widened QRS complex (0.16 sec) with HR 48/min", col: "c2", explanation: "Severe hyperkalemia inactivates fast sodium channels in atrial and ventricular myocardium, slowing conduction toward sine-wave arrest." },
        { text: "2/5 ascending lower-extremity muscle weakness", col: "c2", explanation: "Altered resting membrane potential across skeletal muscle membranes causes depolarization block and flaccid weakness." },
        { text: "QRS narrowing from 0.16 to 0.10 sec within 3 minutes of IV calcium gluconate", col: "c3", explanation: "Calcium restores the gradient between resting membrane potential and threshold potential, rapidly stabilizing the ECG." },
        { text: "Repeat serum potassium remaining 6.7 mEq/L immediately after calcium gluconate", col: "c3", explanation: "Calcium gluconate protects the myocardium but does not move potassium into cells or remove it from the body." },
      ],
    },
    q3Prioritize: {
      topRisk: "degeneration of the widened QRS complex into a sine-wave pattern and ventricular fibrillation/asystole",
      distractorRisks: ["torsades de pointes from hypomagnesemia", "acute ischemic stroke from atrial fibrillation", "hyperglycemic ketoacidosis from D50W"],
      evidence1: "serum potassium of 6.8 mEq/L with absent P waves and QRS duration of 0.16 seconds",
      distractorEv1: ["point-of-care blood glucose of 118 mg/dL", "temperature of 36.7 °C"],
      evidence2: "bradycardia at 48/min and ascending flaccid skeletal muscle weakness",
      distractorEv2: ["SpO2 of 96% on room air", "absence of drug allergies"],
    },
    q4Solutions: {
      indicated: [
        "Administer 10% calcium gluconate 10 mL IV slow push FIRST to stabilize the cardiac membrane.",
        "Follow immediately with IV regular insulin 10 units and D50W 50 mL IV plus high-dose nebulized albuterol to shift potassium intracellularly.",
        "Administer oral sodium zirconium cyclosilicate and IV furosemide to eliminate potassium from the body.",
        "Hold lisinopril and spironolactone and monitor point-of-care blood glucose every 30 minutes after IV insulin.",
      ],
      contraindicated: [
        "Wait for the oral potassium binder (Lokelma) to lower the serum potassium before giving IV calcium gluconate.",
        "Administer regular insulin 10 units subcutaneously without dextrose to avoid hyperglycemia.",
      ],
    },
    q5Bowtie: {
      condition: "Severe Hyperkalemic Cardiotoxicity (Imminent Sine-Wave Arrest)",
      distractorConditions: ["Hypokalemic U-Wave Bradycardia", "Digoxin Toxicity with Heart Block", "Guillain-Barré Syndrome"],
      actions: [
        "Administer 10% calcium gluconate 10 mL IV over 2–3 minutes as the first intervention",
        "Administer IV regular insulin 10 units with D50W 50 mL, nebulized albuterol, and potassium-eliminating therapy",
      ],
      distractorActions: [
        "Administer spironolactone 100 mg PO stat",
        "Give oral potassium binder first and delay IV medications for 2 hours",
        "Infuse lactated Ringer's solution with 20 mEq KCl at 150 mL/hr",
      ],
      parameters: [
        "Continuous 12-lead ECG (QRS width, P-wave return, T-wave amplitude)",
        "Serial serum potassium and point-of-care blood glucose levels",
      ],
      distractorParameters: [
        "Serum uric acid and erythrocyte sedimentation rate (ESR)",
        "24-hour urine protein electrophoresis",
        "Pupillary accommodation and corneal reflex",
      ],
    },
    q6Evaluate: {
      effective: [
        "Restoration of normal sinus rhythm at 74/min with QRS narrowing to 0.08 seconds",
        "Reduction of serum potassium from 6.8 mEq/L to 4.8 mEq/L",
        "Return of bilateral lower-extremity motor strength from 2/5 to 5/5",
      ],
      ineffective: [
        "Client statement asking to continue using his potassium-chloride salt substitute at home (requires teaching to stop permanently)",
        "Underlying serum creatinine of 2.0 mg/dL requiring careful medication reconciliation before restarting RAAS inhibitors",
      ],
      unrelated: "Client's admission temperature of 36.7 °C (98.1 °F)",
    },
  },

  /* ================================================================== */
  /* 2. ENDOCRINE SYSTEM (Topics 6–13)                                  */
  /* ================================================================== */
  {
    no: 6,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Physiological Adaptation",
    topic: "Diabetic Ketoacidosis (DKA)",
    title: "Case 06: Diabetic Ketoacidosis (DKA) — Fluid Resuscitation First, Potassium Gatekeeper, and Cerebral Edema Prevention",
    difficulty: "difficult",
    summary:
      "A 22-year-old woman with type 1 diabetes presents with Kussmaul respirations, fruity acetone breath, blood glucose 540 mg/dL, high-anion-gap metabolic acidosis (pH 7.16), and borderline serum potassium (3.4 mEq/L).",
    patient: {
      name: "Chloe Lindqvist",
      age: "22 years",
      gender: "Female",
      setting: "Emergency Department to Medical ICU",
      chiefComplaint: "Nausea, vomiting, abdominal pain, and deep rapid breathing after running out of insulin 2 days ago",
      history: "Type 1 diabetes mellitus diagnosed at age 11; recent viral gastroenteritis and insulin rationed for 48 hours",
      meds: ["Insulin glargine 22 units subcut nightly (missed × 2 days)", "Insulin lispro sliding scale with meals (missed)"],
      allergies: "No known allergies",
      vitals: { Temperature: "37.4 °C (99.3 °F)", "Heart rate": "126/min", "Respiratory rate": "32/min, deep and labored (Kussmaul)", "Blood pressure": "90/54 mm Hg", SpO2: "98% on room air" },
    },
    vitalsTrend: [
      ["Blood pressure", "90/54 mm Hg", "112/68 mm Hg (after 1 L 0.9% NaCl)", "120/74 mm Hg"],
      ["Heart rate", "126/min", "102/min", "86/min"],
      ["Respiratory rate", "32/min (Kussmaul)", "26/min", "18/min, normal depth"],
      ["Blood Glucose", "540 mg/dL (C)", "390 mg/dL (on regular insulin after K+ repleted)", "210 mg/dL (D5-0.45% NaCl added)"],
      ["Serum Potassium & Anion Gap", "K+ 3.4 mEq/L (L); Gap 26", "K+ 4.1 mEq/L; Gap 19", "K+ 4.4 mEq/L; Gap 10 (closed)"],
    ],
    labRows: [
      ["Point-of-Care / Serum Glucose", "70–110 mg/dL", "540 mg/dL (C)", "210 mg/dL"],
      ["Arterial pH / HCO3 / PaCO2", "7.35–7.45 / 22–26 / 35–45", "pH 7.16 (L) / HCO3 9 mEq/L (L) / PaCO2 21 mm Hg (L)", "pH 7.36 / HCO3 20 mEq/L / PaCO2 34 mm Hg"],
      ["Anion Gap & Beta-Hydroxybutyrate", "8–12 mEq/L / < 0.6 mmol/L", "Anion gap 26 mEq/L (H); Beta-hydroxybutyrate 6.8 mmol/L (H)", "Anion gap 10 mEq/L (normal)"],
      ["Serum Potassium", "3.5–5.0 mEq/L", "3.4 mEq/L (L) prior to insulin", "4.4 mEq/L"],
      ["Serum Sodium / BUN", "135–145 mEq/L / 10–20 mg/dL", "Na 131 mEq/L; BUN 36 mg/dL (H)", "Na 138 mEq/L; BUN 16 mg/dL"],
    ],
    labsAndDiagnostics: [
      "DKA diagnostic triad: Hyperglycemia (> 250 mg/dL; here 540 mg/dL), Ketonemia (beta-hydroxybutyrate 6.8 mmol/L), and High-Anion-Gap Metabolic Acidosis (pH 7.16, HCO3 9 mEq/L, anion gap 26)",
      "Kussmaul respirations (RR 32/min, deep/rapid) blowing off CO2 (PaCO2 21 mm Hg) as respiratory compensation for metabolic acidosis",
      "Critical Potassium Rule: Serum K+ is 3.4 mEq/L (< 3.5 mEq/L despite acidosis); MUST hold IV insulin and replete K+ first after verifying urine output",
      "Fluid & Dextrose Transition Rule: Start with 0.9% NaCl bolus (15–20 mL/kg/hr); add 5% Dextrose (D5W with 0.45% NaCl) when blood glucose reaches 200–250 mg/dL while continuing IV insulin until the ANION GAP closes",
      "Subcutaneous Transition Rule: Administer subcut basal insulin (glargine) 1–2 hours BEFORE stopping the IV regular insulin infusion to prevent rebound DKA",
    ],
    nursesNote0800:
      "22-year-old female arrives in ED lethargic but arousable, complaining of diffuse abdominal pain, nausea, and vomiting. Breath has a strong fruity acetone odor; respirations are 32/min, deep and regular (Kussmaul). Mucous membranes are parched with sunken eyes and poor skin turgor. BP 90/54 mm Hg, HR 126/min. Initial labs reveal glucose 540 mg/dL, pH 7.16, HCO3 9 mEq/L, anion gap 26 mEq/L, and serum potassium 3.4 mEq/L.",
    hpNote:
      "Severe DKA with profound osmotic hypovolemia and total-body potassium depletion (initial serum K+ already low at 3.4 mEq/L).",
    ordersText:
      "1. Infuse 0.9% sodium chloride 1,000 mL IV bolus over 1 hour immediately. 2. HOLD continuous IV regular insulin until serum potassium is >= 3.5 mEq/L; infuse potassium chloride 40 mEq IV over 1 hour (urine output confirmed at 45 mL/hr). 3. Once K+ >= 3.5 mEq/L, start regular insulin continuous IV infusion at 0.1 units/kg/hr (target glucose drop 50–75 mg/dL/hr). 4. When blood glucose reaches 200–250 mg/dL, change IV fluid to D5-0.45% NaCl + 20 mEq KCl/L and continue IV insulin until anion gap closes (< 12 mEq/L). 5. Neuro checks q1h for cerebral edema.",
    nursesNote1015:
      "After 1,000 mL 0.9% NaCl and 40 mEq IV KCl replacement, repeat potassium is 4.1 mEq/L and regular insulin IV infusion is running at 0.1 units/kg/hr. At 1015, point-of-care glucose has dropped to 210 mg/dL, while repeat basic metabolic panel shows HCO3 15 mEq/L and anion gap still elevated at 18 mEq/L.",
    progressNote1130:
      "D5-0.45% NaCl with 20 mEq KCl/L was initiated at 1015 while maintaining the continuous IV regular insulin infusion. At 1130, blood glucose is 185 mg/dL, pH is 7.36, HCO3 is 20 mEq/L, K+ is 4.4 mEq/L, and the anion gap has closed to 10 mEq/L. Client is alert, nausea has resolved, and she is tolerating sips of water. Subcutaneous insulin glargine 22 units is administered now, with the IV regular insulin infusion scheduled to run for 2 more hours before discontinuation.",
    ncjmmBlueprint: {
      recognizeCues: "Identify glucose 540 mg/dL, pH 7.16, HCO3 9, anion gap 26, Kussmaul respirations (32/min), BP 90/54, and initial low K+ of 3.4 mEq/L.",
      analyzeCues: "Recognize that starting IV insulin when K+ is 3.4 mEq/L would drive K+ into cells and trigger fatal hypokalemic cardiac arrest.",
      prioritizeHypotheses: "Prioritize volume resuscitation (0.9% NaCl) and potassium repletion BEFORE starting IV insulin, then prevent cerebral edema and rebound ketoacidosis.",
      generateSolutions: "Give 0.9% NaCl bolus first, replete K+ to >= 3.5 mEq/L, infuse IV regular insulin at 50–75 mg/dL/hr drop rate, and add D5W once glucose hits 200–250 mg/dL.",
      takeAction: "When glucose reaches 210 mg/dL with an open anion gap (18 mEq/L), add D5-0.45% NaCl and CONTINUE the IV regular insulin infusion until the anion gap closes.",
      evaluateOutcomes: "Confirm anion gap closure (10 mEq/L) and verify that subcutaneous basal glargine overlaps with IV regular insulin for 1–2 hours before stopping the drip.",
    },
    pharmacologyAndAntidotes: [
      "0.9% Sodium Chloride (Isotonic Saline): Priority #1 therapy in DKA to restore intravascular volume and renal perfusion before insulin.",
      "Regular Insulin (Only insulin given IV): Continuous drip at 0.1 units/kg/hr; slows ketogenesis and closes the anion gap. Never start if K+ < 3.3–3.5 mEq/L.",
      "Potassium Chloride (20–40 mEq/L IV): Added once urine output >= 30 mL/hr is verified and K+ < 5.0–5.2 mEq/L.",
      "D5-0.45% NaCl Addition at Glucose 200–250 mg/dL: Prevents hypoglycemia and cerebral edema while allowing IV insulin to continue until ketosis/anion gap resolves.",
    ],
    redFlagsAndComplications: [
      "Starting IV regular insulin when serum K+ is < 3.5 mEq/L (precipitates lethal hypokalemic arrhythmias and respiratory muscle paralysis)",
      "Cerebral edema from dropping blood glucose or serum osmolality too rapidly (> 75–100 mg/dL/hr): watch for new headache, bradycardia, lethargy, pupil changes",
      "Stopping the IV regular insulin drip as soon as blood glucose reaches 200 mg/dL while the anion gap is still elevated (causes immediate recurrence of DKA)",
      "Stopping IV regular insulin without giving subcutaneous basal insulin 1–2 hours ahead of time",
    ],
    q1Recognize: {
      abnormalCues: [
        "Serum potassium of 3.4 mEq/L prior to initiating insulin therapy",
        "Blood glucose 540 mg/dL with arterial pH 7.16, HCO3 9 mEq/L, and anion gap 26 mEq/L",
        "Deep, rapid Kussmaul respirations at 32/min with fruity acetone breath odor",
        "Hypotension (BP 90/54 mm Hg) and tachycardia (HR 126/min) with parched mucous membranes",
      ],
      normalCues: [
        "Oral temperature of 37.4 °C (99.3 °F)",
        "Pulse oximetry reading of 98% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Insulin deficiency & lipolysis/ketogenesis",
      col2Label: "Respiratory compensation for acidosis",
      col3Label: "Osmotic diuresis & critical electrolyte gatekeeper",
      rows: [
        { text: "pH 7.16, HCO3 9 mEq/L, anion gap 26 mEq/L, and beta-hydroxybutyrate 6.8 mmol/L", col: "c1", explanation: "Absolute insulin deficiency triggers breakdown of free fatty acids into acidic ketone bodies that consume bicarbonate." },
        { text: "Kussmaul respirations at 32/min with PaCO2 21 mm Hg", col: "c2", explanation: "The respiratory center hyperventilates to blow off volatile carbonic acid (CO2) to partially offset metabolic acidosis." },
        { text: "BP 90/54 mm Hg, HR 126/min, BUN 36 mg/dL, and sunken eyes", col: "c3", explanation: "Severe hyperglycemia exceeds the renal threshold, causing massive osmotic diuresis and extracellular dehydration." },
        { text: "Initial serum potassium of 3.4 mEq/L", col: "c3", explanation: "Total body potassium is severely depleted via osmotic diuresis; insulin must be held until K+ is repleted >= 3.5 mEq/L." },
        { text: "Fruity acetone breath odor", col: "c1", explanation: "Volatile acetone, a byproduct of acetoacetate decarboxylation during ketogenesis, is exhaled via the lungs." },
      ],
    },
    q3Prioritize: {
      topRisk: "life-threatening hypokalemic cardiac dysrhythmia if IV insulin is started before potassium repletion",
      distractorRisks: ["hypervolemic pulmonary edema from initial 0.9% NaCl", "respiratory alkalosis requiring sedation to slow Kussmaul breathing", "acute hepatic failure from ketonemia"],
      evidence1: "initial serum potassium of 3.4 mEq/L despite severe acidemia (pH 7.16)",
      distractorEv1: ["oxygen saturation of 98% on room air", "temperature of 37.4 °C"],
      evidence2: "imminent intracellular potassium shift once continuous IV regular insulin is initiated",
      distractorEv2: ["PaCO2 of 21 mm Hg", "history of type 1 diabetes since age 11"],
    },
    q4Solutions: {
      indicated: [
        "Infuse 0.9% sodium chloride 1,000 mL IV bolus first to restore intravascular volume and renal perfusion.",
        "Hold the IV regular insulin infusion and administer IV potassium chloride replacement until serum K+ is >= 3.5 mEq/L.",
        "Once K+ >= 3.5 mEq/L, titrate IV regular insulin to lower blood glucose gradually by 50–75 mg/dL/hr while monitoring neuro status for cerebral edema.",
        "When blood glucose reaches 200–250 mg/dL, add 5% dextrose (D5-0.45% NaCl) and continue the IV insulin infusion until the anion gap closes.",
      ],
      contraindicated: [
        "Administer an immediate IV push of 20 units insulin glargine before starting IV fluids.",
        "Turn off the continuous IV regular insulin infusion at 1015 as soon as the blood glucose reaches 210 mg/dL.",
      ],
    },
    q5Bowtie: {
      condition: "Diabetic Ketoacidosis (Glucose 210 mg/dL With Persistent Open Anion Gap)",
      distractorConditions: ["Hyperosmolar Hyperglycemic State (HHS)", "Somogyi Rebound Hyperglycemia", "Hypoglycemic Insulin Shock"],
      actions: [
        "Add 5% dextrose (D5-0.45% NaCl with KCl) to the IV fluids now that glucose is 210 mg/dL",
        "Continue the IV regular insulin infusion until the anion gap closes (< 12 mEq/L) and overlap subcut glargine by 1–2 hours",
      ],
      distractorActions: [
        "Stop the IV regular insulin drip immediately because glucose is below 250 mg/dL",
        "Administer 100 mL of 3% hypertonic saline IV push",
        "Switch the IV infusion from regular insulin to IV insulin glargine",
      ],
      parameters: [
        "Serial anion gap, serum bicarbonate, and venous pH to confirm resolution of ketosis",
        "Hourly point-of-care glucose, serum potassium, and neurological checks for cerebral edema",
      ],
      distractorParameters: [
        "24-hour urine vanillylmandelic acid (VMA)",
        "Serum rheumatoid factor and antinuclear antibodies",
        "Prothrombin time (PT/INR) every 30 minutes",
      ],
    },
    q6Evaluate: {
      effective: [
        "Closure of the anion gap from 26 mEq/L to 10 mEq/L with pH normalizing to 7.36",
        "Serum potassium maintained in safe range at 4.4 mEq/L with resolution of Kussmaul respirations",
        "Subcutaneous insulin glargine administered 2 hours prior to discontinuing the IV regular insulin drip",
      ],
      ineffective: [
        "Any attempt to turn off the IV regular insulin immediately at the moment subcut glargine is injected",
        "Prior insulin rationing behavior at home requiring social work and diabetes self-management follow-up",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },
  {
    no: 7,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Pharmacological and Parenteral Therapies",
    topic: "Diabetes Mellitus Type 1 & Type 2",
    title: "Case 07: Diabetes Mellitus Type 1 & Type 2 — Rule of 15 Hypoglycemia, Dawn vs. Somogyi, and Metformin/Contrast Hold",
    difficulty: "moderate",
    summary:
      "A 58-year-old man with type 2 diabetes on basal-bolus insulin and metformin experiences nocturnal diaphoresis with morning rebound hyperglycemia (Somogyi effect), acute symptomatic hypoglycemia (52 mg/dL), and an upcoming iodinated contrast CT.",
    patient: {
      name: "Marcus Sterling",
      age: "58 years",
      gender: "Male",
      setting: "Medical-Surgical Endocrine Unit",
      chiefComplaint: "Tremors, cold sweats, palpitations, and dizziness before breakfast; scheduled for contrast CT angiogram today",
      history: "Type 2 diabetes mellitus (14 years), peripheral neuropathy, hypertension; bedtime NPH insulin dose was increased 4 days ago for high 0700 fasting sugars",
      meds: ["NPH insulin 28 units subcut at bedtime", "Insulin aspart 8 units subcut before meals", "Metformin 1000 mg PO BID", "Propranolol 40 mg PO BID"],
      allergies: "No known allergies",
      vitals: { Temperature: "36.6 °C (97.9 °F)", "Heart rate": "76/min (blunted by propranolol)", "Respiratory rate": "18/min", "Blood pressure": "136/82 mm Hg", SpO2: "98% on room air" },
    },
    vitalsTrend: [
      ["Point-of-Care Blood Glucose", "0300: 46 mg/dL → 0700: 238 mg/dL", "1130 (pre-lunch): 52 mg/dL (L)", "1145 (15 min post-15g carbs): 84 mg/dL"],
      ["Neurological / Autonomic status", "Nightmares, damp pillow at 0300", "Awake, shaky, diaphoretic, slurred speech", "Alert, tremor and diaphoresis resolved"],
      ["Heart rate", "74/min", "78/min (beta-blocker masking tachycardia)", "72/min"],
      ["Blood pressure", "142/86 mm Hg", "134/80 mm Hg", "128/78 mm Hg"],
      ["Serum Creatinine", "1.1 mg/dL", "1.1 mg/dL (pre-contrast CT)", "Pending 48-hr post-CT check"],
    ],
    labRows: [
      ["0300 vs. 0700 Capillary Glucose", "70–110 mg/dL", "0300: 46 mg/dL (L) / 0700: 238 mg/dL (H) [Somogyi effect]", "Target 0300 > 90 mg/dL after bedtime snack & lower NPH"],
      ["1130 Pre-Lunch Capillary Glucose", "70–110 mg/dL", "52 mg/dL (L) after receiving 0730 aspart and skipping breakfast", "84 mg/dL (15 min after 15 g simple carbohydrate)"],
      ["HbA1c", "< 5.7% (goal < 7% DM)", "8.4% (H)", "8.4% (H)"],
      ["Serum Creatinine / eGFR", "0.7–1.3 mg/dL / > 60", "1.1 mg/dL / eGFR 68 mL/min", "Recheck 48 hr post-contrast before restarting metformin"],
      ["Urine Microalbumin/Creatinine Ratio", "< 30 mg/g", "64 mg/g (H)", "64 mg/g (H)"],
    ],
    labsAndDiagnostics: [
      "Somogyi Effect vs. Dawn Phenomenon checked via 0300 blood glucose: 0300 BG 46 mg/dL (nocturnal hypoglycemia triggering counter-regulatory cortisol/epinephrine/glucagon surge to 238 mg/dL at 0700) = Somogyi (treat by LOWERING bedtime insulin + adding bedtime snack)",
      "Rule of 15 for Conscious Hypoglycemia (BG < 70 mg/dL; here 52 mg/dL): Give 15 g fast-acting simple carbohydrate (4 oz juice/regular soda or 3–4 glucose tablets), wait 15 minutes, recheck BG; once >= 70 mg/dL, give complex carb + protein snack",
      "Metformin & Iodinated Contrast Rule: Hold metformin on the day of iodinated contrast imaging and for 48 hours after; restart only after verifying normal serum creatinine to prevent lactic acidosis",
      "Non-selective Beta-Blocker (Propranolol) Caveat: Masks adrenergic tachycardia and tremors of hypoglycemia while leaving diaphoresis (cholinergic sweat glands) intact",
      "Insulin Peak Windows: Rapid-acting (lispro/aspart) peaks 30–90 min; Regular peaks 2–4 hr; NPH peaks 4–12 hr; Glargine/Detemir = peakless basal (NEVER mix glargine with other insulins; when mixing Regular + NPH, draw Clear Regular before Cloudy NPH: 'RN')",
    ],
    nursesNote0800:
      "Client admitted for glycemic stabilization and a scheduled CT angiogram with IV iodinated contrast this afternoon. Review of inpatient log shows 0300 blood glucose was 46 mg/dL (client had night sweats and a morning headache), followed by a 0700 fasting blood glucose of 238 mg/dL. At 0730 the client received insulin aspart 8 units subcut, took two bites of toast, and then felt nauseated and skipped the rest of his breakfast.",
    hpNote:
      "58-year-old male with type 2 diabetes demonstrating the Somogyi phenomenon from excessive bedtime NPH insulin, scheduled for iodinated contrast CT today, and currently taking metformin and propranolol.",
    ordersText:
      "1. Hold metformin today and for 48 hours following IV iodinated contrast CT; recheck serum creatinine at 48 hours prior to restarting. 2. Reduce bedtime NPH insulin from 28 units to 20 units and provide a bedtime complex-carbohydrate/protein snack. 3. Hypoglycemia protocol: If BG < 70 mg/dL and client is awake/able to swallow, give 15 g fast-acting carbohydrate PO and recheck BG in 15 minutes; if unresponsive, give 25–50 mL D50W IV push (or glucagon 1 mg IM if no IV access). 4. Daily diabetic foot inspection.",
    nursesNote1015:
      "At 1130 (4 hours after his morning insulin), client rings call bell complaining of cold clammy sweat, dizziness, and difficulty concentrating. He is awake, alert, and able to swallow safely. Heart rate is only 78/min (taking propranolol). Fingerstick blood glucose is 52 mg/dL.",
    progressNote1130:
      "Nurse immediately administered 4 oz (120 mL) of orange juice (15 g fast-acting carbohydrate). Repeat fingerstick blood glucose 15 minutes later at 1145 is 84 mg/dL with complete resolution of diaphoresis and dizziness. Client was then given peanut butter and whole-grain crackers because lunch is delayed for his CT scan. Metformin remains held for 48 hours post-CT.",
    ncjmmBlueprint: {
      recognizeCues: "Identify 0300 BG 46 mg/dL → 0700 BG 238 mg/dL (Somogyi pattern), current symptomatic BG 52 mg/dL in an awake client, active metformin order before contrast CT, and propranolol masking tachycardia.",
      analyzeCues: "Distinguish Somogyi effect (0300 hypoglycemia requiring LOWER bedtime insulin) from Dawn phenomenon (0300 hyperglycemia) and recognize lactic acidosis risk with metformin + contrast.",
      prioritizeHypotheses: "Prioritize immediate treatment of acute symptomatic hypoglycemia (52 mg/dL) using the Rule of 15 in a conscious patient.",
      generateSolutions: "Give 15 g fast-acting simple carb (4 oz fruit juice), recheck BG in 15 min, follow with complex carb + protein, hold metformin for 48 hr post-contrast, and reduce bedtime NPH.",
      takeAction: "Administer 4 oz orange juice immediately, verify BG rises to 84 mg/dL at 15 minutes, provide peanut butter crackers, and verify metformin is held.",
      evaluateOutcomes: "Confirm BG stabilization at 84 mg/dL and teach diabetic foot care (inspect daily, lukewarm water, never go barefoot, trim nails straight across).",
    },
    pharmacologyAndAntidotes: [
      "Rule of 15 (15 g simple carb: 4 oz juice/regular soda, 3–4 glucose tabs): First-line for awake hypoglycemic patients; avoid adding fat (chocolate/milk/peanut butter) initially because fat slows gastric emptying of glucose.",
      "Dextrose 50% (D50W 25–50 mL IV push) or Glucagon (1 mg IM/subcut): For unconscious or NPO/dysphagic hypoglycemic patients (turn patient on side with glucagon due to vomiting risk).",
      "Metformin (Biguanide): Hold on day of iodinated contrast and for 48 hours after until renal function is confirmed normal to prevent fatal lactic acidosis.",
      "NPH vs. Rapid-Acting Insulin Mixing ('RN' — Regular before NPH): Inject air into Cloudy NPH, inject air into Clear Regular, draw up Clear Regular first, then draw up Cloudy NPH.",
    ],
    redFlagsAndComplications: [
      "Increasing bedtime insulin for a high 0700 fasting glucose without checking a 0200–0300 glucose (worsens Somogyi nocturnal hypoglycemia)",
      "Hypoglycemia unawareness in patients taking beta-blockers (propranolol masks tachycardia/tremors; only diaphoresis remains)",
      "Giving oral fluids/juice to an obtunded or unconscious hypoglycemic patient (causes aspiration; use IV D50W or IM glucagon)",
      "Metformin-associated lactic acidosis (MALA) triggered by contrast-induced nephropathy",
    ],
    q1Recognize: {
      abnormalCues: [
        "0300 blood glucose of 46 mg/dL with night sweats followed by 0700 rebound glucose of 238 mg/dL",
        "Current blood glucose of 52 mg/dL with cold clammy diaphoresis and dizziness in an awake client",
        "Scheduled IV iodinated contrast CT angiogram today while on metformin 1000 mg PO BID",
        "Skipped breakfast after receiving 8 units of subcutaneous rapid-acting insulin aspart",
      ],
      normalCues: [
        "Heart rate of 78/min (adrenergic tachycardia blunted by home propranolol)",
        "Pulse oximetry reading of 98% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Somogyi rebound phenomenon",
      col2Label: "Acute conscious hypoglycemia & beta-blocker masking",
      col3Label: "Contrast-induced lactic acidosis risk",
      rows: [
        { text: "0300 blood glucose 46 mg/dL followed by 0700 fasting glucose 238 mg/dL", col: "c1", explanation: "Excessive bedtime NPH causes nocturnal hypoglycemia at 0300, triggering counter-regulatory hormones (epinephrine, cortisol, glucagon) that spike morning glucose." },
        { text: "Nightmares, damp pillow at night, and morning headache", col: "c1", explanation: "Classic nocturnal clinical cues of undetected 0200–0300 hypoglycemia." },
        { text: "Blood glucose 52 mg/dL with cold sweats and dizziness after skipping breakfast", col: "c2", explanation: "Unopposed rapid-acting insulin without meal absorption produces acute neuroglycopenia and cholinergic diaphoresis." },
        { text: "Absence of tachycardia (HR 78/min) despite blood glucose of 52 mg/dL", col: "c2", explanation: "Propranolol blocks beta-1 adrenergic receptors, masking compensatory tachycardia during hypoglycemia while sparing sweat glands." },
        { text: "Active order for metformin 1000 mg BID on the day of an iodinated contrast CT", col: "c3", explanation: "If iodinated contrast impairs renal clearance, metformin accumulates and causes life-threatening lactic acidosis." },
      ],
    },
    q3Prioritize: {
      topRisk: "progression of acute hypoglycemia (52 mg/dL) to neuroglycopenic seizures or coma",
      distractorRisks: ["hyperosmolar coma from the 0700 glucose of 238 mg/dL", "thyroid storm from iodinated contrast", "acute hypertensive crisis from propranolol"],
      evidence1: "capillary blood glucose of 52 mg/dL with diaphoresis and difficulty concentrating",
      distractorEv1: ["HbA1c of 8.4%", "baseline serum creatinine of 1.1 mg/dL"],
      evidence2: "administration of morning rapid-acting insulin aspart followed by a skipped breakfast",
      distractorEv2: ["oral temperature of 36.6 °C", "SpO2 of 98% on room air"],
    },
    q4Solutions: {
      indicated: [
        "Administer 15 g of fast-acting simple carbohydrate (4 oz orange juice) PO now and recheck blood glucose in 15 minutes.",
        "Once repeat blood glucose is >= 70 mg/dL, provide a complex carbohydrate and protein snack (peanut butter and crackers).",
        "Hold metformin today and for 48 hours after the iodinated contrast CT until serum creatinine is verified normal.",
        "Reduce the bedtime NPH insulin dose as ordered and provide a bedtime snack to prevent the 0300 Somogyi drop.",
      ],
      contraindicated: [
        "Increase the bedtime NPH insulin dose from 28 units to 34 units to treat the 0700 glucose of 238 mg/dL.",
        "Administer 1 mg intramuscular glucagon or a candy bar high in fat as the initial treatment for this awake client.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Symptomatic Hypoglycemia with Nocturnal Somogyi Pattern",
      distractorConditions: ["Dawn Phenomenon Hyperglycemia", "Diabetic Ketoacidosis (DKA)", "Metformin Lactic Acidosis"],
      actions: [
        "Administer 4 oz (15 g) orange juice PO immediately, recheck BG in 15 minutes, then give peanut butter crackers",
        "Hold metformin for 48 hours post-contrast CT and reduce bedtime NPH insulin with a bedtime snack",
      ],
      distractorActions: [
        "Increase bedtime NPH insulin to lower the 0700 fasting glucose",
        "Continue metformin right before and immediately after the contrast CT",
        "Give 8 units of insulin aspart subcutaneously now",
      ],
      parameters: [
        "Repeat fingerstick blood glucose 15 minutes after 15 g simple carbohydrate (Rule of 15)",
        "0300 capillary blood glucose and 48-hour post-contrast serum creatinine",
      ],
      distractorParameters: [
        "Serum thyroid-stimulating hormone (TSH)",
        "Stool ova and parasites",
        "Peak and trough vancomycin levels",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood glucose increased from 52 mg/dL to 84 mg/dL 15 minutes after 4 oz orange juice",
        "Complete resolution of diaphoresis and dizziness followed by consumption of complex carb/protein snack",
        "Metformin properly placed on hold for 48 hours pending post-contrast creatinine verification",
      ],
      ineffective: [
        "Elevated HbA1c of 8.4% and microalbuminuria (64 mg/g) requiring long-term outpatient regimen optimization",
        "Continued use of non-selective propranolol masking hypoglycemic tachycardia (notify provider to consider cardioselective alternative)",
      ],
      unrelated: "Client has no known drug allergies",
    },
  },
  {
    no: 8,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Physiological Adaptation",
    topic: "Addison Disease / Addisonian Crisis",
    title: "Case 08: Addison Disease / Acute Addisonian Crisis — Abrupt Steroid Withdrawal & the 5 S's of Adrenal Shock",
    difficulty: "difficult",
    summary:
      "A 39-year-old woman with primary adrenal insufficiency (Addison disease) develops acute adrenal crisis (hypotensive shock, hyponatremia, hyperkalemia, hypoglycemia, hypercalcemia) after abruptly stopping hydrocortisone during an acute GI illness.",
    patient: {
      name: "Nadia Al-Mansoor",
      age: "39 years",
      gender: "Female",
      setting: "Emergency Department Resuscitation Bay",
      chiefComplaint: "Profound weakness, vomiting, abdominal pain, and near-fainting after stopping oral steroids 2 days ago",
      history: "Autoimmune primary adrenal insufficiency (Addison disease); ran out of oral hydrocortisone during a febrile viral illness 48 hours ago",
      meds: ["Hydrocortisone 20 mg PO QAM and 10 mg PO QPM (missed × 48 hr)", "Fludrocortisone 0.1 mg PO daily (missed × 48 hr)"],
      allergies: "No known allergies",
      vitals: { Temperature: "38.4 °C (101.1 °F)", "Heart rate": "128/min, weak/thready", "Respiratory rate": "24/min", "Blood pressure": "74/42 mm Hg", SpO2: "95% on room air" },
    },
    vitalsTrend: [
      ["Blood pressure", "74/42 mm Hg (MAP 53)", "94/58 mm Hg (after 1 L D5NS + IV hydrocortisone)", "116/74 mm Hg"],
      ["Heart rate", "128/min", "104/min", "82/min"],
      ["Serum Sodium / Potassium", "Na 124 mEq/L (L) / K+ 6.2 mEq/L (H)", "Na 129 mEq/L / K+ 5.4 mEq/L", "Na 135 mEq/L / K+ 4.5 mEq/L"],
      ["Blood Glucose", "48 mg/dL (C)", "98 mg/dL", "112 mg/dL"],
      ["Mental status", "Lethargic, confused", "Awake, oriented ×3", "Alert and oriented ×4"],
    ],
    labRows: [
      ["Serum Sodium", "135–145 mEq/L", "124 mEq/L (L)", "135 mEq/L"],
      ["Serum Potassium", "3.5–5.0 mEq/L", "6.2 mEq/L (H) with peaked T waves", "4.5 mEq/L"],
      ["Point-of-Care Glucose", "70–110 mg/dL", "48 mg/dL (C)", "112 mg/dL"],
      ["Serum Cortisol / Plasma ACTH", "Cortisol 10–20 mcg/dL", "Cortisol 1.8 mcg/dL (C); ACTH 480 pg/mL (H)", "Repleted via IV hydrocortisone"],
      ["Serum Calcium / BUN", "8.5–10.2 mg/dL / 10–20 mg/dL", "Ca 10.9 mg/dL (H); BUN 34 mg/dL (H)", "Ca 9.6 mg/dL; BUN 16 mg/dL"],
    ],
    labsAndDiagnostics: [
      "Addisonian Lab Hallmarks ('3 Lows & 2 Highs'): Low Sodium (124 mEq/L), Low Glucose (48 mg/dL), Low Cortisol (1.8 mcg/dL) AND High Potassium (6.2 mEq/L), High Calcium (10.9 mg/dL)",
      "Bronzed hyperpigmentation of skin creases, palmar lines, and buccal mucosa (caused by high pituitary ACTH/MSH in primary adrenal insufficiency)",
      "Refractory vasodilatory & hypovolemic shock (BP 74/42 mm Hg, HR 128/min) unresponsive to fluids alone without IV glucocorticoid replacement",
      "The '5 S's' of Addisonian Crisis Management: 1) Salt (0.9% NaCl), 2) Sugar (D5W / D50W), 3) Steroid (Hydrocortisone 100 mg IV bolus), 4) Support (hemodynamic/vasopressor), 5) Search for precipitating stressor",
      "Lifelong Patient Education: Never stop steroids abruptly; double/triple oral dose during illness/fever/dental work ('stress dosing'); carry an emergency injectable hydrocortisone kit and Medical Alert bracelet",
    ],
    nursesNote0800:
      "39-year-old female arrives in ED profoundly weak, lethargic, and vomiting. Husband states she developed a stomach virus 2 days ago and stopped taking her hydrocortisone and fludrocortisone because she could not keep pills down. Skin shows bronze hyperpigmentation across knuckles, palmar creases, and gums. BP is 74/42 mm Hg, HR 128/min. Point-of-care glucose is 48 mg/dL, Na+ 124 mEq/L, and K+ 6.2 mEq/L with peaked T waves on telemetry.",
    hpNote:
      "Acute Addisonian Crisis precipitated by viral illness and abrupt cessation of chronic glucocorticoid/mineralocorticoid replacement therapy.",
    ordersText:
      "1. Administer hydrocortisone sodium succinate (Solu-Cortef) 100 mg IV push STAT, then 50 mg IV q6h. 2. Administer 50 mL of 50% dextrose (D50W) IV push STAT for blood glucose 48 mg/dL. 3. Infuse D5-0.9% sodium chloride (D5NS) 1,000 mL IV rapid bolus over 1 hour, then 250 mL/hr. 4. Continuous cardiac monitoring for hyperkalemia (K+ 6.2 mEq/L). 5. Maintain quiet, low-stress environment.",
    nursesNote1015:
      "Following D50W 50 mL IV push, hydrocortisone 100 mg IV push, and the first 1,000 mL of D5-0.9% NaCl, blood pressure rises from 74/42 to 94/58 mm Hg and HR slows to 104/min. Repeat glucose is 98 mg/dL, Na+ 129 mEq/L, and K+ 5.4 mEq/L with T waves normalizing without needing separate potassium-lowering agents.",
    progressNote1130:
      "At 1130, BP is 116/74 mm Hg, HR 82/min, Na+ 135 mEq/L, K+ 4.5 mEq/L, and glucose 112 mg/dL. Client is alert and oriented ×4. She tells the nurse, 'Next time I get a stomach flu and can't eat, I know I should skip my morning hydrocortisone so it doesn't upset my empty stomach.'",
    ncjmmBlueprint: {
      recognizeCues: "Identify BP 74/42, HR 128, BG 48 mg/dL, Na+ 124 mEq/L, K+ 6.2 mEq/L, bronze skin hyperpigmentation, and abrupt cessation of steroids during illness.",
      analyzeCues: "Link cortisol deficiency to hypoglycemia/vasoplegia and aldosterone deficiency to renal sodium/water wasting (hyponatremia/hypovolemia) and potassium retention (hyperkalemia).",
      prioritizeHypotheses: "Prioritize fatal cardiovascular collapse and hypoglycemic/hyperkalemic arrest from acute adrenal crisis.",
      generateSolutions: "Implement the 5 S's immediately: IV Steroid (hydrocortisone 100 mg IV), IV Sugar (D50W + D5NS), IV Salt (0.9% NaCl), hemodynamic support, and low-stress room.",
      takeAction: "Administer IV hydrocortisone 100 mg, IV D50W, and rapid D5-0.9% NaCl bolus simultaneously via large-bore IV access.",
      evaluateOutcomes: "Confirm normalization of BP (116/74), glucose (112), Na+ (135), and K+ (4.5) while correcting her dangerous misconception about skipping steroids during illness.",
    },
    pharmacologyAndAntidotes: [
      "Hydrocortisone Sodium Succinate (Solu-Cortef 100 mg IV bolus): Drug of choice in Addisonian crisis because high-dose hydrocortisone provides BOTH glucocorticoid and mineralocorticoid activity.",
      "D5-0.9% Sodium Chloride (D5NS) + D50W: Simultaneously corrects profound intravascular volume depletion, hyponatremia, and severe hypoglycemia.",
      "Fludrocortisone (Florinef): Oral mineralocorticoid replacement (aldosterone analog) resumed once oral intake starts; monitor BP, weight, and sodium/potassium.",
      "Sick-Day / Stress-Dosing Rule: Increase (double or triple) corticosteroid dose during fever, vomiting, infection, trauma, or surgery; use IM hydrocortisone injection kit if vomiting prevents oral retention.",
    ],
    redFlagsAndComplications: [
      "Abrupt discontinuation of chronic corticosteroids or failure to increase dose during illness/surgery (number-one trigger of Addisonian crisis)",
      "Treating Addisonian hypotension with vasopressors or fluids alone without giving IV hydrocortisone (vascular smooth muscle cannot respond to catecholamines without cortisol)",
      "Giving hypotonic IV fluids (0.45% NaCl or plain D5W without saline), which worsens hyponatremia and cerebral edema",
      "Hyperkalemic cardiac arrest prior to hydrocortisone and volume resuscitation",
    ],
    q1Recognize: {
      abnormalCues: [
        "Severe hypotension (BP 74/42 mm Hg) and tachycardia (HR 128/min) after stopping steroids for 48 hours",
        "Profound hypoglycemia with point-of-care blood glucose of 48 mg/dL",
        "Hyponatremia (Na+ 124 mEq/L) and hyperkalemia (K+ 6.2 mEq/L) with peaked T waves",
        "Bronze hyperpigmentation of knuckles, palmar creases, and buccal mucosa",
      ],
      normalCues: [
        "Pulse oximetry reading of 95% on room air",
        "No known medication allergies",
      ],
    },
    q2Analyze: {
      col1Label: "Aldosterone (mineralocorticoid) deficiency",
      col2Label: "Cortisol (glucocorticoid) deficiency",
      col3Label: "Loss of negative feedback on pituitary ACTH",
      rows: [
        { text: "Serum sodium 124 mEq/L and severe intravascular volume depletion", col: "c1", explanation: "Lack of aldosterone prevents distal renal tubular sodium and water reabsorption, causing massive urinary salt and water wasting." },
        { text: "Serum potassium 6.2 mEq/L with peaked T waves", col: "c1", explanation: "Aldosterone deficiency impairs distal renal potassium and hydrogen ion secretion, producing hyperkalemia and metabolic acidosis." },
        { text: "Blood glucose 48 mg/dL", col: "c2", explanation: "Cortisol deficiency impairs hepatic gluconeogenesis and increases peripheral insulin sensitivity, precipitating severe hypoglycemia." },
        { text: "Refractory hypotension (74/42 mm Hg) due to loss of vascular catecholamine tone", col: "c2", explanation: "Cortisol is required for alpha-1 adrenergic receptor responsiveness in vascular smooth muscle." },
        { text: "Bronze hyperpigmentation of palmar creases and gums with ACTH 480 pg/mL", col: "c3", explanation: "Low cortisol triggers high pituitary pro-opiomelanocortin (POMC) cleavage into ACTH and melanocyte-stimulating hormone (MSH)." },
      ],
    },
    q3Prioritize: {
      topRisk: "irreversible cardiovascular collapse, neuroglycopenia, and hyperkalemic cardiac arrest from Addisonian crisis",
      distractorRisks: ["Cushingoid hyperglycemia and fluid overload", "thyrotoxic atrial fibrillation", "hypernatremic dehydration from diabetes insipidus"],
      evidence1: "blood pressure of 74/42 mm Hg with HR 128/min and serum cortisol of 1.8 mcg/dL",
      distractorEv1: ["SpO2 of 95% on room air", "absence of drug allergies"],
      evidence2: "blood glucose of 48 mg/dL accompanied by serum potassium 6.2 mEq/L and sodium 124 mEq/L",
      distractorEv2: ["history of taking oral hydrocortisone in divided doses", "bronze hyperpigmentation of knuckles"],
    },
    q4Solutions: {
      indicated: [
        "Administer hydrocortisone sodium succinate 100 mg IV push STAT to replace glucocorticoid and mineralocorticoid activity.",
        "Administer 50 mL of 50% dextrose (D50W) IV push immediately for the blood glucose of 48 mg/dL.",
        "Infuse D5-0.9% sodium chloride (D5NS) 1,000 mL rapid IV bolus to restore volume, sodium, and glucose.",
        "Place the client on continuous cardiac telemetry and minimize environmental noise and physiological stressors.",
      ],
      contraindicated: [
        "Infuse 0.45% hypotonic sodium chloride at 200 mL/hr without dextrose.",
        "Administer regular insulin 10 units IV push alone without dextrose to treat the potassium of 6.2 mEq/L.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Adrenal Insufficiency (Addisonian Crisis)",
      distractorConditions: ["Cushing Syndrome Exacerbation", "Pheochromocytoma Hypertensive Crisis", "Syndrome of Inappropriate ADH (SIADH)"],
      actions: [
        "Administer hydrocortisone 100 mg IV push and D50W 50 mL IV push STAT",
        "Infuse rapid D5-0.9% sodium chloride (D5NS) IV bolus and teach sick-day stress dosing",
      ],
      distractorActions: [
        "Administer spironolactone 50 mg PO and restrict sodium intake",
        "Give regular insulin IV without dextrose while holding all steroids",
        "Infuse 0.45% half-normal saline to lower serum osmolality",
      ],
      parameters: [
        "Blood pressure, heart rate, and continuous ECG T-wave morphology",
        "Serial point-of-care blood glucose, serum sodium, and serum potassium levels",
      ],
      distractorParameters: [
        "Urine Bence-Jones protein levels",
        "Serum prostate-specific antigen (PSA)",
        "Fasting serum gastrin concentration",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure restored from 74/42 mm Hg to 116/74 mm Hg with heart rate 82/min",
        "Normalization of serum electrolytes (Na+ 135 mEq/L, K+ 4.5 mEq/L) and blood glucose (112 mg/dL)",
        "Resolution of lethargy with client alert and oriented ×4",
      ],
      ineffective: [
        "Client statement that she should skip hydrocortisone during a stomach flu (requires urgent teaching on stress dosing and IM emergency kit)",
        "Persistent fatigue requiring gradual transition from IV hydrocortisone to maintenance oral hydrocortisone and fludrocortisone",
      ],
      unrelated: "Client has no known drug allergies",
    },
  },
  {
    no: 9,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Physiological Adaptation",
    topic: "Cushing Syndrome",
    title: "Case 09: Cushing Syndrome — Hypercortisolism, Hypokalemic Metabolic Alkalosis, and Post-Transsphenoidal Hypophysectomy CSF Leak",
    difficulty: "difficult",
    summary:
      "A 44-year-old woman with Cushing disease (ACTH-secreting pituitary adenoma) presents with moon facies, truncal obesity, purple striae, hypertension, hypokalemia, and hyperglycemia, then undergoes transsphenoidal hypophysectomy complicated by a clear nasal halo-sign CSF leak.",
    patient: {
      name: "Victoria Mercer",
      age: "44 years",
      gender: "Female",
      setting: "Neuro-Endocrine Surgical Unit",
      chiefComplaint: "Central weight gain, easy bruising, muscle weakness, and post-op clear nasal dripping after pituitary surgery",
      history: "Cushing disease (pituitary corticotroph adenoma); underwent endoscopic transsphenoidal hypophysectomy 12 hours ago",
      meds: ["Hydrocortisone 50 mg IV q8h (perioperative taper)", "Potassium chloride 20 mEq PO BID", "Insulin lispro sliding scale"],
      allergies: "Penicillin (anaphylaxis)",
      vitals: { Temperature: "37.8 °C (100.0 °F)", "Heart rate": "88/min", "Respiratory rate": "18/min", "Blood pressure": "158/96 mm Hg", SpO2: "97% on room air" },
    },
    vitalsTrend: [
      ["Blood pressure", "158/96 mm Hg (pre-op Cushing baseline)", "142/88 mm Hg (12 hr post-op)", "126/78 mm Hg"],
      ["Temperature", "36.9 °C (pre-op)", "37.8 °C (12 hr post-op with nasal drip)", "37.1 °C"],
      ["Nasal mustache pad drainage", "Dry intact pre-op", "Clear fluid with positive yellow halo ring & glucose 68 mg/dL", "Minimal serosanguinous ooze after lumbar drain & HOB 30°"],
      ["Urine output & Specific Gravity", "45 mL/hr, SG 1.015", "380 mL/hr, SG 1.002 (transient post-op DI)", "85 mL/hr, SG 1.012 (after desmopressin)"],
      ["Serum Potassium / Glucose", "K+ 3.1 mEq/L (L) / BG 224 mg/dL (H)", "K+ 3.8 mEq/L / BG 168 mg/dL", "K+ 4.2 mEq/L / BG 132 mg/dL"],
    ],
    labRows: [
      ["24-hr Urine Free Cortisol & Dexamethasone Suppression", "< 50 mcg/24 hr", "340 mcg/24 hr (H); failed low-dose suppression", "Post-resection cortisol curve trending down"],
      ["Serum Potassium & HCO3", "3.5–5.0 / 22–26 mEq/L", "K+ 3.1 mEq/L (L); HCO3 31 mEq/L (H) [hypokalemic alkalosis]", "K+ 4.2 mEq/L; HCO3 25 mEq/L"],
      ["Serum Sodium & Blood Glucose", "135–145 mEq/L / 70–110 mg/dL", "Na 147 mEq/L (H); Glucose 224 mg/dL (H)", "Na 141 mEq/L; Glucose 132 mg/dL"],
      ["Nasal Drainage Glucose / Beta-2 Transferrin", "Negative", "Positive halo sign on gauze; fluid glucose 68 mg/dL (+ CSF)", "Resolved following surgical dural seal"],
      ["Urine Specific Gravity (post-op)", "1.005–1.030", "1.002 (L) with UOP 380 mL/hr", "1.012 after DDAVP"],
    ],
    labsAndDiagnostics: [
      "Cushing Syndrome Lab Profile ('High Na, High Sugar, Low K'): Hypernatremia (147 mEq/L), Hyperglycemia (224 mg/dL), Hypokalemia (3.1 mEq/L), and Metabolic Alkalosis (HCO3 31 mEq/L)",
      "Physical Stigmata: Moon facies, dorsocervical fat pad ('buffalo hump'), truncal obesity with thin wasted extremities, fragile skin with purple abdominal striae, hirsutism, and osteoporosis",
      "Immunosuppression Masking Rule: High cortisol suppresses inflammatory response—even a mild fever (37.8 °C) can signify severe infection",
      "Post-Transsphenoidal Hypophysectomy CSF Leak Detection: Clear nasal drainage creating a yellow 'halo/target ring' on gauze and testing positive for glucose/beta-2 transferrin",
      "Post-Hypophysectomy Precautions: Elevate HOB 30°, NO nose blowing, NO coughing/sneezing with closed mouth, NO straws, NO toothbrushing for 10–14 days (use soft oral swabs), stool softeners to prevent Valsalva, and watch for sudden polyuria (transient Diabetes Insipidus)",
    ],
    nursesNote0800:
      "44-year-old female 12 hours post-transsphenoidal hypophysectomy for ACTH-secreting pituitary adenoma (Cushing disease). Physical exam shows moon facies, dorsocervical fat pad, thin bruised forearms, and violaceous abdominal striae. Pre-op labs showed Na+ 147 mEq/L, K+ 3.1 mEq/L, glucose 224 mg/dL, and HCO3 31 mEq/L. Mustache dressing under nares is currently dry. HOB is elevated to 30 degrees.",
    hpNote:
      "Cushing disease post-transsphenoidal pituitary resection. High risk for dural cerebrospinal fluid (CSF) rhinorrhea, meningitis, and transient neurogenic diabetes insipidus from posterior pituitary stalk manipulation.",
    ordersText:
      "1. Maintain head of bed elevated 30–45 degrees at all times. 2. Strict ICP/sellar precautions: no nose blowing, no straws, no toothbrushing (use moist sponge swabs only), administer docusate sodium 100 mg PO BID to avoid straining. 3. Check nasal mustache pad q1h for halo sign or glucose; report clear drainage immediately. 4. Monitor hourly urine output and specific gravity; notify provider if UOP > 200 mL/hr for 2 consecutive hours. 5. Hydrocortisone stress-taper and potassium replacement.",
    nursesNote1015:
      "Client reports a salty postnasal drip and constant swallowing. Mustache gauze pad is saturated with watery drainage showing a central pale bloody spot surrounded by a clear yellow concentric ring (positive halo sign); point-of-care test of the nasal fluid reveals glucose of 68 mg/dL. Temperature is 37.8 °C. In addition, the Foley bag drained 380 mL of pale water-like urine over the past hour with specific gravity 1.002.",
    progressNote1130:
      "Neurosurgeon notified immediately; HOB kept at 30 degrees, client instructed not to blow her nose or sniff back, a lumbar CSF drain was placed to allow dural healing, and desmopressin (DDAVP) 2 mcg IV was administered for transient postoperative diabetes insipidus. At 1130, nasal drainage has ceased, urine output slowed to 85 mL/hr (SG 1.012), K+ is 4.2 mEq/L, and temperature is 37.1 °C. Client asks for a toothbrush and a straw for her water cup.",
    ncjmmBlueprint: {
      recognizeCues: "Identify Cushing triad of labs (Na 147, K 3.1, BG 224) + physical features (moon face, purple striae), then recognize post-op positive halo sign (nasal fluid glucose 68 mg/dL) and UOP 380 mL/hr (SG 1.002).",
      analyzeCues: "Link clear nasal drainage with glucose/halo ring to a CSF leak and link sudden dilute polyuria (380 mL/hr, SG 1.002) to transient post-hypophysectomy diabetes insipidus.",
      prioritizeHypotheses: "Prioritize bacterial meningitis from the dural CSF leak and hypovolemic hypernatremic dehydration from acute postoperative diabetes insipidus.",
      generateSolutions: "Keep HOB 30°, notify neurosurgeon, forbid nose blowing/toothbrushing/straws/Valsalva, never pack or suction the nose, and administer ordered desmopressin (DDAVP).",
      takeAction: "Report the CSF leak and sudden polyuria immediately, administer IV desmopressin, and maintain strict transsphenoidal precautions.",
      evaluateOutcomes: "Confirm cessation of CSF rhinorrhea and normalization of urine output (85 mL/hr, SG 1.012) while refusing the toothbrush/straw and providing oral sponge swabs instead.",
    },
    pharmacologyAndAntidotes: [
      "Desmopressin (DDAVP): Synthetic ADH analog administered for post-hypophysectomy neurogenic diabetes insipidus to restore renal water reabsorption.",
      "Perioperative Hydrocortisone Taper: Because the tumor suppressed normal pituitary ACTH, removing the adenoma causes acute secondary adrenal insufficiency unless tapered hydrocortisone is given.",
      "Ketoconazole / Metyrapone / Mitotane / Pasireotide: Medical adrenal steroidogenesis inhibitors used when surgery is contraindicated or incomplete (monitor liver enzymes with ketoconazole).",
      "Docusate Sodium (Colace): Prevents constipation and Valsalva straining that would spike intracranial/intrasellar pressure and rupture the surgical dural graft.",
    ],
    redFlagsAndComplications: [
      "Cerebrospinal fluid (CSF) rhinorrhea: Clear nasal drainage that tests positive for glucose or forms a halo ring on gauze, or frequent swallowing (risk of ascending bacterial meningitis)",
      "Toothbrushing, nose blowing, sneezing with mouth closed, using straws, bending at the waist, or nasal suctioning after transsphenoidal surgery (disrupts the sphenoid sinus surgical graft)",
      "Abrupt polyuria (> 200 mL/hr of dilute urine with SG < 1.005) indicating postoperative neurogenic Diabetes Insipidus",
      "Masked sepsis in Cushing syndrome due to cortisol-mediated anti-inflammatory immunosuppression",
    ],
    q1Recognize: {
      abnormalCues: [
        "Mustache dressing drainage showing a positive yellow halo sign with fluid glucose of 68 mg/dL and frequent swallowing",
        "Abrupt surge in urine output to 380 mL/hr with urine specific gravity of 1.002",
        "Preoperative hypokalemia (K+ 3.1 mEq/L), hypernatremia (Na+ 147 mEq/L), and hyperglycemia (224 mg/dL)",
        "Postoperative temperature elevation to 37.8 °C (100.0 °F) in the setting of a CSF leak",
      ],
      normalCues: [
        "Head of the bed maintained at a 30-degree elevation",
        "Pulse oximetry reading of 97% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Hypercortisolism (Cushing syndrome)",
      col2Label: "Post-transsphenoidal dural CSF leak",
      col3Label: "Post-hypophysectomy transient Diabetes Insipidus",
      rows: [
        { text: "Moon facies, purple striae, Na+ 147 mEq/L, K+ 3.1 mEq/L, and glucose 224 mg/dL", col: "c1", explanation: "Excess cortisol exerts mineralocorticoid and glucocorticoid effects: sodium retention, potassium excretion, gluconeogenesis, and collagen breakdown." },
        { text: "Thin wasted extremities with central truncal obesity and buffalo hump", col: "c1", explanation: "Cortisol causes peripheral skeletal muscle proteolysis alongside centripetal adipose redistribution." },
        { text: "Clear nasal drainage with positive halo sign and fluid glucose 68 mg/dL", col: "c2", explanation: "Glucose-positive clear rhinorrhea confirms a dural tear leaking cerebrospinal fluid through the sphenoid sinus." },
        { text: "Client reporting a salty postnasal drip with frequent swallowing", col: "c2", explanation: "Posterior drainage of CSF into the pharynx causes frequent swallowing and salty taste." },
        { text: "Urine output jumping to 380 mL/hr with specific gravity 1.002", col: "c3", explanation: "Surgical edema of the posterior pituitary stalk temporarily halts ADH release, causing neurogenic diabetes insipidus." },
      ],
    },
    q3Prioritize: {
      topRisk: "ascending bacterial meningitis from the CSF leak and severe hypovolemia from transient diabetes insipidus",
      distractorRisks: ["SIADH water intoxication", "hypoglycemic shock from excess endogenous insulin", "upper airway obstruction from thyroid hematoma"],
      evidence1: "positive halo sign on nasal gauze with nasal fluid glucose of 68 mg/dL and temperature 37.8 °C",
      distractorEv1: ["history of penicillin allergy", "SpO2 of 97% on room air"],
      evidence2: "hourly urine output of 380 mL/hr with urine specific gravity of 1.002",
      distractorEv2: ["presence of purple abdominal striae", "heart rate of 88/min"],
    },
    q4Solutions: {
      indicated: [
        "Notify the neurosurgeon immediately of the positive CSF halo/glucose test and keep the head of bed elevated at 30 degrees.",
        "Administer prescribed IV desmopressin (DDAVP) and monitor hourly urine output and urine specific gravity.",
        "Provide soft moistened oral sponge swabs for mouth care and forbid toothbrushing, straws, nose blowing, or straining.",
        "Continue the prescribed perioperative hydrocortisone taper and potassium replacement.",
      ],
      contraindicated: [
        "Perform deep nasopharyngeal suctioning and pack both nostrils tightly with dry cotton tampons to stop the leak.",
        "Lower the head of the bed flat (0 degrees) and instruct the client to blow her nose gently to clear the postnasal drip.",
      ],
    },
    q5Bowtie: {
      condition: "Post-Transsphenoidal Hypophysectomy CSF Leak & Transient Diabetes Insipidus",
      distractorConditions: ["Allergic Rhinitis with Osmotic Diuresis", "Postoperative SIADH", "Adrenal Medullary Pheochromocytoma"],
      actions: [
        "Notify neurosurgeon of glucose-positive nasal halo drainage and maintain HOB at 30° without nasal packing/suction",
        "Administer prescribed IV desmopressin (DDAVP) and enforce no toothbrushing, straws, or nose blowing",
      ],
      distractorActions: [
        "Suction the nasal cavity deeply with a rigid Yankee catheter",
        "Provide a hard-bristle toothbrush and drinking straw for comfort",
        "Abruptly stop all perioperative hydrocortisone doses",
      ],
      parameters: [
        "Nasal mustache dressing appearance, temperature, and signs of meningeal irritation (nuchal rigidity, headache)",
        "Hourly urine output, urine specific gravity, and serum sodium/osmolality",
      ],
      distractorParameters: [
        "Serum alpha-fetoprotein (AFP) levels",
        "Bilateral ankle-brachial index (ABI)",
        "Stool fat and fecal elastase",
      ],
    },
    q6Evaluate: {
      effective: [
        "Cessation of clear CSF nasal drainage following lumbar drain placement and dural sealing",
        "Decrease in urine output from 380 mL/hr to 85 mL/hr with specific gravity rising to 1.012 after DDAVP",
        "Normalization of serum potassium to 4.2 mEq/L and temperature to 37.1 °C",
      ],
      ineffective: [
        "Client request for a toothbrush and drinking straw (requires immediate education to use oral swabs and drink from a cup)",
        "Ongoing need for careful corticosteroid taper teaching prior to hospital discharge",
      ],
      unrelated: "History of penicillin anaphylaxis documented on the allergy band",
    },
  },
  {
    no: 10,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Physiological Adaptation",
    topic: "SIADH",
    title: "Case 10: Syndrome of Inappropriate Antidiuretic Hormone (SIADH) — Small-Cell Lung Cancer, Severe Hyponatremia & Seizure Prevention",
    difficulty: "difficult",
    summary:
      "A 64-year-old man with small-cell lung carcinoma develops ectopic ADH secretion (SIADH) presenting with oliguria, concentrated urine (SG 1.034), dilutional hyponatremia (Na+ 117 mEq/L), confusion, and impending hyponatremic seizures requiring controlled 3% hypertonic saline.",
    patient: {
      name: "harold Jenkins",
      age: "64 years",
      gender: "Male",
      setting: "Oncology Step-Down / ICU",
      chiefComplaint: "Headache, nausea, muscle cramps, confusion, and scant dark urine",
      history: "Recently diagnosed small-cell lung carcinoma (SCLC); 50-pack-year smoking history",
      meds: ["Cisplatin/etoposide chemotherapy cycle 1 completed 5 days ago", "Ondansetron 4 mg PO PRN"],
      allergies: "No known allergies",
      vitals: { Temperature: "36.8 °C (98.2 °F)", "Heart rate": "92/min, bounding", "Respiratory rate": "18/min", "Blood pressure": "152/90 mm Hg", SpO2: "94% on room air" },
    },
    vitalsTrend: [
      ["Serum Sodium", "117 mEq/L (C)", "115 mEq/L (C) with myoclonic jerks", "121 mEq/L (+6 mEq/L over 6 hr on 3% NaCl)"],
      ["Serum / Urine Osmolality", "Serum 244 (L) / Urine 680 (H)", "Serum 240 (L) / Urine 710 (H)", "Serum 256 / Urine 390 mOsm/kg"],
      ["Urine Output & Specific Gravity", "18 mL/hr, SG 1.034 (H)", "15 mL/hr, SG 1.036 (H)", "95 mL/hr, SG 1.014"],
      ["Neurological status", "Lethargic, headache, oriented ×2", "Acute confusion, facial twitching, hyporeflexia", "Alert, oriented ×4, headache resolved"],
      ["Daily Weight", "+1.9 kg over 24 hr (no peripheral edema)", "+2.1 kg", "-0.6 kg after free-water diuresis"],
    ],
    labRows: [
      ["Serum Sodium", "135–145 mEq/L", "117 mEq/L (C) → 115 mEq/L (C)", "121 mEq/L (safe +6 mEq/L rise)"],
      ["Serum Osmolality", "275–295 mOsm/kg", "244 mOsm/kg (L)", "256 mOsm/kg"],
      ["Urine Osmolality", "300–900 mOsm/kg (should be <100 in hyponatremia)", "680 mOsm/kg (inappropriately concentrated)", "390 mOsm/kg"],
      ["Urine Specific Gravity & Urine Na", "1.005–1.030 / <20 mEq/L", "SG 1.034 (H); Urine Na 54 mEq/L (H)", "SG 1.014"],
      ["BUN / Hematocrit", "10–20 mg/dL / 42–52%", "BUN 7 mg/dL (L); Hct 33% (L) [hemodilution]", "BUN 12 mg/dL; Hct 37%"],
    ],
    labsAndDiagnostics: [
      "SIADH Diagnostic Pattern ('Soaked Inside, Dry Outside'): Low Serum Na+ (115–117 mEq/L) & Low Serum Osmolality (244 mOsm/kg) paired with High Urine Specific Gravity (1.034), High Urine Osmolality (680 mOsm/kg), and High Urine Na+ (54 mEq/L)",
      "Paraneoplastic Trigger: Ectopic ADH (vasopressin) production by Small-Cell Lung Carcinoma (SCLC) causing pure renal free-water reabsorption",
      "Neurological Cerebral Edema Threshold: Serum Na+ < 120 mEq/L causes water movement into brain cells → headache, lethargy, confusion, decreased DTRs, seizures, coma",
      "Strict Sodium Correction Speed Limit: Raise serum Na+ by NO MORE THAN 6–8 mEq/L in 24 hours (maximum 8–10 mEq/L/24 hr) to prevent Osmotic Demyelination Syndrome (ODS / central pontine myelinolysis)",
      "Fluid Restriction & Pharmacology: Strict free-water restriction (500–800 mL/24 hr), 3% hypertonic saline via infusion pump for severe symptomatic hyponatremia, and V2-receptor antagonists (tolvaptan/conivaptan)",
    ],
    nursesNote0800:
      "64-year-old male with small-cell lung cancer admitted with worsening headache, nausea, muscle cramps, and confusion. Urine output over the past 4 hours has been only 72 mL (18 mL/hr) of dark concentrated urine with specific gravity 1.034. Daily weight is up 1.9 kg in 24 hours without peripheral pitting edema. BP 152/90 mm Hg, HR 92/min with bounding pulses. Initial serum sodium is 117 mEq/L and serum osmolality is 244 mOsm/kg.",
    hpNote:
      "Paraneoplastic SIADH secondary to small-cell lung carcinoma causing severe dilutional hyponatremia and early cerebral edema.",
    ordersText:
      "1. Strict fluid restriction of 600 mL/24 hours (include all oral fluids and medication flushes; use ice chips sparingly). 2. Institute seizure precautions (padded side rails, suction and airway equipment at bedside, bed in lowest position). 3. If neurological symptoms worsen or Na+ < 116 mEq/L, infuse 3% hypertonic sodium chloride at 30 mL/hr via programmable IV pump. 4. Target serum sodium increase of 4–6 mEq/L over the first 6 hours (DO NOT exceed 8 mEq/L increase in 24 hours). 5. Tolvaptan 15 mg PO once daily. 6. Check serum sodium q2h and daily weights.",
    nursesNote1015:
      "Client becomes increasingly disoriented (oriented ×1), complains of a severe throbbing headache, and exhibits facial and upper-extremity myoclonic twitching with diminished deep tendon reflexes. Repeat stat serum sodium has fallen to 115 mEq/L.",
    progressNote1130:
      "3% hypertonic sodium chloride was initiated via central/dedicated pump at 30 mL/hr along with oral tolvaptan 15 mg and strict 600 mL/24 hr fluid restriction. After 6 hours, repeat serum sodium has risen by 6 mEq/L from 115 to 121 mEq/L, urine output increased to 95 mL/hr (SG 1.014), myoclonic twitching and headache have resolved, and the 3% NaCl infusion rate was slowed per protocol so the 24-hour Na+ rise will not exceed 8 mEq/L.",
    ncjmmBlueprint: {
      recognizeCues: "Identify Na+ 117 → 115 mEq/L, serum osmolality 244 mOsm/kg, urine SG 1.034, oliguria (18 mL/hr), +1.9 kg weight gain, SCLC history, and myoclonic twitching.",
      analyzeCues: "Connect ectopic ADH release from small-cell lung cancer to excessive collecting-duct water reabsorption, hemodilution, and intracellular brain swelling.",
      prioritizeHypotheses: "Prioritize imminent hyponatremic tonic-clonic seizures/herniation while guarding against osmotic demyelination syndrome (ODS) from over-rapid correction.",
      generateSolutions: "Enforce strict fluid restriction (600 mL/24 hr), seizure precautions, slow 3% hypertonic saline via pump, V2 antagonist (tolvaptan), and q2h Na+ checks.",
      takeAction: "Initiate 3% hypertonic saline via infusion pump for Na+ 115 mEq/L with myoclonic twitching and cap the sodium correction rate at <= 8 mEq/L per 24 hours.",
      evaluateOutcomes: "Verify safe +6 mEq/L rise to 121 mEq/L with aquaresis (UOP 95 mL/hr, SG 1.014) and ensure 3% NaCl is slowed/stopped so ODS does not occur.",
    },
    pharmacologyAndAntidotes: [
      "3% Hypertonic Sodium Chloride: High-alert IV fluid indicated ONLY for severe symptomatic hyponatremia (Na+ < 120 mEq/L with confusion/seizures); must run on an infusion pump with q1–2h Na+ levels.",
      "Tolvaptan (Samsca) / Conivaptan (Vaprisol): Vasopressin V2-receptor antagonists ('vaptans') that promote aquaresis (excretion of free water without electrolyte loss); monitor liver function and Na+ rise speed.",
      "Furosemide (Lasix): May be paired with hypertonic saline once serum Na+ is partially raised to promote free-water excretion.",
      "Demeclocycline: Tetracycline derivative that induces nephrogenic ADH resistance in chronic SIADH (take on empty stomach; avoid with calcium/iron/dairy).",
    ],
    redFlagsAndComplications: [
      "Osmotic Demyelination Syndrome (ODS / Central Pontine Myelinolysis) caused by raising serum Na+ faster than 8–10 mEq/L in 24 hours (manifests 1–3 days later as dysarthria, dysphagia, spastic quadriparesis, 'locked-in' syndrome)",
      "Hyponatremic cerebral edema and generalized tonic-clonic seizures when serum Na+ drops below 115–120 mEq/L",
      "Administering 0.45% NaCl, D5W, or unrestricted tap water to a patient with SIADH (precipitates fatal water intoxication)",
      "Using tap-water enemas or excessive IV hypotonic flushes in a patient with SIADH",
    ],
    q1Recognize: {
      abnormalCues: [
        "Serum sodium of 117 mEq/L dropping to 115 mEq/L with serum osmolality 244 mOsm/kg",
        "Oliguria (18 mL/hr) with inappropriately concentrated urine (specific gravity 1.034, urine osmolality 680 mOsm/kg)",
        "Acute disorientation, throbbing headache, and facial/arm myoclonic twitching",
        "Weight gain of 1.9 kg in 24 hours with bounding pulses and history of small-cell lung carcinoma",
      ],
      normalCues: [
        "Oral temperature of 36.8 °C (98.2 °F)",
        "Respiratory rate of 18/min with SpO2 94% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Excessive ADH-mediated free-water retention",
      col2Label: "Dilutional hyponatremia & hemodilution",
      col3Label: "Hypo-osmolar cerebral edema",
      rows: [
        { text: "Urine specific gravity 1.034 and urine osmolality 680 mOsm/kg with UOP 18 mL/hr", col: "c1", explanation: "Unregulated ectopic ADH inserts aquaporin-2 channels in the renal collecting ducts, reabsorbing pure water and concentrating urine." },
        { text: "Daily weight gain of +1.9 kg with BP 152/90 mm Hg and bounding pulses", col: "c1", explanation: "Retained free water expands intravascular and intracellular fluid compartments." },
        { text: "Serum sodium 115 mEq/L, serum osmolality 244 mOsm/kg, and BUN 7 mg/dL", col: "c2", explanation: "Excess retained water dilutes extracellular sodium, serum osmolality, BUN, and hematocrit." },
        { text: "Throbbing headache, acute disorientation, and diminished deep tendon reflexes", col: "c3", explanation: "Hypotonic extracellular fluid shifts by osmosis into higher-osmolality brain neurons, causing cerebral edema." },
        { text: "Facial and upper-extremity myoclonic twitching", col: "c3", explanation: "Severe neuronal swelling at Na+ 115 mEq/L produces cortical irritability heralding imminent tonic-clonic seizures." },
      ],
    },
    q3Prioritize: {
      topRisk: "hyponatremic cerebral edema with generalized seizures and brain herniation",
      distractorRisks: ["hypernatremic cellular dehydration", "hypovolemic shock from polyuria", "hypokalemic paralysis"],
      evidence1: "serum sodium falling to 115 mEq/L with serum osmolality of 240 mOsm/kg",
      distractorEv1: ["oral temperature of 36.8 °C", "respiratory rate of 18/min"],
      evidence2: "new onset of facial and upper-extremity myoclonic twitching with worsening disorientation and throbbing headache",
      distractorEv2: ["absence of peripheral ankle edema", "completion of chemotherapy 5 days ago"],
    },
    q4Solutions: {
      indicated: [
        "Initiate 3% hypertonic sodium chloride via a programmable IV infusion pump and check serum sodium every 2 hours.",
        "Enforce a strict fluid restriction of 600 mL/24 hours and administer prescribed oral tolvaptan.",
        "Limit the serum sodium increase to 4–6 mEq/L over the first 6 hours and no more than 8 mEq/L in 24 hours.",
        "Maintain seizure precautions including padded side rails, low bed position, and bedside suction/oxygen.",
      ],
      contraindicated: [
        "Rapidly infuse 1,000 mL of 3% hypertonic saline over 1 hour to restore serum sodium from 115 to 140 mEq/L today.",
        "Encourage 2,500 mL of oral tap water daily to increase urine output above 30 mL/hr.",
      ],
    },
    q5Bowtie: {
      condition: "Paraneoplastic SIADH with Severe Symptomatic Hyponatremia",
      distractorConditions: ["Neurogenic Diabetes Insipidus", "Hyperosmolar Hyperglycemic State (HHS)", "Addisonian Adrenal Crisis"],
      actions: [
        "Infuse 3% hypertonic saline slowly via infusion pump and cap 24-hour Na+ rise at <= 8 mEq/L",
        "Enforce strict 600 mL/24 hr fluid restriction, maintain seizure precautions, and give tolvaptan",
      ],
      distractorActions: [
        "Infuse 0.45% hypotonic saline at 200 mL/hr to promote diuresis",
        "Administer desmopressin (DDAVP) 4 mcg IV push",
        "Correct serum sodium by 25 mEq/L within 4 hours",
      ],
      parameters: [
        "Serial serum sodium levels every 2 hours (ensuring rise <= 8 mEq/L/24 hr) and neurological signs of ODS or seizures",
        "Hourly urine output, urine specific gravity, and daily weights",
      ],
      distractorParameters: [
        "Serum amylase and fecal occult blood",
        "HbA1c and fasting lipid profile",
        "Left forearm AV fistula bruit",
      ],
    },
    q6Evaluate: {
      effective: [
        "Controlled increase in serum sodium from 115 mEq/L to 121 mEq/L (+6 mEq/L over 6 hours)",
        "Complete resolution of myoclonic twitching and headache with return to alert and oriented ×4",
        "Aquaresis achieved with urine output rising to 95 mL/hr and specific gravity decreasing from 1.036 to 1.014",
      ],
      ineffective: [
        "Any order to keep 3% hypertonic saline running at full rate after the 6–8 mEq/L daily target is already reached (risk of osmotic demyelination)",
        "Underlying small-cell lung carcinoma requiring ongoing oncology management to control ectopic ADH production",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },
  {
    no: 11,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Physiological Adaptation",
    topic: "Diabetes Insipidus (DI)",
    title: "Case 11: Diabetes Insipidus (Central DI) — Post-Craniotomy Massive Polyuria, Hypernatremia & Desmopressin Titration",
    difficulty: "moderate",
    summary:
      "A 34-year-old man 24 hours post-craniotomy for a suprasellar tumor develops central diabetes insipidus with massive dilute polyuria (650 mL/hr, SG 1.001), polydipsia, hypernatremia (Na+ 156 mEq/L), and hypovolemic hypotension.",
    patient: {
      name: "Devon Brooks",
      age: "34 years",
      gender: "Male",
      setting: "Neurosurgical ICU",
      chiefComplaint: "Unquenchable thirst, dry mouth, dizziness, and passing huge volumes of clear water-like urine",
      history: "Craniopharyngioma resection via craniotomy 24 hours ago; no history of diabetes mellitus",
      meds: ["Dexamethasone 4 mg IV q6h", "Famotidine 20 mg IV daily"],
      allergies: "Codeine (nausea)",
      vitals: { Temperature: "37.5 °C (99.5 °F)", "Heart rate": "124/min", "Respiratory rate": "20/min", "Blood pressure": "88/52 mm Hg", SpO2: "98% on room air" },
    },
    vitalsTrend: [
      ["Urine Output (hourly)", "520 mL/hr", "650 mL/hr (clear like tap water)", "90 mL/hr (after IV DDAVP & hypotonic fluid)"],
      ["Urine Specific Gravity & Osmolality", "SG 1.002 / Osm 82 mOsm/kg", "SG 1.001 (L) / Osm 68 mOsm/kg (L)", "SG 1.014 / Osm 410 mOsm/kg"],
      ["Serum Sodium & Osmolality", "Na 151 mEq/L (H) / Osm 312", "Na 156 mEq/L (C) / Osm 324 mOsm/kg (H)", "Na 147 mEq/L / Osm 298 mOsm/kg"],
      ["Blood pressure & Heart rate", "96/58 mm Hg, HR 114/min", "88/52 mm Hg, HR 124/min", "118/74 mm Hg, HR 82/min"],
      ["Daily Weight", "-2.8 kg in 16 hours", "-3.4 kg", "-0.4 kg from baseline"],
    ],
    labRows: [
      ["Urine Specific Gravity", "1.005–1.030", "1.001 (L) [Diagnostic hallmark < 1.005]", "1.014"],
      ["Urine Osmolality", "300–900 mOsm/kg", "68 mOsm/kg (L) [< 200 mOsm/kg]", "410 mOsm/kg"],
      ["Serum Sodium", "135–145 mEq/L", "156 mEq/L (C)", "147 mEq/L (gradual safe reduction)"],
      ["Serum Osmolality", "275–295 mOsm/kg", "324 mOsm/kg (H)", "298 mOsm/kg"],
      ["Point-of-Care Blood Glucose", "70–110 mg/dL", "98 mg/dL (normal — rules out osmotic diuresis of DM)", "102 mg/dL"],
    ],
    labsAndDiagnostics: [
      "Diabetes Insipidus Diagnostic Pattern ('Dry Inside, Soaked Outside'): High Serum Na+ (156 mEq/L) & High Serum Osmolality (324 mOsm/kg) paired with Very Low Urine Specific Gravity (1.001; < 1.005) and Low Urine Osmolality (68 mOsm/kg; < 200 mOsm/kg)",
      "Massive Polyuria: Urine output > 250 mL/hr (> 4–20 L/day) of crystal-clear urine accompanied by intense polydipsia and acute weight loss (-3.4 kg)",
      "Normal Blood Glucose (98 mg/dL): Crucial differentiator confirming ADH deficiency (Diabetes Insipidus) rather than hyperglycemic osmotic diuresis (Diabetes Mellitus)",
      "Desmopressin (DDAVP) vs. Nephrogenic DI: Central/neurogenic DI responds dramatically to exogenous desmopressin (synthetic ADH); nephrogenic DI (caused by lithium or hypercalcemia) does not respond to ADH and is treated with thiazide diuretics + low-sodium diet",
      "Free-Water Replacement & Desmopressin Toxicity Watch: Replace free water with hypotonic IV fluids (D5W or 0.45% NaCl) once hemodynamically supported; monitor for DDAVP over-treatment (water intoxication: headache, drowsiness, hyponatremia, sudden weight gain)",
    ],
    nursesNote0800:
      "34-year-old male 24 hours post-craniotomy for craniopharyngioma complains of extreme, unquenchable thirst and dizziness. Over the past 2 hours his Foley catheter drained 1,170 mL (520 mL then 650 mL/hr) of crystal-clear, colorless urine. Urine specific gravity is 1.001. Skin turgor is tenting, oral mucosa is cracked and dry, and weight has dropped 3.4 kg since yesterday. BP is 88/52 mm Hg, HR 124/min. Serum Na+ is 156 mEq/L, serum osmolality 324 mOsm/kg, and blood glucose 98 mg/dL.",
    hpNote:
      "Acute central (neurogenic) Diabetes Insipidus secondary to hypothalamic-posterior pituitary surgical trauma, resulting in profound free-water loss, hypovolemic shock, and hypernatremia.",
    ordersText:
      "1. Administer desmopressin (DDAVP) 2 mcg IV slow push over 2 minutes now. 2. Infuse 0.9% NaCl 500 mL bolus to stabilize immediate hypotension, then infuse 0.45% sodium chloride (hypotonic saline) or D5W titrated mL-for-mL to match hourly urine output. 3. Allow unrestricted oral water intake as tolerated. 4. Lower serum sodium gradually by no more than 0.5 mEq/L/hr (max 10–12 mEq/L per 24 hours) to prevent cerebral edema. 5. Hourly urine output, urine specific gravity, and q4h serum sodium.",
    nursesNote1015:
      "Prior to DDAVP administration, client becomes lightheaded and lethargic with Na+ 156 mEq/L, BP 88/52 mm Hg, HR 124/min, and UOP 650 mL/hr (SG 1.001).",
    progressNote1130:
      "Following IV desmopressin 2 mcg and free-water replacement, hourly urine output decreased from 650 mL/hr to 90 mL/hr and urine specific gravity increased from 1.001 to 1.014. BP improved to 118/74 mm Hg, HR 82/min, and serum sodium decreased gradually from 156 to 147 mEq/L. Client asks what warning signs he should watch for when using his prescribed intranasal desmopressin spray at home.",
    ncjmmBlueprint: {
      recognizeCues: "Identify polyuria of 650 mL/hr of clear water-like urine, urine SG 1.001, urine osmolality 68 mOsm/kg, serum Na+ 156 mEq/L, serum osmolality 324 mOsm/kg, BP 88/52, and weight loss of 3.4 kg.",
      analyzeCues: "Contrast DI ('Dry Inside': high serum Na/osmolality, low urine SG < 1.005) with SIADH ('Soaked Inside') and note normal BG (98 mg/dL) rules out DM.",
      prioritizeHypotheses: "Prioritize hypovolemic shock and hypernatremic neuronal shrinkage/intracranial hemorrhage from massive unreplaced free-water loss.",
      generateSolutions: "Administer IV desmopressin (DDAVP), replace free water with hypotonic IV fluids (0.45% NaCl / D5W) + oral water, and lower Na+ gradually (<= 10–12 mEq/L/24 hr).",
      takeAction: "Give IV desmopressin 2 mcg immediately, replace volume and free water mL-for-mL, and track hourly UOP and urine specific gravity.",
      evaluateOutcomes: "Confirm UOP reduction to 90 mL/hr and SG rise to 1.014 while educating the client to report headache, confusion, or sudden weight gain (signs of DDAVP water intoxication).",
    },
    pharmacologyAndAntidotes: [
      "Desmopressin Acetate (DDAVP — IV, subcut, PO, or intranasal): Synthetic vasopressin (ADH) selective for V2 renal receptors without V1 vasoconstrictor effects; dramatically reduces urine volume and raises urine specific gravity.",
      "Hypotonic IV Fluids (D5W or 0.45% NaCl): Replaces pure free water lost in dilute urine; avoid rapid correction of hypernatremia (> 10–12 mEq/L/24 hr) to prevent rebound cerebral edema.",
      "Hydrochlorothiazide + Amiloride / Indomethacin: Used ONLY for Nephrogenic DI (e.g., lithium-induced), where renal tubules are insensitive to ADH/DDAVP.",
      "DDAVP Overdose / Toxicity Sign: Water intoxication and iatrogenic SIADH (headache, listlessness, nausea, hyponatremia, weight gain).",
    ],
    redFlagsAndComplications: [
      "Hypovolemic circulatory collapse and tachycardia from losing 500–1,000 mL/hr of free water",
      "Hypernatremic encephalopathy (serum Na+ > 155 mEq/L causing brain cell shrinkage, lethargy, seizures, and subdural capillary tearing)",
      "Over-rapid lowering of serum sodium (> 10–12 mEq/L in 24 hours) causing water influx into brain cells and cerebral edema",
      "Restricting fluids in a client with Diabetes Insipidus (causes rapid, fatal hypernatremic dehydration)",
    ],
    q1Recognize: {
      abnormalCues: [
        "Urine output of 650 mL/hr of colorless urine with urine specific gravity 1.001 and urine osmolality 68 mOsm/kg",
        "Serum sodium of 156 mEq/L and serum osmolality of 324 mOsm/kg",
        "Hypotension (BP 88/52 mm Hg), tachycardia (HR 124/min), and acute 3.4 kg weight loss in 16 hours",
        "Extreme unquenchable thirst (polydipsia), tenting skin turgor, and cracked oral mucosa 24 hours post-craniotomy",
      ],
      normalCues: [
        "Point-of-care blood glucose of 98 mg/dL",
        "Pulse oximetry reading of 98% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Posterior pituitary ADH deficiency (lack of renal water reabsorption)",
      col2Label: "Hyperosmolar dehydration & intravascular volume depletion",
      col3Label: "Exclusion of Diabetes Mellitus osmotic diuresis",
      rows: [
        { text: "Urine output 650 mL/hr with urine specific gravity 1.001 and urine osmolality 68 mOsm/kg", col: "c1", explanation: "Without ADH, the distal renal tubules and collecting ducts remain impermeable to water, excreting massive volumes of dilute urine." },
        { text: "Serum sodium 156 mEq/L and serum osmolality 324 mOsm/kg", col: "c2", explanation: "Loss of pure free water leaves behind concentrated extracellular solutes, producing hypernatremia and hyperosmolality." },
        { text: "BP 88/52 mm Hg, HR 124/min, and 3.4 kg weight loss over 16 hours", col: "c2", explanation: "Unreplaced urinary water loss depletes extracellular and intravascular volume, causing hypovolemic shock." },
        { text: "Extreme polydipsia and lethargic confusion", col: "c2", explanation: "High plasma osmolality stimulates hypothalamic osmoreceptors (thirst) and shrinks brain neurons." },
        { text: "Point-of-care blood glucose of 98 mg/dL", col: "c3", explanation: "Normal blood glucose proves the polyuria is caused by ADH deficiency (Diabetes Insipidus) rather than glucosuria." },
      ],
    },
    q3Prioritize: {
      topRisk: "hypovolemic circulatory shock and hypernatremic encephalopathy",
      distractorRisks: ["water intoxication and dilutional hyponatremia", "diabetic ketoacidosis", "hyperkalemic sine-wave arrest"],
      evidence1: "urine output of 650 mL/hr with specific gravity 1.001 and a 3.4 kg weight loss",
      distractorEv1: ["point-of-care glucose of 98 mg/dL", "codeine allergy history"],
      evidence2: "blood pressure of 88/52 mm Hg, HR 124/min, and serum sodium of 156 mEq/L",
      distractorEv2: ["SpO2 of 98% on room air", "scheduled famotidine dose"],
    },
    q4Solutions: {
      indicated: [
        "Administer prescribed desmopressin (DDAVP) 2 mcg IV slow push immediately.",
        "Replace fluid losses with prescribed IV fluids (initial hemodynamic stabilization followed by hypotonic 0.45% NaCl or D5W matched to urine output) and allow free access to oral water.",
        "Lower the serum sodium gradually (no more than 0.5 mEq/L/hr or 10–12 mEq/L per 24 hours) to prevent rebound cerebral edema.",
        "Monitor hourly urine output, urine specific gravity, daily weights, and q4h serum sodium levels.",
      ],
      contraindicated: [
        "Place the client on a strict 500 mL/24 hr fluid restriction and administer oral tolvaptan.",
        "Infuse 3% hypertonic sodium chloride at 50 mL/hr to maintain blood pressure.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Central (Neurogenic) Diabetes Insipidus",
      distractorConditions: ["Syndrome of Inappropriate ADH (SIADH)", "Diabetic Ketoacidosis (DKA)", "Cerebral Salt Wasting Syndrome"],
      actions: [
        "Administer IV desmopressin (DDAVP) 2 mcg as prescribed",
        "Replace free water with hypotonic fluids/oral water while lowering Na+ gradually (<= 10–12 mEq/L/24 hr)",
      ],
      distractorActions: [
        "Restrict all oral and IV fluids to 600 mL/24 hours",
        "Infuse 3% hypertonic saline IV bolus",
        "Administer intravenous regular insulin at 0.1 units/kg/hr",
      ],
      parameters: [
        "Hourly urine output and urine specific gravity (target SG 1.005–1.030)",
        "Serial serum sodium/osmolality, blood pressure, and daily weight",
      ],
      distractorParameters: [
        "Serum troponin and D-dimer",
        "Urine ketones and arterial anion gap",
        "Fecal calprotectin levels",
      ],
    },
    q6Evaluate: {
      effective: [
        "Decrease in hourly urine output from 650 mL/hr to 90 mL/hr",
        "Increase in urine specific gravity from 1.001 to 1.014 and urine osmolality to 410 mOsm/kg",
        "Restoration of blood pressure to 118/74 mm Hg with controlled serum sodium reduction from 156 to 147 mEq/L",
      ],
      ineffective: [
        "Knowledge deficit regarding home intranasal desmopressin toxicity (must teach client to report headache, drowsiness, or sudden weight gain)",
        "Serum sodium of 147 mEq/L still requiring continued gradual free-water titration over the next 12 hours",
      ],
      unrelated: "History of nausea with codeine analgesia",
    },
  },
  {
    no: 12,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Physiological Adaptation",
    topic: "Hyperosmolar Hyperglycemic State (HHS)",
    title: "Case 12: Hyperosmolar Hyperglycemic State (HHS) — Extreme Hyperglycemia (920 mg/dL), Profound Dehydration & Absence of Ketosis",
    difficulty: "difficult",
    summary:
      "A 76-year-old man with type 2 diabetes in a nursing home develops HHS with blood glucose 920 mg/dL, serum osmolality 368 mOsm/kg, absent ketosis, normal arterial pH (7.36), focal neurological deficits mimicking stroke, and severe hypovolemic shock.",
    patient: {
      name: "Walter Cunningham",
      age: "76 years",
      gender: "Male",
      setting: "Emergency Department to Medical ICU",
      chiefComplaint: "Progressive obtundation, extreme dehydration, and focal left-arm twitching over 5 days",
      history: "Type 2 diabetes mellitus, hypertension, mild vascular cognitive impairment; had a urinary tract infection and poor oral water intake for 5 days at skilled nursing facility",
      meds: ["Glipizide 10 mg PO daily", "Amlodipine 5 mg PO daily"],
      allergies: "No known allergies",
      vitals: { Temperature: "37.7 °C (99.9 °F)", "Heart rate": "132/min, thready", "Respiratory rate": "20/min, normal depth (no Kussmaul)", "Blood pressure": "82/46 mm Hg", SpO2: "95% on room air" },
    },
    vitalsTrend: [
      ["Blood pressure", "82/46 mm Hg", "106/64 mm Hg (after 1.5 L 0.9% NaCl)", "124/76 mm Hg"],
      ["Heart rate", "132/min", "104/min", "84/min"],
      ["Serum Glucose", "920 mg/dL (C)", "680 mg/dL (after fluid resuscitation alone)", "280 mg/dL (on low-dose IV regular insulin + D5-0.45% NaCl)"],
      ["Effective Serum Osmolality", "368 mOsm/kg (C)", "342 mOsm/kg (H)", "302 mOsm/kg"],
      ["Neurological status", "Obtunded, GCS 10, focal left-arm myoclonus", "Lethargic but localizes and speaks words, GCS 13", "Alert and oriented ×3 (baseline), GCS 15"],
    ],
    labRows: [
      ["Serum Glucose", "70–110 mg/dL", "920 mg/dL (C) [Hallmark > 600 mg/dL]", "280 mg/dL"],
      ["Serum Osmolality", "275–295 mOsm/kg", "368 mOsm/kg (C) [Hallmark > 320 mOsm/kg]", "302 mOsm/kg"],
      ["Arterial pH / HCO3 / Ketones", "7.35–7.45 / 22–26 / Neg", "pH 7.36 / HCO3 22 mEq/L / Serum ketones NEGATIVE", "pH 7.39 / HCO3 24 mEq/L / Negative ketones"],
      ["BUN / Serum Creatinine", "10–20 / 0.7–1.3 mg/dL", "BUN 74 mg/dL (H) / Cr 2.6 mg/dL (H) [prerenal]", "BUN 28 mg/dL / Cr 1.2 mg/dL"],
      ["Serum Sodium / Potassium", "135–145 / 3.5–5.0 mEq/L", "Measured Na 138 (Corrected Na 151 mEq/L); K+ 4.2 mEq/L", "Na 142 mEq/L; K+ 4.3 mEq/L"],
    ],
    labsAndDiagnostics: [
      "HHS vs. DKA Distinguishing Triad: 1) Extreme Hyperglycemia (> 600 mg/dL; here 920 mg/dL), 2) Extreme Serum Hyperosmolality (> 320 mOsm/kg; here 368 mOsm/kg), 3) ABSENCE of significant ketosis or acidosis (pH > 7.30, HCO3 > 18 mEq/L, no Kussmaul respirations)",
      "Why No Ketosis in HHS: Type 2 DM retains just enough endogenous basal insulin to inhibit hepatic lipolysis/ketogenesis, but not enough to prevent severe hyperglycemia",
      "Profound Fluid Deficit (8–12 Liters!): Because HHS develops slowly over days to weeks without acute acidosis vomiting, osmotic diuresis causes massive dehydration (roughly twice the fluid deficit of DKA) and higher mortality (10–20%)",
      "Profound Neurological Manifestations: Serum osmolality > 350 mOsm/kg draws water out of cerebral neurons, causing obtundation, coma, focal seizures, or hemiparesis that resolves once osmolality normalizes",
      "Priority #1 Treatment: Aggressive 0.9% NaCl IV fluid resuscitation FIRST (lowers glucose substantially by restoring GFR before insulin is even started), followed by potassium replacement and low-dose IV regular insulin; switch to D5-0.45% NaCl when glucose reaches 250–300 mg/dL",
    ],
    nursesNote0800:
      "76-year-old male transferred from a skilled nursing facility after 5 days of declining oral intake, progressive confusion, and large volumes of urine saturating his briefs. On arrival he is obtunded (GCS 10) with intermittent focal twitching of the left hand. Skin is tented and leathery dry; eyeballs are sunken and soft. Respirations are 20/min and normal depth without fruity odor. BP is 82/46 mm Hg, HR 132/min. Stat labs show serum glucose 920 mg/dL, serum osmolality 368 mOsm/kg, pH 7.36, HCO3 22 mEq/L, negative serum ketones, BUN 74 mg/dL, Cr 2.6 mg/dL, and K+ 4.2 mEq/L.",
    hpNote:
      "Hyperosmolar Hyperglycemic State (HHS) precipitated by an underlying UTI and impaired thirst/water access in an older adult with type 2 diabetes. Estimated total-body fluid deficit is 9–10 liters.",
    ordersText:
      "1. Infuse 0.9% sodium chloride 1,000 mL IV over 1 hour STAT, then 500 mL/hr × 2 hours while assessing lung sounds and hemodynamics. 2. Transition to 0.45% NaCl with 20 mEq KCl/L once BP stabilizes (corrected serum Na+ is 151 mEq/L). 3. After initial 1,000 mL fluid bolus, start continuous IV regular insulin infusion at 0.05–0.1 units/kg/hr (lower osmolality by <= 3 mOsm/kg/hr). 4. When serum glucose reaches 250–300 mg/dL, change IV fluid to D5-0.45% NaCl to maintain glucose at 250–300 mg/dL until mental status is fully alert and osmolality < 315 mOsm/kg. 5. Subcut enoxaparin 40 mg daily (high thrombosis risk from hyperviscosity).",
    nursesNote1015:
      "After the first 1,500 mL of 0.9% NaCl alone, BP has risen from 82/46 to 106/64 mm Hg, urine output is 65 mL/hr, and serum glucose has dropped from 920 to 680 mg/dL via restored renal filtration. Continuous IV regular insulin infusion is now running with 0.45% NaCl + 20 mEq KCl/L.",
    progressNote1130:
      "At 1130, serum glucose has reached 280 mg/dL and serum osmolality is 302 mOsm/kg. IV fluids were switched to D5-0.45% NaCl while keeping the low-dose IV regular insulin drip running. Client is now awake, alert, and oriented ×3 (his baseline), focal left-hand twitching has resolved, BP is 124/76 mm Hg, HR 84/min, K+ 4.3 mEq/L, and creatinine improved from 2.6 to 1.2 mg/dL.",
    ncjmmBlueprint: {
      recognizeCues: "Identify glucose 920 mg/dL, serum osmolality 368 mOsm/kg, pH 7.36, HCO3 22, negative ketones, no Kussmaul respirations, BP 82/46, BUN 74/Cr 2.6, and obtundation with focal twitching.",
      analyzeCues: "Differentiate HHS from DKA: type 2 DM retains enough endogenous insulin to prevent lipolysis/ketosis (pH 7.36, negative ketones), but weeks of osmotic diuresis cause a 9–10 L fluid deficit and hyperosmolar coma.",
      prioritizeHypotheses: "Prioritize hypovolemic circulatory collapse, thromboembolism from hyperviscosity, and cerebral edema if osmolality is dropped too fast (> 3 mOsm/kg/hr).",
      generateSolutions: "Prioritize aggressive 0.9% NaCl volume resuscitation FIRST, followed by low-dose IV regular insulin, potassium supplementation, DVT prophylaxis, and D5 addition at glucose 250–300 mg/dL.",
      takeAction: "Infuse 0.9% NaCl bolus first, transition to 0.45% NaCl + KCl with IV regular insulin, and add 5% dextrose once glucose reaches 280 mg/dL.",
      evaluateOutcomes: "Confirm return to baseline mental status (GCS 15, oriented ×3), resolution of prerenal AKI (Cr 2.6 → 1.2), and gradual osmolality normalization to 302 mOsm/kg.",
    },
    pharmacologyAndAntidotes: [
      "0.9% Sodium Chloride (followed by 0.45% NaCl): Absolute priority #1 in HHS; patients have an 8–12 L fluid deficit, and fluid replacement alone markedly lowers blood glucose and improves tissue perfusion.",
      "Low-Dose Continuous IV Regular Insulin: Started AFTER initial fluid bolus and K+ verification; rate titrated so serum osmolality drops by no more than 3 mOsm/kg/hr.",
      "D5-0.45% NaCl Transition at Glucose 250–300 mg/dL: Maintains blood glucose between 250 and 300 mg/dL until serum osmolality is < 315 mOsm/kg and the client is mentally alert (prevents cerebral edema).",
      "Enoxaparin / Prophylactic Anticoagulation: Extreme hypertonicity and dehydration cause severe blood hyperviscosity and high risk for DVT/PE/stroke.",
    ],
    redFlagsAndComplications: [
      "Starting high-dose IV insulin before aggressive isotonic fluid resuscitation in HHS (shifts remaining extracellular water alongside glucose into cells, precipitating fatal vascular collapse)",
      "Cerebral edema from dropping serum osmolality > 3 mOsm/kg/hr or dropping glucose below 250 mg/dL before brain idiogenic osmoles clear",
      "Arterial or venous thrombosis (stroke, MI, PE, mesenteric ischemia) due to extreme blood hyperviscosity",
      "Hypokalemia once insulin and fluids restore intracellular shift and kaliuresis",
    ],
    q1Recognize: {
      abnormalCues: [
        "Extreme hyperglycemia (920 mg/dL) and severe hyperosmolality (368 mOsm/kg)",
        "Profound hypotension (BP 82/46 mm Hg), tachycardia (132/min), and prerenal azotemia (BUN 74 mg/dL, Cr 2.6 mg/dL)",
        "Obtundation (GCS 10) with intermittent focal left-hand myoclonic twitching",
        "Normal arterial pH (7.36), HCO3 22 mEq/L, and negative serum ketones despite glucose 920 mg/dL",
      ],
      normalCues: [
        "Respiratory rate of 20/min with normal depth and absence of Kussmaul breathing",
        "Initial serum potassium of 4.2 mEq/L",
      ],
    },
    q2Analyze: {
      col1Label: "Hallmark distinction of HHS from DKA",
      col2Label: "Profound osmotic diuresis & 9–10 L fluid deficit",
      col3Label: "Hyperosmolar neuronal dehydration",
      rows: [
        { text: "Arterial pH 7.36, HCO3 22 mEq/L, negative serum ketones, and no Kussmaul respirations", col: "c1", explanation: "In HHS, residual basal endogenous insulin prevents adipose lipolysis and ketogenesis, so metabolic acidosis does not occur." },
        { text: "Serum glucose 920 mg/dL and effective serum osmolality 368 mOsm/kg", col: "c1", explanation: "Glucose > 600 mg/dL and osmolality > 320 mOsm/kg without ketosis define HHS." },
        { text: "BP 82/46 mm Hg, HR 132/min, BUN 74 mg/dL, Cr 2.6 mg/dL, and sunken soft eyeballs", col: "c2", explanation: "Days of insidious glucosuric osmotic diuresis produce an 8–12 L water deficit and prerenal acute kidney injury." },
        { text: "Measured Na+ 138 mEq/L corresponding to a true corrected Na+ of 151 mEq/L", col: "c2", explanation: "Severe hyperglycemia draws water into the vascular space, masking severe underlying free-water depletion." },
        { text: "Obtundation (GCS 10) and focal left-hand myoclonic twitching", col: "c3", explanation: "Extracellular osmolality of 368 mOsm/kg pulls water out of cerebral cortical neurons, causing reversible encephalopathy and focal motor signs." },
      ],
    },
    q3Prioritize: {
      topRisk: "hypovolemic circulatory collapse if IV insulin is started before aggressive isotonic fluid resuscitation",
      distractorRisks: ["severe ketoacidotic Kussmaul fatigue", "fluid overload from the first 500 mL of saline", "hypoglycemic coma at a glucose of 280 mg/dL"],
      evidence1: "blood pressure of 82/46 mm Hg, HR 132/min, and BUN 74 mg/dL / Cr 2.6 mg/dL",
      distractorEv1: ["arterial pH of 7.36", "bicarbonate of 22 mEq/L"],
      evidence2: "serum osmolality of 368 mOsm/kg where driving glucose into cells without prior fluid expansion pulls remaining water out of the vascular space",
      distractorEv2: ["temperature of 37.7 °C", "home use of amlodipine 5 mg"],
    },
    q4Solutions: {
      indicated: [
        "Infuse 0.9% sodium chloride 1,000 mL IV over the first hour as the #1 priority before starting the IV insulin infusion.",
        "Once initial hemodynamic stability is achieved, transition to 0.45% NaCl with potassium chloride and start a low-dose IV regular insulin drip.",
        "Limit the decrease in serum osmolality to <= 3 mOsm/kg/hr and switch to D5-0.45% NaCl when blood glucose reaches 250–300 mg/dL.",
        "Administer prescribed prophylactic subcutaneous enoxaparin and monitor hourly urine output, lung sounds, and mental status.",
      ],
      contraindicated: [
        "Administer an immediate 25-unit IV push of regular insulin before hanging any IV fluids.",
        "Administer IV sodium bicarbonate 100 mEq to correct the client's acid-base balance.",
      ],
    },
    q5Bowtie: {
      condition: "Hyperosmolar Hyperglycemic State (HHS)",
      distractorConditions: ["Diabetic Ketoacidosis (DKA)", "Acute Ischemic Middle Cerebral Artery Stroke", "Syndrome of Inappropriate ADH (SIADH)"],
      actions: [
        "Resuscitate first with 0.9% NaCl IV bolus, then transition to 0.45% NaCl + KCl with low-dose IV regular insulin",
        "Add 5% dextrose (D5-0.45% NaCl) when glucose reaches 250–300 mg/dL and provide DVT prophylaxis",
      ],
      distractorActions: [
        "Give high-dose IV insulin push prior to starting intravenous fluids",
        "Restrict all fluids to 800 mL/24 hours",
        "Administer IV sodium bicarbonate for the arterial pH of 7.36",
      ],
      parameters: [
        "Serial serum glucose and effective serum osmolality (target reduction <= 3 mOsm/kg/hr)",
        "Mental status (GCS), blood pressure, hourly urine output, and serum potassium",
      ],
      distractorParameters: [
        "Serum beta-hydroxybutyrate as the sole endpoint for stopping fluids",
        "24-hour urine catecholamines",
        "Peak inspiratory pressure on mechanical ventilation",
      ],
    },
    q6Evaluate: {
      effective: [
        "Return of neurological status from obtunded (GCS 10) to alert and oriented ×3 (GCS 15) with resolution of focal twitching",
        "Controlled reduction of serum glucose to 280 mg/dL and serum osmolality from 368 to 302 mOsm/kg",
        "Resolution of hypotension (BP 124/76 mm Hg) and improvement of prerenal creatinine from 2.6 to 1.2 mg/dL",
      ],
      ineffective: [
        "Underlying urinary tract infection and skilled-nursing hydration plan requiring antibiotic completion and caregiver education",
        "Need to maintain glucose around 250–280 mg/dL on D5-0.45% NaCl until osmolality is fully normalized below 295 mOsm/kg",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },
  {
    no: 13,
    systemGroup: "2. Endocrine System",
    system: "Endocrine",
    category: "Pharmacological and Parenteral Therapies",
    topic: "Thyroid Storm",
    title: "Case 13: Thyroid Storm (Thyrotoxic Crisis) — Extreme Hyperpyrexia, Tachyarrhythmia, PTU-Before-Iodine Rule & Aspirin Contraindication",
    difficulty: "advanced",
    summary:
      "A 31-year-old woman with untreated Graves disease develops acute thyroid storm (temperature 40.4 °C, HR 168/min, agitation, systolic hypertension) Requiring propranolol, propylthiouracil (PTU) strictly 1 hour BEFORE Lugol's iodine, hydrocortisone, and active cooling without aspirin.",
    patient: {
      name: "Sienna Vance",
      age: "31 years",
      gender: "Female",
      setting: "Emergency Department to Medical ICU",
      chiefComplaint: "Burning fever, racing heart, severe tremors, diarrhea, and extreme agitation after an acute dental abscess",
      history: "Graves disease (hyperthyroidism) with exophthalmos and goiter; stopped taking methimazole 3 months ago; acute dental infection 2 days ago",
      meds: ["Methimazole 15 mg PO daily (non-adherent × 3 months)"],
      allergies: "No known allergies",
      vitals: { Temperature: "40.4 °C (104.7 °F)", "Heart rate": "168/min, atrial fibrillation with RVR", "Respiratory rate": "28/min", "Blood pressure": "176/68 mm Hg (widened pulse pressure)", SpO2: "94% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "40.4 °C (104.7 °F)", "39.4 °C (102.9 °F)", "37.7 °C (99.9 °F)"],
      ["Heart rate & Rhythm", "168/min, AFib with RVR", "132/min after IV propranolol", "92/min, sinus rhythm"],
      ["Blood pressure", "176/68 mm Hg", "148/74 mm Hg", "124/76 mm Hg"],
      ["Neurological status", "Delirious, restless, fine hand tremors", "Anxious but coherent", "Calm, alert and oriented ×4"],
      ["Medication sequence status", "PTU 600 mg PO given at 0815", "Lugol's iodine given at 0930 (1 hr after PTU)", "Maintenance PTU, propranolol, hydrocortisone"],
    ],
    labRows: [
      ["TSH (Thyroid-Stimulating Hormone)", "0.4–4.5 mIU/L", "< 0.01 mIU/L (C) [Undetectable]", "< 0.01 mIU/L"],
      ["Free T4 (Thyroxine) & Free T3", "0.8–1.8 ng/dL / 2.3–4.2 pg/mL", "Free T4 6.4 ng/dL (C); Free T3 18.2 pg/mL (C)", "Free T4 4.1 ng/dL; Free T3 9.4 pg/mL"],
      ["12-Lead ECG", "Normal sinus rhythm", "Atrial fibrillation with rapid ventricular response (168/min)", "Sinus rhythm at 92/min"],
      ["WBC Count & Neutrophils", "4.5–11.0 × 10³/µL", "14.2 × 10³/µL (H) [dental abscess trigger]", "11.8 × 10³/µL (no PTU agranulocytosis)"],
      ["Hepatic AST / ALT", "10–40 U/L", "AST 34 U/L / ALT 28 U/L", "AST 36 U/L / ALT 30 U/L"],
    ],
    labsAndDiagnostics: [
      "Thyroid Storm Clinical Triad: 1) Extreme Hyperpyrexia (> 39.5–41 °C; here 40.4 °C), 2) Extreme Tachycardia / AFib with RVR (> 140/min; here 168/min) & High-Output Heart Failure, 3) CNS Agitation / Delirium / Psychosis + GI Diarrhea/Vomiting",
      "Endocrine Lab Profile: Undetectable TSH (< 0.01 mIU/L) with markedly elevated Free T4 (6.4 ng/dL) and Free T3 (18.2 pg/mL)",
      "CRITICAL Medication Sequencing Rule: Administer Propylthiouracil (PTU) or Methimazole AT LEAST 1 HOUR BEFORE administering Potassium Iodide (SSKI / Lugol's solution) so iodine is not used by the thyroid gland to synthesize even more thyroid hormone",
      "ABSOLUTE Aspirin (Salicylate) Contraindication: NEVER give aspirin for fever in thyroid storm—salicylates displace T3/T4 from thyroxine-binding globulin (TBG), acutely increasing free circulating thyroid hormone! Use acetaminophen + cooling blanket",
      "Propranolol & Hydrocortisone Synergy: Both propranolol (non-selective beta-blocker) and hydrocortisone (dexamethasone) block peripheral conversion of T4 into the more potent T3 while controlling adrenergic storm",
    ],
    nursesNote0800:
      "31-year-old female with untreated Graves disease brought to ED with temperature 40.4 °C (104.7 °F), heart rate 168/min (atrial fibrillation with RVR), BP 176/68 mm Hg, profuse diaphoresis, lid lag with bilateral exophthalmos, an enlarged thyroid goiter with an audible bruit, watery diarrhea, and acute delirium. She stopped taking methimazole 3 months ago and developed an acute dental abscess 2 days ago.",
    hpNote:
      "Life-threatening Thyroid Storm (Burch-Wartofsky score > 65) precipitated by untreated Graves disease and acute dental infection.",
    ordersText:
      "1. Propylthiouracil (PTU) 600 mg PO/NG loading dose STAT, then 200 mg q4h. 2. Propranolol 1–2 mg IV slow push q15min PRN for HR > 120/min, then 60 mg PO q6h (verify no asthma history). 3. Saturated Solution of Potassium Iodide (SSKI / Lugol's solution) 5 drops PO q6h — ADMINISTER AT LEAST 1 HOUR AFTER PTU LOADING DOSE. 4. Hydrocortisone 100 mg IV q8h. 5. Acetaminophen 650 mg PO/PR q6h and hypothermia cooling blanket for fever (NO ASPIRIN/NSAIDs). 6. Humidified oxygen and IV D5-0.9% NaCl.",
    nursesNote1015:
      "At 0815, client received PTU 600 mg PO, IV propranolol 2 mg, IV hydrocortisone 100 mg, acetaminophen 650 mg, and a cooling blanket was applied. At 0930 (75 minutes after PTU), Lugol's iodine solution 5 drops was administered. By 1015, HR has slowed to 132/min and temperature is 39.4 °C. Family member at bedside offers to give the client two 325 mg aspirin tablets from her purse to bring the fever down faster.",
    progressNote1130:
      "Nurse immediately intercepted the family member and explained why aspirin is strictly contraindicated in thyroid storm. By 1130, temperature has decreased to 37.7 °C (99.9 °F), rhythm converted to sinus rhythm at 92/min, BP is 124/76 mm Hg, and the client is calm and oriented ×4. Nurse reviews discharge education on reporting sore throat or fever immediately while taking PTU or methimazole (agranulocytosis warning).",
    ncjmmBlueprint: {
      recognizeCues: "Identify T 40.4 °C, HR 168/min (AFib with RVR), BP 176/68, TSH < 0.01, Free T4 6.4, delirium, goiter bruit, exophthalmos, and stopped methimazole + dental infection.",
      analyzeCues: "Understand why PTU must precede Lugol's iodine by >= 1 hour (blocks new hormone synthesis before iodide load shuts down release) and why aspirin displaces T4/T3 from binding proteins.",
      prioritizeHypotheses: "Prioritize high-output cardiac arrest, malignant hyperthermia-like metabolic exhaustion, and thyrotoxic delirium.",
      generateSolutions: "Administer IV propranolol, PTU first, Lugol's iodine 1 hour AFTER PTU, IV hydrocortisone, and cooling blanket + acetaminophen (never aspirin).",
      takeAction: "Execute the PTU → 1-hour wait → Lugol's iodine sequence, give IV propranolol and hydrocortisone, and block the family from giving aspirin.",
      evaluateOutcomes: "Confirm defervescence to 37.7 °C and HR drop to 92/min while teaching the client to report any sore throat/fever on thioamides (agranulocytosis).",
    },
    pharmacologyAndAntidotes: [
      "Propylthiouracil (PTU): Preferred over methimazole in acute thyroid storm because PTU both blocks thyroid peroxidase synthesis AND inhibits peripheral T4-to-T3 conversion (Black-box warning: hepatotoxicity & agranulocytosis—report sore throat/fever).",
      "Potassium Iodide (Lugol's solution / SSKI): Inhibits proteolytic release of stored T3/T4 from the thyroid gland (Wolff-Chaikoff effect); MUST be given >= 1 hour AFTER PTU.",
      "Propranolol (Beta-Blocker): Controls life-threatening tachycardia/AFib, tremors, and agitation while inhibiting peripheral T4-to-T3 conversion (contraindicated in asthma/severe decompensated low-output HF).",
      "Acetaminophen (Avoid Aspirin!): Aspirin/salicylates compete with T3 and T4 for binding sites on thyroxine-binding globulin (TBG), raising free hormone levels and worsening thyroid storm.",
    ],
    redFlagsAndComplications: [
      "Administering Lugol's iodine before or simultaneously with PTU (fuels new thyroid hormone synthesis — Jod-Basedow phenomenon)",
      "Administering aspirin (ASA) for hyperpyrexia in thyroid storm (displaces T3/T4 from carrier proteins)",
      "High-output heart failure, pulmonary edema, and cardiogenic shock from sustained heart rates > 160/min",
      "Agranulocytosis (neutropenia) or acute liver failure from PTU/methimazole (sore throat, oral ulcers, fever, jaundice)",
    ],
    q1Recognize: {
      abnormalCues: [
        "Hyperpyrexia of 40.4 °C (104.7 °F) with profuse diaphoresis",
        "Atrial fibrillation with rapid ventricular response at 168/min and widened pulse pressure (176/68 mm Hg)",
        "Undetectable TSH (< 0.01 mIU/L) with Free T4 6.4 ng/dL and Free T3 18.2 pg/mL",
        "Acute delirium, tremors, watery diarrhea, and 3-month non-adherence to methimazole",
      ],
      normalCues: [
        "Baseline hepatic transaminases (AST 34 U/L, ALT 28 U/L)",
        "Absence of known medication allergies",
      ],
    },
    q2Analyze: {
      col1Label: "Hypermetabolic & hyperadrenergic crisis",
      col2Label: "Rationale for PTU-before-Iodine sequencing",
      col3Label: "Mechanism of Aspirin contraindication",
      rows: [
        { text: "Temperature 40.4 °C, HR 168/min (AFib), delirium, and diarrhea", col: "c1", explanation: "Massive free T3/T4 surges upregulate beta-adrenergic receptors and uncouple oxidative phosphorylation, causing extreme heat production and tachyarrhythmia." },
        { text: "TSH < 0.01 mIU/L with Free T4 6.4 ng/dL and Free T3 18.2 pg/mL", col: "c1", explanation: "Uncontrolled Graves autoantibodies stimulate the TSH receptor, flooding the circulation with free thyroid hormone and suppressing pituitary TSH." },
        { text: "Giving PTU 600 mg PO at least 1 hour prior to Lugol's iodine solution", col: "c2", explanation: "PTU must first block thyroid peroxidase organification so the subsequent high-dose iodide load stops hormone release rather than fueling new T4 synthesis." },
        { text: "Using propranolol and hydrocortisone together with PTU", col: "c2", explanation: "All three agents inhibit peripheral 5'-deiodinase conversion of T4 into the metabolically active T3 hormone." },
        { text: "Intercepting the family member's attempt to give 650 mg of aspirin for fever", col: "c3", explanation: "Salicylates displace T3 and T4 from thyroxine-binding globulin (TBG), acutely spiking free active thyroid hormone levels." },
      ],
    },
    q3Prioritize: {
      topRisk: "high-output cardiac failure and cardiovascular collapse from hypermetabolic tachyarrhythmia and hyperpyrexia",
      distractorRisks: ["myxedema coma with hypothermia", "hypocalcemic tetany from parathyroid injury", "bradycardic heart block"],
      evidence1: "heart rate of 168/min in atrial fibrillation with BP 176/68 mm Hg",
      distractorEv1: ["AST of 34 U/L and ALT of 28 U/L", "absence of drug allergies"],
      evidence2: "core temperature of 40.4 °C (104.7 °F) with acute thyrotoxic delirium and Free T4 of 6.4 ng/dL",
      distractorEv2: ["SpO2 of 94% on room air", "history of dental infection 2 days ago"],
    },
    q4Solutions: {
      indicated: [
        "Administer the propylthiouracil (PTU) loading dose FIRST and wait at least 1 hour before administering Lugol's iodine solution (SSKI).",
        "Administer IV propranolol and IV hydrocortisone as prescribed to control tachycardia and block peripheral T4-to-T3 conversion.",
        "Apply a cooling blanket and administer acetaminophen for the 40.4 °C fever while strictly avoiding aspirin.",
        "Maintain continuous ECG monitoring and infuse D5-0.9% NaCl to replace hypermetabolic fluid and caloric losses.",
      ],
      contraindicated: [
        "Administer Lugol's potassium iodide solution 1 hour BEFORE giving the first dose of PTU.",
        "Administer aspirin 650 mg PO every 4 hours to rapidly reduce the 40.4 °C temperature.",
      ],
    },
    q5Bowtie: {
      condition: "Thyroid Storm (Thyrotoxic Crisis)",
      distractorConditions: ["Myxedema Coma", "Pheochromocytoma Crisis", "Malignant Hyperthermia from Anesthesia"],
      actions: [
        "Administer PTU 600 mg PO first, then give Lugol's iodine solution 1 hour after PTU",
        "Administer IV propranolol, IV hydrocortisone, and cool with acetaminophen/cooling blanket (never aspirin)",
      ],
      distractorActions: [
        "Administer Lugol's iodine immediately and give PTU 2 hours later",
        "Administer aspirin 650 mg PO for hyperpyrexia",
        "Administer levothyroxine 200 mcg IV push",
      ],
      parameters: [
        "Continuous ECG heart rate/rhythm and core body temperature",
        "Mental status, blood pressure, and WBC/ANC or liver enzymes on PTU therapy",
      ],
      distractorParameters: [
        "Serum parathyroid hormone and Chvostek sign",
        "Urine Bence-Jones proteins",
        "Fasting serum uric acid",
      ],
    },
    q6Evaluate: {
      effective: [
        "Conversion from atrial fibrillation (168/min) to normal sinus rhythm at 92/min",
        "Reduction of core temperature from 40.4 °C to 37.7 °C using cooling blanket and acetaminophen",
        "Resolution of delirium with client calm, alert, and oriented ×4",
      ],
      ineffective: [
        "Family attempt to administer aspirin for fever (successfully intercepted and educated on TBG displacement risk)",
        "History of 3-month medication non-adherence requiring structured follow-up and agranulocytosis warning education",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },

  /* ================================================================== */
  /* 3. RESPIRATORY SYSTEM (Topics 14–19)                               */
  /* ================================================================== */
  {
    no: 14,
    systemGroup: "3. Respiratory System",
    system: "Respiratory",
    category: "Physiological Adaptation",
    topic: "Acute Respiratory Distress Syndrome (ARDS)",
    title: "Case 14: Acute Respiratory Distress Syndrome (ARDS) — Refractory Hypoxemia, P/F Ratio < 100, Low Tidal Volume & Prone Positioning",
    difficulty: "advanced",
    summary:
      "A 52-year-old man with severe pancreatitis develops acute respiratory distress syndrome (ARDS) with refractory hypoxemia (PaO2 54 mm Hg on FiO2 0.80, P/F ratio 67.5), bilateral 'white-out' pulmonary infiltrates with normal PCWP, requiring lung-protective ventilation, high PEEP, and prone positioning.",
    patient: {
      name: "Gregory Vance",
      age: "52 years",
      gender: "Male",
      setting: "Medical Intensive Care Unit (MICU)",
      chiefComplaint: "Severe worsening dyspnea and cyanosis unresponsive to 80% high-flow oxygen 48 hours after admission for acute pancreatitis",
      history: "Acute necrotizing pancreatitis admitted 48 hours ago; no prior history of heart failure or COPD",
      meds: ["Fentanyl + midazolam IV infusions (post-intubation)", "Cisatracurium IV infusion", "Norepinephrine titrated for MAP >= 65 mm Hg"],
      allergies: "No known allergies",
      vitals: { Temperature: "38.2 °C (100.8 °F)", "Heart rate": "124/min", "Respiratory rate": "36/min (pre-intubation) → 22/min on vent", "Blood pressure": "106/64 mm Hg", SpO2: "82% on 80% FiO2 non-rebreather" },
    },
    vitalsTrend: [
      ["PaO2 & FiO2 (P/F Ratio)", "PaO2 54 on FiO2 0.80 (P/F 67.5)", "PaO2 62 on Vent FiO2 0.80, PEEP 14 (Supine)", "PaO2 94 on FiO2 0.50, PEEP 14 (Prone position)"],
      ["SpO2", "82% on 80% FiO2", "88% supine post-intubation", "95% after 4 hours in prone position"],
      ["Blood pressure", "106/64 mm Hg", "92/56 mm Hg (after PEEP increased to 14 cm H2O)", "114/70 mm Hg"],
      ["Plateau Pressure (Pplat)", "N/A", "28 cm H2O (Tidal volume 6 mL/kg PBW)", "24 cm H2O"],
      ["Chest X-Ray & PCWP", "Bilateral diffuse alveolar infiltrates ('white-out')", "PCWP 11 mm Hg (non-cardiogenic)", "Improving dorsal aeration"],
    ],
    labRows: [
      ["PaO2 / FiO2 Ratio (Berlin Criteria)", "> 400 mm Hg (ARDS <= 300; Severe <= 100)", "67.5 mm Hg (C) [PaO2 54 / FiO2 0.80 = Severe ARDS]", "188 mm Hg [PaO2 94 / FiO2 0.50 in prone]"],
      ["Arterial Blood Gas (ABG)", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100", "pH 7.46 / PaCO2 31 (early) → pH 7.28 / PaCO2 54 (permissive hypercapnia) / PaO2 54 (C)", "pH 7.33 / PaCO2 48 / PaO2 94 mm Hg"],
      ["Chest Radiograph", "Clear lung fields", "Bilateral diffuse patchy/white-out alveolar infiltrates", "Decreased dependent consolidation"],
      ["Pulmonary Capillary Wedge Pressure (PCWP) / BNP", "PCWP 6–12 mm Hg (< 18 rules out cardiogenic)", "PCWP 11 mm Hg; BNP 78 pg/mL (Normal — non-cardiogenic edema)", "PCWP 10 mm Hg"],
      ["Ventilator Plateau Pressure", "< 30 cm H2O", "26–28 cm H2O on Vt 6 mL/kg PBW", "24 cm H2O"],
    ],
    labsAndDiagnostics: [
      "Hallmark #1 of ARDS — Refractory Hypoxemia: PaO2 remains critically low (54 mm Hg) despite escalating FiO2 (0.80–1.0) due to intrapulmonary right-to-left shunting across fluid-filled, collapsed alveoli",
      "Berlin Diagnostic Criteria: 1) Acute onset within 1 week of insult (pancreatitis/sepsis/aspiration), 2) Bilateral ground-glass/'white-out' opacities on CXR, 3) Non-cardiogenic origin (PCWP <= 18 mm Hg; here 11 mm Hg), 4) PaO2/FiO2 ratio <= 300 (Severe ARDS <= 100; here 67.5)",
      "Lung-Protective Mechanical Ventilation (ARDSNet): Low Tidal Volume (4–6 mL/kg predicted body weight) + Plateau Pressure < 30 cm H2O (prevents barotrauma/volutrauma, allowing permissive hypercapnia) + High PEEP (10–18 cm H2O to keep alveoli open and prevent atelectrauma)",
      "Prone Positioning (16+ hours/day for P/F < 150): Relieves weight of heart and mediastinum off dorsal lungs, recruits posterior alveoli, improves V/Q matching, and drains secretions",
      "High-PEEP Hemodynamic & Barotrauma Watch: High PEEP increases intrathoracic pressure, decreasing venous return and cardiac output (causing hypotension), and increases risk of tension pneumothorax (sudden high peak pressure alarm, unilateral absent breath sounds, SpO2 drop)",
    ],
    nursesNote0800:
      "52-year-old male admitted 48 hours ago with acute pancreatitis develops severe tachypnea (36/min), intercostal retractions, and diffuse crackles across all lung fields. Despite increasing oxygen to 80% FiO2 via high-flow non-rebreather, SpO2 remains 82% and ABG shows PaO2 54 mm Hg (PaO2/FiO2 ratio = 67.5). Stat chest x-ray reveals bilateral diffuse 'white-out' infiltrates. Echocardiogram and swan-ganz show normal left ventricular function with PCWP 11 mm Hg.",
    hpNote:
      "Severe Acute Respiratory Distress Syndrome (ARDS, P/F ratio 67.5) secondary to systemic inflammatory response from acute pancreatitis causing alveolar-capillary membrane injury and hyaline membrane formation.",
    ordersText:
      "1. Endotracheal intubation and mechanical ventilation using ARDSNet lung-protective protocol: Tidal volume (Vt) 6 mL/kg predicted body weight (420 mL), PEEP 14 cm H2O, FiO2 0.80 titrated down as PaO2 allows, maintain plateau pressure < 30 cm H2O. 2. Place client in prone position for 16 hours/day. 3. Continuous sedation/analgesia (fentanyl + midazolam) BEFORE neuromuscular blockade (cisatracurium); check train-of-four and perform eye lubrication/pressure-injury padding. 4. Conservative fluid management and norepinephrine to keep MAP >= 65 mm Hg.",
    nursesNote1015:
      "Following intubation and initiation of PEEP 14 cm H2O with Vt 6 mL/kg (420 mL), BP drops from 106/64 to 92/56 mm Hg due to increased intrathoracic pressure reducing venous return, and supine PaO2 is only 62 mm Hg on FiO2 0.80. The team prepares to turn the client into the prone position.",
    progressNote1130:
      "After hemodynamics were stabilized (BP 114/70 mm Hg) and the client was placed in the prone position with facial/chest silicone foam padding and continuous sedation verified prior to cisatracurium, repeat ABG shows PaO2 has risen to 94 mm Hg while FiO2 was weaned from 0.80 to 0.50 (P/F ratio improved to 188). Plateau pressure is 24 cm H2O and permissive hypercapnia (pH 7.33, PaCO2 48 mm Hg) is well tolerated.",
    ncjmmBlueprint: {
      recognizeCues: "Identify refractory hypoxemia (PaO2 54 on FiO2 0.80, SpO2 82%), P/F ratio 67.5, bilateral CXR 'white-out' infiltrates, normal PCWP (11 mm Hg), and pancreatitis trigger.",
      analyzeCues: "Confirm non-cardiogenic pulmonary edema (PCWP 11 mm Hg < 18) with intrapulmonary shunting and understand why high PEEP (14 cm H2O) dropped BP to 92/56 mm Hg.",
      prioritizeHypotheses: "Prioritize refractory hypoxemic arrest and ventilator-induced lung injury (barotrauma/volutrauma) or PEEP-induced hypotension.",
      generateSolutions: "Implement ARDSNet low tidal volume (6 mL/kg PBW), plateau pressure < 30 cm H2O, high PEEP (14 cm H2O), prone positioning, and sedation before paralytics.",
      takeAction: "Turn the client prone with airway/line team protection, maintain Vt 6 mL/kg and PEEP 14 cm H2O, and support MAP >= 65 mm Hg.",
      evaluateOutcomes: "Verify PaO2 jump to 94 mm Hg allowing FiO2 weaning to 0.50 (P/F 188) and plateau pressure < 30 cm H2O while monitoring for facial pressure injuries or pneumothorax.",
    },
    pharmacologyAndAntidotes: [
      "Neuromuscular Blockade Rule (Cisatracurium / Vecuronium): NEVER administer a paralytic without deep sedation and analgesia running first! Paralytics do not sedate or relieve pain; monitor Train-of-Four (TOF) and tape/lubricate eyelids.",
      "High PEEP (10–18 cm H2O): Prevents end-expiratory alveolar collapse and shifts fluid out of alveoli, but increases intrathoracic pressure → decreases preload/CO → causes hypotension.",
      "Low Tidal Volume (4–6 mL/kg PBW) & Permissive Hypercapnia: Prevents alveolar overdistension (volutrauma) and keeps Pplat < 30 cm H2O; mild respiratory acidosis (pH 7.25–7.34, PaCO2 48–55) is intentionally tolerated.",
      "Conservative Fluid Strategy & Vasopressors: Avoid excess crystalloids that leak across damaged alveolar capillaries; support PEEP-related hypotension with norepinephrine.",
    ],
    redFlagsAndComplications: [
      "Tension pneumothorax (barotrauma from high PEEP): Sudden high peak airway pressure alarm, sudden drop in SpO2/BP, unilateral absent breath sounds, subcutaneous emphysema, tracheal deviation",
      "PEEP-induced hypotension from decreased right ventricular venous return",
      "Accidental endotracheal tube extubation or facial/corneal pressure necrosis during prone positioning",
      "Awake paralysis if neuromuscular blocking agent (cisatracurium) is infused without continuous sedation/analgesia",
    ],
    q1Recognize: {
      abnormalCues: [
        "Refractory hypoxemia: PaO2 54 mm Hg and SpO2 82% despite 80% FiO2 (PaO2/FiO2 ratio = 67.5)",
        "Bilateral diffuse 'white-out' alveolar infiltrates on chest radiograph",
        "Blood pressure drop to 92/56 mm Hg immediately after applying PEEP of 14 cm H2O",
        "Severe tachypnea (36/min) with intercostal retractions 48 hours after acute pancreatitis onset",
      ],
      normalCues: [
        "Pulmonary capillary wedge pressure (PCWP) of 11 mm Hg and BNP 78 pg/mL (ruling out left heart failure)",
        "Ventilator plateau pressure of 24–28 cm H2O (< 30 cm H2O target)",
      ],
    },
    q2Analyze: {
      col1Label: "Alveolar-capillary membrane injury & intrapulmonary shunting",
      col2Label: "Exclusion of cardiogenic pulmonary edema",
      col3Label: "Hemodynamic effect of high PEEP",
      rows: [
        { text: "PaO2 54 mm Hg on FiO2 0.80 (P/F ratio 67.5) unresponsive to high-flow oxygen", col: "c1", explanation: "Blood perfuses protein-rich fluid-filled and collapsed alveoli without gas exchange (right-to-left intrapulmonary shunt), causing refractory hypoxemia." },
        { text: "Bilateral diffuse 'white-out' infiltrates on chest x-ray", col: "c1", explanation: "Systemic inflammatory cytokines from pancreatitis damage Type I and II pneumocytes, flooding alveoli with non-cardiogenic exudate and destroying surfactant." },
        { text: "Pulmonary capillary wedge pressure (PCWP) of 11 mm Hg and BNP 78 pg/mL", col: "c2", explanation: "A normal PCWP (<= 18 mm Hg) proves the pulmonary edema is from capillary permeability (ARDS) rather than left ventricular failure." },
        { text: "BP drop from 106/64 to 92/56 mm Hg after increasing PEEP to 14 cm H2O", col: "c3", explanation: "High positive end-expiratory pressure raises intrathoracic pressure, compressing the vena cava and reducing venous return (preload) and cardiac output." },
        { text: "Mild hypercapnia (PaCO2 48–54 mm Hg, pH 7.33) on Vt 6 mL/kg", col: "c1", explanation: "Permissive hypercapnia is an expected trade-off of lung-protective low-tidal-volume ventilation to keep plateau pressure < 30 cm H2O." },
      ],
    },
    q3Prioritize: {
      topRisk: "refractory hypoxemic organ failure and ventilator-induced barotrauma/hypotension",
      distractorRisks: ["cardiogenic shock from left ventricular myocardial infarction", "metabolic alkalosis from hyperventilation", "hypocapnic cerebral vasoconstriction"],
      evidence1: "PaO2 of 54 mm Hg on FiO2 0.80 (P/F ratio 67.5) with bilateral white-out infiltrates",
      distractorEv1: ["PCWP of 11 mm Hg", "BNP of 78 pg/mL"],
      evidence2: "blood pressure dropping to 92/56 mm Hg upon initiation of PEEP 14 cm H2O",
      distractorEv2: ["absence of medication allergies", "plateau pressure of 24 cm H2O"],
    },
    q4Solutions: {
      indicated: [
        "Maintain lung-protective mechanical ventilation with low tidal volume (6 mL/kg PBW), high PEEP (14 cm H2O), and plateau pressure < 30 cm H2O.",
        "Place the client in the prone position for 16 hours/day to recruit dependent dorsal alveoli and improve V/Q matching.",
        "Verify continuous IV sedation and analgesia (fentanyl/midazolam) are infusing at therapeutic levels BEFORE administering cisatracurium.",
        "Monitor closely for high-PEEP hypotension and signs of barotrauma/tension pneumothorax (sudden high peak pressure alarm, unilateral absent breath sounds).",
      ],
      contraindicated: [
        "Increase the ventilator tidal volume to 12 mL/kg (850 mL) and set PEEP to 0 cm H2O to normalize the PaCO2.",
        "Stop the fentanyl and midazolam infusions while continuing the cisatracurium paralytic drip to prevent hypotension.",
      ],
    },
    q5Bowtie: {
      condition: "Severe Acute Respiratory Distress Syndrome (ARDS)",
      distractorConditions: ["Cardiogenic Pulmonary Edema (Left Heart Failure)", "Acute COPD Hypercapnic Exacerbation", "Uncomplicated Lobar Pneumonia"],
      actions: [
        "Deliver low tidal volume (6 mL/kg PBW) ventilation with PEEP 14 cm H2O and plateau pressure < 30 cm H2O",
        "Position client prone with deep sedation verified prior to neuromuscular blockade and support MAP >= 65 mm Hg",
      ],
      distractorActions: [
        "Set tidal volume to 12 mL/kg and reduce PEEP to 0 cm H2O",
        "Infuse cisatracurium paralytic alone without sedation or analgesia",
        "Infuse 3,000 mL rapid crystalloid boluses to increase lung fluid",
      ],
      parameters: [
        "PaO2/FiO2 ratio, arterial blood gases, and ventilator plateau/peak airway pressures",
        "Blood pressure response to PEEP, bilateral breath sounds (for pneumothorax), and Train-of-Four / facial skin integrity",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen and uric acid",
        "24-hour urine protein and ASO titer",
        "Fasting serum cholesterol",
      ],
    },
    q6Evaluate: {
      effective: [
        "PaO2 increased from 54 to 94 mm Hg while FiO2 was weaned from 0.80 to 0.50 in the prone position (P/F ratio 188)",
        "Ventilator plateau pressure maintained safely at 24 cm H2O (< 30 cm H2O target)",
        "Blood pressure stabilized at 114/70 mm Hg with permissive hypercapnia (pH 7.33) well tolerated",
      ],
      ineffective: [
        "Ongoing severe ARDS (P/F ratio 188) requiring continued daily 16-hour prone cycles and strict skin/corneal protection",
        "Continued risk for barotrauma on PEEP 14 cm H2O requiring immediate chest tube readiness",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },
  {
    no: 15,
    systemGroup: "3. Respiratory System",
    system: "Respiratory",
    category: "Physiological Adaptation",
    topic: "Chronic Obstructive Pulmonary Disease (COPD)",
    title: "Case 15: Chronic Obstructive Pulmonary Disease (COPD) — Acute Exacerbation, Target SpO2 88%–92%, CO2 Narcosis & BiPAP",
    difficulty: "moderate",
    summary:
      "A 70-year-old woman with severe COPD develops carbon dioxide narcosis and worsening respiratory acidosis (pH 7.21, PaCO2 76 mm Hg) after being placed on high-flow oxygen (SpO2 98%), requiring Venturi titration to 88%–92%, nebulized bronchodilators, IV corticosteroids, and BiPAP.",
    patient: {
      name: "Martha Kowalski",
      age: "70 years",
      gender: "Female",
      setting: "Emergency Department to Step-Down Unit",
      chiefComplaint: "3 days of worsening shortness of breath and thick green sputum; became drowsy after oxygen was turned up",
      history: "Severe COPD (GOLD Stage 4, chronic CO2 retainer with baseline PaCO2 52 mm Hg and HCO3 30 mEq/L), cor pulmonale, 50-pack-year smoking history",
      meds: ["Tiotropium 18 mcg inhaled daily", "Albuterol MDI PRN", "Prednisone 10 mg PO daily"],
      allergies: "No known allergies",
      vitals: { Temperature: "37.5 °C (99.5 °F)", "Heart rate": "114/min", "Respiratory rate": "28/min → 10/min shallow", "Blood pressure": "154/90 mm Hg", SpO2: "98% on 6 L/min nasal cannula" },
    },
    vitalsTrend: [
      ["SpO2 & Oxygen Delivery", "98% on 6 L/min NC (excess O2)", "89% on 28% Venturi mask", "91% on BiPAP (IPAP 14 / EPAP 5, FiO2 28%)"],
      ["Respiratory rate", "28/min, tripod position", "10/min, shallow (CO2 narcosis)", "18/min, regular"],
      ["Arterial pH / PaCO2", "pH 7.31 / PaCO2 64 mm Hg", "pH 7.21 (L) / PaCO2 76 mm Hg (C)", "pH 7.36 / PaCO2 54 mm Hg (near baseline)"],
      ["Level of consciousness", "Anxious, speaking 3-word phrases", "Somnolent, difficult to arouse, flapping tremor", "Alert and oriented ×4"],
      ["Heart rate", "114/min", "96/min", "86/min"],
    ],
    labRows: [
      ["Arterial pH", "7.35–7.45", "7.21 (L) [Acute-on-chronic respiratory acidosis]", "7.36"],
      ["Arterial PaCO2", "35–45 mm Hg (baseline 52)", "76 mm Hg (C)", "54 mm Hg (near chronic baseline)"],
      ["Arterial PaO2 / SpO2", "80–100 mm Hg / Target 88–92%", "PaO2 104 mm Hg; SpO2 98% on 6 L/min (Too high!)", "PaO2 64 mm Hg; SpO2 91% (In target range)"],
      ["Serum Bicarbonate (HCO3)", "22–26 mEq/L", "31 mEq/L (H) [Chronic renal compensation]", "30 mEq/L (H)"],
      ["Hemoglobin / Hematocrit", "12–16 g/dL / 36–46%", "Hgb 17.4 g/dL (H); Hct 52% (H) [Secondary polycythemia]", "Hgb 17.2 g/dL"],
    ],
    labsAndDiagnostics: [
      "Target SpO2 in COPD CO2 Retainers: Maintain SpO2 strictly between 88% and 92% (PaO2 55–70 mm Hg); excessive oxygen (SpO2 98% on 6 L/min) worsens V/Q mismatch and the Haldane effect, precipitating hypercapnic CO2 narcosis",
      "Acute-on-Chronic Respiratory Acidosis ABG: pH 7.21 (acidemia), PaCO2 76 mm Hg (acute hypercapnic surge), and HCO3 31 mEq/L (chronic renal bicarbonate retention)",
      "CO2 Narcosis Warning Signs: A distressed, tachypneic COPD patient who suddenly becomes 'calm,' drowsy/somnolent, with a falling respiratory rate (10/min, shallow), flushed skin, morning headache, and asterixis (flapping tremor) is deteriorating—NOT improving!",
      "First-Line Therapy for Hypercapnic COPD Exacerbation: Noninvasive Positive-Pressure Ventilation (BiPAP — IPAP increases tidal volume to blow off CO2; EPAP keeps airways open), nebulized SABA + SAMA (albuterol + ipratropium), systemic corticosteroids (methylprednisolone/prednisone), and antibiotics for purulent sputum",
      "Chronic COPD Compensatory Findings: Barrel chest (1:1 AP-to-transverse diameter), digital clubbing, secondary polycythemia (Hgb 17.4 g/dL), and pursed-lip breathing (prolongs exhalation and prevents airway collapse)",
    ],
    nursesNote0800:
      "70-year-old female with severe GOLD Stage 4 COPD arrives in ED sitting in a tripod position with accessory muscle use and thick green sputum. Barrel chest and digital clubbing noted. Transport team placed her on 6 L/min nasal cannula to keep her SpO2 at 98%. Initial ABG shows pH 7.31, PaCO2 64 mm Hg, PaO2 104 mm Hg, and HCO3 31 mEq/L.",
    hpNote:
      "Acute infective exacerbation of COPD in a chronic CO2 retainer complicated by excessive supplemental oxygen delivery.",
    ordersText:
      "1. Titrate supplemental oxygen via Venturi mask to maintain SpO2 strictly between 88% and 92%. 2. Administer ipratropium-albuterol (DuoNeb) nebulizer q4h. 3. Administer methylprednisolone 125 mg IV push now. 4. Administer azithromycin 500 mg IV daily. 5. Initiate BiPAP (IPAP 14 / EPAP 5 cm H2O, FiO2 28%) immediately if pH < 7.30, PaCO2 rises, or lethargy develops. 6. Avoid all sedatives, benzodiazepines, and opioids.",
    nursesNote1015:
      "Before oxygen was lowered, the client becomes somnolent and difficult to arouse, opening her eyes only to loud voice. Her respiratory rate has dropped from 28/min to 10/min and shallow; skin is warm and flushed with a coarse flapping hand tremor. Repeat stat ABG reveals pH 7.21, PaCO2 76 mm Hg, and HCO3 31 mEq/L.",
    progressNote1130:
      "Oxygen was immediately placed on a 28% FiO2 delivery setting and BiPAP (IPAP 14 / EPAP 5 cm H2O) was initiated along with nebulized albuterol-ipratropium and IV methylprednisolone. After 75 minutes on BiPAP, the client is alert and oriented ×4, RR is 18/min, SpO2 is 91% (within the 88%–92% target), and repeat ABG shows pH 7.36 and PaCO2 54 mm Hg. Client asks how pursed-lip breathing helps her when she feels short of breath at home.",
    ncjmmBlueprint: {
      recognizeCues: "Identify SpO2 98% on 6 L/min NC in a COPD CO2 retainer, falling RR from 28 to 10/min with somnolence and flapping tremor, pH 7.21, PaCO2 76 mm Hg, and purulent green sputum.",
      analyzeCues: "Recognize that the drop in RR to 10/min with drowsiness represents lethal CO2 narcosis (not clinical improvement) and that HCO3 31 mEq/L reflects chronic renal compensation.",
      prioritizeHypotheses: "Prioritize acute hypercapnic respiratory failure and CO2 narcosis requiring immediate ventilatory support (BiPAP) and controlled oxygen.",
      generateSolutions: "Titrate FiO2 to target SpO2 88%–92%, initiate BiPAP to blow off PaCO2, give albuterol-ipratropium and IV methylprednisolone, and avoid all sedatives.",
      takeAction: "Apply BiPAP with FiO2 28% (target SpO2 88%–92%) immediately and administer nebulized bronchodilators and IV corticosteroid.",
      evaluateOutcomes: "Confirm pH normalization to 7.36, PaCO2 reduction to 54 mm Hg, and return of full alertness while teaching pursed-lip breathing (inhale 2 sec through nose, exhale 4 sec slowly through pursed lips).",
    },
    pharmacologyAndAntidotes: [
      "Controlled Oxygen (Venturi Mask): Delivers a precise, fixed FiO2 (24%–28%) to keep SpO2 at 88%–92%; never abruptly remove all oxygen (causes rebound hypoxemia)—titrate down carefully.",
      "Albuterol (SABA) + Ipratropium (SAMA): Synergistic beta-2 bronchodilation and muscarinic anticholinergic bronchodilation; give SABA 5 minutes before inhaled steroid if using separate MDIs.",
      "Methylprednisolone / Prednisone: Reduces airway mucosal inflammation and edema; monitor blood glucose for steroid-induced hyperglycemia.",
      "BiPAP (Noninvasive Ventilation): IPAP supports inspiration and increases tidal volume to eliminate CO2; EPAP provides PEEP to stent small airways open during exhalation.",
    ],
    redFlagsAndComplications: [
      "Misinterpreting a falling respiratory rate and quiet drowsiness in a previously tachypneic COPD patient as 'resting comfortably' when it is actually CO2 narcosis",
      "Administering 100% non-rebreather oxygen to reach an SpO2 of 98%–100% in a chronic CO2 retainer",
      "Administering benzodiazepines (lorazepam) or opioids (morphine) for anxiety/dyspnea in an unventilated hypercapnic COPD patient",
      "Vomiting or complete obtundation while wearing a full-face BiPAP mask (high aspiration risk; requires endotracheal intubation)",
    ],
    q1Recognize: {
      abnormalCues: [
        "SpO2 of 98% on 6 L/min nasal cannula in a client with severe COPD and chronic CO2 retention",
        "Respiratory rate falling from 28/min to 10/min and shallow with new somnolence and flapping tremor",
        "Repeat ABG showing pH 7.21 and PaCO2 rising to 76 mm Hg",
        "3-day surge in dyspnea accompanied by thick purulent green sputum",
      ],
      normalCues: [
        "Barrel-shaped chest and digital clubbing (expected chronic structural findings in COPD)",
        "Baseline elevated hemoglobin of 17.4 g/dL and HCO3 31 mEq/L (chronic compensation)",
      ],
    },
    q2Analyze: {
      col1Label: "Acute hypercapnic respiratory failure & CO2 narcosis",
      col2Label: "Chronic COPD compensation & structural adaptation",
      col3Label: "Excessive supplemental oxygen delivery",
      rows: [
        { text: "pH 7.21 and PaCO2 76 mm Hg with RR 10/min and somnolence", col: "c1", explanation: "Severe acute CO2 retention overwhelms chronic buffering, depressing the central nervous system (CO2 narcosis) and causing acidemia." },
        { text: "Flushed warm skin and coarse flapping hand tremor (asterixis)", col: "c1", explanation: "Hypercapnia causes cerebral and peripheral vasodilation plus metabolic encephalopathy." },
        { text: "Serum bicarbonate 31 mEq/L and hemoglobin 17.4 g/dL", col: "c2", explanation: "The kidneys chronically retain bicarbonate to buffer baseline hypercapnia, while chronic hypoxemia stimulates erythropoietin (secondary polycythemia)." },
        { text: "Barrel chest and digital clubbing", col: "c2", explanation: "Long-standing air trapping hyperinflates the chest wall, and chronic hypoxia causes nail-bed clubbing." },
        { text: "SpO2 98% and PaO2 104 mm Hg on 6 L/min nasal cannula", col: "c3", explanation: "Exceeds the 88%–92% target range and worsens hypercapnia via V/Q mismatch and the Haldane effect." },
      ],
    },
    q3Prioritize: {
      topRisk: "progression of CO2 narcosis to complete respiratory arrest",
      distractorRisks: ["hypocapnic tetany from hyperventilation", "acute left ventricular myocardial infarction", "hypokalemic metabolic alkalosis"],
      evidence1: "arterial pH falling to 7.21 with PaCO2 surging from 64 to 76 mm Hg",
      distractorEv1: ["hemoglobin of 17.4 g/dL", "barrel-shaped chest configuration"],
      evidence2: "respiratory rate dropping to 10/min and shallow accompanied by somnolence and asterixis",
      distractorEv2: ["temperature of 37.5 °C", "digital clubbing of fingernails"],
    },
    q4Solutions: {
      indicated: [
        "Initiate BiPAP (IPAP 14 / EPAP 5 cm H2O) immediately to increase alveolar ventilation and blow off retained CO2.",
        "Titrate FiO2 (via Venturi mask or BiPAP blender) to keep SpO2 strictly within the 88%–92% target range.",
        "Administer prescribed nebulized ipratropium-albuterol, IV methylprednisolone, and IV azithromycin.",
        "Elevate the head of the bed and withhold all benzodiazepines, sedatives, and opioids.",
      ],
      contraindicated: [
        "Increase oxygen to a 15 L/min non-rebreather mask to keep the client's SpO2 at 100%.",
        "Administer lorazepam 2 mg IV push to help the client sleep while her respiratory rate is 10/min.",
      ],
    },
    q5Bowtie: {
      condition: "Acute COPD Exacerbation with Hypercapnic CO2 Narcosis",
      distractorConditions: ["Tension Pneumothorax", "Psychogenic Hyperventilation", "Pulmonary Embolism with Respiratory Alkalosis"],
      actions: [
        "Initiate noninvasive positive-pressure ventilation (BiPAP) and administer nebulized bronchodilators + IV steroid",
        "Titrate FiO2 to maintain target SpO2 of 88%–92% and avoid all sedatives/opioids",
      ],
      distractorActions: [
        "Remove all supplemental oxygen abruptly and place client supine",
        "Increase oxygen flow to keep SpO2 at 99%–100%",
        "Administer morphine 4 mg IV push for dyspnea relief",
      ],
      parameters: [
        "Serial arterial blood gases (pH and PaCO2) and level of consciousness",
        "Respiratory rate, work of breathing, and pulse oximetry (target 88%–92%)",
      ],
      distractorParameters: [
        "Serum amylase and lipase",
        "Urine specific gravity and ketones",
        "Chvostek and Trousseau signs",
      ],
    },
    q6Evaluate: {
      effective: [
        "Increase in arterial pH from 7.21 to 7.36 with PaCO2 decreasing from 76 to 54 mm Hg (near baseline)",
        "Return of level of consciousness from somnolent to alert and oriented ×4 with RR 18/min",
        "Oxygen saturation maintained at 91% (within the 88%–92% target range)",
      ],
      ineffective: [
        "Client question on pursed-lip breathing technique (requires teaching to inhale through nose for 2 counts and exhale slowly through pursed lips for 4 counts)",
        "Ongoing purulent sputum production requiring completion of antibiotic and steroid regimen",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },
];
