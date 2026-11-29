import type { RawCaseSpec } from "./cases-45-research";

export const RAW_SPECS_E: RawCaseSpec[] = [
  /* ================================================================== */
  /* 16. PNEUMONIA                                                      */
  /* ================================================================== */
  {
    no: 16,
    systemGroup: "3. Respiratory System",
    system: "Respiratory",
    category: "Physiological Adaptation",
    topic: "Pneumonia",
    title: "Case 16: Pneumonia — Severe Community-Acquired Pneumonia Progressing to Sepsis and Septic Shock",
    difficulty: "difficult",
    summary:
      "A 74-year-old man with right lower lobe community-acquired pneumonia (CURB-65 score 3) deteriorates within hours to septic shock (BP 84/48 mm Hg, lactate 4.4 mmol/L) and worsening hypoxemia, requiring cultures before antibiotics, a 30 mL/kg crystalloid bolus, high-flow oxygen, and vasopressor readiness.",
    patient: {
      name: "Harold Winslow",
      age: "74 years",
      gender: "Male",
      setting: "Emergency Department to Medical Unit",
      chiefComplaint: "4 days of fever, productive cough with rust-colored sputum, right-sided pleuritic chest pain, and new confusion today",
      history: "Type 2 diabetes mellitus, hypertension, former smoker (30 pack-years, quit 8 years ago), no pneumococcal vaccination; weight 80 kg",
      meds: ["Metformin 1000 mg PO BID", "Amlodipine 5 mg PO daily", "Lisinopril 10 mg PO daily"],
      allergies: "Latex (contact rash); no known drug allergies",
      vitals: { Temperature: "38.9 °C (102.0 °F)", "Heart rate": "112/min", "Respiratory rate": "26/min", "Blood pressure": "104/62 mm Hg", SpO2: "89% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "38.9 °C (102.0 °F)", "39.4 °C (102.9 °F)", "38.2 °C (100.8 °F)"],
      ["Heart rate", "112/min", "124/min", "98/min"],
      ["Respiratory rate", "26/min", "32/min with accessory muscle use", "22/min"],
      ["Blood pressure (MAP)", "104/62 mm Hg (MAP 76)", "84/48 mm Hg (MAP 60)", "112/68 mm Hg (MAP 83)"],
      ["SpO2 and mental status", "89% on room air; mildly confused, oriented to person only", "86% on 4 L/min NC; disoriented and lethargic", "94% on high-flow nasal cannula 30 L/min, FiO2 0.45; oriented to person and place"],
    ],
    labRows: [
      ["WBC count / Bands", "4.5–11.0 x10^3/mcL / bands 0–5%", "22.4 (H) / bands 18% (H)", "19.8 (H)"],
      ["Serum Lactate", "0.5–2.0 mmol/L", "4.4 mmol/L (C)", "2.1 mmol/L (H)"],
      ["Arterial Blood Gas", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100 / HCO3 22–26", "pH 7.33 (L) / PaCO2 36 / PaO2 52 (L) / HCO3 18 (L)", "pH 7.41 / PaCO2 34 / PaO2 74 (L) / HCO3 22"],
      ["BUN / Creatinine", "BUN 7–20 mg/dL / Cr 0.7–1.3 mg/dL (baseline 1.0)", "BUN 36 (H) / Cr 1.9 (H) [AKI]", "BUN 30 (H) / Cr 1.6 (H)"],
      ["Chest radiograph / Microbiology", "Clear lung fields; cultures negative", "Consolidation extending into right middle lobe with small parapneumonic effusion; blood cultures x2 drawn BEFORE antibiotics; sputum Gram stain: gram-positive diplococci", "Urine pneumococcal antigen POSITIVE, Legionella antigen negative; blood cultures pending"],
    ],
    labsAndDiagnostics: [
      "Diagnosis: new lobar infiltrate on chest radiograph plus fever, productive cough, pleuritic pain, and focal crackles/bronchial breath sounds with egophony over the consolidated lobe; rust-colored sputum with gram-positive lancet-shaped diplococci suggests Streptococcus pneumoniae (most common cause of CAP)",
      "Severity: CURB-65 scores 1 point each for Confusion, BUN > 19 mg/dL, Respiratory rate >= 30/min, low Blood pressure (SBP < 90 or DBP <= 60), and age >= 65 years; baseline score 3 (confusion, BUN 28, age 74) rising to 5 at 1015; score >= 3 indicates severe CAP needing inpatient or ICU-level care",
      "Sepsis recognition: infection plus organ dysfunction; septic shock is persistent hypotension needing vasopressors to keep MAP >= 65 mm Hg with lactate > 2 mmol/L despite adequate fluid resuscitation; lactate 4.4 mmol/L mandates 30 mL/kg crystalloid (2,400 mL for 80 kg) and repeat lactate",
      "Sequence matters: draw blood cultures x2 (and sputum culture) BEFORE the first antibiotic dose, but never delay antibiotics more than 45–60 minutes for cultures in sepsis; procalcitonin (> 0.5 ng/mL suggests bacterial infection) supports but does not replace clinical judgment",
      "Urine antigen tests (pneumococcal and Legionella) give rapid etiologic diagnosis; Legionella suspicion requires hyponatremia, diarrhea, and travel/water-exposure history; MRSA and Pseudomonas coverage is added only with risk factors or prior isolation",
      "Hypoxemia from V/Q mismatch and intrapulmonary shunt through consolidated alveoli: PaO2 54 mm Hg with early respiratory alkalosis (pH 7.47, PaCO2 31), later mixed picture with lactic acidosis (HCO3 18)",
    ],
    nursesNote0800:
      "74-year-old male presents with 4 days of fever, chills, productive cough with rust-colored sputum, and sharp right-sided chest pain worse on deep inspiration. Wife reports he became confused this morning and called her by the wrong name. Skin is hot and dry; right lower posterior lung fields have crackles with bronchial breath sounds and dullness to percussion. Temperature 38.9 °C, HR 112/min, RR 26/min, BP 104/62 mm Hg (MAP 76), SpO2 89% on room air. He took his metformin, amlodipine, and lisinopril this morning. Pneumococcal vaccination status: never vaccinated.",
    hpNote:
      "Community-acquired pneumonia, right lower lobe, high-severity (CURB-65 = 3), most likely pneumococcal. Early sepsis physiology: tachycardia, tachypnea, fever, altered mentation, lactate 2.6 mmol/L. Hypoxemic on room air. At risk for deterioration to septic shock; lisinopril and metformin held given borderline BP, rising BUN, and lactate.",
    ordersText:
      "1. Blood cultures x2 (separate sites) and sputum Gram stain/culture NOW, then ceftriaxone 2 g IV q24h and azithromycin 500 mg IV q24h with the first doses within 1 hour. 2. Oxygen titrated to SpO2 >= 92%. 3. Chest radiograph, CBC with differential, BMP, lactate, procalcitonin, ABG, urine pneumococcal and Legionella antigens. 4. Hold metformin, lisinopril, and amlodipine. 5. IF SBP < 90 mm Hg, MAP < 65 mm Hg, or lactate >= 4 mmol/L: call rapid response, give lactated Ringer's 30 mL/kg IV over 3 hours (2,400 mL), repeat lactate in 2 hours, start norepinephrine if MAP remains < 65 mm Hg after fluids, and escalate to high-flow nasal cannula. 6. Acetaminophen 650 mg PO q6h PRN fever. 7. Continuous pulse oximetry, hourly urine output.",
    nursesNote1015:
      "Client is now lethargic and responds only to voice. Temperature 39.4 °C, HR 124/min, RR 32/min with accessory muscle use, BP 84/48 mm Hg (MAP 60), SpO2 86% on 4 L/min nasal cannula. Skin is flushed and warm; capillary refill 4 seconds. Urine output 15 mL over the last hour (0.2 mL/kg/hr). Repeat lactate is 4.4 mmol/L and WBC 22.4 with 18% bands. Both antibiotics were given 30 minutes after cultures were drawn at 0820. Rapid response has been called.",
    progressNote1130:
      "After 2,400 mL lactated Ringer's, escalation to high-flow nasal cannula (30 L/min, FiO2 0.45), and continued antibiotics, BP is 112/68 mm Hg (MAP 83), HR 98/min, RR 22/min, SpO2 94%. Norepinephrine was prepared but not required. He is oriented to person and place. Urine output 55 mL/hr over the past 2 hours. Repeat lactate is 2.1 mmol/L. Temperature 38.2 °C after acetaminophen. The client asks whether he will need the pneumonia vaccine after he recovers.",
    ncjmmBlueprint: {
      recognizeCues: "Identify rust-colored sputum, pleuritic pain, fever 38.9 °C, SpO2 89% on room air, new confusion, RLL consolidation, then at 1015 BP 84/48 mm Hg (MAP 60), RR 32/min, lactate 4.4 mmol/L, and urine output 0.2 mL/kg/hr.",
      analyzeCues: "Link pneumococcal lobar consolidation to V/Q mismatch and hypoxemia, and link systemic vasodilation and capillary leak from bacterial toxins to sepsis-induced hypotension, lactic acidosis (HCO3 18), and renal hypoperfusion (Cr 1.9).",
      prioritizeHypotheses: "Prioritize septic shock with impending acute hypoxemic respiratory failure over isolated pneumonia progression, because hypoperfusion and hypoxemia threaten organ survival within hours.",
      generateSolutions: "Obtain cultures before antibiotics without delaying therapy, continue broad IV antibiotics, resuscitate with 30 mL/kg crystalloid, give titrated high-flow oxygen, hold nephrotoxic and antihypertensive drugs, and prepare vasopressors for MAP < 65 mm Hg.",
      takeAction: "Call rapid response, infuse 2,400 mL lactated Ringer's, escalate to high-flow nasal cannula, repeat lactate, monitor hourly urine output, and keep norepinephrine ready with a central or secure large-bore line.",
      evaluateOutcomes: "Confirm MAP >= 65 mm Hg (83), lactate clearing (4.4 to 2.1), urine output >= 0.5 mL/kg/hr (55 mL/hr), SpO2 >= 92%, and improved mentation, while continuing to track fever, WBC, and creatinine and planning vaccination teaching.",
    },
    pharmacologyAndAntidotes: [
      "Ceftriaxone 2 g IV q24h (third-generation cephalosporin) plus azithromycin 500 mg IV q24h (macrolide for atypicals): guideline-concordant combination for severe CAP; administer within 1 hour of sepsis recognition; azithromycin prolongs QT and can be hepatotoxic, so review baseline ECG and electrolytes",
      "Norepinephrine (first-line vasopressor in septic shock): start when MAP remains < 65 mm Hg after 30 mL/kg fluid; infuse via central line when possible; extravasation antidote is phentolamine 5–10 mg diluted in 10 mL NS infiltrated into the site; titrate to MAP >= 65 mm Hg",
      "Crystalloid resuscitation: 30 mL/kg balanced crystalloid (lactated Ringer's) within 3 hours; reassess lung sounds, SpO2, and work of breathing after every liter because pneumonia lowers tolerance for fluid overload",
      "Metformin and ACE inhibitors: hold in sepsis with AKI risk and lactate elevation (metformin-associated lactic acidosis, hyperkalemia and hypotension with lisinopril); avoid NSAIDs and IV contrast where possible",
      "Acetaminophen 650 mg PO/PR for fever (avoid exceeding 3–4 g/day); antitussives should not suppress productive cough in bacterial pneumonia; oxygen titration to SpO2 >= 92% (88–92% only if chronic CO2 retention)",
    ],
    redFlagsAndComplications: [
      "Septic shock: MAP < 65 mm Hg, lactate > 2 mmol/L, capillary refill > 3 seconds, mottled skin, urine output < 0.5 mL/kg/hr, and new confusion",
      "Acute respiratory failure/ARDS: worsening bilateral infiltrates, P/F ratio < 300, increasing oxygen need despite treatment; prepare for noninvasive or invasive ventilation",
      "Parapneumonic effusion/empyema: persistent fever beyond 72 hours, pleuritic pain, dullness to percussion; may require thoracentesis or chest tube drainage",
      "Aspiration or delay-related errors: giving antibiotics hours after arrival, giving large boluses without reassessment, or giving a home antihypertensive to a hypotensive client",
      "Prevention teaching: pneumococcal conjugate vaccine (PCV20 or PCV21; or PCV15 followed by PPSV23) for adults >= 50 or with diabetes, annual influenza vaccine, smoking-cessation reinforcement, hand hygiene",
    ],
    q1Recognize: {
      abnormalCues: [
        "Blood pressure 84/48 mm Hg (MAP 60) with capillary refill of 4 seconds and urine output of 0.2 mL/kg/hr",
        "Serum lactate rising to 4.4 mmol/L with arterial HCO3 of 18 mEq/L",
        "SpO2 falling to 86% on 4 L/min with respiratory rate 32/min and accessory muscle use",
        "New lethargy and disorientation with temperature 39.4 °C and WBC 22.4 x10^3/mcL with 18% bands",
      ],
      normalCues: [
        "Urine Legionella antigen negative",
        "Latex allergy documented with no drug allergies",
      ],
    },
    q2Analyze: {
      col1Label: "Pneumococcal consolidation and impaired gas exchange",
      col2Label: "Sepsis-induced circulatory failure (septic shock physiology)",
      col3Label: "Complication or cause of organ hypoperfusion",
      rows: [
        { text: "Rust-colored sputum, RLL crackles with bronchial breath sounds, and gram-positive diplococci on Gram stain", col: "c1", explanation: "Alveoli filled with inflammatory exudate and red cells from Streptococcus pneumoniae produce lobar consolidation, so air-filled bronchi transmit sounds clearly over fluid-filled alveoli." },
        { text: "PaO2 54 mm Hg on room air with pH 7.47 and PaCO2 31 mm Hg", col: "c1", explanation: "Blood passes through consolidated alveoli without oxygenation (shunt and V/Q mismatch) while hypoxemia drives tachypnea and early respiratory alkalosis." },
        { text: "BP 84/48 mm Hg (MAP 60), HR 124/min, flushed warm skin, capillary refill 4 seconds", col: "c2", explanation: "Bacterial toxins and cytokines cause widespread vasodilation and capillary leak, lowering systemic vascular resistance and effective circulating volume." },
        { text: "Lactate 4.4 mmol/L with HCO3 18 mEq/L and pH 7.33", col: "c2", explanation: "Tissue hypoperfusion shifts cells to anaerobic metabolism, generating lactic acid and a superimposed metabolic acidosis on top of the respiratory alkalosis." },
        { text: "Creatinine rising from 1.0 to 1.9 mg/dL and urine output 15 mL/hr", col: "c3", explanation: "Renal hypoperfusion from low MAP produces prerenal acute kidney injury, an organ-dysfunction criterion for sepsis that also warrants holding metformin and ACE inhibitor." },
      ],
    },
    q3Prioritize: {
      topRisk: "septic shock with impending acute hypoxemic respiratory failure",
      distractorRisks: ["isolated pleural effusion needing thoracentesis", "hypoglycemia from metformin therapy", "hypertensive crisis from fever and stress response"],
      evidence1: "blood pressure of 84/48 mm Hg (MAP 60) with lactate of 4.4 mmol/L and urine output of 0.2 mL/kg/hr",
      distractorEv1: ["rust-colored sputum with gram-positive diplococci", "negative Legionella urinary antigen"],
      evidence2: "SpO2 of 86% on 4 L/min with a respiratory rate of 32/min and accessory muscle use",
      distractorEv2: ["latex allergy", "history of former smoking quit 8 years ago"],
    },
    q4Solutions: {
      indicated: [
        "Infuse lactated Ringer's 30 mL/kg (2,400 mL) over 3 hours and reassess breath sounds, SpO2, and work of breathing after each liter.",
        "Continue IV ceftriaxone and azithromycin without delay and verify that blood cultures were drawn before the first dose.",
        "Escalate oxygen to humidified high-flow nasal cannula titrated to SpO2 >= 92% and keep the head of bed elevated 30 to 45 degrees.",
        "Monitor hourly urine output and repeat lactate in 2 hours, with norepinephrine ready if MAP stays below 65 mm Hg after fluids.",
      ],
      contraindicated: [
        "Delay the next antibiotic doses until the sputum culture and sensitivities return in 48 to 72 hours.",
        "Administer scheduled lisinopril 10 mg and metformin 1000 mg PO to keep his hypertension and diabetes controlled.",
      ],
    },
    q5Bowtie: {
      condition: "Sepsis with septic shock secondary to severe community-acquired pneumonia",
      distractorConditions: ["Acute cardiogenic pulmonary edema", "Aspiration pneumonitis without infection", "Pulmonary embolism with infarction"],
      actions: [
        "Infuse 30 mL/kg (2,400 mL) crystalloid and continue IV ceftriaxone plus azithromycin",
        "Escalate to high-flow oxygen and prepare norepinephrine if MAP stays below 65 mm Hg",
      ],
      distractorActions: [
        "Administer furosemide 40 mg IV to clear the lung crackles",
        "Give oral acetaminophen only and recheck vital signs in 4 hours",
        "Withhold antibiotics until the sputum culture is finalized",
      ],
      parameters: [
        "Mean arterial pressure, hourly urine output, and serial lactate",
        "SpO2, work of breathing, mental status, and temperature",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen and uric acid",
        "Stool occult blood and fecal fat",
        "Hemoglobin A1c and fasting lipid panel",
      ],
    },
    q6Evaluate: {
      effective: [
        "MAP increased from 60 to 83 mm Hg and heart rate decreased from 124/min to 98/min after 2,400 mL crystalloid",
        "Serum lactate cleared from 4.4 to 2.1 mmol/L with urine output of 55 mL/hr",
        "SpO2 94% on high-flow nasal cannula with respiratory rate 22/min and improved orientation",
      ],
      ineffective: [
        "Persistent temperature of 38.2 °C and WBC 19.8 x10^3/mcL requiring continued antibiotics and trend monitoring",
        "Creatinine 1.6 mg/dL above his baseline of 1.0 mg/dL requiring continued avoidance of nephrotoxins and urine output monitoring",
      ],
      unrelated: "Client has a documented latex allergy",
    },
  },

  /* ================================================================== */
  /* 17. PULMONARY EMBOLISM                                             */
  /* ================================================================== */
  {
    no: 17,
    systemGroup: "3. Respiratory System",
    system: "Respiratory",
    category: "Physiological Adaptation",
    topic: "Pulmonary Embolism (PE)",
    title: "Case 17: Pulmonary Embolism (PE) — Massive PE with Right Ventricular Failure, Obstructive Shock & Thrombolysis",
    difficulty: "advanced",
    summary:
      "A 38-year-old woman on combined oral contraceptives develops pleuritic chest pain and hypoxemia after an 11-hour flight; CT angiography shows bilateral central emboli with right ventricular strain, and she progresses to obstructive shock (BP 82/50 mm Hg, syncope) requiring unfractionated heparin, alteplase, and careful avoidance of large fluid boluses and intubation.",
    patient: {
      name: "Danielle Okafor",
      age: "38 years",
      gender: "Female",
      setting: "Emergency Department to Intensive Care Unit",
      chiefComplaint: "Sudden shortness of breath, sharp left-sided pleuritic chest pain, and near-fainting 2 days after an 11-hour flight",
      history: "Cigarette smoker (1 pack/day for 15 years), BMI 31 kg/m2, combined oral contraceptive use for 2 years, left calf swelling for 3 days; weight 82 kg",
      meds: ["Ethinyl estradiol 30 mcg/norgestimate combined oral contraceptive daily", "Ibuprofen 400 mg PO PRN for calf pain"],
      allergies: "Penicillin (maculopapular rash)",
      vitals: { Temperature: "37.6 °C (99.7 °F)", "Heart rate": "118/min", "Respiratory rate": "28/min", "Blood pressure": "118/74 mm Hg", SpO2: "88% on room air" },
    },
    vitalsTrend: [
      ["Heart rate", "118/min, sinus tachycardia", "132/min, sinus tachycardia", "96/min"],
      ["Respiratory rate", "28/min", "34/min", "20/min"],
      ["Blood pressure (MAP)", "118/74 mm Hg (MAP 89)", "82/50 mm Hg (MAP 61) after near-syncope", "116/72 mm Hg (MAP 87)"],
      ["SpO2 and oxygen delivery", "88% on room air", "84% on 15 L/min non-rebreather", "95% on 4 L/min nasal cannula"],
      ["Jugular venous pressure / chest pain", "JVP not elevated; pain 6/10 pleuritic", "JVD to the angle of the jaw; pain 8/10 with new syncope", "JVP normal at 45 degrees; pain 2/10"],
    ],
    labRows: [
      ["D-dimer", "< 0.50 mcg/mL FEU", "4.8 mcg/mL FEU (H)", "Not repeated (diagnosis confirmed)"],
      ["Troponin I / BNP", "Troponin < 0.04 ng/mL / BNP < 100 pg/mL", "Troponin 0.46 ng/mL (H) / BNP 780 pg/mL (H)", "Troponin 0.52 ng/mL (H) / BNP not repeated"],
      ["Arterial Blood Gas / Lactate", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100 / lactate 0.5–2.0 mmol/L", "pH 7.31 (L) / PaCO2 34 / PaO2 48 (L) on 15 L/min NRB / lactate 4.1 mmol/L (H); earlier room-air ABG showed pH 7.49 / PaCO2 28 (L) / PaO2 54 (L)", "pH 7.43 / PaCO2 33 (L) / PaO2 78 (L) on 4 L/min NC"],
      ["aPTT (UFH goal 45–75 s) / Platelets", "aPTT 25–35 s / Platelets 150–400 x10^3/mcL", "aPTT 54 s (subtherapeutic to low-therapeutic on UFH) / platelets 238", "aPTT 68 s (therapeutic) / platelets 231"],
      ["ECG / CT Pulmonary Angiogram / Echocardiogram", "Normal sinus rhythm; no filling defects; normal RV size", "CTPA: bilateral central/lobar emboli, RV:LV ratio 1.5, septal bowing; ECG: sinus tachycardia 132/min, S1Q3T3, T-wave inversion V1–V4", "Echo: RV dilated but function improving; sinus rhythm 96/min"],
    ],
    labsAndDiagnostics: [
      "Risk stratification: Wells score > 6 (clinical signs of DVT 3 points, HR > 100 1.5 points, PE the most likely diagnosis 3 points) gives high pretest probability; in high-probability patients proceed directly to CT pulmonary angiography (CTPA) rather than D-dimer; V/Q scan is used when contrast is contraindicated",
      "D-dimer is sensitive but not specific (elevated 4.8 mcg/mL FEU); a negative D-dimer helps exclude PE only in low or intermediate pretest probability; it cannot rule out PE in high-risk patients",
      "ABG pattern: hypoxemia (PaO2 54) with respiratory alkalosis (PaCO2 28, pH 7.49) from hyperventilation due to V/Q mismatch and dead-space ventilation; later pH 7.31 with lactate 4.1 mmol/L signals shock",
      "RV strain markers: troponin elevation, BNP elevation, RV:LV ratio >= 1.0 on CT, RV hypokinesis, septal flattening (D-sign), and ECG S1Q3T3, right bundle branch block, or T inversion V1–V4; normotensive PE with strain is submassive (intermediate-high risk), while PE with SBP < 90 mm Hg for >= 15 minutes, vasopressor need, or arrest is massive (high-risk)",
      "Management algorithm: start therapeutic anticoagulation immediately when suspicion is high (UFH preferred in unstable patients and when lysis may follow because it is short-acting and reversible); systemic thrombolysis for high-risk PE without absolute contraindications; catheter-directed therapy or surgical embolectomy when lysis is contraindicated or fails",
      "Heparin monitoring: aPTT at baseline and 6 hours after any rate change until two consecutive therapeutic values, then daily; platelets every 2–3 days for heparin-induced thrombocytopenia (> 50% fall or < 100 x10^3/mcL between day 5 and 10)",
    ],
    nursesNote0800:
      "38-year-old female arrives with sudden shortness of breath and sharp left-sided chest pain worse with inspiration that started 3 hours ago after returning from an 11-hour flight 2 days ago. She reports a swollen, tender left calf (circumference 4 cm greater than right). She is anxious, speaking in short phrases. Lungs are clear bilaterally with a mildly diminished left base. HR 118/min, RR 28/min, BP 118/74 mm Hg, SpO2 88% on room air, temperature 37.6 °C. She takes a combined oral contraceptive and smokes one pack per day. Chest radiograph is read as clear.",
    hpNote:
      "Acute pulmonary embolism suspected (Wells score > 6): risk factors include estrogen-containing contraception, tobacco use, obesity, and prolonged air travel; unilateral calf swelling suggests lower extremity DVT. Hemodynamically stable at presentation but hypoxemic with tachycardia. Empiric anticoagulation started pending CT pulmonary angiography; ECG shows sinus tachycardia with S1Q3T3 pattern.",
    ordersText:
      "1. Oxygen to keep SpO2 >= 92% (non-rebreather if needed). 2. Unfractionated heparin 80 units/kg IV bolus (6,560 units) then 18 units/kg/hr (1,476 units/hr) infusion; aPTT goal 45–75 s, aPTT 6 hours after start and after each rate change. 3. CT pulmonary angiogram STAT, troponin, BNP, D-dimer, ABG, lactate, CBC, BMP, bedside echocardiogram. 4. Bed rest with legs elevated; no massage of the calf. 5. If sustained SBP < 90 mm Hg: call rapid response, give alteplase 100 mg IV over 2 hours per ICU protocol (no absolute contraindications on screening), limit IV fluid boluses to no more than 500 mL, and start norepinephrine for MAP < 65 mm Hg. 6. Avoid intubation unless absolutely necessary. 7. Discontinue combined oral contraceptive. 8. Bleeding precautions: no IM injections, minimize venipunctures.",
    nursesNote1015:
      "While transferring to CT, the client becomes diaphoretic, states she is going to pass out, and has a brief syncopal episode. On return she is pale and anxious with jugular venous distension to the angle of the jaw. BP 82/50 mm Hg (MAP 61), HR 132/min, RR 34/min, SpO2 84% on 15 L/min non-rebreather. CTPA resulted: bilateral central and lobar emboli with RV:LV ratio 1.5. Troponin 0.46 ng/mL, BNP 780 pg/mL, lactate 4.1 mmol/L. Rapid response and critical care are at the bedside.",
    progressNote1130:
      "Alteplase 100 mg IV began at 1030 and is half complete; heparin is managed per protocol with aPTT 68 seconds. BP is now 116/72 mm Hg (MAP 87), HR 96/min, RR 20/min, SpO2 95% on 4 L/min nasal cannula. JVP is normal and chest pain is 2/10. She received 400 mL of normal saline total and no vasopressor. No signs of bleeding are noted except slight oozing at the left antecubital IV site, controlled with 5 minutes of direct pressure. Client asks whether she can ever take birth control again and how long she will need blood thinners.",
    ncjmmBlueprint: {
      recognizeCues: "Identify sudden dyspnea and pleuritic chest pain after long-haul travel in a smoker on estrogen, unilateral calf swelling, tachycardia, SpO2 88% room air, ABG pH 7.49/PaCO2 28/PaO2 54, then syncope, JVD, BP 82/50 mm Hg, SpO2 84% on 15 L/min NRB, troponin 0.46, and RV:LV ratio 1.5.",
      analyzeCues: "Connect DVT embolization to pulmonary artery obstruction, causing dead-space ventilation, hypoxemia, acute pulmonary hypertension, right ventricular dilation and failure, septal bowing that underfills the left ventricle, and obstructive shock.",
      prioritizeHypotheses: "Prioritize massive (high-risk) PE with acute right ventricular failure and impending cardiac arrest over submassive PE alone or other causes of chest pain.",
      generateSolutions: "Maintain anticoagulation with UFH, give systemic thrombolysis (alteplase 100 mg over 2 hours), support the right ventricle with norepinephrine and limited fluids, deliver oxygen without positive-pressure intubation if possible, and stop estrogen.",
      takeAction: "Call rapid response, infuse alteplase as ordered, titrate norepinephrine to MAP >= 65 mm Hg, limit fluid boluses to 500 mL, apply bleeding precautions, and monitor aPTT and neurologic status.",
      evaluateOutcomes: "Verify MAP 87 mm Hg, JVP normalization, SpO2 95% on 4 L/min, falling HR, therapeutic aPTT 68 s, controlled bleeding, and teach anticoagulant duration, contraceptive alternatives, and smoking cessation.",
    },
    pharmacologyAndAntidotes: [
      "Unfractionated heparin: bolus 80 units/kg then 18 units/kg/hr; therapeutic aPTT 1.5–2.5 times control (45–75 s); antidote protamine sulfate 1 mg per 100 units of heparin given in the previous 2–3 hours (max 50 mg); watch for HIT (platelets falling > 50% between days 5 and 10)",
      "Alteplase (tPA) 100 mg IV over 2 hours for massive PE: plasminogen activator that dissolves fibrin clot; absolute contraindications include prior intracranial hemorrhage, ischemic stroke within 3 months, active internal bleeding, intracranial neoplasm, and recent intracranial or spinal surgery; bleeding antidotes include tranexamic acid and cryoprecipitate",
      "Direct oral anticoagulants (apixaban 10 mg BID x 7 days then 5 mg BID; rivaroxaban 15 mg BID x 21 days then 20 mg daily with food) are preferred for outpatient continuation; reversal agents are andexanet alfa (factor Xa inhibitors) and idarucizumab (dabigatran); warfarin requires INR 2–3 with 5-day heparin overlap",
      "Norepinephrine for obstructive shock with RV failure: maintains coronary perfusion of the right ventricle; avoid large crystalloid boluses (> 500 mL) because an overdistended RV worsens septal bowing and lowers cardiac output",
      "Estrogen-containing contraceptives are contraindicated after VTE; progestin-only IUD or non-hormonal methods are safer alternatives; standard duration of anticoagulation for provoked PE is at least 3 months",
    ],
    redFlagsAndComplications: [
      "Obstructive shock and cardiac arrest: SBP < 90 mm Hg, syncope, JVD, rising troponin, new right bundle branch block; positive-pressure ventilation can collapse the preload-dependent RV, so avoid intubation if possible",
      "Hemorrhage on thrombolytics: new headache, neurologic change, hematuria, melena, retroperitoneal or groin hematoma; stop infusion and call provider for any suspected intracranial bleed",
      "Recurrent embolism from clot dislodgement: massaging or vigorously exercising the affected leg, or stopping anticoagulation prematurely",
      "Chronic thromboembolic pulmonary hypertension and post-thrombotic syndrome: persistent dyspnea at 3 months requires V/Q scan and echo follow-up",
      "Patient teaching: report black stools, nosebleeds lasting > 10 minutes, severe headache, or calf swelling; use soft toothbrush and electric razor; avoid prolonged sitting and use hydration and calf exercises during travel",
    ],
    q1Recognize: {
      abnormalCues: [
        "Jugular venous distension to the angle of the jaw with BP 82/50 mm Hg after a syncopal episode",
        "SpO2 84% on 15 L/min non-rebreather with respiratory rate 34/min",
        "Troponin I 0.46 ng/mL and BNP 780 pg/mL with CT showing RV:LV ratio of 1.5",
        "Unilateral left calf swelling 4 cm greater than right after an 11-hour flight while taking an estrogen contraceptive",
      ],
      normalCues: [
        "Chest radiograph read as clear lung fields",
        "Platelet count of 231 x10^3/mcL and no history of heparin exposure",
      ],
    },
    q2Analyze: {
      col1Label: "Pulmonary vascular obstruction and impaired gas exchange",
      col2Label: "Right ventricular failure and obstructive shock",
      col3Label: "Risk factor or treatment-related hazard",
      rows: [
        { text: "PaO2 54 mm Hg with PaCO2 28 mm Hg and pH 7.49", col: "c1", explanation: "Perfusion is lost to ventilated alveoli (dead space) and blood is diverted to poorly ventilated areas, causing hypoxemia while the patient hyperventilates and blows off CO2." },
        { text: "Clear chest radiograph despite SpO2 88%", col: "c1", explanation: "PE is a perfusion defect rather than an alveolar-filling process, so plain films are often normal despite severe hypoxemia." },
        { text: "JVD to the jaw, troponin 0.46 ng/mL, BNP 780 pg/mL, RV:LV ratio 1.5", col: "c2", explanation: "Abrupt rise in pulmonary vascular resistance dilates and strains the right ventricle, causing right-sided congestion and myocardial injury." },
        { text: "BP 82/50 mm Hg with syncope and lactate 4.1 mmol/L", col: "c2", explanation: "The failing RV cannot fill the left ventricle (septal bowing), dropping cardiac output and causing obstructive shock with anaerobic metabolism." },
        { text: "Combined oral contraceptive, 1 pack/day smoking, BMI 31, and 11-hour flight", col: "c3", explanation: "Virchow's triad: estrogen and smoking cause hypercoagulability, prolonged sitting causes stasis, and obesity adds risk, producing a deep vein thrombus that embolizes." },
      ],
    },
    q3Prioritize: {
      topRisk: "acute right ventricular failure with obstructive shock and cardiac arrest",
      distractorRisks: ["primary spontaneous pneumothorax", "acute gastroesophageal reflux with esophagitis", "community-acquired pneumonia with sepsis"],
      evidence1: "blood pressure of 82/50 mm Hg with syncope and jugular venous distension",
      distractorEv1: ["temperature of 37.6 °C", "penicillin allergy with rash"],
      evidence2: "bilateral central emboli with RV:LV ratio of 1.5 and troponin of 0.46 ng/mL",
      distractorEv2: ["ibuprofen use for calf pain", "platelet count of 231 x10^3/mcL"],
    },
    q4Solutions: {
      indicated: [
        "Continue the unfractionated heparin infusion per protocol with aPTT monitoring and prepare for ordered alteplase 100 mg IV over 2 hours.",
        "Limit fluid boluses to no more than 500 mL and titrate norepinephrine to maintain MAP >= 65 mm Hg.",
        "Apply bleeding precautions: no IM injections, apply direct pressure to puncture sites, and perform neurologic checks every 15 minutes during thrombolysis.",
        "Keep the client on bed rest with continuous ECG and pulse oximetry and have the intubation team on standby without intubating prophylactically.",
      ],
      contraindicated: [
        "Infuse a rapid 2,000 mL normal saline bolus to raise the blood pressure.",
        "Massage the left calf to relieve swelling and improve circulation.",
      ],
    },
    q5Bowtie: {
      condition: "Massive (high-risk) pulmonary embolism with acute right ventricular failure",
      distractorConditions: ["Acute pericarditis", "Tension pneumothorax", "Acute anterior ST-elevation myocardial infarction"],
      actions: [
        "Administer systemic thrombolysis with alteplase 100 mg IV over 2 hours while continuing heparin per protocol",
        "Support the failing RV with norepinephrine and limit crystalloid boluses to 500 mL or less",
      ],
      distractorActions: [
        "Administer rapid 2 L normal saline bolus",
        "Massage the calf to break up the clot",
        "Perform immediate endotracheal intubation with positive-pressure ventilation for SpO2 84%",
      ],
      parameters: [
        "Blood pressure, jugular venous pressure, and SpO2",
        "aPTT, signs of bleeding, and neurologic status",
      ],
      distractorParameters: [
        "Serum amylase and lipase",
        "Hemoglobin A1c",
        "Urine specific gravity and urine ketones",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure improved from 82/50 to 116/72 mm Hg (MAP 87) without vasopressor requirement",
        "SpO2 improved from 84% to 95% on 4 L/min with respiratory rate 20/min and normal jugular venous pressure",
        "aPTT is therapeutic at 68 seconds (goal 45–75 s) with chest pain reduced to 2/10",
      ],
      ineffective: [
        "Slight oozing at the left antecubital IV site, requiring direct pressure and ongoing bleeding surveillance during thrombolysis",
        "Client's question about future birth control use and anticoagulant duration indicates a need for teaching that estrogen-containing contraceptives are contraindicated",
      ],
      unrelated: "Client has a documented penicillin allergy",
    },
  },

  /* ================================================================== */
  /* 18. PNEUMOTHORAX                                                   */
  /* ================================================================== */
  {
    no: 18,
    systemGroup: "3. Respiratory System",
    system: "Respiratory",
    category: "Physiological Adaptation",
    topic: "Pneumothorax",
    title: "Case 18: Pneumothorax — Primary Spontaneous Pneumothorax Progressing to Tension Pneumothorax & Chest Tube Management",
    difficulty: "difficult",
    summary:
      "A tall, thin 22-year-old vaper develops a large right spontaneous pneumothorax that converts to tension physiology (tracheal deviation, BP 78/44 mm Hg, SpO2 80%), requiring immediate needle decompression before imaging, chest tube insertion, and correct water-seal drainage assessment.",
    patient: {
      name: "Tyler Nakamura",
      age: "22 years",
      gender: "Male",
      setting: "Emergency Department to Surgical Step-Down Unit",
      chiefComplaint: "Sudden sharp right-sided chest pain and shortness of breath that began at rest 3 hours ago",
      history: "No trauma or prior lung disease; tall and thin (188 cm, 62 kg), daily nicotine vaping for 4 years",
      meds: ["No prescription medications", "Acetaminophen 500 mg PO PRN"],
      allergies: "Adhesive tape (contact dermatitis)",
      vitals: { Temperature: "36.9 °C (98.4 °F)", "Heart rate": "108/min", "Respiratory rate": "26/min", "Blood pressure": "122/76 mm Hg", SpO2: "92% on room air" },
    },
    vitalsTrend: [
      ["Heart rate", "108/min", "138/min", "96/min"],
      ["Respiratory rate", "26/min", "38/min, severe distress", "20/min"],
      ["Blood pressure", "122/76 mm Hg", "78/44 mm Hg", "114/70 mm Hg"],
      ["SpO2", "92% on room air", "80% on 15 L/min non-rebreather", "96% on 2 L/min nasal cannula"],
      ["Trachea / right-sided breath sounds", "Trachea midline; diminished breath sounds right upper lung", "Trachea deviated to the LEFT; absent right breath sounds, hyperresonant; JVD", "Trachea midline; right breath sounds present; chest tube in place"],
    ],
    labRows: [
      ["Chest radiograph / bedside ultrasound", "Normal lung expansion; lung sliding present", "No imaging obtained before decompression (clinical diagnosis of tension pneumothorax); absent lung sliding on bedside ultrasound", "Post-tube film: lung re-expanded, residual apical air < 10%, tube tip at apex"],
      ["Arterial Blood Gas", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100", "pH 7.29 (L) / PaCO2 54 (H) / PaO2 48 (C) on NRB", "pH 7.41 / PaCO2 38 / PaO2 88"],
      ["Serum Lactate", "0.5–2.0 mmol/L", "4.6 mmol/L (C)", "1.8 mmol/L"],
      ["Hemoglobin / Hematocrit", "13.5–17.5 g/dL / 41–53%", "14.8 g/dL (no hemothorax)", "14.6 g/dL / 43%"],
      ["Chest tube drainage system", "N/A (no tube before intervention)", "14-gauge needle decompression, right 5th ICS anterior axillary line, with audible air hiss; chest tube insertion in progress", "20 Fr tube, suction -20 cm H2O, water seal with tidaling, intermittent bubbling on cough, 30 mL serosanguineous"],
    ],
    labsAndDiagnostics: [
      "Primary spontaneous pneumothorax occurs without trauma in tall, thin young males (and smokers/vapers) from rupture of apical subpleural blebs; secondary spontaneous pneumothorax complicates COPD, cystic fibrosis, or other lung disease and is more dangerous",
      "Classic findings: unilateral sharp pleuritic chest pain, dyspnea, decreased or absent breath sounds, hyperresonance to percussion, decreased tactile fremitus; chest radiograph shows a visceral pleural line with absent lung markings beyond it; ultrasound shows absent lung sliding",
      "Tension pneumothorax is a clinical diagnosis requiring immediate decompression BEFORE imaging: trachea deviates AWAY from the affected side, JVD, hypotension, tachycardia, severe hypoxemia, and unilateral absent breath sounds because a one-way valve traps air under pressure and compresses the mediastinum and vena cava",
      "ABG in tension: initial respiratory alkalosis (pH 7.50, PaCO2 30) evolves to respiratory and lactic acidosis (pH 7.29, PaCO2 54, lactate 4.6) as ventilation fails and venous return falls",
      "Treatment ladder: small (< 2 cm) asymptomatic PSP may be observed with oxygen; larger or symptomatic PSP needs needle aspiration or small-bore chest tube; tension needs immediate needle decompression (14–16 gauge, 4th/5th intercostal space anterior axillary line or 2nd intercostal space midclavicular line) followed by chest tube thoracostomy",
      "Chest tube drainage assessment: continuous bubbling in the water-seal chamber means an air leak; bubbling in the suction control chamber is expected; tidaling (fluctuation with respiration) shows tube patency and communication with the pleural space; loss of tidaling may mean full re-expansion or an obstructed or kinked tube",
    ],
    nursesNote0800:
      "22-year-old tall, thin male presents with sudden sharp right chest pain and shortness of breath that began while sitting at his desk. He denies trauma. He vapes nicotine daily. He is in mild distress, preferring to sit upright. Trachea is midline. Breath sounds are diminished over the right upper lung with hyperresonance to percussion. HR 108/min, RR 26/min, BP 122/76 mm Hg, SpO2 92% on room air, afebrile. Upright chest radiograph shows a 40% right apical pneumothorax without mediastinal shift.",
    hpNote:
      "Large primary spontaneous right pneumothorax (40%), symptomatic, in a tall young male vaper. Currently hemodynamically stable. Plan: oxygen to promote nitrogen washout, observe for progression, and prepare for small-bore chest tube drainage. Counsel on smoking/vaping cessation and risk of recurrence.",
    ordersText:
      "1. Supplemental oxygen to keep SpO2 >= 94%. 2. Continuous cardiac and pulse oximetry monitoring; keep NPO and upright. 3. Prepare chest tube insertion tray and sterile water-seal drainage system. 4. Morphine 2 mg IV q3h PRN pain. 5. IF tracheal deviation, hypotension, or severe hypoxemia: call rapid response, perform IMMEDIATE needle decompression with a 14-gauge catheter (4th/5th intercostal space anterior axillary line) WITHOUT waiting for a chest radiograph, then insert chest tube (20 Fr) to -20 cm H2O suction. 6. After tube placement: keep drainage system below chest level and upright, do not clamp the tube unless ordered, record drainage hourly, daily chest radiograph.",
    nursesNote1015:
      "Client abruptly becomes agitated and gasping, with RR 38/min, HR 138/min, BP 78/44 mm Hg, and SpO2 80% on a 15 L/min non-rebreather. The trachea is visibly deviated to the left, right-sided breath sounds are absent with hyperresonance, jugular veins are distended, and the right chest is not moving with respirations. Lips are cyanotic. Rapid response called. Provider performs immediate needle decompression in the right fifth intercostal space at the anterior axillary line with an audible rush of air, followed by chest tube insertion.",
    progressNote1130:
      "After decompression and placement of a 20 Fr chest tube connected to -20 cm H2O suction, BP is 114/70 mm Hg, HR 96/min, RR 20/min, SpO2 96% on 2 L/min. Trachea is midline and right breath sounds are now present. Water-seal chamber shows tidaling and intermittent bubbling when the client coughs; suction chamber shows gentle continuous bubbling; 30 mL serosanguineous drainage. Tube is secured, dressing is occlusive with silk-free tape, and the drainage unit is upright below chest level. The client asks if he can fly for a vacation next month.",
    ncjmmBlueprint: {
      recognizeCues: "Identify sudden unilateral pleuritic pain at rest in a tall thin vaper, diminished right breath sounds with hyperresonance, 40% apical pneumothorax, then tracheal deviation to the left, JVD, BP 78/44 mm Hg, SpO2 80%, and absent right breath sounds.",
      analyzeCues: "Recognize that a one-way valve air leak builds pleural pressure that collapses the lung, shifts the mediastinum away from the affected side, compresses the vena cava and heart, and decreases venous return, causing obstructive shock.",
      prioritizeHypotheses: "Prioritize tension pneumothorax with obstructive shock over simple pneumothorax progression, because immediate needle decompression is life-saving and must not wait for imaging.",
      generateSolutions: "Perform immediate needle decompression, insert a chest tube to water seal with suction, deliver oxygen, and manage pain while maintaining a closed drainage system.",
      takeAction: "Call rapid response, assist with needle decompression and chest tube insertion, keep the drainage unit upright and below the chest, never clamp the tube, and assess for tidaling, air leak, and drainage.",
      evaluateOutcomes: "Verify midline trachea, return of right breath sounds, BP 114/70 mm Hg, SpO2 96%, and a functional drainage system, and give teaching on avoiding vaping and delaying air travel until cleared.",
    },
    pharmacologyAndAntidotes: [
      "Supplemental oxygen: increases the nitrogen gradient and speeds pleural air reabsorption (about 1.25% per day on room air, up to four times faster on oxygen); target SpO2 >= 94%",
      "Needle decompression: 14–16 gauge, 8 cm catheter at 4th/5th intercostal space anterior axillary line (ATLS) or 2nd intercostal space midclavicular line; temporary measure that converts tension to open pneumothorax pending chest tube",
      "Analgesia: morphine or fentanyl IV titrated to pain and respiratory rate, with acetaminophen scheduled; NSAIDs can be added if no contraindication; avoid oversedation that blunts deep breathing and coughing and leads to atelectasis",
      "Chest tube drainage system: water seal prevents backflow; suction control chamber set to -20 cm H2O (set by water level, not the wall regulator); keep sterile water at bedside and an occlusive dressing at the bedside",
      "Pleurodesis (talc or surgical VATS) is considered for recurrent or persistent air leak > 5 days; recurrence is up to 30% within 1 year after a first episode",
    ],
    redFlagsAndComplications: [
      "Tension pneumothorax: tracheal deviation away from the affected side, JVD, hypotension, tachycardia, unilateral absent breath sounds, cyanosis; immediate decompression is required",
      "Clamping a chest tube during an air leak or occluding the vent turns a simple pneumothorax into a tension pneumothorax",
      "Accidental disconnection of the tube from the drainage system: reconnect after wiping connection with antiseptic or place the tube end in sterile water; if the tube is pulled out, cover the site with a sterile occlusive dressing and notify provider immediately",
      "Subcutaneous emphysema: crepitus around the insertion site and neck that spreads signals a persistent air leak or tube misplacement; mark the borders and report",
      "Patient teaching: stop smoking/vaping; avoid air travel until cleared (typically 2 weeks after resolution with chest radiograph confirmation); avoid scuba diving permanently unless definitive pleurodesis; report new chest pain or dyspnea",
    ],
    q1Recognize: {
      abnormalCues: [
        "Tracheal deviation to the left with absent right-sided breath sounds and hyperresonance to percussion",
        "Blood pressure 78/44 mm Hg with heart rate 138/min and jugular venous distension",
        "SpO2 80% on 15 L/min non-rebreather with cyanotic lips and respiratory rate 38/min",
        "ABG showing pH 7.29, PaCO2 54 mm Hg, PaO2 48 mm Hg and lactate 4.6 mmol/L",
      ],
      normalCues: [
        "Hemoglobin 14.8 g/dL and hematocrit 45% (no evidence of hemothorax)",
        "Afebrile with normal initial blood pressure of 122/76 mm Hg",
      ],
    },
    q2Analyze: {
      col1Label: "Tension physiology from trapped pleural air",
      col2Label: "Expected finding of a functioning chest tube system",
      col3Label: "Finding requiring nursing investigation or notification",
      rows: [
        { text: "Trachea deviated to the left with JVD and BP 78/44 mm Hg", col: "c1", explanation: "Rising pleural pressure shifts the mediastinum away from the affected side and compresses the vena cava and right atrium, decreasing preload and cardiac output." },
        { text: "Absent right breath sounds with hyperresonance and unmoving right chest", col: "c1", explanation: "The collapsed lung and air-filled pleural space transmit no breath sounds and percuss as hyperresonant." },
        { text: "Tidaling in the water-seal chamber that rises with inspiration", col: "c2", explanation: "Fluctuation of the water level with respiration confirms the tube is patent and communicating with the pleural space." },
        { text: "Gentle continuous bubbling in the suction control chamber", col: "c2", explanation: "Gentle bubbling shows suction is applied at the prescribed level and is expected; vigorous bubbling only wastes water." },
        { text: "Intermittent bubbling in the water-seal chamber when the client coughs", col: "c3", explanation: "Bubbling in the water-seal chamber indicates an air leak from the pleural space or system, which is common early after a spontaneous pneumothorax but must be tracked and reported if continuous." },
      ],
    },
    q3Prioritize: {
      topRisk: "tension pneumothorax with obstructive shock and cardiopulmonary arrest",
      distractorRisks: ["pain-related tachycardia from acute pleurisy", "hemorrhagic shock from hemothorax", "pulmonary embolism with infarction"],
      evidence1: "trachea deviated to the left with absent right-sided breath sounds and jugular venous distension",
      distractorEv1: ["adhesive tape allergy", "daily nicotine vaping history"],
      evidence2: "blood pressure of 78/44 mm Hg with SpO2 of 80% on a non-rebreather",
      distractorEv2: ["hemoglobin of 14.8 g/dL", "height of 188 cm with weight of 62 kg"],
    },
    q4Solutions: {
      indicated: [
        "Call rapid response and assist with immediate needle decompression of the right chest without waiting for a chest radiograph.",
        "Keep the chest drainage unit upright and below the level of the chest and monitor for tidaling, air leak, and drainage characteristics.",
        "Maintain suction chamber at the prescribed -20 cm H2O, keep the tubing free of kinks and dependent loops, and secure all connections.",
        "Keep sterile water and an occlusive dressing at the bedside and monitor for subcutaneous emphysema.",
      ],
      contraindicated: [
        "Clamp the chest tube near the insertion site to prevent air entering while the client ambulates to the bathroom.",
        "Delay decompression until the chest radiograph confirms the mediastinal shift.",
      ],
    },
    q5Bowtie: {
      condition: "Tension pneumothorax (right side) complicating primary spontaneous pneumothorax",
      distractorConditions: ["Acute pulmonary embolism", "Cardiac tamponade", "Pleural effusion from heart failure"],
      actions: [
        "Perform immediate needle decompression (14-gauge) followed by chest tube thoracostomy to water seal with suction",
        "Maintain a closed, upright drainage system below chest level and never clamp the tube during an air leak",
      ],
      distractorActions: [
        "Obtain a CT scan of the chest before any intervention",
        "Clamp the chest tube during transport and bathroom use",
        "Give furosemide 40 mg IV to reduce pleural fluid",
      ],
      parameters: [
        "Breath sounds, tracheal position, SpO2, and blood pressure",
        "Water-seal tidaling, air leak bubbling, and chest tube drainage amount",
      ],
      distractorParameters: [
        "Serum amylase",
        "Urine specific gravity",
        "Liver enzymes",
      ],
    },
    q6Evaluate: {
      effective: [
        "Trachea midline, right breath sounds present, and blood pressure improved from 78/44 to 114/70 mm Hg",
        "SpO2 improved from 80% to 96% on 2 L/min with respiratory rate 20/min",
        "Chest tube system functioning with tidaling in the water seal and serosanguineous drainage of 30 mL",
      ],
      ineffective: [
        "Intermittent bubbling in the water-seal chamber with coughing indicating a persistent small air leak that requires ongoing monitoring",
        "Client question about air travel next month indicates teaching is needed that flying should be avoided until cleared after radiographic resolution",
      ],
      unrelated: "Client has a documented adhesive tape allergy",
    },
  },

  /* ================================================================== */
  /* 19. TUBERCULOSIS                                                   */
  /* ================================================================== */
  {
    no: 19,
    systemGroup: "3. Respiratory System",
    system: "Respiratory",
    category: "Safety and Infection Control",
    topic: "Tuberculosis (TB)",
    title: "Case 19: Tuberculosis (TB) — Active Pulmonary TB, Airborne Precautions & Antituberculosis Drug Hepatotoxicity",
    difficulty: "advanced",
    summary:
      "A 49-year-old man with smear-positive cavitary pulmonary TB, 3 weeks into four-drug therapy and alcohol use disorder, develops nausea, jaundice, and ALT 246 U/L (more than 5 times normal), requiring airborne isolation maintenance, holding hepatotoxic drugs, serial liver monitoring, and withdrawal precautions.",
    patient: {
      name: "Rodrigo Salazar",
      age: "49 years",
      gender: "Male",
      setting: "Medical Unit, Airborne Infection Isolation Room (negative pressure)",
      chiefComplaint: "3 days of nausea, vomiting, right upper abdominal pain, and yellow eyes, with persistent cough and night sweats",
      history: "Active pulmonary TB diagnosed 3 weeks ago and started on therapy by the county health department; alcohol use disorder (2–3 beers daily); recent shelter housing; HIV negative; 11 kg weight loss; weight 64 kg",
      meds: ["Isoniazid 300 mg PO daily", "Rifampin 600 mg PO daily", "Pyrazinamide 1,500 mg PO daily", "Ethambutol 1,000 mg PO daily", "Pyridoxine (vitamin B6) 50 mg PO daily", "Thiamine 100 mg PO daily"],
      allergies: "Codeine (nausea; intolerance)",
      vitals: { Temperature: "38.0 °C (100.4 °F)", "Heart rate": "96/min", "Respiratory rate": "22/min", "Blood pressure": "118/74 mm Hg", SpO2: "94% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "38.0 °C (100.4 °F)", "38.2 °C (100.8 °F)", "37.7 °C (99.9 °F)"],
      ["Heart rate", "96/min", "108/min", "90/min"],
      ["Respiratory rate and SpO2", "22/min, 94% on room air", "22/min, 94% on room air", "20/min, 95% on room air"],
      ["GI symptoms / skin and sclerae", "Mild nausea; faint scleral icterus", "Vomited x3; RUQ tenderness; frank jaundice; dark amber urine", "Nausea controlled after ondansetron 4 mg IV; jaundice unchanged; no vomiting for 60 minutes"],
      ["Isolation status", "Airborne isolation room, door closed, fit-tested N95 on staff", "Isolation maintained", "Isolation maintained; client wearing surgical mask outside the room only"],
    ],
    labRows: [
      ["ALT / AST", "ALT 7–56 U/L / AST 10–40 U/L", "ALT 246 U/L (C) / AST 212 U/L (C) [admission draw resulted at 1015]", "Repeat ALT/AST pending; isoniazid, rifampin, and pyrazinamide held"],
      ["Total bilirubin / INR", "Bili 0.1–1.2 mg/dL / INR 0.8–1.1", "Bili 3.8 mg/dL (H) / INR 1.4 (H)", "Repeat pending; no bleeding, client alert and oriented"],
      ["Sputum AFB smear / NAAT / culture", "Negative smear; no AFB growth", "AFB smear 3+ (3 of 3 specimens); NAAT: MTB detected, rifampin resistance not detected", "Smear still 3+; culture and drug susceptibility pending (2–6 weeks)"],
      ["Chest radiograph", "Clear lung apices", "Right upper lobe cavitary infiltrate with surrounding nodules", "No change; no pleural effusion"],
      ["Hepatitis serology / Visual acuity and color vision (ethambutol monitoring)", "Hepatitis A, B, C negative; visual acuity 20/20; normal red-green discrimination", "Hepatitis A, B, C serologies negative; visual acuity 20/20 with normal color vision", "Visual acuity 20/20 and color vision normal (no ocular toxicity)"],
    ],
    labsAndDiagnostics: [
      "TB screening versus diagnosis: tuberculin skin test (Mantoux, intradermal, read 48–72 hours; induration >= 5 mm in HIV/recent contacts, >= 10 mm in homeless, alcohol use, and healthcare workers, >= 15 mm in all others) and IGRA blood tests detect infection but cannot distinguish latent from active disease",
      "Diagnosis of active pulmonary TB: three early-morning sputum specimens for AFB smear and culture (8–24 hours apart) plus NAAT (Xpert MTB/RIF, which also detects rifampin resistance); chest radiograph shows upper lobe cavitation; culture is the gold standard but takes 2–6 weeks",
      "Hepatotoxicity thresholds (ATS/CDC/IDSA): stop hepatotoxic antituberculosis drugs (isoniazid, rifampin, pyrazinamide) if ALT/AST > 3 times ULN with symptoms (nausea, vomiting, jaundice, abdominal pain) or > 5 times ULN without symptoms; this client has symptoms with ALT 246 U/L (6 times ULN) and bilirubin 3.8 mg/dL",
      "Risk factors for drug-induced hepatotoxicity: alcohol use, older age, malnutrition, chronic hepatitis, concurrent hepatotoxic drugs; baseline LFTs and monthly monitoring are recommended in high-risk patients",
      "Airborne precautions: negative-pressure room with >= 6–12 air changes per hour, fit-tested N95 or higher respirator for all entering staff, patient wears a surgical mask during transport, limit visitors; discontinue only after clinical improvement on effective therapy and three consecutive negative sputum smears collected at least 8 hours apart (one early morning)",
      "Drug monitoring: baseline and monthly visual acuity and red-green color discrimination for ethambutol; peripheral neuropathy and B6 supplementation for isoniazid; uric acid for pyrazinamide (gout); orange-red body fluids from rifampin are harmless but stain contact lenses and reduce effectiveness of oral contraceptives",
    ],
    nursesNote0800:
      "49-year-old male on hospital day 1 of an admission for persistent cough, night sweats, and gastrointestinal symptoms, 3 weeks into four-drug antituberculosis therapy. He has had nausea and RUQ discomfort for 3 days, and his sclerae look slightly yellow. He admits drinking 2 or 3 beers daily and continues to cough up blood-streaked sputum. Urine and tears are orange-red. Placed in a negative-pressure airborne isolation room; staff use fit-tested N95 respirators. Temperature 38.0 °C, HR 96/min, RR 22/min, BP 118/74 mm Hg, SpO2 94% on room air. Admission labs drawn.",
    hpNote:
      "Smear-positive cavitary right upper lobe pulmonary TB on week 3 of isoniazid, rifampin, pyrazinamide, and ethambutol with pyridoxine. New GI symptoms and scleral icterus raise concern for antituberculosis drug-induced liver injury in the setting of alcohol use. Admission liver panel pending. Maintain airborne isolation; withhold sedatives and acetaminophen until LFTs result.",
    ordersText:
      "1. Maintain airborne precautions in negative-pressure room; surgical mask for client during any transport. 2. STAT hepatic panel, bilirubin, INR, hepatitis serologies, CBC; repeat ALT/AST/bilirubin/INR daily. 3. IF ALT or AST > 3 times ULN with symptoms: HOLD isoniazid, rifampin, and pyrazinamide, CONTINUE ethambutol, and consult Infectious Disease for an interim non-hepatotoxic regimen. 4. Ondansetron 4 mg IV q8h PRN nausea (max 8 mg/day in hepatic impairment). 5. Thiamine 100 mg PO daily, folic acid 1 mg PO daily; CIWA-Ar monitoring q4h, lorazepam per CIWA protocol. 6. Avoid acetaminophen over 2 g/day, alcohol, and all hepatotoxic OTC products. 7. Baseline visual acuity and color vision; sputum AFB smear daily x3.",
    nursesNote1015:
      "Admission labs resulted: ALT 246 U/L, AST 212 U/L, total bilirubin 3.8 mg/dL, INR 1.4. Client has now vomited three times, has marked right upper quadrant tenderness, frank scleral and skin jaundice, and dark amber urine; temperature 38.2 °C, HR 108/min. He reports he has been taking acetaminophen 1,000 mg several times daily at the shelter for cough and body aches. Last drink was yesterday evening. Provider notified of the critical lab values.",
    progressNote1130:
      "Provider ordered isoniazid, rifampin, and pyrazinamide HELD, ethambutol continued, Infectious Disease consulted, and acetaminophen stopped. Nausea controlled after ondansetron 4 mg IV with no emesis for 60 minutes; jaundice persists. CIWA-Ar score 6. Airborne isolation is intact. Client's daughter, who is 26 weeks pregnant, called to ask whether she may visit; the client asks when he can stop wearing the mask and when he can leave isolation.",
    ncjmmBlueprint: {
      recognizeCues: "Identify cavitary RUQ TB with 3+ smear on four-drug therapy, new nausea, vomiting, jaundice, RUQ tenderness, ALT 246 U/L, AST 212 U/L, bilirubin 3.8 mg/dL, INR 1.4, heavy acetaminophen and alcohol use, and orange-red urine.",
      analyzeCues: "Differentiate expected rifampin discoloration from icterus, link isoniazid, rifampin, and pyrazinamide plus acetaminophen and alcohol to hepatocellular injury, and apply the > 3 times ULN with symptoms threshold.",
      prioritizeHypotheses: "Prioritize acute drug-induced liver injury over ethambutol optic neuropathy, B6-deficiency neuropathy, or gout, while maintaining airborne transmission control.",
      generateSolutions: "Hold hepatotoxic antituberculosis drugs, continue ethambutol with ID guidance, stop acetaminophen and alcohol, monitor LFTs and INR, manage nausea, and screen for alcohol withdrawal.",
      takeAction: "Notify the provider of critical labs, hold the drugs as ordered, maintain negative-pressure isolation with N95 respirators, give ondansetron, and begin CIWA-Ar monitoring with thiamine.",
      evaluateOutcomes: "Confirm resolved vomiting, trending ALT/AST/bilirubin on repeat, no bleeding or encephalopathy, intact isolation, and understanding of why the mask and isolation must continue until three negative smears.",
    },
    pharmacologyAndAntidotes: [
      "Isoniazid (INH): hepatotoxicity (higher with alcohol, age > 35), peripheral neuropathy prevented by pyridoxine 25–50 mg daily; take on an empty stomach; avoid tyramine/histamine-rich foods (aged cheese, red wine, tuna); can raise phenytoin levels",
      "Rifampin: orange-red discoloration of urine, sweat, and tears (harmless), strong CYP450 inducer that reduces effectiveness of oral contraceptives, warfarin, and many other drugs; hepatotoxic and may cause flu-like syndrome",
      "Pyrazinamide: hepatotoxicity, hyperuricemia and gout flares, and photosensitivity; ethambutol: dose-related optic neuritis causing blurred vision and loss of red-green discrimination; monitor monthly acuity and color vision and report visual change immediately",
      "Acetaminophen: therapeutic maximum 4 g/day for healthy adults but limit to 2 g/day in alcohol use and liver injury; antidote for overdose is N-acetylcysteine; avoid concurrent hepatotoxins",
      "Ondansetron: acceptable antiemetic but limit to 8 mg/day in severe hepatic impairment and monitor QT; benzodiazepines such as lorazepam (glucuronidated, not oxidized) are safer than diazepam in liver disease for alcohol withdrawal; give thiamine before glucose in alcohol use disorder",
    ],
    redFlagsAndComplications: [
      "Acute liver failure: worsening jaundice, INR > 1.5 with encephalopathy (asterixis, confusion), ascites, bleeding; escalate immediately",
      "Failure to maintain airborne isolation: leaving the negative-pressure room unmasked, staff entering with a surgical mask instead of a fit-tested N95, or discontinuing precautions because the client is on therapy",
      "Drug-resistant TB: positive cultures after 2 months or nonadherence; multidrug-resistant TB (resistance to isoniazid and rifampin) requires prolonged regimens (bedaquiline, pretomanid, linezolid)",
      "Massive hemoptysis from cavity erosion: position bleeding lung down, maintain airway, suction, and call rapid response",
      "Alcohol withdrawal (tremor, tachycardia, hallucinations, seizures) occurring 6–72 hours after last drink; monitor with CIWA-Ar and treat per protocol",
    ],
    q1Recognize: {
      abnormalCues: [
        "ALT 246 U/L and AST 212 U/L with total bilirubin 3.8 mg/dL and INR 1.4",
        "New vomiting x3, RUQ tenderness, and frank scleral and skin jaundice with dark amber urine",
        "Client has been taking acetaminophen 1,000 mg several times daily while drinking alcohol",
        "Sputum AFB smear 3+ with right upper lobe cavitary infiltrate on chest radiograph",
      ],
      normalCues: [
        "Orange-red urine and tears (expected rifampin effect)",
        "Visual acuity 20/20 and normal red-green color vision",
      ],
    },
    q2Analyze: {
      col1Label: "Drug-induced hepatotoxicity requiring action",
      col2Label: "Infectivity and transmission control",
      col3Label: "Expected or non-hazardous medication effect",
      rows: [
        { text: "ALT 246 U/L (6 times upper limit of normal) with vomiting and jaundice", col: "c1", explanation: "ALT or AST > 3 times ULN with symptoms meets guideline criteria to hold isoniazid, rifampin, and pyrazinamide until liver function is reassessed." },
        { text: "Daily alcohol intake and acetaminophen 1,000 mg several times daily", col: "c1", explanation: "Alcohol and acetaminophen add hepatocellular stress and potentiate isoniazid, rifampin, and pyrazinamide injury." },
        { text: "AFB smear 3+ with cavitary right upper lobe disease and persistent cough", col: "c2", explanation: "High bacillary burden and cavitation mean he remains highly infectious and requires airborne precautions with negative-pressure room and N95 respirators for staff." },
        { text: "Three consecutive negative sputum smears collected at least 8 hours apart", col: "c2", explanation: "Along with clinical improvement and effective therapy, this is the criterion to discontinue airborne isolation; time on treatment alone is not enough." },
        { text: "Orange-red urine, sweat, and tears", col: "c3", explanation: "Rifampin pigments body fluids harmlessly; this is expected and does not indicate bleeding or liver failure, although it can stain soft contact lenses." },
      ],
    },
    q3Prioritize: {
      topRisk: "acute drug-induced liver injury progressing to acute liver failure",
      distractorRisks: ["ethambutol-induced optic neuritis", "isoniazid-induced peripheral neuropathy", "pyrazinamide-induced gouty arthritis"],
      evidence1: "ALT 246 U/L and total bilirubin 3.8 mg/dL with vomiting and jaundice",
      distractorEv1: ["orange-red urine and tears", "sputum AFB smear 3+"],
      evidence2: "concurrent isoniazid, rifampin, and pyrazinamide therapy with daily alcohol and acetaminophen use",
      distractorEv2: ["visual acuity of 20/20", "codeine intolerance"],
    },
    q4Solutions: {
      indicated: [
        "Notify the provider of the critical ALT, AST, bilirubin, and INR values and hold isoniazid, rifampin, and pyrazinamide as ordered.",
        "Maintain airborne precautions with negative-pressure room, fit-tested N95 for all staff entering, and surgical mask on the client for any transport.",
        "Monitor serial LFTs, bilirubin, INR, bleeding signs, and level of consciousness for encephalopathy, and give ondansetron for nausea as ordered.",
        "Begin CIWA-Ar monitoring q4h, give thiamine, and teach complete avoidance of alcohol and hepatotoxic over-the-counter products.",
      ],
      contraindicated: [
        "Administer acetaminophen 1,000 mg every 6 hours for fever and right upper quadrant discomfort.",
        "Discontinue airborne isolation because the client has already received 3 weeks of antituberculosis therapy.",
      ],
    },
    q5Bowtie: {
      condition: "Antituberculosis drug-induced hepatotoxicity in active pulmonary tuberculosis",
      distractorConditions: ["Latent tuberculosis infection", "Acute viral hepatitis A", "Ethambutol-induced optic neuropathy"],
      actions: [
        "Hold isoniazid, rifampin, and pyrazinamide per provider order and notify prescriber and Infectious Disease",
        "Maintain airborne isolation and monitor serial ALT, AST, bilirubin, and INR",
      ],
      distractorActions: [
        "Continue all four antituberculosis drugs and recheck liver enzymes next week",
        "Discontinue airborne precautions and move the client to a standard room",
        "Give acetaminophen 1,000 mg every 6 hours for pain and fever",
      ],
      parameters: [
        "ALT, AST, total bilirubin, and INR trend",
        "Level of consciousness, scleral color, and bleeding signs",
      ],
      distractorParameters: [
        "Serum calcium and phosphorus",
        "Urine specific gravity",
        "Serum amylase and lipase",
      ],
    },
    q6Evaluate: {
      effective: [
        "Nausea controlled with ondansetron and no vomiting for 60 minutes",
        "Isoniazid, rifampin, and pyrazinamide held with Infectious Disease consulted and acetaminophen discontinued",
        "Airborne isolation maintained and client verbalizes that the mask and isolation continue until three negative smears and clinical improvement",
      ],
      ineffective: [
        "Persistent scleral and skin jaundice requiring daily ALT, AST, bilirubin, and INR monitoring",
        "Client's daughter who is 26 weeks pregnant asking to visit shows a need for education that visits must follow isolation and infection-control rules",
      ],
      unrelated: "Client has a documented codeine intolerance",
    },
  },

  /* ================================================================== */
  /* 20. MYOCARDIAL INFARCTION (MI) / ANGINA                            */
  /* ================================================================== */
  {
    no: 20,
    systemGroup: "4. Cardiovascular System",
    system: "Cardiovascular",
    category: "Physiological Adaptation",
    topic: "Myocardial Infarction (MI) / Angina",
    title: "Case 20: Myocardial Infarction (MI) / Angina — Anterior STEMI, Nitrate Contraindication (Sildenafil) & Ventricular Fibrillation",
    difficulty: "advanced",
    summary:
      "A 61-year-old man with an anterior ST-elevation myocardial infarction who took sildenafil 14 hours earlier requires dual antiplatelet therapy and emergent PCI while nitroglycerin is withheld, then develops ventricular fibrillation with hypokalemia and hypomagnesemia, followed by successful defibrillation and LAD stenting.",
    patient: {
      name: "Raymond Castellano",
      age: "61 years",
      gender: "Male",
      setting: "Emergency Department to Cardiac Catheterization Laboratory and Cardiac Care Unit",
      chiefComplaint: "Crushing substernal chest pressure radiating to the left jaw and arm for 40 minutes with sweating and nausea",
      history: "Hypertension, hyperlipidemia, type 2 diabetes, smoker (30 pack-years), father had a myocardial infarction at age 52, erectile dysfunction",
      meds: ["Lisinopril 20 mg PO daily", "Atorvastatin 20 mg PO daily", "Metformin 500 mg PO BID", "Sildenafil 50 mg PO as needed (last dose 14 hours ago)"],
      allergies: "Sulfonamide antibiotics (rash)",
      vitals: { Temperature: "36.8 °C (98.2 °F)", "Heart rate": "98/min", "Respiratory rate": "22/min", "Blood pressure": "152/94 mm Hg", SpO2: "95% on room air" },
    },
    vitalsTrend: [
      ["Heart rate and rhythm", "98/min, sinus tachycardia with ST elevation", "Pulseless ventricular fibrillation -> after one 200 J shock: 112/min sinus", "78/min, normal sinus rhythm, ST elevation resolving"],
      ["Blood pressure", "152/94 mm Hg", "No pulse -> 96/58 mm Hg after return of circulation", "118/72 mm Hg"],
      ["Respiratory rate", "22/min", "Apneic -> 20/min after ROSC", "18/min"],
      ["SpO2", "95% on room air (no oxygen needed)", "Unreadable -> 94% on 2 L/min", "97% on 2 L/min nasal cannula"],
      ["Chest pain (0–10)", "8/10, crushing, unrelieved by rest", "10/10 before VF; 6/10 after ROSC", "1/10 after stent placement"],
    ],
    labRows: [
      ["Troponin I / CK-MB", "Troponin < 0.04 ng/mL / CK-MB 0–5 ng/mL", "Troponin 4.8 ng/mL (C) / CK-MB 28 ng/mL (H)", "Troponin 22.6 ng/mL (C) / CK-MB 96 ng/mL (H)"],
      ["Serum Potassium / Magnesium", "K 3.5–5.0 mEq/L / Mg 1.6–2.6 mg/dL", "K 3.3 mEq/L (L) / Mg 1.5 mg/dL (L)", "K 4.4 mEq/L / Mg 2.1 mg/dL after replacement"],
      ["12-lead ECG and rhythm", "Normal sinus rhythm; no ST deviation", "Coarse ventricular fibrillation, then sinus rhythm 112/min after one 200 J shock; persistent anterior ST elevation", "Sinus rhythm 78/min; ST elevation resolving > 50%, new Q waves V1–V3"],
      ["Coronary angiography / LV function", "No obstructive CAD; LVEF 55–70%", "Pending; client being prepared for emergent PCI", "Proximal LAD 100% thrombotic occlusion treated with drug-eluting stent, TIMI 3 flow; LVEF about 35% with anterior hypokinesis"],
      ["Lipid panel / Glucose / Creatinine", "LDL < 70 mg/dL (very high risk) / glucose 70–110 mg/dL / Cr 0.7–1.3 mg/dL", "LDL 162 mg/dL (H) / glucose 214 mg/dL (H) / Cr 1.0 mg/dL", "Glucose 198 mg/dL (H) / Cr 1.0 mg/dL (contrast given; recheck at 48 hours; hold metformin)"],
    ],
    labsAndDiagnostics: [
      "STEMI criteria: new ST elevation at the J point in two contiguous leads of >= 1 mm (>= 2 mm in V2–V3 for men >= 40 years); V1–V4 elevation indicates anterior wall MI from left anterior descending (LAD) occlusion; reciprocal ST depression in II, III, aVF supports the diagnosis; obtain a 12-lead ECG within 10 minutes of arrival",
      "Cardiac biomarkers: troponin I and T are the most sensitive and specific; they rise within 3–6 hours, peak at 24 hours, and remain elevated 7–14 days; CK-MB rises within 4–6 hours and normalizes in 48–72 hours (useful for reinfarction); do NOT wait for troponin to treat a STEMI",
      "Reperfusion goals: door-to-balloon (PCI) <= 90 minutes (or <= 120 minutes if transferred), door-to-needle for fibrinolysis <= 30 minutes only when PCI cannot be done within 120 minutes of first medical contact; fibrinolytics are contraindicated with recent hemorrhagic stroke, intracranial neoplasm, active bleeding, or aortic dissection",
      "Angina classification: stable angina is exertional, relieved by rest or nitroglycerin within 5 minutes and has no troponin rise; unstable angina occurs at rest or is new/crescendo with no troponin rise; NSTEMI has troponin elevation without persistent ST elevation; STEMI has persistent ST elevation with troponin rise",
      "Nitrates are contraindicated within 24 hours of sildenafil or vardenafil and within 48 hours of tadalafil (profound, refractory hypotension), with right ventricular infarction (preload dependent), SBP < 90 mm Hg or 30 mm Hg below baseline, and severe bradycardia or tachycardia",
      "Electrolytes in acute MI: maintain K >= 4.0 mEq/L and Mg >= 2.0 mg/dL to reduce ventricular dysrhythmia risk; hypokalemia (3.3) and hypomagnesemia (1.5) lower the fibrillation threshold; also hold metformin for 48 hours after iodinated contrast",
    ],
    nursesNote0800:
      "61-year-old male in the ED with crushing 8/10 substernal chest pressure radiating to the left jaw and arm for 40 minutes, diaphoretic and nauseated. Pain is not relieved by rest. HR 98/min, RR 22/min, BP 152/94 mm Hg, SpO2 95% on room air. 12-lead ECG at 8 minutes after arrival shows ST elevation 3 mm in V1–V4 with reciprocal depression in II, III, aVF. Initial troponin I 0.38 ng/mL. He reports taking sildenafil 50 mg last evening about 14 hours ago. Two large-bore IVs placed and cardiac monitoring continuous. Cardiac catheterization laboratory has been activated.",
    hpNote:
      "Acute anterior ST-elevation myocardial infarction, LAD territory, onset 40 minutes before arrival, door-to-balloon target within 90 minutes. Hemodynamically stable but at high arrhythmic risk. Sildenafil within 24 hours is an absolute contraindication to nitroglycerin. Oxygen not indicated (SpO2 95%). Dual antiplatelet therapy and anticoagulation to begin immediately; K and Mg to be repleted.",
    ordersText:
      "1. Aspirin 324 mg PO chewed NOW. 2. Ticagrelor 180 mg PO loading dose. 3. Heparin 60 units/kg IV bolus (max 4,000 units) then 12 units/kg/hr (max 1,000 units/hr). 4. Emergent PCI; door-to-balloon <= 90 minutes. 5. NO nitroglycerin (sildenafil taken 14 hours ago). 6. Oxygen ONLY if SpO2 < 90%. 7. Fentanyl 25 mcg IV q5min PRN if pain unrelieved (avoid morphine). 8. Atorvastatin 80 mg PO. 9. Place defibrillator pads; continuous ECG; crash cart at bedside. 10. IV potassium chloride 10 mEq/hr x 4 hours via monitored line and magnesium sulfate 2 g IV over 1 hour. 11. Hold metformin 48 hours after contrast. 12. In ventricular fibrillation: CPR, defibrillate 200 J biphasic immediately, epinephrine 1 mg after second shock, amiodarone 300 mg after third shock.",
    nursesNote1015:
      "While waiting in the pre-procedure area, the client says he feels faint and the chest pain is 10/10; he then loses consciousness. The monitor shows coarse ventricular fibrillation; no pulse. Code blue called and CPR begun. Defibrillator pads were already applied and one 200 J biphasic shock was delivered within 60 seconds, followed immediately by 2 minutes of CPR. Return of spontaneous circulation achieved: sinus rhythm 112/min, BP 96/58 mm Hg, SpO2 94% on 2 L/min. Potassium 3.3 mEq/L, magnesium 1.5 mg/dL, troponin I 4.8 ng/mL.",
    progressNote1130:
      "Client was taken for emergent PCI; the proximal LAD had a 100% thrombotic occlusion treated with a drug-eluting stent and TIMI 3 flow via radial access. Now in the CCU: sinus rhythm 78/min, BP 118/72 mm Hg, SpO2 97% on 2 L/min, chest pain 1/10, K 4.4 mEq/L, Mg 2.1 mg/dL, troponin I 22.6 ng/mL, LVEF about 35%. Radial site is soft, no hematoma, radial pulse 2+ with a TR band deflating per protocol. Client states he will stop ticagrelor as soon as he feels well and plans to resume sildenafil tonight.",
    ncjmmBlueprint: {
      recognizeCues: "Identify crushing substernal pain radiating to the left jaw and arm, diaphoresis, ST elevation 3 mm V1–V4 with reciprocal changes, troponin 0.38 ng/mL, sildenafil use 14 hours earlier, K 3.3 mEq/L, Mg 1.5 mg/dL, and later pulseless VF.",
      analyzeCues: "Link acute thrombotic LAD occlusion to transmural anterior ischemia and electrical instability, understand that nitrates plus a PDE-5 inhibitor cause profound hypotension, and recognize that low K and Mg increase the risk of VF.",
      prioritizeHypotheses: "Prioritize lethal ventricular arrhythmia (VF) and ongoing transmural infarction over stable angina, pericarditis, or reflux, because the myocardium is dying and the heart is electrically unstable.",
      generateSolutions: "Give aspirin, ticagrelor, and heparin, activate emergent PCI, withhold nitroglycerin, apply defibrillator pads, correct K and Mg, and defibrillate immediately if VF occurs.",
      takeAction: "Activate the cath lab, administer ordered antithrombotics, document and report sildenafil use, keep pads and crash cart at the bedside, and begin CPR plus immediate 200 J defibrillation for pulseless VF.",
      evaluateOutcomes: "Confirm pain relief, normal sinus rhythm, BP 118/72 mm Hg, normalized K 4.4 and Mg 2.1, intact radial access site and pulse, and teach dual antiplatelet adherence, medication safety with sildenafil, and cardiac rehabilitation.",
    },
    pharmacologyAndAntidotes: [
      "Aspirin 162–325 mg chewed (non-enteric coated) immediately for rapid platelet inhibition; ticagrelor 180 mg load then 90 mg BID, clopidogrel 600 mg load, or prasugrel 60 mg load as the P2Y12 inhibitor; dual antiplatelet therapy usually continues 12 months after a drug-eluting stent and must never be stopped early without cardiology approval",
      "Nitroglycerin 0.4 mg SL q5 minutes x3 relieves ischemic pain by venodilation: HOLD if SBP < 90 mm Hg, RV infarction, or PDE-5 inhibitor use (sildenafil/vardenafil within 24 hours, tadalafil within 48 hours); the interaction produces severe hypotension",
      "Heparin 60 units/kg bolus then 12 units/kg/hr with aPTT 1.5–2.5 times control (or ACT during PCI); antidote protamine sulfate; fentanyl is preferred over morphine because morphine delays P2Y12 absorption and may increase mortality in ACS",
      "Beta-blocker (metoprolol 25–50 mg PO within 24 hours) reduces myocardial oxygen demand if no heart failure, hypotension, bradycardia, or heart block; high-intensity statin (atorvastatin 80 mg), ACE inhibitor/ARB, and aldosterone antagonist (if LVEF <= 40%) are started before discharge",
      "Ventricular fibrillation ACLS: immediate defibrillation 200 J biphasic, CPR 2 minutes, epinephrine 1 mg IV after the second shock repeated every 3–5 minutes, amiodarone 300 mg IV after the third shock; after ROSC target SBP > 90 mm Hg, avoid hyperoxia (SpO2 92–98%), and prevent fever",
    ],
    redFlagsAndComplications: [
      "Ventricular fibrillation/pulseless VT and sudden cardiac death within the first 24–48 hours; early defibrillation is the only effective treatment",
      "Cardiogenic shock: SBP < 90 mm Hg, cool clammy skin, oliguria, rising lactate, pulmonary edema; may require intra-aortic balloon pump, inotropes, or mechanical support",
      "Mechanical complications at days 3–7: papillary muscle rupture (new loud holosystolic murmur), ventricular septal rupture, free wall rupture and tamponade; report any new murmur or hypotension immediately",
      "Access site complications after PCI: radial or femoral hematoma, pseudoaneurysm, retroperitoneal bleed (back pain, hypotension), and loss of distal pulse; check site and pulse per protocol, keep radial wrist neutral during TR band use",
      "Patient teaching: never stop aspirin or ticagrelor early (stent thrombosis); avoid PDE-5 inhibitors with nitrates; cardiac rehabilitation, smoking cessation, LDL goal < 55–70 mg/dL, daily weights, and call 911 for chest pain not relieved after 5 minutes",
    ],
    q1Recognize: {
      abnormalCues: [
        "ST elevation of 3 mm in leads V1–V4 with reciprocal ST depression in leads II, III, and aVF",
        "Troponin I 0.38 ng/mL at 50 minutes rising to 4.8 ng/mL with persistent 8/10 crushing chest pain",
        "Sildenafil 50 mg taken 14 hours ago in a client with an acute coronary syndrome",
        "Serum potassium 3.3 mEq/L and magnesium 1.5 mg/dL with a sudden syncopal episode and coarse ventricular fibrillation",
      ],
      normalCues: [
        "SpO2 95% on room air without respiratory distress",
        "Creatinine 1.0 mg/dL before contrast administration",
      ],
    },
    q2Analyze: {
      col1Label: "Acute transmural myocardial ischemia and infarction",
      col2Label: "Electrical instability and arrhythmia risk",
      col3Label: "Medication safety consideration",
      rows: [
        { text: "ST elevation 3 mm in V1–V4 with reciprocal ST depression in II, III, aVF", col: "c1", explanation: "Complete thrombotic occlusion of the proximal LAD causes transmural anterior injury, with reciprocal changes in the inferior leads confirming a true STEMI." },
        { text: "Rising troponin I from 0.38 to 4.8 to 22.6 ng/mL", col: "c1", explanation: "Troponin is released by necrotic cardiomyocytes and rises in proportion to infarct size, but treatment must not wait for the result." },
        { text: "Potassium 3.3 mEq/L and magnesium 1.5 mg/dL", col: "c2", explanation: "Low K and Mg shorten the ventricular refractory period and increase irritability of ischemic myocardium, lowering the threshold for VF." },
        { text: "Coarse ventricular fibrillation with pulselessness", col: "c2", explanation: "Disorganized ventricular quivering produces no cardiac output; immediate 200 J defibrillation is the definitive treatment." },
        { text: "Sildenafil taken 14 hours ago", col: "c3", explanation: "Phosphodiesterase-5 inhibitors potentiate nitrate-induced vasodilation, so nitroglycerin is contraindicated within 24 hours (48 hours for tadalafil) because of severe, refractory hypotension." },
      ],
    },
    q3Prioritize: {
      topRisk: "ventricular fibrillation and sudden cardiac arrest from acute anterior ischemia",
      distractorRisks: ["stable angina pectoris", "acute pericarditis", "gastroesophageal reflux disease"],
      evidence1: "ST elevation of 3 mm in V1–V4 with troponin of 0.38 ng/mL and ongoing crushing chest pain",
      distractorEv1: ["LDL cholesterol of 162 mg/dL", "father's myocardial infarction at age 52"],
      evidence2: "potassium of 3.3 mEq/L and magnesium of 1.5 mg/dL with active ischemia",
      distractorEv2: ["sulfonamide allergy", "blood glucose of 214 mg/dL"],
    },
    q4Solutions: {
      indicated: [
        "Give chewed aspirin 324 mg, ticagrelor 180 mg, and heparin per orders and keep the cath lab activated for PCI within 90 minutes of arrival.",
        "Withhold nitroglycerin, document sildenafil use 14 hours ago, and inform the provider.",
        "Keep defibrillator pads applied with continuous ECG monitoring and a crash cart at the bedside.",
        "Replace potassium to 4.0 mEq/L or greater and magnesium to 2.0 mg/dL or greater per protocol.",
      ],
      contraindicated: [
        "Administer nitroglycerin 0.4 mg sublingual every 5 minutes for up to 3 doses.",
        "Apply a 15 L/min non-rebreather mask for his SpO2 of 95% on room air.",
      ],
    },
    q5Bowtie: {
      condition: "Acute anterior ST-elevation myocardial infarction (STEMI)",
      distractorConditions: ["Unstable angina without troponin elevation", "Acute pericarditis", "Stable angina pectoris"],
      actions: [
        "Administer aspirin 324 mg chewed, a P2Y12 inhibitor, and heparin and activate emergent PCI",
        "Apply defibrillator pads with continuous ECG monitoring while repleting K and Mg and withholding nitrates",
      ],
      distractorActions: [
        "Give sublingual nitroglycerin 0.4 mg every 5 minutes for 3 doses",
        "Administer high-flow oxygen at 15 L/min via non-rebreather mask",
        "Schedule an outpatient exercise stress test for next week",
      ],
      parameters: [
        "Serial troponin, 12-lead ST-segment changes, and cardiac rhythm",
        "Blood pressure, chest pain level, and radial access site and pulse",
      ],
      distractorParameters: [
        "Serum ammonia and total bilirubin",
        "Peak expiratory flow and sputum culture",
        "Urine culture and urine specific gravity",
      ],
    },
    q6Evaluate: {
      effective: [
        "Chest pain decreased from 8–10/10 to 1/10 with ST elevation resolving after PCI with TIMI 3 flow",
        "Sinus rhythm 78/min with blood pressure 118/72 mm Hg and no recurrence of ventricular fibrillation",
        "Potassium 4.4 mEq/L and magnesium 2.1 mg/dL with the radial site soft and radial pulse 2+",
      ],
      ineffective: [
        "LVEF about 35% requiring beta-blocker, ACE inhibitor, and heart failure monitoring and ICD evaluation at 40 days or more",
        "Client states he will stop ticagrelor when he feels well and resume sildenafil tonight, showing a need for teaching about stent thrombosis and nitrate interaction",
      ],
      unrelated: "Client has a documented sulfonamide allergy",
    },
  },

  /* ================================================================== */
  /* 21. HEART FAILURE (CHF)                                            */
  /* ================================================================== */
  {
    no: 21,
    systemGroup: "4. Cardiovascular System",
    system: "Cardiovascular",
    category: "Physiological Adaptation",
    topic: "Heart Failure (CHF)",
    title: "Case 21: Heart Failure (CHF) — Acute Decompensated HFrEF, Flash Pulmonary Edema & Diuretic-Induced Hypokalemia",
    difficulty: "difficult",
    summary:
      "A 72-year-old woman with HFrEF (EF 25%) on digoxin and spironolactone develops acute decompensation after sodium excess, then flash pulmonary edema (SpO2 82%, pink frothy sputum, BP 190/108 mm Hg), requiring upright positioning, BiPAP, IV loop diuretic, IV nitroglycerin, and safe potassium replacement while monitoring digoxin toxicity risk.",
    patient: {
      name: "Margaret Ellison",
      age: "72 years",
      gender: "Female",
      setting: "Cardiac Telemetry (Step-Down) Unit",
      chiefComplaint: "5 days of worsening shortness of breath, needing 3 pillows to sleep, and leg swelling with 3.4 kg weight gain",
      history: "Ischemic cardiomyopathy with HFrEF (LVEF 25%), prior MI, hypertension, chronic kidney disease stage 3a; ate canned soup and ham over the holiday and missed furosemide for 3 days; dry weight 80.8 kg",
      meds: ["Sacubitril/valsartan 49/51 mg PO BID", "Carvedilol 12.5 mg PO BID", "Spironolactone 25 mg PO daily", "Furosemide 40 mg PO daily", "Digoxin 0.125 mg PO daily", "Atorvastatin 40 mg PO daily"],
      allergies: "Penicillin (anaphylaxis)",
      vitals: { Temperature: "36.9 °C (98.4 °F)", "Heart rate": "106/min", "Respiratory rate": "28/min", "Blood pressure": "158/96 mm Hg", SpO2: "90% on room air" },
    },
    vitalsTrend: [
      ["Heart rate", "106/min, sinus tachycardia", "126/min, sinus tachycardia with PVCs", "88/min"],
      ["Respiratory rate", "28/min with orthopnea", "36/min with pink frothy sputum", "22/min"],
      ["Blood pressure", "158/96 mm Hg", "190/108 mm Hg", "132/78 mm Hg after nitroglycerin infusion"],
      ["SpO2 and oxygen support", "90% on room air -> 93% on 4 L/min NC", "82% on 4 L/min NC", "94% on BiPAP weaned to 4 L/min NC"],
      ["Urine output (hourly) / weight", "35 mL/hr / 84.2 kg (dry weight 80.8 kg)", "60 mL/hr", "220 mL/hr; net -1.9 L since 0800"],
    ],
    labRows: [
      ["BNP", "< 100 pg/mL", "1,620 pg/mL (H)", "Not repeated"],
      ["Serum Sodium / Potassium", "Na 135–145 mEq/L / K 3.5–5.0 mEq/L", "Na 129 mEq/L (L) / K 3.4 mEq/L (L)", "Na 132 mEq/L (L) / K 3.1 mEq/L (L)"],
      ["Magnesium / Digoxin level", "Mg 1.6–2.6 mg/dL / digoxin 0.5–0.9 ng/mL (HF goal)", "Mg 1.5 mg/dL (L) / digoxin level pending", "Mg 1.5 mg/dL (L) / digoxin 0.9 ng/mL (therapeutic)"],
      ["BUN / Creatinine", "BUN 7–20 mg/dL / Cr 0.6–1.1 mg/dL (baseline 1.3)", "BUN 38 (H) / Cr 1.7 (H)", "BUN 38 (H) / Cr 1.5 (H)"],
      ["Arterial Blood Gas / Chest radiograph / Echocardiogram", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100; no pulmonary congestion", "pH 7.29 (L) / PaCO2 52 (H) / PaO2 46 (C); CXR: bilateral alveolar edema", "pH 7.40 / PaCO2 38 / PaO2 82; CXR: edema clearing; echo LVEF 25% (known)"],
    ],
    labsAndDiagnostics: [
      "BNP > 100 pg/mL (or NT-proBNP > 900 pg/mL in adults 50–75) supports heart failure as the cause of dyspnea; levels are lower in obesity and higher with renal impairment, and sacubitril/valsartan raises BNP because neprilysin normally degrades it, so NT-proBNP is the preferred marker for clients on sacubitril/valsartan",
      "Echocardiography defines type: HFrEF has LVEF <= 40% (systolic failure, ventricle cannot eject) and HFpEF has LVEF >= 50% (diastolic failure, stiff ventricle); EF 25% indicates severe systolic dysfunction and high risk of sudden death",
      "Left-sided failure causes pulmonary congestion: dyspnea, orthopnea, paroxysmal nocturnal dyspnea, crackles, S3 gallop, cough with pink frothy sputum in flash pulmonary edema; right-sided failure causes JVD, hepatomegaly, ascites, dependent pitting edema, and weight gain of > 1 kg (2 lb) per day or > 2.3 kg (5 lb) per week",
      "ABG in flash pulmonary edema: initial respiratory alkalosis with hypoxemia (pH 7.47, PaO2 56) that evolves to respiratory acidosis as fatigue and alveolar flooding develop (pH 7.29, PaCO2 52); this is an indication for noninvasive positive-pressure ventilation",
      "Loop diuretic electrolyte effects: furosemide wastes potassium, magnesium, and sodium; hypokalemia (3.1 mEq/L) and hypomagnesemia raise digoxin toxicity and ventricular ectopy risk even with a therapeutic digoxin level; replace K at no more than 10 mEq/hr peripherally with ECG monitoring",
      "Chronic management pillars (GDMT) for HFrEF: ARNI (sacubitril/valsartan) or ACE inhibitor/ARB, evidence-based beta-blocker (carvedilol, metoprolol succinate, bisoprolol), mineralocorticoid antagonist (spironolactone), SGLT2 inhibitor (empagliflozin or dapagliflozin 10 mg daily); ivabradine, hydralazine/isosorbide dinitrate, and device therapy (ICD if EF <= 35%) as indicated",
    ],
    nursesNote0800:
      "72-year-old female on telemetry reports 5 days of increasing shortness of breath, three-pillow orthopnea, and swollen legs. She ate canned soup and ham over the holiday weekend and ran out of furosemide 3 days ago. Weight is 84.2 kg (dry weight 80.8 kg). She sits upright, breathing 28/min. Bibasilar crackles to the mid-lung fields, S3 gallop, JVD to 10 cm above the sternal angle, and 3+ pitting edema to the knees. HR 106/min, BP 158/96 mm Hg, SpO2 90% on room air (93% on 4 L/min). BNP 1,480 pg/mL; chest radiograph shows cardiomegaly with Kerley B lines.",
    hpNote:
      "Acute decompensated HFrEF (LVEF 25%) precipitated by dietary sodium excess and missed diuretic doses. Volume overloaded by about 3.4 kg with pulmonary congestion and mild hypoxemia. Current GDMT: sacubitril/valsartan, carvedilol, spironolactone, furosemide, and digoxin. Plan IV diuresis, 2 g sodium diet, 1.5–2 L fluid restriction, daily weights, strict intake and output, telemetry, and electrolyte monitoring.",
    ordersText:
      "1. High Fowler's position with legs dependent; oxygen 2–4 L/min to keep SpO2 >= 92%. 2. Furosemide 80 mg IV over 20 minutes (no faster than 4 mg/min); reassess urine output in 2 hours and double the dose if < 100 mL/hr per hour. 3. Strict I&O, daily standing weight, telemetry, 2 g sodium diet, fluid restriction 1.5 L/day. 4. Continue carvedilol, sacubitril/valsartan, digoxin (hold if apical pulse < 60/min), and spironolactone; check K, Mg, creatinine, and digoxin level. 5. IF pulmonary edema develops: BiPAP, repeat furosemide 120 mg IV, and nitroglycerin infusion starting at 10 mcg/min titrated every 5 minutes to SBP 110–140 mm Hg (hold if SBP < 100 mm Hg). 6. Potassium chloride 10 mEq/hr IV (maximum 10 mEq/hr peripherally) for K < 3.5 mEq/L with continuous ECG; magnesium sulfate 2 g IV for Mg < 1.8 mg/dL. 7. Avoid NSAIDs and IV morphine.",
    nursesNote1015:
      "Client abruptly becomes extremely short of breath, anxious, and diaphoretic, sitting bolt upright and coughing up pink, frothy sputum. RR 36/min, HR 126/min with frequent PVCs, BP 190/108 mm Hg, SpO2 82% on 4 L/min. Diffuse wet crackles to the apices bilaterally. Urine output was only 60 mL/hr after the first furosemide 80 mg dose. ABG: pH 7.29, PaCO2 52 mm Hg, PaO2 46 mm Hg. Potassium 3.4 mEq/L and magnesium 1.5 mg/dL. Rapid response called.",
    progressNote1130:
      "After sitting at 90 degrees with legs dangling, BiPAP (IPAP 12 / EPAP 6, FiO2 0.60), furosemide 120 mg IV, and nitroglycerin infusion at 20 mcg/min, BP is 132/78 mm Hg, HR 88/min, RR 22/min, SpO2 94% (weaned to 4 L/min NC). Crackles are now present only at the bases, sputum has cleared, and urine output is 220 mL/hr with net negative 1.9 L since 0800. Repeat K is 3.1 mEq/L, Mg 1.5 mg/dL, digoxin 0.9 ng/mL, ECG with occasional PVCs. Potassium chloride 10 mEq/hr IV and magnesium sulfate are infusing. The client says she will keep eating soup because she does not like unsalted food.",
    ncjmmBlueprint: {
      recognizeCues: "Identify orthopnea, weight gain of 3.4 kg, crackles, S3, JVD, 3+ pitting edema, BNP 1,480, then pink frothy sputum, SpO2 82%, BP 190/108 mm Hg, HR 126/min, pH 7.29/PaCO2 52/PaO2 46, and K 3.4 mEq/L that falls to 3.1 mEq/L.",
      analyzeCues: "Link decreased LV ejection (EF 25%), neurohormonal activation, and sodium retention to elevated pulmonary capillary pressure, alveolar flooding, hypoxemia, and respiratory acidosis, and connect diuretic-induced hypokalemia with digoxin toxicity and ventricular ectopy.",
      prioritizeHypotheses: "Prioritize acute cardiogenic pulmonary edema with respiratory failure over hypokalemia, renal injury, or digoxin toxicity because hypoxemia is immediately life-threatening, then treat hypokalemia.",
      generateSolutions: "Position upright with legs dependent, start BiPAP, give IV furosemide, titrate IV nitroglycerin to BP, replace K and Mg safely, and reinforce sodium restriction and daily weights.",
      takeAction: "Call rapid response, give BiPAP and IV loop diuretic and nitroglycerin infusion, monitor telemetry and urine output, and infuse potassium chloride no faster than 10 mEq/hr with ECG monitoring.",
      evaluateOutcomes: "Verify SpO2 94%, crackles limited to the bases, BP 132/78 mm Hg, urine output 220 mL/hr, correction of K and Mg, therapeutic digoxin level, and client teach-back on 2 g sodium diet and daily weights.",
    },
    pharmacologyAndAntidotes: [
      "Furosemide (loop diuretic): IV push no faster than 4 mg/min (rapid push causes ototoxicity); causes hypokalemia, hypomagnesemia, hyponatremia, hypotension, and hyperuricemia; monitor urine output, weight, orthostatic BP, K, and Mg; dose IV at 1–2.5 times the home oral dose in acute decompensation",
      "Nitroglycerin IV infusion (start 10 mcg/min, titrate every 3–5 minutes): venodilation reduces preload and pulmonary congestion, hold for SBP < 90–100 mm Hg; use non-PVC tubing and glass bottle if required by pharmacy; contraindicated within 24 hours of sildenafil",
      "Digoxin 0.125 mg daily: therapeutic level for HF 0.5–0.9 ng/mL; toxicity signs include nausea, anorexia, yellow-green halos and blurred vision, bradycardia, and ventricular ectopy; hypokalemia and hypomagnesemia increase toxicity; antidote is digoxin immune Fab; hold for apical pulse < 60/min",
      "Sacubitril/valsartan (ARNI): risk of angioedema and hyperkalemia; must NOT be given within 36 hours of an ACE inhibitor; spironolactone causes hyperkalemia and gynecomastia (monitor K and creatinine); carvedilol must not be stopped abruptly and is held in cardiogenic shock",
      "Potassium chloride IV: never IV push or bolus; peripheral maximum 10 mEq/hr (up to 20 mEq/hr via central line with continuous ECG); dilute in 100 mL, verify urine output > 0.5 mL/kg/hr, and monitor for hyperkalemia especially with spironolactone and ARNI; avoid NSAIDs (sodium and fluid retention)",
    ],
    redFlagsAndComplications: [
      "Acute pulmonary edema: sudden severe dyspnea, pink frothy sputum, SpO2 < 90%, diffuse crackles, anxiety, and cyanosis; requires immediate upright position, oxygen/BiPAP, IV diuretic, and vasodilator",
      "Cardiogenic shock: SBP < 90 mm Hg, cool clammy extremities, oliguria, and altered mentation; hold vasodilators and beta-blockers and prepare for inotropes",
      "Hypokalemia and digoxin-related dysrhythmias: PVCs, ventricular tachycardia, torsades; keep K >= 4.0 and Mg >= 2.0 mg/dL",
      "Worsening renal function (cardiorenal syndrome) and hyponatremia: creatinine rise > 0.3 mg/dL; avoid NSAIDs and contrast where possible",
      "Patient teaching: daily morning weight after voiding; call for gain of 1 kg (2–3 lb) in 24 hours or 2.3 kg (5 lb) in a week; 2 g sodium diet and read labels (canned soups, ham, processed foods); fluid restriction as prescribed; elevate legs; take medications daily; avoid NSAIDs and decongestants",
    ],
    q1Recognize: {
      abnormalCues: [
        "Pink, frothy sputum with SpO2 82% on 4 L/min and diffuse wet crackles to the apices",
        "BP 190/108 mm Hg with HR 126/min and frequent PVCs",
        "ABG pH 7.29, PaCO2 52 mm Hg, PaO2 46 mm Hg",
        "Weight 84.2 kg (3.4 kg above dry weight), JVD, S3 gallop, and 3+ pitting edema with BNP 1,480 pg/mL",
      ],
      normalCues: [
        "Digoxin level 0.9 ng/mL (within the heart failure target range)",
        "Troponin not elevated and afebrile at 36.9 °C",
      ],
    },
    q2Analyze: {
      col1Label: "Left ventricular failure with pulmonary congestion",
      col2Label: "Right-sided congestion and fluid overload",
      col3Label: "Diuretic and electrolyte-related hazard",
      rows: [
        { text: "Pink frothy sputum, diffuse crackles, and PaO2 46 mm Hg", col: "c1", explanation: "Elevated left atrial and pulmonary capillary pressure forces plasma and red cells into alveoli, impairing gas exchange." },
        { text: "S3 gallop, LVEF 25%, and BP 190/108 mm Hg with HR 126/min", col: "c1", explanation: "A weak ventricle with sympathetic surge and high afterload cannot eject the preload volume, producing rapid decompensation." },
        { text: "JVD, 3+ pitting edema, and 3.4 kg weight gain", col: "c2", explanation: "Systemic venous congestion and sodium and water retention from neurohormonal activation expand extracellular volume." },
        { text: "Sodium 129 mEq/L", col: "c2", explanation: "Excess ADH and fluid retention dilute serum sodium, a marker of advanced heart failure." },
        { text: "Potassium 3.1 mEq/L and magnesium 1.5 mg/dL after high-dose IV furosemide", col: "c3", explanation: "Loop diuretics waste K and Mg, which with digoxin raises the risk of ventricular ectopy and digoxin toxicity." },
      ],
    },
    q3Prioritize: {
      topRisk: "acute cardiogenic pulmonary edema with hypoxemic and hypercapnic respiratory failure",
      distractorRisks: ["hypovolemic shock from over-diuresis", "cardiac tamponade", "tension pneumothorax"],
      evidence1: "SpO2 of 82% with pink frothy sputum and crackles to the apices",
      distractorEv1: ["serum sodium of 129 mEq/L", "creatinine of 1.7 mg/dL"],
      evidence2: "blood pressure of 190/108 mm Hg with heart rate of 126/min and pH 7.29 with PaCO2 52 mm Hg",
      distractorEv2: ["penicillin allergy", "digoxin level of 0.9 ng/mL"],
    },
    q4Solutions: {
      indicated: [
        "Position the client upright at 90 degrees with legs dependent and start BiPAP as ordered for hypoxemia and rising PaCO2.",
        "Administer IV furosemide no faster than 4 mg/min and monitor hourly urine output and orthostatic changes.",
        "Titrate the IV nitroglycerin infusion to SBP 110–140 mm Hg and hold it if SBP falls below 100 mm Hg.",
        "Infuse potassium chloride at 10 mEq/hr or less with continuous ECG monitoring and replace magnesium as ordered.",
      ],
      contraindicated: [
        "Place the client supine and infuse 500 mL of 0.9% sodium chloride to support preload.",
        "Administer potassium chloride 40 mEq by rapid IV push to correct the potassium of 3.1 mEq/L.",
      ],
    },
    q5Bowtie: {
      condition: "Acute decompensated heart failure with cardiogenic pulmonary edema",
      distractorConditions: ["Cardiac tamponade", "Community-acquired pneumonia with sepsis", "Acute COPD exacerbation"],
      actions: [
        "Position upright in high Fowler's, start BiPAP, and give IV loop diuretic with IV nitroglycerin titrated to blood pressure",
        "Replace potassium at 10 mEq/hr or less with ECG monitoring and replace magnesium",
      ],
      distractorActions: [
        "Lay the client supine and infuse a 500 mL normal saline bolus",
        "Administer potassium chloride by IV push over 5 minutes",
        "Give an extra dose of digoxin 0.25 mg IV to increase contractility",
      ],
      parameters: [
        "SpO2, work of breathing, breath sounds, urine output, and daily weight",
        "Serum potassium and magnesium, digoxin level, and ECG rhythm",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen and PSA velocity",
        "Peak expiratory flow rate",
        "Serum amylase and lipase",
      ],
    },
    q6Evaluate: {
      effective: [
        "SpO2 improved from 82% to 94% and respiratory rate decreased from 36/min to 22/min with crackles limited to the bases",
        "Urine output increased to 220 mL/hr with net negative balance of 1.9 L and blood pressure of 132/78 mm Hg",
        "Digoxin level remains therapeutic at 0.9 ng/mL with heart rate 88/min",
      ],
      ineffective: [
        "Potassium 3.1 mEq/L and magnesium 1.5 mg/dL requiring continued IV replacement with ECG monitoring for PVCs",
        "Client states she will continue eating canned soup, showing a need for reinforcement of the 2 g sodium diet and label reading",
      ],
      unrelated: "Client has a documented penicillin allergy",
    },
  },
];
