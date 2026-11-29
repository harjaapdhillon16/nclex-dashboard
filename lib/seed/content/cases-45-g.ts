/**
 * NGN unfolding case-study specs, batch G: Cases 28-33
 * (Burn Injuries, Blood Transfusion Reaction, Stroke, Cerebral Edema / ICP,
 * Traumatic Brain Injury, Seizures / Status Epilepticus).
 */
import type { RawCaseSpec } from "./cases-45-research";

export const RAW_SPECS_G: RawCaseSpec[] = [
  /* ================================================================== */
  /* 28. BURN INJURIES                                                  */
  /* ================================================================== */
  {
    no: 28,
    systemGroup: "5. Critical Care / Emergency",
    system: "Multisystem",
    category: "Physiological Adaptation",
    topic: "Burn Injuries",
    title: "Case 28: Burn Injuries — 40% TBSA Thermal Burn with Inhalation Injury, Parkland Resuscitation & Impending Airway Obstruction",
    difficulty: "advanced",
    summary:
      "A 38-year-old man with partial- and full-thickness burns over roughly 40% of his body surface area after an enclosed-space house fire develops hoarseness and stridor with oliguria during Parkland fluid resuscitation. Carbon monoxide poisoning produces a falsely reassuring pulse oximetry reading, and a circumferential forearm burn threatens perfusion.",
    patient: {
      name: "Marcus Hollander",
      age: "38 years",
      gender: "Male",
      setting: "Emergency Department to Burn Intensive Care Unit",
      chiefComplaint: "Burns to chest, abdomen, both arms and face after escaping a house fire; sore throat and cough with black sputum",
      history: "Mild intermittent asthma, current smoker (10 pack-years); trapped in a smoke-filled bedroom for about 20 minutes at 0700; weight 80 kg; last tetanus booster 12 years ago",
      meds: ["Albuterol MDI 2 puffs PRN", "No daily prescription medications"],
      allergies: "Sulfonamide antibiotics (diffuse rash)",
      vitals: { Temperature: "36.2 °C (97.2 °F)", "Heart rate": "118/min", "Respiratory rate": "26/min", "Blood pressure": "108/68 mm Hg", SpO2: "99% on 15 L/min non-rebreather mask" },
    },
    vitalsTrend: [
      ["Heart rate", "118/min", "132/min", "108/min"],
      ["Blood pressure", "108/68 mm Hg", "94/58 mm Hg", "112/70 mm Hg"],
      ["Respiratory rate / airway", "26/min, hoarse voice, singed nasal hairs", "30/min, inspiratory stridor, drooling", "Ventilated at 16/min via 8.0 ETT"],
      ["SpO2", "99% on 15 L/min NRB (falsely reassuring in CO poisoning)", "97% on NRB, increased work of breathing", "98% on FiO2 0.60 via ventilator"],
      ["Urine output (target 30–50 mL/hr)", "40 mL/hr (first hour)", "18 mL/hr, dark amber", "46 mL/hr, amber"],
    ],
    labRows: [
      ["Carboxyhemoglobin (COHb)", "Non-smoker < 3%; smoker < 10%", "24% (C)", "5% after 3 hours on 100% O2"],
      ["Lactate", "0.5–2.0 mmol/L", "4.8 mmol/L (H)", "2.6 mmol/L (H)"],
      ["Arterial blood gas", "pH 7.35–7.45 / PaCO2 35–45 / HCO3 22–26 / PaO2 80–100", "pH 7.30 (L) / PaCO2 36 / HCO3 17 (L) / PaO2 288 on NRB", "pH 7.37 / PaCO2 38 / HCO3 22 / PaO2 176 on FiO2 0.60"],
      ["Hematocrit / Hemoglobin", "Hct 40–52% / Hgb 13.5–17.5 g/dL", "Hct 54% (H) / Hgb 18.0 g/dL (H) (hemoconcentration)", "Hct 47% / Hgb 15.8 g/dL"],
      ["Serum potassium / sodium", "K 3.5–5.0 mEq/L / Na 135–145 mEq/L", "K 5.4 mEq/L (H) / Na 133 mEq/L (L)", "K 4.9 mEq/L / Na 136 mEq/L"],
      ["Serum creatinine / CK", "Cr 0.7–1.3 mg/dL / CK 39–308 U/L", "Cr 1.3 mg/dL / CK 980 U/L (H)", "Cr 1.2 mg/dL / CK 1,150 U/L (H)"],
    ],
    labsAndDiagnostics: [
      "Burn size by Rule of Nines: anterior trunk 18% + right arm 9% + left arm 9% + face and anterior neck 4.5% = about 40% TBSA (count only partial-thickness and full-thickness burns; superficial first-degree erythema is not counted). Depth: superficial partial = pink, moist, blistered, very painful; deep partial = mottled, drier, reduced sensation; full thickness = leathery, waxy, white or charred, painless",
      "Parkland formula: 4 mL x weight (kg) x % TBSA = 4 x 80 x 40 = 12,800 mL of lactated Ringer's in 24 hours from the time of injury; half (6,400 mL) over the first 8 hours (about 800 mL/hr) and the remainder over the next 16 hours. The formula is only a starting estimate; titrate the hourly rate by 10–20% to urine output of 0.5 mL/kg/hr (30–50 mL/hr in an 80-kg adult). Inhalation injury increases fluid needs",
      "Carbon monoxide poisoning: CO binds hemoglobin with about 200-250 times the affinity of oxygen. Standard pulse oximeters read COHb as oxyhemoglobin, so SpO2 stays falsely normal despite tissue hypoxia. COHb of 24% (cherry-red skin is a late and unreliable sign) is confirmed only by co-oximetry on an arterial or venous sample. Half-life of COHb: about 4-5 hours on room air, 60-90 minutes on 100% oxygen",
      "Inhalation injury red flags: facial burns, singed nasal hairs or eyebrows, carbonaceous (black) sputum, hoarseness, stridor, drooling, and a history of an enclosed-space fire. Upper airway edema peaks 12-36 hours after the burn and can progress to complete obstruction within minutes; early elective intubation is far safer than emergency intubation of a swollen airway",
      "Burn shock physiology: capillary leak causes massive third-spacing, hemoconcentration (Hct 54%), hyponatremia, and hyperkalemia from cell lysis, with lactic acidosis if under-resuscitated. Dark, scant urine with a high CK suggests myoglobinuria from deep muscle injury; keep urine output higher (75–100 mL/hr) if urine is red-brown",
      "Circumferential full-thickness burns of an extremity or the chest form a rigid eschar that cannot stretch as edema accumulates, producing compartment syndrome (6 Ps: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia) or restricted chest excursion. Treatment is emergent escharotomy; check pulses with Doppler hourly",
    ],
    nursesNote0800:
      "38-year-old man brought in by EMS after being trapped in a smoke-filled bedroom for about 20 minutes during a house fire at 0700. Weeping and blistered burns over the anterior chest and abdomen, both arms (the right forearm is circumferential, white and leathery with no pain to pinprick), and the face. Singed nasal hairs and black soot in the nares; voice is hoarse. Receiving 100% oxygen by non-rebreather with SpO2 99%. HR 118/min, BP 108/68 mm Hg, RR 26/min. Two large-bore IVs placed in unburned skin and an indwelling urinary catheter inserted with 40 mL returned. The client is rating pain 9/10.",
    hpNote:
      "Thermal injury of approximately 40% TBSA (mixed superficial partial-, deep partial- and full-thickness; right forearm circumferential full-thickness) with suspected inhalation injury and carbon monoxide poisoning. High risk for burn shock and progressive upper airway edema. Weight 80 kg. Sulfonamide allergy (hives); avoid silver sulfadiazine and mafenide.",
    ordersText:
      "1. 100% oxygen by non-rebreather; stat co-oximetry (COHb), ABG, lactate, CBC, BMP, CK, urinalysis, chest x-ray. 2. Lactated Ringer's at 800 mL/hr (Parkland: 4 mL x 80 kg x 40% TBSA = 12,800 mL/24 h; half in first 8 h); titrate by 10–20% hourly to urine output 30–50 mL/hr. 3. Fentanyl 25–50 mcg IV every 10 minutes PRN titrated to pain. 4. Tetanus-diphtheria-pertussis booster. 5. Cover burns with clean dry sheets and warm blankets; remove jewelry and constricting items; do NOT apply ice or topical agents before burn center evaluation. 6. Elevate head of bed to 30 degrees; keep NPO; nasogastric tube. 7. Hourly neurovascular checks of the right arm with Doppler. 8. Keep intubation equipment and anesthesia/ENT at bedside.",
    nursesNote1015:
      "Client becomes restless and drools. Voice is now very hoarse with audible inspiratory stridor, RR 30/min with suprasternal retraction, HR 132/min, BP 94/58 mm Hg, SpO2 97% on non-rebreather. Soot-streaked saliva. Facial and neck swelling has increased noticeably. Urine output over the last 2 hours is 18 mL/hr, dark amber, despite lactated Ringer's at 800 mL/hr. Co-oximetry returns COHb 24%, lactate 4.8 mmol/L, pH 7.30, and Hct 54%. The ED physician and anesthesia are called to the bedside.",
    progressNote1130:
      "Client was intubated with an 8.0 endotracheal tube (secured with cotton ties, not tape, because of facial burns) and placed on mechanical ventilation at FiO2 0.60. Lactated Ringer's was increased by 20% to 960 mL/hr for inhalation-injury fluid requirements, and urine output has recovered to 46 mL/hr. COHb is 5%, lactate 2.6 mmol/L, HR 108/min, BP 112/70 mm Hg. The right forearm is now tense, with capillary refill 4 seconds and a weak, intermittently audible radial Doppler signal; surgery has been called for possible escharotomy. Pain 4/10 on fentanyl infusion with sedation.",
    ncjmmBlueprint: {
      recognizeCues: "Identify the enclosed-space fire history, singed nasal hairs, hoarseness progressing to stridor and drooling, 40% TBSA, COHb 24% with falsely normal SpO2 99%, oliguria 18 mL/hr, Hct 54%, and a circumferential full-thickness right forearm burn.",
      analyzeCues: "Link airway edema from inhaled heat and smoke to impending obstruction, CO binding to hemoglobin to a falsely normal SpO2 and lactic acidosis, capillary leak to hemoconcentration and under-resuscitation, and rigid eschar to compartment syndrome.",
      prioritizeHypotheses: "Airway obstruction from progressive upper airway edema outranks hypovolemic burn shock, CO poisoning, compartment syndrome, infection and pain (ABCs come first).",
      generateSolutions: "Secure the airway early with endotracheal intubation, give 100% oxygen for CO, continue Parkland-guided lactated Ringer's titrated to urine output, treat pain with titrated IV opioids, check perfusion hourly, and plan escharotomy.",
      takeAction: "Prepare for immediate intubation, keep 100% oxygen running, increase lactated Ringer's per order to urine output 30–50 mL/hr, and report the circumferential burn with perfusion changes.",
      evaluateOutcomes: "Confirm a secured airway, COHb below 10% and falling, urine output 30–50 mL/hr, MAP and HR improving, and watch for the tense forearm with weak Doppler signal that still needs escharotomy.",
    },
    pharmacologyAndAntidotes: [
      "Lactated Ringer's (Parkland): 4 mL x kg x %TBSA over 24 h from time of burn, half in the first 8 h. Avoid unnecessary boluses and avoid over-resuscitation (fluid creep: pulmonary edema, abdominal and extremity compartment syndrome). Colloid (albumin) is often added after 8-12 hours. Hourly urine output is the primary titration target: 0.5 mL/kg/hr (30-50 mL/hr)",
      "100% oxygen (CO antidote): shortens COHb half-life from about 5 hours to 60-90 minutes; continue until COHb is below 3% (below 10% in smokers) and symptoms resolve. Hyperbaric oxygen is considered for COHb above 25%, loss of consciousness, neurologic deficits, or pregnancy. Hydroxocobalamin 5 g IV is the antidote when cyanide toxicity is suspected (soot in airway, lactate above 8-10 mmol/L, hemodynamic instability) and can turn urine and skin red and interfere with co-oximetry",
      "Opioid analgesia (fentanyl or morphine IV in small frequent doses): burn pain is severe; give IV only because intramuscular and subcutaneous absorption is unreliable in shock. Monitor respiratory rate and sedation. Premedicate before dressing changes. Avoid oral route until bowel function returns",
      "Topical antimicrobials after burn center evaluation: silver sulfadiazine is a sulfonamide (contraindicated in sulfa allergy and avoided on the face); mafenide acetate penetrates eschar and causes metabolic acidosis (carbonic anhydrase inhibition) and is also sulfa-related; bacitracin or silver-impregnated dressings are alternatives. Prophylactic systemic antibiotics are not given in the acute phase. Give tetanus toxoid (Tdap/Td) if last booster over 5 years ago",
      "Stress ulcer (Curling ulcer) prophylaxis with pantoprazole IV and early enteral nutrition within 24 hours (hypermetabolic state: 25–30 kcal/kg plus burn needs and high protein 1.5–2 g/kg/day). Avoid NSAIDs while resuscitating because of renal risk",
    ],
    redFlagsAndComplications: [
      "Progressive upper airway edema: hoarseness, stridor, drooling, increasing facial or neck swelling, and carbonaceous sputum mean intubate now, before the airway closes. SpO2 can remain normal until the airway is nearly completely obstructed",
      "Under-resuscitation (urine output below 30 mL/hr, rising lactate, HR above 120, Hct rising) leads to burn shock, acute tubular necrosis and mesenteric ischemia; over-resuscitation causes abdominal compartment syndrome and pulmonary edema",
      "Compartment syndrome or restricted chest expansion from circumferential eschar: tense extremity, pain out of proportion, loss of Doppler signal, delayed capillary refill, or rising peak airway pressures require emergent escharotomy",
      "Hyperkalemia and myoglobinuria: tissue lysis can produce peaked T waves and acute kidney injury; dark red-brown urine requires higher urine output goals and CK monitoring",
      "Hypothermia and infection: large open burns lose heat rapidly (keep room warm and cover with dry sterile sheets, not wet dressings over large areas); burn wound sepsis (Pseudomonas, Staphylococcus aureus) presents as conversion of partial to full-thickness, fever or hypothermia, and ileus after the first 72 hours",
    ],
    q1Recognize: {
      abnormalCues: [
        "Hoarse voice and singed nasal hairs with soot in the nares after a 20-minute enclosed-space fire",
        "Inspiratory stridor, drooling, and increasing facial and neck swelling",
        "Urine output of 18 mL/hr, dark amber, despite lactated Ringer's at 800 mL/hr with Hct 54% and lactate 4.8 mmol/L",
        "COHb of 24% with a normal SpO2 of 97%–99%",
      ],
      normalCues: [
        "Temperature of 36.2 °C and serum creatinine of 1.3 mg/dL at baseline assessment",
        "Weeping, pink, blistered, very painful areas on the chest (expected superficial partial-thickness burn findings)",
      ],
    },
    q2Analyze: {
      col1Label: "Inhalation injury & airway edema",
      col2Label: "Burn shock & fluid resuscitation",
      col3Label: "Carbon monoxide poisoning & circumferential eschar",
      rows: [
        { text: "Hoarseness progressing to stridor, drooling and facial swelling", col: "c1", explanation: "Heat and chemical irritants cause mucosal edema of the supraglottic airway that swells over hours; narrowing progresses toward complete obstruction, so early intubation is required." },
        { text: "Singed nasal hairs and carbonaceous sputum", col: "c1", explanation: "These are classic markers of smoke inhalation and predict airway edema and bronchial injury even when SpO2 is normal." },
        { text: "Urine output 18 mL/hr with hematocrit 54% and lactate 4.8 mmol/L", col: "c2", explanation: "Capillary leak removes plasma volume into burned tissue, concentrating blood and lowering renal perfusion; the resuscitation rate must be increased to restore 0.5 mL/kg/hr (30-50 mL/hr)." },
        { text: "HR 132/min with BP 94/58 mm Hg", col: "c2", explanation: "Tachycardia and falling blood pressure are hypovolemic burn shock responses to plasma loss, not simply pain." },
        { text: "COHb 24% with SpO2 99%", col: "c3", explanation: "Carboxyhemoglobin is read as oxyhemoglobin by standard pulse oximeters, so SpO2 overestimates oxygen delivery; 100% oxygen is the treatment." },
        { text: "Tense right forearm that is leathery, painless, with weak Doppler signal", col: "c3", explanation: "Inelastic full-thickness eschar cannot stretch with underlying edema, compressing vessels and nerves (compartment syndrome) and requiring escharotomy." },
      ],
    },
    q3Prioritize: {
      topRisk: "complete upper airway obstruction from progressive inhalation-injury edema",
      distractorRisks: ["burn wound sepsis from Pseudomonas aeruginosa", "stress (Curling) ulcer hemorrhage", "hypertrophic scar and contracture formation"],
      evidence1: "hoarse voice progressing to inspiratory stridor, drooling and soot-streaked saliva",
      distractorEv1: ["serum creatinine of 1.3 mg/dL", "allergy to sulfonamide antibiotics"],
      evidence2: "singed nasal hairs, facial burns and increasing facial and neck swelling after an enclosed-space fire",
      distractorEv2: ["urine output of 40 mL/hr in the first hour", "right forearm circumferential full-thickness burn"],
    },
    q4Solutions: {
      indicated: [
        "Prepare for immediate endotracheal intubation by the anesthesia team and continue 100% oxygen to displace carbon monoxide.",
        "Increase lactated Ringer's per the Parkland order and titrate by 10%–20% each hour to a urine output of 30–50 mL/hr.",
        "Administer prescribed IV fentanyl in small titrated doses and monitor respiratory rate and sedation.",
        "Assess the right forearm pulses with Doppler every hour and report diminished signals and delayed capillary refill for possible escharotomy.",
      ],
      contraindicated: [
        "Apply silver sulfadiazine cream to the burns for antimicrobial coverage despite the documented sulfonamide allergy.",
        "Cover the burns with ice packs and wet saline dressings over the full 40% body surface to relieve pain.",
      ],
    },
    q5Bowtie: {
      condition: "Inhalation Injury with Impending Airway Obstruction and Evolving Burn Shock",
      distractorConditions: ["Acute Asthma Exacerbation", "Tension Pneumothorax", "Anaphylaxis to Sulfonamide Antibiotics"],
      actions: [
        "Prepare for emergency endotracheal intubation and continue 100% oxygen",
        "Increase lactated Ringer's per the Parkland order, titrating to urine output of 30–50 mL/hr",
      ],
      distractorActions: [
        "Apply ice water to the burns to stop tissue damage",
        "Remove the non-rebreather and switch to room air to prevent oxygen toxicity",
        "Restrict IV fluids to 75 mL/hr to prevent pulmonary edema",
      ],
      parameters: [
        "Stridor, voice quality, work of breathing and carboxyhemoglobin level",
        "Hourly urine output, heart rate and blood pressure, hematocrit and lactate",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Hemoglobin A1c",
        "Serum uric acid and ASO titer",
      ],
    },
    q6Evaluate: {
      effective: [
        "Airway secured with an 8.0 endotracheal tube and ventilator support",
        "Carboxyhemoglobin decreased from 24% to 5% and lactate decreased from 4.8 to 2.6 mmol/L",
        "Urine output increased from 18 mL/hr to 46 mL/hr with HR 108/min and BP 112/70 mm Hg",
      ],
      ineffective: [
        "Right forearm tense with capillary refill 4 seconds and a weak Doppler signal (needs escharotomy evaluation)",
        "Persistent lactate of 2.6 mmol/L and CK of 1,150 U/L requiring continued resuscitation and renal monitoring",
      ],
      unrelated: "Client has a documented sulfonamide antibiotic allergy",
    },
  },

  /* ================================================================== */
  /* 29. BLOOD TRANSFUSION REACTION                                     */
  /* ================================================================== */
  {
    no: 29,
    systemGroup: "5. Critical Care / Emergency",
    system: "Multisystem",
    category: "Pharmacological and Parenteral Therapies",
    topic: "Blood Transfusion Reaction",
    title: "Case 29: Blood Transfusion Reaction — Acute Hemolytic (ABO-Incompatible) Reaction, Stop-the-Transfusion Protocol & Evolving DIC",
    difficulty: "difficult",
    summary:
      "A 61-year-old woman on postoperative day 1 after knee arthroplasty develops fever, chills, flank pain, hypotension and red-brown urine 15 minutes into her first unit of packed red blood cells, consistent with acute ABO-incompatible hemolysis. Prompt stopping of the transfusion, saline-primed new tubing, volume support and laboratory confirmation are tested, followed by evolving disseminated intravascular coagulation.",
    patient: {
      name: "Dolores Whitfield",
      age: "61 years",
      gender: "Female",
      setting: "Orthopedic Surgical Unit",
      chiefComplaint: "Fatigue and exertional dyspnea with postoperative hemoglobin of 6.9 g/dL; ordered 2 units of packed red blood cells",
      history: "Right total knee arthroplasty yesterday with 600 mL blood loss; hypertension; blood type A positive; no previous transfusions",
      meds: ["Enoxaparin 40 mg subcutaneous daily", "Acetaminophen 650 mg PO every 6 hours scheduled", "Oxycodone 5 mg PO every 4 hours PRN", "Amlodipine 5 mg PO daily"],
      allergies: "Penicillin (rash)",
      vitals: { Temperature: "37.0 °C (98.6 °F)", "Heart rate": "92/min", "Respiratory rate": "18/min", "Blood pressure": "128/76 mm Hg", SpO2: "96% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "37.0 °C (pre-transfusion)", "38.8 °C (101.8 °F) with rigors", "37.9 °C (100.2 °F)"],
      ["Heart rate", "92/min", "126/min", "104/min"],
      ["Blood pressure", "128/76 mm Hg", "86/50 mm Hg", "104/62 mm Hg"],
      ["Respiratory rate / SpO2", "18/min / 96% RA", "26/min / 94% RA", "20/min / 97% on 2 L/min NC"],
      ["Urine output (target > 100 mL/hr)", "Voiding spontaneously", "20 mL/hr, red-brown (Foley placed)", "120 mL/hr, pink to amber"],
    ],
    labRows: [
      ["Hemoglobin / Hematocrit", "Hgb 12–16 g/dL / Hct 36–46%", "Hgb 6.9 g/dL (L) pre-transfusion → 6.6 g/dL (L)", "6.4 g/dL (C)"],
      ["Direct antiglobulin test (DAT/Coombs)", "Negative", "Negative pre-transfusion → Positive 3+ (C)", "Positive 3+ (C)"],
      ["LDH / Haptoglobin", "LDH 140–280 U/L / Haptoglobin 30–200 mg/dL", "LDH 190 U/L → 640 U/L (H) / Haptoglobin < 10 mg/dL (L)", "LDH 1,120 U/L (H) / Haptoglobin < 10 mg/dL (L)"],
      ["Total / indirect bilirubin; plasma free hemoglobin", "T bili 0.1–1.2 mg/dL; free Hgb < 5 mg/dL", "T bili 2.9 mg/dL (H) (indirect 2.2); plasma pink (positive)", "T bili 4.1 mg/dL (H); free Hgb 118 mg/dL (H)"],
      ["Platelets / INR / Fibrinogen", "Plt 150–400 K / INR 0.9–1.1 / Fibrinogen 200–400 mg/dL", "Plt 196 K / INR 1.1 / Fibrinogen 310 → 180 (L)", "Plt 98 K (L) / INR 1.7 (H) / Fibrinogen 112 mg/dL (C); D-dimer > 4,000 ng/mL (H)"],
      ["Potassium / Creatinine", "K 3.5–5.0 mEq/L / Cr 0.6–1.1 mg/dL", "K 5.2 mEq/L (H) / Cr 0.9 mg/dL", "K 5.0 mEq/L / Cr 1.3 mg/dL (H)"],
    ],
    labsAndDiagnostics: [
      "Acute hemolytic transfusion reaction (AHTR): ABO-incompatible red cells (here group B donor cells into group A recipient with anti-B in plasma) trigger complement-mediated intravascular hemolysis within minutes; as little as 10-50 mL of incompatible blood can cause a severe reaction. It is almost always from a clerical or identification error",
      "Classic presentation within the first 15 minutes: fever and chills, flank or low-back pain, chest tightness, anxiety or sense of impending doom, hypotension, tachycardia, red-brown urine (hemoglobinuria), and oozing from IV sites or surgical incisions (DIC). Under general anesthesia or sedation, unexplained hypotension and diffuse bleeding may be the only signs",
      "Confirmation labs: clerical recheck of all patient and unit labels with the blood bank, repeat ABO/Rh typing and crossmatch on pre- and post-transfusion samples, positive DAT (Coombs), pink plasma (free hemoglobin), elevated LDH and indirect bilirubin, undetectable haptoglobin, and a positive urine dipstick for blood with no red blood cells on microscopy (hemoglobinuria)",
      "Complications to monitor: acute kidney injury from free hemoglobin and hypotension (renal tubular necrosis), DIC (low platelets and fibrinogen, prolonged PT/INR, high D-dimer), hyperkalemia, and shock. Prolonged hypotension with oliguria carries high mortality",
      "Distinguishing other reactions: febrile non-hemolytic (temperature rise of 1 °C or more with chills but no hemolysis, DAT negative, stable BP); mild allergic (urticaria and itching only); anaphylactic (urticaria, wheeze, stridor, hypotension, often in IgA-deficient recipients); TRALI (hypoxemia and bilateral infiltrates within 6 hours, normal or low BNP); TACO (dyspnea, hypertension, elevated JVP, crackles, high BNP in volume-sensitive patients); bacterial contamination (high fever and septic shock, positive culture of the unit)",
    ],
    nursesNote0800:
      "61-year-old female on POD 1 after right total knee arthroplasty. Post-operative hemoglobin is 6.9 g/dL; she is fatigued and dyspneic on mobilizing. Blood type A positive on the type and screen, with consent for transfusion signed. Pre-transfusion vitals: T 37.0 °C, HR 92/min, RR 18/min, BP 128/76 mm Hg, SpO2 96% on room air. A 20-gauge peripheral IV is patent. Two units of packed red blood cells have been ordered. At 1000 the first unit is hung through a blood administration set with a filter primed with 0.9% sodium chloride and started at 2 mL/min for the first 15 minutes.",
    hpNote:
      "Symptomatic postoperative anemia (Hgb 6.9 g/dL) after total knee arthroplasty with 600 mL blood loss. Transfuse 2 units of leukoreduced packed red blood cells with vitals before, at 15 minutes, hourly, and at completion. Acetaminophen is scheduled every 6 hours.",
    ordersText:
      "1. Transfuse PRBC unit 1 over 3 hours, start at 2 mL/min for the first 15 minutes with RN at bedside, then 100-150 mL/hr if tolerated. 2. Two-person bedside verification of patient identity (two identifiers), ABO/Rh, unit number and expiration. 3. Normal saline 0.9% only to prime tubing; no other IV fluids or medications through the blood line. 4. Vitals before, at 15 minutes, hourly and after transfusion. 5. In case of suspected transfusion reaction: STOP the transfusion, keep the vein open with 0.9% NaCl through NEW tubing, notify provider and blood bank, send unit/bag/tubing and post-transfusion samples, and collect urine.",
    nursesNote1015:
      "Fifteen minutes after the transfusion started (about 30 mL infused), the client reports chills, a sudden aching pain in the right flank and low back, and chest tightness. She is anxious and says she feels like something terrible is about to happen. T 38.8 °C, HR 126/min, RR 26/min, BP 86/50 mm Hg, SpO2 94% on room air; skin is flushed and diaphoretic with rigors. Bedside recheck shows the unit label is for a different patient with a similar name and group B positive blood. A Foley catheter is inserted and returns 20 mL of red-brown urine. There is oozing at the IV insertion site.",
    progressNote1130:
      "Transfusion was stopped immediately; new IV tubing was connected to the existing catheter and 0.9% sodium chloride infused. The provider ordered a 1,000 mL saline bolus, then furosemide 40 mg IV; blood bank was notified and the unit, tubing, a post-transfusion blood sample and urine were sent. Urine output has risen to 120 mL/hr, pink to amber; BP 104/62 mm Hg, HR 104/min, T 37.9 °C. DAT positive 3+, LDH 1,120 U/L, haptoglobin below 10 mg/dL, fibrinogen 112 mg/dL, platelets 98 K, INR 1.7, creatinine 1.3 mg/dL. Oozing continues from the IV site and gums. Provider ordered cryoprecipitate and fresh frozen plasma and a repeat crossmatch for a compatible unit of group A red cells.",
    ncjmmBlueprint: {
      recognizeCues: "Identify chills and fever (38.8 °C), flank/low-back pain, chest tightness and impending doom 15 minutes into the transfusion, hypotension 86/50 mm Hg, tachycardia 126/min, red-brown urine, and mislabeled group B unit in an A positive client.",
      analyzeCues: "Link anti-B antibody binding to donor red cells with intravascular hemolysis (free hemoglobin, positive DAT, high LDH, low haptoglobin), hypotension and hemoglobinuria to renal injury risk, and falling platelets and fibrinogen with oozing to DIC.",
      prioritizeHypotheses: "Acute ABO-incompatible hemolytic reaction with shock and acute kidney injury outranks febrile non-hemolytic reaction, allergic reaction, TACO and TRALI.",
      generateSolutions: "Stop the transfusion, keep the vein open with 0.9% NaCl through new tubing, notify provider and blood bank, send the unit and samples, support BP and urine output more than 100 mL/hr, and treat DIC with blood components.",
      takeAction: "Stop the blood immediately, disconnect and replace tubing, remain with the client with vital signs every 15 minutes, infuse prescribed saline and diuretic, and perform bedside clerical verification of the remaining unit.",
      evaluateOutcomes: "Verify BP above 100 systolic, urine output above 100 mL/hr with clearing color, falling temperature, and trend creatinine, fibrinogen and platelets, while continuing to monitor for DIC and kidney injury.",
    },
    pharmacologyAndAntidotes: [
      "First nursing action for any suspected reaction: STOP the transfusion; do not flush the blood in the tubing into the client. Replace the tubing and keep the IV open with 0.9% sodium chloride (never dextrose or lactated Ringer's, which can hemolyze or clot red cells). Stay with the client and check vitals every 15 minutes",
      "Normal saline (0.9% NaCl) bolus then loop diuretic (furosemide 40 mg IV) and sometimes mannitol: maintain urine output above 100 mL/hr (about 1-2 mL/kg/hr) to flush free hemoglobin and protect renal tubules. Restore volume first because diuresis in a hypotensive patient worsens renal perfusion",
      "Vasopressors (norepinephrine) for refractory hypotension after fluid resuscitation; epinephrine 0.3-0.5 mg IM (1 mg/mL) for anaphylaxis with bronchospasm and hypotension (not for hemolysis)",
      "DIC management with blood components (not heparin routinely): cryoprecipitate for fibrinogen below 150 mg/dL, fresh frozen plasma for prolonged PT/INR, and platelet transfusion for platelets below 50 K with bleeding. Further red cell transfusion must be crossmatch-compatible",
      "Febrile non-hemolytic and mild allergic reactions: stop the transfusion first, then acetaminophen for fever or diphenhydramine for hives per order; transfusion may be resumed only if the provider and blood bank agree. Prevent recurrence with leukoreduced products and premedication. Never give antipyretics to mask symptoms in a patient with an unexplained fever during a transfusion before stopping it",
    ],
    redFlagsAndComplications: [
      "Fever, chills, back or flank pain, chest tightness, hypotension and impending doom in the first 15 minutes of transfusion: ABO hemolytic reaction until proven otherwise",
      "Red-brown (cola-colored) urine, falling urine output, and rising creatinine: hemoglobinuria with acute tubular necrosis and acute kidney injury",
      "New oozing from IV or surgical sites, gums or Foley with low fibrinogen, low platelets and prolonged INR: disseminated intravascular coagulation",
      "Delayed hemolytic reaction (3-14 days later): unexplained falling hemoglobin, jaundice and positive DAT from anamnestic antibody response; educate to report dark urine or yellow eyes",
      "Circulatory overload (TACO) in older or heart failure patients: dyspnea, crackles, hypertension and high BNP; treat with upright position, oxygen and diuretics, and stop the transfusion; TRALI shows hypoxemia and bilateral infiltrates without fluid overload",
    ],
    q1Recognize: {
      abnormalCues: [
        "Temperature rising from 37.0 °C to 38.8 °C with rigors 15 minutes after the blood started",
        "Sudden right flank and low-back pain with chest tightness and a sense of impending doom",
        "Blood pressure dropping from 128/76 to 86/50 mm Hg with HR 126/min",
        "Red-brown urine of 20 mL/hr with oozing at the IV site",
      ],
      normalCues: [
        "Blood type A positive documented in the type and screen and consent signed before transfusion",
        "Baseline Hgb 6.9 g/dL and creatinine 0.9 mg/dL before transfusion",
      ],
    },
    q2Analyze: {
      col1Label: "Acute intravascular hemolysis (ABO incompatibility)",
      col2Label: "Shock & renal injury from free hemoglobin",
      col3Label: "Disseminated intravascular coagulation (DIC)",
      rows: [
        { text: "Positive DAT 3+, LDH 640 U/L, haptoglobin below 10 mg/dL and pink plasma", col: "c1", explanation: "Anti-B antibodies coat donor red cells, activate complement and lyse them in the circulation, releasing hemoglobin and LDH and consuming haptoglobin." },
        { text: "Flank and low-back pain with chills and impending doom", col: "c1", explanation: "Cytokine and bradykinin release and renal vasoconstriction cause the classic early symptoms of an ABO-incompatible transfusion." },
        { text: "BP 86/50 mm Hg with red-brown urine of 20 mL/hr", col: "c2", explanation: "Complement and bradykinin cause vasodilation and hypotension; free hemoglobin and low perfusion injure renal tubules and cause oliguria." },
        { text: "Creatinine rising from 0.9 to 1.3 mg/dL with potassium 5.2 mEq/L", col: "c2", explanation: "Kidney injury from hemoglobin casts and hypotension reduces potassium excretion and raises creatinine." },
        { text: "Platelets 98 K, INR 1.7, fibrinogen 112 mg/dL and oozing from IV site and gums", col: "c3", explanation: "Hemolysis releases tissue factor-like material, activating clotting systemically and consuming platelets and clotting factors, causing both microthrombi and bleeding." },
      ],
    },
    q3Prioritize: {
      topRisk: "continued intravascular hemolysis causing hypovolemic shock, acute kidney injury and DIC",
      distractorRisks: ["febrile non-hemolytic reaction requiring only an antipyretic", "transfusion-associated circulatory overload from volume excess", "delayed iron overload from repeated transfusions"],
      evidence1: "fever, flank pain and hypotension 15 minutes after starting the transfusion with a mislabeled group B unit",
      distractorEv1: ["penicillin allergy of the client", "baseline blood pressure of 128/76 mm Hg"],
      evidence2: "red-brown urine of 20 mL/hr with positive DAT and haptoglobin below 10 mg/dL",
      distractorEv2: ["temperature of 37.0 °C before transfusion", "SpO2 of 96% on room air before transfusion"],
    },
    q4Solutions: {
      indicated: [
        "Stop the transfusion immediately, replace the tubing, and keep the vein open with 0.9% sodium chloride.",
        "Stay with the client, check vital signs every 15 minutes, and administer the prescribed saline bolus followed by IV furosemide to maintain urine output above 100 mL/hr.",
        "Notify the provider and blood bank, send the blood bag with attached tubing, post-transfusion blood samples and a urine specimen, and complete the clerical recheck.",
        "Monitor for oozing, platelets, fibrinogen and INR and prepare for cryoprecipitate and fresh frozen plasma for DIC.",
      ],
      contraindicated: [
        "Slow the rate of the incompatible unit to 50 mL/hr and administer acetaminophen to treat the fever.",
        "Flush the blood tubing with 5% dextrose in water and continue to infuse the remaining unit.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Hemolytic Transfusion Reaction (ABO Incompatibility)",
      distractorConditions: ["Febrile Non-Hemolytic Transfusion Reaction", "Transfusion-Associated Circulatory Overload (TACO)", "Mild Allergic Transfusion Reaction"],
      actions: [
        "Stop the transfusion, replace the tubing and keep the vein open with 0.9% sodium chloride",
        "Notify the provider and blood bank, send the unit and samples, and administer saline then furosemide to keep urine output above 100 mL/hr",
      ],
      distractorActions: [
        "Administer diphenhydramine and resume the unit at a slower rate",
        "Continue the transfusion and give acetaminophen 650 mg orally",
        "Flush the tubing with lactated Ringer's and send the client for a chest x-ray",
      ],
      parameters: [
        "Blood pressure, heart rate, temperature and respiratory status every 15 minutes",
        "Hourly urine output and color, DAT, LDH and haptoglobin, creatinine, platelets, INR and fibrinogen",
      ],
      distractorParameters: [
        "Serum cholesterol and triglycerides",
        "Hemoglobin A1c",
        "Thyroid-stimulating hormone",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure increased from 86/50 to 104/62 mm Hg and heart rate decreased from 126 to 104/min",
        "Urine output increased from 20 mL/hr to 120 mL/hr with color clearing from red-brown to pink-amber",
        "Temperature decreased from 38.8 °C to 37.9 °C after the transfusion was stopped",
      ],
      ineffective: [
        "Fibrinogen of 112 mg/dL, platelets of 98 K and INR of 1.7 with oozing, indicating evolving DIC that requires component therapy",
        "Creatinine rising from 0.9 to 1.3 mg/dL and hemoglobin of 6.4 g/dL requiring renal monitoring and a compatible transfusion",
      ],
      unrelated: "Client has a documented penicillin allergy",
    },
  },

  /* ================================================================== */
  /* 30. STROKE (ISCHEMIC & HEMORRHAGIC)                                */
  /* ================================================================== */
  {
    no: 30,
    systemGroup: "6. Neurological System",
    system: "Neurological",
    category: "Physiological Adaptation",
    topic: "Stroke (Ischemic & Hemorrhagic)",
    title: "Case 30: Stroke (Ischemic & Hemorrhagic) — Left MCA Ischemic Stroke, Alteplase Thrombolysis & Symptomatic Intracerebral Hemorrhage",
    difficulty: "advanced",
    summary:
      "A 74-year-old woman with untreated atrial fibrillation presents 90 minutes after sudden right-sided weakness and aphasia and receives IV alteplase. Ninety minutes after the bolus she develops a severe headache, vomiting, a falling level of consciousness and blood pressure of 204/112 mm Hg, indicating symptomatic intracerebral hemorrhage that requires thrombolytic reversal and blood pressure control.",
    patient: {
      name: "Eleanor Brandt",
      age: "74 years",
      gender: "Female",
      setting: "Emergency Department to Neuro Intensive Care Unit",
      chiefComplaint: "Sudden right arm and leg weakness, right facial droop and inability to speak clearly, last known well at 0630",
      history: "Paroxysmal atrial fibrillation (declined anticoagulation), hypertension, hyperlipidemia; right-handed; weight 70 kg; no recent surgery, trauma or bleeding history",
      meds: ["Metoprolol succinate 50 mg PO daily", "Lisinopril 20 mg PO daily", "Atorvastatin 40 mg PO nightly", "No anticoagulant or antiplatelet therapy"],
      allergies: "Morphine (itching and hives)",
      vitals: { Temperature: "36.8 °C (98.2 °F)", "Heart rate": "98/min, irregularly irregular", "Respiratory rate": "18/min", "Blood pressure": "178/96 mm Hg", SpO2: "96% on room air" },
    },
    vitalsTrend: [
      ["Blood pressure", "178/96 mm Hg (before alteplase; goal < 185/110)", "204/112 mm Hg", "148/84 mm Hg on nicardipine infusion"],
      ["Heart rate / rhythm", "98/min, atrial fibrillation", "58/min, atrial fibrillation", "72/min, atrial fibrillation"],
      ["Glasgow Coma Scale", "13 (E4 V3 M6), expressive aphasia", "9 (E2 V2 M5)", "11 (E3 V2 M6), airway self-maintained"],
      ["NIH Stroke Scale (NIHSS)", "14", "22", "20"],
      ["Pupils", "3 mm equal and reactive", "Left pupil 5 mm and sluggish, right 3 mm reactive", "Left 4 mm sluggish, right 3 mm reactive"],
    ],
    labRows: [
      ["Point-of-care glucose", "70–140 mg/dL (rule out hypoglycemia as stroke mimic)", "132 mg/dL", "146 mg/dL"],
      ["INR / aPTT / Platelets", "INR 0.9–1.1 / aPTT 25–35 s / Plt 150–400 K", "INR 1.0 / aPTT 29 s / Plt 238 K", "INR 1.1 / aPTT 31 s / Plt 224 K"],
      ["Fibrinogen", "200–400 mg/dL", "310 mg/dL (pre-alteplase)", "94 mg/dL (C) → 168 mg/dL after cryoprecipitate"],
      ["Non-contrast head CT", "No acute hemorrhage", "No hemorrhage; hyperdense left MCA sign, early insular ribbon loss", "New 28 mL left basal ganglia / temporal intracerebral hemorrhage with 4 mm midline shift"],
      ["Creatinine / Troponin / Hemoglobin", "Cr 0.6–1.1 mg/dL / Trop < 0.04 ng/mL / Hgb 12–16 g/dL", "Cr 0.9 / Trop 0.02 / Hgb 13.4", "Cr 0.9 / Trop 0.03 / Hgb 12.8"],
    ],
    labsAndDiagnostics: [
      "FAST/BE-FAST recognition: Face droop, Arm weakness, Speech difficulty, Time to call 911; add Balance and Eyes. Document last known well time (0630) because the thrombolytic window is 4.5 hours from last known well. Door-to-needle goal is 60 minutes or less; door-to-CT is 20-25 minutes",
      "Stat non-contrast head CT is first to exclude hemorrhage and distinguish ischemic (about 87% of strokes) from hemorrhagic (about 13%); CT angiography of head and neck identifies large vessel occlusion (candidate for thrombectomy up to 24 hours in selected patients). Check point-of-care glucose before alteplase because hypoglycemia mimics stroke. NIHSS (0-42) quantifies severity; 14 = moderate to severe",
      "Alteplase eligibility: onset within 4.5 hours, BP below 185/110 mm Hg (treat with labetalol or nicardipine if above), glucose above 50 mg/dL, platelets above 100 K, INR 1.7 or below, no ICH on CT. Exclusions include recent intracranial or spinal surgery, head trauma or prior stroke in 3 months, active internal bleeding, anticoagulant use within 48 hours (DOAC) or elevated aPTT/INR, and known intracranial aneurysm or AVM",
      "Alteplase dose: 0.9 mg/kg (maximum 90 mg) = 63 mg for 70 kg; 10% (6.3 mg) as IV bolus over 1 minute and the remaining 90% (56.7 mg) infused over 60 minutes. Tenecteplase 0.25 mg/kg (maximum 25 mg) single IV bolus is an accepted alternative. After alteplase: neurologic checks and vital signs every 15 minutes for 2 hours, every 30 minutes for 6 hours, then hourly for 16 hours; keep BP below 180/105 mm Hg; no antithrombotics, no arterial punctures at non-compressible sites, and no urinary catheters or nasogastric tubes for the first 24 hours unless necessary",
      "Symptomatic intracerebral hemorrhage (sICH) after thrombolysis occurs in about 6% of patients, usually within 24 hours: new severe headache, nausea and vomiting, acute hypertension, decreased level of consciousness, or worsening NIHSS by 4 or more points. Management: stop any infusion, stat non-contrast CT, check CBC, PT/INR, aPTT and fibrinogen, cryoprecipitate 10 units (to fibrinogen above 150 mg/dL), tranexamic acid 1,000 mg IV over 10 minutes, platelets if low, neurosurgical consultation and BP control (SBP 140 mm Hg with nicardipine or clevidipine)",
      "Hemorrhagic stroke features: sudden severe thunderclap headache ('worst of my life'), vomiting, rapidly decreasing level of consciousness, and blood appearing hyperdense (white) on non-contrast CT; subarachnoid hemorrhage presents with nuchal rigidity and is treated with nimodipine 60 mg PO every 4 hours to prevent vasospasm after aneurysm repair",
    ],
    nursesNote0800:
      "74-year-old right-handed female brought in by EMS with sudden right face, arm and leg weakness and difficulty speaking noticed by her husband at 0630 (last known well time). Right facial droop, right arm drift with 0/5 strength, right leg 2/5, and expressive aphasia with only single words; gaze preference to the left. NIHSS 14, GCS 13, BP 178/96 mm Hg, HR 98/min irregularly irregular, SpO2 96% on room air, glucose 132 mg/dL. Non-contrast head CT at 0825 shows no hemorrhage with a hyperdense left middle cerebral artery sign. Two large-bore IVs placed. NPO status until a swallow screen is completed.",
    hpNote:
      "Acute ischemic stroke of the left middle cerebral artery territory, likely cardioembolic from untreated atrial fibrillation. Within the 4.5-hour window, BP below 185/110, and no exclusion criteria; eligible for IV alteplase. CTA ordered to evaluate for large vessel occlusion and mechanical thrombectomy. Weight 70 kg.",
    ordersText:
      "1. Alteplase 0.9 mg/kg (63 mg): 6.3 mg IV bolus over 1 minute then 56.7 mg infused over 60 minutes; start 0845. 2. Neuro checks and vital signs every 15 minutes x 2 hours, every 30 minutes x 6 hours, then hourly x 16 hours. 3. Maintain BP below 180/105 mm Hg (labetalol 10-20 mg IV or nicardipine infusion if above). 4. NPO, no antiplatelets, anticoagulants or aspirin for 24 hours. 5. Head of bed 30 degrees; avoid invasive lines and catheters. 6. Telemetry; stat CT head for any neurologic decline, severe headache, vomiting or acute hypertension. 7. Notify provider immediately of any sudden neurological change; stop alteplase if still infusing.",
    nursesNote1015:
      "About 90 minutes after the alteplase bolus (infusion completed), the client suddenly complains of the worst headache of her life and vomits twice. She becomes drowsy and opens eyes only to voice; GCS has fallen from 13 to 9, left pupil is 5 mm and sluggish, NIHSS 22. BP 204/112 mm Hg, HR 58/min, RR 14/min. Oozing noted at an IV site. The stroke team is called and a stat non-contrast CT head is ordered.",
    progressNote1130:
      "Stat CT shows a new 28 mL left basal ganglia and temporal intracerebral hemorrhage with 4 mm of midline shift. Fibrinogen 94 mg/dL. Cryoprecipitate 10 units and tranexamic acid 1,000 mg IV were given; nicardipine infusion was started with a goal SBP of 140 mm Hg, and BP is now 148/84 mm Hg. Head of bed 30 degrees, NPO, hourly neuro checks; fibrinogen 168 mg/dL after cryoprecipitate. GCS 11, NIHSS 20, left pupil 4 mm sluggish; neurosurgery is evaluating for hematoma expansion monitoring and transfer to the Neuro ICU.",
    ncjmmBlueprint: {
      recognizeCues: "Identify sudden severe headache, vomiting, GCS drop from 13 to 9, new left pupil dilation, BP 204/112 mm Hg, bradycardia 58/min and NIHSS rising from 14 to 22 within 90 minutes of alteplase.",
      analyzeCues: "Link thrombolytic fibrinolysis and fibrinogen depletion (94 mg/dL) to bleeding into infarcted tissue, hematoma mass effect to raised ICP with Cushing signs, and acute hypertension to hematoma expansion risk.",
      prioritizeHypotheses: "Symptomatic intracerebral hemorrhage with rising ICP and herniation risk outranks recurrent ischemic extension, aspiration pneumonia, and post-stroke depression.",
      generateSolutions: "Obtain stat CT, send fibrinogen and coagulation labs, give cryoprecipitate and tranexamic acid, lower BP to systolic about 140 mm Hg with nicardipine, hold all antithrombotics, keep NPO with head of bed at 30 degrees, and request neurosurgery.",
      takeAction: "Notify the stroke provider immediately, prepare for stat CT, start the ordered nicardipine infusion, give cryoprecipitate and tranexamic acid as prescribed, and monitor neurologic status every 15 minutes.",
      evaluateOutcomes: "Confirm fibrinogen above 150 mg/dL, systolic BP near 140 mm Hg, stable or improving GCS and NIHSS, and stable hematoma size on repeat CT while ensuring airway protection and no antithrombotic administration.",
    },
    pharmacologyAndAntidotes: [
      "Alteplase (tPA): converts plasminogen to plasmin, lysing fibrin clots; dose 0.9 mg/kg (max 90 mg), 10% bolus then 60-minute infusion. Contraindicated with BP above 185/110, INR above 1.7, platelets below 100 K, recent surgery or stroke within 3 months, and ICH on CT. Reversal for sICH: cryoprecipitate 10 units and tranexamic acid 1,000 mg IV (also consider platelets and antifibrinolytics)",
      "Blood pressure control: before thrombolysis treat to below 185/110 with labetalol 10-20 mg IV over 1-2 minutes or nicardipine 5 mg/hr titrated by 2.5 mg/hr every 5-15 minutes (maximum 15 mg/hr); after thrombolysis below 180/105. In acute intracerebral hemorrhage target systolic 140 mm Hg (avoid below 130) because sudden drops risk cerebral hypoperfusion. In untreated ischemic stroke permissive hypertension up to 220/120 mm Hg is allowed for the first 24-48 hours",
      "Antithrombotics: aspirin 160-325 mg within 24-48 hours for ischemic stroke only after hemorrhage is excluded and, if thrombolysed, not until 24 hours and repeat imaging are done. Never give aspirin, heparin or enoxaparin to a patient with suspected hemorrhagic stroke or within 24 hours of alteplase. Long-term cardioembolic prevention: apixaban or other DOAC for atrial fibrillation started within days to weeks depending on infarct size",
      "Nimodipine 60 mg PO/NG every 4 hours for 21 days in subarachnoid hemorrhage reduces delayed ischemia from vasospasm; hold for SBP below 100 mm Hg; never give IV (fatal hypotension). Statin (atorvastatin 80 mg) for secondary prevention after ischemic stroke",
      "Mannitol 0.25-1 g/kg or 3% hypertonic saline for raised ICP; levetiracetam only if seizures occur (prophylaxis is not recommended). Withhold oral intake until a bedside dysphagia screen is passed; aspiration pneumonia is the leading preventable cause of post-stroke death",
    ],
    redFlagsAndComplications: [
      "Symptomatic intracerebral hemorrhage within 24 hours of alteplase: severe headache, vomiting, sudden hypertension, decreasing consciousness or new neurologic deficit; stop thrombolytic, stat CT, give cryoprecipitate and TXA",
      "Raised ICP and herniation: GCS drop, unilateral dilated sluggish pupil, Cushing triad (hypertension, bradycardia, irregular respirations), posturing; elevate head of bed 30 degrees, keep head midline, and prepare for osmotic therapy",
      "Orolingual angioedema after alteplase (more common with ACE inhibitors such as lisinopril): lip and tongue swelling, stridor; stop infusion, give methylprednisolone, diphenhydramine and famotidine and prepare to secure the airway",
      "Aspiration pneumonia and dysphagia: fail the swallow screen if coughing, wet voice or facial weakness; keep NPO and use alternative feeding; maintain head of bed 30 degrees and oral hygiene",
      "Hemorrhagic transformation, recurrent stroke, DVT from immobility, and falls from neglect: use sequential compression devices, turn every 2 hours, and teach scanning to the neglected side",
    ],
    q1Recognize: {
      abnormalCues: [
        "Sudden worst headache of her life with two episodes of vomiting 90 minutes after the alteplase bolus",
        "Glasgow Coma Scale falling from 13 to 9 and NIHSS rising from 14 to 22",
        "Blood pressure of 204/112 mm Hg with heart rate of 58/min and a sluggish 5 mm left pupil",
        "New oozing at an IV site with fibrinogen of 94 mg/dL after thrombolysis",
      ],
      normalCues: [
        "Point-of-care glucose of 132 mg/dL and INR of 1.0 before thrombolysis",
        "Initial non-contrast head CT without hemorrhage and last known well time within 4.5 hours",
      ],
    },
    q2Analyze: {
      col1Label: "Thrombolysis-associated hemorrhage",
      col2Label: "Raised intracranial pressure & herniation",
      col3Label: "Original ischemic stroke & atrial fibrillation",
      rows: [
        { text: "Fibrinogen 94 mg/dL with oozing at the IV site after alteplase", col: "c1", explanation: "Alteplase causes systemic fibrinolysis and fibrinogen consumption, impairing clot formation and permitting bleeding into infarcted, fragile brain tissue." },
        { text: "New 28 mL left basal ganglia and temporal hemorrhage on repeat CT", col: "c1", explanation: "Hemorrhagic transformation of the infarct is the most feared complication of thrombolysis and is confirmed by non-contrast CT." },
        { text: "BP 204/112 mm Hg, HR 58/min and irregular respirations", col: "c2", explanation: "Cushing response: the brain raises systemic pressure to maintain cerebral perfusion against rising ICP while the vagus slows the heart." },
        { text: "Left pupil 5 mm and sluggish with GCS 9", col: "c2", explanation: "Expanding hematoma compresses the ipsilateral oculomotor nerve (uncal herniation), dilating the pupil on the side of the lesion." },
        { text: "Irregularly irregular rhythm and right hemiparesis with expressive aphasia at presentation", col: "c3", explanation: "Atrial fibrillation produces atrial thrombi that embolize to the left middle cerebral artery, causing contralateral weakness and dominant-hemisphere (Broca) aphasia." },
      ],
    },
    q3Prioritize: {
      topRisk: "symptomatic intracerebral hemorrhage with rising intracranial pressure and herniation",
      distractorRisks: ["recurrent cardioembolic ischemic stroke", "aspiration pneumonia from dysphagia", "post-stroke depression"],
      evidence1: "sudden severe headache with vomiting, GCS falling from 13 to 9 and a dilated sluggish left pupil within 90 minutes of alteplase",
      distractorEv1: ["last known well time of 0630", "documented morphine allergy"],
      evidence2: "blood pressure of 204/112 mm Hg with heart rate of 58/min and fibrinogen of 94 mg/dL",
      distractorEv2: ["glucose of 132 mg/dL", "history of hyperlipidemia"],
    },
    q4Solutions: {
      indicated: [
        "Notify the stroke provider immediately and prepare the client for a stat non-contrast CT of the head.",
        "Administer the prescribed cryoprecipitate and tranexamic acid and send fibrinogen, CBC, PT/INR and aPTT.",
        "Titrate the prescribed nicardipine infusion to a systolic blood pressure of about 140 mm Hg.",
        "Keep the client NPO with the head of bed elevated 30 degrees, head midline, and monitor neurologic status every 15 minutes.",
      ],
      contraindicated: [
        "Administer aspirin 325 mg rectally to prevent further ischemic stroke.",
        "Start a heparin infusion for the atrial fibrillation to prevent additional emboli.",
      ],
    },
    q5Bowtie: {
      condition: "Symptomatic Intracerebral Hemorrhage After Thrombolysis",
      distractorConditions: ["Hypoglycemia-Induced Stroke Mimic", "Transient Ischemic Attack", "Hypertensive Emergency with Posterior Reversible Encephalopathy"],
      actions: [
        "Obtain stat non-contrast head CT and give cryoprecipitate and tranexamic acid as prescribed",
        "Titrate nicardipine to systolic blood pressure of 140 mm Hg and keep the client NPO with head of bed at 30 degrees",
      ],
      distractorActions: [
        "Administer aspirin and begin a heparin infusion",
        "Place the client flat and give oral fluids to maintain hydration",
        "Lower blood pressure rapidly to 100/60 mm Hg with IV bolus doses",
      ],
      parameters: [
        "Glasgow Coma Scale, pupil size and reactivity, and NIHSS every 15 minutes",
        "Blood pressure, heart rate, respiratory pattern, fibrinogen and platelet count",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Serum uric acid",
        "Urine creatinine clearance",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure reduced from 204/112 to 148/84 mm Hg with nicardipine",
        "Fibrinogen increased from 94 mg/dL to 168 mg/dL after cryoprecipitate",
        "Glasgow Coma Scale improved from 9 to 11 with a smaller left pupil of 4 mm",
      ],
      ineffective: [
        "NIHSS of 20 and a 28 mL hematoma with midline shift that still carries a risk of expansion",
        "Persistent sluggish left pupil requiring repeat imaging, ICP monitoring and neurosurgical review",
      ],
      unrelated: "Client has a documented morphine allergy",
    },
  },

  /* ================================================================== */
  /* 31. CEREBRAL EDEMA / INCREASED INTRACRANIAL PRESSURE (ICP)         */
  /* ================================================================== */
  {
    no: 31,
    systemGroup: "6. Neurological System",
    system: "Neurological",
    category: "Physiological Adaptation",
    topic: "Cerebral Edema / Increased Intracranial Pressure (ICP)",
    title: "Case 31: Cerebral Edema / Increased Intracranial Pressure (ICP) — Vasogenic Edema from Brain Metastasis, Cushing Triad & Uncal Herniation",
    difficulty: "advanced",
    summary:
      "A 58-year-old man with a brain metastasis from lung adenocarcinoma has vasogenic cerebral edema with an intracranial pressure monitor in place. He progresses from morning headache and vomiting to a Cushing triad, a blown left pupil and an ICP of 34 mm Hg, requiring osmotic therapy, ventilation control and positioning.",
    patient: {
      name: "Raymond Castellano",
      age: "58 years",
      gender: "Male",
      setting: "Neuro Step-Down Unit to Neuro Intensive Care Unit",
      chiefComplaint: "Two weeks of progressive morning headaches, vomiting without nausea and new confusion",
      history: "Stage IV lung adenocarcinoma with a 3.8 cm left frontoparietal brain metastasis and surrounding edema on MRI; former smoker (40 pack-years); weight 80 kg",
      meds: ["Dexamethasone 4 mg PO every 6 hours", "Pantoprazole 40 mg PO daily", "Levetiracetam 500 mg PO BID", "Carboplatin-pemetrexed chemotherapy (last cycle 10 days ago)"],
      allergies: "Latex (contact dermatitis)",
      vitals: { Temperature: "37.0 °C (98.6 °F)", "Heart rate": "78/min", "Respiratory rate": "16/min", "Blood pressure": "148/86 mm Hg", SpO2: "96% on room air" },
    },
    vitalsTrend: [
      ["Intracranial pressure (ICP; normal 5–15, treat > 22 mm Hg)", "18 mm Hg", "34 mm Hg", "15 mm Hg"],
      ["Blood pressure / MAP / CPP (target CPP 60–70+)", "148/86 (MAP 107) / CPP 89", "196/84 (MAP 121) / CPP 87", "138/78 (MAP 98) / CPP 83"],
      ["Heart rate / respirations", "78/min / 16/min regular", "48/min / 8/min irregular (Cheyne-Stokes)", "70/min / ventilated 14/min"],
      ["Glasgow Coma Scale", "14 (E4 V4 M6)", "9 (E2 V2 M5)", "12 (E3 V4 M5) on light sedation"],
      ["Pupils", "3 mm equal and reactive", "Left 6 mm fixed, right 3 mm reactive", "3 mm equal and reactive"],
    ],
    labRows: [
      ["Serum sodium", "135–145 mEq/L", "137 mEq/L", "149 mEq/L (H) after osmotic therapy"],
      ["Serum osmolality", "275–295 mOsm/kg", "288 mOsm/kg", "312 mOsm/kg (H) (hold mannitol if above 320)"],
      ["PaCO2 (arterial)", "35–45 mm Hg", "41 mm Hg → 54 mm Hg (H) with hypoventilation", "33 mm Hg after intubation (brief hyperventilation)"],
      ["Blood glucose", "70–140 mg/dL", "168 mg/dL (H) (dexamethasone)", "212 mg/dL (H)"],
      ["Potassium / Urine output", "K 3.5–5.0 mEq/L / UOP 0.5–1 mL/kg/hr", "K 4.2 mEq/L / 60 mL/hr", "K 3.4 mEq/L (L) / 300 mL/hr (osmotic diuresis)"],
    ],
    labsAndDiagnostics: [
      "Monro-Kellie doctrine: the skull is a rigid box containing brain tissue (about 80%), blood (about 10%) and cerebrospinal fluid (about 10%). When one component expands (edema, tumor, hematoma), the others compensate until compliance is exhausted, then ICP rises steeply. Normal ICP is 5-15 mm Hg; treatment threshold is above 20-22 mm Hg",
      "Cerebral perfusion pressure: CPP = MAP - ICP, target at least 60 mm Hg (typically 60-70). MAP = (SBP + 2 x DBP) / 3. At 1015: MAP = (196 + 168) / 3 = about 121 mm Hg; CPP = 121 - 34 = about 87 mm Hg. A CPP below 50 mm Hg causes ischemia; very high CPP worsens edema",
      "Cushing triad (late, ominous sign of impending herniation): systolic hypertension with a widened pulse pressure (196/84), bradycardia (48/min) and irregular respirations (Cheyne-Stokes, 8/min). Other signs: decreasing level of consciousness (earliest and most sensitive sign), unilateral dilated pupil (CN III compression), vomiting without nausea (projectile), headache worse in the morning, papilledema, and decorticate or decerebrate posturing",
      "Types of edema: vasogenic (blood-brain barrier breakdown from tumor, abscess, trauma; responds to corticosteroids), cytotoxic (cellular swelling from ischemia or hypoxia; does not respond to steroids), and interstitial (hydrocephalus). Dexamethasone reduces tumor-related vasogenic edema over 24-72 hours, whereas osmotic agents act within minutes",
      "Osmotic therapy targets: mannitol 0.25-1 g/kg IV over 15-20 minutes (use an in-line filter, monitor serum osmolality below 320 mOsm/kg, and replace urine losses); 3% hypertonic saline 250 mL bolus or 23.4% saline 30 mL via central line; goal serum sodium 145-155 mEq/L. Temporary hyperventilation to PaCO2 30-35 mm Hg constricts cerebral vessels and lowers ICP for minutes to hours but is only a bridge to definitive therapy because prolonged hypocapnia causes ischemia",
      "Nursing ICP bundle: head of bed 30 degrees with head midline, avoid hip flexion and neck compression (ties around the neck), space nursing activities, limit suctioning to 10 seconds, prevent hyperthermia, avoid Valsalva and straining (stool softeners), keep PaO2 above 60 and normocapnia, keep isotonic fluids only, and treat pain, agitation and seizures. Lumbar puncture is contraindicated in raised ICP (risk of tonsillar herniation)",
    ],
    nursesNote0800:
      "58-year-old man with a known left frontoparietal brain metastasis admitted with two weeks of progressive early morning headaches and vomiting without preceding nausea. He is oriented to person and place but is slow to answer and confused about the date; GCS 14. Papilledema on fundoscopy, mild right pronator drift. A parenchymal intracranial pressure monitor reads 18 mm Hg (MAP 107, CPP 89). BP 148/86 mm Hg, HR 78/min, RR 16/min, pupils 3 mm equal and reactive. Head of bed is 30 degrees with the head midline. Dexamethasone 10 mg IV has just been given.",
    hpNote:
      "Vasogenic cerebral edema surrounding a 3.8 cm left frontoparietal metastasis from lung adenocarcinoma with elevated ICP (18 mm Hg and rising). On dexamethasone 4 mg every 6 hours after a 10 mg load. Neurosurgery and radiation oncology consulted. Latex allergy.",
    ordersText:
      "1. ICP monitoring continuous; call provider for ICP above 20 mm Hg sustained 5 minutes or CPP below 60. 2. Head of bed 30 degrees, head midline, minimize stimulation. 3. Dexamethasone 4 mg IV every 6 hours; pantoprazole 40 mg IV daily; glucose checks every 6 hours with sliding-scale insulin. 4. Isotonic saline only (no hypotonic fluids). 5. For ICP above 22 mm Hg or new neurologic decline: mannitol 1 g/kg IV over 20 minutes via filter, or 3% saline 250 mL IV bolus; notify provider and neurosurgery; prepare for intubation. 6. Levetiracetam 500 mg PO BID. 7. No sedatives without provider order. 8. Stat head CT for pupil change or GCS drop of 2 or more points.",
    nursesNote1015:
      "Client abruptly becomes difficult to arouse, responding only to painful stimuli with extension of the right arm. GCS has fallen to 9. The left pupil is 6 mm and fixed; the right is 3 mm and reactive. HR 48/min, BP 196/84 mm Hg, respirations 8/min and irregular with periods of apnea. The ICP monitor reads 34 mm Hg and arterial blood gas shows PaCO2 54 mm Hg. The nurse maintains head of bed at 30 degrees with the head midline and calls a rapid response and the provider.",
    progressNote1130:
      "Client was intubated and ventilated to a PaCO2 of 33 mm Hg as a temporary bridge, received mannitol 80 g (1 g/kg, 20% solution through a filter), and had a Foley catheter placed. ICP is now 15 mm Hg, BP 138/78 mm Hg (MAP 98, CPP 83), HR 70/min, pupils 3 mm equal and reactive, GCS 12 on light sedation. Serum sodium 149 mEq/L, serum osmolality 312 mOsm/kg, urine output 300 mL/hr, potassium 3.4 mEq/L, glucose 212 mg/dL. Neurosurgery is planning decompression/tumor resection; radiation oncology evaluating.",
    ncjmmBlueprint: {
      recognizeCues: "Identify GCS decline from 14 to 9, fixed dilated left pupil, BP 196/84 mm Hg, HR 48/min, irregular respirations 8/min (Cushing triad), ICP 34 mm Hg, and PaCO2 54 mm Hg in a client with a brain metastasis and edema.",
      analyzeCues: "Connect rising PaCO2 to cerebral vasodilation and higher ICP, uncal herniation to CN III compression, hypertensive bradycardia to the Cushing reflex maintaining CPP, and mannitol to osmotic fluid shift with osmolality and electrolyte risks.",
      prioritizeHypotheses: "Imminent transtentorial (uncal) herniation from uncontrolled intracranial pressure outranks seizure, steroid hyperglycemia, hypokalemia and infection.",
      generateSolutions: "Secure the airway and control PaCO2, give osmotic therapy, keep head of bed 30 degrees and head midline, avoid lumbar puncture and hypotonic fluids, continue dexamethasone and call neurosurgery.",
      takeAction: "Call a rapid response, assist intubation with brief hyperventilation to PaCO2 30-35, administer mannitol through an in-line filter as prescribed, and keep the head midline with head of bed at 30 degrees.",
      evaluateOutcomes: "Confirm ICP below 20 mm Hg, CPP of 60-70 mm Hg or above, equal reactive pupils, improved GCS, serum osmolality below 320 mOsm/kg, sodium trend, and manage potassium, fluids and glucose.",
    },
    pharmacologyAndAntidotes: [
      "Mannitol (osmotic diuretic) 0.25-1 g/kg IV over 15-20 minutes: draws water from brain tissue into the vasculature within minutes; peak effect 15-60 minutes. Use an in-line filter (crystallizes in cold), keep serum osmolality below 320 mOsm/kg, monitor sodium, potassium and urine output, insert a Foley catheter, and replace volume. Contraindicated in anuric renal failure and severe heart failure. Can cause rebound ICP and hypotension",
      "Hypertonic saline (3% bolus 250 mL, or 23.4% 30 mL via central line over 10-20 minutes): raises serum sodium to 145-155 mEq/L and osmolar gradient; useful when hypotension or hypovolemia limits mannitol. Monitor sodium every 4-6 hours and avoid sodium rise greater than 10-12 mEq/L in 24 hours (osmotic demyelination in chronic hyponatremia)",
      "Dexamethasone 10 mg IV load then 4 mg every 6 hours: reduces vasogenic edema from tumors and abscesses (not effective in traumatic brain injury and contraindicated in TBI). Monitor glucose, give with a proton pump inhibitor, and watch for insomnia, agitation, immunosuppression and fluid retention",
      "Sedation, analgesia and mechanical ventilation: propofol or fentanyl reduce cerebral metabolic demand during ICP crises; maintain PaO2 above 60 mm Hg and PaCO2 35-45 mm Hg (30-35 only briefly for impending herniation). Do not give routine sedation in non-ventilated patients because neurologic exam is lost. Anticonvulsants (levetiracetam) when seizures occur",
      "Do not treat Cushing hypertension with antihypertensives alone: the high MAP is compensatory to maintain CPP; lowering MAP without lowering ICP can reduce CPP and cause ischemia. Treat the ICP first",
    ],
    redFlagsAndComplications: [
      "Cushing triad (hypertension with widened pulse pressure, bradycardia, irregular respirations): imminent herniation; respiratory arrest can follow within minutes",
      "Unilateral dilated, nonreactive pupil (uncal herniation compressing CN III), bilateral fixed pupils, or abnormal posturing: neurosurgical emergency",
      "Osmotic therapy complications: serum osmolality above 320 mOsm/kg, hypernatremia, hypokalemia and hypovolemic hypotension from excessive diuresis; rebound edema",
      "Lumbar puncture, hypotonic IV fluids (0.45% saline, D5W), hypercapnia, hypoxia, hyperthermia, clustered nursing care and Valsalva maneuvers can precipitously raise ICP",
      "Diabetes insipidus (urine output above 250 mL/hr with low urine osmolality and rising sodium) and syndrome of inappropriate ADH can complicate intracranial disease",
    ],
    q1Recognize: {
      abnormalCues: [
        "Glasgow Coma Scale falling from 14 to 9 with a fixed, dilated 6 mm left pupil",
        "BP 196/84 mm Hg, HR 48/min and irregular respirations of 8/min with periods of apnea",
        "ICP rising from 18 to 34 mm Hg with PaCO2 of 54 mm Hg",
        "Progressive morning headaches and projectile vomiting without nausea with papilledema",
      ],
      normalCues: [
        "Serum sodium of 137 mEq/L and serum osmolality of 288 mOsm/kg before osmotic therapy",
        "Temperature of 37.0 °C and SpO2 of 96% on room air at baseline",
      ],
    },
    q2Analyze: {
      col1Label: "Vasogenic edema & Monro-Kellie decompensation",
      col2Label: "Cushing response & herniation",
      col3Label: "Osmotic therapy effects & monitoring",
      rows: [
        { text: "Morning headaches, vomiting without nausea and papilledema with ICP 18 mm Hg", col: "c1", explanation: "Tumor-related vasogenic edema expands intracranial contents; once compensation by CSF and venous blood shifts is exhausted, pressure rises and stimulates vomiting centers and optic nerve swelling." },
        { text: "Dexamethasone response of tumor-related vasogenic edema", col: "c1", explanation: "Steroids restore blood-brain barrier integrity in vasogenic edema over 24-72 hours but are too slow for acute crises." },
        { text: "BP 196/84 mm Hg, HR 48/min and respirations 8/min irregular", col: "c2", explanation: "The brainstem raises systemic pressure to preserve CPP against ICP (Cushing reflex), causing reflex bradycardia and abnormal breathing patterns." },
        { text: "Left pupil fixed and dilated at 6 mm with right-arm extension", col: "c2", explanation: "Medial temporal lobe (uncus) herniates over the tentorium compressing CN III and the cerebral peduncle, causing ipsilateral mydriasis and contralateral motor signs." },
        { text: "Serum sodium 149 mEq/L, osmolality 312 mOsm/kg and urine output 300 mL/hr after mannitol", col: "c3", explanation: "Mannitol creates a plasma osmotic gradient that pulls water from brain cells, causing diuresis and rising sodium and osmolality that must stay below 320 mOsm/kg." },
        { text: "Potassium 3.4 mEq/L and glucose 212 mg/dL", col: "c3", explanation: "Osmotic diuresis wastes potassium, and dexamethasone causes hyperglycemia; both need replacement or insulin and monitoring." },
      ],
    },
    q3Prioritize: {
      topRisk: "uncal herniation with brainstem compression from uncontrolled intracranial hypertension",
      distractorRisks: ["steroid-induced hyperglycemia and infection", "chemotherapy-related neutropenia", "cerebral salt wasting"],
      evidence1: "fixed dilated left pupil with GCS dropping to 9 and right arm extension",
      distractorEv1: ["temperature of 37.0 °C", "latex allergy"],
      evidence2: "Cushing triad with BP 196/84 mm Hg, HR 48/min, irregular respirations of 8/min and ICP 34 mm Hg",
      distractorEv2: ["morning headaches for two weeks", "potassium of 4.2 mEq/L"],
    },
    q4Solutions: {
      indicated: [
        "Call a rapid response, assist with endotracheal intubation, and maintain PaCO2 of 30–35 mm Hg only as a brief bridge.",
        "Administer mannitol 1 g/kg IV over 20 minutes through an in-line filter or 3% saline bolus as prescribed, and place a Foley catheter.",
        "Maintain the head of bed at 30 degrees with the head midline, avoid neck flexion and cluster nursing activities.",
        "Monitor ICP, CPP, pupils, serum sodium and osmolality (below 320 mOsm/kg), potassium and urine output.",
      ],
      contraindicated: [
        "Perform an immediate lumbar puncture to measure opening pressure and drain cerebrospinal fluid.",
        "Lower the head of the bed flat and infuse 0.45% sodium chloride at 150 mL/hr to improve cerebral perfusion.",
      ],
    },
    q5Bowtie: {
      condition: "Increased Intracranial Pressure with Impending Uncal Herniation",
      distractorConditions: ["Hypertensive Emergency with Hypertensive Encephalopathy", "Generalized Tonic-Clonic Status Epilepticus", "Acute Bacterial Meningitis"],
      actions: [
        "Assist with intubation and brief hyperventilation and give mannitol or hypertonic saline per order",
        "Maintain head of bed at 30 degrees with head midline and notify neurosurgery",
      ],
      distractorActions: [
        "Administer IV labetalol to reduce the blood pressure to 120/80 mm Hg",
        "Place the client in Trendelenburg position and perform lumbar puncture",
        "Infuse 5% dextrose in water 150 mL/hr",
      ],
      parameters: [
        "ICP, cerebral perfusion pressure, pupil size and reactivity, and Glasgow Coma Scale",
        "Serum sodium, serum osmolality, potassium and hourly urine output",
      ],
      distractorParameters: [
        "Fasting lipid panel",
        "Hemoglobin A1c",
        "Serum amylase",
      ],
    },
    q6Evaluate: {
      effective: [
        "ICP decreased from 34 mm Hg to 15 mm Hg with CPP maintained at 83 mm Hg",
        "Pupils returned to 3 mm, equal and reactive with GCS improved from 9 to 12",
        "Heart rate recovered to 70/min and blood pressure to 138/78 mm Hg with PaCO2 of 33 mm Hg",
      ],
      ineffective: [
        "Serum sodium 149 mEq/L and osmolality 312 mOsm/kg approaching the 320 mOsm/kg limit with urine output 300 mL/hr",
        "Potassium of 3.4 mEq/L and glucose of 212 mg/dL requiring electrolyte replacement and insulin",
      ],
      unrelated: "Client has a latex allergy",
    },
  },

  /* ================================================================== */
  /* 32. TRAUMATIC BRAIN INJURY (TBI)                                   */
  /* ================================================================== */
  {
    no: 32,
    systemGroup: "6. Neurological System",
    system: "Neurological",
    category: "Reduction of Risk Potential",
    topic: "Traumatic Brain Injury (TBI)",
    title: "Case 32: Traumatic Brain Injury (TBI) — Epidural Hematoma with Lucid Interval, Basilar Skull Fracture & Emergent Craniotomy",
    difficulty: "advanced",
    summary:
      "A 22-year-old motorcyclist with a temporal skull fracture and brief loss of consciousness appears to recover (lucid interval), then rapidly deteriorates with a blown right pupil and left hemiparesis from an expanding epidural hematoma. The case tests neuro checks, basilar skull fracture precautions, Brain Trauma Foundation targets, and emergent surgical care.",
    patient: {
      name: "Tyler Brennan",
      age: "22 years",
      gender: "Male",
      setting: "Emergency Department to Neuro Intensive Care Unit",
      chiefComplaint: "Headache and vomiting after a motorcycle crash in which his helmet came off",
      history: "Motorcycle collision at 40 mph about 2 hours ago with 2 minutes of loss of consciousness; scalp laceration over the right temple; no chronic illness; blood alcohol 62 mg/dL; weight 76 kg",
      meds: ["No daily prescription medications", "Ibuprofen 400 mg PRN taken for headache before arrival (about 1 hour ago)"],
      allergies: "Codeine (nausea and vomiting)",
      vitals: { Temperature: "36.9 °C (98.4 °F)", "Heart rate": "88/min", "Respiratory rate": "18/min", "Blood pressure": "132/78 mm Hg", SpO2: "98% on room air" },
    },
    vitalsTrend: [
      ["Glasgow Coma Scale", "14 (E3 V5 M6)", "8 (E2 V2 M4)", "9T (E2 VT M5) sedated, intubated, post-craniotomy"],
      ["Pupils", "3 mm equal and reactive", "Right 6 mm fixed, left 3 mm reactive", "3 mm equal and reactive"],
      ["Blood pressure / heart rate", "132/78 mm Hg / 88/min", "174/90 mm Hg / 52/min", "122/68 mm Hg / 76/min"],
      ["Respiratory rate / SpO2", "18/min / 98% RA", "10/min irregular / 90% RA", "Ventilated 14/min / 99% on FiO2 0.40"],
      ["ICP (monitor) / MAP / CPP", "Not monitored", "Not monitored", "11 mm Hg / MAP 90 / CPP 79"],
    ],
    labRows: [
      ["Non-contrast head CT", "No intracranial hemorrhage", "Right temporal bone fracture, 8 mL (about 8 cm3) epidural hematoma, 2 mm shift", "Repeat: 48 mL biconvex epidural hematoma with 9 mm midline shift → evacuated; no residual collection"],
      ["Arterial blood gas", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100", "pH 7.31 / PaCO2 52 / PaO2 78 (hypoventilation)", "pH 7.40 / PaCO2 36 / PaO2 168 on FiO2 0.40"],
      ["Serum sodium / osmolality", "Na 135–145 mEq/L / 275–295 mOsm/kg", "Na 139 / 291 mOsm/kg", "Na 146 mEq/L (H) / 306 mOsm/kg (H) after hypertonic saline"],
      ["Platelets / INR / Hemoglobin", "Plt 150–400 K / INR 0.9–1.1 / Hgb 13.5–17.5 g/dL", "Plt 212 K / INR 1.0 / Hgb 14.8 g/dL", "Plt 188 K / INR 1.1 / Hgb 12.6 g/dL"],
      ["Blood glucose / Ethanol", "Glucose 70–140 mg/dL / Ethanol 0", "Glucose 142 mg/dL / Ethanol 62 mg/dL (H)", "Glucose 168 mg/dL (H) / Ethanol 0 mg/dL"],
    ],
    labsAndDiagnostics: [
      "Epidural hematoma (EDH): usually arterial bleeding from the middle meningeal artery beneath a temporal or parietal skull fracture. CT shows a biconvex (lens-shaped) hyperdensity that does not cross suture lines. Hallmark: brief loss of consciousness, a lucid interval of minutes to hours, then rapid deterioration. Mortality is low if evacuated early but very high if delayed. Surgery is indicated for volume above 30 cm3 (mL), thickness above 15 mm, midline shift above 5 mm, or GCS 8 or less with anisocoria",
      "Compare with other TBI: subdural hematoma (crescent-shaped, venous bridging veins, crosses sutures, common in older adults and anticoagulated patients, may be acute or chronic); subarachnoid hemorrhage (blood in sulci, thunderclap headache); contusion; diffuse axonal injury (severe deficit with normal or near-normal CT, shearing of white matter on MRI); concussion (transient symptoms with normal CT)",
      "Glasgow Coma Scale: eyes 1-4, verbal 1-5, motor 1-6 (total 3-15); severe TBI is 8 or less (intubate), moderate 9-12, mild 13-15. A fall of 2 or more points signals deterioration. Pupil changes: ipsilateral dilation from CN III compression by the herniating uncus; the nurse must report immediately",
      "Basilar skull fracture signs: Battle sign (retroauricular ecchymosis, delayed 24-48 hours), raccoon (periorbital) eyes, hemotympanum, otorrhea or rhinorrhea of CSF. A halo sign (blood-tinged fluid with a clear ring on gauze) and a positive glucose reagent strip suggest CSF. Do NOT insert nasogastric tubes, nasal airways or nasal suction (risk of entering the cranial vault); use orogastric tube and oral intubation. Do not pack the ear or nose or blow the nose; allow drainage and place a loose sterile pad",
      "Brain Trauma Foundation targets (4th edition) for severe TBI: ICP below 22 mm Hg, CPP 60-70 mm Hg, SBP at least 100-110 mm Hg (age 15-49 and 70 or older: at least 110), PaO2 above 60 mm Hg and SpO2 above 94%, PaCO2 35-45 mm Hg (avoid prophylactic hyperventilation below 25 mm Hg), normothermia, glucose 80-180 mg/dL, and hemoglobin above 7 g/dL. Single episodes of hypotension or hypoxia double mortality",
      "Secondary injury is the nurse's focus: preventing hypoxia, hypotension, hypercapnia, hyperthermia, hypo- or hyperglycemia, hyponatremia and seizures. Avoid NSAIDs and aspirin (bleeding risk); avoid sedatives before neurologic assessment; maintain spinal motion restriction until the cervical spine is cleared; give tetanus for open wounds",
    ],
    nursesNote0800:
      "22-year-old unrestrained motorcyclist (helmet came off) arrives with a 4 cm scalp laceration over the right temple, retroauricular bruising (Battle sign) on the right, and clear fluid draining from the right ear. He lost consciousness for about 2 minutes at the scene, then was awake and talking; he has headache and has vomited once. Alcohol smell present. GCS 14 (E3 V5 M6), oriented but sleepy; pupils 3 mm equal and reactive. BP 132/78 mm Hg, HR 88/min, RR 18/min, SpO2 98%. Cervical collar in place. CT shows a right temporal bone fracture with a small 8 mL epidural hematoma and 2 mm of midline shift.",
    hpNote:
      "Moderate traumatic brain injury with right temporal bone and likely basilar skull fracture (otorrhea, Battle sign) and a small epidural hematoma, with a lucid interval history. Admit to neuro ICU for observation with serial CT in 6 hours. Cervical spine precautions. Weight 76 kg.",
    ordersText:
      "1. Neuro checks (GCS, pupils, motor strength) every 15 minutes; notify provider of any GCS drop of 2 or more, pupil asymmetry, new focal deficit or vomiting. 2. Head of bed 30 degrees, head midline, cervical collar until cleared. 3. NPO; orogastric tube only (no nasogastric tube or nasal suction); no nose blowing. 4. Levetiracetam 1,500 mg IV load (about 20 mg/kg) then 750 mg IV every 12 hours. 5. No NSAIDs or aspirin; acetaminophen 650 mg for headache; avoid sedatives. 6. Isotonic fluids only (0.9% sodium chloride); maintain SBP at least 110 mm Hg and SpO2 above 94%. 7. Tetanus toxoid. 8. Stat CT head and neurosurgery for any deterioration.",
    nursesNote1015:
      "Client abruptly becomes very drowsy and is moaning, responding only to pain by withdrawing the right limbs with weak extension and no response in the left arm and leg. GCS 8 (E2 V2 M4). Right pupil is 6 mm and fixed; left 3 mm reactive. BP 174/90 mm Hg, HR 52/min, RR 10/min and irregular, SpO2 90%. ABG pH 7.31, PaCO2 52 mm Hg. The nurse notes that the patient was lucid and talking 90 minutes earlier. The provider and neurosurgery are called.",
    progressNote1130:
      "Stat CT shows enlargement of the right temporal epidural hematoma to 48 mL (biconvex) with a 9 mm midline shift. Client was intubated, given hypertonic saline 3% 250 mL IV as a bridge, and taken for emergent craniotomy and hematoma evacuation with ligation of the middle meningeal artery. Now in Neuro ICU, sedated with propofol; ICP monitor 11 mm Hg, MAP 90 mm Hg, CPP 79 mm Hg; pupils 3 mm equal and reactive; PaCO2 36 mm Hg. Serum sodium 146 mEq/L, temperature 38.4 °C, glucose 168 mg/dL. Surgical drain in place with 40 mL serosanguineous output. Family is at bedside asking about prognosis.",
    ncjmmBlueprint: {
      recognizeCues: "Identify the lucid interval followed by GCS drop from 14 to 8, a fixed dilated right pupil, left hemiparesis, Cushing signs (BP 174/90, HR 52, RR 10 irregular), skull fracture signs (Battle sign, otorrhea) and PaCO2 52 mm Hg.",
      analyzeCues: "Link arterial bleeding below a temporal fracture to expanding mass effect and uncal herniation, hypoventilation to elevated PaCO2 and ICP, and basilar skull fracture to CSF leak and restrictions on nasal tubes.",
      prioritizeHypotheses: "Expanding epidural hematoma with herniation and respiratory compromise outranks CSF leak meningitis risk, seizures, alcohol intoxication and scalp laceration infection.",
      generateSolutions: "Secure the airway and prepare for emergent craniotomy, give osmotic bridge therapy, maintain SBP, oxygenation and normocapnia, elevate the head, give seizure prophylaxis, and avoid nasal tubes and NSAIDs.",
      takeAction: "Report the neurologic change immediately, assist with intubation, prepare the client for operating room transfer and stat CT, and give hypertonic saline and levetiracetam as prescribed.",
      evaluateOutcomes: "Confirm ICP below 22, CPP 60-70 or above, equal reactive pupils, normal PaCO2, normothermia, controlled sodium and glucose, and monitor for hematoma recurrence, seizures and CSF leak infection.",
    },
    pharmacologyAndAntidotes: [
      "Hypertonic saline (3% 250 mL bolus) or mannitol 0.25-1 g/kg: osmotic bridge for herniation signs before surgery; monitor sodium (target 145-155 mEq/L), serum osmolality below 320 mOsm/kg, fluid balance and potassium. Avoid hypotonic fluids and dextrose solutions, which worsen brain swelling",
      "Levetiracetam 20 mg/kg IV load (1,500 mg) then 500-1,000 mg every 12 hours: seizure prophylaxis for the first 7 days in severe TBI (phenytoin is an alternative: load 15-20 mg/kg, infuse no faster than 50 mg/min). Monitor for sedation, behavioral changes and renal dosing. Seizures raise ICP and metabolic demand",
      "Sedation and analgesia (propofol, fentanyl): reduce cerebral metabolic demand and agitation in an intubated client with raised ICP; propofol can cause hypotension and rarely propofol infusion syndrome (metabolic acidosis, rhabdomyolysis, elevated triglycerides) with prolonged high-dose use. Lighten sedation (sedation holiday) as ordered for neurologic exams. Avoid benzodiazepines and opioids in the non-intubated client with a changing exam",
      "Corticosteroids (methylprednisolone, dexamethasone) are contraindicated in TBI (CRASH trial: increased mortality); avoid NSAIDs and aspirin that impair platelet function. Tranexamic acid 2 g IV within 3 hours of injury is considered in mild-to-moderate TBI with intracranial bleeding. Antibiotic prophylaxis is not routinely given for CSF leak",
      "Stress ulcer prophylaxis with pantoprazole and DVT prophylaxis with sequential compression devices; start low-dose heparin or enoxaparin only after neurosurgical clearance and stable repeat CT (typically 24-72 hours). Treat fever (acetaminophen, cooling blankets) aggressively because hyperthermia raises ICP",
    ],
    redFlagsAndComplications: [
      "Lucid interval followed by drowsiness, headache, vomiting and a dilating ipsilateral pupil: expanding epidural hematoma and impending herniation; this is a surgical emergency",
      "Cushing triad and abnormal posturing (decorticate: flexion; decerebrate: extension): brainstem compression with high mortality",
      "Basilar skull fracture: CSF otorrhea or rhinorrhea, raccoon eyes, Battle sign; risk of meningitis; no nasogastric tubes, nasal suction or nose blowing; use halo sign and glucose strip, cover loosely and do not tamponade",
      "Post-traumatic seizures (early within 7 days), hyponatremia (SIADH or cerebral salt wasting) and diabetes insipidus (urine above 250 mL/hr, rising sodium), and neurogenic pulmonary edema",
      "Hypoxia (SpO2 below 90%), hypotension (SBP below 100-110 mm Hg), hypercapnia and hyperthermia: the 'secondary insults' that worsen outcome after TBI; treat immediately",
    ],
    q1Recognize: {
      abnormalCues: [
        "Previously alert client (lucid interval) now moaning with GCS fallen from 14 to 8",
        "Right pupil 6 mm fixed with no movement of the left arm and leg",
        "BP 174/90 mm Hg, HR 52/min and respirations 10/min irregular with PaCO2 52 mm Hg",
        "Retroauricular ecchymosis (Battle sign) and clear ear drainage after a temporal impact",
      ],
      normalCues: [
        "Platelets 212 K, INR 1.0 and hemoglobin 14.8 g/dL at baseline",
        "Baseline temperature of 36.9 °C and serum sodium of 139 mEq/L",
      ],
    },
    q2Analyze: {
      col1Label: "Expanding epidural hematoma & herniation",
      col2Label: "Basilar skull fracture findings",
      col3Label: "Secondary brain injury & post-craniotomy care",
      rows: [
        { text: "Lucid interval followed by GCS 8 and a fixed dilated right pupil", col: "c1", explanation: "A torn middle meningeal artery bleeds under arterial pressure and expands over hours; once compensation fails the uncus herniates, compressing CN III on the same side." },
        { text: "Left hemiparesis with right pupillary dilation", col: "c1", explanation: "Compression of the right cerebral peduncle gives contralateral (left) weakness, the classic localizing pair with an ipsilateral dilated pupil." },
        { text: "Battle sign and clear fluid draining from the right ear", col: "c2", explanation: "A fracture of the temporal bone and skull base can tear dura, allowing CSF leakage; the clear fluid with a halo sign and positive glucose supports CSF." },
        { text: "Nasogastric tube is prohibited; orogastric tube is used", col: "c2", explanation: "A nasal tube may traverse a fractured cribriform plate or skull base into the cranial vault, risking brain injury and meningitis." },
        { text: "PaCO2 52 mm Hg with SpO2 90%", col: "c3", explanation: "Hypoventilation from brainstem compromise raises PaCO2, which dilates cerebral vessels and raises ICP; treat with intubation and PaCO2 35-45 mm Hg." },
        { text: "Temperature 38.4 °C, sodium 146 mEq/L and glucose 168 mg/dL after surgery", col: "c3", explanation: "Central fever, hypertonic therapy and stress hyperglycemia are secondary insults that increase metabolic demand and edema and must be corrected." },
      ],
    },
    q3Prioritize: {
      topRisk: "brain herniation from an expanding epidural hematoma",
      distractorRisks: ["meningitis from CSF otorrhea", "post-traumatic seizure", "alcohol withdrawal"],
      evidence1: "lucid interval followed by GCS drop from 14 to 8 with a fixed dilated right pupil",
      distractorEv1: ["blood alcohol of 62 mg/dL on arrival", "scalp laceration of 4 cm"],
      evidence2: "BP 174/90 mm Hg, HR 52/min, irregular respirations and CT showing a 48 mL biconvex hematoma with 9 mm midline shift",
      distractorEv2: ["codeine allergy", "ibuprofen taken before arrival"],
    },
    q4Solutions: {
      indicated: [
        "Report the pupil and GCS change immediately and prepare the client for stat CT and emergent craniotomy.",
        "Assist with intubation and maintain SpO2 above 94% and PaCO2 of 35–45 mm Hg.",
        "Administer prescribed hypertonic saline or mannitol and levetiracetam and keep the head of bed at 30 degrees with the head midline.",
        "Use an orogastric tube only and place a loose sterile pad over the ear without packing it.",
      ],
      contraindicated: [
        "Insert a nasogastric tube for gastric decompression and enteral feeding.",
        "Administer ketorolac IV for headache and dexamethasone IV to reduce brain swelling.",
      ],
    },
    q5Bowtie: {
      condition: "Epidural Hematoma with Impending Uncal Herniation",
      distractorConditions: ["Concussion (Mild TBI)", "Chronic Subdural Hematoma", "Diffuse Axonal Injury"],
      actions: [
        "Assist with intubation and give hypertonic saline or mannitol as a bridge to emergent craniotomy",
        "Elevate the head of bed to 30 degrees with head midline and administer levetiracetam as prescribed",
      ],
      distractorActions: [
        "Insert a nasogastric tube and place a nasal suction catheter",
        "Administer dexamethasone and ketorolac",
        "Discharge home with head injury instructions and observation by family",
      ],
      parameters: [
        "Glasgow Coma Scale, pupil size and reactivity, and motor strength every 15 minutes",
        "ICP, cerebral perfusion pressure, PaCO2, sodium and osmolality",
      ],
      distractorParameters: [
        "Serum amylase and lipase",
        "Hemoglobin A1c",
        "Lipid panel",
      ],
    },
    q6Evaluate: {
      effective: [
        "ICP of 11 mm Hg with CPP of 79 mm Hg after hematoma evacuation",
        "Pupils 3 mm, equal and reactive with PaCO2 of 36 mm Hg and SpO2 of 99%",
        "Blood pressure stabilized at 122/68 mm Hg and heart rate of 76/min",
      ],
      ineffective: [
        "Temperature of 38.4 °C and glucose of 168 mg/dL requiring cooling and insulin to limit secondary injury",
        "Serum sodium of 146 mEq/L and osmolality of 306 mOsm/kg requiring ongoing monitoring and prevention of recurrent edema and seizures",
      ],
      unrelated: "Client has a documented codeine allergy",
    },
  },

  /* ================================================================== */
  /* 33. SEIZURES / STATUS EPILEPTICUS                                  */
  /* ================================================================== */
  {
    no: 33,
    systemGroup: "6. Neurological System",
    system: "Neurological",
    category: "Physiological Adaptation",
    topic: "Seizures / Status Epilepticus",
    title: "Case 33: Seizures / Status Epilepticus — Subtherapeutic Antiseizure Medication, Lorazepam & Levetiracetam Escalation, Lactic Acidosis & Rhabdomyolysis",
    difficulty: "advanced",
    summary:
      "A 34-year-old woman with epilepsy who stopped her lamotrigine presents after a first generalized tonic-clonic seizure and then develops convulsive status epilepticus in the emergency department. The case tests seizure safety, airway protection, benzodiazepine first-line therapy, second-line loading doses, metabolic consequences and avoidance of common seizure-care mistakes.",
    patient: {
      name: "Priya Raman",
      age: "34 years",
      gender: "Female",
      setting: "Emergency Department",
      chiefComplaint: "Witnessed generalized tonic-clonic seizure at work lasting about 2 minutes; confusion and sore tongue afterward",
      history: "Generalized epilepsy since age 19; ran out of lamotrigine 8 days ago because of cost; sleep-deprived; no head trauma; weight 62 kg; not pregnant",
      meds: ["Lamotrigine 200 mg PO BID (not taken for 8 days)", "Combined oral contraceptive pill"],
      allergies: "Phenytoin (Stevens-Johnson-like rash in childhood)",
      vitals: { Temperature: "37.4 °C (99.3 °F)", "Heart rate": "112/min", "Respiratory rate": "22/min", "Blood pressure": "136/84 mm Hg", SpO2: "95% on room air" },
    },
    vitalsTrend: [
      ["Seizure activity", "Post-ictal, drowsy but arousable", "Generalized tonic-clonic seizure 7 minutes without recovery", "Seizure stopped; post-ictal, no further convulsions"],
      ["Heart rate / blood pressure", "112/min / 136/84 mm Hg", "142/min / 168/94 mm Hg", "98/min / 112/68 mm Hg"],
      ["Respiratory rate / SpO2", "22/min / 95% RA", "Irregular, cyanotic / 84% on room air", "14/min / 95% on 4 L/min NC"],
      ["Temperature", "37.4 °C", "38.4 °C (101.1 °F)", "37.9 °C"],
      ["Glasgow Coma Scale", "14", "3 (unresponsive, convulsing)", "10 (E3 V3 M4), improving"],
    ],
    labRows: [
      ["Point-of-care glucose", "70–140 mg/dL", "96 mg/dL", "102 mg/dL"],
      ["Arterial pH / PaCO2 / HCO3", "pH 7.35–7.45 / PaCO2 35–45 / HCO3 22–26", "pH 7.36 / 38 / 22 at arrival → pH 7.14 (C) / 58 / 18 (L) during status", "pH 7.33 (L) / 42 / 21"],
      ["Serum lactate", "0.5–2.0 mmol/L", "3.4 mmol/L (H) (post-ictal)", "7.8 mmol/L (C) → 2.2 mmol/L"],
      ["Creatine kinase (CK)", "26–192 U/L", "210 U/L (H)", "1,480 U/L (H) → 4,200 U/L (H) at 6 hours"],
      ["Lamotrigine level", "3–14 mcg/mL (therapeutic range)", "1.2 mcg/mL (L)", "Not repeated"],
      ["Sodium / calcium / magnesium", "Na 135–145 / Ca 8.5–10.5 mg/dL / Mg 1.6–2.4 mg/dL", "Na 138 / Ca 9.2 / Mg 1.9", "Na 137 / Ca 8.9 / Mg 1.8"],
    ],
    labsAndDiagnostics: [
      "Definition: status epilepticus is a seizure lasting 5 minutes or longer, or 2 or more seizures without return to baseline between them; it is a medical emergency because irreversible neuronal injury begins at 30 minutes and mortality rises sharply. Generalized tonic-clonic seizure has a tonic (stiffening) phase followed by a clonic (jerking) phase, then a post-ictal state of confusion lasting minutes to hours; focal seizures with impaired awareness show automatisms (lip smacking); absence seizures show brief staring",
      "Immediate evaluation: note the start time, check airway and oxygenation, POC glucose (treat glucose below 60 mg/dL with 50% dextrose 25 g IV, preceded by thiamine 100 mg IV when alcohol use or malnutrition is possible), IV access, ECG, and labs: sodium, calcium, magnesium, CBC, renal and liver function, lactate, CK, ABG, toxicology and ethanol, pregnancy test, and antiseizure drug levels. Prolactin drawn within 20 minutes may differentiate epileptic from psychogenic seizures",
      "Neuroimaging and EEG: CT head for new focal deficit, trauma, or first seizure; MRI if indicated. Continuous EEG is required if the patient does not return to baseline within 30-60 minutes to rule out nonconvulsive status epilepticus. Lumbar puncture if fever and meningitis or encephalitis are suspected",
      "Metabolic consequences of prolonged convulsions: lactic acidosis (pH 7.14, lactate 7.8) and respiratory acidosis from impaired ventilation, hyperthermia, hypoxemia, rhabdomyolysis (CK above 1,000 U/L and rising; risk of acute kidney injury from myoglobin), hypoglycemia, and aspiration. Lactate usually clears within 1-2 hours after seizure cessation; treat the cause rather than bicarbonate",
      "Antiseizure medication levels: lamotrigine 1.2 mcg/mL is subtherapeutic (therapeutic 3-14), consistent with missed doses. After 5 or more days off lamotrigine it must be re-titrated slowly rather than restarted at full dose because of the risk of severe rash (Stevens-Johnson syndrome); the combined oral contraceptive lowers lamotrigine levels (estrogen increases clearance)",
      "Seizure first aid (nursing): stay with the client, time the seizure, protect from injury (clear area, cushion the head), loosen tight clothing, turn to the side (recovery position) when the jerking stops, never place anything in the mouth, never restrain, suction as needed, give oxygen, and keep side rails padded and raised. Document onset, duration, body parts involved, eye deviation, incontinence, and post-ictal state",
    ],
    nursesNote0800:
      "34-year-old woman with known generalized epilepsy brought in by ambulance after a witnessed tonic-clonic seizure at work that lasted about 2 minutes, followed by confusion. She has a bitten, bleeding tongue and was incontinent of urine. She admits she ran out of lamotrigine 8 days ago because she could not afford the refill and slept 3 hours last night. Post-ictal now: drowsy but arousable, oriented to name only, GCS 14. HR 112/min, BP 136/84 mm Hg, RR 22/min, SpO2 95% on room air, glucose 96 mg/dL. IV access established and seizure precautions (padded rails, suction, oxygen) in place. Lamotrigine level 1.2 mcg/mL.",
    hpNote:
      "Breakthrough generalized tonic-clonic seizure from antiseizure medication nonadherence (subtherapeutic lamotrigine). Not pregnant (negative hCG). No signs of head trauma. Watch closely for recurrence; allergy to phenytoin documented. Weight 62 kg.",
    ordersText:
      "1. Seizure precautions; oxygen 2-4 L/min and continuous pulse oximetry and cardiac monitoring; suction at bedside. 2. POC glucose now and every hour; labs: BMP, calcium, magnesium, CBC, lactate, CK, ABG, ethanol, toxicology, hCG. 3. If seizure lasts 5 minutes or longer or recurs without recovery: lorazepam 4 mg (0.1 mg/kg, maximum 4 mg) IV push over 2 minutes; may repeat once in 5 minutes. If no IV access: midazolam 10 mg IM (above 40 kg). 4. If still seizing after benzodiazepines: levetiracetam 60 mg/kg IV (maximum 4,500 mg) over 10 minutes; do NOT order phenytoin or fosphenytoin (allergy). 5. Notify provider for seizure of 5 minutes or longer, respiratory compromise, or glucose below 60 mg/dL. 6. Prepare for intubation if status persists. 7. Neurology consult and EEG.",
    nursesNote1015:
      "While in the ED the client has another generalized tonic-clonic seizure that began at 1008 and has not stopped; she is unresponsive with rhythmic jerking of all four limbs, cyanosis, foamy saliva, and gurgling respirations. Time now 1015: 7 minutes. HR 142/min, BP 168/94 mm Hg, RR irregular, SpO2 84% on room air, temperature 38.4 °C. POC glucose is 96 mg/dL. ABG shows pH 7.14, PaCO2 58 mm Hg, HCO3 18 mEq/L; lactate 7.8 mmol/L. The nurse has turned her to her side, applied suction and a non-rebreather mask, and the provider is at the bedside.",
    progressNote1130:
      "Lorazepam 4 mg IV (given over 2 minutes) was administered at 1016 and repeated at 1021 when the seizure continued; convulsions stopped at 1024 (16 minutes total). Levetiracetam 3,720 mg (60 mg/kg) IV was then loaded over 10 minutes. The client is post-ictal and responds to voice, GCS 10 and improving, RR 14/min, SpO2 95% on 4 L/min nasal cannula, HR 98/min, BP 112/68 mm Hg, temperature 37.9 °C. Repeat ABG pH 7.33, PaCO2 42 mm Hg; lactate 2.2 mmol/L. CK 1,480 U/L and rising (4,200 U/L at 6 hours); urine is dark amber. EEG pending to exclude nonconvulsive status. Tongue laceration noted. Neurology consulted; lamotrigine will be re-titrated.",
    ncjmmBlueprint: {
      recognizeCues: "Identify a continuous generalized tonic-clonic seizure at 7 minutes, SpO2 84%, HR 142/min, temperature 38.4 °C, pH 7.14 with lactate 7.8 mmol/L, and the history of missed lamotrigine with level 1.2 mcg/mL.",
      analyzeCues: "Link missed antiseizure medication and sleep deprivation to a lowered seizure threshold, continuous convulsion to hypoxemia, lactic and respiratory acidosis and hyperthermia, and muscle breakdown to CK elevation and kidney risk.",
      prioritizeHypotheses: "Status epilepticus with airway compromise and hypoxemia outranks hypoglycemia, alcohol withdrawal, tongue injury and anxiety about medication costs.",
      generateSolutions: "Position side-lying, suction and give oxygen, give IV lorazepam 4 mg and repeat once, load levetiracetam 60 mg/kg (phenytoin is contraindicated by allergy), check glucose and labs, and prepare for intubation and EEG.",
      takeAction: "Time the seizure, protect the airway, administer lorazepam slowly IV as prescribed, load levetiracetam, monitor oxygenation and CK, and avoid placing objects in the mouth or restraining the client.",
      evaluateOutcomes: "Confirm cessation of convulsions, improving GCS and oxygenation, normalizing pH and lactate, urine output and CK trend, and evidence of recovery without nonconvulsive status on EEG.",
    },
    pharmacologyAndAntidotes: [
      "Lorazepam (Ativan) 0.1 mg/kg IV (usual 4 mg, maximum 4 mg) at no more than 2 mg/min; may repeat once after 5 minutes: first-line therapy that enhances GABA-A inhibition. Monitor respiratory depression and hypotension and keep airway equipment ready. Refrigerate vials. Flumazenil reverses benzodiazepines but is avoided in seizure patients because it can precipitate seizures. Midazolam 10 mg IM (above 40 kg) is equally effective when IV access is unavailable; diazepam 0.15-0.2 mg/kg IV (max 10 mg) is an alternative",
      "Second-line (if seizures continue 5-20 minutes after benzodiazepines): levetiracetam 60 mg/kg IV (max 4,500 mg) over 10 minutes; fosphenytoin 20 mg PE/kg (max 1,500 mg PE) at up to 150 mg PE/min; valproate 40 mg/kg (max 3,000 mg) over 10 minutes. Avoid valproate in pregnancy, liver disease and mitochondrial disorders; avoid phenytoin in allergy, heart block or hypotension (infuse at no more than 50 mg/min with cardiac monitoring; purple glove syndrome and tissue necrosis from extravasation; give only in normal saline)",
      "Refractory status epilepticus (continues after second-line therapy): intubation with continuous IV midazolam, propofol or pentobarbital with EEG monitoring; monitor for hypotension, propofol infusion syndrome, and ileus. Pyridoxine 100 mg IV for suspected isoniazid overdose, and 50% dextrose with thiamine for documented hypoglycemia",
      "Maintenance antiseizure drugs: lamotrigine requires slow titration (restart at 25 mg daily if off for more than 5 half-lives) because of rash and Stevens-Johnson risk; estrogen contraceptives reduce lamotrigine levels and lamotrigine does not reduce contraceptive efficacy; carbamazepine and phenytoin are enzyme inducers that lower oral contraceptive efficacy; folic acid supplementation for women of childbearing age",
      "Intravenous hydration (0.9% sodium chloride) to maintain urine output at 200-300 mL/hr when CK exceeds 5,000 U/L or urine is dark; monitor potassium and creatinine; avoid nephrotoxins. Treat fever with acetaminophen and cooling because seizure hyperthermia worsens neuronal injury",
    ],
    redFlagsAndComplications: [
      "Seizure of 5 minutes or longer or clusters without return to baseline: status epilepticus; treat within minutes, as time to benzodiazepine administration predicts seizure termination",
      "Hypoxemia, aspiration and respiratory failure: cyanosis, gurgling, rising PaCO2; side-lying position, suction, oxygen and early intubation if airway cannot be protected",
      "Rhabdomyolysis and acute kidney injury: CK above 1,000 U/L (often above 5,000), dark brown urine and rising creatinine and potassium; aggressive isotonic fluids",
      "Nonconvulsive status epilepticus: persistent altered consciousness after convulsions stop; requires EEG to detect",
      "Seizure triggers and safety: sleep deprivation, missed drugs, alcohol withdrawal, hypoglycemia, hyponatremia, flashing lights; teach never to drive until seizure-free per state law (commonly 3-12 months), avoid bathing alone and heights, medical alert bracelet, and SUDEP counseling",
    ],
    q1Recognize: {
      abnormalCues: [
        "Continuous generalized tonic-clonic convulsions lasting 7 minutes without recovery of consciousness",
        "SpO2 of 84% with cyanosis, gurgling respirations and HR 142/min",
        "Arterial pH of 7.14 with lactate 7.8 mmol/L and temperature 38.4 °C",
        "Lamotrigine level of 1.2 mcg/mL (therapeutic 3-14) after 8 days without the medication",
      ],
      normalCues: [
        "Point-of-care glucose of 96 mg/dL and serum sodium of 138 mEq/L",
        "Negative pregnancy test and no history of head trauma",
      ],
    },
    q2Analyze: {
      col1Label: "Status epilepticus & seizure threshold",
      col2Label: "Metabolic and respiratory consequences",
      col3Label: "Medication therapy considerations",
      rows: [
        { text: "Seizure at 7 minutes without return to baseline after a recent seizure", col: "c1", explanation: "A seizure lasting 5 minutes or more is status epilepticus, a self-sustaining state of GABA failure and glutamate excess that is unlikely to stop spontaneously." },
        { text: "Missed lamotrigine for 8 days with level 1.2 mcg/mL and sleep deprivation", col: "c1", explanation: "Subtherapeutic antiseizure drug levels and sleep deprivation lower the seizure threshold and are the most common precipitants of breakthrough seizures." },
        { text: "SpO2 84%, PaCO2 58 mm Hg and pH 7.14", col: "c2", explanation: "Rigid respiratory muscles and aspirated secretions impair ventilation, causing hypoxemia and respiratory acidosis in addition to anaerobic lactic acidosis." },
        { text: "Lactate 7.8 mmol/L and CK rising from 210 to 4,200 U/L", col: "c2", explanation: "Sustained muscle contraction causes anaerobic metabolism and myocyte breakdown (rhabdomyolysis), releasing myoglobin that can injure the kidneys." },
        { text: "Lorazepam 4 mg IV over 2 minutes, repeat once, then levetiracetam 60 mg/kg", col: "c3", explanation: "Benzodiazepines are first-line because they terminate seizures rapidly; levetiracetam is the second-line option when phenytoin is contraindicated by allergy." },
        { text: "Documented phenytoin allergy", col: "c3", explanation: "Phenytoin and fosphenytoin must be avoided because of the severe cutaneous reaction history; levetiracetam or valproate are the alternatives." },
      ],
    },
    q3Prioritize: {
      topRisk: "hypoxic respiratory failure and neuronal injury from prolonged convulsive status epilepticus",
      distractorRisks: ["tongue laceration with infection", "hyponatremia from SIADH", "lamotrigine-induced rash"],
      evidence1: "continuous generalized convulsions for 7 minutes with SpO2 84% and cyanosis",
      distractorEv1: ["tongue bite noted on arrival", "urinary incontinence during the first seizure"],
      evidence2: "pH 7.14, PaCO2 58 mm Hg and lactate 7.8 mmol/L with temperature 38.4 °C",
      distractorEv2: ["glucose of 96 mg/dL", "negative pregnancy test"],
    },
    q4Solutions: {
      indicated: [
        "Turn the client to the side, suction the airway, apply high-flow oxygen, and note the seizure start time.",
        "Administer lorazepam 4 mg IV slowly over 2 minutes and repeat once in 5 minutes if seizing continues.",
        "Load levetiracetam 60 mg/kg IV (maximum 4,500 mg) if seizures persist and do not use phenytoin because of the documented allergy.",
        "Check point-of-care glucose and send CK, lactate, electrolytes and ABG while monitoring the cardiac rhythm and SpO2.",
      ],
      contraindicated: [
        "Place a padded tongue blade between the teeth to prevent tongue biting.",
        "Restrain the arms and legs firmly to stop the jerking movements.",
      ],
    },
    q5Bowtie: {
      condition: "Generalized Convulsive Status Epilepticus",
      distractorConditions: ["Psychogenic Non-Epileptic Seizure", "Vasovagal Syncope with Brief Myoclonic Jerks", "Hypoglycemic Encephalopathy"],
      actions: [
        "Position side-lying, suction, give oxygen and administer IV lorazepam 4 mg, repeating once if seizing",
        "Administer levetiracetam 60 mg/kg IV and prepare for intubation if status continues",
      ],
      distractorActions: [
        "Insert a tongue blade and restrain the limbs",
        "Administer phenytoin 20 mg/kg IV rapidly in 5% dextrose",
        "Give oral lamotrigine 200 mg by mouth during the seizure",
      ],
      parameters: [
        "Seizure duration, airway patency, SpO2, heart rate and blood pressure",
        "Blood glucose, arterial pH and lactate, CK, urine color and EEG",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Hemoglobin A1c",
        "Lipid panel",
      ],
    },
    q6Evaluate: {
      effective: [
        "Convulsions terminated at 16 minutes after two doses of lorazepam and a levetiracetam load",
        "SpO2 95% on 4 L/min with respiratory rate 14/min and improving GCS from 3 to 10",
        "pH improved from 7.14 to 7.33 and lactate decreased from 7.8 to 2.2 mmol/L",
      ],
      ineffective: [
        "CK rising to 4,200 U/L with dark amber urine requiring IV fluids and renal monitoring",
        "Persistent altered consciousness with EEG pending to exclude nonconvulsive status epilepticus",
      ],
      unrelated: "Client has a documented phenytoin allergy from childhood",
    },
  },
];
