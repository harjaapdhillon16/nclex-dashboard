import type { RawCaseSpec } from "./cases-45-research";

/**
 * NGN unfolding case-study specs for Topics 34-39
 * (Neurological: Bacterial Meningitis, Spinal Cord Injury;
 *  Gastrointestinal: Liver Cirrhosis, Acute Pancreatitis, Bowel Obstruction, Crohn Disease).
 */
export const RAW_SPECS_H: RawCaseSpec[] = [
  /* ================================================================== */
  /* 34. BACTERIAL MENINGITIS                                           */
  /* ================================================================== */
  {
    no: 34,
    systemGroup: "6. Neurological System",
    system: "Neurological",
    category: "Physiological Adaptation",
    topic: "Bacterial Meningitis",
    title: "Case 34: Bacterial Meningitis — Meningococcal Meningitis with Petechial Rash, Rising ICP and Cushing Triad",
    difficulty: "advanced",
    summary:
      "A 19-year-old college freshman presents with fever, nuchal rigidity, photophobia and a petechial rash; CSF shows neutrophilic pleocytosis with very low glucose. Despite early antibiotics and dexamethasone, he develops bradycardia, hypertension, irregular respirations and a blown right pupil from cerebral edema, requiring airway protection and hyperosmolar therapy.",
    patient: {
      name: "Tyler Brandt",
      age: "19 years",
      gender: "Male",
      setting: "Emergency Department to Neuroscience ICU",
      chiefComplaint: "14 hours of severe headache, high fever, stiff neck and light hurting his eyes; roommate noticed a new rash on his legs",
      history: "College freshman living in a shared dormitory; received MenACWY at age 12 with no booster and has never received MenB vaccine; vapes daily; no prior surgeries or immunocompromise; took ibuprofen 400 mg twice since last night",
      meds: ["Ibuprofen 400 mg PO x2 doses (self-administered)", "Home medications: none"],
      allergies: "No known drug allergies",
      vitals: { Temperature: "39.6 °C (103.3 °F)", "Heart rate": "122/min", "Respiratory rate": "24/min", "Blood pressure": "108/62 mm Hg", SpO2: "96% on room air", GCS: "14 (confused)" },
    },
    vitalsTrend: [
      ["Heart rate", "122/min", "52/min", "76/min"],
      ["Blood pressure", "108/62 mm Hg", "184/98 mm Hg", "138/78 mm Hg"],
      ["Respiratory rate", "24/min", "10/min, irregular (Cheyne-Stokes pattern)", "16/min (ventilator rate, PaCO2 32 mm Hg)"],
      ["Temperature", "39.6 °C (103.3 °F)", "39.1 °C (102.4 °F)", "38.3 °C (100.9 °F)"],
      ["Level of consciousness (GCS) / pupils", "GCS 14, confused, photophobic; pupils 3 mm equal and brisk", "GCS 9 (E2 V3 M4); right pupil 6 mm and sluggish, left 3 mm", "Intubated, RASS -2; pupils 4 mm equal and reactive"],
    ],
    labRows: [
      ["CSF opening pressure", "10–20 cm H2O", "32 cm H2O (H) at 0900 lumbar puncture", "Not repeated"],
      ["CSF WBC count", "0–5 cells/mm3", "2,400 cells/mm3 (C), 92% neutrophils", "Not repeated"],
      ["CSF glucose", "40–70 mg/dL (> 60% of serum)", "22 mg/dL (L) [serum 118; CSF:serum ratio 0.19]", "Not repeated"],
      ["CSF protein", "15–45 mg/dL", "280 mg/dL (H)", "Not repeated"],
      ["CSF Gram stain / PCR", "No organisms", "Gram-negative diplococci (C); PCR: Neisseria meningitidis detected", "Culture pending; ceftriaxone-susceptible by PCR panel"],
      ["Serum WBC", "4.5–11.0 x10^3/mm3", "21.6 (H) with 14% bands", "18.9 (H)"],
      ["Platelets / INR", "150–400 x10^3/mm3 / 0.8–1.2", "88 (L) / 1.5 (H)", "82 (L) / 1.6 (H) [DIC watch]"],
      ["Serum sodium / osmolality", "135–145 mEq/L / 275–295 mOsm/kg", "131 mEq/L (L) / 281", "137 mEq/L / 296 mOsm/kg after 3% saline"],
      ["Serum lactate", "0.5–2.0 mmol/L", "3.8 mmol/L (H)", "2.1 mmol/L"],
    ],
    labsAndDiagnostics: [
      "CSF pattern of bacterial meningitis: opening pressure > 20-25 cm H2O, WBC 1,000–10,000/mm3 with neutrophil predominance, glucose < 40 mg/dL or CSF:serum ratio < 0.4 (bacteria and neutrophils consume glucose), and protein > 100 mg/dL; viral meningitis shows lymphocytes, normal glucose and protein < 100",
      "Blood cultures x2 BEFORE the first antibiotic dose, but never delay antibiotics more than 60 minutes for imaging or lumbar puncture; give antibiotics first if CT is delayed (diagnostic yield of CSF remains adequate for hours)",
      "CT head BEFORE lumbar puncture when GCS < 13 to 14 with altered mentation, focal deficit, papilledema, new seizure, or immunocompromise: a mass or edema with brain shift makes LP a herniation risk; here CT showed diffuse sulcal effacement without mass or midline shift, so LP was allowed",
      "Cushing triad (hypertension with widened pulse pressure, bradycardia, irregular respirations) plus a unilateral dilated sluggish pupil signals uncal herniation compressing CN III and the brainstem: it is a neurosurgical emergency, not a sign of improvement",
      "Petechiae or purpura with fever in a dormitory resident suggests meningococcemia; platelets 82 and INR 1.6 warn of DIC and Waterhouse-Friderichsen syndrome (adrenal hemorrhage with refractory hypotension)",
      "Kernig sign (pain/resistance extending the knee with the hip flexed) and Brudzinski sign (hip flexion when the neck is flexed) indicate meningeal irritation; their absence does not exclude meningitis in infants, elders or the immunocompromised",
    ],
    nursesNote0800:
      "19-year-old male arrives by ambulance with 14 hours of severe frontal headache 9/10, fever 39.6 °C, repeated vomiting and photophobia; roommate reports he became confused overnight. Neck is stiff with pain on passive flexion; positive Kernig and Brudzinski signs; GCS 14 (oriented to person only). Non-blanching petechiae on both lower legs and flanks, several coalescing into purpura. HR 122/min, BP 108/62 mm Hg, RR 24/min, SpO2 96% on room air; pupils 3 mm equal and brisk, no focal motor deficit, no seizure activity. Placed in a private room on droplet precautions; two large-bore IVs placed and blood cultures x2 drawn.",
    hpNote:
      "Acute bacterial meningitis, presumed meningococcal (Neisseria meningitidis) with meningococcemia (non-blanching petechial purpura, thrombocytopenia). Dormitory residence is the key risk factor; MenB vaccination never received. Blood cultures drawn, then dexamethasone 10 mg IV, vancomycin and ceftriaxone started at 0845 (45 minutes from arrival). Non-contrast CT head at 0850: diffuse sulcal effacement, no mass lesion, no midline shift, basal cisterns patent. Lumbar puncture at 0900: opening pressure 32 cm H2O, CSF WBC 2,400/mm3 (92% neutrophils), glucose 22 mg/dL, protein 280 mg/dL, Gram-negative diplococci. Plan: Neuroscience ICU, neuro checks q1h, seizure and ICP precautions.",
    ordersText:
      "1. Droplet precautions until 24 hours of effective antibiotic therapy; surgical mask for all staff entering. 2. Ceftriaxone 2 g IV q12h and vancomycin 20 mg/kg (1,500 mg) IV q12h; do not hold or delay doses. 3. Dexamethasone 10 mg IV q6h for 4 days (first dose given before/with the first antibiotic). 4. Neuro checks with GCS and pupils q1h; continuous cardiac and SpO2 monitoring; seizure precautions. 5. HOB 30 degrees, head midline; acetaminophen 650 mg PO/PR q6h for fever. 6. 0.9% NaCl at 75 mL/h (avoid hypotonic fluids); strict I&O. 7. If neurological decline: STAT CT head, neurosurgery consult, 3% NaCl 250 mL IV bolus or mannitol 1 g/kg IV, and rapid-sequence intubation with brief PaCO2 target 30–35 mm Hg. 8. Notify public health; identify close contacts for chemoprophylaxis.",
    nursesNote1015:
      "Client is now difficult to arouse: GCS 9 (E2 V3 M4), moaning, localizes to pain only on the right. Right pupil is 6 mm and sluggish, left 3 mm and brisk. HR has fallen from 122 to 52/min, BP risen from 108/62 to 184/98 mm Hg, and respirations are irregular at 10/min with periods of apnea. Temperature 39.1 °C. Vomited once with poor airway protection; suction applied. Petechial rash now spreading to the trunk and arms. Provider and neurosurgery paged STAT.",
    progressNote1130:
      "Rapid-sequence intubation completed, head of bed 30 degrees with head midline, 3% saline 250 mL bolus x2 given and ventilator set to keep PaCO2 32 mm Hg as a short bridge. Repeat CT shows cerebral edema without hydrocephalus; neurosurgery will place an ICP monitor if no improvement. Now HR 76/min, BP 138/78 mm Hg, pupils 4 mm equal and reactive, RASS -2 on propofol. Serum sodium 137 mEq/L, osmolality 296 mOsm/kg. Antibiotics and dexamethasone continue on schedule. Platelets 82 and INR 1.6; no new bleeding. Roommate and two close contacts identified for prophylaxis.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify fever 39.6 °C, nuchal rigidity with Kernig/Brudzinski signs, photophobia, confusion (GCS 14), non-blanching petechial purpura, CSF WBC 2,400 with glucose 22 mg/dL, Gram-negative diplococci, and the later Cushing triad (HR 52, BP 184/98, RR 10 irregular) with a 6 mm sluggish right pupil and GCS 9.",
      analyzeCues:
        "Link low CSF glucose, high protein and neutrophil predominance to bacterial infection; link the petechial rash and thrombocytopenia to meningococcemia/DIC; and link bradycardia, hypertension, irregular breathing and unilateral pupil dilation to herniation from cerebral edema and raised ICP.",
      prioritizeHypotheses:
        "Prioritize cerebral herniation and airway loss over fever, rash, or hyponatremia; the Cushing triad with GCS decline is the life-threatening deterioration.",
      generateSolutions:
        "Secure the airway, HOB 30 degrees midline, hyperosmolar therapy (3% saline or mannitol), brief controlled hyperventilation as a bridge, neurosurgical consultation, uninterrupted ceftriaxone, vancomycin and dexamethasone, and droplet precautions with contact prophylaxis.",
      takeAction:
        "Support rapid-sequence intubation, position the head midline at 30 degrees, administer 3% saline per order via pump, avoid a second lumbar puncture, and give antibiotics on time without interruption.",
      evaluateOutcomes:
        "Confirm HR 76 and BP 138/78 (Cushing triad resolved), equal 4 mm reactive pupils, serum sodium 137 with osmolality < 320, urine output maintained, no new bleeding with platelets 82, and arrange chemoprophylaxis and vaccination for contacts.",
    },
    pharmacologyAndAntidotes: [
      "Empiric regimen for adults 18-50 years: ceftriaxone 2 g IV q12h PLUS vancomycin 15–20 mg/kg IV q8–12h (trough/AUC-guided; monitor creatinine). Add ampicillin 2 g IV q4h for age > 50, pregnancy, or immunocompromise to cover Listeria. De-escalate to penicillin G or ceftriaxone alone once N. meningitidis susceptibility is known (7 days for meningococcus; 10–14 days for pneumococcus).",
      "Dexamethasone 0.15 mg/kg (about 10 mg) IV q6h x 4 days, given 10–20 minutes before or with the first antibiotic dose; it blunts the cytokine surge when lysed bacteria release endotoxin, reducing hearing loss and mortality in pneumococcal disease. Monitor glucose and watch for GI bleeding; stop if pneumococcus is excluded.",
      "Hyperosmolar therapy: mannitol 0.25–1 g/kg IV over 20 minutes (hold if serum osmolality > 320 mOsm/kg or hypotensive; place a Foley; use a filter) or 3% NaCl 250 mL bolus (goal Na 145–155 mEq/L); correct sodium no faster than 8–10 mEq/L per day when chronic hyponatremia is involved. Monitor sodium q4–6h.",
      "Contact prophylaxis (within 24 hours for those with close/oral secretion exposure within 7 days): rifampin 600 mg PO q12h x 4 doses (avoid in pregnancy; turns urine, tears and contact lenses orange and reduces oral contraceptive effectiveness), ciprofloxacin 500 mg PO x 1 dose, or ceftriaxone 250 mg IM x 1 dose. Index patient: droplet precautions until 24 hours of effective antibiotics.",
      "Vaccines: MenACWY at 11–12 years with booster at 16; MenB series (shared decision at 16–23 years, strongly recommended for dormitory residents); pneumococcal and Hib per schedule. Seizure control with levetiracetam if seizures occur; avoid hypotonic IV fluids (D5W) because they worsen cerebral edema.",
    ],
    redFlagsAndComplications: [
      "Herniation syndrome: GCS decline, unilateral blown pupil, Cushing triad (bradycardia, hypertension, irregular respirations), decerebrate or decorticate posturing; treat immediately, never repeat the lumbar puncture",
      "Meningococcemia with DIC and Waterhouse-Friderichsen syndrome: spreading purpura, platelets < 100, INR > 1.5, falling fibrinogen, refractory hypotension and adrenal hemorrhage; give fluids, vasopressors, and consider stress-dose steroids",
      "SIADH or cerebral salt wasting: sodium < 135 with serum osmolality < 275 and concentrated urine; fluid restriction for SIADH, saline for salt wasting, and hypertonic saline for Na < 120 with seizures",
      "Seizures (up to 30%), subdural effusion, hydrocephalus, and cranial nerve VIII damage: obtain audiology before discharge; sensorineural hearing loss is the most common permanent sequela",
      "Late complications: cerebral venous thrombosis, stroke from vasculitis, limb necrosis requiring amputation in severe purpura fulminans, and persistent cognitive deficits",
    ],
    q1Recognize: {
      abnormalCues: [
        "Fever of 39.6 °C with nuchal rigidity, positive Kernig and Brudzinski signs, and photophobia",
        "Non-blanching petechial and purpuric rash on legs and flanks in a dormitory resident with platelets 88 x10^3/mm3",
        "CSF with 2,400 WBC/mm3 (92% neutrophils), glucose 22 mg/dL, protein 280 mg/dL and Gram-negative diplococci",
        "Heart rate 52/min, BP 184/98 mm Hg, irregular respirations 10/min, GCS 9 and a 6 mm sluggish right pupil",
      ],
      normalCues: [
        "No focal motor deficit or seizure activity at arrival and CT head without mass or midline shift",
        "SpO2 96% on room air at initial assessment",
      ],
    },
    q2Analyze: {
      col1Label: "CNS bacterial infection and meningeal irritation",
      col2Label: "Raised intracranial pressure and impending herniation",
      col3Label: "Meningococcemia and systemic complications",
      rows: [
        { text: "CSF glucose 22 mg/dL with 2,400 neutrophil-predominant WBC/mm3 and protein 280 mg/dL", col: "c1", explanation: "Bacteria and neutrophils consume CSF glucose, while inflammation breaks down the blood-brain barrier and raises protein; viral meningitis would show lymphocytes with normal glucose." },
        { text: "Positive Kernig and Brudzinski signs with photophobia and nuchal rigidity", col: "c1", explanation: "Inflamed meninges around the spinal roots and cortex resist stretch, producing pain on neck flexion and knee extension." },
        { text: "HR fall from 122 to 52/min with BP rise to 184/98 mm Hg and irregular respirations", col: "c2", explanation: "Cushing triad: brainstem compression from rising ICP raises systolic pressure to maintain cerebral perfusion and triggers a reflex bradycardia and irregular breathing." },
        { text: "Right pupil 6 mm and sluggish with GCS falling from 14 to 9", col: "c2", explanation: "Uncal herniation compresses CN III on the side of the expanding pressure, causing ipsilateral pupil dilation and decreasing consciousness." },
        { text: "Spreading petechial purpura with platelets 82 and INR 1.6", col: "c3", explanation: "Meningococcal endotoxin triggers vasculitis and DIC, consuming platelets and clotting factors and risking adrenal hemorrhage." },
        { text: "Serum sodium 131 mEq/L with osmolality 281 mOsm/kg", col: "c3", explanation: "SIADH or salt wasting is common in meningitis; hypotonic fluids would worsen cerebral edema." },
      ],
    },
    q3Prioritize: {
      topRisk: "cerebral herniation from rising intracranial pressure",
      distractorRisks: ["hypovolemic shock from vomiting and dehydration", "benign vasovagal bradycardia", "drug-induced aseptic meningitis from ibuprofen"],
      evidence1: "heart rate 52/min with BP 184/98 mm Hg and irregular respirations at 10/min (Cushing triad)",
      distractorEv1: ["temperature of 39.1 °C", "spreading petechial rash"],
      evidence2: "GCS falling from 14 to 9 with a unilateral 6 mm sluggish right pupil",
      distractorEv2: ["CSF glucose of 22 mg/dL", "platelet count of 88 x10^3/mm3"],
    },
    q4Solutions: {
      indicated: [
        "Elevate the head of the bed 30 degrees with the head and neck midline, avoiding neck or hip flexion, to promote venous drainage.",
        "Administer 3% saline or mannitol as ordered with serum sodium/osmolality monitoring and a urinary catheter for output.",
        "Prepare for rapid-sequence intubation to protect the airway and maintain brief controlled ventilation (PaCO2 30–35 mm Hg) as a bridge to definitive therapy.",
        "Continue ceftriaxone, vancomycin and dexamethasone without interruption and maintain droplet precautions.",
      ],
      contraindicated: [
        "Perform a repeat lumbar puncture at the bedside to relieve the increased pressure.",
        "Lower the head of the bed flat to improve cerebral perfusion pressure.",
      ],
    },
    q5Bowtie: {
      condition: "Bacterial (meningococcal) meningitis with increased intracranial pressure and impending uncal herniation",
      distractorConditions: ["Viral (aseptic) meningitis", "Subarachnoid hemorrhage", "Migraine with aura"],
      actions: [
        "Position head of bed 30 degrees midline, secure the airway and give hyperosmolar therapy per order",
        "Continue IV ceftriaxone, vancomycin and dexamethasone on schedule with droplet precautions",
      ],
      distractorActions: [
        "Repeat lumbar puncture to withdraw CSF and lower pressure",
        "Hold antibiotics until the CSF culture is final",
        "Place the client flat in Trendelenburg and give a D5W 1,000 mL bolus",
      ],
      parameters: [
        "Neurological checks (GCS, pupils) with continuous heart rate and blood pressure for Cushing triad",
        "Serum sodium and osmolality, urine output, and platelets/INR for DIC",
      ],
      distractorParameters: [
        "Fasting lipid panel",
        "Hemoglobin A1c",
        "Serum prostate-specific antigen",
      ],
    },
    q6Evaluate: {
      effective: [
        "Heart rate 76/min and blood pressure 138/78 mm Hg, with the Cushing triad resolved",
        "Pupils equal at 4 mm and reactive on RASS -2 after hyperosmolar therapy",
        "Serum sodium 137 mEq/L with osmolality 296 mOsm/kg (< 320) and no hypotensive episodes",
      ],
      ineffective: [
        "Platelets 82 x10^3/mm3 and INR 1.6 with spreading purpura (ongoing DIC risk needing bleeding precautions and coagulation monitoring)",
        "Roommate and close contacts have not yet received chemoprophylaxis (rifampin, ciprofloxacin or ceftriaxone) or MenB vaccine counseling",
      ],
      unrelated: "Client has no known drug allergies",
    },
  },
  /* ================================================================== */
  /* 35. SPINAL CORD INJURY (SCI)                                       */
  /* ================================================================== */
  {
    no: 35,
    systemGroup: "6. Neurological System",
    system: "Neurological",
    category: "Physiological Adaptation",
    topic: "Spinal Cord Injury (SCI)",
    title: "Case 35: Spinal Cord Injury (SCI) — T4 Complete Injury with Autonomic Dysreflexia from Catheter Obstruction",
    difficulty: "difficult",
    summary:
      "A 29-year-old man 7 weeks after a T4 complete spinal cord injury develops a pounding headache, flushing above the injury, pallor below it, and BP 212/118 mm Hg with HR 44/min when his indwelling catheter becomes kinked and his bladder distends; prompt upright positioning, trigger removal and fast-acting antihypertensive therapy restore safe vitals.",
    patient: {
      name: "Marcus Delgado",
      age: "29 years",
      gender: "Male",
      setting: "Inpatient Spinal Cord Injury Rehabilitation Unit",
      chiefComplaint: "Routine morning care; later sudden severe pounding headache, blurred vision, and sweating of the face and neck",
      history: "Motorcycle crash 7 weeks ago with T4 complete (ASIA A) spinal cord injury; spinal shock has resolved with spasticity emerging; neurogenic bladder managed with an indwelling urethral catheter until a bladder program starts; neurogenic bowel on a daily suppository program; orthostatic hypotension in therapy",
      meds: ["Baclofen 20 mg PO TID", "Oxybutynin ER 10 mg PO daily", "Midodrine 5 mg PO TID (0800, 1200, 1600)", "Enoxaparin 40 mg SC daily", "Bisacodyl 10 mg PR suppository daily", "Docusate 100 mg PO BID"],
      allergies: "Latex (hives and wheezing) — latex-free supplies required",
      vitals: { Temperature: "36.8 °C (98.2 °F)", "Heart rate": "62/min", "Respiratory rate": "16/min", "Blood pressure": "106/64 mm Hg (baseline)", SpO2: "98% on room air", "Pain": "0/10" },
    },
    vitalsTrend: [
      ["Blood pressure", "106/64 mm Hg (baseline)", "212/118 mm Hg", "124/74 mm Hg"],
      ["Heart rate", "62/min", "44/min (sinus bradycardia)", "64/min"],
      ["Respiratory rate", "16/min", "22/min", "16/min"],
      ["Skin", "Warm, dry, intact", "Flushed, diaphoretic above T4; pale, cool, goosebumps below T4", "Flushing resolved; skin uniformly warm and dry"],
      ["Headache / symptoms", "None", "10/10 pounding headache, blurred vision, nasal congestion", "0/10, vision clear"],
    ],
    labRows: [
      ["Bladder scan volume", "< 400 mL (catheter draining)", "780 mL (H), drainage bag empty for 3 hours", "60 mL after drainage"],
      ["Troponin I", "< 0.04 ng/mL", "0.02 ng/mL (normal)", "Not repeated"],
      ["Urinalysis", "WBC 0–5/hpf, nitrite negative", "WBC 8–10/hpf, nitrite negative, hazy with sediment", "Culture pending; no treatment of asymptomatic bacteriuria"],
      ["Serum calcium", "8.6–10.2 mg/dL", "10.9 mg/dL (H) [immobilization hypercalcemia]", "10.8 mg/dL (H)"],
      ["Hemoglobin", "13.5–17.5 g/dL", "12.8 g/dL (L)", "12.8 g/dL"],
      ["12-lead ECG", "Normal sinus rhythm", "Sinus bradycardia 44/min, no ST changes", "Sinus rhythm 64/min"],
    ],
    labsAndDiagnostics: [
      "Autonomic dysreflexia (AD) occurs with SCI at T6 or above (up to 90% of T6-and-above injuries): any noxious stimulus below the lesion triggers uncontrolled sympathetic discharge, vasoconstriction below the injury and hypertension that the brain cannot modulate because descending inhibitory input is interrupted",
      "AD is diagnosed when systolic BP rises 20–40 mm Hg above the client's baseline (adults); typical baseline in cervical/high thoracic SCI is 90–110 mm Hg systolic, so 212/118 is a hypertensive emergency",
      "Classic findings: pounding headache, flushing, diaphoresis and piloerection ABOVE the lesion, pallor and cool skin BELOW, nasal congestion, blurred vision and reflex bradycardia (baroreceptor response through the intact vagus)",
      "Most common triggers (check in this order): bladder distension or blocked/kinked catheter (75–85%), bowel (impaction), then skin (pressure injury, ingrown toenail), tight clothing, fractures, menstruation or labor, and infection",
      "Neurogenic shock (hypotension with bradycardia and warm dry skin from loss of sympathetic tone, mainly in the first weeks) is the opposite hemodynamic picture and must not be confused with AD; spinal shock refers to loss of reflexes below the lesion",
      "Rule out a cardiac cause with ECG and troponin, but do not delay positioning and trigger removal; untreated AD can cause intracranial hemorrhage, seizure, retinal hemorrhage, pulmonary edema, and death",
    ],
    nursesNote0800:
      "29-year-old male, 7 weeks post T4 complete spinal cord injury, receiving morning care. Alert and oriented x4, no complaints. Skin intact and warm. BP 106/64 mm Hg (his baseline), HR 62/min, RR 16/min, T 36.8 °C. Indwelling latex-free urethral catheter draining clear yellow urine; 400 mL emptied at 0600. Midodrine 5 mg given at 0800. Transferred by lift to his wheelchair for transport to physical therapy at 0900 with compression stockings and an abdominal binder applied by therapy staff.",
    hpNote:
      "T4 ASIA A spinal cord injury at risk for autonomic dysreflexia (injury at or above T6). Spinal shock resolved. Plan: bladder training with transition to intermittent catheterization, bowel program, DVT prophylaxis with enoxaparin, spasticity control with baclofen, and orthostatic hypotension management with compression garments and midodrine. AD education started; AD wallet card and emergency instructions given to client.",
    ordersText:
      "1. Check BP and HR before and after each position change; baseline is 106/64 mm Hg. 2. If systolic BP is > 20 mm Hg above baseline with headache or flushing: sit client upright at 90 degrees with legs dependent, loosen all constrictive clothing (binder, stockings, shoes), and check BP/HR every 2–5 minutes. 3. Identify and remove triggers in this order: bladder (check catheter for kinks, blockage, bag position; if blocked irrigate gently with 10–15 mL NS or replace the catheter with lidocaine 2% jelly), then bowel (digital rectal check only after instilling lidocaine jelly), then skin. 4. If SBP remains > 150 mm Hg after removing the trigger: nitroglycerin 2% ointment 1 inch topically above the injury (wipe off when BP controlled) or nifedipine 10 mg immediate-release (bite and swallow). 5. Hold the next midodrine dose and notify provider during an AD episode; avoid sildenafil within 24 hours of nitrate use. 6. 12-lead ECG, troponin if chest pain or persistent hypertension.",
    nursesNote1015:
      "In the therapy gym the client reports a sudden severe pounding headache and blurred vision. Face and neck are flushed and diaphoretic; legs are pale, cool, with goosebumps. Nasal stuffiness present. BP 212/118 mm Hg, HR 44/min, RR 22/min. He is slouched in the wheelchair with the catheter tubing kinked beneath his left thigh, drainage bag empty, and suprapubic fullness; bladder scan shows 780 mL. He says, 'My head is going to explode.'",
    progressNote1130:
      "Client was immediately sat upright at 90 degrees with legs lowered; abdominal binder and compression stockings removed. Catheter kink released and 700 mL of cloudy urine drained over 10 minutes. BP fell stepwise: 188/104 at 3 minutes, 152/90 at 10 minutes, 124/74 mm Hg now; HR 64/min. Headache resolved (0/10), flushing gone, vision clear. Nitroglycerin ointment was not needed. ECG sinus rhythm, troponin normal. Client states he does not know how to tell his caregivers what to do if this happens at home. Midodrine held until BP re-evaluated; catheter changed to a larger-lumen latex-free catheter after urine sediment was noted.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify BP 212/118 mm Hg (baseline 106/64), HR 44, severe pounding headache, blurred vision, flushing and diaphoresis above T4 with pallor and piloerection below, kinked catheter with empty bag, and bladder scan 780 mL in a client with T4 SCI.",
      analyzeCues:
        "Connect an SCI at T6 or above with loss of descending sympathetic inhibition so a bladder-distension stimulus causes massive sympathetic vasoconstriction below the lesion, hypertension, and reflex bradycardia from baroreceptors; distinguish this from neurogenic shock.",
      prioritizeHypotheses:
        "Prioritize autonomic dysreflexia with hypertensive crisis and the risk of intracranial hemorrhage, seizure or stroke over cardiac ischemia, neurogenic shock, or infection.",
      generateSolutions:
        "Sit upright, loosen constrictive items, search for and eliminate the trigger starting with the bladder, monitor BP every 2–5 minutes, and use fast-acting antihypertensives if the SBP stays above 150 mm Hg.",
      takeAction:
        "Elevate the client to 90 degrees, remove binder and stockings, release the catheter kink and drain the bladder slowly, record BP and HR serially, and hold midodrine.",
      evaluateOutcomes:
        "Confirm BP 124/74, HR 64, resolution of headache and flushing, drained 700 mL, ongoing monitoring for recurrence, and teach the client and family the AD emergency plan and card.",
    },
    pharmacologyAndAntidotes: [
      "Nitroglycerin 2% ointment 1 inch (placed above the level of injury) is a rapid-onset topical venodilator that can be wiped off when BP is controlled; contraindicated within 24 hours of sildenafil/tadalafil (profound hypotension); monitor BP every 2 minutes.",
      "Nifedipine immediate-release 10 mg (bite and swallow, not sublingual) or captopril 25 mg SL are acceptable fast-acting options per the Consortium for Spinal Cord Medicine; reserve IV nitroprusside or nitroglycerin in a monitored setting for refractory AD; avoid giving more antihypertensive than needed because BP can swing low once the trigger is removed.",
      "Midodrine (alpha-1 agonist for orthostatic hypotension) and other vasoconstrictors can precipitate or worsen AD: hold the dose during an episode and notify the provider; verify supine hypertension before the next dose.",
      "Lidocaine 2% jelly before catheter insertion, digital stimulation or manual disimpaction reduces the noxious stimulus that can re-trigger AD; always apply and wait 5 minutes.",
      "Baclofen (GABA-B agonist for spasticity): never stop abruptly because withdrawal can cause seizures, high fever and rebound spasticity; oxybutynin (anticholinergic) lowers bladder pressure but promotes constipation and urinary retention; enoxaparin 40 mg SC daily prevents DVT in SCI (highest risk first 3 months).",
    ],
    redFlagsAndComplications: [
      "Hypertensive crisis in AD: intracranial/subarachnoid hemorrhage, seizure, retinal hemorrhage, pulmonary edema, or cardiac arrhythmia; BP > 200 systolic with severe headache is an emergency",
      "Treating AD by laying the client flat or raising the legs, or by giving IV fluids: this increases venous return and BP; sit upright to lower BP by orthostatic pooling",
      "Persistent bradycardia < 40/min or new chest pain: obtain ECG and prepare atropine per order if symptomatic after the trigger is removed",
      "Neurogenic shock (first 1–3 weeks, injuries above T6): hypotension, bradycardia and warm dry skin; treat with fluids and vasopressors, not antihypertensives",
      "Recurrent urinary tract infection, DVT/PE, pressure injury, heterotopic ossification and respiratory complications (higher with cervical injuries) are the chronic SCI nursing priorities",
    ],
    q1Recognize: {
      abnormalCues: [
        "BP 212/118 mm Hg (baseline 106/64) with HR 44/min in a client with a T4 spinal cord injury",
        "Severe pounding headache with blurred vision and nasal stuffiness",
        "Flushed, diaphoretic face and neck with pale, cool skin and goosebumps below the nipple line",
        "Kinked indwelling catheter, empty drainage bag for 3 hours, and 780 mL on bladder scan",
      ],
      normalCues: [
        "Troponin I 0.02 ng/mL with sinus bradycardia and no ST-segment changes",
        "Temperature 36.8 °C and no active bleeding or pressure injury",
      ],
    },
    q2Analyze: {
      col1Label: "Autonomic dysreflexia pathophysiology",
      col2Label: "Precipitating trigger",
      col3Label: "Compensatory (reflex) response",
      rows: [
        { text: "BP 212/118 mm Hg with pallor, coolness and goosebumps below T4", col: "c1", explanation: "Noxious input below the lesion causes unopposed sympathetic vasoconstriction in the splanchnic and peripheral vessels below the injury because descending inhibition is lost." },
        { text: "Pounding headache with flushing and sweating above T4", col: "c1", explanation: "Above the lesion, intact parasympathetic and reflex vasodilation attempt to compensate for the hypertensive surge." },
        { text: "Kinked catheter tubing and bladder scan 780 mL", col: "c2", explanation: "Bladder distension is the cause of 75–85% of AD episodes; relieving it removes the afferent stimulus." },
        { text: "Tight abdominal binder and compression stockings", col: "c2", explanation: "Constrictive clothing is a secondary noxious stimulus below the injury and must be loosened." },
        { text: "Heart rate 44/min", col: "c3", explanation: "Hypertension activates baroreceptors, and because the vagus is intact the SA node slows reflexively; this is not neurogenic shock because BP is high." },
      ],
    },
    q3Prioritize: {
      topRisk: "hypertensive crisis leading to intracranial hemorrhage, seizure, or stroke",
      distractorRisks: ["neurogenic shock with profound hypotension", "pulmonary embolism from deep vein thrombosis", "acute myocardial infarction"],
      evidence1: "BP 212/118 mm Hg, more than 100 mm Hg above his baseline, with HR 44/min",
      distractorEv1: ["documented latex allergy", "serum calcium 10.9 mg/dL"],
      evidence2: "severe pounding headache with flushing above T4 and pallor and piloerection below T4",
      distractorEv2: ["temperature of 36.8 °C", "enoxaparin 40 mg daily"],
    },
    q4Solutions: {
      indicated: [
        "Immediately sit the client upright at 90 degrees with legs dependent to lower BP through orthostatic pooling.",
        "Loosen the abdominal binder, compression stockings and all tight clothing, and continue BP and HR every 2–5 minutes.",
        "Inspect and relieve the bladder trigger first: remove the kink, check catheter patency, irrigate or replace the catheter using lidocaine jelly.",
        "Give the prescribed fast-acting antihypertensive (nitroglycerin ointment or nifedipine) if SBP remains above 150 mm Hg after trigger removal.",
      ],
      contraindicated: [
        "Lay the client flat and raise his legs to treat the headache and bradycardia.",
        "Give midodrine 10 mg PO early to counteract the bradycardia.",
      ],
    },
    q5Bowtie: {
      condition: "Autonomic dysreflexia (T4 SCI) triggered by an obstructed indwelling catheter",
      distractorConditions: ["Neurogenic (spinal) shock", "Pulmonary embolism", "Septic shock from urosepsis"],
      actions: [
        "Raise the client to an upright sitting position, loosen constrictive clothing, and relieve the bladder/catheter trigger",
        "Monitor BP and HR every 2–5 minutes and administer a fast-acting antihypertensive per order if SBP stays above 150 mm Hg",
      ],
      distractorActions: [
        "Lay the client flat with legs elevated",
        "Administer a 500 mL 0.9% NaCl IV bolus",
        "Insert a bisacodyl suppository now to empty the bowel",
      ],
      parameters: [
        "Blood pressure and heart rate every 2–5 minutes with headache severity and skin color above and below the injury",
        "Catheter patency, bladder distension and urine output with bowel and skin triggers",
      ],
      distractorParameters: [
        "Serum TSH",
        "Peak expiratory flow rate",
        "Hemoglobin A1c",
      ],
    },
    q6Evaluate: {
      effective: [
        "BP decreased from 212/118 to 124/74 mm Hg without hypotension",
        "HR increased from 44 to 64/min and the headache, flushing and blurred vision resolved",
        "700 mL of urine drained after the catheter kink was released and the catheter replaced",
      ],
      ineffective: [
        "Client cannot explain what to tell caregivers to do during an episode at home (needs AD teaching and a wallet card)",
        "Cloudy sediment in the urine suggests partial catheter obstruction/colonization requiring a catheter change and bladder program review",
      ],
      unrelated: "Hemoglobin of 12.8 g/dL",
    },
  },
  /* ================================================================== */
  /* 36. LIVER CIRRHOSIS                                                */
  /* ================================================================== */
  {
    no: 36,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Physiological Adaptation",
    topic: "Liver Cirrhosis",
    title: "Case 36: Liver Cirrhosis — Esophageal Variceal Hemorrhage with Hepatic Encephalopathy",
    difficulty: "advanced",
    summary:
      "A 58-year-old man with decompensated alcohol-associated cirrhosis presents with hematemesis, melena and confusion; he progresses to hemorrhagic shock with a falling level of consciousness, requiring airway protection, octreotide, ceftriaxone, restrictive transfusion, endoscopic band ligation and lactulose therapy.",
    patient: {
      name: "Raymond Okafor",
      age: "58 years",
      gender: "Male",
      setting: "Emergency Department to Medical ICU",
      chiefComplaint: "Vomiting large amounts of bright red blood, black tarry stools since last night, and increasing confusion",
      history: "Alcohol-associated cirrhosis (Child-Pugh class C), ascites, prior hepatic encephalopathy, known esophageal varices not banded, stopped propranolol and lactulose 3 weeks ago, 25 years of heavy alcohol use (last drink 5 days ago), takes OTC ibuprofen for back pain",
      meds: ["Furosemide 40 mg PO daily", "Spironolactone 100 mg PO daily", "Lactulose 20 g PO TID (not taking)", "Propranolol 20 mg PO BID (stopped)", "Thiamine 100 mg PO daily", "Ibuprofen 400 mg PO PRN (OTC)"],
      allergies: "Codeine (nausea and vomiting)",
      vitals: { Temperature: "36.8 °C (98.2 °F)", "Heart rate": "118/min", "Respiratory rate": "22/min", "Blood pressure": "96/58 mm Hg", SpO2: "95% on room air", Weight: "82 kg" },
    },
    vitalsTrend: [
      ["Heart rate", "118/min", "136/min", "96/min"],
      ["Blood pressure", "96/58 mm Hg (MAP 71)", "78/44 mm Hg (MAP 55)", "108/64 mm Hg (MAP 79)"],
      ["Respiratory rate", "22/min", "26/min", "16/min (ventilator)"],
      ["SpO2", "95% on room air", "92% on 4 L/min NC", "98% on FiO2 0.40"],
      ["Level of consciousness", "Drowsy, oriented to person only, asterixis", "GCS 8 (E2 V2 M4), actively vomiting blood", "Intubated, propofol sedation, RASS -2"],
      ["Urine output (hourly)", "40 mL/hr", "10 mL/hr", "45 mL/hr"],
    ],
    labRows: [
      ["Hemoglobin", "13.5–17.5 g/dL", "6.9 g/dL (C) [8.2 on arrival]", "8.1 g/dL after 2 units PRBC"],
      ["Platelets", "150–400 x10^3/mm3", "62 (L)", "58 (L)"],
      ["INR", "0.8–1.2", "2.1 (H)", "2.3 (H)"],
      ["Ammonia (venous)", "15–45 mcg/dL", "142 mcg/dL (H)", "118 mcg/dL (H)"],
      ["Total bilirubin / Albumin", "0.1–1.2 mg/dL / 3.5–5.0 g/dL", "5.6 (H) / 2.3 (L)", "5.4 (H) / 2.2 (L)"],
      ["Sodium", "135–145 mEq/L", "129 mEq/L (L)", "131 mEq/L (L)"],
      ["Potassium", "3.5–5.0 mEq/L", "3.1 mEq/L (L)", "3.6 mEq/L"],
      ["Creatinine", "0.7–1.3 mg/dL", "1.6 mg/dL (H) [HRS-AKI risk]", "1.4 mg/dL (H)"],
      ["Lactate", "0.5–2.0 mmol/L", "5.2 mmol/L (H)", "2.8 mmol/L (H)"],
    ],
    labsAndDiagnostics: [
      "Cirrhosis causes portal hypertension (portal pressure gradient > 10 mm Hg is clinically significant; > 12 mm Hg allows variceal bleeding) producing varices, ascites, splenomegaly and thrombocytopenia from hypersplenism; synthetic failure produces INR 2.1, albumin 2.3 and bilirubin 5.6",
      "Child-Pugh C (10–15 points) and MELD-Na estimate prognosis; here INR, bilirubin, albumin, ascites and encephalopathy all score high; variceal hemorrhage in Child C carries 15–20% six-week mortality",
      "Hepatic encephalopathy (HE) is a clinical diagnosis: ammonia is neither required nor reliable, but a normal level should prompt another cause; West Haven grade 2 = lethargy, disorientation, asterixis; grade 3 = somnolence, confusion, responsive to stimulus; grade 4 = coma",
      "Precipitants of HE: GI bleeding (blood is a protein load), hypokalemia (K 3.1 increases renal ammonia production), infection, constipation, sedatives, diuretic overuse, and dehydration; treat the precipitant plus lactulose",
      "Endoscopy within 12 hours with variceal band ligation is first-line; protect the airway first; restrictive transfusion at Hgb < 7 g/dL (target 7–8) because over-transfusion raises portal pressure and rebleeding; do not use FFP to correct the INR",
      "Hepatorenal syndrome-AKI: creatinine 1.6 with hyponatremia, oliguria and no response to volume suggests HRS; avoid NSAIDs and large-volume paracentesis without albumin",
    ],
    nursesNote0800:
      "58-year-old male arrives via EMS after vomiting approximately 500 mL of bright red blood at home with two black tarry stools. Jaundiced sclerae, spider angiomata on chest, palmar erythema, distended abdomen with shifting dullness, and 2+ pitting leg edema. He is drowsy, oriented to person only, and has flapping tremor (asterixis) of both hands. HR 118/min, BP 96/58 mm Hg, RR 22/min, SpO2 95% on room air, T 36.8 °C. Two 18-gauge IVs placed, labs sent, type and crossmatch for 4 units PRBC. Hemoglobin 8.2 g/dL on arrival.",
    hpNote:
      "Acute esophageal variceal hemorrhage in decompensated alcohol-associated cirrhosis (Child-Pugh C) complicated by hepatic encephalopathy (West Haven grade 2) and hemorrhagic hypovolemia. NSAID use and discontinued propranolol and lactulose contributed. Plan: octreotide infusion, IV ceftriaxone, IV pantoprazole, restrictive transfusion, urgent EGD within 12 hours, ICU admission, and lactulose once airway secured.",
    ordersText:
      "1. Two large-bore IVs; type and crossmatch 4 units PRBC; transfuse to Hgb 7–8 g/dL (restrictive). 2. Octreotide 50 mcg IV bolus then 50 mcg/h infusion for 2–5 days. 3. Ceftriaxone 1 g IV q24h (7 days maximum) for antibiotic prophylaxis. 4. Pantoprazole 80 mg IV once, then 40 mg IV q12h until after EGD. 5. NPO; HOB 30 degrees; suction at bedside; endotracheal intubation if GCS < 9 or active hematemesis with airway risk. 6. EGD with band ligation within 12 hours. 7. Lactulose 30 mL via NG q2h until 2 soft stools, then titrate to 2–3 soft stools/day; rifaximin 550 mg BID. 8. Hold furosemide, spironolactone, NSAIDs and all sedatives; potassium chloride 10 mEq/h IV x 2. 9. Sengstaken-Blakemore tube and scissors at bedside for refractory bleeding. 10. Strict I&O; hourly urine output.",
    nursesNote1015:
      "Client abruptly vomits approximately 600 mL of bright red blood with clots. HR 136/min, BP 78/44 mm Hg (MAP 55), RR 26/min, SpO2 92% on 4 L/min. GCS now 8 (E2 V2 M4), gurgling respirations, not protecting his airway. Skin cool and clammy, urine output 10 mL/h. Repeat hemoglobin 6.9 g/dL and lactate 5.2 mmol/L. Anesthesia and gastroenterology called STAT; PRBC unit 1 running via rapid infuser.",
    progressNote1130:
      "Client was intubated for airway protection and underwent urgent EGD: three grade 3 esophageal varices, one with active spurting treated with band ligation (5 bands placed). Two units PRBC given. Now HR 96/min, BP 108/64 mm Hg (MAP 79), Hgb 8.1 g/dL, lactate 2.8, urine output 45 mL/h. Intubated on propofol (RASS -2). Octreotide and ceftriaxone continuing; lactulose started via NG with first soft stool. Mild asterixis persists; ammonia 118 mcg/dL. Wife says he drank daily and did not take propranolol or lactulose because of diarrhea.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify hematemesis and melena, HR 136, BP 78/44, GCS 8, Hgb 6.9, lactate 5.2, asterixis, jaundice, spider angiomata, ascites, INR 2.1, platelets 62, albumin 2.3 and ammonia 142 in a client with decompensated alcohol-associated cirrhosis.",
      analyzeCues:
        "Connect portal hypertension to varices and ascites, blood protein load and hypokalemia to hepatic encephalopathy, coagulopathy/thrombocytopenia to uncontrolled bleeding, and recognize that over-resuscitation raises portal pressure.",
      prioritizeHypotheses:
        "Prioritize airway compromise and hemorrhagic shock from active variceal bleeding over hepatic encephalopathy, hyponatremia, or hepatorenal syndrome.",
      generateSolutions:
        "Intubate for airway protection, start octreotide and ceftriaxone, transfuse restrictively (Hgb 7–8), perform urgent EGD with banding, keep tamponade at bedside, and treat HE with lactulose and K replacement while avoiding sedatives.",
      takeAction:
        "Assist intubation and suctioning, run PRBC via rapid infuser, start octreotide infusion per pump, administer ceftriaxone, and keep Sengstaken-Blakemore tube with scissors available.",
      evaluateOutcomes:
        "Confirm HR 96, BP 108/64, Hgb 8.1 with no further hematemesis, lactate 2.8, UO 45 mL/h, improved mentation, soft stools on lactulose, and plan secondary prophylaxis with a non-selective beta-blocker plus repeat banding in 2–4 weeks.",
    },
    pharmacologyAndAntidotes: [
      "Octreotide 50 mcg IV bolus then 50 mcg/h for 2–5 days: a somatostatin analog that causes splanchnic vasoconstriction and reduces portal inflow; monitor glucose (hypo- or hyperglycemia) and bradycardia. Terlipressin is an alternative where available (FDA-approved 2022 for HRS; watch for ischemia and respiratory failure).",
      "Ceftriaxone 1 g IV q24h (up to 7 days) in cirrhosis with GI bleeding reduces infection, rebleeding and mortality; cultures if fever or ascitic fluid PMN > 250 cells/mm3 (SBP).",
      "Lactulose 20–30 g (30 mL) PO/NG q1–2h until 2 soft stools then 2–3 soft stools/day: a non-absorbable disaccharide that acidifies colonic contents, converts NH3 to NH4+ (trapped) and speeds excretion; add rifaximin 550 mg BID to prevent recurrence; do not restrict protein (1.2–1.5 g/kg/day is advised).",
      "Non-selective beta-blockers (carvedilol 6.25–12.5 mg/day, propranolol, nadolol) are used for secondary prophylaxis ONLY after the bleed is controlled and BP is stable; they are contraindicated during active shock; combine with repeat band ligation every 2–4 weeks until obliteration.",
      "Avoid: benzodiazepines and opioids (precipitate HE), NSAIDs (bleeding, HRS), acetaminophen > 2 g/day, neomycin and aminoglycosides (nephrotoxicity); vitamin K 10 mg IV if prolonged INR from malabsorption; thiamine before glucose in heavy alcohol users.",
    ],
    redFlagsAndComplications: [
      "Recurrent hematemesis with hemodynamic instability: if bleeding persists despite endoscopy, bridge with Sengstaken-Blakemore or Minnesota tube (maximum about 24 hours; confirm placement radiographically; keep scissors at bedside to cut tubing if respiratory obstruction occurs) and arrange rescue TIPS",
      "Aspiration during hematemesis or encephalopathy: elevate HOB, suction, intubate before endoscopy when GCS < 9",
      "Spontaneous bacterial peritonitis: fever, abdominal pain, worsening HE, ascitic fluid PMN > 250/mm3; treat with ceftriaxone and IV albumin",
      "Hepatorenal syndrome: creatinine rising with oliguria and low urinary sodium; treat with albumin and vasoconstrictors and stop diuretics/NSAIDs",
      "Alcohol withdrawal (peaks 48–96 hours) and hypoglycemia: monitor CIWA, give thiamine and glucose as ordered, and expect DTs, seizures",
    ],
    q1Recognize: {
      abnormalCues: [
        "Bright red hematemesis with melena, HR 136/min, BP 78/44 mm Hg and urine output 10 mL/h",
        "GCS 8 with gurgling respirations and active vomiting (airway not protected)",
        "Hemoglobin 6.9 g/dL, platelets 62 x10^3/mm3, INR 2.1 and lactate 5.2 mmol/L",
        "Jaundice, spider angiomata, ascites with shifting dullness, asterixis and ammonia 142 mcg/dL",
      ],
      normalCues: [
        "Temperature 36.8 °C (no fever to suggest infection)",
        "Known history of cirrhosis and esophageal varices (expected chronic findings)",
      ],
    },
    q2Analyze: {
      col1Label: "Portal hypertension and hemorrhage",
      col2Label: "Hepatic encephalopathy and its precipitants",
      col3Label: "Impaired hepatic synthetic function",
      rows: [
        { text: "Large-volume hematemesis with HR 136 and BP 78/44 mm Hg", col: "c1", explanation: "Elevated portal pressure distends esophageal varices until they rupture, causing rapid hypovolemia and shock." },
        { text: "Ascites, splenomegaly and platelets 62 x10^3/mm3", col: "c1", explanation: "Portal hypertension causes splanchnic congestion, fluid transudation and splenic platelet sequestration." },
        { text: "Asterixis and ammonia 142 mcg/dL with confusion", col: "c2", explanation: "The failing liver and portosystemic shunts do not clear ammonia, which crosses the blood-brain barrier and swells astrocytes." },
        { text: "Potassium 3.1 mEq/L and digested blood in the gut", col: "c2", explanation: "Hypokalemia increases renal ammonia generation, and blood in the gut is a protein load producing ammonia: both precipitate HE." },
        { text: "INR 2.1, albumin 2.3 g/dL and bilirubin 5.6 mg/dL", col: "c3", explanation: "The cirrhotic liver cannot synthesize clotting factors and albumin or conjugate and excrete bilirubin, increasing bleeding and edema." },
      ],
    },
    q3Prioritize: {
      topRisk: "airway aspiration and hemorrhagic shock from ongoing variceal bleeding",
      distractorRisks: ["alcohol withdrawal delirium tremens", "spontaneous bacterial peritonitis as the most urgent threat", "acute pulmonary embolism"],
      evidence1: "BP 78/44 mm Hg and HR 136/min with hemoglobin 6.9 g/dL after recurrent bright red hematemesis",
      distractorEv1: ["ammonia of 142 mcg/dL", "albumin of 2.3 g/dL"],
      evidence2: "GCS of 8 with gurgling respirations while actively vomiting blood",
      distractorEv2: ["serum sodium of 129 mEq/L", "total bilirubin of 5.6 mg/dL"],
    },
    q4Solutions: {
      indicated: [
        "Prepare for emergent endotracheal intubation, keep suction at the bedside and keep the head of the bed elevated to protect the airway.",
        "Start the octreotide infusion and IV ceftriaxone, maintain two large-bore IVs and transfuse PRBC to a restrictive target hemoglobin of 7–8 g/dL.",
        "Prepare the client for urgent upper endoscopy with band ligation and keep a Sengstaken-Blakemore or Minnesota tube with scissors at the bedside.",
        "After the airway is secured, administer lactulose via NG tube, replace potassium and avoid benzodiazepines and other sedatives.",
      ],
      contraindicated: [
        "Transfuse PRBC and normal saline aggressively to a hemoglobin above 10 g/dL and a normal CVP.",
        "Administer lorazepam 2 mg IV for agitation and confusion.",
      ],
    },
    q5Bowtie: {
      condition: "Acute esophageal variceal hemorrhage with hepatic encephalopathy (decompensated cirrhosis)",
      distractorConditions: ["Mallory-Weiss tear with minor bleeding", "NSAID-induced duodenal ulcer bleed", "Spontaneous bacterial peritonitis"],
      actions: [
        "Protect the airway and give octreotide infusion, IV ceftriaxone and restrictive PRBC transfusion in preparation for urgent EGD with band ligation",
        "Treat HE precipitants with lactulose titrated to 2–3 soft stools/day and potassium replacement while avoiding sedatives",
      ],
      distractorActions: [
        "Give propranolol 40 mg PO now to lower portal pressure",
        "Infuse 2 L normal saline and FFP to normalize the INR to 1.0",
        "Restrict dietary protein to 20 g/day to lower ammonia",
      ],
      parameters: [
        "Heart rate, blood pressure/MAP, hemoglobin and signs of active bleeding",
        "Level of consciousness/asterixis, stool output and serum potassium",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Serum uric acid",
        "Fasting lipid panel",
      ],
    },
    q6Evaluate: {
      effective: [
        "HR decreased from 136 to 96/min and BP rose from 78/44 to 108/64 mm Hg",
        "Hemoglobin 8.1 g/dL after 2 units PRBC with no further hematemesis after band ligation",
        "Lactate fell from 5.2 to 2.8 mmol/L and urine output recovered from 10 to 45 mL/h",
      ],
      ineffective: [
        "Persistent asterixis with ammonia 118 mcg/dL (continue lactulose to 2–3 soft stools and monitor)",
        "High rebleeding risk in the first 5 days with platelets 58 and INR 2.3 and a history of nonadherence (needs beta-blocker, repeat banding and alcohol-use treatment)",
      ],
      unrelated: "Documented codeine intolerance (nausea and vomiting)",
    },
  },
  /* ================================================================== */
  /* 37. ACUTE PANCREATITIS                                             */
  /* ================================================================== */
  {
    no: 37,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Physiological Adaptation",
    topic: "Acute Pancreatitis",
    title: "Case 37: Acute Pancreatitis — Gallstone Pancreatitis with Hypovolemia and Symptomatic Hypocalcemia",
    difficulty: "difficult",
    summary:
      "A 46-year-old woman with gallstones develops severe epigastric pain radiating to the back and lipase 1,840 U/L; hypovolemia from third-spacing and symptomatic hypocalcemia with QT prolongation emerge and require goal-directed lactated Ringer's, IV calcium gluconate with ECG monitoring and magnesium replacement.",
    patient: {
      name: "Denise Whitaker",
      age: "46 years",
      gender: "Female",
      setting: "Emergency Department to Medical-Surgical Unit",
      chiefComplaint: "Severe constant epigastric pain radiating to the back after a fried dinner, with repeated vomiting",
      history: "Obesity (BMI 34), known cholelithiasis with prior biliary colic, hypertension, hyperlipidemia; drinks one glass of wine on weekends; no prior pancreatitis",
      meds: ["Lisinopril 10 mg PO daily", "Atorvastatin 20 mg PO daily", "Vitamin D3 1,000 IU PO daily"],
      allergies: "Sulfonamide antibiotics (rash)",
      vitals: { Temperature: "38.0 °C (100.4 °F)", "Heart rate": "112/min", "Respiratory rate": "22/min", "Blood pressure": "104/62 mm Hg", SpO2: "94% on room air", Weight: "92 kg" },
    },
    vitalsTrend: [
      ["Heart rate", "112/min", "124/min", "98/min"],
      ["Blood pressure", "104/62 mm Hg", "88/50 mm Hg", "110/68 mm Hg"],
      ["Respiratory rate / SpO2", "22/min / 94% RA", "26/min / 92% on 2 L/min NC", "18/min / 96% on 2 L/min NC"],
      ["Pain (0–10)", "9/10 epigastric, radiating to back", "8/10 with perioral tingling and hand cramps", "4/10"],
      ["Urine output (hourly)", "35 mL/hr", "15 mL/hr", "60 mL/hr"],
      ["QTc (ECG)", "430 ms", "510 ms", "452 ms"],
    ],
    labRows: [
      ["Serum lipase", "13–60 U/L", "1,840 U/L (H) [> 3x upper limit]", "1,420 U/L (H)"],
      ["Serum amylase", "30–110 U/L", "920 U/L (H)", "610 U/L (H)"],
      ["Total calcium / Albumin", "8.6–10.2 mg/dL / 3.5–5.0 g/dL", "6.6 mg/dL (C) / 2.6 g/dL (L) [corrected 7.7]", "7.8 mg/dL (L) / 2.6 g/dL"],
      ["Ionized calcium", "1.12–1.32 mmol/L", "0.88 mmol/L (C)", "1.06 mmol/L (L)"],
      ["Magnesium", "1.7–2.2 mg/dL", "1.2 mg/dL (L)", "1.8 mg/dL"],
      ["ALT / Total bilirubin", "7–55 U/L / 0.1–1.2 mg/dL", "220 U/L (H) / 2.8 mg/dL (H) [biliary pattern]", "205 U/L (H) / 2.4 mg/dL (H)"],
      ["WBC / Hematocrit", "4.5–11 x10^3/mm3 / 36–46%", "17.6 (H) / 49% (H) [hemoconcentration]", "14.2 (H) / 40%"],
      ["BUN / Glucose", "7–20 mg/dL / 70–99 mg/dL", "32 mg/dL (H) / 214 mg/dL (H)", "20 mg/dL / 168 mg/dL (H)"],
      ["Triglycerides", "< 150 mg/dL", "188 mg/dL (H) [not the cause]", "Not repeated"],
    ],
    labsAndDiagnostics: [
      "Diagnosis requires 2 of 3 (Revised Atlanta): characteristic epigastric pain radiating to the back, lipase or amylase > 3 times the upper limit of normal (lipase 1,840 U/L), and characteristic imaging; lipase is more specific, but its level does not predict severity and should not be trended daily",
      "Gallstone pancreatitis is the leading cause (35–40%), followed by alcohol; ALT > 150 U/L (about 3 times normal) with bilirubin 2.8 suggests a biliary cause; right-upper-quadrant ultrasound shows gallstones and common bile duct 8 mm",
      "Severity: BUN 32, hematocrit 49%, SIRS (HR 112, T 38.0, RR 22, WBC 17.6), and glucose 214 predict third-spacing and risk of necrosis; BISAP score of 2 points here (BUN > 25 plus SIRS)",
      "Hypocalcemia from fat saponification: pancreatic lipase releases fatty acids that bind calcium (soap formation), and hypomagnesemia (1.2) impairs PTH release; look for perioral tingling, carpopedal spasm, Chvostek sign (facial twitch on tapping CN VII), Trousseau sign (carpal spasm with BP cuff inflation), laryngospasm and QT prolongation",
      "Corrected calcium = measured Ca + 0.8 x (4.0 - albumin); ionized calcium is the most reliable value; symptoms or QTc > 500 ms warrant IV calcium regardless of the total",
      "Contrast CT or MRI is reserved for diagnostic uncertainty or failure to improve at 72 hours; MRCP detects choledocholithiasis; ERCP within 24 hours only for concurrent cholangitis or persistent biliary obstruction",
    ],
    nursesNote0800:
      "46-year-old female with severe constant epigastric pain 9/10 radiating through to the back, onset 3 hours after a fried dinner, with repeated vomiting. She lies curled on her side and cannot lie flat. Abdomen is distended with epigastric guarding and hypoactive bowel sounds; no Cullen or Grey Turner sign. Skin warm; mucous membranes dry. HR 112/min, BP 104/62 mm Hg, RR 22/min, SpO2 94% on room air, T 38.0 °C. Urine output 35 mL/h. Peripheral IV placed and labs sent. Ultrasound reveals gallstones and a 8 mm common bile duct.",
    hpNote:
      "Acute gallstone pancreatitis, moderately severe: lipase 1,840 U/L, ALT 220 U/L, WBC 17.6, BUN 32, hematocrit 49%, BISAP 2. No cholangitis (no rigors, jaundice moderate). Plan: goal-directed lactated Ringer's, multimodal analgesia, early enteral feeding, no prophylactic antibiotics, and laparoscopic cholecystectomy during this admission once the acute episode resolves; ERCP only if cholangitis or persistent obstruction develops.",
    ordersText:
      "1. Lactated Ringer's 10 mL/kg bolus (920 mL) if hypovolemic, then 1.5 mL/kg/h (about 140 mL/h), titrated to urine output >= 0.5 mL/kg/h and hematocrit/BUN trend; reassess every 6 hours. 2. Hydromorphone 0.5 mg IV q3h PRN (avoid meperidine); acetaminophen 1 g IV q6h scheduled. 3. Ondansetron 4 mg IV q8h PRN nausea (check QTc first). 4. Continuous pulse oximetry and telemetry; strict I&O. 5. Begin low-fat oral diet within 24 hours as pain allows; if not tolerated by 72 hours, enteral nutrition via nasojejunal tube. 6. Calcium and magnesium levels q8h; if symptomatic or ionized Ca < 1.0 mmol/L or QTc > 500: calcium gluconate 2 g IV over 15 minutes with continuous ECG and magnesium sulfate 2 g IV over 1 hour. 7. Monitor blood glucose q6h. 8. No prophylactic antibiotics.",
    nursesNote1015:
      "Client reports numbness and tingling around her mouth and fingers, and her hands have drawn into painful spasm. Chvostek and Trousseau signs positive. HR 124/min, BP 88/50 mm Hg, RR 26/min, SpO2 92% on room air, T 38.3 °C; urine output only 15 mL/h for 2 hours. Telemetry shows sinus tachycardia with QTc 510 ms. Ionized calcium 0.88 mmol/L, total calcium 6.6 mg/dL, magnesium 1.2 mg/dL, hematocrit 49%. She says, 'My lips feel strange and I can hardly open my hands.'",
    progressNote1130:
      "Calcium gluconate 2 g IV was infused over 15 minutes on a pump with continuous ECG, followed by magnesium sulfate 2 g IV; lactated Ringer's 1,000 mL bolus then 140 mL/h. Perioral tingling and carpopedal spasm resolved. Now HR 98/min, BP 110/68 mm Hg, SpO2 96% on 2 L/min, urine output 60 mL/h, hematocrit 40%, ionized calcium 1.06 mmol/L, magnesium 1.8, QTc 452 ms. Pain 4/10. Tolerating sips of clear liquids. Ondansetron was held until QTc normalized. Client asks whether she can go home and eat as before.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify epigastric pain radiating to the back with vomiting, lipase 1,840, ALT 220, gallstones on ultrasound, tachycardia, hypotension, oliguria, hematocrit 49%, perioral tingling, carpopedal spasm, Chvostek and Trousseau signs, ionized Ca 0.88 and QTc 510.",
      analyzeCues:
        "Link fat saponification and hypomagnesemia to hypocalcemia and QT prolongation, and link inflammation-driven third-spacing to hypovolemia, hemoconcentration and oliguria.",
      prioritizeHypotheses:
        "Prioritize symptomatic hypocalcemia with QT prolongation (tetany, laryngospasm, torsades) and hypovolemic hypotension over pain, hyperglycemia or cholangitis.",
      generateSolutions:
        "Administer IV calcium gluconate with ECG monitoring, replace magnesium, resuscitate with goal-directed lactated Ringer's, give IV opioid and acetaminophen analgesia, hold QT-prolonging antiemetics, and plan early oral feeding and cholecystectomy.",
      takeAction:
        "Infuse calcium gluconate over 15 minutes on a pump with telemetry, give magnesium, run LR per protocol, keep airway equipment and suction ready for laryngospasm, and hold ondansetron.",
      evaluateOutcomes:
        "Confirm ionized Ca 1.06, QTc 452, no tetany, BP 110/68, UO 60 mL/h, hematocrit 40%, pain 4/10, and teach low-fat diet, alcohol avoidance and same-admission cholecystectomy.",
    },
    pharmacologyAndAntidotes: [
      "Calcium gluconate 1–2 g (10–20 mL of 10% solution) IV over 10–20 minutes via pump with continuous ECG; preferred over calcium chloride peripherally; stop if bradycardia occurs; never mix with phosphate or bicarbonate (precipitates); extravasation causes tissue necrosis; increases digoxin toxicity risk.",
      "Magnesium sulfate 2 g IV over 1 hour corrects hypomagnesemia, which is required to restore PTH release and correct calcium; monitor deep tendon reflexes, respirations and renal function.",
      "Lactated Ringer's (balanced crystalloid) is preferred over 0.9% NaCl for early resuscitation (WATERFALL trial found aggressive fluids increased fluid overload without benefit): bolus 10 mL/kg if hypovolemic then 1.5 mL/kg/h; reassess every 6 hours; watch for pulmonary edema.",
      "Analgesia: multimodal, with hydromorphone or fentanyl IV (morphine is acceptable; avoid meperidine due to seizure-causing metabolite normeperidine); ondansetron and other antiemetics prolong QT so hold them when QTc > 500 ms until electrolytes correct.",
      "Nutrition: early oral low-fat diet as tolerated within 24 hours (not prolonged NPO); enteral (nasojejunal) preferred over TPN when feeding is needed; no prophylactic antibiotics, and no pancreatic enzyme replacement during the acute phase.",
    ],
    redFlagsAndComplications: [
      "Symptomatic hypocalcemia: laryngospasm, seizures, tetany, torsades de pointes; keep calcium gluconate, suction and airway equipment at the bedside",
      "Hypovolemic shock and AKI from third-spacing: hypotension, oliguria < 0.5 mL/kg/h, rising BUN and hematocrit",
      "Acute respiratory distress syndrome (24–72 hours after onset), pleural effusion and hypoxemia: monitor SpO2 and respiratory effort",
      "Pancreatic necrosis, infection and abscess (fever after day 7, rising WBC): CT-guided drainage and antibiotics; walled-off necrosis or pseudocyst at 4 weeks",
      "Ascending cholangitis (Charcot triad: fever, jaundice, RUQ pain): urgent ERCP; Cullen (periumbilical) and Grey Turner (flank) signs indicate hemorrhagic pancreatitis",
    ],
    q1Recognize: {
      abnormalCues: [
        "Severe epigastric pain radiating to the back with repeated vomiting and lipase 1,840 U/L",
        "Perioral tingling and carpopedal spasm with positive Chvostek and Trousseau signs",
        "Ionized calcium 0.88 mmol/L, magnesium 1.2 mg/dL and QTc 510 ms",
        "BP 88/50 mm Hg, HR 124/min, urine output 15 mL/h and hematocrit 49%",
      ],
      normalCues: [
        "Serum triglycerides 188 mg/dL (far below the 1,000 mg/dL needed to cause pancreatitis)",
        "No Cullen or Grey Turner sign on abdominal inspection",
      ],
    },
    q2Analyze: {
      col1Label: "Pancreatic autodigestion and inflammation",
      col2Label: "Hypovolemia from third-spacing",
      col3Label: "Hypocalcemia and hypomagnesemia",
      rows: [
        { text: "Lipase 1,840 U/L and amylase 920 U/L with ALT 220 U/L", col: "c1", explanation: "Premature activation of trypsin and lipase inside the gland from a gallstone obstructing the ampulla causes autodigestion; ALT > 150 suggests a biliary cause." },
        { text: "Pain radiating to the back and relieved by leaning forward", col: "c1", explanation: "The retroperitoneal location of the pancreas causes back radiation and pain relief in the curled position." },
        { text: "BP 88/50 mm Hg, urine output 15 mL/h, BUN 32 and hematocrit 49%", col: "c2", explanation: "Inflammatory mediators leak plasma into the retroperitoneum and peritoneal cavity, causing hypovolemia, hemoconcentration and prerenal oliguria." },
        { text: "Perioral tingling, carpopedal spasm and positive Chvostek/Trousseau signs", col: "c3", explanation: "Fatty acids released by lipase bind calcium (saponification) and lower ionized calcium, increasing neuromuscular excitability." },
        { text: "Magnesium 1.2 mg/dL with QTc 510 ms", col: "c3", explanation: "Low magnesium impairs PTH secretion so calcium cannot be corrected, and low calcium and magnesium lengthen repolarization, risking torsades de pointes." },
      ],
    },
    q3Prioritize: {
      topRisk: "symptomatic hypocalcemia with QT prolongation leading to tetany, laryngospasm and torsades de pointes",
      distractorRisks: ["hyperosmolar hyperglycemic crisis", "acute cholangitis with septic shock", "paralytic ileus from opioid analgesia"],
      evidence1: "ionized calcium of 0.88 mmol/L with QTc prolonged to 510 ms",
      distractorEv1: ["lipase of 1,840 U/L", "blood glucose of 214 mg/dL"],
      evidence2: "perioral tingling, carpopedal spasm and positive Chvostek and Trousseau signs",
      distractorEv2: ["temperature of 38.3 °C", "WBC of 17.6 x10^3/mm3"],
    },
    q4Solutions: {
      indicated: [
        "Infuse calcium gluconate 2 g IV over 15 minutes on an infusion pump with continuous ECG monitoring.",
        "Give magnesium sulfate 2 g IV as ordered and resuscitate with lactated Ringer's, titrating to urine output of at least 0.5 mL/kg/h (46 mL/h).",
        "Administer scheduled IV opioid and acetaminophen analgesia, titrating pain to 4/10 or less, and avoid meperidine.",
        "Keep suction, airway equipment and calcium available for laryngospasm and seizure, and start a low-fat oral diet within 24 hours when pain allows.",
      ],
      contraindicated: [
        "Administer ondansetron 8 mg IV push for nausea while QTc is 510 ms.",
        "Reduce IV fluids to a keep-vein-open rate to prevent fluid overload.",
      ],
    },
    q5Bowtie: {
      condition: "Acute gallstone pancreatitis complicated by hypocalcemia and hypovolemia",
      distractorConditions: ["Uncomplicated acute cholecystitis", "Perforated peptic ulcer", "Acute mesenteric ischemia"],
      actions: [
        "Administer calcium gluconate IV on a pump with continuous ECG and replace magnesium",
        "Resuscitate with goal-directed lactated Ringer's and treat pain with IV opioids, then begin early oral feeding when tolerated",
      ],
      distractorActions: [
        "Give ondansetron 8 mg IV push for nausea",
        "Restrict IV fluids to a keep-vein-open rate",
        "Start prophylactic IV antibiotics and keep the client strictly NPO for 7 days",
      ],
      parameters: [
        "Ionized calcium and magnesium with continuous ECG QTc and Chvostek/Trousseau signs",
        "Urine output, MAP, hematocrit/BUN and pain score",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Hemoglobin A1c",
        "Serum uric acid",
      ],
    },
    q6Evaluate: {
      effective: [
        "Ionized calcium rose from 0.88 to 1.06 mmol/L with QTc falling from 510 to 452 ms and no carpopedal spasm",
        "BP 110/68 mm Hg, urine output 60 mL/h and hematocrit 40% show resuscitation success",
        "Pain decreased from 9/10 to 4/10 and the client tolerates clear liquids",
      ],
      ineffective: [
        "Total calcium 7.8 mg/dL and ionized calcium 1.06 mmol/L are still low and require rechecks every 6 hours and further replacement",
        "Gallstones with a dilated common bile duct (8 mm) and ALT 205 U/L require MRCP and same-admission cholecystectomy teaching to prevent recurrence",
      ],
      unrelated: "Client has a documented sulfonamide antibiotic allergy",
    },
  },
  /* ================================================================== */
  /* 38. BOWEL OBSTRUCTION                                              */
  /* ================================================================== */
  {
    no: 38,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Physiological Adaptation",
    topic: "Bowel Obstruction",
    title: "Case 38: Bowel Obstruction — Adhesive Small Bowel Obstruction Progressing to Strangulation",
    difficulty: "advanced",
    summary:
      "A 71-year-old man with a prior colectomy presents with crampy abdominal pain, bilious vomiting and obstipation from an adhesive small bowel obstruction; NG decompression and potassium replacement are started, but sudden constant pain, rebound tenderness, fever, lactate 4.6 and hypotension signal strangulation requiring emergent laparotomy.",
    patient: {
      name: "Walter Nakamura",
      age: "71 years",
      gender: "Male",
      setting: "Emergency Department to Surgical Unit",
      chiefComplaint: "36 hours of crampy abdominal pain, repeated bilious vomiting, and no stool or gas",
      history: "Open sigmoid colectomy for diverticulitis 6 years ago, hypertension, chronic atrial fibrillation, CKD stage 3a (baseline creatinine 1.3 mg/dL)",
      meds: ["Apixaban 5 mg PO BID (last dose yesterday at 0700)", "Metoprolol succinate 50 mg PO daily", "Lisinopril 20 mg PO daily"],
      allergies: "Penicillin (maculopapular rash)",
      vitals: { Temperature: "37.4 °C (99.3 °F)", "Heart rate": "102/min, irregularly irregular", "Respiratory rate": "20/min", "Blood pressure": "138/84 mm Hg", SpO2: "96% on room air", Weight: "76 kg" },
    },
    vitalsTrend: [
      ["Heart rate", "102/min (AF)", "128/min (AF with rapid response)", "104/min (AF)"],
      ["Blood pressure", "138/84 mm Hg", "92/54 mm Hg", "108/66 mm Hg"],
      ["Temperature", "37.4 °C (99.3 °F)", "38.5 °C (101.3 °F)", "38.1 °C (100.6 °F)"],
      ["Pain character (0–10)", "7/10 crampy, comes in waves every 5 minutes", "10/10 constant, severe, localized to the RLQ", "6/10 after IV analgesia"],
      ["NG output (cumulative)", "400 mL bilious", "1,400 mL bilious, dark", "1,500 mL"],
      ["Urine output (hourly)", "30 mL/hr", "12 mL/hr", "42 mL/hr"],
    ],
    labRows: [
      ["WBC", "4.5–11.0 x10^3/mm3", "19.8 (H) [baseline 11.8]", "14.6 (H)"],
      ["Serum lactate", "0.5–2.0 mmol/L", "4.6 mmol/L (C) [baseline 1.9]", "2.9 mmol/L (H)"],
      ["Potassium", "3.5–5.0 mEq/L", "3.1 mEq/L (L)", "3.9 mEq/L"],
      ["Chloride", "98–107 mEq/L", "91 mEq/L (L)", "98 mEq/L"],
      ["Bicarbonate", "22–29 mEq/L", "20 mEq/L (L) [baseline 32 (H) metabolic alkalosis; now lactic acidosis]", "24 mEq/L"],
      ["BUN / Creatinine", "7–20 mg/dL / 0.7–1.3 mg/dL", "42 (H) / 1.7 (H) [baseline 1.3]", "31 (H) / 1.4 (H)"],
      ["Hematocrit", "40–52%", "54% (H) [hemoconcentration]", "45%"],
      ["CT abdomen/pelvis (IV contrast, repeat 1040)", "No obstruction", "Small bowel dilated to 4.5 cm with RLQ transition point, closed-loop segment with mesenteric swirl, thickened bowel wall with poor enhancement and small free fluid (C)", "Preoperative; no further imaging"],
    ],
    labsAndDiagnostics: [
      "Mechanical small bowel obstruction (SBO) is most commonly caused by postoperative adhesions (60–75%), then hernias and tumors; large bowel obstruction is usually from colon cancer, volvulus or stricture; paralytic ileus is functional (no transition point)",
      "Classic findings: colicky pain, bilious/feculent vomiting, abdominal distension, obstipation (no stool or gas) and high-pitched tinkling bowel sounds with rushes early, followed by diminished or absent bowel sounds when bowel fails",
      "Upright abdominal film shows dilated small bowel loops (> 3 cm) with air-fluid levels and a paucity of colonic gas; CT with IV contrast is the test of choice and identifies the transition point, closed-loop obstruction, bowel-wall enhancement and free fluid",
      "Strangulation (ischemia) warning signs: constant rather than colicky pain, fever, tachycardia, rebound tenderness or rigidity, leukocytosis, lactate > 2 mmol/L and bowel-wall thickening/poor enhancement; a closed-loop obstruction and mesenteric swirl require emergent surgery",
      "Vomiting and NG suction cause hypochloremic, hypokalemic metabolic alkalosis (HCO3 32, Cl 91, K 3.1); development of lactic acidosis (HCO3 20, lactate 4.6) signals bowel ischemia and sepsis",
    ],
    nursesNote0800:
      "71-year-old male with crampy mid-abdominal pain 7/10 in waves every 5 minutes, bilious vomiting x6 and no stool or flatus for 36 hours. Abdomen is moderately distended with a well-healed midline scar; high-pitched tinkling bowel sounds with rushes; mildly tender without rebound or guarding. Mucous membranes dry. Irregularly irregular pulse. HR 102/min, BP 138/84 mm Hg, RR 20/min, T 37.4 °C, SpO2 96%. WBC 11.8, lactate 1.9 mmol/L, K 3.4. Peripheral IV in place; urine output 30 mL/h. Abdominal CT at 0900 shows a small bowel obstruction with a transition point in the RLQ, no closed loop, no free air.",
    hpNote:
      "Adhesive small bowel obstruction in a client with prior abdominal surgery, complicated by volume depletion, hypokalemia and hypochloremic metabolic alkalosis. Hemodynamically stable at presentation with no peritonitis. Plan: NPO, NG tube to low intermittent suction, balanced IV fluids with potassium replacement, hold apixaban and antihypertensives, serial abdominal exams q4h by the surgical team, and trial of non-operative management for up to 48-72 hours. Immediate surgery if peritonitis, fever, rising lactate or hemodynamic instability develops.",
    ordersText:
      "1. NPO; NG tube to low intermittent suction; measure and record output q1h; irrigate with 30 mL normal saline only if ordered. 2. Lactated Ringer's at 125 mL/h with potassium chloride 10 mEq/h IV via pump (maximum 10 mEq/h peripheral) on continuous cardiac monitoring. 3. Hold apixaban, metoprolol and lisinopril. 4. Hydromorphone 0.5 mg IV q3h PRN pain; ondansetron 4 mg IV q8h PRN. 5. Abdominal exam q4h; notify surgery for fever > 38.3 °C, constant pain, rigidity, rebound, HR > 120 or SBP < 100. 6. If deterioration: STAT surgical consult, blood cultures, lactate, ceftriaxone 2 g IV plus metronidazole 500 mg IV (cephalosporin chosen for penicillin rash), 1,000 mL LR bolus with reassessment, type and screen, and consent for exploratory laparotomy. 7. No laxatives, enemas, prokinetics or oral intake.",
    nursesNote1015:
      "Pain has abruptly changed from cramping to constant and severe 10/10 localized to the RLQ. Abdomen is now rigid with rebound tenderness and voluntary guarding; bowel sounds absent. HR 128/min (AF), BP 92/54 mm Hg, T 38.5 °C, RR 24/min. Skin cool and mottled. NG output 1,400 mL dark bilious. Urine output 12 mL/h. Lactate 4.6, WBC 19.8, K 3.1, creatinine 1.7. Surgeon notified and at the bedside.",
    progressNote1130:
      "Blood cultures drawn, then ceftriaxone and metronidazole infused; LR 1,000 mL bolus and potassium chloride 10 mEq/h x 2 given. Repeat CT 1040 confirms closed-loop obstruction with ischemic-appearing bowel wall. Surgeon obtained informed consent for emergent exploratory laparotomy with possible small bowel resection. Now HR 104/min (AF), BP 108/66 mm Hg, T 38.1 °C, urine output 42 mL/h, lactate 2.9, K 3.9, pain 6/10 after IV hydromorphone. NG remains to low intermittent suction. Client is NPO, apixaban last taken more than 24 hours ago, and he is being transported to the operating room.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify obstipation, bilious vomiting, distension, the abrupt change from colicky to constant 10/10 pain, rigid abdomen with rebound, absent bowel sounds, T 38.5, HR 128, BP 92/54, lactate 4.6, WBC 19.8, K 3.1, HCO3 20 and closed-loop transition point on CT.",
      analyzeCues:
        "Differentiate simple obstruction (colicky pain, tinkling sounds, metabolic alkalosis) from strangulation (constant pain, peritoneal signs, lactic acidosis, leukocytosis) and link NG losses to hypokalemia and hypochloremia.",
      prioritizeHypotheses:
        "Prioritize bowel ischemia, perforation and septic shock over dehydration, hypokalemia or atrial fibrillation rate control.",
      generateSolutions:
        "Notify surgery for emergent laparotomy, maintain NG decompression, resuscitate with LR and potassium replacement, give broad-spectrum antibiotics after cultures, treat pain, hold anticoagulant, and keep the client NPO.",
      takeAction:
        "Escalate immediately using SBAR, prepare consent, type and screen and NPO status, run LR and potassium via pump on telemetry, and administer ceftriaxone plus metronidazole after blood cultures.",
      evaluateOutcomes:
        "Confirm HR 104, BP 108/66, lactate 2.9, K 3.9, urine output 42 mL/h and reduced pain, while recognizing that rigid abdomen and fever demand definitive surgical source control.",
    },
    pharmacologyAndAntidotes: [
      "Potassium chloride IV: never IV push; maximum 10 mEq/h peripherally (20 mEq/h only via central line with continuous ECG monitoring); verify urine output and creatinine (CKD) before infusion; use a pump and watch for peaked T waves and vein irritation.",
      "Ceftriaxone 2 g IV plus metronidazole 500 mg IV covers enteric Gram-negatives and anaerobes in intra-abdominal infection; with a non-severe penicillin rash, cross-reactivity to third-generation cephalosporins is below 2%, so verify the reaction history; give within 1 hour of recognition of sepsis after cultures.",
      "Apixaban (factor Xa inhibitor): hold for surgery (last dose over 24 hours ago with creatinine 1.7 raises concern; ask surgeon/anesthesia about timing); andexanet alfa or 4-factor PCC are reversal options if emergent surgery is needed within the clearance window.",
      "Analgesia: titrated IV opioids do not mask peritonitis and are appropriate; avoid NSAIDs (CKD, bleeding); avoid prokinetics such as metoclopramide in complete mechanical obstruction (can cause perforation); never give laxatives, enemas or oral contrast in suspected strangulation or complete obstruction.",
      "NG tube care: confirm placement per policy, low intermittent suction (about 80-120 mm Hg), irrigate only with normal saline (water worsens hyponatremia), provide nares and mouth care, document output color/amount; stop-gap fluid replacement of NG output is milliliter-for-milliliter with an isotonic fluid.",
    ],
    redFlagsAndComplications: [
      "Strangulation/ischemia: constant pain out of proportion to exam, fever, tachycardia, peritoneal signs, rising lactate; surgical emergency and cannot be managed with decompression alone",
      "Perforation and septic shock: free air on imaging, rigid abdomen, hypotension and oliguria; give sepsis bundle and prepare for the operating room",
      "Aspiration of vomitus: keep HOB at 30 degrees, NG on suction and monitor respiratory status",
      "Severe electrolyte derangement (K 3.1 with AF): predisposes to arrhythmia; continuous ECG and replacement per pump protocol",
      "Prerenal AKI and abdominal compartment syndrome: monitor hourly urine output, creatinine and bladder pressure if massive distension",
    ],
    q1Recognize: {
      abnormalCues: [
        "Abrupt change from colicky pain to constant 10/10 RLQ pain with a rigid abdomen, rebound tenderness and absent bowel sounds",
        "Temperature 38.5 °C, HR 128/min, BP 92/54 mm Hg and urine output 12 mL/h",
        "Lactate 4.6 mmol/L, WBC 19.8 x10^3/mm3 and bicarbonate falling to 20 mEq/L",
        "Potassium 3.1 mEq/L, chloride 91 mEq/L and NG output of 1,400 mL dark bilious fluid",
      ],
      normalCues: [
        "Well-healed midline surgical scar consistent with the history of prior colectomy",
        "Oxygen saturation 96% on room air",
      ],
    },
    q2Analyze: {
      col1Label: "Simple mechanical obstruction and fluid/electrolyte loss",
      col2Label: "Strangulation, ischemia and sepsis",
      col3Label: "Patient-specific risk factors",
      rows: [
        { text: "Colicky pain with tinkling bowel sounds, bilious vomiting and obstipation", col: "c1", explanation: "Peristalsis works against a fixed obstruction, producing waves of pain, high-pitched sounds and proximal vomiting." },
        { text: "K 3.1 mEq/L, Cl 91 mEq/L and baseline HCO3 32 mEq/L", col: "c1", explanation: "Loss of gastric HCl and potassium through vomiting and NG suction causes hypochloremic, hypokalemic metabolic alkalosis." },
        { text: "Constant 10/10 pain with rigid abdomen, rebound tenderness and absent bowel sounds", col: "c2", explanation: "Transmural ischemia irritates the parietal peritoneum; absent sounds indicate bowel failure rather than relief." },
        { text: "Lactate 4.6 mmol/L, WBC 19.8, T 38.5 and HCO3 20 mEq/L", col: "c2", explanation: "Anaerobic metabolism from ischemic bowel produces lactic acid and bacterial translocation triggers systemic inflammation." },
        { text: "Prior open colectomy and apixaban therapy with CKD 3a", col: "c3", explanation: "Prior abdominal surgery creates adhesions, anticoagulation complicates surgery, and CKD raises vulnerability to contrast and hypovolemia-induced AKI." },
      ],
    },
    q3Prioritize: {
      topRisk: "bowel strangulation progressing to perforation and septic shock",
      distractorRisks: ["uncomplicated partial obstruction resolving with decompression", "hypokalemia-induced paralytic ileus as the primary threat", "prerenal azotemia alone from dehydration"],
      evidence1: "constant severe pain with a rigid abdomen, rebound tenderness, absent bowel sounds and temperature 38.5 °C",
      distractorEv1: ["NG output of 1,400 mL", "potassium of 3.1 mEq/L"],
      evidence2: "lactate 4.6 mmol/L, WBC 19.8 x10^3/mm3, BP 92/54 mm Hg and HR 128/min",
      distractorEv2: ["chloride of 91 mEq/L", "hematocrit of 54%"],
    },
    q4Solutions: {
      indicated: [
        "Notify the surgeon immediately and prepare for emergent exploratory laparotomy (NPO, consent, type and screen, hold apixaban).",
        "Maintain NG tube decompression to low intermittent suction and record output hourly.",
        "Run lactated Ringer's and potassium chloride (no more than 10 mEq/h peripherally) via pump with continuous cardiac monitoring and hourly urine output.",
        "Draw blood cultures and administer IV ceftriaxone plus metronidazole within the first hour after verifying the penicillin reaction history.",
      ],
      contraindicated: [
        "Administer metoclopramide 10 mg IV to restore gut motility.",
        "Administer a tap-water enema or oral laxative to relieve the obstruction.",
      ],
    },
    q5Bowtie: {
      condition: "Small bowel obstruction with strangulation (ischemic bowel) and early sepsis",
      distractorConditions: ["Paralytic ileus", "Acute pancreatitis", "Gastroenteritis with dehydration"],
      actions: [
        "Keep NPO with NG low intermittent suction, give balanced IV fluids with potassium replacement and broad-spectrum IV antibiotics",
        "Notify the surgeon immediately and prepare for emergent exploratory laparotomy",
      ],
      distractorActions: [
        "Give metoclopramide 10 mg IV to restore motility",
        "Administer a soapsuds enema",
        "Clamp the NG tube and offer clear liquids",
      ],
      parameters: [
        "Abdominal exam (rigidity, rebound, distension), pain character and NG output",
        "Lactate, WBC, serum potassium, BP/HR and urine output",
      ],
      distractorParameters: [
        "Fasting lipid panel",
        "Hemoglobin A1c",
        "Serum prostate-specific antigen",
      ],
    },
    q6Evaluate: {
      effective: [
        "Lactate decreased from 4.6 to 2.9 mmol/L and blood pressure improved to 108/66 mm Hg with HR 104/min",
        "Potassium corrected from 3.1 to 3.9 mEq/L and urine output rose from 12 to 42 mL/h",
        "Pain reduced to 6/10 with NG tube decompression maintained and the client prepared for surgery",
      ],
      ineffective: [
        "Temperature 38.1 °C and WBC 14.6 persist, indicating ongoing intra-abdominal infection that needs surgical source control",
        "CT-confirmed closed-loop ischemic bowel with rigid abdomen means non-operative management has failed",
      ],
      unrelated: "Client has a past medical history of hypertension",
    },
  },
  /* ================================================================== */
  /* 39. CROHN DISEASE                                                  */
  /* ================================================================== */
  {
    no: 39,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Physiological Adaptation",
    topic: "Crohn Disease",
    title: "Case 39: Crohn Disease — Severe Flare with Intra-abdominal Abscess and Sepsis on Anti-TNF Therapy",
    difficulty: "advanced",
    summary:
      "A 27-year-old woman with ileocolonic Crohn disease on infliximab and azathioprine is admitted with a severe flare, malnutrition and hypokalemia; she develops fever, hypotension and a tender RLQ mass from an ileal abscess, requiring sepsis resuscitation, antibiotics, percutaneous drainage and holding of immunosuppressants.",
    patient: {
      name: "Imani Brooks",
      age: "27 years",
      gender: "Female",
      setting: "Gastroenterology / Medical Unit",
      chiefComplaint: "One month of 8–10 watery stools per day with nocturnal stools, RLQ cramping, 7 kg weight loss and perianal drainage",
      history: "Ileocolonic Crohn disease diagnosed at 19 with prior ileocecal resection at 23; perianal fistula with a seton in place; current smoker (1 pack/day); last infliximab dose 7 weeks ago",
      meds: ["Infliximab 10 mg/kg IV every 8 weeks (last dose 7 weeks ago)", "Azathioprine 100 mg PO daily", "Vitamin B12 1,000 mcg IM monthly", "Ferrous sulfate 325 mg PO daily (poorly tolerated)"],
      allergies: "Sulfonamides (rash)",
      vitals: { Temperature: "37.9 °C (100.2 °F)", "Heart rate": "106/min", "Respiratory rate": "20/min", "Blood pressure": "100/62 mm Hg", SpO2: "98% on room air", Weight: "49 kg" },
    },
    vitalsTrend: [
      ["Heart rate", "106/min", "128/min", "102/min"],
      ["Blood pressure", "100/62 mm Hg (MAP 75)", "88/50 mm Hg (MAP 63)", "106/64 mm Hg (MAP 78)"],
      ["Temperature", "37.9 °C (100.2 °F)", "39.2 °C (102.6 °F)", "38.2 °C (100.8 °F)"],
      ["Respiratory rate", "20/min", "26/min", "20/min"],
      ["Pain (0–10)", "6/10 diffuse cramping", "9/10 sharp RLQ with guarding", "5/10 after drainage and IV analgesia"],
      ["Urine output (hourly)", "40 mL/hr", "18 mL/hr", "50 mL/hr"],
    ],
    labRows: [
      ["C-reactive protein", "< 5 mg/L", "168 mg/L (H)", "142 mg/L (H)"],
      ["WBC", "4.5–11.0 x10^3/mm3", "17.9 (H) with 12% bands", "14.0 (H)"],
      ["Hemoglobin", "12.0–16.0 g/dL", "9.1 g/dL (L)", "9.0 g/dL (L)"],
      ["Albumin", "3.5–5.0 g/dL", "2.4 g/dL (L)", "2.3 g/dL (L)"],
      ["Potassium / Magnesium", "3.5–5.0 mEq/L / 1.7–2.2 mg/dL", "3.0 mEq/L (L) / 1.4 mg/dL (L)", "3.8 mEq/L / 1.8 mg/dL"],
      ["Lactate", "0.5–2.0 mmol/L", "3.6 mmol/L (H)", "2.0 mmol/L"],
      ["Fecal calprotectin", "< 50 mcg/g", "1,420 mcg/g (H)", "Not repeated"],
      ["Vitamin B12", "200–900 pg/mL", "188 pg/mL (L) [ileal disease and resection]", "Not repeated"],
      ["CT enterography (stat, 1040)", "No inflammation", "25 cm terminal ileitis with string sign, enteroenteric fistula and 5.2 cm RLQ abscess (C)", "CT-guided percutaneous drain placed: 60 mL purulent fluid"],
    ],
    labsAndDiagnostics: [
      "Crohn disease is a transmural, skip-lesion, cobblestoned inflammation that can affect any segment from mouth to anus (terminal ileum most common); ulcerative colitis, by contrast, is mucosal and continuous from the rectum; transmural disease explains strictures, fistulas and abscesses",
      "Fecal calprotectin (1,420 mcg/g, normal < 50; > 250 suggests active inflammation) and CRP 168 mg/L confirm a severe flare; always send stool studies, including Clostridioides difficile PCR, to exclude superimposed infection before escalating immunosuppression",
      "Nutritional deficits: terminal ileal disease or resection impairs vitamin B12 and bile-acid absorption (B12 188); albumin 2.4, anemia 9.1 (iron deficiency plus chronic inflammation), hypokalemia 3.0 and hypomagnesemia 1.4 from diarrhea",
      "CT or MR enterography is the study of choice to detect strictures, fistulas and abscesses; colonoscopy is avoided in a severe flare with suspected abscess or perforation because of the risk of perforation",
      "Intra-abdominal abscess in an immunosuppressed Crohn patient presents with fever, localized pain, a tender mass and leukocytosis with bandemia; anti-TNF therapy and azathioprine mask early signs, so sepsis can progress quickly (lactate 3.6, MAP 63)",
      "Before anti-TNF therapy: screen for latent tuberculosis (IGRA), hepatitis B and C and HIV; avoid live vaccines during therapy; skin and lymphoma surveillance matter for long-term thiopurine and biologic use",
    ],
    nursesNote0800:
      "27-year-old female admitted with a severe flare of Crohn disease: 8–10 watery stools daily including nocturnal stools, diffuse cramping 6/10, 7 kg weight loss in 6 weeks, and drainage from the perianal fistula with a seton. Cachectic, pale, dry mucous membranes and poor skin turgor. Abdomen is soft with RLQ tenderness without guarding. HR 106/min, BP 100/62 mm Hg, T 37.9 °C, RR 20/min, SpO2 98%. Stool for C. difficile and cultures sent. K 3.4 on arrival, albumin 2.5. Peripheral IV placed.",
    hpNote:
      "Severe ileocolonic Crohn disease flare on infliximab and azathioprine with weight loss, anemia and electrolyte depletion. Systemic corticosteroids are being deferred until infection, abscess and C. difficile are excluded (CT enterography ordered, stool studies pending). Plan: IV fluids with potassium and magnesium replacement, bowel rest with nutritional assessment, GI and colorectal surgery consultation, and consider switching to an alternative biologic such as ustekinumab or risankizumab if infliximab failure is confirmed.",
    ordersText:
      "1. NPO with sips; lactated Ringer's at 125 mL/h with potassium chloride 10 mEq/h IV x 4 doses (pump, telemetry) and magnesium sulfate 2 g IV. 2. CT enterography, C. difficile PCR, stool culture, CBC, CMP, CRP, lactate. 3. Hold systemic corticosteroids until abscess and infection are excluded. 4. If sepsis criteria develop: two sets of blood cultures, then piperacillin-tazobactam 4.5 g IV q6h, lactated Ringer's 30 mL/kg (1,500 mL) over 30 minutes, norepinephrine for MAP < 65 after fluids, IR/surgery consult for drainage. 5. Hold infliximab and azathioprine during active infection. 6. Acetaminophen 1 g IV q6h; hydromorphone 0.25 mg IV q3h PRN; no NSAIDs, loperamide, diphenoxylate-atropine or other antimotility agents. 7. Nutrition consult; strict I&O, daily weights, perianal skin care.",
    nursesNote1015:
      "Client now has sharp severe RLQ pain 9/10 with guarding and a palpable tender mass. T 39.2 °C, HR 128/min, BP 88/50 mm Hg (MAP 63), RR 26/min, SpO2 96%. Skin hot and flushed, urine output 18 mL/h. Lactate 3.6, WBC 17.9 with 12% bands, K 3.0, Mg 1.4. She states, 'It feels like something is tearing in my belly.' Rapid response and surgeon notified.",
    progressNote1130:
      "Blood cultures x2 drawn, piperacillin-tazobactam 4.5 g IV given within 45 minutes, and lactated Ringer's 1,500 mL given; infliximab and azathioprine held. Stat CT enterography shows terminal ileitis with an enteroenteric fistula and a 5.2 cm RLQ abscess; interventional radiology placed a percutaneous drain with 60 mL of purulent fluid. Now HR 102/min, BP 106/64 mm Hg (MAP 78), T 38.2 °C, lactate 2.0, K 3.8, Mg 1.8, urine output 50 mL/h, pain 5/10. Client asks if she can eat and whether she must stop smoking.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify T 39.2, HR 128, BP 88/50 (MAP 63), lactate 3.6, WBC 17.9 with bands, sharp RLQ pain with guarding and a tender mass, urine output 18 mL/h, K 3.0, Mg 1.4, albumin 2.4 and CRP 168 in a client on infliximab and azathioprine.",
      analyzeCues:
        "Recognize that transmural Crohn inflammation forms fistulas and abscesses, that immunosuppression increases sepsis risk and blunts early signs, and that chronic diarrhea causes electrolyte and nutritional depletion.",
      prioritizeHypotheses:
        "Prioritize sepsis from an intra-abdominal abscess over dehydration, anemia, or a simple disease flare.",
      generateSolutions:
        "Draw blood cultures, give broad-spectrum antibiotics within an hour, resuscitate with 30 mL/kg lactated Ringer's, arrange percutaneous drainage, hold immunosuppressants, replace K and Mg, and avoid antimotility drugs and NSAIDs.",
      takeAction:
        "Activate the sepsis bundle, hold infliximab and azathioprine, run potassium via pump on telemetry, prepare for CT-guided drainage and keep NPO.",
      evaluateOutcomes:
        "Confirm MAP 78, T 38.2, lactate 2.0, K 3.8, UO 50 mL/h and drain output with purulent fluid, and plan nutrition support, smoking cessation and biologic reassessment.",
    },
    pharmacologyAndAntidotes: [
      "Infliximab (anti-TNF-alpha monoclonal antibody): infusion reactions, serious infections (TB reactivation, hepatitis B), demyelination and lymphoma; always hold during active serious infection or sepsis; monitor trough levels and antibodies when response is lost; do not give live vaccines.",
      "Azathioprine: a thiopurine that suppresses lymphocyte proliferation; causes leukopenia, hepatotoxicity and pancreatitis; check TPMT/NUDT15 before use and monitor CBC and liver tests; hold during infection.",
      "Corticosteroids (methylprednisolone 40–60 mg IV daily or prednisone 40 mg PO) induce remission in moderate-to-severe flares but should not start until abscess/infection is excluded; they are not maintenance therapy; monitor glucose, mood, and bone density.",
      "Piperacillin-tazobactam 4.5 g IV q6h (or ciprofloxacin plus metronidazole) treats intra-abdominal infection; the client has a sulfonamide allergy only, so a beta-lactam is permitted; give after blood cultures but never delay beyond 1 hour in sepsis.",
      "Avoid antimotility drugs (loperamide, diphenoxylate-atropine, opioids) and NSAIDs in a severe flare because they risk toxic megacolon and worsen inflammation; avoid sulfasalazine (sulfa allergy); other advanced therapies include vedolizumab, ustekinumab and risankizumab; enteral nutrition is first-line, with parenteral nutrition reserved for obstruction, fistula or failure of enteral feeding.",
    ],
    redFlagsAndComplications: [
      "Intra-abdominal or perianal abscess and fistula: fever, localized mass and leukocytosis; requires drainage and antibiotics before escalating immunosuppression",
      "Sepsis and septic shock in immunosuppressed clients: hypotension, lactate > 2 mmol/L, tachypnea and oliguria; initiate the 1-hour bundle",
      "Toxic megacolon and perforation: abdominal distension, absent bowel sounds, fever, tachycardia, and colonic dilation > 6 cm on imaging; avoid colonoscopy, enemas and antimotility drugs",
      "Small bowel obstruction from strictures: crampy pain, vomiting and distension; may need NG decompression or resection",
      "Short bowel syndrome and malnutrition after repeated resections; vitamin B12, iron, vitamin D and bone density monitoring; smoking doubles the risk of relapse and needs cessation counseling",
    ],
    q1Recognize: {
      abnormalCues: [
        "Temperature 39.2 °C, heart rate 128/min and BP 88/50 mm Hg with urine output 18 mL/h",
        "Sharp RLQ pain 9/10 with guarding and a palpable tender mass",
        "Lactate 3.6 mmol/L, WBC 17.9 x10^3/mm3 with 12% bands and CRP 168 mg/L",
        "Potassium 3.0 mEq/L, magnesium 1.4 mg/dL and albumin 2.4 g/dL after weeks of diarrhea",
      ],
      normalCues: [
        "Oxygen saturation 96% to 98% on room air",
        "Perianal seton drainage and prior resection (expected chronic Crohn findings)",
      ],
    },
    q2Analyze: {
      col1Label: "Transmural inflammation and its complications",
      col2Label: "Immunosuppression-related sepsis",
      col3Label: "Malabsorption and nutritional/electrolyte depletion",
      rows: [
        { text: "Terminal ileitis with string sign, enteroenteric fistula and 5.2 cm RLQ abscess on CT", col: "c1", explanation: "Transmural inflammation penetrates the bowel wall forming fistulas and abscesses, unlike mucosal ulcerative colitis." },
        { text: "Fecal calprotectin 1,420 mcg/g and CRP 168 mg/L", col: "c1", explanation: "Neutrophil-derived markers reflect intestinal mucosal inflammation and flare severity." },
        { text: "T 39.2 °C, MAP 63, lactate 3.6 and WBC with 12% bands despite infliximab/azathioprine", col: "c2", explanation: "Anti-TNF and thiopurines impair host defenses so abscess infection can progress to sepsis rapidly and early signs may be blunted." },
        { text: "Potassium 3.0 mEq/L and magnesium 1.4 mg/dL", col: "c3", explanation: "Chronic diarrhea, poor intake and ileal dysfunction deplete electrolytes, raising the risk of arrhythmia." },
        { text: "Vitamin B12 188 pg/mL, hemoglobin 9.1 g/dL and albumin 2.4 g/dL", col: "c3", explanation: "Terminal ileal disease and resection impair B12 absorption, and chronic inflammation, blood loss and protein loss cause anemia and hypoalbuminemia." },
      ],
    },
    q3Prioritize: {
      topRisk: "septic shock from an intra-abdominal abscess in an immunosuppressed client",
      distractorRisks: ["iron-deficiency anemia causing heart failure", "infliximab infusion-related anaphylaxis", "simple dehydration from diarrhea alone"],
      evidence1: "temperature 39.2 °C, HR 128/min, BP 88/50 mm Hg (MAP 63) and lactate 3.6 mmol/L",
      distractorEv1: ["hemoglobin of 9.1 g/dL", "fecal calprotectin of 1,420 mcg/g"],
      evidence2: "tender RLQ mass with guarding and 9/10 pain while on infliximab and azathioprine",
      distractorEv2: ["perianal seton drainage", "7 kg weight loss"],
    },
    q4Solutions: {
      indicated: [
        "Draw two sets of blood cultures and give IV piperacillin-tazobactam within 1 hour, with 30 mL/kg lactated Ringer's resuscitation.",
        "Hold the infliximab and azathioprine doses and notify the provider of active infection.",
        "Keep the client NPO and replace potassium (no more than 10 mEq/h via pump) and magnesium with telemetry.",
        "Prepare for CT-guided percutaneous abscess drainage and surgical consultation.",
      ],
      contraindicated: [
        "Administer loperamide 4 mg PO for stool frequency.",
        "Prepare the client for urgent colonoscopy with a polyethylene glycol bowel preparation.",
      ],
    },
    q5Bowtie: {
      condition: "Crohn disease flare complicated by intra-abdominal abscess and sepsis",
      distractorConditions: ["Ulcerative colitis with toxic megacolon", "Acute uncomplicated appendicitis", "Irritable bowel syndrome flare"],
      actions: [
        "Draw blood cultures, give broad-spectrum IV antibiotics and 30 mL/kg lactated Ringer's, and prepare for percutaneous abscess drainage",
        "Hold infliximab and azathioprine, keep NPO and replace potassium and magnesium on cardiac monitoring",
      ],
      distractorActions: [
        "Give loperamide and diphenoxylate-atropine for diarrhea",
        "Administer ibuprofen 600 mg PO for pain",
        "Give the next infliximab dose and high-dose steroids immediately",
      ],
      parameters: [
        "Temperature, HR, BP/MAP, lactate and urine output",
        "Abdominal pain, drain output character, serum potassium/magnesium and ECG",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Hemoglobin A1c",
        "Serum uric acid",
      ],
    },
    q6Evaluate: {
      effective: [
        "MAP increased from 63 to 78 mm Hg and temperature fell from 39.2 to 38.2 °C",
        "Lactate decreased from 3.6 to 2.0 mmol/L and urine output improved from 18 to 50 mL/h",
        "Potassium rose from 3.0 to 3.8 mEq/L and the percutaneous drain returned 60 mL of purulent fluid",
      ],
      ineffective: [
        "WBC 14.0 with continued fever requires ongoing IV antibiotics and drain output monitoring",
        "Albumin 2.3 g/dL with a 7 kg weight loss and ongoing smoking require a nutrition support plan and cessation counseling",
      ],
      unrelated: "Client has a documented sulfonamide allergy",
    },
  },
];
