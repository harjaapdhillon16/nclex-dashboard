import type { SeedConditionGuide } from "./conditions-103-a";

/**
 * High-yield NCLEX-RN clinical condition study guides (#92 through #103)
 * mapped to the official 103 Conditions & Topics blueprint.
 */
export const CONDITIONS_103_D: SeedConditionGuide[] = [
  {
    no: 92,
    exam: "nclex-rn",
    condition: "Transfusion-Associated Circulatory Overload",
    pdfCategory: "Cardiovascular",
    nclexCategory: "Physiological Adaptation",
    topic: "Cardiovascular",
    title: "Condition #92: Transfusion-Associated Circulatory Overload — Clinical Study & NCLEX Mastery Guide",
    summary:
      "Hydrostatic pulmonary edema caused by infusing blood products faster than the heart can handle, usually within 6 to 12 hours of a transfusion; recognized by dyspnea, hypertension, tachycardia, and a rise in BNP, and treated by stopping the infusion and giving diuretics.",
    readMinutes: 7,
    body: `> **NCLEX High-Yield Pearl:** At the first sign of respiratory distress during a transfusion (new dyspnea, cough, crackles, rising blood pressure), **STOP the transfusion immediately**, keep the vein open with **0.9% normal saline through NEW tubing**, place the client **upright (high Fowler's)** with the legs dependent, give oxygen, and notify the provider. Overload from too much volume (TACO) looks hypertensive and wet; lung injury (TRALI) looks hypotensive and febrile.

### Pathophysiology & Etiology
- **Mechanism:** Rapid or excessive volume of blood product (packed red cells, plasma, platelets) expands intravascular volume beyond what the left ventricle can pump, so hydrostatic pressure in the pulmonary capillaries rises and fluid leaks into the alveoli (cardiogenic pulmonary edema).
- **Timing:** Develops **during or within 6 hours (up to 12 hours)** after the transfusion; it is one of the leading causes of transfusion-related death reported to regulators.
- **Highest-Risk Clients:** Older adults (over 70), infants and small children, heart failure or reduced ejection fraction, chronic kidney disease or anuria, severe chronic anemia (already volume-expanded), positive fluid balance, hypoalbuminemia, and anyone receiving concurrent IV fluids.
- **Contributors:** Rapid rate, large volume (multiple units back to back), failure to count blood volume as part of the total intake, and plasma products that carry a lot of volume per unit.

### Clinical Presentation & Assessment Cues
- **Respiratory:** Acute dyspnea, orthopnea, cough (often with pink frothy sputum), bilateral crackles, wheezing, SpO2 dropping below 90%.
- **Cardiovascular:** **Hypertension** (a classic discriminator), tachycardia, jugular venous distention, S3 gallop, peripheral edema, widened pulse pressure.
- **General:** Anxiety, headache, restlessness; **temperature is usually normal** (fever points toward a febrile reaction or TRALI).
- **Imaging:** Chest X-ray shows bilateral infiltrates, cardiomegaly, vascular congestion, and pleural effusions.

### Diagnostic & Laboratory Hallmarks
| Test / Finding | TACO | TRALI (key mimic) |
| :--- | :--- | :--- |
| **Blood pressure** | Elevated | Low (hypotension) |
| **Temperature** | Normal or mildly raised | Fever common |
| **BNP / NT-proBNP** | Elevated; post-transfusion BNP more than 1.5 times the pre-transfusion value | Normal or only slightly elevated |
| **Jugular veins / CVP** | Distended, high | Normal or low |
| **Chest X-ray** | Pulmonary edema with cardiomegaly | Bilateral infiltrates, normal heart size |
| **Response to diuretic** | Rapid improvement | Little or no improvement |
| **Onset** | Within 6-12 hours | Within 6 hours |

### Nursing Priorities & Interventions
1. **Stop the transfusion NOW** and keep IV access patent with saline using fresh tubing (do not flush blood remaining in the old tubing into the client).
2. **Position:** High Fowler's with legs dangling; administer supplemental oxygen to keep SpO2 at or above 92-94%; prepare for non-invasive ventilation if worsening.
3. **Notify the provider and the blood bank**; send the bag, tubing, and a post-transfusion sample as directed; follow facility reaction protocol.
4. **Monitor:** Continuous pulse oximetry, lung sounds, vital signs every 5-15 minutes until stable, strict intake and output, daily weights.
5. **Prevention (the nurse controls the rate):**
   - Obtain a full set of baseline vital signs before starting, again at **15 minutes**, then per protocol (commonly hourly) and after completion.
   - Start slowly (about **2 mL/min for the first 15 minutes**) while staying at the bedside; then run each unit over **2-4 hours; never exceed 4 hours** from spiking the bag.
   - In at-risk clients, request smaller aliquots, transfuse one unit at a time, and use a slower rate (about 1 mL/kg/hour).
   - Count transfused volume toward total intake and hold or reduce other IV fluids.
6. **Delegation:** Starting a transfusion and the first-15-minute assessment cannot be delegated to unlicensed assistive personnel; they may report vital signs but the RN interprets them.

### Pharmacology
- **Furosemide (Lasix), loop diuretic:** IV 20-40 mg (higher doses in renal impairment) blocks sodium and chloride reabsorption in the loop of Henle; monitor urine output, potassium, magnesium, blood pressure, and ototoxicity with rapid IV push (give no faster than 20 mg/min).
- **Oxygen, and nitroglycerin if hypertensive per order:** reduce preload and afterload.
- **Avoid giving more fluid.** If transfusion must resume after resolution, expect a slower rate with concurrent diuretic.

### Red Flags & Client Education
- **Escalation triggers:** SpO2 below 90% despite oxygen, pink frothy sputum, altered mental status, chest pain, or arrhythmia.
- **Teach clients** to report shortness of breath, cough, chest tightness, headache, flushing, back pain, or "feeling strange" at any point during or for up to 24 hours after a transfusion.
- Clients with heart or kidney disease should tell staff about their condition before transfusion so a slower rate or diuretic can be planned.`
  },
  {
    no: 93,
    exam: "nclex-rn",
    condition: "Traumatic Brain Injury (TBI)",
    pdfCategory: "Neurologic",
    nclexCategory: "Physiological Adaptation",
    topic: "Neurologic",
    title: "Condition #93: Traumatic Brain Injury (TBI) — Clinical Study & NCLEX Mastery Guide",
    summary:
      "Brain injury from external force producing primary damage at impact and secondary damage from edema, hemorrhage, hypoxia, and raised intracranial pressure; management centers on ICP control, cerebral perfusion, and airway protection.",
    readMinutes: 9,
    body: `> **NCLEX High-Yield Pearl:** The first priority is **airway with cervical spine protection**, then keep the head of bed at **30 degrees with the head midline**, and prevent secondary injury by avoiding hypoxia and hypotension. A change in level of consciousness is the **earliest and most sensitive sign** of rising ICP. **Cushing's triad** (hypertension with widened pulse pressure, bradycardia, irregular respirations) is a LATE sign of impending herniation.

### Pathophysiology & Etiology
- **Primary injury:** Occurs at impact: contusion, laceration, diffuse axonal injury, skull fracture. It cannot be reversed.
- **Secondary injury:** Hours to days later from hypoxia, hypotension, cerebral edema, hemorrhage, hyponatremia, fever, seizures, and elevated ICP. This is what nursing care aims to prevent.
- **Monro-Kellie doctrine:** The skull is a fixed space holding brain, blood, and CSF; an increase in one (hematoma, edema) must displace another or ICP rises.
- **Normal ICP:** 5-15 mmHg (treatment threshold is generally above 22 mmHg). **Cerebral perfusion pressure (CPP) = MAP minus ICP; goal 60-70 mmHg.**
- **Classic hematomas:**
  - **Epidural:** Tear of the middle meningeal artery (temporal bone fracture); arterial bleed, rapid; biconvex (lens-shaped) on CT; **brief loss of consciousness, then a lucid interval, then rapid deterioration** (surgical emergency).
  - **Subdural:** Torn bridging veins; crescent-shaped; acute, subacute, or chronic (older adults, alcohol use, anticoagulants, falls; subtle confusion and headache weeks later).
  - **Subarachnoid:** Thunderclap headache, neck stiffness; blood in CSF.
- **Severity (Glasgow Coma Scale, 3-15):** Mild 13-15, moderate 9-12, severe 8 or less ("8, intubate").

### Clinical Presentation & Assessment Cues
- **Early rising ICP:** Restlessness, headache, change in LOC, confusion, vomiting (may be projectile), pupil sluggishness, new motor weakness.
- **Late rising ICP:** Unilateral dilated fixed pupil (herniation on that side), decorticate or decerebrate posturing, Cushing's triad.
- **Basilar skull fracture:** Raccoon eyes, Battle's sign (mastoid bruising), CSF rhinorrhea or otorrhea, hemotympanum. **Halo (ring) sign** on gauze and beta-2 transferrin confirm CSF.
- **Concussion:** Brief confusion, amnesia, headache, dizziness, nausea; normal CT.
- **Complications:** Post-traumatic seizures, diabetes insipidus (urine over 200 mL/hr, low specific gravity, rising sodium), SIADH or cerebral salt wasting (low sodium), neurogenic pulmonary edema, Cushing's ulcers, DVT.

### Diagnostic & Laboratory Hallmarks
| Test | Key Findings / Purpose |
| :--- | :--- |
| **Non-contrast head CT** | First imaging test; detects hemorrhage, fractures, midline shift |
| **Cervical spine imaging** | Rule out spine injury before moving or removing collar |
| **GCS and pupils** | Serial exams; document pupil size, equality, reactivity |
| **ICP monitor** | Treat when above 22 mmHg; watch waveform and CPP |
| **Serum sodium** | Goal 135-145 mEq/L (145-155 during hyperosmolar therapy) |
| **Serum osmolality** | Hold mannitol if above 320 mOsm/kg |
| **Urine specific gravity / output** | Below 1.005 with high output suggests diabetes insipidus |
| **PaCO2** | Keep 35-45 mmHg; brief 30-35 only for impending herniation |

### Nursing Priorities & Interventions
1. **Airway, breathing, circulation with C-spine immobilization;** maintain SpO2 above 94% and avoid hypotension (systolic below 100-110 mmHg doubles mortality).
2. **Positioning:** HOB **30 degrees**, head midline, avoid neck flexion, tight cervical collars, or tight trach ties that impede jugular outflow; avoid hip flexion beyond 90 degrees.
3. **Neuro checks** (GCS, pupils, motor strength, vital signs) as ordered, usually every 15 minutes to hourly; report any drop of 2 or more GCS points.
4. **Prevent ICP spikes:** Cluster care, limit suctioning to 10-15 seconds with pre-oxygenation, avoid Valsalva (stool softeners), control pain and agitation, minimize stimulation, treat fever and shivering, keep quiet environment.
5. **CSF leak:** Do NOT pack the nose or ears, do not suction nasally, do NOT insert nasogastric tubes (use orogastric), loosely cover with sterile dry dressing, and avoid blowing the nose.
6. **Seizure precautions;** padded rails, airway at bedside.
7. **Fluids and nutrition:** Isotonic fluids only (0.9% NaCl); avoid hypotonic fluids (D5W, 0.45% NaCl) that worsen edema; early enteral feeding.
8. **Delegation trap:** UAP may reposition and perform hygiene but cannot assess neurologic status; the RN performs the neuro exam and decides on safe activity.

### Pharmacology
- **Mannitol (osmotic diuretic) 0.25-1 g/kg IV:** Pulls water from brain tissue; use a filter, monitor serum osmolality (hold above 320), urine output, sodium, potassium; avoid in anuria or heart failure.
- **Hypertonic saline (3% or 23.4%):** Alternative to mannitol; central line for concentrated forms; monitor sodium (avoid rises over 10-12 mEq/L in 24 hours, risk of osmotic demyelination).
- **Antiseizure prophylaxis (levetiracetam or phenytoin) for about 7 days:** Phenytoin loading with cardiac monitoring, infuse no faster than 50 mg/min, therapeutic level 10-20 mcg/mL.
- **Analgesia and sedation (propofol, fentanyl):** Reduce metabolic demand; monitor blood pressure and triglycerides with propofol.
- **Proton pump inhibitor or H2 blocker:** Prevent stress ulcers.
- **Avoid steroids** for TBI (increased mortality), and avoid NSAIDs and anticoagulants early.
- **Barbiturate coma** and decompressive craniectomy are reserved for refractory ICP.

### Red Flags & Client Education
- **Escalation:** Drop in GCS, blown pupil, new Cushing's triad, clear drainage from nose or ears, repeated vomiting, seizure.
- **Concussion discharge teaching:** Return to ED for worsening headache, repeated vomiting, confusion, drowsiness, weakness, seizure, unequal pupils, or clear fluid from nose/ears; relative rest, gradual return to school or work and sport; no alcohol or sedatives; wake-up checks are no longer routinely required if the client is cleared.
- **Prevention:** Helmets, seat belts, fall prevention; no return to contact sport until symptom-free and medically cleared (second impact syndrome).`
  },
  {
    no: 94,
    exam: "nclex-rn",
    condition: "Tuberculosis (TB)",
    pdfCategory: "Infectious Disease",
    nclexCategory: "Safety and Infection Control",
    topic: "Infectious Disease",
    title: "Condition #94: Tuberculosis (TB) — Clinical Study & NCLEX Mastery Guide",
    summary:
      "An airborne infection caused by Mycobacterium tuberculosis that primarily affects the lungs; requires airborne isolation, multidrug therapy lasting at least six months, and careful monitoring for drug toxicity and adherence.",
    readMinutes: 9,
    body: `> **NCLEX High-Yield Pearl:** TB needs **Airborne precautions: a negative-pressure (AIIR) private room with the door closed, and an N95 or higher respirator for the nurse**, while the client wears a **surgical mask** when leaving the room. Standard four-drug therapy is **RIPE: Rifampin, Isoniazid, Pyrazinamide, Ethambutol**. A positive skin test shows exposure but does NOT by itself mean contagious active disease.

### Pathophysiology & Etiology
- **Organism:** Mycobacterium tuberculosis, an acid-fast bacillus spread by **airborne droplet nuclei** from coughing, singing, or sneezing; not spread by touching objects.
- **Primary infection:** Inhaled bacilli reach the alveoli, macrophages engulf them, and granulomas (tubercles) form; calcified lesions and enlarged hilar nodes form the **Ghon complex**.
- **Latent TB infection (LTBI):** Contained bacilli, no symptoms, not contagious, normal chest X-ray.
- **Active TB disease:** Reactivation or progression when immunity fails, causing symptoms and contagion. About 5-10% of latent infections progress.
- **Risk groups:** HIV infection, immunosuppressive drugs (TNF-alpha inhibitors, steroids), diabetes, malnutrition, homelessness, incarceration, long-term care residents, injection drug use, healthcare workers, people born in or traveling to high-incidence countries, close contacts of active cases.
- **Extrapulmonary and complicated forms:** Miliary TB, TB meningitis, spine (Pott disease), renal, lymph node. Multidrug-resistant TB (resistant to at least isoniazid and rifampin) needs prolonged regimens (for example bedaquiline-based).

### Clinical Presentation & Assessment Cues
- **Insidious constitutional symptoms:** Low-grade fever, **night sweats**, fatigue, anorexia, unintentional weight loss.
- **Pulmonary:** Productive cough lasting more than 2-3 weeks, purulent or blood-streaked sputum, **hemoptysis**, pleuritic chest pain, dyspnea, upper lobe crackles.
- **Older and immunocompromised clients** may present atypically (confusion, mild symptoms, lower lobe disease).

### Diagnostic & Laboratory Hallmarks
| Test | Details / Interpretation |
| :--- | :--- |
| **Mantoux (TST), 5 TU PPD 0.1 mL intradermal** | Inject on the inner forearm to create a 6-10 mm wheal; **read induration (not redness) at 48-72 hours** |
| **Positive induration** | **5 mm or more:** HIV, immunosuppressed, recent close contact, abnormal chest X-ray; **10 mm or more:** healthcare workers, residents of congregate settings, IV drug users, children under 4, recent immigrants; **15 mm or more:** no risk factors |
| **IGRA (QuantiFERON-TB Gold, T-SPOT)** | Blood test; not affected by BCG vaccination; preferred for BCG-vaccinated clients |
| **Chest X-ray** | Upper lobe infiltrates, cavitation, hilar adenopathy, Ghon complex |
| **Sputum AFB smear and culture** | **Three sputum specimens** collected 8-24 hours apart, at least one early morning; culture confirms (grows slowly, 2-8 weeks) |
| **NAAT (Xpert MTB/RIF)** | Rapid detection and rifampin resistance |
| **Isolation release** | Typically three negative sputum smears, clinical improvement, and about 2 weeks of effective therapy |

### Nursing Priorities & Interventions
1. **Isolation first:** AIIR room (negative pressure, 6-12 air changes per hour), N95 respirator fit-tested for staff, surgical mask on the client for transport; limit transport.
2. **Collect sputum properly:** Early morning, deep cough, before starting antibiotics if possible; give mouth rinse (water) before collecting; induce sputum if needed.
3. **Airway and oxygenation:** Monitor SpO2, lung sounds, hemoptysis amounts; HOB elevated; pulmonary hygiene.
4. **Nutrition:** High-calorie, high-protein, vitamin-rich diet; frequent small meals.
5. **Adherence:** Treatment is long; **directly observed therapy (DOT)** improves cure rates and reduces resistance. Missed doses cause drug resistance.
6. **Public health reporting:** TB is a reportable disease; contact investigation by the health department.
7. **Monitoring:** Baseline and periodic liver function tests, vision testing, uric acid, and symptoms of hepatitis.
8. **Delegation:** Unlicensed staff may provide hygiene and meals with a proper respirator, but the RN performs education, medication administration, and assessment.

### Pharmacology
- **Regimen:** Initial phase **2 months of isoniazid, rifampin, pyrazinamide, ethambutol**, then continuation **4 months of isoniazid and rifampin** (about 6 months total, longer in HIV, cavitary disease, or slow response). Latent TB options: 4 months of rifampin, 3 months isoniazid plus rifampin, 12 weekly doses of isoniazid plus rifapentine, or 6-9 months of isoniazid.
- **Isoniazid (INH):** Inhibits mycolic acid synthesis. Adverse effects: **hepatotoxicity** (report jaundice, dark urine, nausea), **peripheral neuropathy** (give pyridoxine/vitamin B6 25-50 mg daily). Avoid alcohol; take on an empty stomach.
- **Rifampin:** Inhibits RNA polymerase. **Turns urine, tears, sweat, and saliva orange-red** (harmless; stains soft contact lenses); hepatotoxic; **makes oral contraceptives, warfarin, and many other drugs less effective** (use backup contraception).
- **Pyrazinamide:** Hepatotoxicity, **hyperuricemia and gout flares**, check uric acid.
- **Ethambutol:** **Optic neuritis**: check visual acuity and red-green color discrimination at baseline and monthly; report blurred vision immediately.
- **Streptomycin and other injectables:** Ototoxicity and nephrotoxicity (monitor hearing, creatinine).

### Red Flags & Client Education
- **Report:** Jaundice, dark urine, severe nausea or abdominal pain, visual changes, hearing loss, numbness in hands or feet, rash, hemoptysis, or fever returning.
- **Teach:** Complete the entire course even after feeling better; cover mouth and nose when coughing; dispose of tissues in sealed bags; ventilate rooms; after 2 weeks of therapy most clients are no longer infectious but remain on medication; avoid alcohol; keep follow-up sputum cultures and visits.
- **Screening:** Household contacts need testing; clients starting TNF-alpha inhibitors need TB screening first.`
  },
  {
    no: 95,
    exam: "nclex-rn",
    condition: "Tumor Lysis Syndrome",
    pdfCategory: "Hematological/Oncological",
    nclexCategory: "Physiological Adaptation",
    topic: "Hematological/Oncological",
    title: "Condition #95: Tumor Lysis Syndrome — Clinical Study & NCLEX Mastery Guide",
    summary:
      "An oncologic emergency in which rapid destruction of malignant cells releases potassium, phosphate, and uric acid into the blood, causing hyperkalemia, hyperphosphatemia, hypocalcemia, hyperuricemia, and acute kidney injury within hours to days of cancer treatment.",
    readMinutes: 8,
    body: `> **NCLEX High-Yield Pearl:** Remember the lab pattern **"HIGH K, HIGH Phos, HIGH Uric acid, LOW Ca, rising creatinine"** after chemotherapy for a bulky, fast-growing cancer. The most dangerous consequence is **hyperkalemia causing lethal arrhythmias**, so continuous cardiac monitoring and **aggressive IV hydration** (urine output at least 100 mL/hour or 80-100 mL/hr) are the nursing priorities.

### Pathophysiology & Etiology
- **Mechanism:** Massive, rapid cell death releases intracellular contents faster than the kidneys can clear them:
  - **Potassium** floods the serum, causing hyperkalemia and arrhythmias.
  - **Phosphate** rises and binds calcium, causing **calcium phosphate crystal deposition** in the kidney and hypocalcemia (tetany, seizures).
  - **Nucleic acids** are metabolized to **uric acid**, which crystallizes in renal tubules, producing obstructive acute kidney injury.
- **Timing:** Usually **12-72 hours after** starting chemotherapy (can occur spontaneously, or after radiation, steroids, targeted agents such as venetoclax, or monoclonal antibodies).
- **Highest-risk cancers:** Burkitt lymphoma, acute lymphoblastic leukemia, acute myeloid leukemia with high white count, high-grade non-Hodgkin lymphoma, chronic lymphocytic leukemia treated with venetoclax, and bulky chemo-sensitive solid tumors.
- **Risk modifiers:** High tumor burden, elevated baseline LDH or uric acid, dehydration, pre-existing kidney disease, and hypovolemia.

### Clinical Presentation & Assessment Cues
- **Hyperkalemia:** Muscle weakness, cramps, paresthesias, peaked T waves, widened QRS, ventricular tachycardia or fibrillation, cardiac arrest.
- **Hypocalcemia:** Tingling around the mouth, muscle spasm, **positive Chvostek and Trousseau signs**, tetany, laryngospasm, seizures, prolonged QT.
- **Hyperphosphatemia:** Often silent; contributes to renal injury.
- **Hyperuricemia and AKI:** Oliguria, flank pain, edema, nausea, vomiting, lethargy.
- **Other:** Diarrhea, anorexia, confusion.

### Diagnostic & Laboratory Hallmarks
| Lab (Cairo-Bishop laboratory criteria) | Threshold or Finding |
| :--- | :--- |
| **Potassium** | 6.0 mEq/L or higher (or 25% rise) |
| **Phosphorus** | 4.5 mg/dL or higher in adults (or 25% rise) |
| **Uric acid** | 8 mg/dL or higher (or 25% rise) |
| **Calcium** | 7.0 mg/dL or lower (or 25% drop) |
| **Creatinine** | Rising; 1.5 times upper limit of normal indicates clinical TLS |
| **LDH** | Elevated; marker of tumor burden |
| **ECG** | Peaked T waves, widened QRS, arrhythmias |
- Labs (K, Ca, Phos, uric acid, creatinine) are checked every 4-6 hours in high-risk clients for the first 24-72 hours.

### Nursing Priorities & Interventions
1. **Prevention and early recognition:** Identify high-risk clients before the first chemotherapy dose; begin hydration and prophylaxis **1-2 days beforehand**.
2. **Aggressive IV hydration:** About 2.5-3 L/m2/day of isotonic fluid; target urine output of at least 100 mL/hr (about 80-100 mL/hr); monitor for fluid overload.
3. **Continuous cardiac telemetry;** report peaked T waves, widened QRS, or ventricular ectopy at once.
4. **Strict intake and output, daily weights;** report oliguria (less than 0.5 mL/kg/hr).
5. **Hyperkalemia emergency treatment per order:** Calcium gluconate IV (stabilizes the myocardium), regular insulin with dextrose, albuterol, sodium bicarbonate if acidotic, potassium binders (patiromer, sodium zirconium cyclosilicate), loop diuretics, and **dialysis** for refractory hyperkalemia, oliguria, or severe hyperphosphatemia.
6. **Restrict dietary potassium and phosphorus;** stop potassium supplements, ACE inhibitors, and nephrotoxic drugs (NSAIDs, IV contrast, aminoglycosides).
7. **Hypocalcemia:** Treat only if symptomatic (tetany, seizures, arrhythmia); correcting asymptomatic hypocalcemia promotes calcium phosphate precipitation in the kidneys.
8. **Seizure and safety precautions** when calcium is low.

### Pharmacology
- **Allopurinol (xanthine oxidase inhibitor):** Prevents new uric acid formation; start 1-3 days before chemotherapy (usual dose 300-600 mg/day, adjust for kidney function). It does not remove existing uric acid. Hold fluids adequate; report rash.
- **Rasburicase (recombinant urate oxidase):** Converts uric acid to **allantoin**, which is easily excreted; IV 0.2 mg/kg daily for up to 5 days. **Contraindicated in G6PD deficiency (hemolysis, methemoglobinemia).** Collect uric acid samples **on ice** and run immediately because the drug keeps degrading uric acid in the tube.
- **Febuxostat:** Alternative for clients intolerant of allopurinol.
- **Phosphate binders (sevelamer, aluminum hydroxide):** Lower phosphate absorption.
- **Avoid urine alkalinization** with sodium bicarbonate as routine (promotes calcium phosphate precipitation); not recommended when rasburicase is used.

### Red Flags & Client Education
- **Escalation triggers:** Dysrhythmias, muscle weakness or paralysis, oliguria or anuria, tetany, seizures, confusion, flank pain.
- **Teach:** Drink at least 2-3 L of fluids daily unless restricted; report decreased urination, muscle cramps, palpitations, tingling, or nausea; avoid potassium-rich foods and salt substitutes (potassium chloride) when instructed; keep lab appointments after each chemotherapy cycle.
- Inform clients that spontaneous TLS or TLS after targeted therapy can occur even without traditional chemotherapy.`
  },
  {
    no: 96,
    exam: "nclex-rn",
    condition: "Ulcerative Colitis",
    pdfCategory: "Gastrointestinal/Nutrition",
    nclexCategory: "Physiological Adaptation",
    topic: "Gastrointestinal/Nutrition",
    title: "Condition #96: Ulcerative Colitis — Clinical Study & NCLEX Mastery Guide",
    summary:
      "A chronic relapsing inflammatory bowel disease limited to the colonic mucosa, beginning in the rectum and extending continuously upward; presents with bloody diarrhea and tenesmus and carries risks of toxic megacolon and colorectal cancer.",
    readMinutes: 8,
    body: `> **NCLEX High-Yield Pearl:** Ulcerative colitis = **continuous** inflammation of the **mucosa and submucosa** starting at the **rectum**, with **bloody diarrhea with mucus** and left lower quadrant pain. If a client with a flare develops **abdominal distention, fever, tachycardia, and abruptly decreased stool output**, suspect **toxic megacolon** (colon diameter over 6 cm): keep NPO, notify the provider, and expect decompression. Do NOT give anticholinergics, opioids, or antidiarrheals.

### Pathophysiology & Etiology
- **Immune-mediated** inflammation in genetically susceptible people triggered by gut microbiome and environmental factors; peak onset at ages 15-30 and again 50-70. Smoking is **protective** in UC (opposite of Crohn disease) but is not recommended.
- **Distribution:** Always involves the rectum; extends proximally in a **continuous** pattern (proctitis, left-sided colitis, pancolitis). Does **not** involve the small bowel (except mild backwash ileitis).
- **Histology:** Crypt abscesses, mucosal ulcers, friable mucosa, **pseudopolyps**, loss of haustra ("lead pipe" colon on imaging).
- **Complications:** Toxic megacolon, perforation, massive hemorrhage, strictures, **colorectal cancer risk rises after 8-10 years of disease**, primary sclerosing cholangitis, venous thromboembolism, osteoporosis, and extraintestinal inflammation (arthritis, uveitis, erythema nodosum, pyoderma gangrenosum).

### Clinical Presentation & Assessment Cues
- **Hallmark:** **Bloody diarrhea with mucus or pus**, urgency, **tenesmus** (painful urge to defecate), left lower quadrant cramping that is relieved by defecation, nocturnal stools.
- **Severe flare (Truelove and Witts):** 6 or more bloody stools per day plus fever above 37.8 C (100 F), heart rate above 90, hemoglobin below 10.5 g/dL, ESR above 30 mm/hr.
- **Systemic:** Weight loss, fatigue, dehydration, anemia, hypoalbuminemia.
- **Contrast with Crohn disease:** Crohn is **skip lesions, transmural, any GI segment, right lower quadrant pain, fistulas, strictures, cobblestone appearance, non-bloody diarrhea more often, smoking worsens**.

### Diagnostic & Laboratory Hallmarks
| Test | Typical Findings |
| :--- | :--- |
| **CBC** | Anemia (iron deficiency), leukocytosis, thrombocytosis in flares |
| **ESR / CRP** | Elevated; ESR above 30 mm/hr in severe disease |
| **Fecal calprotectin** | Elevated (above about 150-250 mcg/g); non-invasive marker of intestinal inflammation |
| **Stool studies** | Rule out C. difficile and infectious colitis; occult blood positive |
| **Serology** | pANCA often positive in UC (ASCA more often positive in Crohn) |
| **Albumin / electrolytes** | Low albumin, hypokalemia, dehydration |
| **Flexible sigmoidoscopy or colonoscopy with biopsy** | Diagnostic; in a severe flare perform a limited sigmoidoscopy without full bowel preparation (perforation risk) |
| **Abdominal X-ray** | Colon dilation over 6 cm = toxic megacolon |

### Nursing Priorities & Interventions
1. **Fluid, electrolyte, and nutritional status:** IV fluids and potassium replacement as ordered; strict intake and output; daily weights; monitor for hypokalemia.
2. **Stool monitoring:** Count and record frequency, consistency, blood; monitor hemoglobin.
3. **Rest the bowel in severe flares:** NPO or low-residue diet; TPN if prolonged; reintroduce a **low-residue, high-protein, high-calorie** diet gradually; avoid caffeine, alcohol, raw fruits and vegetables, whole grains, and gas-forming foods during flares; individual trigger foods vary (lactose is common).
4. **Skin care:** Perianal protection with barrier cream, sitz baths.
5. **Pain and anxiety control:** Use non-opioid measures; avoid NSAIDs that trigger flares; stress management.
6. **Surveillance:** Colonoscopy every 1-3 years beginning 8 years after diagnosis.
7. **Surgery (curative for UC):** Total proctocolectomy with **ileal pouch-anal anastomosis (IPAA)** or permanent end ileostomy for refractory disease, hemorrhage, perforation, megacolon, or dysplasia. Teach ileostomy care: **ileostomy output is liquid and continuous**, stoma should be pink to red and moist; skin barrier fitted 1/8 inch around the stoma; empty pouch when one-third full; maintain hydration and sodium.
8. **Delegation:** UAP can empty pouches and record output; the RN assesses stoma color, skin, and teaching.

### Pharmacology
- **5-aminosalicylates (mesalamine, sulfasalazine, balsalazide):** First line for mild-to-moderate disease and maintenance; **sulfasalazine contains a sulfa component**: check sulfa allergy, give with food, causes orange-yellow urine, folic acid supplement, monitor CBC, hydrate. Mesalamine can be rectal (suppository, enema) for distal disease.
- **Corticosteroids (prednisone, IV methylprednisolone, hydrocortisone enemas):** Induce remission in flares, **not for maintenance**; monitor glucose, blood pressure, mood, bone density, infection; taper, never stop abruptly.
- **Immunomodulators (azathioprine, mercaptopurine):** Maintenance; check TPMT enzyme activity beforehand; monitor CBC for leukopenia and liver enzymes; pancreatitis risk.
- **Biologics (infliximab, adalimumab, golimumab, vedolizumab, ustekinumab):** Screen for **TB and hepatitis B** before anti-TNF therapy; monitor infusion reactions; avoid live vaccines; infection risk.
- **JAK inhibitors (tofacitinib, upadacitinib):** Oral; monitor lipids, infections, and thromboembolic and cardiovascular risk.
- **Cyclosporine or infliximab rescue** for severe steroid-refractory colitis.

### Red Flags & Client Education
- **Escalation triggers:** Fever, rapid pulse, distended rigid abdomen, absent bowel sounds, sudden drop in diarrhea with severe pain, heavy rectal bleeding, signs of perforation (rebound tenderness).
- **Teach:** Keep a food and symptom diary, take medication even when well, maintain hydration, vaccines (inactivated) up to date before immunosuppression, skin checks for biologics, regular colonoscopy surveillance, support groups, and when to seek care for blood or fever.`
  },
  {
    no: 97,
    exam: "nclex-rn",
    condition: "Urge Incontinence",
    pdfCategory: "Urinary/Renal",
    nclexCategory: "Basic Care and Comfort",
    topic: "Urinary/Renal",
    title: "Condition #97: Urge Incontinence — Clinical Study & NCLEX Mastery Guide",
    summary:
      "Involuntary urine loss preceded by a sudden, strong urge to void due to detrusor overactivity (overactive bladder); managed with bladder training, pelvic floor therapy, trigger avoidance, and antimuscarinic or beta-3 agonist medications.",
    readMinutes: 7,
    body: `> **NCLEX High-Yield Pearl:** Urge incontinence is a **sudden, strong need to void followed by leakage before reaching the toilet**. First-line care is **behavioral**: **bladder training (scheduled voiding with gradually lengthened intervals), pelvic floor (Kegel) exercises, and avoiding bladder irritants**, not an indwelling catheter. Always rule out **UTI and urinary retention (overflow)** before labeling the incontinence.

### Pathophysiology & Etiology
- **Mechanism:** Involuntary detrusor muscle contractions (detrusor overactivity) that overwhelm normal sphincter and cortical inhibition, producing urgency, frequency, nocturia, with or without leakage (the symptom complex is called **overactive bladder, OAB**).
- **Causes:** Neurologic disease (stroke, Parkinson disease, multiple sclerosis, dementia, spinal cord injury, diabetic neuropathy), bladder irritation (UTI, stones, tumor, interstitial cystitis), outlet obstruction (BPH), estrogen deficiency (atrophic vaginitis), caffeine, alcohol, carbonated drinks, artificial sweeteners, diuretics, constipation, obesity, and idiopathic causes.
- **Types of incontinence to distinguish:**
  - **Stress:** Leakage with cough, sneeze, lifting (weak sphincter or pelvic floor; common after childbirth or prostatectomy).
  - **Urge:** Urgency with leakage; large volumes.
  - **Overflow:** Constant dribbling from a full bladder (retention; diabetes, BPH, neurogenic bladder).
  - **Functional:** Normal bladder but cannot reach toilet (mobility or cognitive limits).
  - **Mixed:** Combination of stress and urge.
  - **Reflex or total:** Neurologic loss of awareness or continuous leakage.

### Clinical Presentation & Assessment Cues
- Sudden compelling desire to void, **frequency (more than 8 voids per 24 hours)**, **nocturia (waking 2 or more times)**, leakage of moderate to large amounts, often before reaching the bathroom.
- Skin changes: perineal redness and **incontinence-associated dermatitis**, odor, recurrent UTI.
- Psychosocial: embarrassment, social isolation, depression, fear of falls from rushing to the toilet.

### Diagnostic & Laboratory Hallmarks
| Assessment | Purpose / Expected Finding |
| :--- | :--- |
| **Bladder diary (3 days)** | Timing, volume, fluids, triggers, leakage episodes |
| **Urinalysis and culture** | Exclude infection, hematuria, glucosuria |
| **Post-void residual (bladder scan)** | Under 50 mL normal; **over 100-200 mL** suggests incomplete emptying (overflow) |
| **Urodynamic studies** | Confirm detrusor overactivity in complex cases |
| **Pelvic and neurologic exam** | Prolapse, atrophy, perineal sensation, prostate size |
| **Cough stress test** | Distinguishes stress component |
| **Medication review** | Diuretics, sedatives, anticholinergics, opioids |

### Nursing Priorities & Interventions
1. **Assess and rule out reversible causes** (infection, constipation, delirium, restricted mobility, medications).
2. **Bladder training:** Begin with a fixed voiding schedule (for example every 1-2 hours while awake), then **increase the interval by 15-30 minutes** every week or two until a goal of **2-4 hours** is reached. Teach **urge suppression**: stop, sit or stand still, perform 5 quick pelvic floor squeezes, take slow breaths, wait for the urge to pass, then walk calmly to the toilet.
3. **Pelvic floor muscle training (Kegels):** Contract the muscles used to stop urine flow, hold **5-10 seconds**, relax equal time, repeat **10 times, 3 times daily**; do not practice while urinating or tighten the abdomen, buttocks, or thighs.
4. **Fluid management:** Maintain about **1.5-2 L per day** spread through the day (do not restrict excessively since concentrated urine irritates the bladder); reduce fluids 2-3 hours before bedtime; avoid caffeine, alcohol, carbonated beverages, citrus, and artificial sweeteners.
5. **Prevent complications:** Skin care with gentle cleansers and barrier cream, fall prevention (clear path, bedside commode, night light, accessible toilet), prompt toileting for cognitively impaired clients (prompted voiding), and avoid routine use of absorbent briefs as a substitute for treatment.
6. **Avoid indwelling catheters** (infection risk); use only for retention, wound protection, or end-of-life comfort.
7. **Weight loss, smoking cessation, and constipation prevention** reduce pressure on the bladder.
8. **Delegation:** UAP can implement scheduled toileting and record a voiding diary; the RN assesses, plans, and teaches.

### Pharmacology
- **Antimuscarinics (oxybutynin, tolterodine, solifenacin, darifenacin, fesoterodine, trospium):** Block muscarinic receptors in the detrusor to reduce contractions. Side effects: **dry mouth, constipation, blurred vision, urinary retention, tachycardia, confusion**. **Contraindicated in urinary retention, narrow-angle glaucoma, and gastric retention.** Use caution in older adults (increased dementia risk and falls; avoid oxybutynin in cognitively impaired). Teach sugar-free gum or candy, fiber, fluids, and not to drive if drowsy or blurry.
- **Beta-3 agonists (mirabegron, vibegron):** Relax detrusor via beta-3 receptors; alternative for older adults; **monitor blood pressure** (mirabegron can raise it).
- **Topical vaginal estrogen:** For postmenopausal atrophy.
- **Refractory options:** Intradetrusor **onabotulinumtoxinA** (100 units, risk of retention; may need self-catheterization), sacral neuromodulation, percutaneous tibial nerve stimulation.

### Red Flags & Client Education
- **Report:** Burning or blood in urine, fever, flank pain, inability to void, new weakness or sensory loss, sudden loss of bowel control, retention symptoms after starting medications.
- **Teach:** Keep the bladder diary, practice exercises daily (benefit takes 6-12 weeks), avoid "just in case" voiding which trains a small capacity bladder, take medications consistently, maintain skin care, and use protective pads only as a bridge.`
  },
  {
    no: 98,
    exam: "nclex-rn",
    condition: "Urinary Retention",
    pdfCategory: "Urinary/Renal",
    nclexCategory: "Physiological Adaptation",
    topic: "Urinary/Renal",
    title: "Condition #98: Urinary Retention — Clinical Study & NCLEX Mastery Guide",
    summary:
      "Inability to partially or completely empty the bladder due to obstruction, neurogenic dysfunction, medications, or postoperative effects; managed by relieving distention, treating the cause, and preventing infection and renal damage.",
    readMinutes: 8,
    body: `> **NCLEX High-Yield Pearl:** A client with suprapubic fullness, discomfort, and **small frequent voids or dribbling** may have **overflow from retention**, not true "good output." Confirm with a **bladder scan**; a post-void residual over **200 mL** is significant. After catheter decompression, watch for **hematuria, hypotension, and post-obstructive diuresis**. In a client with a spinal cord injury at or above T6, a full bladder can trigger **autonomic dysreflexia**.

### Pathophysiology & Etiology
- **Acute retention:** Sudden, painful inability to void (medical emergency). **Chronic retention:** Gradual, often painless, with residual volume and overflow incontinence.
- **Obstructive causes:** **Benign prostatic hyperplasia (most common in men)**, urethral stricture, bladder or urethral stones, tumors, pelvic organ prolapse, **fecal impaction or severe constipation**, blood clots, phimosis.
- **Neurogenic causes:** Spinal cord injury, multiple sclerosis, stroke, diabetic neuropathy, Parkinson disease, cauda equina syndrome, herpes zoster of sacral nerves.
- **Medication-induced:** **Anticholinergics (oxybutynin, diphenhydramine), opioids, tricyclic antidepressants, antipsychotics, decongestants (pseudoephedrine), alpha-agonists, calcium channel blockers, benzodiazepines, muscle relaxants**.
- **Postoperative or postpartum:** Anesthesia (especially spinal or epidural), pain, perineal edema, opioid use, anxiety, positioning, lack of privacy, catheter removal.
- **Consequences:** Overdistended bladder with detrusor damage, vesicoureteral reflux, **hydronephrosis, urinary tract infection, stones, and kidney injury**.

### Clinical Presentation & Assessment Cues
- **Acute:** Severe suprapubic pain, palpable rounded distended bladder, dullness to percussion above the pubic symphysis, urgency without ability to void, restlessness, diaphoresis, hypertension, tachycardia.
- **Chronic:** Hesitancy, weak or interrupted stream, straining, incomplete emptying, frequency, nocturia, dribbling, overflow incontinence, recurrent UTI.
- **Autonomic dysreflexia (SCI at T6 or above):** Pounding headache, severe hypertension, bradycardia, flushing and sweating above the lesion, pale cool skin below, nasal congestion.

### Diagnostic & Laboratory Hallmarks
| Test | Interpretation |
| :--- | :--- |
| **Bladder scan (post-void residual)** | Normal under 50 mL; **over 200 mL** indicates retention; often over 300-400 mL in acute retention |
| **Urinalysis and culture** | Infection, blood, glucose |
| **BUN / creatinine** | Elevated if obstruction has injured the kidney |
| **PSA and digital rectal exam** | Prostate enlargement in men |
| **Renal and bladder ultrasound** | Hydronephrosis, stones, bladder wall thickening |
| **Urodynamics / cystoscopy** | Distinguish obstruction from detrusor underactivity |
| **Medication review** | Identify offending drugs |

### Nursing Priorities & Interventions
1. **Assess first:** Palpate and percuss the suprapubic area, review intake and output, last void and volume; confirm with a bladder scanner before catheterizing unless the client is in extreme distress.
2. **Non-invasive measures to promote voiding (postoperative or mild cases):** Provide privacy, assist to normal position (**men stand; women sit on the toilet or bedside commode**), run warm water, pour warm water over the perineum, offer a sitz bath, apply warmth to the lower abdomen, ensure analgesia, ambulate early, and encourage fluids unless restricted.
3. **Catheterize per order or protocol** if unable to void within about **6-8 hours after surgery** or the scan volume is high. Use sterile technique (straight/intermittent catheter preferred over indwelling when possible); a **male client with BPH may need a coude-tip catheter**; do not force the catheter.
4. **After decompression:** Monitor for **hematuria (hemorrhage ex vacuo), hypotension or syncope, and post-obstructive diuresis** (urine output above 200 mL/hr for 2 consecutive hours or above 3 L/day), which can cause hypovolemia, hypokalemia, and hypernatremia; replace fluids and electrolytes as ordered and monitor orthostatic vital signs.
5. **Autonomic dysreflexia emergency:** Sit the client upright (high Fowler's), loosen tight clothing, **check the bladder and bowel first (catheter kinks, full bladder, impaction)**, treat the trigger, check blood pressure every 2-5 minutes, and give an antihypertensive (nifedipine or nitrates) per order if pressure remains high.
6. **Prevent infection:** Hand hygiene, aseptic technique, keep the closed drainage system below bladder level, remove indwelling catheters as soon as possible; evaluate for CAUTI.
7. **Intermittent self-catheterization (neurogenic bladder):** Typically every **4-6 hours** to keep volumes under 400-500 mL; clean technique at home.
8. **Delegation:** UAP may measure and record urine output and provide hygiene; **bladder scanning and catheter insertion require licensed staff (per facility policy)** and the RN evaluates the results.

### Pharmacology
- **Bethanechol (cholinergic, muscarinic agonist):** Stimulates detrusor contraction. **Contraindicated with mechanical obstruction**, asthma, peptic ulcer disease, bradycardia, hyperthyroidism, and coronary disease. Side effects follow cholinergic excess (**SLUDGE**: salivation, lacrimation, urination, defecation, GI cramps, emesis), bradycardia, and hypotension; **atropine is the antidote**; give on an empty stomach.
- **Alpha-1 blockers (tamsulosin, alfuzosin, doxazosin):** Relax prostate and bladder neck smooth muscle; **first-dose orthostatic hypotension** (take at bedtime, rise slowly); tell the ophthalmologist before cataract surgery (floppy iris syndrome).
- **5-alpha reductase inhibitors (finasteride, dutasteride):** Shrink the prostate over 6 months; sexual side effects; **pregnant women should not handle crushed or broken tablets**; lowers PSA by about 50%.
- **Discontinue or substitute offending drugs** and use stool softeners or laxatives to treat constipation.

### Red Flags & Client Education
- **Escalation triggers:** No urine for 6-8 hours with pain or distention, fever with chills, flank pain, gross hematuria, confusion, severe hypertension with headache in SCI clients.
- **Teach:** Double voiding (void, wait, void again), avoid delaying urination, avoid over-the-counter decongestants and antihistamines if prone to retention, treat constipation, take alpha-blockers at bedtime, perform clean intermittent catheterization correctly, and know UTI signs; men with BPH should avoid large fluid volumes at once and alcohol.`
  },
  {
    no: 99,
    exam: "nclex-rn",
    condition: "Urinary Tract Infection (UTI)",
    pdfCategory: "Urinary/Renal",
    nclexCategory: "Physiological Adaptation",
    topic: "Urinary/Renal",
    title: "Condition #99: Urinary Tract Infection (UTI) — Clinical Study & NCLEX Mastery Guide",
    summary:
      "Bacterial infection of the bladder (cystitis) or kidney (pyelonephritis), most often by E. coli; recognized by dysuria, frequency, and urgency, with fever and flank pain signaling upper tract disease that can progress to urosepsis.",
    readMinutes: 8,
    body: `> **NCLEX High-Yield Pearl:** **Cystitis** (lower UTI): dysuria, frequency, urgency, suprapubic pain, no systemic illness. **Pyelonephritis** (upper UTI): **fever, chills, flank pain, costovertebral angle (CVA) tenderness, nausea and vomiting** and is a more serious problem that may need IV antibiotics. In older adults, **new confusion** may be the only sign. **Always collect the urine culture BEFORE the first antibiotic dose** and use a clean-catch midstream specimen.

### Pathophysiology & Etiology
- **Organism:** **Escherichia coli causes about 80-85% of uncomplicated UTIs**; others include Klebsiella, Proteus (alkaline urine, struvite stones), Enterococcus, Staphylococcus saprophyticus (young sexually active women), and Pseudomonas (catheter-associated or hospital infection).
- **Route:** Ascending infection from the perineum and bowel flora through the short female urethra; catheter-associated infection (CAUTI) from biofilm.
- **Risk factors:** Female sex, sexual activity, pregnancy, menopause (estrogen loss), **urinary retention or obstruction, indwelling or intermittent catheters**, diabetes (glucosuria), immunosuppression, kidney stones, BPH, incontinence, poor perineal hygiene, vesicoureteral reflux, and older age.
- **Classification:** Uncomplicated (healthy non-pregnant woman) versus complicated (men, pregnancy, structural abnormalities, catheter, diabetes, immunosuppression). **Asymptomatic bacteriuria** is treated only in **pregnancy and before invasive urologic procedures**.

### Clinical Presentation & Assessment Cues
- **Cystitis:** Dysuria, frequency, urgency, nocturia, suprapubic discomfort, cloudy foul-smelling urine, hematuria.
- **Pyelonephritis:** Fever above 38 C (100.4 F), shaking chills, **unilateral flank pain**, CVA tenderness, nausea, vomiting, malaise, tachycardia.
- **Older adults, infants, and cognitively impaired:** Confusion, falls, lethargy, new incontinence, poor feeding, irritability, or fever alone.
- **Urosepsis:** Hypotension, tachycardia, altered mental status, rapid respirations, elevated lactate.

### Diagnostic & Laboratory Hallmarks
| Test | Findings |
| :--- | :--- |
| **Urinalysis** | **Positive leukocyte esterase and nitrite**, pyuria (above 10 WBC/hpf), bacteria, possible hematuria, WBC casts in pyelonephritis |
| **Urine culture and sensitivity** | Confirms diagnosis; **100,000 CFU/mL or more** (lower counts, 1,000 or more, may count in symptomatic women or catheter specimens) |
| **Specimen collection** | **Clean-catch midstream:** cleanse the meatus front to back (women) or retract foreskin (men), void a little, then collect midstream; catheter specimens drawn from the sampling port, never from the drainage bag |
| **CBC / blood cultures / lactate** | Leukocytosis; obtain cultures in fever or suspected sepsis |
| **Imaging (CT or ultrasound)** | For pyelonephritis not improving after 48-72 hours, obstruction, stones, abscess |
| **BUN / creatinine** | Assess kidney function and antibiotic dosing |

### Nursing Priorities & Interventions
1. **Obtain the culture first**, then start antibiotics promptly; reassess after 48-72 hours.
2. **Hydration:** Encourage 2-3 L of fluid daily unless contraindicated (heart or renal failure); frequent voiding every 2-3 hours; avoid bladder irritants (caffeine, alcohol, carbonated drinks, spicy foods).
3. **Comfort:** Warm sitz baths, heat to the suprapubic area, analgesics, and antipyretics.
4. **Monitor:** Vital signs, temperature, urine color and output, pain, mental status; in pyelonephritis monitor for sepsis (rising heart rate, hypotension, confusion).
5. **CAUTI prevention bundle:** Use catheters only when clearly indicated, **remove them as soon as possible**, aseptic insertion, closed system, bag below bladder level and off the floor, secure the catheter, routine hygiene (soap and water), no routine bladder irrigation, no routine culture or treatment of asymptomatic bacteriuria.
6. **Pregnancy:** Screen early (urine culture at 12-16 weeks); treat bacteriuria to prevent pyelonephritis and preterm labor; choose pregnancy-safe antibiotics.
7. **Delegation:** UAP can perform perineal care, empty drainage bags, record intake and output, and collect clean-catch specimens after teaching; the RN assesses, interprets, and administers medications.

### Pharmacology
- **Nitrofurantoin (Macrobid) 100 mg twice daily for 5 days:** First-line for cystitis; give with food; may turn urine **brown**; avoid when creatinine clearance is under 30 mL/min or in late pregnancy near term; does **not** treat pyelonephritis; rare pulmonary or hepatic toxicity and neuropathy with long-term use.
- **Trimethoprim-sulfamethoxazole DS twice daily for 3 days:** Check for **sulfa allergy**, monitor **hyperkalemia**, rash and Stevens-Johnson syndrome, interaction with **warfarin** (raises INR); drink extra fluids.
- **Fosfomycin 3 g single dose:** Convenient for uncomplicated cystitis.
- **Fluoroquinolones (ciprofloxacin, levofloxacin):** Reserved for pyelonephritis or when alternatives fail; boxed warnings for **tendon rupture, QT prolongation, neuropathy, CNS effects**; separate from calcium, iron, antacids by 2 hours.
- **Pyelonephritis:** Ceftriaxone IV or oral fluoroquinolone, then step-down per culture; total duration about **7-14 days**; hospitalize for vomiting, sepsis, pregnancy, or obstruction.
- **Phenazopyridine (urinary analgesic):** Turns urine **orange-red** (stains clothing and contact lenses); use no more than **2 days**; avoid in kidney impairment; it does not treat infection.
- **Complete the whole antibiotic course** even when symptoms resolve.

### Red Flags & Client Education
- **Escalation triggers:** Fever with flank pain and vomiting, hypotension, confusion, inability to void, pregnancy with symptoms, no improvement after 48-72 hours.
- **Prevention teaching:** **Wipe front to back**, void soon after sexual intercourse, drink plenty of water, do not delay voiding, wear cotton underwear, avoid douches, bubble baths, and scented products, shower rather than sit in a tub, consider vaginal estrogen in postmenopausal recurrent UTI; cranberry products have limited and inconsistent evidence; discuss diabetes control.
- Return for symptoms that persist, recur within 2 weeks, or worsen.`
  },
  {
    no: 100,
    exam: "nclex-rn",
    condition: "Valvular Heart Disease and Murmurs – Part 1: Systolic Murmurs",
    pdfCategory: "Cardiovascular",
    nclexCategory: "Physiological Adaptation",
    topic: "Cardiovascular",
    title: "Condition #100: Valvular Heart Disease and Murmurs – Part 1: Systolic Murmurs — Clinical Study & NCLEX Mastery Guide",
    summary:
      "Systolic murmurs arise from aortic or pulmonic stenosis, mitral or tricuspid regurgitation, mitral valve prolapse, and ventricular septal defect; know the location, quality, radiation, and hemodynamic consequences of each along with anticoagulation and endocarditis prophylaxis rules.",
    readMinutes: 9,
    body: `> **NCLEX High-Yield Pearl:** **Aortic stenosis** = harsh **crescendo-decrescendo** systolic murmur at the **right 2nd intercostal space radiating to the carotids**, with the classic triad **angina, syncope, heart failure**. These clients are **preload-dependent**: avoid dehydration, vasodilators (nitrates), and strenuous exertion. **Mitral regurgitation** = **blowing holosystolic** murmur at the **apex radiating to the axilla**. Mechanical valves require **lifelong warfarin** (not DOACs).

### Pathophysiology & Etiology
- **Systole** occurs between S1 and S2; murmurs here arise when AV valves leak (mitral or tricuspid regurgitation), semilunar valves are narrowed (aortic or pulmonic stenosis), or blood shunts across a septal defect.
- **Auscultation sites:** Aortic (right 2nd ICS, sternal border), pulmonic (left 2nd ICS), Erb's point (left 3rd ICS), tricuspid (left lower sternal border, 4th-5th ICS), mitral/apical (left 5th ICS, midclavicular line). **Grading:** 1 (barely audible) to 6 (heard with the stethoscope off the chest); a **palpable thrill begins at grade 4**.
- **Aortic stenosis (AS):** Calcific degeneration (age over 65), bicuspid aortic valve (younger), rheumatic disease. Normal valve area is **3-4 cm2**; **severe AS: area under 1.0 cm2, mean gradient 40 mmHg or more, jet velocity 4 m/s or more.** Fixed outflow obstruction causes left ventricular hypertrophy, reduced coronary perfusion, and inability to increase cardiac output with exertion.
- **Mitral regurgitation (MR):** Chronic causes include myxomatous degeneration, rheumatic disease, dilated cardiomyopathy; **acute MR** from **papillary muscle rupture after MI** or endocarditis causes sudden pulmonary edema and shock (surgical emergency).
- **Mitral valve prolapse (MVP):** Leaflet billowing into the left atrium; **mid-systolic click** followed by a late systolic murmur; usually benign (young women), Marfan syndrome link.
- **Tricuspid regurgitation:** Holosystolic at the left lower sternal border, **louder on inspiration**, with right heart failure signs (JVD, hepatomegaly, edema); causes include pulmonary hypertension, endocarditis in IV drug users.
- **Pulmonic stenosis and VSD:** Pulmonic stenosis gives a systolic ejection murmur at the left 2nd ICS; a ventricular septal defect gives a harsh holosystolic murmur with a thrill at the left lower sternal border. Innocent flow murmurs are soft, short, and heard in children, pregnancy, fever, and anemia.

### Clinical Presentation & Assessment Cues
- **Aortic stenosis:** Exertional dyspnea, **angina, syncope with exertion**, heart failure (average survival about 2 years after heart failure onset without valve replacement), narrow pulse pressure, slow-rising weak pulses (pulsus parvus et tardus), S4.
- **Mitral regurgitation:** Fatigue, exertional dyspnea, palpitations from atrial fibrillation, **S3**, displaced apical impulse, and pulmonary edema when acute.
- **Heart failure signs** when either valve fails: orthopnea, crackles, edema, weight gain.
- **Embolic and infection risks:** Atrial fibrillation with stroke, and infective endocarditis (fever, new murmur, splinter hemorrhages, Janeway lesions, Osler nodes).

### Diagnostic & Laboratory Hallmarks
| Test | Key Findings |
| :--- | :--- |
| **Transthoracic echocardiogram (gold standard)** | Valve area, gradient, regurgitant volume, ejection fraction, chamber size |
| **ECG** | LV hypertrophy in AS; atrial fibrillation or left atrial enlargement in MR |
| **Chest X-ray** | Cardiomegaly, calcified valve, pulmonary congestion |
| **Cardiac catheterization** | Coronary assessment before valve surgery |
| **BNP** | Elevated in decompensated heart failure |
| **INR (mechanical valve)** | Mechanical **aortic** valve goal about **2.5 (2.0-3.0)**; mechanical **mitral** valve goal about **3.0 (2.5-3.5)** |
| **Blood cultures** | When endocarditis suspected (3 sets before antibiotics) |

### Nursing Priorities & Interventions
1. **Assess and compare:** Cardiac and lung sounds, heart rate and rhythm, blood pressure, peripheral pulses, edema, daily weight, oxygen saturation; identify new murmurs.
2. **Aortic stenosis safety:** Avoid **hypovolemia, vasodilators, nitroglycerin, and sudden exertion**; position to avoid orthostasis; syncope is an ominous sign. Report chest pain or syncope.
3. **Heart failure care:** Sodium restriction, fluid balance, diuretics with caution in AS (over-diuresis lowers preload), elevate head of bed, oxygen.
4. **Rate and rhythm control:** Treat atrial fibrillation; anticoagulate when indicated.
5. **Definitive treatment:** **Surgical (SAVR) or transcatheter (TAVR) aortic valve replacement** for symptomatic severe AS; mitral valve repair preferred over replacement for severe MR. Postoperative care: monitor for bleeding, tamponade, arrhythmias, stroke, and infection.
6. **Mechanical valve care:** Teach lifelong warfarin with INR monitoring; mechanical valves cannot be managed with DOACs; tissue (bioprosthetic) valves need anticoagulation for about 3-6 months initially and degrade over 10-15 years.
7. **Endocarditis prophylaxis (antibiotics before dental procedures that manipulate gums):** Only for the highest-risk group: **prosthetic valves or material used for valve repair, previous infective endocarditis, certain congenital heart disease, and cardiac transplant valvulopathy**. Native valve disease alone does not require it. Typical adult regimen: **amoxicillin 2 g orally 30-60 minutes before the procedure**.
8. **Delegation:** UAP may measure vital signs and daily weights; the RN assesses heart sounds, interprets findings, and teaches.

### Pharmacology
- **Diuretics (furosemide):** Relieve congestion; monitor potassium and avoid over-diuresis in AS.
- **Vasodilators and ACE inhibitors:** Useful in chronic MR with heart failure; **cautious or avoided in severe AS** because of hypotension.
- **Beta-blockers or digoxin:** Rate control in atrial fibrillation (digoxin level 0.5-2.0 ng/mL, hold for heart rate under 60 in adults; toxicity signs include nausea, visual halos, arrhythmias).
- **Warfarin (vitamin K antagonist):** Antidote **vitamin K**; consistent dietary vitamin K intake; report bleeding; avoid NSAIDs.
- **Penicillin prophylaxis after rheumatic fever:** Benzathine penicillin G 1.2 million units IM every 4 weeks.

### Red Flags & Client Education
- **Escalation triggers:** Exertional syncope, chest pain, new pulmonary edema, sudden severe dyspnea, fever with new murmur, stroke symptoms, prosthetic valve click change, bleeding with high INR.
- **Teach:** Daily weights (report gain of 2-3 lb in 24 hours or 5 lb in a week), low sodium, avoid heavy exertion with severe AS, dental hygiene and prophylaxis if prescribed, treat strep throat promptly, medication adherence, and carry a valve card.`
  },
  {
    no: 101,
    exam: "nclex-rn",
    condition: "Valvular Heart Disease and Murmurs – Part 2: Diastolic Murmurs",
    pdfCategory: "Cardiovascular",
    nclexCategory: "Physiological Adaptation",
    topic: "Cardiovascular",
    title: "Condition #101: Valvular Heart Disease and Murmurs – Part 2: Diastolic Murmurs — Clinical Study & NCLEX Mastery Guide",
    summary:
      "Diastolic murmurs signal aortic regurgitation, mitral stenosis, or less often pulmonic regurgitation and tricuspid stenosis and are always pathologic; rheumatic heart disease is the classic cause of mitral stenosis, and management focuses on heart rate control, anticoagulation, and timely valve intervention.",
    readMinutes: 9,
    body: `> **NCLEX High-Yield Pearl:** **Diastolic murmurs are ALWAYS abnormal.** **Mitral stenosis** = **low-pitched rumbling mid-diastolic murmur with an opening snap** at the apex, best heard with the **bell in the left lateral position**; controlling **heart rate (longer diastolic filling time)** is key. **Aortic regurgitation** = **early diastolic blowing murmur** along the left sternal border with a **wide pulse pressure and bounding "water-hammer" pulse**. Avoid bradycardia in aortic regurgitation and tachycardia in mitral stenosis.

### Pathophysiology & Etiology
- **Mitral stenosis (MS):** Almost always **rheumatic heart disease** after group A streptococcal infection (Beta-hemolytic streptococci cause an autoimmune reaction; valve leaflets fuse over years); also calcification in older adults. Normal mitral valve area is **4-6 cm2**; **severe MS is 1.5 cm2 or less**. Obstruction raises left atrial pressure, causing **left atrial enlargement, atrial fibrillation, thrombus formation (stroke), pulmonary hypertension, and right heart failure**. Poorly tolerated in pregnancy and with fast heart rates.
- **Aortic regurgitation (AR):** Chronic causes: bicuspid valve, aortic root dilation (Marfan syndrome, hypertension), rheumatic disease; acute causes: **infective endocarditis, aortic dissection, trauma**. Blood leaks back into the left ventricle during diastole, causing volume overload, dilation, and a large stroke volume. **Acute severe AR is a surgical emergency** with sudden pulmonary edema.
- **Tricuspid stenosis and pulmonic regurgitation:** Rare; pulmonic regurgitation (Graham Steell murmur) occurs with pulmonary hypertension.
- **Austin Flint murmur:** Low-pitched mid-diastolic apical rumble in severe AR (blood from the aorta partly closes the mitral valve), which can mimic MS.

### Clinical Presentation & Assessment Cues
- **Mitral stenosis:** Exertional dyspnea, fatigue, orthopnea, paroxysmal nocturnal dyspnea, **hemoptysis**, palpitations from **atrial fibrillation**, hoarseness (Ortner syndrome) or dysphagia from an enlarged left atrium, **malar flush** ("mitral facies"), **loud S1, opening snap**, systemic emboli or stroke.
- **Aortic regurgitation:** Palpitations, dyspnea, angina, **widened pulse pressure** (for example 160/50), **bounding Corrigan (water-hammer) pulse, Quincke pulsations (capillary nail bed pulsation), de Musset sign (head bobbing)**, displaced hyperdynamic apical impulse; diastolic blowing murmur best heard with the client **sitting up, leaning forward, holding breath after full exhalation**.
- **Right heart failure signs** (JVD, hepatomegaly, ascites, edema) in advanced MS or pulmonary hypertension.

### Diagnostic & Laboratory Hallmarks
| Test | Key Findings |
| :--- | :--- |
| **Echocardiogram (transthoracic and transesophageal)** | MS: thickened "hockey-stick" leaflets, valve area, mean gradient above 10 mmHg is severe; AR: regurgitant jet, LV dilation, ejection fraction; TEE to detect left atrial clot |
| **ECG** | MS: broad notched P waves (left atrial enlargement), atrial fibrillation; AR: left ventricular hypertrophy |
| **Chest X-ray** | MS: straightened left heart border, enlarged left atrium, pulmonary congestion; AR: enlarged cardiac silhouette |
| **Cardiac catheterization** | Pressure gradients, coronary evaluation before surgery |
| **Antistreptolysin O (ASO) titer** | Elevated in recent streptococcal infection or acute rheumatic fever (Jones criteria) |
| **INR** | Goal 2.0-3.0 for atrial fibrillation with rheumatic MS (warfarin); mechanical mitral valve 2.5-3.5 |

### Nursing Priorities & Interventions
1. **Mitral stenosis hemodynamic goals:** Keep the **heart rate low (slow, longer diastole to fill the left ventricle across the tight valve)**; avoid tachycardia from fever, anxiety, pain, exertion, caffeine, and tachyarrhythmias; treat new atrial fibrillation promptly (rapid rate with MS may cause pulmonary edema).
2. **Aortic regurgitation hemodynamic goals:** Avoid bradycardia (longer diastole increases regurgitant volume); reduce afterload; avoid isometric exercise.
3. **Monitor for heart failure and pulmonary edema:** Crackles, weight gain, orthopnea, oxygen saturation; position upright, restrict sodium, give diuretics as ordered.
4. **Prevent thromboembolism:** Anticoagulation for atrial fibrillation or left atrial thrombus; monitor INR; assess neurologic status for stroke (use FAST).
5. **Interventions:** **Percutaneous balloon mitral commissurotomy** for suitable severe symptomatic MS; **mitral valve replacement** when not feasible; **aortic valve replacement** for symptomatic severe AR or declining ejection fraction.
6. **Prevention of rheumatic fever:** Prompt treatment of streptococcal pharyngitis; secondary prophylaxis with **benzathine penicillin G 1.2 million units IM every 4 weeks** (or oral penicillin V) for years to decades after rheumatic fever.
7. **Endocarditis prophylaxis** only in high-risk categories (prosthetic valve, previous endocarditis, certain congenital disease, transplant valvulopathy): amoxicillin 2 g 30-60 minutes before dental procedures; severe MS alone does not require it.
8. **Delegation:** UAP can obtain vital signs and weights and assist with activity pacing; the RN auscultates, interprets heart rate and rhythm, and manages anticoagulation teaching.

### Pharmacology
- **Mitral stenosis rate control:** **Beta-blockers (metoprolol), non-dihydropyridine calcium channel blockers (diltiazem, verapamil), or digoxin**; hold for low heart rate and blood pressure; monitor ECG.
- **Warfarin (vitamin K antagonist):** For rheumatic MS with atrial fibrillation (preferred over DOACs); antidote vitamin K; consistent vitamin K intake, bleeding precautions.
- **Diuretics:** Reduce congestion; monitor potassium and renal function.
- **Aortic regurgitation:** **Vasodilators (ACE inhibitors, nifedipine, hydralazine)** reduce afterload and regurgitant volume; **avoid beta-blockers when possible** in significant AR because bradycardia worsens regurgitation (use cautiously).
- **Nitrates:** Short-acting for angina; monitor blood pressure.
- **Antibiotics:** Penicillin for rheumatic fever prevention; allergic clients receive erythromycin alternatives or sulfadiazine as ordered.

### Red Flags & Client Education
- **Escalation triggers:** Sudden dyspnea or pink frothy sputum, rapid irregular pulse, stroke signs, hemoptysis, chest pain, fever with new regurgitant murmur, syncope, wide pulse pressure with severe hypotension.
- **Teach:** Pace activities and avoid strenuous exertion, daily weights, low-sodium diet, report palpitations, adhere to antibiotic prophylaxis for rheumatic fever and to dental visits, take anticoagulants consistently, discuss pregnancy planning early with cardiology (MS poorly tolerated), and seek care for any sore throat with fever.`
  },
  {
    no: 102,
    exam: "nclex-rn",
    condition: "Viral Rhinitis",
    pdfCategory: "Infectious Disease",
    nclexCategory: "Health Promotion and Maintenance",
    topic: "Infectious Disease",
    title: "Condition #102: Viral Rhinitis — Clinical Study & NCLEX Mastery Guide",
    summary:
      "The common cold: a self-limited viral infection of the upper respiratory tract, usually rhinovirus, causing congestion, rhinorrhea, sneezing, and sore throat; managed with supportive care, hand hygiene, and avoidance of unnecessary antibiotics.",
    readMinutes: 6,
    body: `> **NCLEX High-Yield Pearl:** Viral rhinitis is **self-limiting (7-10 days)** and **antibiotics do NOT help**, even when nasal discharge turns thick or yellow-green. Teach **hand hygiene, supportive care, and limiting decongestant nasal sprays to no more than 3 consecutive days** (rebound congestion, rhinitis medicamentosa). Never give **aspirin to children** (Reye syndrome), and **do not give over-the-counter cough and cold medications to children under 4 years** (under 2 is a firm prohibition).

### Pathophysiology & Etiology
- **Causative agents:** **Rhinovirus (30-50% of colds)**, coronaviruses (non-SARS), respiratory syncytial virus, parainfluenza, adenovirus, enterovirus, human metapneumovirus.
- **Transmission:** Respiratory droplets and **direct contact (hands to nose, eyes, mouth)** and contaminated surfaces. **Hand hygiene is the single best preventive measure.**
- **Course:** Incubation about **1-3 days**; symptoms peak at **days 2-3**; most resolve in **7-10 days** (cough may last up to 2-3 weeks). Contagious from about 1 day before symptoms until symptoms subside (most infectious in the first 2-3 days).
- **Pathology:** Virus infects nasal epithelium, causing vasodilation, increased vascular permeability, mucus hypersecretion, and inflammatory mediators (bradykinin) that produce the symptoms; purulent mucus reflects inflammatory cells, not bacterial infection.
- **Risk factors:** Young children (6-8 colds per year), daycare, crowding, winter months, stress, poor sleep, and smoking.

### Clinical Presentation & Assessment Cues
- Nasal congestion and obstruction, clear watery rhinorrhea (later thicker), sneezing, scratchy or sore throat, mild cough, hoarseness, mild headache, malaise, low-grade fever (more common in children), watery eyes.
- **Infants:** Obligate nose breathers, so congestion causes poor feeding, irritability, noisy breathing, and sleep disturbance.
- **Distinguish from other conditions:**
  - **Influenza:** abrupt onset, **high fever**, severe myalgias, fatigue, headache.
  - **COVID-19:** can mimic a cold; loss of smell, test when symptomatic.
  - **Allergic rhinitis:** itchy eyes and nose, clear discharge, **no fever**, seasonal or exposure pattern.
  - **Bacterial sinusitis:** symptoms over **10 days without improvement**, **severe symptoms (fever 39 C or above, purulent discharge, facial pain) for 3-4 consecutive days**, or "double worsening" after initial improvement.
  - **Streptococcal pharyngitis:** sore throat with exudate, fever, no cough, tender anterior cervical nodes.

### Diagnostic & Laboratory Hallmarks
| Assessment / Test | Finding / Rationale |
| :--- | :--- |
| **Clinical diagnosis** | History and examination are sufficient; no routine testing |
| **Temperature** | Usually normal to low-grade; high fever suggests influenza, bacterial infection, or another cause |
| **Rapid influenza / COVID-19 / strep tests** | Only when the presentation fits or results will change management or isolation |
| **Nasal examination** | Pale to red swollen mucosa with clear or thick mucus |
| **Chest auscultation** | Clear; crackles or wheeze suggest bronchiolitis or pneumonia |
| **Antibiotic indication** | **None** unless a bacterial complication is documented |

### Nursing Priorities & Interventions
1. **Supportive care:** Rest, adequate **fluids** (thin secretions), warm liquids, humidified air (clean cool-mist humidifier daily), elevate the head of the bed, and saline nasal drops or spray.
2. **Nasal hygiene:** **Isotonic saline nasal irrigation** (use distilled, sterile, or previously boiled water for neti pots to prevent amoebic infection). **Infants:** instill saline drops then gently suction with a bulb syringe, especially before feeds and sleep.
3. **Infection prevention:** Hand washing with soap and water or alcohol sanitizer, cover coughs with the elbow, use tissues once, avoid touching face, disinfect shared surfaces, stay home while febrile or very symptomatic, and use **droplet and contact precautions** in healthcare settings for respiratory viruses.
4. **Antipyretic and analgesic:** **Acetaminophen** or **ibuprofen** (children over 6 months for ibuprofen) by weight-based dosing; **no aspirin in children or teens**.
5. **Cough:** **Honey** (1/2 to 2 teaspoons at bedtime) for children older than **1 year** (never to infants under 12 months because of botulism risk); avoid cough suppressants in productive cough.
6. **Monitor for complications:** Acute otitis media, sinusitis, bronchitis, pneumonia, asthma or COPD exacerbation, and secondary bacterial infection.
7. **Infant triage:** Fever of 38 C (100.4 F) or higher in an infant under 3 months needs prompt medical evaluation; watch for respiratory distress (nasal flaring, retractions, grunting) and poor intake.
8. **Delegation:** UAP can reinforce hand hygiene, assist with fluids, and take vital signs; the RN performs respiratory assessment and teaches medication safety.

### Pharmacology
- **Oral decongestants (pseudoephedrine, phenylephrine):** Alpha-adrenergic vasoconstrictors; **avoid in hypertension, cardiac disease, glaucoma, hyperthyroidism, BPH, and with MAOIs**; may cause insomnia, tachycardia, anxiety; oral phenylephrine has poor efficacy.
- **Topical decongestants (oxymetazoline, phenylephrine sprays):** Maximum **3 days** to prevent **rebound congestion (rhinitis medicamentosa)**.
- **First-generation antihistamines (diphenhydramine, chlorpheniramine):** Modest drying effect; sedation, urinary retention, confusion in older adults; avoid in glaucoma and BPH.
- **Intranasal ipratropium:** May reduce rhinorrhea.
- **Cough and cold products in children:** Not recommended **under 4 years** (never under 2); read combination product labels to avoid duplicate acetaminophen.
- **Zinc, vitamin C, echinacea:** Limited evidence; can cause adverse effects (intranasal zinc and loss of smell).
- **Antibiotics:** Not indicated; overuse causes resistance and adverse effects.

### Red Flags & Client Education
- **Seek care for:** Fever above 39 C or lasting over 3 days, symptoms lasting more than 10 days or worsening after improvement, shortness of breath, wheezing, chest pain, ear pain, severe sore throat, facial pain or swelling, stiff neck, confusion, dehydration, bluish lips, or any infant with labored breathing or poor feeding.
- **Teach:** Colds resolve without antibiotics; rest, fluids, saline, humidification, correct decongestant use, annual influenza vaccination and COVID-19 immunization as recommended, and hand hygiene; older adults and immunocompromised clients should call early.`
  },
  {
    no: 103,
    exam: "nclex-rn",
    condition: "Von Willebrand Disease",
    pdfCategory: "Hematological/Oncological",
    nclexCategory: "Physiological Adaptation",
    topic: "Hematological/Oncological",
    title: "Condition #103: Von Willebrand Disease — Clinical Study & NCLEX Mastery Guide",
    summary:
      "The most common inherited bleeding disorder, caused by deficient or dysfunctional von Willebrand factor; produces mucocutaneous bleeding (nosebleeds, heavy menses, easy bruising) and is treated with desmopressin, factor replacement, and antifibrinolytics while avoiding aspirin and NSAIDs.",
    readMinutes: 7,
    body: `> **NCLEX High-Yield Pearl:** Von Willebrand disease causes **mucosal and skin bleeding (epistaxis, gum bleeding, menorrhagia, prolonged bleeding after dental work or surgery)**, whereas hemophilia causes deep joint and muscle bleeding. First-line treatment for most type 1 disease is **desmopressin (DDAVP)**, which releases stored vWF, and clients must **avoid aspirin and NSAIDs**. Monitor **serum sodium** after DDAVP because of hyponatremia risk.

### Pathophysiology & Etiology
- **Von Willebrand factor (vWF):** A large glycoprotein made by endothelial cells and megakaryocytes that (1) **mediates platelet adhesion** to damaged vessel walls and platelet aggregation and (2) **carries and stabilizes factor VIII**.
- **Prevalence and inheritance:** Affects about **1% of the population**; mostly **autosomal dominant** (types 1 and 2), **type 3 autosomal recessive** (rare, severe). Equal in males and females, but women are diagnosed more often because of menstrual and obstetric bleeding.
- **Classification:**
  - **Type 1 (about 75%):** Partial quantitative deficiency; mild to moderate bleeding; **responds to desmopressin**.
  - **Type 2 (2A, 2B, 2M, 2N):** Qualitative defects; **2B is associated with enhanced platelet binding and thrombocytopenia (desmopressin is generally contraindicated)**; 2N mimics hemophilia A by low factor VIII.
  - **Type 3:** Virtually absent vWF with very low factor VIII (less than 10%); severe mucosal and joint or soft tissue bleeding; **does not respond to desmopressin**.
- **Acquired von Willebrand syndrome:** Occurs with aortic stenosis, lymphoproliferative disorders, hypothyroidism, and certain drugs.
- **Blood type O** has lower baseline vWF levels (about 25% lower).

### Clinical Presentation & Assessment Cues
- **Hallmark:** **Epistaxis** (frequent, prolonged), easy bruising, **gingival bleeding**, **menorrhagia** (soaking a pad or tampon hourly, clots larger than 2.5 cm, iron-deficiency anemia), bleeding after tooth extraction, tonsillectomy, or surgery, **postpartum hemorrhage** (often delayed up to 2-3 weeks postpartum).
- **Gastrointestinal bleeding** may occur with angiodysplasia (especially type 2A and 3).
- **Severe type 3:** Hemarthrosis, muscle hematomas, and umbilical or neonatal bleeding.
- **Assessment cues:** Petechiae are less typical than ecchymoses and mucosal bleeding; pallor and fatigue from chronic blood loss; family history of bleeding.

### Diagnostic & Laboratory Hallmarks
| Test | Typical Finding in vWD |
| :--- | :--- |
| **Platelet count** | **Normal** (decreased in type 2B) |
| **PT / INR** | **Normal** |
| **aPTT** | **Normal or prolonged** (prolonged when factor VIII is low) |
| **Bleeding time or PFA-100 closure time** | **Prolonged** |
| **vWF antigen (vWF:Ag)** | Low; **below 30 IU/dL** supports diagnosis (30-50 borderline) |
| **vWF activity (ristocetin cofactor, vWF:RCo or GPIbM)** | Low; ratio of activity to antigen less than 0.6-0.7 suggests type 2 |
| **Factor VIII activity** | Normal to low |
| **Ristocetin-induced platelet aggregation / multimer analysis** | Classifies subtype |
| **Hemoglobin and ferritin** | Evaluate anemia and iron deficiency from bleeding |
- **Timing:** Levels vary with stress, estrogen, pregnancy, and inflammation; repeat testing may be needed for accurate diagnosis.
- **Hemophilia contrast:** **X-linked recessive, prolonged aPTT, normal bleeding time, deep joint and muscle bleeds**.

### Nursing Priorities & Interventions
1. **Control active bleeding:** Apply **firm direct pressure for 10-15 minutes** without peeking; **epistaxis: sit upright, lean forward, pinch the soft part of the nose, and breathe through the mouth** (do not tilt the head back); apply ice, topical hemostatics, and nasal packing if needed.
2. **Bleeding precautions:** Soft-bristled toothbrush, electric razor, avoid rectal temperatures, suppositories, enemas, and intramuscular injections (use subcutaneous or IV routes, smallest gauge needle, and hold pressure 5-10 minutes after any venipuncture); avoid contact sports and trauma.
3. **Avoid drugs that impair platelets or clotting:** **aspirin, NSAIDs (ibuprofen, naproxen), anticoagulants, and some herbal products (ginkgo, garlic, fish oil, ginger)**; use **acetaminophen** for pain.
4. **Preparation for procedures:** Notify the surgeon or dentist; provider obtains hematology plan with desmopressin or vWF concentrates before surgery, dental extraction, or invasive procedures; monitor surgical sites and dressings closely afterward for several days.
5. **Menorrhagia management:** Track blood loss (pictorial chart), treat iron deficiency, hormonal contraception, levonorgestrel intrauterine system, and tranexamic acid.
6. **Pregnancy and childbirth:** vWF rises in the second and third trimester then falls quickly after delivery; plan delivery with hematology, avoid vacuum or forceps when possible, avoid epidural without clearance of levels, and monitor for **delayed postpartum hemorrhage up to 3 weeks**.
7. **Genetic counseling** and screening of relatives; medical alert bracelet.
8. **Delegation:** UAP may assist with hygiene using soft tools and report any bleeding at once; the RN assesses bleeding, administers desmopressin and factor products, and educates.

### Pharmacology
- **Desmopressin (DDAVP), synthetic vasopressin analog:** Triggers release of stored vWF and factor VIII from endothelial cells; dose **0.3 mcg/kg IV over 15-30 minutes** or **intranasal (Stimate) 150 mcg per spray, one spray per nostril for adults over 50 kg**; effective for most type 1 and some type 2 disease after a documented trial. Adverse effects: **hyponatremia and water intoxication (headache, confusion, seizures)**, **fluid restriction for 24 hours**, flushing, tachycardia, hypotension, headache, and **tachyphylaxis (reduced response after repeated doses every 12-24 hours)**. Use caution in older adults, children under 2 years, and heart disease; not for type 3 and generally not for type 2B.
- **vWF-containing concentrates (Humate-P, Alphanate, Wilate) or recombinant vWF (Vonvendi):** For desmopressin-unresponsive, type 2B, type 3, major surgery, or severe bleeding; monitor for allergic reaction and thrombosis.
- **Antifibrinolytics (tranexamic acid, aminocaproic acid):** Stabilize clots; used for mucosal bleeding, dental procedures, and heavy menses (oral tranexamic acid often **1,300 mg three times daily for up to 5 days** during menses); contraindicated with active thromboembolic disease; monitor for clots and visual changes; adjust in renal failure.
- **Hormonal therapy (combined oral contraceptives, levonorgestrel IUD):** Raise vWF and reduce menstrual bleeding.
- **Iron supplements:** For deficiency anemia; take with vitamin C, expect dark stools.

### Red Flags & Client Education
- **Escalation triggers:** Bleeding that does not stop after 15-20 minutes of firm pressure, black or bloody stools, hematemesis, vomiting blood, severe headache after head injury (intracranial bleed), joint swelling, heavy menstrual bleeding with dizziness, signs of shock, and confusion or seizures after DDAVP.
- **Teach:** Wear a **medical alert bracelet**, read labels to avoid aspirin and NSAIDs, inform all clinicians and dentists, keep desmopressin or home treatment plan available as prescribed, practice nosebleed first aid, safe physical activity (swimming, walking; avoid contact sports), good dental hygiene, report heavy menses, and seek genetic counseling for family planning.`
  }
];
