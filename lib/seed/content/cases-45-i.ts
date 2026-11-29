/**
 * NGN Unfolding Case Study specs 40-45 (Gastrointestinal + Hematology/Oncology).
 * Ulcerative Colitis, GI Bleed / Peptic Ulcer, Appendicitis, Peritonitis (SBP),
 * Sickle Cell Disease, Acute Myeloid Leukemia.
 */
import type { RawCaseSpec } from "./cases-45-research";

export const RAW_SPECS_I: RawCaseSpec[] = [
  /* ================================================================== */
  /* 40. ULCERATIVE COLITIS                                              */
  /* ================================================================== */
  {
    no: 40,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Physiological Adaptation",
    topic: "Ulcerative Colitis",
    title: "Case 40: Ulcerative Colitis — Acute Severe Flare Progressing to Toxic Megacolon (Colon > 6 cm, Hypokalemia, Impending Perforation)",
    difficulty: "advanced",
    summary:
      "A 29-year-old woman with known ulcerative colitis presents with an acute severe flare (12 bloody stools per day, HR 112, T 38.0 °C, Hgb 8.6 g/dL, albumin 2.6 g/dL) that deteriorates to toxic megacolon (transverse colon 6.8 cm, abrupt drop in stool output, K 2.8 mEq/L, BP 86/52 mm Hg), requiring bowel rest, NG decompression, aggressive resuscitation, IV corticosteroids, and surgical consultation while avoiding antimotility agents and opioids.",
    patient: {
      name: "Naomi Fitch",
      age: "29 years",
      gender: "Female",
      setting: "Gastroenterology / Medical-Surgical Unit",
      chiefComplaint: "5 days of worsening bloody diarrhea with severe cramping, now passing about 12 stools a day including at night",
      history: "Ulcerative colitis (extensive pancolitis) diagnosed 4 years ago, last flare 14 months ago; self-stopped oral mesalamine 3 weeks ago because of pill burden; no prior hospitalization for colitis; non-smoker",
      meds: ["Mesalamine delayed-release 4.8 g PO daily (self-discontinued 3 weeks ago)", "Folic acid 1 mg PO daily", "Loperamide 2 mg PO PRN (patient has taken 12 mg/day for 2 days at home)"],
      allergies: "Shellfish (hives); no known drug allergies",
      vitals: { Temperature: "38.0 °C (100.4 °F)", "Heart rate": "112/min", "Respiratory rate": "20/min", "Blood pressure": "104/64 mm Hg", SpO2: "98% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "38.0 °C (100.4 °F)", "39.0 °C (102.2 °F)", "38.2 °C (100.8 °F)"],
      ["Heart rate", "112/min", "134/min", "104/min"],
      ["Blood pressure", "104/64 mm Hg", "86/52 mm Hg", "106/66 mm Hg"],
      ["Respiratory rate", "20/min", "26/min", "20/min"],
      ["Stool pattern", "12 bloody liquid stools/24 h, urgency, tenesmus", "Only 1 small stool in 6 h; abdomen newly distended", "Flatus absent; no stool; NG output 300 mL"],
      ["Abdominal exam", "Diffuse lower tenderness, hyperactive bowel sounds, girth 82 cm", "Distended and tympanitic, girth 91 cm, bowel sounds absent, rebound tenderness", "Girth 88 cm, softer, guarding resolved, bowel sounds absent"],
    ],
    labRows: [
      ["Hemoglobin", "12.0–15.5 g/dL", "7.9 g/dL (L)", "7.8 g/dL (L)"],
      ["WBC", "4.5–11.0 x10^3/mcL", "22.4 (H) with 14% bands", "18.6 (H)"],
      ["Serum potassium", "3.5–5.0 mEq/L", "2.8 mEq/L (C)", "3.5 mEq/L after IV replacement"],
      ["Serum albumin", "3.5–5.0 g/dL", "2.6 g/dL (L)", "2.4 g/dL (L)"],
      ["CRP / ESR", "CRP < 5 mg/L; ESR 0–20 mm/hr", "CRP 96 mg/L (H); ESR 62 mm/hr (H)", "CRP 148 mg/L (H); ESR 66 mm/hr (H)"],
      ["Platelets", "150–400 x10^3/mcL", "520 (H) reactive thrombocytosis", "498 (H)"],
      ["Lactate", "0.5–2.0 mmol/L", "3.9 mmol/L (H)", "2.0 mmol/L"],
      ["Abdominal imaging", "Colon < 5.5 cm diameter; no free air", "Supine film: transverse colon 6.8 cm (C), mucosal thumbprinting; upright film: no free air", "Repeat film: transverse colon 6.1 cm; no free air"],
    ],
    labsAndDiagnostics: [
      "Truelove and Witts severe-colitis criteria: 6 or more bloody stools/day PLUS at least one of HR > 90/min, T > 37.8 °C, Hgb < 10.5 g/dL, or ESR > 30 mm/hr; this client meets all five (12 stools, HR 112, T 38.0, Hgb 8.6, ESR 62) and requires hospital admission for IV corticosteroids",
      "Infectious work-up is mandatory BEFORE escalating immunosuppression: stool C. difficile PCR/toxin and enteric pathogen panel (C. difficile superinfection mimics and complicates a UC flare); also CMV on biopsy if steroid-refractory; screen for TB and hepatitis B before biologics",
      "Toxic megacolon = acute non-obstructive colonic dilation (transverse colon > 6 cm, or cecum > 9 cm) plus systemic toxicity (T > 38.6 °C, HR > 120, WBC > 10.5, hypotension); an abrupt drop in stool frequency with distension in a colitis flare signals colonic atony and impending perforation, NOT improvement",
      "Hypokalemia (K 2.8 mEq/L) and hypomagnesemia, opioids, anticholinergics, and loperamide all depress colonic motility and precipitate/perpetuate megacolon; correct K to >= 4.0 mEq/L (max peripheral rate 10 mEq/hr) and avoid all antimotility drugs",
      "Contraindicated in acute severe colitis/megacolon: barium enema and colonoscopy (perforation risk); only a gentle flexible sigmoidoscopy with minimal insufflation is considered for biopsy; plain abdominal films every 12 hours (or daily) track colon diameter",
      "Daily CBC, CMP, CRP and stool count guide response: on day 3 of IV steroids, > 8 stools/day or 3-8 stools/day with CRP > 45 mg/L predicts steroid failure (Oxford criteria) and triggers rescue therapy (infliximab or cyclosporine) or colectomy",
    ],
    nursesNote0800:
      "29-year-old female with pancolitis admitted from the ED after 5 days of worsening bloody diarrhea, now 12 liquid stools in 24 hours with urgency, tenesmus, nocturnal stools, and crampy lower abdominal pain 7/10. She admits stopping mesalamine 3 weeks ago and taking loperamide 12 mg/day for 2 days. T 38.0 °C, HR 112/min, BP 104/64 mm Hg. Mucous membranes dry, skin tenting present, abdomen diffusely tender with hyperactive bowel sounds, no rebound. Labs: Hgb 8.6 g/dL, WBC 15.8, K 3.0 mEq/L, albumin 2.6 g/dL, CRP 96 mg/L. Stool for C. difficile and cultures sent.",
    hpNote:
      "Acute severe ulcerative colitis flare (Truelove and Witts severe criteria) after medication nonadherence, with volume depletion, anemia, hypoalbuminemia, and hypokalemia; recent loperamide use is a risk factor for colonic dilation. C. difficile testing pending.",
    ordersText:
      "1. Admit to GI service; strict I&O, daily weights, stool chart with consistency and blood. 2. Methylprednisolone 20 mg IV every 8 hours. 3. 0.9% sodium chloride with potassium chloride 20 mEq/L at 150 mL/hr; potassium chloride 20 mEq IV over 2 hours (max 10 mEq/hr) now. 4. Stool C. difficile PCR/toxin and culture. 5. Enoxaparin 40 mg SC daily (VTE prophylaxis; UC flare is a hypercoagulable state). 6. Discontinue loperamide; NO opioids, anticholinergics, or antimotility agents. 7. Low-residue diet as tolerated; NPO if distension develops. 8. Supine and upright abdominal radiograph now and every 12 hours if distended. 9. Notify provider for T > 38.5 °C, HR > 120, distension, or sudden decrease in stool output.",
    nursesNote1015:
      "Client stopped having stools about 6 hours ago after one small bloody stool. She now reports bloating and constant severe abdominal pain 9/10. Abdomen is markedly distended and tympanitic (girth 82 to 91 cm), bowel sounds absent, rebound tenderness and guarding in the left lower quadrant. T 39.0 °C, HR 134/min, RR 26/min, BP 86/52 mm Hg. Lips dry, cap refill 4 seconds. Stat K 2.8 mEq/L, WBC 22.4 with 14% bands, lactate 3.9 mmol/L. Supine abdominal film: transverse colon 6.8 cm; no free air under the diaphragm on upright film.",
    progressNote1130:
      "Client made NPO, NG tube placed to low intermittent suction (300 mL green output), two large-bore IVs with 30 mL/kg isotonic crystalloid bolus, potassium repleted, IV broad-spectrum antibiotics (piperacillin-tazobactam) started, IV methylprednisolone continued, and colorectal surgery consulted. Now BP 106/66 mm Hg, HR 104/min, T 38.2 °C, lactate 2.0 mmol/L, K 3.5 mEq/L, abdominal girth 88 cm and less tender with no rebound. Repeat film shows transverse colon 6.1 cm and no free air. Client is tearful and asks whether she will need to have her colon removed and live with a bag.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify bloody diarrhea x12/day, T 38.0 to 39.0 °C, HR 112 to 134/min, Hgb 8.6, albumin 2.6, K 3.0 to 2.8, then the abrupt cessation of stool with distension, absent bowel sounds, rebound, BP 86/52 and a 6.8 cm transverse colon.",
      analyzeCues:
        "Link the loss of stool output and distension to colonic atony (toxic megacolon) rather than improvement; connect hypokalemia, loperamide, and steroid-masked peritoneal signs to dilation and perforation risk; relate hypotension and lactate 3.9 to hypovolemic/septic physiology.",
      prioritizeHypotheses:
        "Colonic perforation with septic shock from toxic megacolon takes priority over anemia, hypoalbuminemia, medication nonadherence, or C. difficile infection (which is still tested).",
      generateSolutions:
        "NPO with NG decompression, aggressive IV crystalloid resuscitation, potassium repletion, continue IV corticosteroid, IV broad-spectrum antibiotics, serial abdominal films, early surgical consultation; withhold antimotility drugs, opioids, anticholinergics, enemas, and contrast studies.",
      takeAction:
        "Keep the client NPO, place the NG tube to low intermittent suction, give the fluid bolus and potassium at a safe rate, administer ordered antibiotics and steroid, reposition frequently (including knee-chest), and call the surgeon for deteriorating exam.",
      evaluateOutcomes:
        "Confirm MAP and HR recovery, lactate normalization, K >= 3.5 and trending to 4.0, reduced colon diameter on repeat film with no free air, and unchanged-to-improving abdominal exam; address the client's fear of ileostomy through education and surgical/ostomy nurse involvement.",
    },
    pharmacologyAndAntidotes: [
      "IV methylprednisolone 60 mg/day (or hydrocortisone 100 mg IV q8h): first-line for acute severe UC; reassess at day 3 (Oxford/Travis criteria); monitor glucose, BP, mood, and infection; can mask peritoneal signs and fever, so trend exam and labs rather than relying on pain or temperature alone",
      "Rescue therapy if steroid-refractory at 48-72 h: infliximab 5 mg/kg IV (screen TB, hepatitis B first; infusion reactions, serious infections, hepatosplenic T-cell lymphoma risk with thiopurines) OR IV cyclosporine 2 mg/kg/day (monitor levels, BP, K, Mg, renal function; seizure risk with low cholesterol/Mg); failure or perforation leads to colectomy",
      "Mesalamine (5-ASA) is first-line for mild-moderate UC and maintenance but is NOT sufficient for severe flare; teach that stopping it causes relapse; take with fluids, monitor creatinine yearly (interstitial nephritis); sulfasalazine adds sulfa and folate-deficiency issues (give folic acid)",
      "Potassium chloride: never IV push; peripheral max 10 mEq/hr (20 mEq/hr with cardiac monitoring via central line); check urine output first; goal K >= 4.0 mEq/L to restore smooth-muscle tone and reduce megacolon/arrhythmia risk",
      "Avoid loperamide, diphenoxylate-atropine, anticholinergics (dicyclomine, hyoscyamine), opioids (morphine, codeine), and NSAIDs in active severe colitis: slow motility, precipitate megacolon, and NSAIDs can trigger flares",
    ],
    redFlagsAndComplications: [
      "Toxic megacolon: distension, abrupt fall in stool output, fever > 38.6 °C, tachycardia > 120, absent bowel sounds, colon > 6 cm; mortality rises sharply with perforation (fecal peritonitis)",
      "Perforation / peritonitis: sudden worsening pain, board-like abdomen, free air under the diaphragm, rebound, rising lactate, hypotension, and steroid-blunted signs",
      "Massive lower GI hemorrhage, severe hypokalemia/hypomagnesemia with arrhythmias, and hypoalbuminemia with third-spacing",
      "Venous thromboembolism (DVT/PE) from the inflammatory hypercoagulable state; give pharmacologic prophylaxis even with rectal bleeding unless hemodynamically unstable bleeding",
      "Long-term: colorectal cancer risk rises after 8-10 years of extensive colitis (surveillance colonoscopy every 1-3 years), primary sclerosing cholangitis, and ostomy/pouch-related complications (pouchitis) after colectomy",
    ],
    q1Recognize: {
      abnormalCues: [
        "Sudden cessation of stools with new marked abdominal distension, absent bowel sounds, and rebound tenderness after 12 bloody stools per day",
        "T 39.0 °C, HR 134/min, and BP 86/52 mm Hg with cap refill 4 seconds",
        "Serum potassium of 2.8 mEq/L, WBC 22.4 with 14% bands, and lactate 3.9 mmol/L",
        "Supine abdominal film showing a transverse colon diameter of 6.8 cm",
      ],
      normalCues: [
        "Absence of free air under the diaphragm on the upright abdominal film",
        "Platelet count of 520 x10^3/mcL and ESR of 62 mm/hr as expected acute-phase reactants in an active flare",
      ],
    },
    q2Analyze: {
      col1Label: "Acute severe colitis (active flare)",
      col2Label: "Toxic megacolon / impending perforation",
      col3Label: "Volume and electrolyte depletion",
      rows: [
        { text: "12 bloody liquid stools/24 h with tenesmus, ESR 62 mm/hr, and CRP 96 mg/L", col: "c1", explanation: "Diffuse continuous mucosal ulceration from the rectum proximally produces bloody diarrhea, urgency, and a high acute-phase response; this meets Truelove and Witts severity criteria." },
        { text: "Hgb 8.6 g/dL and albumin 2.6 g/dL", col: "c1", explanation: "Chronic mucosal blood loss and inflammation-driven protein-losing enteropathy lower hemoglobin and albumin in severe colitis." },
        { text: "Sudden drop in stool output with distension, tympany, and absent bowel sounds", col: "c2", explanation: "Transmural inflammation destroys the myenteric plexus and smooth muscle, causing colonic atony and gas/stool retention; reduced stool frequency here signals dilation, not recovery." },
        { text: "Transverse colon 6.8 cm with T 39.0 °C, HR 134/min, and WBC 22.4 with bandemia", col: "c2", explanation: "Colonic dilation > 6 cm plus systemic toxicity defines toxic megacolon; bacterial translocation across the damaged wall produces sepsis and risks perforation." },
        { text: "K 2.8 mEq/L, dry mucous membranes, skin tenting, and BP 86/52 mm Hg", col: "c3", explanation: "Liquid stool losses and third-spacing cause hypovolemia and hypokalemia; low potassium further paralyzes colonic smooth muscle and predisposes to arrhythmias." },
      ],
    },
    q3Prioritize: {
      topRisk: "colonic perforation with septic shock from toxic megacolon",
      distractorRisks: ["Iron-deficiency anemia from chronic blood loss", "Medication nonadherence relapse requiring mesalamine restart", "Colorectal cancer from long-standing colitis"],
      evidence1: "transverse colon 6.8 cm with abrupt fall in stool output, distension, and absent bowel sounds",
      distractorEv1: ["Hemoglobin of 7.9 g/dL", "Serum albumin of 2.6 g/dL"],
      evidence2: "T 39.0 °C, HR 134/min, BP 86/52 mm Hg, rebound tenderness, and lactate 3.9 mmol/L",
      distractorEv2: ["Platelet count of 520 x10^3/mcL", "Shellfish allergy"],
    },
    q4Solutions: {
      indicated: [
        "Keep the client NPO and insert the NG tube to low intermittent suction for decompression.",
        "Establish two large-bore IV lines, give the prescribed isotonic crystalloid bolus, and replete potassium at no more than 10 mEq/hr peripherally.",
        "Administer the prescribed IV methylprednisolone and IV broad-spectrum antibiotics, and notify the surgeon of deterioration.",
        "Monitor abdominal girth, bowel sounds, urine output, and serial abdominal films every 12 hours for colon diameter and free air.",
      ],
      contraindicated: [
        "Administer loperamide 4 mg PO to slow the stool output and relieve urgency.",
        "Prepare the client for a barium enema to measure the extent of the colonic dilation.",
      ],
    },
    q5Bowtie: {
      condition: "Toxic Megacolon Complicating Acute Severe Ulcerative Colitis",
      distractorConditions: ["Clostridioides difficile Pseudomembranous Colitis Alone", "Small Bowel Obstruction from Adhesions", "Irritable Bowel Syndrome with Diarrhea"],
      actions: [
        "Maintain NPO with NG decompression and give IV crystalloid resuscitation with potassium replacement",
        "Continue IV corticosteroid and IV antibiotics and obtain urgent colorectal surgical consultation",
      ],
      distractorActions: [
        "Give loperamide and an opioid analgesic for cramping and diarrhea",
        "Administer a warm tap-water enema to stimulate evacuation",
        "Advance to a full-liquid diet to promote bowel recovery",
      ],
      parameters: [
        "Blood pressure, heart rate, lactate, and urine output (hemodynamic response)",
        "Abdominal girth, serial radiograph colon diameter, rebound tenderness, and serum potassium",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Bilirubin and direct Coombs titer",
        "Brain natriuretic peptide only",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure improved from 86/52 to 106/66 mm Hg and lactate fell from 3.9 to 2.0 mmol/L",
        "Serum potassium corrected from 2.8 to 3.5 mEq/L with no arrhythmia",
        "Transverse colon diameter decreased from 6.8 to 6.1 cm with no free air and absent rebound tenderness",
      ],
      ineffective: [
        "Client is tearful and expresses fear of colectomy and ileostomy, requiring education and ostomy-nurse support",
        "Hemoglobin of 7.8 g/dL and albumin of 2.4 g/dL persist and require ongoing monitoring (transfuse if Hgb < 7 g/dL or symptomatic)",
      ],
      unrelated: "Client has a shellfish allergy (hives)",
    },
  },

  /* ================================================================== */
  /* 41. GI BLEEDING / PEPTIC ULCER                                      */
  /* ================================================================== */
  {
    no: 41,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Physiological Adaptation",
    topic: "Gastrointestinal Bleeding / Peptic Ulcer",
    title: "Case 41: Upper GI Bleeding / Peptic Ulcer — NSAID Duodenal Ulcer, Hemorrhagic Shock (Class III), Transfusion & Endoscopic Hemostasis",
    difficulty: "advanced",
    summary:
      "A 67-year-old man with coronary artery disease taking daily naproxen plus aspirin presents with melena and coffee-ground emesis (BUN 44 mg/dL, Hgb 9.1 g/dL), then develops hematemesis with hemorrhagic shock (HR 134 despite a beta-blocker, BP 80/44 mm Hg, Hgb 6.9 g/dL, ST depression from demand ischemia), requiring resuscitation, blood transfusion, high-dose PPI, and urgent endoscopic hemostasis of a duodenal ulcer.",
    patient: {
      name: "Walter Dombrowski",
      age: "67 years",
      gender: "Male",
      setting: "Emergency Department to Medical Intensive Care Unit",
      chiefComplaint: "Black tarry stools for 2 days, burning epigastric pain, and lightheadedness when standing",
      history: "Coronary artery disease with drug-eluting stent 3 years ago, osteoarthritis of the knees, hypertension; takes over-the-counter naproxen for knee pain; drinks 2 beers nightly; no known liver disease or varices",
      meds: ["Aspirin 81 mg PO daily", "Naproxen 500 mg PO BID (OTC, for 6 weeks)", "Metoprolol succinate 50 mg PO daily", "Atorvastatin 40 mg PO daily"],
      allergies: "Codeine (nausea)",
      vitals: { Temperature: "36.8 °C (98.2 °F)", "Heart rate": "108/min (on beta-blocker)", "Respiratory rate": "22/min", "Blood pressure": "102/64 mm Hg", SpO2: "96% on room air" },
    },
    vitalsTrend: [
      ["Heart rate", "108/min", "134/min", "96/min"],
      ["Blood pressure", "102/64 mm Hg (orthostatic drop to 84/50)", "80/44 mm Hg", "114/70 mm Hg"],
      ["Respiratory rate", "22/min", "30/min", "18/min"],
      ["Skin / mentation", "Pale, alert", "Cool, clammy, restless, anxious", "Warm, calm, oriented"],
      ["GI output", "Melena x2 this morning; coffee-ground emesis 100 mL", "Bright red hematemesis about 500 mL", "No further emesis; NG not used; melena stool brown-black x1"],
      ["Urine output", "40 mL/hr", "15 mL/hr", "45 mL/hr"],
    ],
    labRows: [
      ["Hemoglobin", "13.5–17.5 g/dL (client baseline 13.8)", "6.9 g/dL (C)", "8.3 g/dL (L) after 2 units PRBC"],
      ["BUN / Creatinine", "BUN 7–20 mg/dL / Cr 0.7–1.3 mg/dL", "BUN 48 (H) / Cr 1.3 (H) (BUN:Cr ratio 37)", "BUN 52 (H) / Cr 1.4 (H)"],
      ["Lactate", "0.5–2.0 mmol/L", "4.4 mmol/L (H)", "2.1 mmol/L (H)"],
      ["Platelets / INR", "150–400 x10^3/mcL / INR 0.8–1.1", "238 / INR 1.0", "204 / INR 1.1"],
      ["Troponin I", "< 0.04 ng/mL", "0.11 ng/mL (H) with ST depression V4-V6", "0.06 ng/mL (H)"],
      ["Endoscopy / H. pylori", "No ulcer; rapid urease negative", "Not yet done; emergent EGD requested", "1.5 cm duodenal bulb ulcer, actively oozing (Forrest Ib); epinephrine injection plus hemoclips; rapid urease test positive"],
    ],
    labsAndDiagnostics: [
      "A BUN:creatinine ratio > 30 (here 37) supports an upper GI source: digested blood is absorbed as protein in the small bowel, raising urea; hypovolemia adds to the prerenal rise",
      "Initial hemoglobin underestimates blood loss because equilibration with fluid takes 24-72 hours; a drop from 13.8 to 9.1 g/dL at presentation already signals large-volume loss and a further drop to 6.9 g/dL follows hemorrhage and crystalloid resuscitation",
      "Restrictive transfusion strategy: transfuse for Hgb < 7 g/dL in most clients, but use a threshold of < 8 g/dL in clients with cardiovascular disease or active ischemia (this client has CAD and a demand-ischemia pattern at Hgb 6.9); do not 'transfuse to normal' (over-transfusion raises portal and rebleeding risk)",
      "Glasgow-Blatchford score stratifies need for intervention (BUN, Hgb, SBP, HR, melena, syncope, hepatic disease, heart failure); a score >= 2 requires admission, and EGD within 24 hours is the standard after resuscitation (emergent for unstable clients)",
      "Forrest classification guides therapy: Ia spurting / Ib oozing / IIa visible vessel / IIb adherent clot require endoscopic hemostasis (epinephrine injection plus mechanical clip or thermal coagulation); IIc flat spot / III clean base do not; high-risk lesions rebleed most often within 72 hours",
      "Test every peptic ulcer for H. pylori (biopsy urease, stool antigen, or urea breath test; PPI use can cause false negatives, so confirm negative results); NSAID plus H. pylori are the two dominant causes of PUD",
    ],
    nursesNote0800:
      "67-year-old male arrives with 2 days of black, tarry, foul-smelling stools and one episode of coffee-ground emesis (about 100 mL) this morning. He reports burning epigastric pain that improves with food, dizziness on standing, and daily naproxen use for 6 weeks plus aspirin 81 mg. Skin pale, mucous membranes dry. HR 108/min despite metoprolol, BP 102/64 mm Hg and 84/50 mm Hg on standing. Abdomen soft with mild epigastric tenderness, no rigidity. Stool is melenic and guaiac positive. Hgb 9.1 g/dL, BUN 44 mg/dL, lactate 2.8 mmol/L.",
    hpNote:
      "Acute upper GI bleeding with probable NSAID/aspirin-associated duodenal or gastric ulcer. Hemodynamically at risk (orthostatic, tachycardic on beta-blocker). CAD with prior stent increases risk of demand ischemia with anemia and of stent thrombosis if aspirin is stopped for long. Glasgow-Blatchford score high.",
    ordersText:
      "1. Two large-bore (18 gauge or larger) IV lines; type and crossmatch 4 units PRBC. 2. Lactated Ringer's 500 mL bolus now, then reassess hemodynamics before further boluses. 3. Pantoprazole 80 mg IV bolus now, then 8 mg/hr continuous infusion. 4. NPO; continuous cardiac and SpO2 monitoring; strict I&O with hourly urine output. 5. HOLD naproxen, aspirin, and metoprolol while hypotensive. 6. Transfuse PRBC for Hgb < 8 g/dL (cardiac disease). 7. GI consult for EGD within 24 hours (emergent if unstable). 8. Serial H/H every 6 hours; repeat troponin and 12-lead ECG if chest pain or ST changes. 9. No NSAIDs, no ketorolac.",
    nursesNote1015:
      "Client vomits about 500 mL of bright red blood with clots, then becomes diaphoretic, restless, and lightheaded. Skin cool and clammy, cap refill 5 seconds. HR 134/min (on beta-blocker), RR 30/min, BP 80/44 mm Hg, SpO2 94% on room air. Urine output 15 mL/hr. Stat Hgb 6.9 g/dL, lactate 4.4 mmol/L. He reports new chest pressure; ECG shows ST depression in V4-V6, troponin 0.11 ng/mL. Suction at bedside; client is protecting his airway but is vomiting.",
    progressNote1130:
      "Two units of crossmatched PRBC transfused, additional 500 mL balanced crystalloid given, and 2 L oxygen applied. After airway assessment, emergent EGD was performed: 1.5 cm duodenal bulb ulcer with active oozing (Forrest Ib) treated with epinephrine injection and two hemoclips with hemostasis achieved; rapid urease test positive for H. pylori. Now BP 114/70 mm Hg, HR 96/min, RR 18/min, urine output 45 mL/hr, Hgb 8.3 g/dL, lactate 2.1 mmol/L, chest pressure resolved (troponin 0.06 ng/mL). Pantoprazole infusion continues. Client asks, 'Can I just take my knee pills again once I go home?'",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify melena, coffee-ground emesis, orthostatic hypotension, tachycardia despite a beta-blocker, NSAID plus aspirin exposure, BUN:Cr 37, Hgb 9.1 falling to 6.9, then hematemesis with BP 80/44, cool clammy skin, oliguria, lactate 4.4, and ST depression.",
      analyzeCues:
        "Link NSAID COX-1 inhibition and aspirin to loss of mucosal prostaglandin protection and duodenal ulceration; recognize class III hemorrhagic shock with demand ischemia; understand why beta-blockade blunts the tachycardic response and why BUN rises with an upper GI source.",
      prioritizeHypotheses:
        "Hemorrhagic shock with myocardial demand ischemia from active ulcer bleeding is the immediate threat, above anemia, H. pylori infection, or aspiration risk alone.",
      generateSolutions:
        "Airway protection and oxygen, two large-bore IVs, crystalloid and PRBC transfusion to Hgb >= 8 in CAD, IV PPI, urgent endoscopic hemostasis, hold NSAID/aspirin/beta-blocker while shocked, then H. pylori eradication and NSAID avoidance.",
      takeAction:
        "Start blood transfusion with the 4-hour limit and vital sign monitoring, keep suction ready and position to protect the airway, continue pantoprazole infusion, prepare the client for urgent EGD, and notify the provider and GI of troponin/ECG changes.",
      evaluateOutcomes:
        "Verify MAP >= 65, HR below 100, urine output >= 0.5 mL/kg/hr, rising Hgb to about 8 g/dL, no further hematemesis or melena, lactate clearance, resolved ischemic symptoms, and that the client verbalizes lifelong NSAID avoidance and H. pylori treatment adherence.",
    },
    pharmacologyAndAntidotes: [
      "Pantoprazole 80 mg IV bolus then 8 mg/hr (or 40 mg IV BID): irreversible H+/K+ ATPase inhibition raises gastric pH > 6 to stabilize clots; continue 72 hours after endoscopic therapy, then oral BID; long-term risks include C. difficile, hypomagnesemia, B12 deficiency, and fractures",
      "Blood products: transfuse PRBC through a Y-set with 0.9% sodium chloride only, start slowly for the first 15 minutes while at bedside, complete within 4 hours, and watch for hemolytic reaction (fever, flank pain, hypotension: stop transfusion, keep line open with saline); massive transfusion needs calcium monitoring",
      "H. pylori eradication (14 days): bismuth quadruple therapy (PPI BID + bismuth subsalicylate + tetracycline + metronidazole) is preferred first-line; teach no alcohol with metronidazole (disulfiram-like reaction), black stool/tongue from bismuth, and photosensitivity; confirm eradication by urea breath or stool antigen at least 4 weeks after therapy",
      "Octreotide and vasopressin analogues treat VARICEAL bleeding, not ulcer bleeding; tranexamic acid is not recommended in GI bleeding (HALT-IT showed no benefit and increased thromboembolism); vitamin K or plasma is only for proven coagulopathy",
      "Sucralfate (1 g QID on empty stomach) coats ulcer craters but binds other drugs (separate by 2 hours) and contains aluminum (caution in CKD); misoprostol prevents NSAID ulcers but is contraindicated in pregnancy; antacids interfere with absorption of other medications",
    ],
    redFlagsAndComplications: [
      "Hemorrhagic shock (class III: loss 30-40%): HR > 120, hypotension, RR 30+, anxiety/confusion, oliguria, cool clammy skin, lactate > 4; beta-blockers mask tachycardia",
      "Demand myocardial ischemia and stent-thrombosis risk: anemia plus tachycardia causes ST depression in CAD; do not stop aspirin longer than necessary (resume within 1-7 days once hemostasis is secure in secondary prevention)",
      "Aspiration pneumonitis from hematemesis: protect the airway, suction at bedside, consider intubation before EGD in massive bleeding or altered mentation",
      "Perforation: sudden severe epigastric pain, board-like rigidity, and free air, which converts the bleed into a surgical emergency (peritonitis)",
      "Rebleeding (highest in first 72 hours), gastric outlet obstruction (vomiting undigested food, succussion splash), and transfusion reactions or volume overload (TACO) in older clients",
    ],
    q1Recognize: {
      abnormalCues: [
        "Hematemesis of about 500 mL with BP 80/44 mm Hg, cool clammy skin, and urine output 15 mL/hr",
        "Heart rate 134/min despite chronic metoprolol therapy",
        "Hemoglobin falling from 9.1 to 6.9 g/dL with lactate 4.4 mmol/L",
        "New chest pressure with ST depression in V4-V6 and troponin 0.11 ng/mL",
      ],
      normalCues: [
        "Platelet count of 238 x10^3/mcL and INR 1.0 at baseline",
        "Codeine allergy producing only nausea (not an anaphylactic allergy)",
      ],
    },
    q2Analyze: {
      col1Label: "Peptic ulcer mechanism (cause)",
      col2Label: "Hemorrhagic shock physiology",
      col3Label: "Demand myocardial ischemia",
      rows: [
        { text: "6 weeks of naproxen 500 mg BID plus aspirin 81 mg daily", col: "c1", explanation: "Nonselective COX inhibition depletes mucosal prostaglandins that normally maintain mucus, bicarbonate, and mucosal blood flow, producing ulceration; aspirin adds irreversible platelet inhibition." },
        { text: "Rapid urease test positive for H. pylori on biopsy", col: "c1", explanation: "H. pylori colonization and urease-driven inflammation synergize with NSAIDs, making eradication essential to prevent recurrence." },
        { text: "BP 80/44 mm Hg, cap refill 5 seconds, urine output 15 mL/hr, RR 30/min", col: "c2", explanation: "Loss of 30-40% of blood volume causes decompensation with falling preload, vasoconstriction, and reduced renal perfusion." },
        { text: "BUN 48 mg/dL with BUN:Cr ratio 37 and lactate 4.4 mmol/L", col: "c2", explanation: "Upper GI blood is digested into urea and hypoperfusion causes anaerobic metabolism and lactic acid accumulation." },
        { text: "ST depression V4-V6, troponin 0.11 ng/mL, and chest pressure at Hgb 6.9 g/dL", col: "c3", explanation: "Anemia and tachycardia reduce oxygen delivery while increasing demand in a client with fixed coronary stenosis, leading to type 2 myocardial injury; transfusion to Hgb >= 8 g/dL is indicated." },
      ],
    },
    q3Prioritize: {
      topRisk: "hemorrhagic shock with myocardial demand ischemia from active duodenal ulcer bleeding",
      distractorRisks: ["Gastric outlet obstruction from scarring", "Hypokalemic metabolic alkalosis from vomiting", "Iron-deficiency anemia from chronic occult bleeding"],
      evidence1: "bright red hematemesis about 500 mL with BP 80/44 mm Hg and HR 134/min on a beta-blocker",
      distractorEv1: ["Burning epigastric pain relieved by food", "Positive rapid urease test"],
      evidence2: "hemoglobin 6.9 g/dL with lactate 4.4 mmol/L and ST depression in V4-V6",
      distractorEv2: ["Platelet count of 238 x10^3/mcL", "Two beers consumed nightly"],
    },
    q4Solutions: {
      indicated: [
        "Transfuse PRBC through a Y-set with 0.9% sodium chloride and monitor vital signs closely during the first 15 minutes.",
        "Continue pantoprazole 8 mg/hr IV infusion, keep the client NPO, and keep suction at the bedside with the head positioned to protect the airway.",
        "Prepare for urgent EGD and hold naproxen, aspirin, and metoprolol until hemostasis and hemodynamic stability are achieved.",
        "Monitor hourly urine output, continuous ECG for ischemia, serial H/H, and obtain a repeat 12-lead ECG and troponin.",
      ],
      contraindicated: [
        "Administer ketorolac 15 mg IV for the client's abdominal pain.",
        "Administer 1 liter of fluid per hour of 5% dextrose in water only, without blood products, to correct the hypotension.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Upper GI Hemorrhage from NSAID-Associated Duodenal Ulcer with Hemorrhagic Shock",
      distractorConditions: ["Variceal Hemorrhage from Cirrhotic Portal Hypertension", "Acute Pancreatitis", "Mesenteric Ischemia"],
      actions: [
        "Transfuse PRBC to Hgb >= 8 g/dL, support airway, and give IV pantoprazole infusion",
        "Prepare for urgent EGD with endoscopic hemostasis and hold all NSAIDs and aspirin",
      ],
      distractorActions: [
        "Give octreotide infusion and prepare for balloon tamponade",
        "Administer ketorolac and an oral antacid for pain",
        "Place the client prone and delay transfusion until Hgb is < 5 g/dL",
      ],
      parameters: [
        "Blood pressure, heart rate, lactate, and hourly urine output",
        "Serial hemoglobin/hematocrit, ECG/troponin, and evidence of continued melena or hematemesis",
      ],
      distractorParameters: [
        "Serum lipase and amylase only",
        "Serum ammonia and bilirubin",
        "Serum PSA and uric acid",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure rose from 80/44 to 114/70 mm Hg with heart rate decreasing from 134 to 96/min",
        "Urine output recovered from 15 to 45 mL/hr and lactate cleared from 4.4 to 2.1 mmol/L",
        "No further hematemesis after endoscopic epinephrine and clip hemostasis, with Hgb 8.3 g/dL after 2 units PRBC",
      ],
      ineffective: [
        "Client plans to resume over-the-counter naproxen at home, requiring teaching to avoid all NSAIDs and use acetaminophen",
        "H. pylori infection requires a 14-day multi-drug regimen and rebleeding risk remains high for 72 hours, requiring continued monitoring",
      ],
      unrelated: "Client has a codeine allergy causing nausea",
    },
  },

  /* ================================================================== */
  /* 42. APPENDICITIS                                                    */
  /* ================================================================== */
  {
    no: 42,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Management of Care",
    topic: "Appendicitis",
    title: "Case 42: Acute Appendicitis — Migrating RLQ Pain, Sudden Relief Followed by Perforation, Peritonitis & Early Sepsis",
    difficulty: "moderate",
    summary:
      "A 24-year-old man presents with periumbilical pain migrating to the right lower quadrant, fever, and leukocytosis (WBC 15.6), then reports sudden pain relief followed by diffuse rigid abdominal pain, T 39.4 °C, HR 126/min, BP 92/54 mm Hg and lactate 3.1 mmol/L, indicating appendiceal perforation with peritonitis requiring resuscitation, broad-spectrum antibiotics, and urgent appendectomy.",
    patient: {
      name: "Caleb Rutherford",
      age: "24 years",
      gender: "Male",
      setting: "Emergency Department to Surgical Unit",
      chiefComplaint: "Abdominal pain that started around the belly button yesterday and moved to the lower right side, with nausea and no appetite",
      history: "Previously healthy; no abdominal surgeries; symptoms began 28 hours ago; vomited twice; last bowel movement yesterday; took a laxative at home last night hoping to feel better",
      meds: ["Multivitamin PO daily", "Bisacodyl 10 mg PO x1 last night (self-administered)", "Ibuprofen 400 mg PO x1 yesterday"],
      allergies: "No known drug allergies",
      vitals: { Temperature: "38.1 °C (100.6 °F)", "Heart rate": "102/min", "Respiratory rate": "20/min", "Blood pressure": "124/78 mm Hg", SpO2: "99% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "38.1 °C (100.6 °F)", "39.4 °C (102.9 °F)", "38.3 °C (100.9 °F)"],
      ["Heart rate", "102/min", "126/min", "102/min"],
      ["Blood pressure", "124/78 mm Hg", "92/54 mm Hg", "108/66 mm Hg"],
      ["Respiratory rate", "20/min", "26/min", "20/min"],
      ["Pain (0-10) and location", "7/10 RLQ, point tenderness at McBurney's point", "Sudden relief to 2/10 for 30 min, then 10/10 diffuse", "5/10 after IV opioid; diffuse tenderness"],
      ["Abdominal exam", "Soft, RLQ guarding, rebound, positive Rovsing's sign", "Board-like rigidity, rebound all quadrants, absent bowel sounds", "Rigid but not worsening; bowel sounds hypoactive"],
    ],
    labRows: [
      ["WBC", "4.5–11.0 x10^3/mcL", "21.3 (H) with 12% bands", "20.1 (H)"],
      ["C-reactive protein", "< 10 mg/L", "142 mg/L (H)", "151 mg/L (H)"],
      ["Lactate", "0.5–2.0 mmol/L", "3.1 mmol/L (H)", "1.9 mmol/L"],
      ["Creatinine", "0.7–1.3 mg/dL", "1.3 mg/dL", "1.1 mg/dL"],
      ["Urinalysis", "Negative / 0-5 WBC/hpf; specific gravity 1.005–1.030", "Trace WBC, no nitrites; specific gravity 1.032 (H)", "No evidence of UTI; specific gravity 1.018"],
      ["Imaging", "Appendix < 6 mm, no stranding, no free air", "Repeat CT deferred because of instability (earlier CT: 11 mm appendix with appendicolith, no free air); clinical diagnosis of perforation", "No further imaging; proceeding to OR"],
    ],
    labsAndDiagnostics: [
      "Classic sequence: visceral periumbilical pain (midgut referral) then parietal peritoneal irritation in the RLQ at McBurney's point (one-third from ASIS to umbilicus), anorexia, nausea, low-grade fever; signs include Rovsing's (LLQ palpation causes RLQ pain), psoas, and obturator signs",
      "CT abdomen/pelvis (sensitivity/specificity > 95%) shows an appendix > 6 mm, wall enhancement, periappendiceal fat stranding, and appendicolith; use ultrasound first in children and pregnant clients, then MRI",
      "WBC 10-18 x10^3/mcL with neutrophilia and a rising CRP supports appendicitis; WBC > 18 with bandemia, fever > 38.5 °C, and CRP rising sharply suggests perforation; a normal WBC does not exclude appendicitis",
      "Sudden pain relief then worsening, diffuse pain, rigid abdomen, tachycardia, and fever is the signature of perforation: the pressure-distended appendix has ruptured, relieving distension, and the peritoneum is now contaminated",
      "Alvarado/MANTRELS score and imaging guide decisions; uncomplicated appendicitis may be managed with antibiotics alone in selected clients (CODA trial), but perforation, appendicolith, and peritonitis require appendectomy",
      "Lactate > 2 mmol/L with hypotension suggests sepsis/hypoperfusion; send blood cultures before antibiotics when sepsis is suspected but do not delay antibiotics beyond 1 hour",
    ],
    nursesNote0800:
      "24-year-old male presents with 28 hours of abdominal pain that began around the umbilicus and migrated to the right lower quadrant, now 7/10 and worse with movement. Nausea, vomited twice, anorexia. T 38.1 °C, HR 102/min, BP 124/78 mm Hg. Lying still with knees flexed. Abdomen soft but with RLQ guarding, rebound tenderness at McBurney's point, and positive Rovsing's sign. Reports taking a laxative last night. WBC 15.6 with 84% neutrophils, CRP 48 mg/L, urinalysis negative. CT shows an 11 mm inflamed appendix with an appendicolith, no free air.",
    hpNote:
      "Acute uncomplicated appendicitis with appendicolith (Alvarado score 8), confirmed by CT. Plan for laparoscopic appendectomy within 12 hours. Self-administered laxative increases perforation risk.",
    ordersText:
      "1. NPO. 2. Lactated Ringer's 1,000 mL bolus then 125 mL/hr. 3. Ceftriaxone 2 g IV and metronidazole 500 mg IV now. 4. Morphine 4 mg IV every 3 hours PRN pain; ondansetron 4 mg IV every 6 hours PRN nausea. 5. General surgery consult for laparoscopic appendectomy. 6. No heat to abdomen, no laxatives, no enemas. 7. Vital signs every 2 hours; notify provider for sudden pain change, rigid abdomen, T > 38.5 °C, HR > 110, or SBP < 100 mm Hg. 8. Type and screen; surgical consent after provider discussion.",
    nursesNote1015:
      "Client reports the pain suddenly 'went away' about 45 minutes ago and he felt better, but now has severe constant diffuse abdominal pain 10/10 that worsens with any movement or deep breath. He is lying motionless with knees drawn up. Abdomen board-like and rigid with rebound tenderness in all four quadrants, bowel sounds absent. T 39.4 °C, HR 126/min, RR 26/min, BP 92/54 mm Hg. Lips dry, cap refill 4 seconds. WBC 21.3 with 12% bands, CRP 142 mg/L, lactate 3.1 mmol/L, creatinine 1.3 mg/dL.",
    progressNote1130:
      "Surgeon notified, diagnosis of perforated appendicitis with peritonitis. Blood cultures x2 drawn, piperacillin-tazobactam 4.5 g IV started within 60 minutes (replacing ceftriaxone/metronidazole), 30 mL/kg lactated Ringer's completed, and morphine titrated with ondansetron. Now BP 108/66 mm Hg, HR 102/min, T 38.3 °C, urine output 55 mL/hr, lactate 1.9 mmol/L, pain 5/10. Client remains NPO, signed informed consent, and is awaiting transport for emergency laparoscopic versus open appendectomy with peritoneal lavage. He asks if he can have water.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify migrating periumbilical-to-RLQ pain, McBurney tenderness, positive Rovsing's sign, T 38.1, WBC 15.6, CT appendicolith, then sudden pain relief followed by rigid abdomen, T 39.4, HR 126, BP 92/54, bands 12%, lactate 3.1.",
      analyzeCues:
        "Interpret sudden relief as appendiceal rupture (pressure release) rather than recovery; explain peritoneal inflammation causing guarding and rigidity, fever and tachycardia from bacterial peritonitis, and hypotension/lactate as early sepsis.",
      prioritizeHypotheses:
        "Perforated appendicitis with generalized peritonitis and early septic shock is the priority, ahead of dehydration, pain management, or urinary infection.",
      generateSolutions:
        "Keep NPO, resuscitate with isotonic fluids, give broad-spectrum antibiotics within 1 hour after cultures, manage pain with IV opioid, and arrange urgent appendectomy; avoid heat, laxatives, and enemas.",
      takeAction:
        "Notify the surgeon with an SBAR, give the fluid bolus and antibiotic, administer IV analgesia and antiemetic, keep NPO and position semi-Fowler's with knees flexed, and verify consent and pre-op checklist.",
      evaluateOutcomes:
        "Confirm MAP and HR recovery, urine output >= 0.5 mL/kg/hr, lactate normalization, controlled pain, and defervescence trend; post-op expect return of bowel function and wound/abscess surveillance.",
    },
    pharmacologyAndAntidotes: [
      "Piperacillin-tazobactam 4.5 g IV q6h (or ceftriaxone plus metronidazole; carbapenem if severe): covers enteric gram-negative rods, Enterococcus, and anaerobes (Bacteroides) in complicated intra-abdominal infection; give within 1 hour of sepsis recognition; check penicillin allergy; monitor renal function and C. difficile diarrhea",
      "Morphine 2-4 mg IV titrated (or hydromorphone 0.5-1 mg): giving analgesia does NOT mask the diagnosis and is standard of care; monitor respiratory rate, sedation, and bowel function; antiemetic ondansetron can prolong QT",
      "Metronidazole 500 mg IV q8h: anaerobic coverage; teach no alcohol (disulfiram-like reaction) if continued orally; metallic taste and peripheral neuropathy with prolonged use",
      "Lactated Ringer's / isotonic crystalloid 30 mL/kg for hypotension or lactate >= 4 (or per sepsis bundle); reassess perfusion after each bolus; vasopressor (norepinephrine) if MAP < 65 despite fluids",
      "Perioperative: keep NPO until surgery; do NOT give laxatives, enemas, or apply heat to the abdomen, because motility and heat increase intraluminal pressure and perforation risk",
    ],
    redFlagsAndComplications: [
      "Perforation: sudden relief followed by worsening diffuse pain, rigid board-like abdomen, fever > 38.5 °C, tachycardia; risk rises after 24-36 hours of symptoms and with appendicolith",
      "Generalized peritonitis and sepsis/septic shock: hypotension, lactate > 2, oliguria, confusion; requires fluid resuscitation and antibiotics within 1 hour",
      "Postoperative complications: intra-abdominal or pelvic abscess (fever on days 5-7 with leukocytosis), wound infection, ileus, adhesions with small bowel obstruction, pylephlebitis (rare)",
      "Atypical presentations: older adults, pregnant clients (appendix displaced upward), and children may lack classic migration or fever and present late with perforation",
      "Mimics to keep in mind: ovarian torsion/ectopic pregnancy in women, mesenteric adenitis, Crohn's ileitis, ureteral stone, and testicular torsion; do not reduce analgesia or delay imaging because of these",
    ],
    q1Recognize: {
      abnormalCues: [
        "Sudden 'disappearance' of pain followed by severe diffuse 10/10 abdominal pain",
        "Board-like abdominal rigidity with rebound tenderness in all four quadrants and absent bowel sounds",
        "T 39.4 °C, HR 126/min, and BP 92/54 mm Hg",
        "WBC 21.3 with 12% bands, CRP 142 mg/L, and lactate 3.1 mmol/L",
      ],
      normalCues: [
        "Urinalysis with only trace WBC and no nitrites at presentation",
        "SpO2 99% on room air with no respiratory compromise",
      ],
    },
    q2Analyze: {
      col1Label: "Acute appendicitis (localized)",
      col2Label: "Perforation with peritonitis",
      col3Label: "Early sepsis / hypoperfusion",
      rows: [
        { text: "Periumbilical pain migrating to the RLQ with positive Rovsing's sign and McBurney's point tenderness", col: "c1", explanation: "Early visceral midgut pain shifts to localized parietal peritoneal pain as the inflamed appendix touches the abdominal wall." },
        { text: "CT: appendix 11 mm with appendicolith and fat stranding; WBC 15.6", col: "c1", explanation: "A fecalith obstructs the lumen, raising pressure, impairing blood flow, and allowing bacterial overgrowth." },
        { text: "Sudden pain relief followed by 10/10 diffuse pain and board-like rigidity", col: "c2", explanation: "Rupture decompresses the lumen (temporary relief), then spilled enteric contents inflame the entire peritoneum, causing reflex muscle rigidity." },
        { text: "T 39.4 °C, WBC 21.3 with 12% bands, CRP 142 mg/L", col: "c2", explanation: "Bacterial contamination of the peritoneal cavity produces systemic inflammation and a left shift." },
        { text: "BP 92/54 mm Hg, HR 126/min, lactate 3.1 mmol/L, creatinine 1.3 mg/dL", col: "c3", explanation: "Third-spacing, vasodilation, and bacteremia reduce perfusion; lactate and creatinine show tissue hypoperfusion." },
      ],
    },
    q3Prioritize: {
      topRisk: "septic shock from perforated appendicitis with generalized peritonitis",
      distractorRisks: ["Dehydration from vomiting alone", "Urinary tract infection", "Opioid-induced respiratory depression"],
      evidence1: "board-like abdominal rigidity with rebound in all four quadrants after sudden pain relief",
      distractorEv1: ["Anorexia and two episodes of vomiting", "Trace WBC in urinalysis"],
      evidence2: "T 39.4 °C, HR 126/min, BP 92/54 mm Hg, and lactate 3.1 mmol/L",
      distractorEv2: ["No known drug allergies", "SpO2 99% on room air"],
    },
    q4Solutions: {
      indicated: [
        "Administer the prescribed isotonic crystalloid bolus and the broad-spectrum IV antibiotic within 1 hour after drawing blood cultures.",
        "Keep the client NPO and notify the surgeon immediately with the change in condition for urgent appendectomy.",
        "Provide IV opioid analgesia and an antiemetic, and position the client in semi-Fowler's with knees flexed.",
        "Monitor vital signs, urine output, and lactate and verify informed consent and pre-operative preparation.",
      ],
      contraindicated: [
        "Apply a heating pad to the abdomen to relieve the severe pain.",
        "Administer a saline enema to clear the bowel before surgery.",
      ],
    },
    q5Bowtie: {
      condition: "Perforated Appendicitis with Generalized Peritonitis and Early Sepsis",
      distractorConditions: ["Gastroenteritis", "Renal Colic from Ureteral Stone", "Diverticulitis Without Complication"],
      actions: [
        "Give isotonic crystalloid resuscitation and IV piperacillin-tazobactam after blood cultures",
        "Keep NPO, administer IV analgesia, and prepare for emergency appendectomy",
      ],
      distractorActions: [
        "Apply a heating pad and give a bisacodyl suppository",
        "Allow oral clear liquids and ambulate to stimulate peristalsis",
        "Withhold all analgesia until the surgeon examines the client",
      ],
      parameters: [
        "Blood pressure, heart rate, urine output, and serum lactate",
        "Abdominal rigidity and rebound tenderness, temperature, and WBC/CRP trend",
      ],
      distractorParameters: [
        "Serum prostate-specific antigen",
        "Fasting lipid panel",
        "Hemoglobin A1c",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure improved from 92/54 to 108/66 mm Hg with heart rate down from 126 to 102/min",
        "Lactate fell from 3.1 to 1.9 mmol/L and urine output is 55 mL/hr",
        "Pain decreased from 10/10 to 5/10 with IV analgesia and informed consent obtained",
      ],
      ineffective: [
        "Temperature remains elevated at 38.3 °C and WBC 20.1, so source control by emergency surgery is still required",
        "Client requests water but must remain NPO, requiring explanation and oral-care measures",
      ],
      unrelated: "Client has no known drug allergies",
    },
  },

  /* ================================================================== */
  /* 43. PERITONITIS                                                     */
  /* ================================================================== */
  {
    no: 43,
    systemGroup: "7. Gastrointestinal System",
    system: "Gastrointestinal",
    category: "Physiological Adaptation",
    topic: "Peritonitis",
    title: "Case 43: Peritonitis — Spontaneous Bacterial Peritonitis in Cirrhosis with Hepatorenal Syndrome (Ascitic PMN 1,120/mm3, Albumin Infusion)",
    difficulty: "advanced",
    summary:
      "A 58-year-old woman with alcohol-associated cirrhosis and ascites presents with fever, abdominal pain, and mild confusion; paracentesis shows PMN 1,120/mm3 confirming spontaneous bacterial peritonitis, then she develops hepatorenal syndrome-AKI (creatinine 0.9 to 2.2 mg/dL, BP 86/48 mm Hg, oliguria) and worsening hepatic encephalopathy requiring IV ceftriaxone, albumin, withholding diuretics and beta-blocker, and lactulose.",
    patient: {
      name: "Eleanor Whitcombe",
      age: "58 years",
      gender: "Female",
      setting: "Hepatology / Medical Unit",
      chiefComplaint: "Worsening abdominal swelling and pain for 3 days with fever, chills, and feeling confused",
      history: "Alcohol-associated cirrhosis (Child-Pugh C), refractory ascites with last therapeutic paracentesis 3 weeks ago, esophageal varices (banded), hepatic encephalopathy controlled on lactulose; abstinent from alcohol for 4 months; weight 62 kg",
      meds: ["Furosemide 40 mg PO daily", "Spironolactone 100 mg PO daily", "Propranolol 20 mg PO BID", "Lactulose 20 g (30 mL) PO TID", "Pantoprazole 40 mg PO daily"],
      allergies: "Iodinated contrast dye (hives)",
      vitals: { Temperature: "38.0 °C (100.4 °F)", "Heart rate": "104/min", "Respiratory rate": "20/min", "Blood pressure": "104/60 mm Hg", SpO2: "96% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "38.0 °C (100.4 °F)", "38.2 °C (100.8 °F)", "37.4 °C (99.3 °F)"],
      ["Heart rate", "104/min", "112/min", "92/min"],
      ["Blood pressure (MAP)", "104/60 mm Hg (MAP 75)", "86/48 mm Hg (MAP 61)", "98/58 mm Hg (MAP 71)"],
      ["Urine output", "35 mL/hr", "12 mL/hr for 3 hours", "38 mL/hr"],
      ["Mental status (West Haven)", "Grade 1: slowed, mild confusion, sleep reversal", "Grade 2-3: disoriented to place/time, lethargic, asterixis", "Grade 1-2: oriented to person/place, mild asterixis"],
      ["Abdominal exam", "Distended, ascites with shifting dullness, diffuse tenderness, mild guarding", "More tense, diffuse tenderness", "Less tense, tenderness reduced"],
    ],
    labRows: [
      ["Ascitic fluid PMN count", "< 250 cells/mm3", "1,120 cells/mm3 (C) [total WBC 1,480]", "Culture: Escherichia coli (preliminary)"],
      ["Ascitic fluid protein / SAAG", "SAAG >= 1.1 g/dL = portal hypertension", "Protein 0.9 g/dL (L; < 1.5 raises SBP risk); SAAG 1.9 g/dL", "Not repeated; SAAG 1.9 g/dL still consistent with portal hypertension"],
      ["Serum creatinine", "0.6–1.1 mg/dL (baseline 0.9)", "2.2 mg/dL (H)", "1.9 mg/dL (H)"],
      ["Serum sodium", "135–145 mEq/L", "126 mEq/L (L)", "128 mEq/L (L)"],
      ["WBC / platelets", "4.5–11.0 / 150–400 x10^3/mcL", "15.0 (H) / 70 (L)", "13.6 (H) / 68 (L)"],
      ["INR / total bilirubin / albumin", "INR 0.8–1.1; bili 0.1–1.2 mg/dL; albumin 3.5–5.0 g/dL", "INR 1.9 (H); bili 3.8 (H); albumin 2.4 (L)", "INR 2.0 (H); bili 4.1 (H); albumin 3.0 (L) after infusion"],
      ["Serum ammonia", "15–45 mcg/dL", "118 mcg/dL (H)", "82 mcg/dL (H)"],
    ],
    labsAndDiagnostics: [
      "Spontaneous bacterial peritonitis (SBP): diagnostic paracentesis showing ascitic PMN >= 250 cells/mm3 (total WBC x % PMN) without a surgical intra-abdominal source; inoculate culture bottles at the bedside (increases yield to about 80%); common organisms E. coli, Klebsiella, and Streptococcus pneumoniae",
      "SAAG >= 1.1 g/dL (here 1.9) indicates portal hypertensive ascites; low ascitic protein (< 1.5 g/dL) plus bilirubin > 3 or Child-Pugh C identifies high SBP risk and the need for prophylaxis after an episode",
      "Secondary peritonitis (perforation, appendicitis) is suggested by multiple organisms, PMN with glucose < 50 mg/dL, protein > 1 g/dL, and LDH above serum upper limit; needs imaging and surgery; SBP does not",
      "Hepatorenal syndrome-AKI (HRS-AKI): rise in creatinine >= 0.3 mg/dL in 48 hours or >= 50% over baseline, no response to 48 hours of diuretic withdrawal and albumin 1 g/kg/day, no shock or nephrotoxins; urine sodium < 10 mEq/L, bland sediment; SBP is the most common precipitant",
      "Hepatic encephalopathy (West Haven grade): infection, azotemia, constipation, sedatives, and GI bleeding precipitate HE; ammonia level correlates poorly and treatment is clinical with lactulose titrated to 2-3 soft stools daily; avoid benzodiazepines and opioids",
      "Albumin infusion (1.5 g/kg on day 1, 1 g/kg on day 3) cuts the incidence of HRS and mortality in SBP by expanding effective arterial volume; large-volume paracentesis > 5 L also requires 6-8 g albumin per liter removed",
    ],
    nursesNote0800:
      "58-year-old female with Child-Pugh C cirrhosis admitted with 3 days of abdominal swelling, diffuse abdominal pain, fever, and sleepiness with day-night reversal. Alert but slow to answer and mildly confused. T 38.0 °C, HR 104/min, BP 104/60 mm Hg. Abdomen distended with shifting dullness and diffuse tenderness with mild guarding. Mild asterixis. Diagnostic paracentesis performed at bedside (cloudy yellow fluid), culture bottles inoculated. WBC 14.2, creatinine 1.3 mg/dL, Na 129 mEq/L, INR 1.9, albumin 2.4 g/dL.",
    hpNote:
      "Spontaneous bacterial peritonitis in decompensated alcohol-associated cirrhosis (ascitic PMN 1,120/mm3, SAAG 1.9). High risk for hepatorenal syndrome and hepatic encephalopathy. Antibiotics should not wait for culture results. Diuretics and propranolol should be held in setting of infection and early renal dysfunction.",
    ordersText:
      "1. Ceftriaxone 2 g IV q24h (start now). 2. Albumin 25%: 93 g IV (1.5 g/kg) in divided doses over 6 hours today, repeat 62 g (1 g/kg) on day 3. 3. HOLD furosemide, spironolactone, and propranolol. 4. Lactulose 30 mL PO q2h until 2 stools, then titrate to 2-3 soft stools/day. 5. 2 g sodium diet; fluid restriction only if Na < 125 mEq/L. 6. Strict I&O, daily weights, abdominal girth, hourly urine output. 7. Avoid NSAIDs, aminoglycosides, IV contrast, sedatives, and benzodiazepines. 8. Notify provider for SBP < 90 mm Hg, urine output < 0.5 mL/kg/hr, creatinine rise > 0.3 mg/dL, or worsening confusion. 9. Aspiration and fall precautions; no alcohol.",
    nursesNote1015:
      "First 25 g of albumin is infusing. Client is now drowsy, disoriented to time and place, and responds only to loud voice. Coarse flapping tremor of both hands. T 38.2 °C, HR 112/min, BP 86/48 mm Hg (MAP 61). Urine output 12 mL/hr over the last 3 hours, urine dark amber. Abdomen tense and more tender. Stat creatinine 2.2 mg/dL (baseline 0.9), Na 126 mEq/L, ammonia 118 mcg/dL. She has had one loose stool since lactulose started.",
    progressNote1130:
      "Albumin infusion continued, diuretics and propranolol held, lactulose increased with 3 loose stools, and no nephrotoxins given. Provider diagnosed SBP complicated by HRS-AKI and grade 2-3 hepatic encephalopathy; ICU consulted for possible vasoconstrictor therapy (terlipressin or norepinephrine) if no improvement. Now BP 98/58 mm Hg (MAP 71), HR 92/min, T 37.4 °C, urine output 38 mL/hr, creatinine 1.9 mg/dL, ammonia 82 mcg/dL; client oriented to person and place with mild asterixis. Ascitic fluid culture grows E. coli. Family asks if she needs to stop taking her water pills and when she can go home.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify fever, abdominal pain and tenderness, tense ascites, confusion with asterixis, ascitic PMN 1,120/mm3 with SAAG 1.9, then BP 86/48, urine 12 mL/hr, creatinine 2.2, Na 126, ammonia 118, and worsening encephalopathy.",
      analyzeCues:
        "Interpret SBP as bacterial translocation into ascitic fluid in portal hypertension; link infection and vasodilation to reduced effective arterial volume, renal vasoconstriction (HRS-AKI), and hyperammonemia with HE; note diuretics and NSBB worsen this state.",
      prioritizeHypotheses:
        "Hepatorenal syndrome-AKI with hypotension and progressive hepatic encephalopathy complicating SBP is the highest priority, ahead of ascites, hyponatremia, or variceal risk.",
      generateSolutions:
        "Continue IV ceftriaxone and albumin, hold diuretics and propranolol, avoid nephrotoxins and sedatives, titrate lactulose, support MAP, and escalate to vasoconstrictor therapy and ICU if no response.",
      takeAction:
        "Continue the albumin infusion while monitoring for fluid overload and respiratory status, hold all diuretics and propranolol, administer ceftriaxone on time, give lactulose with stool monitoring, and implement fall and aspiration precautions.",
      evaluateOutcomes:
        "Confirm improvement in MAP >= 65, urine output >= 0.5 mL/kg/hr (31 mL/hr), falling creatinine, improved mental status with 2-3 soft stools, and afebrile status; teach SBP prophylaxis, diuretic and propranolol hold parameters, and alcohol abstinence.",
    },
    pharmacologyAndAntidotes: [
      "Ceftriaxone 2 g IV q24h (cefotaxime 2 g q8h alternative) for 5-7 days: covers E. coli, Klebsiella, and S. pneumoniae; avoid aminoglycosides (nephrotoxic); after the episode, give secondary prophylaxis with ciprofloxacin 500 mg daily or TMP-SMX DS daily indefinitely",
      "Albumin 25%: 1.5 g/kg day 1 and 1 g/kg day 3 (max 100 g/day) expands plasma volume and binds cytokines; monitor for pulmonary edema (crackles, dyspnea, SpO2) and BP; it is NOT a nutrition supplement but volume/oncotic therapy",
      "HRS-AKI therapy: terlipressin 0.85 mg IV q6h (FDA-approved 2022; contraindicated with SpO2 < 90% or volume overload, risk of ischemic events and respiratory failure) or norepinephrine infusion in ICU, plus albumin 20-40 g/day; midodrine/octreotide are less effective; definitive treatment is liver transplant",
      "Lactulose: acidifies colonic contents (ammonia to ammonium trapped) and acts as osmotic laxative; goal 2-3 soft stools/day; watch for dehydration and hypokalemia from over-purgation (precipitates HE); add rifaximin 550 mg BID for recurrence prevention",
      "Hold furosemide, spironolactone (hyperkalemia risk in AKI), propranolol (hypotension; hold if SBP < 90 or MAP < 65 in SBP/AKI), NSAIDs, aminoglycosides, and avoid benzodiazepines/opioids (precipitate coma); acetaminophen max 2 g/day if needed",
    ],
    redFlagsAndComplications: [
      "Hepatorenal syndrome-AKI: creatinine rise, oliguria, urine sodium < 10 mEq/L, hypotension; high mortality without vasoconstrictor/albumin therapy or transplant",
      "Progressive hepatic encephalopathy to coma (West Haven grade 3-4): airway aspiration risk; precipitants include infection, GI bleed, hypokalemia, constipation, and sedatives",
      "Septic shock and bacteremia: hypotension, tachycardia, lactate rise; consider ICU and vasopressors",
      "Variceal hemorrhage and coagulopathy (INR 1.9, platelets 70): monitor for melena and hematemesis and avoid IM injections and invasive procedures without correction decisions",
      "Dilutional hyponatremia (Na < 125 mEq/L) and fluid overload with albumin; rapid sodium correction > 8 mEq/L/24h risks osmotic demyelination",
    ],
    q1Recognize: {
      abnormalCues: [
        "Ascitic fluid PMN count of 1,120 cells/mm3 with T 38.2 °C and diffuse abdominal tenderness",
        "Blood pressure 86/48 mm Hg with urine output of 12 mL/hr for 3 hours",
        "Creatinine rising from 0.9 to 2.2 mg/dL with sodium 126 mEq/L",
        "Disorientation, drowsiness, and flapping tremor with ammonia 118 mcg/dL",
      ],
      normalCues: [
        "SAAG of 1.9 g/dL consistent with portal hypertensive ascites",
        "SpO2 96% on room air with no respiratory distress before albumin infusion",
      ],
    },
    q2Analyze: {
      col1Label: "Spontaneous bacterial peritonitis",
      col2Label: "Hepatorenal syndrome-AKI",
      col3Label: "Hepatic encephalopathy",
      rows: [
        { text: "Ascitic PMN 1,120/mm3, fever, and diffuse abdominal tenderness with ascitic fluid culture E. coli", col: "c1", explanation: "Gut bacteria translocate into protein-poor ascitic fluid with weak opsonic activity; PMN >= 250/mm3 confirms infection without a surgical source." },
        { text: "Low ascitic protein 0.9 g/dL and Child-Pugh C cirrhosis", col: "c1", explanation: "Low ascitic protein reduces local bacterial killing, which is why these clients are at highest SBP risk and need prophylaxis." },
        { text: "Creatinine 2.2 mg/dL, urine output 12 mL/hr, BP 86/48 mm Hg, Na 126 mEq/L", col: "c2", explanation: "Systemic vasodilation and infection lower effective arterial volume, causing intense renal vasoconstriction with sodium and water retention (HRS-AKI)." },
        { text: "Persistent hypotension (MAP 61) and risk factors of diuretics and propranolol", col: "c2", explanation: "Diuretics and nonselective beta-blockers reduce perfusion pressure and cardiac output, worsening renal ischemia during SBP." },
        { text: "Ammonia 118 mcg/dL, asterixis, and disorientation after infection and renal dysfunction", col: "c3", explanation: "Failing liver and portosystemic shunting cannot clear ammonia, and AKI, infection, and constipation increase ammonia load, producing neuropsychiatric dysfunction." },
      ],
    },
    q3Prioritize: {
      topRisk: "hepatorenal syndrome-AKI with hypotension and progression of hepatic encephalopathy",
      distractorRisks: ["Esophageal variceal hemorrhage from portal hypertension alone", "Hypernatremia from lactulose", "Paralytic ileus from albumin infusion"],
      evidence1: "creatinine 2.2 mg/dL from baseline 0.9 with urine output 12 mL/hr and BP 86/48 mm Hg",
      distractorEv1: ["SAAG of 1.9 g/dL", "Platelet count of 70 x10^3/mcL"],
      evidence2: "disorientation to place and time with asterixis and ammonia 118 mcg/dL",
      distractorEv2: ["Iodinated contrast allergy", "Abdominal girth increase"],
    },
    q4Solutions: {
      indicated: [
        "Continue the prescribed albumin infusion and IV ceftriaxone, monitoring for crackles, dyspnea, and SpO2 changes.",
        "Hold furosemide, spironolactone, and propranolol and avoid NSAIDs, aminoglycosides, and IV contrast.",
        "Administer lactulose and document stools, aiming for 2-3 soft stools per day, and implement aspiration and fall precautions.",
        "Monitor hourly urine output, blood pressure, mental status, and daily creatinine and sodium.",
      ],
      contraindicated: [
        "Administer lorazepam 1 mg IV for agitation and sleep disturbance.",
        "Administer ibuprofen 600 mg PO for abdominal pain and fever.",
      ],
    },
    q5Bowtie: {
      condition: "Spontaneous Bacterial Peritonitis Complicated by Hepatorenal Syndrome-AKI",
      distractorConditions: ["Perforated Duodenal Ulcer", "Acute Pancreatitis", "Ischemic Colitis"],
      actions: [
        "Administer IV ceftriaxone and albumin infusion and hold diuretics and propranolol",
        "Give lactulose titrated to 2-3 soft stools/day and avoid sedatives and nephrotoxins",
      ],
      distractorActions: [
        "Give IV furosemide boluses to increase urine output",
        "Perform a large-volume 8 L paracentesis without albumin replacement",
        "Administer gentamicin IV for broad gram-negative coverage",
      ],
      parameters: [
        "Urine output, blood pressure/MAP, serum creatinine, and sodium",
        "Mental status (West Haven grade), asterixis, and temperature",
      ],
      distractorParameters: [
        "Serum PSA and uric acid",
        "Hemoglobin A1c",
        "Serum troponin",
      ],
    },
    q6Evaluate: {
      effective: [
        "MAP improved from 61 to 71 mm Hg and urine output increased from 12 to 38 mL/hr",
        "Creatinine decreased from 2.2 to 1.9 mg/dL and ammonia fell from 118 to 82 mcg/dL",
        "Client now oriented to person and place with only mild asterixis and temperature 37.4 °C",
      ],
      ineffective: [
        "Creatinine 1.9 mg/dL remains above baseline 0.9 and sodium 128 mEq/L remains low, requiring ongoing monitoring and possible ICU vasoconstrictor therapy",
        "Family expects the client to resume diuretics and discharge soon, requiring teaching about holding parameters, secondary SBP prophylaxis, and alcohol abstinence",
      ],
      unrelated: "Client has an iodinated contrast allergy (hives)",
    },
  },

  /* ================================================================== */
  /* 44. SICKLE CELL DISEASE                                             */
  /* ================================================================== */
  {
    no: 44,
    systemGroup: "8. Hematology / Oncology",
    system: "Hematology and Oncology",
    category: "Physiological Adaptation",
    topic: "Sickle Cell Disease",
    title: "Case 44: Sickle Cell Disease — Vaso-Occlusive Crisis Progressing to Acute Chest Syndrome (SpO2 87%, New Infiltrate, Transfusion)",
    difficulty: "advanced",
    summary:
      "A 22-year-old man with HbSS disease presents with a vaso-occlusive pain crisis (9/10 pain, Hgb 7.4 g/dL, LDH 640 U/L), then develops acute chest syndrome (T 39.2 °C, SpO2 87% on room air, RR 32/min, new right lower lobe infiltrate, Hgb 6.8 g/dL), requiring timely IV opioid analgesia, oxygen, antibiotics, incentive spirometry, judicious fluids, and antigen-matched transfusion.",
    patient: {
      name: "Dante Washington",
      age: "22 years",
      gender: "Male",
      setting: "Emergency Department to Hematology / Medical Unit",
      chiefComplaint: "Severe pain in the chest, low back, and both thighs for 18 hours that is not relieved by his home oxycodone",
      history: "Sickle cell anemia (HbSS) with about 3 admissions per year for pain, prior acute chest syndrome at age 16, anti-E red cell alloantibody on file, functional asplenia, recent upper respiratory infection 4 days ago",
      meds: ["Hydroxyurea 1,000 mg PO daily", "Folic acid 1 mg PO daily", "Oxycodone 10 mg PO q4h PRN (home)"],
      allergies: "No known drug allergies; anti-E alloantibody (requires E-antigen-negative blood)",
      vitals: { Temperature: "38.3 °C (100.9 °F)", "Heart rate": "112/min", "Respiratory rate": "22/min", "Blood pressure": "128/74 mm Hg", SpO2: "96% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "38.3 °C (100.9 °F)", "39.2 °C (102.6 °F)", "38.5 °C (101.3 °F)"],
      ["Heart rate", "112/min", "128/min", "108/min"],
      ["Respiratory rate", "22/min", "32/min with grunting", "24/min"],
      ["SpO2", "96% on room air", "87% on room air", "94% on 3 L/min nasal cannula"],
      ["Pain (0-10)", "9/10 chest, back, thighs", "10/10 pleuritic chest pain", "5/10 on PCA, sedation scale 2"],
      ["Breath sounds / respiratory", "Clear, shallow breaths", "New cough, crackles and decreased breath sounds right base", "Crackles right base persist, cough productive, splinting reduced"],
    ],
    labRows: [
      ["Hemoglobin / hematocrit", "13.5–17.5 g/dL / 41–53% (HbSS baseline 8.0)", "6.8 g/dL (L) / 20% (L)", "6.8 g/dL (L) pre-transfusion value; unit 1 of 2 infusing, repeat pending"],
      ["Reticulocyte count", "0.5–2.5%", "11.8% (H)", "11.5% (H)"],
      ["WBC / platelets", "4.5–11.0 / 150–400 x10^3/mcL", "19.8 (H) / 468 (H)", "20.4 (H) / 452 (H)"],
      ["LDH / total bilirubin", "LDH 140–280 U/L; bili 0.1–1.2 mg/dL", "LDH 780 U/L (H); bili 3.9 mg/dL (H)", "LDH 760 U/L (H); bili 3.8 mg/dL (H)"],
      ["ABG", "pH 7.35–7.45; PaO2 80–100; PaCO2 35–45", "Room air: pH 7.47 / PaCO2 30 / PaO2 54 mm Hg (C)", "On 3 L/min: pH 7.44 / PaCO2 34 / PaO2 68 mm Hg"],
      ["Chest radiograph", "Clear", "New right lower lobe infiltrate (C)", "Unchanged right lower lobe infiltrate; no effusion"],
      ["Creatinine", "0.7–1.3 mg/dL", "0.9 mg/dL", "1.0 mg/dL"],
    ],
    labsAndDiagnostics: [
      "Vaso-occlusive crisis (VOC): HbS polymerizes when deoxygenated (hypoxia, acidosis, dehydration, cold, infection, stress), sickling red cells adhere to endothelium and cause ischemic pain; diagnose clinically; labs show anemia, reticulocytosis (11.8%), elevated LDH and indirect bilirubin from hemolysis",
      "Acute chest syndrome (ACS) = new pulmonary infiltrate on chest radiograph plus fever, cough, chest pain, tachypnea, or hypoxia (SpO2 < 95% or drop of > 3%); it is the leading cause of death and ICU admission in adult SCD and can follow VOC, infection, fat embolism, or opioid-related hypoventilation",
      "A falling hemoglobin (7.4 to 6.8 g/dL), rising LDH, and rising WBC and platelets accompany ACS; send blood cultures, respiratory viral panel, type and screen with extended antigen phenotype (Rh, Kell, C, E) because alloimmunization is common",
      "Transfusion: simple PRBC transfusion for Hgb < 7 g/dL or symptomatic ACS (target Hgb about 9-10 g/dL, do not exceed 10 g/dL because blood viscosity rises and worsens sickling); exchange transfusion is preferred for severe ACS (SpO2 < 90% despite oxygen, rapid progression, multi-lobar disease); use leukoreduced, antigen-matched (Rh and Kell, and E-negative for this client) units",
      "Pain management per ASH 2020 guidelines: first opioid dose within 60 minutes of triage, reassess every 15-30 minutes, individualized dosing for opioid-tolerant clients, PCA after control; fluids at maintenance (or oral hydration) only, never aggressive hydration in ACS because pulmonary edema worsens lung injury",
      "Hydroxyurea increases fetal hemoglobin (HbF) to reduce sickling, VOC frequency, ACS, and mortality; it is myelosuppressive (monitor CBC, ANC, platelets) and teratogenic; other disease-modifying options include L-glutamine, crizanlizumab (selectin inhibitor), chronic transfusion, and curative stem-cell transplant or approved gene therapies",
    ],
    nursesNote0800:
      "22-year-old male with HbSS disease arrives with 18 hours of severe pain 9/10 in the chest, lower back, and both thighs that did not respond to oxycodone 10 mg x2 at home. He has had a cold for 4 days and has been drinking little. T 38.3 °C, HR 112/min, RR 22/min, BP 128/74 mm Hg, SpO2 96% on room air. Lungs clear but breathing shallow. Jaundiced sclerae. Abdomen soft. WBC 15.2, Hgb 7.4 g/dL (baseline 8.0), reticulocytes 11.8%, LDH 640 U/L. Blood bank notes anti-E antibody.",
    hpNote:
      "Sickle cell vaso-occlusive pain crisis with fever, likely precipitated by viral respiratory infection and dehydration. High risk for acute chest syndrome (chest pain, history of ACS, fever, URI). Functional asplenia: evaluate for bacteremia.",
    ordersText:
      "1. Hydromorphone 1.5 mg IV now (within 60 minutes of arrival), reassess pain and sedation every 15-30 minutes and repeat dosing as needed, then convert to hydromorphone PCA once pain controlled. 2. Oral/IV fluids at maintenance rate (about 100 mL/hr); avoid overhydration. 3. Continuous SpO2 monitoring; supplemental oxygen to keep SpO2 >= 95%. 4. Incentive spirometry 10 breaths every 1-2 hours while awake. 5. Blood cultures, CXR, type and screen with antigen-matched units (E-negative). 6. Ceftriaxone 2 g IV if febrile; acetaminophen 1 g PO for fever and pain adjunct. 7. Continue hydroxyurea and folic acid. 8. Warm packs to painful areas; no cold packs; no meperidine. 9. Notify provider for SpO2 < 94%, RR > 24, new chest pain, or fever > 39 °C.",
    nursesNote1015:
      "Client now has sharp pleuritic chest pain 10/10 with new productive cough. RR 32/min with grunting, SpO2 87% on room air, HR 128/min, T 39.2 °C. Decreased breath sounds and crackles at the right base. Chest radiograph shows a new right lower lobe infiltrate. ABG on room air: pH 7.47, PaCO2 30, PaO2 54 mm Hg. Hgb dropped to 6.8 g/dL, WBC 19.8, LDH 780 U/L. He is splinting and taking shallow breaths because of pain, and has received 3 doses of hydromorphone.",
    progressNote1130:
      "Diagnosis: acute chest syndrome. Oxygen via nasal cannula titrated to SpO2 94%, incentive spirometry coaching every hour, ceftriaxone plus azithromycin started, fluids reduced to maintenance, and antigen-matched E-negative leukoreduced PRBC transfusion started (unit 1 of 2 infusing; no transfusion reaction after the first 15 minutes). Hydromorphone PCA started with continuous capnography and sedation checks. Now SpO2 94% on 3 L/min, RR 24/min, HR 108/min, T 38.5 °C, pain 5/10, sedation 2. Hematology considering exchange transfusion if oxygenation worsens. Client asks if he can stop using the incentive spirometer since it hurts.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify severe chest, back, and thigh pain, fever, jaundice, Hgb 7.4, retic 11.8%, LDH 640, then new cough, pleuritic pain, grunting, SpO2 87%, RR 32, crackles at the right base, infiltrate on radiograph, PaO2 54, and Hgb 6.8.",
      analyzeCues:
        "Link HbS polymerization and vaso-occlusion to pain and hemolysis; recognize new infiltrate plus hypoxemia as acute chest syndrome; understand that splinting, over-sedation, and overhydration worsen atelectasis and pulmonary edema.",
      prioritizeHypotheses:
        "Acute chest syndrome with hypoxemic respiratory failure and worsening anemia is the highest priority, ahead of uncontrolled pain, jaundice, or hydroxyurea myelosuppression.",
      generateSolutions:
        "Supplemental oxygen to SpO2 >= 95%, incentive spirometry, empiric antibiotics, antigen-matched simple or exchange transfusion, maintenance-rate fluids, titrated opioid analgesia with monitoring, and early hematology/ICU involvement.",
      takeAction:
        "Apply oxygen, coach incentive spirometry every hour, hang antigen-matched PRBC with 15-minute vital signs, give antibiotics, manage pain with PCA and capnography, and restrict IV fluids to maintenance.",
      evaluateOutcomes:
        "Verify SpO2 >= 94%, RR under 24, defervescence, pain under 5/10 without oversedation, Hgb rising toward 9-10 g/dL, and radiographic improvement; reinforce incentive spirometry and hydroxyurea adherence.",
    },
    pharmacologyAndAntidotes: [
      "Opioids (hydromorphone, morphine, fentanyl): first dose within 60 minutes of arrival, reassess every 15-30 minutes, individualize doses for opioid-tolerant clients; use PCA with continuous SpO2/capnography; avoid meperidine (normeperidine seizure risk); naloxone 0.04-0.4 mg IV for respiratory depression; use bowel regimen and treat pruritus",
      "Hydroxyurea 15-35 mg/kg/day: raises HbF, reduces VOC and ACS; monitor CBC (hold for ANC < 2,000, platelets < 80,000, or Hgb < 4.5), teach contraception and sun protection; may continue during crisis unless counts fall",
      "Antibiotics for ACS: ceftriaxone plus azithromycin (covers S. pneumoniae, Mycoplasma, Chlamydophila); asplenic clients have high risk of encapsulated organism sepsis so fever of 38.5 °C or higher requires blood cultures and immediate antibiotics",
      "Transfusion principles: antigen-matched (Rh C/E, Kell) leukoreduced PRBC to limit alloimmunization and delayed hemolytic transfusion reaction (days 3-14: new pain, dark urine, falling Hgb); iron overload with chronic transfusion needs chelation (deferasirox)",
      "Adjuncts: NSAIDs (ketorolac) only short-term and with normal renal function; warm packs (not cold); folic acid 1 mg daily; vaccinations (pneumococcal, meningococcal, influenza) and penicillin prophylaxis in children; no routine oxygen above 95% unless hypoxemic",
    ],
    redFlagsAndComplications: [
      "Acute chest syndrome: fever, cough, SpO2 < 95%, new infiltrate, chest pain, grunting; can progress to ARDS/respiratory failure within hours",
      "Opioid-related hypoventilation and over-sedation causing atelectasis and worsening ACS; monitor RR, sedation score, and capnography",
      "Aplastic crisis (parvovirus B19: Hgb falling with reticulocytes < 1%), splenic sequestration (rapid Hgb drop with splenomegaly), and hyperhemolysis after transfusion",
      "Stroke (sudden weakness, speech change, severe headache): emergency; priapism > 4 hours is a urologic emergency; osteomyelitis (Salmonella) and avascular necrosis; leg ulcers",
      "Dehydration, hypoxia, cold, extreme exertion, infection, and altitude trigger sickling; avoid cold exposure and encourage 2-3 L/day fluids when well",
    ],
    q1Recognize: {
      abnormalCues: [
        "New pleuritic chest pain with productive cough, RR 32/min, and SpO2 87% on room air",
        "New right lower lobe infiltrate on radiograph with crackles and decreased breath sounds at the right base",
        "T 39.2 °C with WBC 19.8 and ABG PaO2 54 mm Hg",
        "Hemoglobin falling from 7.4 to 6.8 g/dL with LDH rising to 780 U/L",
      ],
      normalCues: [
        "Reticulocyte count of 11.8% and indirect bilirubin elevation as expected compensatory hemolysis in HbSS",
        "Creatinine 0.9 mg/dL with normal renal function at presentation",
      ],
    },
    q2Analyze: {
      col1Label: "Vaso-occlusive crisis and hemolysis",
      col2Label: "Acute chest syndrome",
      col3Label: "Complicating or aggravating factor",
      rows: [
        { text: "Pain 9/10 in chest, back, and thighs with Hgb 7.4, retic 11.8%, LDH 640, and indirect hyperbilirubinemia", col: "c1", explanation: "Sickled cells block microvasculature causing ischemic pain while chronic hemolysis produces anemia, reticulocytosis, and bilirubin elevation." },
        { text: "Jaundiced sclerae with total bilirubin 3.9 mg/dL", col: "c1", explanation: "Breakdown of fragile sickled erythrocytes releases heme that is converted to unconjugated bilirubin." },
        { text: "New RLL infiltrate, SpO2 87%, PaO2 54 mm Hg, grunting, and RR 32/min", col: "c2", explanation: "Pulmonary vaso-occlusion, infection, and inflammation cause ventilation-perfusion mismatch and hypoxemia; sickling in the lung worsens as oxygen falls." },
        { text: "Fever 39.2 °C, WBC 19.8, and a fall in hemoglobin to 6.8 g/dL", col: "c2", explanation: "Infection and acute hemolysis/sequestration accompany ACS and require antibiotics and transfusion." },
        { text: "Shallow splinted breaths after repeated hydromorphone doses and recent dehydration", col: "c3", explanation: "Pain splinting plus opioid hypoventilation promotes atelectasis and hypoxemia, and dehydration raises blood viscosity, all of which promote further sickling." },
      ],
    },
    q3Prioritize: {
      topRisk: "hypoxemic respiratory failure from acute chest syndrome",
      distractorRisks: ["Constipation from opioid analgesia", "Iron overload from transfusion", "Hydroxyurea-induced bone marrow suppression"],
      evidence1: "SpO2 87% on room air, PaO2 54 mm Hg, and RR 32/min with grunting",
      distractorEv1: ["Reticulocyte count of 11.8%", "Platelet count of 468 x10^3/mcL"],
      evidence2: "new right lower lobe infiltrate with fever 39.2 °C and Hgb falling to 6.8 g/dL",
      distractorEv2: ["Total bilirubin 3.9 mg/dL", "Anti-E alloantibody on file"],
    },
    q4Solutions: {
      indicated: [
        "Apply supplemental oxygen via nasal cannula to maintain SpO2 of at least 94% to 95% and coach incentive spirometry hourly.",
        "Give the prescribed IV antibiotics and prepare for antigen-matched, E-negative leukoreduced PRBC transfusion.",
        "Maintain IV fluids at the prescribed maintenance rate and monitor intake and output, lung sounds, and SpO2.",
        "Titrate IV opioid analgesia by PCA with continuous SpO2/capnography and sedation scoring and treat uncontrolled pain promptly.",
      ],
      contraindicated: [
        "Infuse a 2-liter normal saline bolus rapidly to hydrate the client.",
        "Administer meperidine 100 mg IM every 3 hours for pain.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Chest Syndrome Complicating Sickle Cell Vaso-Occlusive Crisis",
      distractorConditions: ["Aplastic Crisis", "Splenic Sequestration Crisis", "Community-Acquired Pneumonia in a Healthy Adult"],
      actions: [
        "Provide oxygen, hourly incentive spirometry, and IV antibiotics",
        "Administer antigen-matched PRBC transfusion and manage pain with monitored PCA and maintenance fluids",
      ],
      distractorActions: [
        "Apply cold packs to the chest and back",
        "Infuse rapid large-volume fluid bolus to dilute blood",
        "Withhold opioids to avoid respiratory depression",
      ],
      parameters: [
        "SpO2, respiratory rate, work of breathing, and ABG",
        "Hemoglobin, pain/sedation scores, temperature, and chest radiograph/breath sounds",
      ],
      distractorParameters: [
        "Serum PSA",
        "Fasting lipid panel",
        "Urine ketones only",
      ],
    },
    q6Evaluate: {
      effective: [
        "SpO2 improved from 87% on room air to 94% on 3 L/min nasal cannula with RR falling from 32 to 24/min",
        "Pain decreased from 10/10 to 5/10 with sedation score 2 on hydromorphone PCA",
        "Antigen-matched transfusion is infusing with no reaction and temperature trending down to 38.5 °C",
      ],
      ineffective: [
        "Client asks to stop incentive spirometry because of pain, requiring pain control and teaching that it prevents atelectasis",
        "Persisting crackles, low-grade fever, and need for oxygen mean ACS is not resolved and exchange transfusion remains a possibility",
      ],
      unrelated: "Client has no known drug allergies",
    },
  },

  /* ================================================================== */
  /* 45. ACUTE MYELOID LEUKEMIA (AML)                                    */
  /* ================================================================== */
  {
    no: 45,
    systemGroup: "8. Hematology / Oncology",
    system: "Hematology and Oncology",
    category: "Safety and Infection Control",
    topic: "Acute Myeloid Leukemia (AML)",
    title: "Case 45: Acute Myeloid Leukemia (AML) — Induction Chemotherapy Nadir with Febrile Neutropenia, Sepsis (ANC 90) & Severe Thrombocytopenia",
    difficulty: "advanced",
    summary:
      "A 61-year-old woman on day 10 of 7+3 induction chemotherapy for AML (cytarabine plus daunorubicin) has profound myelosuppression (ANC 410 falling to 90, platelets 16 then 12) and develops febrile neutropenia with septic hypotension (T 39.0 °C, BP 84/48 mm Hg, lactate 4.4 mmol/L), requiring cultures, antibiotics within 60 minutes, fluid resuscitation, platelet transfusion, and strict neutropenic precautions.",
    patient: {
      name: "Rosalind Achterberg",
      age: "61 years",
      gender: "Female",
      setting: "Inpatient Hematology / Oncology Unit",
      chiefComplaint: "Chills, weakness, and mouth soreness on day 10 of induction chemotherapy",
      history: "Newly diagnosed AML (intermediate risk, normal karyotype, FLT3-negative, NPM1-mutated) 10 days ago; double-lumen tunneled central venous catheter (right chest); weight 68 kg; hypertension; baseline LVEF 58%",
      meds: ["Cytarabine 100 mg/m2/day continuous IV infusion days 1-7 (completed)", "Daunorubicin 60 mg/m2 IV days 1-3 (completed)", "Acyclovir 400 mg PO BID", "Levofloxacin 500 mg PO daily", "Posaconazole 300 mg PO daily", "Ondansetron 8 mg PO q8h PRN"],
      allergies: "Adhesive tape (skin irritation); no known drug allergies",
      vitals: { Temperature: "37.7 °C (99.9 °F)", "Heart rate": "96/min", "Respiratory rate": "18/min", "Blood pressure": "118/72 mm Hg", SpO2: "97% on room air" },
    },
    vitalsTrend: [
      ["Temperature", "37.7 °C (99.9 °F)", "39.0 °C (102.2 °F) with rigors", "38.6 °C (101.5 °F)"],
      ["Heart rate", "96/min", "126/min", "108/min"],
      ["Blood pressure (MAP)", "118/72 mm Hg (MAP 87)", "84/48 mm Hg (MAP 60)", "102/62 mm Hg (MAP 75)"],
      ["Respiratory rate / SpO2", "18/min / 97% room air", "28/min / 93% room air", "22/min / 96% on 2 L/min NC"],
      ["Urine output", "50 mL/hr", "18 mL/hr", "48 mL/hr"],
      ["Skin / bleeding", "Scattered petechiae on legs, mild gingival oozing", "Mottled, cool; new petechiae on arms and chest", "Warm, petechiae unchanged, no overt bleeding"],
    ],
    labRows: [
      ["WBC / ANC", "WBC 4.5–11.0; ANC 1,500–8,000 cells/mcL", "WBC 0.4; ANC 90 (C) (profound neutropenia)", "WBC 0.4; ANC 90 (C)"],
      ["Hemoglobin", "12.0–15.5 g/dL", "7.4 g/dL (L)", "7.4 g/dL (L)"],
      ["Platelets", "150–400 x10^3/mcL", "12 (C)", "31 after platelet transfusion"],
      ["Lactate", "0.5–2.0 mmol/L", "4.4 mmol/L (H)", "2.3 mmol/L (H)"],
      ["Creatinine / BUN", "Cr 0.6–1.1 mg/dL; BUN 7–20 mg/dL", "Cr 1.4 (H) / BUN 28 (H)", "Cr 1.2 (H) / BUN 26 (H)"],
      ["Uric acid / K / Ca / Phos", "UA 2.4–6.0 mg/dL; K 3.5–5.0; Ca 8.5–10.2; Phos 2.5–4.5", "UA 4.1; K 3.6; Ca 8.8; Phos 3.4 (no tumor lysis)", "UA 3.9; K 3.4 (L); Ca 8.2 (L); Phos 3.0"],
      ["Blood cultures", "No growth", "3 sets drawn (each central line lumen and peripheral); pending", "Gram-negative rods in all bottles"],
    ],
    labsAndDiagnostics: [
      "AML is a clonal proliferation of myeloid blasts (>= 20% blasts in marrow or blood, or defining genetic lesion); marrow failure produces anemia (fatigue, pallor), thrombocytopenia (petechiae, bleeding), and neutropenia (infection); Auer rods, MPO positivity, and flow cytometry support diagnosis, and cytogenetics/molecular testing (FLT3, NPM1, TP53) determine risk and targeted therapy",
      "Standard '7+3' induction: continuous-infusion cytarabine for 7 days plus anthracycline (daunorubicin 60-90 mg/m2 or idarubicin 12 mg/m2) for 3 days; nadir occurs 7-14 days after, with expected profound pancytopenia lasting 2-4 weeks; FLT3-mutated disease adds midostaurin or quizartinib",
      "Neutropenia grading: ANC < 1,500 (mild), < 1,000 (moderate), < 500 (severe), < 100 (profound); febrile neutropenia = single oral temperature >= 38.3 °C or >= 38.0 °C sustained for 1 hour with ANC < 500 (or expected to fall < 500); it is an oncologic emergency with mortality rising with each hour antibiotic delay",
      "Febrile neutropenia management: assess ABCs, draw 2 sets of blood cultures (one from each central line lumen and one peripheral) without delaying antibiotics, lactate, CBC, CMP; start empiric anti-pseudomonal beta-lactam (cefepime, piperacillin-tazobactam, or meropenem) within 60 minutes; add vancomycin for hemodynamic instability, line infection, or skin/soft-tissue infection",
      "Platelet transfusion thresholds: prophylactic at < 10 x10^3/mcL (< 20 with fever/sepsis or high bleeding risk, < 50 before invasive procedure or with active bleeding); use irradiated, leukoreduced products; cytomegalovirus-safe products; red cells for Hgb < 7 g/dL (< 8 with cardiac disease)",
      "Cumulative anthracycline cardiotoxicity (dose-dependent cardiomyopathy): obtain baseline echo/MUGA (LVEF 58% here) and repeat as indicated; dexrazoxane is rarely used in AML; also monitor for tumor lysis syndrome early in therapy (high uric acid, K, phosphate, low Ca) and DIC in APL (a different subtype)",
    ],
    nursesNote0800:
      "61-year-old female on day 10 of 7+3 induction for AML, now at expected chemotherapy nadir. Reports fatigue, chills, and sore mouth with painful swallowing. T 37.7 °C, HR 96/min, BP 118/72 mm Hg, SpO2 97% on room air. Oral mucositis grade 2 with white plaques (concern for candidiasis). Scattered leg petechiae and mild gum oozing. Tunneled central line site clean and dry. Labs: WBC 0.6, ANC 410, Hgb 7.9 g/dL, platelets 16 x10^3/mcL, creatinine 0.8 mg/dL. Neutropenic precautions in effect (private room, hand hygiene, no fresh flowers, no rectal temperatures).",
    hpNote:
      "AML (intermediate risk, NPM1-mutated, FLT3-negative) on day 10 of induction chemotherapy with expected profound myelosuppression. Prophylactic acyclovir, levofloxacin, and posaconazole. Monitor for neutropenic fever, bleeding, and mucositis. Platelet transfusion for count < 10 or bleeding; consider < 20 if febrile.",
    ordersText:
      "1. Neutropenic precautions: private room, strict hand hygiene, no fresh flowers or plants, no rectal temperatures/suppositories/enemas, soft toothbrush. 2. Temperature every 4 hours; call provider for T >= 38.0 °C. 3. If febrile: blood cultures x2 (each central line lumen plus peripheral), lactate, CBC, CMP, urinalysis; give cefepime 2 g IV within 60 minutes; add vancomycin if unstable or line infection; 30 mL/kg isotonic crystalloid if hypotensive or lactate >= 4; norepinephrine if MAP < 65 after fluids. 4. Transfuse leukoreduced irradiated platelets for < 10 (< 20 if febrile) or bleeding; PRBC for Hgb < 7. 5. Continue acyclovir, levofloxacin (stop when empiric antibiotics begin), posaconazole. 6. Mouth care with saline/bicarbonate rinses every 4 hours. 7. Daily CBC, CMP, magnesium, phosphorus. 8. Avoid NSAIDs, aspirin, and IM injections.",
    nursesNote1015:
      "Client has shaking chills and rigors. T 39.0 °C, HR 126/min, RR 28/min, BP 84/48 mm Hg (MAP 60), SpO2 93% on room air. Skin cool and mottled; urine output 18 mL/hr. Confused to date. New petechiae on arms and chest. Central line site not red, but she has chills after the line was flushed. Stat labs: ANC 90, platelets 12, lactate 4.4 mmol/L, creatinine 1.4 mg/dL, Hgb 7.4 g/dL.",
    progressNote1130:
      "Blood cultures were drawn from each central line lumen and peripherally (3 sets), cefepime 2 g IV given within 45 minutes of recognition and vancomycin added, 2,040 mL (30 mL/kg) lactated Ringer's completed, and one apheresis platelet unit (irradiated, leukoreduced) transfused. Now BP 102/62 mm Hg (MAP 75), HR 108/min, T 38.6 °C, SpO2 96% on 2 L/min, urine output 48 mL/hr, lactate 2.3 mmol/L, platelets 31, ANC 90. Preliminary cultures show gram-negative rods in all bottles. Client is calmer and oriented. Her husband asks if he can bring her favorite fresh fruit salad and a bouquet of flowers.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify day 10 of 7+3 chemotherapy, ANC 410 falling to 90, platelets 16 to 12, petechiae and gum oozing, mucositis, then T 39.0 with rigors, HR 126, BP 84/48, RR 28, confusion, urine 18 mL/hr, and lactate 4.4.",
      analyzeCues:
        "Link cytarabine and daunorubicin marrow suppression to neutropenia, anemia, and thrombocytopenia; interpret fever in an ANC < 500 patient as infection until proven otherwise with a central line as a likely source; connect hypotension and lactate to septic shock.",
      prioritizeHypotheses:
        "Septic shock from febrile neutropenia is the priority, ahead of bleeding risk from thrombocytopenia, mucositis pain, and anthracycline cardiotoxicity.",
      generateSolutions:
        "Cultures then empiric anti-pseudomonal antibiotics within 60 minutes, 30 mL/kg crystalloid, vasopressor if needed, platelet transfusion for count < 20 with fever, continued neutropenic precautions, and avoidance of rectal procedures, NSAIDs, and IM injections.",
      takeAction:
        "Draw blood cultures from each central line lumen and peripherally, give cefepime and vancomycin without delay, run the fluid bolus, transfuse platelets per order, monitor MAP and urine output, and enforce neutropenic precautions.",
      evaluateOutcomes:
        "Confirm MAP >= 65, lactate under 2.0 trending, urine output >= 0.5 mL/kg/hr (34 mL/hr), defervescence trend, no active bleeding, and culture/sensitivity-directed antibiotics; teach food safety, infection and bleeding precautions, and visitor limits.",
    },
    pharmacologyAndAntidotes: [
      "Cefepime 2 g IV q8h (antipseudomonal beta-lactam) within 60 minutes of fever; add vancomycin (about 15-20 mg/kg q8-12h with troughs/AUC monitoring) for hypotension, catheter infection, or MRSA risk; stop levofloxacin prophylaxis when empiric therapy begins; monitor creatinine and neurotoxicity (cefepime encephalopathy with renal impairment)",
      "Cytarabine: causes myelosuppression, cerebellar toxicity at high doses (check gait/handwriting/nystagmus before each dose), conjunctivitis (steroid eye drops), and fever/rash (cytarabine syndrome); Daunorubicin: cardiotoxic (cumulative), red urine, severe extravasation injury (vesicant: stop infusion, aspirate, apply cold; dexrazoxane for anthracycline extravasation); baseline echo required",
      "Platelet transfusion (irradiated, leukoreduced): give for count < 10 x10^3/mcL (< 20 with fever, infection, or bleeding); avoid in HIT/TTP; observe for febrile non-hemolytic and allergic reactions; no IM injections, aspirin, NSAIDs, or rectal procedures",
      "Prophylaxis: acyclovir (HSV), levofloxacin (gram-negative) during profound neutropenia, and posaconazole (mold-active azole; monitor QTc and avoid interacting drugs like venetoclax dose adjustments); G-CSF is not routinely given in AML induction",
      "Tumor lysis prevention at induction: aggressive hydration, allopurinol or rasburicase (check G6PD) with monitoring of K, phosphate, calcium, and uric acid; later therapy options include venetoclax-azacitidine in older/unfit clients (TLS risk, tumor lysis labs) and allogeneic stem-cell transplant",
    ],
    redFlagsAndComplications: [
      "Febrile neutropenia with sepsis: any T >= 38.0 °C with ANC < 500 is an emergency; blunted signs of infection (no pus, minimal infiltrate), so rigors, hypotension, confusion, and tachypnea may be the only clues",
      "Bleeding from thrombocytopenia: petechiae, gingival bleeding, epistaxis, melena, headache with neurologic change (intracranial hemorrhage); check platelets and avoid trauma",
      "Hyperleukocytosis/leukostasis at diagnosis (WBC > 100 x10^3/mcL: dyspnea, hypoxia, headache, visual change) and tumor lysis syndrome (hyperkalemia, hyperphosphatemia, hyperuricemia, hypocalcemia, AKI)",
      "DIC with acute promyelocytic leukemia (t(15;17)): start ATRA immediately; anthracycline cardiomyopathy (dyspnea, edema, falling LVEF), and mucositis with oral/esophageal candidiasis",
      "Differentiation syndrome (with IDH/FLT3 inhibitors or ATRA): fever, dyspnea, pulmonary infiltrates, weight gain, and edema; treat with dexamethasone",
    ],
    q1Recognize: {
      abnormalCues: [
        "T 39.0 °C with rigors in a client with ANC of 90 cells/mcL on day 10 of induction chemotherapy",
        "BP 84/48 mm Hg, HR 126/min, RR 28/min, urine output 18 mL/hr, and new confusion",
        "Lactate 4.4 mmol/L and creatinine rising from 0.8 to 1.4 mg/dL",
        "Platelet count of 12 x10^3/mcL with new petechiae on the arms and chest",
      ],
      normalCues: [
        "Central line insertion site clean, dry, and without erythema or drainage",
        "Uric acid 4.1 mg/dL, potassium 3.6 mEq/L, and phosphate 3.4 mg/dL with no tumor lysis",
      ],
    },
    q2Analyze: {
      col1Label: "Chemotherapy-induced myelosuppression",
      col2Label: "Septic shock from febrile neutropenia",
      col3Label: "Bleeding / thrombocytopenia risk",
      rows: [
        { text: "ANC 410 falling to 90 cells/mcL on day 10 after cytarabine and daunorubicin", col: "c1", explanation: "7+3 destroys proliferating leukemic and normal marrow precursors, producing a predictable nadir 7-14 days later with profound neutropenia." },
        { text: "Hemoglobin 7.9 to 7.4 g/dL and fatigue with pallor", col: "c1", explanation: "Erythroid suppression and marrow failure cause anemia; transfuse for Hgb < 7 g/dL or symptoms." },
        { text: "T 39.0 °C with rigors, BP 84/48 mm Hg, HR 126/min, lactate 4.4 mmol/L", col: "c2", explanation: "Without neutrophils, bacteria (often from gut translocation or the central line) disseminate, triggering a systemic inflammatory response, vasodilation, and hypoperfusion." },
        { text: "Gram-negative rods in all blood culture bottles and urine output 18 mL/hr", col: "c2", explanation: "Gram-negative bacteremia with Pseudomonas coverage needs are why cefepime-class therapy is required within 60 minutes, and low urine output reflects septic AKI." },
        { text: "Platelets 12 x10^3/mcL with petechiae and gingival oozing", col: "c3", explanation: "Platelet counts under 20 (with fever) place the client at risk for spontaneous mucosal and intracranial bleeding and warrant transfusion; avoid IM injections and NSAIDs." },
      ],
    },
    q3Prioritize: {
      topRisk: "septic shock from gram-negative bacteremia in profound neutropenia",
      distractorRisks: ["Tumor lysis syndrome", "Anthracycline-induced heart failure", "Oral mucositis pain with poor intake"],
      evidence1: "T 39.0 °C with rigors and ANC of 90 cells/mcL",
      distractorEv1: ["Hemoglobin 7.4 g/dL", "Platelet count of 12 x10^3/mcL"],
      evidence2: "BP 84/48 mm Hg, lactate 4.4 mmol/L, urine output 18 mL/hr, and confusion",
      distractorEv2: ["Uric acid 4.1 mg/dL", "Baseline LVEF 58%"],
    },
    q4Solutions: {
      indicated: [
        "Obtain blood cultures from each central line lumen and one peripheral site, then administer the prescribed cefepime (and vancomycin) within 60 minutes without waiting for results.",
        "Infuse the prescribed 30 mL/kg isotonic crystalloid and monitor MAP, urine output, and lactate; notify the provider if MAP stays below 65 mm Hg.",
        "Transfuse irradiated, leukoreduced platelets as ordered and monitor for petechiae, bleeding, and transfusion reaction.",
        "Maintain neutropenic precautions, strict hand hygiene, and avoid rectal temperatures, NSAIDs, and IM injections.",
      ],
      contraindicated: [
        "Take a rectal temperature to confirm the fever before notifying the provider.",
        "Administer aspirin 650 mg PO for the fever and rigors.",
      ],
    },
    q5Bowtie: {
      condition: "Septic Shock from Febrile Neutropenia during AML Induction Chemotherapy",
      distractorConditions: ["Tumor Lysis Syndrome", "Disseminated Intravascular Coagulation from APL", "Cytarabine Cerebellar Toxicity"],
      actions: [
        "Draw cultures and give IV cefepime plus vancomycin within 60 minutes",
        "Give 30 mL/kg isotonic crystalloid, transfuse platelets as ordered, and maintain neutropenic precautions",
      ],
      distractorActions: [
        "Wait for culture results before starting antibiotics",
        "Give acetaminophen and recheck temperature in 4 hours",
        "Administer ibuprofen and place a rectal suppository",
      ],
      parameters: [
        "Blood pressure/MAP, heart rate, urine output, and serum lactate",
        "Temperature, ANC/platelet count, blood culture results, and signs of bleeding",
      ],
      distractorParameters: [
        "Serum PSA and urine ketones",
        "Hemoglobin A1c",
        "Liver span by percussion only",
      ],
    },
    q6Evaluate: {
      effective: [
        "MAP improved from 60 to 75 mm Hg with heart rate down from 126 to 108/min",
        "Lactate cleared from 4.4 to 2.3 mmol/L and urine output recovered to 48 mL/hr",
        "Platelets rose from 12 to 31 x10^3/mcL with no overt bleeding and the client is oriented",
      ],
      ineffective: [
        "ANC remains 90 cells/mcL with gram-negative bacteremia and persistent fever of 38.6 °C, requiring continued IV antibiotics and neutropenic precautions",
        "Husband plans to bring fresh flowers and a fresh fruit salad, requiring teaching about neutropenic food and plant restrictions",
      ],
      unrelated: "Client has an adhesive tape sensitivity",
    },
  },
];
