import type { RawCaseSpec } from "./cases-45-research";

export const RAW_SPECS_F: RawCaseSpec[] = [
  /* ================================================================== */
  /* 22. CORONARY ARTERY DISEASE (CAD)                                   */
  /* ================================================================== */
  {
    no: 22,
    systemGroup: "4. Cardiovascular System",
    system: "Cardiovascular",
    category: "Physiological Adaptation",
    topic: "Coronary Artery Disease (CAD)",
    title: "Case 22: Coronary Artery Disease (CAD) — Unstable Plaque NSTEMI, Rising Troponin, Sildenafil-Nitrate Interaction & Early PCI",
    difficulty: "difficult",
    summary:
      "A 61-year-old man with known CAD presents with 40 minutes of rest chest pressure, ST-segment depression and a rising troponin I (0.62 to 2.90 ng/mL) consistent with a non-ST-elevation myocardial infarction. He took sildenafil about 11 hours earlier, so sublingual nitroglycerin must be withheld, and refractory pain with dynamic ECG changes leads to an immediate invasive strategy with drug-eluting stent placement.",
    patient: {
      name: "Raymond Castellano",
      age: "61 years",
      gender: "Male",
      setting: "Emergency Department to Cardiac Catheterization Laboratory and Telemetry Unit",
      chiefComplaint: "Crushing substernal pressure at rest for 40 minutes, radiating to the left jaw, with sweating and nausea",
      history:
        "Chronic stable angina for 2 years, hypertension, hyperlipidemia, type 2 diabetes mellitus, 40-pack-year smoker, father had a myocardial infarction at age 52; weight 88 kg",
      meds: [
        "Aspirin 81 mg PO daily",
        "Atorvastatin 20 mg PO daily",
        "Metoprolol tartrate 50 mg PO BID",
        "Lisinopril 10 mg PO daily",
        "Metformin 1,000 mg PO BID",
        "Sildenafil 50 mg PO PRN (last dose taken at 2100 last night, about 11 hours before arrival)",
      ],
      allergies: "Codeine (nausea and vomiting; intolerance, not true allergy)",
      vitals: {
        Temperature: "36.9 °C (98.4 °F)",
        "Heart rate": "98/min",
        "Respiratory rate": "22/min",
        "Blood pressure": "158/94 mm Hg",
        SpO2: "95% on room air",
      },
    },
    vitalsTrend: [
      ["Chest pain (0–10)", "8/10 crushing pressure, radiating to left jaw", "9/10 unrelieved by rest, diaphoretic", "0/10 (1/10 mild soreness at right wrist site)"],
      ["Heart rate", "98/min", "104/min", "72/min"],
      ["Blood pressure", "158/94 mm Hg", "146/88 mm Hg", "128/76 mm Hg"],
      ["SpO2", "95% on room air", "94% on room air", "98% on room air"],
      ["12-lead ECG", "ST depression 1 mm V4–V6, T-wave inversion; no ST elevation", "ST depression deepened to 2 mm V3–V6; no ST elevation", "ST segments near isoelectric; no new dysrhythmia"],
    ],
    labRows: [
      ["Troponin I", "< 0.04 ng/mL", "2.90 ng/mL (C)", "11.60 ng/mL (C) (peak after PCI)"],
      ["CK-MB", "0–5 ng/mL", "21.0 ng/mL (H)", "38.2 ng/mL (H) (after PCI)"],
      ["LDL cholesterol", "Goal < 70 mg/dL in established ASCVD (< 55 mg/dL very high risk)", "164 mg/dL (H)", "Not repeated; atorvastatin increased to 80 mg"],
      ["aPTT", "25–35 sec (heparin goal 50–70 sec)", "54 sec (therapeutic on heparin infusion)", "58 sec (therapeutic)"],
      ["Serum creatinine / Potassium", "0.7–1.3 mg/dL / 3.5–5.0 mEq/L", "1.1 mg/dL / 4.1 mEq/L", "1.2 mg/dL / 4.2 mEq/L (after contrast)"],
    ],
    labsAndDiagnostics: [
      "Troponin I/T is the most sensitive and specific marker of myocardial necrosis: it rises 2–3 hours after injury, peaks at 12–24 hours and stays elevated 7–10 days. Serial values (0, 3 and 6 hours, or per high-sensitivity 0/1-hour algorithm) with a rise and/or fall above the 99th percentile confirm MI. Here 0.62 then 2.90 ng/mL with symptoms equals NSTEMI.",
      "12-lead ECG within 10 minutes of arrival: ST elevation (new in 2 contiguous leads) means STEMI and needs reperfusion within 90 minutes door-to-balloon. ST depression or T-wave inversion with a positive troponin means NSTEMI; ST depression with a negative troponin means unstable angina. Repeat ECG with any pain change.",
      "Atherosclerosis pathophysiology: endothelial injury (smoking, hyperglycemia, hypertension, LDL) leads to LDL oxidation, foam cells, fatty streak, fibrous plaque and thin-cap rupture, which causes platelet-rich thrombus and sudden subtotal occlusion. Stable angina = fixed stenosis (> 70%) with predictable exertional pain relieved by rest or nitroglycerin; unstable angina/NSTEMI = rest pain, new-onset pain or crescendo pattern.",
      "Lipid goals and risk reduction: LDL-C < 70 mg/dL (ideally < 55 mg/dL) in established CAD using high-intensity statin (atorvastatin 40–80 mg or rosuvastatin 20–40 mg) plus ezetimibe or PCSK9 inhibitor if needed; HbA1c < 7%; BP < 130/80 mm Hg; smoking cessation; Mediterranean-style diet; 150 min/week moderate activity after cardiac rehabilitation clearance.",
      "Early invasive strategy: coronary angiography within 2 hours for very-high-risk NSTE-ACS (refractory chest pain, hemodynamic or electrical instability, acute heart failure) or within 24 hours for high-risk features (rising troponin, dynamic ST changes, GRACE score > 140). Radial access reduces bleeding; typical finding is a 90–95% proximal LAD lesion treated with a drug-eluting stent.",
    ],
    nursesNote0800:
      "61-year-old male arrives by EMS with crushing substernal pressure (8/10) radiating to the left jaw that began 40 minutes ago at rest, with diaphoresis and nausea. Skin is cool and clammy. BP 158/94 mm Hg, HR 98/min, RR 22/min, SpO2 95% on room air. Initial 12-lead ECG shows 1 mm ST depression in V4–V6 with T-wave inversion and no ST elevation. Client states he took sildenafil 50 mg at 2100 last night and does not have a nitroglycerin prescription at home. Initial troponin I is 0.62 ng/mL.",
    hpNote:
      "Acute coronary syndrome, NSTEMI, on a background of chronic stable CAD with multiple risk factors (diabetes, hypertension, hyperlipidemia with LDL 164 mg/dL, tobacco use, premature family history). Sildenafil taken within 24 hours is an absolute contraindication to nitrates.",
    ordersText:
      "1. Continuous telemetry, 12-lead ECG now and with any change in pain, serial troponin I at 0 and 3 hours. 2. Aspirin 324 mg non-enteric-coated tablets, chewed, now. 3. Supplemental oxygen only if SpO2 < 90%. 4. Nitroglycerin 0.4 mg SL q5min x 3 for chest pain ONLY if SBP > 90 mm Hg AND no phosphodiesterase-5 inhibitor within 24 hours (sildenafil) or 48 hours (tadalafil). 5. Unfractionated heparin 60 units/kg IV bolus (maximum 4,000 units) then 12 units/kg/hour (maximum 1,000 units/hour), aPTT 50–70 sec. 6. Ticagrelor 180 mg PO load, then 90 mg BID (keep aspirin maintenance at 81 mg). 7. Atorvastatin 80 mg PO now. 8. Notify interventional cardiology; NPO; hold metformin for 48 hours after contrast per protocol. 9. Defibrillator at bedside.",
    nursesNote1015:
      "Nitroglycerin was withheld at 0805 because of sildenafil use 11 hours earlier, and the provider was notified. Despite aspirin, heparin and ticagrelor, the client now reports 9/10 crushing pain not relieved by rest, is pale and diaphoretic, HR 104/min, BP 146/88 mm Hg. Repeat ECG shows ST depression deepening to 2 mm in V3–V6. Repeat troponin I is 2.90 ng/mL and CK-MB 21.0 ng/mL. Cardiology classifies him as very-high-risk NSTE-ACS (refractory pain, dynamic ST changes) and the cath lab is activated for immediate coronary angiography.",
    progressNote1130:
      "Right radial coronary angiography revealed a 95% proximal LAD stenosis with a ruptured plaque and thrombus; a drug-eluting stent was deployed with TIMI 3 flow restored. A TR band with 12 mL air is in place at the right wrist. Client reports pain 0/10 (1/10 wrist soreness). HR 72/min, BP 128/76 mm Hg, SpO2 98% on room air, ECG ST segments near baseline. Right radial pulse is palpable, hand is warm and pink with capillary refill < 2 seconds and no hematoma. Client asks if he can stop ticagrelor once he feels well and if he may still use sildenafil.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify rest chest pressure radiating to the jaw with diaphoresis, ST depression 1 mm V4–V6, troponin I 0.62 ng/mL, LDL 164 mg/dL, multiple CAD risk factors, and sildenafil taken 11 hours earlier.",
      analyzeCues:
        "Link plaque rupture and thrombus to NSTEMI, link rising troponin and dynamic ST depression to ongoing myocardial necrosis, and recognize that sildenafil plus nitroglycerin causes profound cGMP-mediated vasodilation and hypotension.",
      prioritizeHypotheses:
        "Prioritize progression of unrelieved ischemia to STEMI, ventricular fibrillation, cardiogenic shock or sudden cardiac death.",
      generateSolutions:
        "Withhold nitroglycerin and report sildenafil use, chew aspirin 324 mg, start P2Y12 inhibitor and heparin, prepare for early invasive angiography/PCI, start high-intensity statin.",
      takeAction:
        "Hold SL nitroglycerin, give antiplatelet and anticoagulant therapy as ordered, keep defibrillator ready, prepare the client for the catheterization laboratory, and monitor the radial access site after PCI.",
      evaluateOutcomes:
        "Confirm pain 0/10, normalized ST segments, stable vitals, intact distal radial perfusion without hematoma, and teaching that dual antiplatelet therapy must not be stopped early and that nitrates and PDE-5 inhibitors must not be combined.",
    },
    pharmacologyAndAntidotes: [
      "Nitroglycerin SL 0.4 mg: venodilator that lowers preload and myocardial oxygen demand. Give while seated, q5 min x 3 (call 911 if pain persists 5 minutes after the first dose). Contraindicated with SBP < 90 mm Hg, right ventricular infarct, severe aortic stenosis, and sildenafil/vardenafil within 24 hours or tadalafil within 48 hours (life-threatening hypotension). Store in the original dark glass bottle; replace every 6 months; tablet should sting or tingle under the tongue.",
      "Aspirin 162–325 mg chewed non-enteric-coated, then 81 mg daily indefinitely: irreversibly inhibits platelet COX-1 and thromboxane A2. Hold and report GI bleeding or active hemorrhage. Dual antiplatelet therapy (aspirin plus ticagrelor 90 mg BID or clopidogrel 75 mg daily) for at least 12 months after drug-eluting stent. Ticagrelor common effects: dyspnea, bradyarrhythmias; maintain aspirin dose at 100 mg or less.",
      "Unfractionated heparin (ACS protocol 60 units/kg bolus max 4,000 units, then 12 units/kg/hr max 1,000 units/hr): activates antithrombin III; monitor aPTT (50–70 sec), platelet count for heparin-induced thrombocytopenia (fall > 50% on day 5–10), and bleeding. Antidote: protamine sulfate (1 mg per 100 units of heparin given in the last 2–3 hours, maximum 50 mg), infused slowly to avoid hypotension and anaphylaxis.",
      "Beta-blocker (metoprolol): reduces heart rate, contractility and oxygen demand; start oral therapy within 24 hours if no heart failure, low-output state, PR > 0.24 sec, second/third degree block or bronchospasm. Hold for HR < 60 or SBP < 100. Do not stop abruptly (rebound tachycardia and angina).",
      "High-intensity statin (atorvastatin 40–80 mg): stabilizes plaque and lowers LDL by about 50%; report muscle pain with dark urine (rhabdomyolysis) and check liver enzymes; avoid grapefruit in large quantities. ACE inhibitor started when LVEF < 40%, diabetes, or hypertension. Morphine is used cautiously (can delay oral P2Y12 absorption and mask symptoms) and is not first-line when nitrates are contraindicated.",
    ],
    redFlagsAndComplications: [
      "Ventricular fibrillation or pulseless ventricular tachycardia within the first 24–48 hours of MI: immediate unsynchronized defibrillation and CPR; keep K 4.0 mEq/L or higher and Mg 2.0 mg/dL or higher",
      "Cardiogenic shock (SBP < 90, cool clammy skin, oliguria, new S3, pulmonary edema) or acute mitral regurgitation from papillary muscle dysfunction (new holosystolic apical murmur)",
      "Access-site complications after PCI: radial hematoma, loss of radial pulse or hand pallor/coolness (radial artery occlusion), retroperitoneal bleed with femoral access (back/flank pain, hypotension)",
      "Contrast-induced nephropathy (creatinine rises 0.5 mg/dL or 25% within 48–72 hours): encourage fluids, hold metformin 48 hours, monitor urine output and creatinine",
      "Stent thrombosis after early discontinuation of dual antiplatelet therapy, presenting as abrupt recurrent MI; instruct the client never to stop ticagrelor or aspirin without cardiologist approval",
    ],
    q1Recognize: {
      abnormalCues: [
        "Crushing 8/10 substernal pressure at rest radiating to the left jaw with diaphoresis and cool clammy skin",
        "Troponin I 0.62 ng/mL (reference < 0.04) with ST depression and T-wave inversion in leads V4–V6",
        "LDL cholesterol 164 mg/dL with diabetes, hypertension, 40-pack-year smoking and premature family history of MI",
        "Sildenafil 50 mg taken at 2100 the night before arrival (about 11 hours earlier)",
      ],
      normalCues: [
        "SpO2 95% on room air without respiratory distress",
        "Serum potassium 4.1 mEq/L and creatinine 1.1 mg/dL (within normal limits)",
      ],
    },
    q2Analyze: {
      col1Label: "Acute myocardial injury (NSTEMI) from plaque rupture",
      col2Label: "Chronic atherosclerotic risk burden",
      col3Label: "Medication safety and anticoagulation considerations",
      rows: [
        { text: "Troponin I rising from 0.62 to 2.90 ng/mL", col: "c1", explanation: "A rise above the 99th percentile with symptoms confirms myocardial cell necrosis; the rising pattern shows ongoing injury from a thrombus partly occluding the coronary artery." },
        { text: "ST depression deepening from 1 mm to 2 mm in V3–V6 with no ST elevation", col: "c1", explanation: "Subendocardial ischemia from a non-completely occluded artery produces ST depression; dynamic change with refractory pain defines very-high-risk NSTE-ACS requiring immediate angiography." },
        { text: "LDL 164 mg/dL, 40-pack-year smoking, type 2 diabetes and father with MI at age 52", col: "c2", explanation: "Dyslipidemia, tobacco, hyperglycemia and genetics injure the endothelium and drive lipid-rich plaque formation, explaining the accelerated atherosclerosis and unstable plaque." },
        { text: "Sildenafil 50 mg taken about 11 hours ago", col: "c3", explanation: "PDE-5 inhibitors potentiate nitric-oxide–cGMP vasodilation; adding nitroglycerin within 24 hours (48 hours for tadalafil) can cause severe, refractory hypotension and coronary hypoperfusion, so nitroglycerin is withheld." },
        { text: "Heparin bolus capped at 4,000 units and infusion capped at 1,000 units/hour for an 88-kg client", col: "c3", explanation: "ACS dosing is weight-based (60 units/kg and 12 units/kg/hr) but has maximum caps to limit major bleeding; aPTT 50–70 sec is the target and the antidote is protamine." },
      ],
    },
    q3Prioritize: {
      topRisk: "progression of unrelieved ischemia to STEMI, ventricular fibrillation or cardiogenic shock",
      distractorRisks: [
        "pulmonary embolism with acute right heart strain",
        "acute cholecystitis with referred pain",
        "contrast-induced allergic reaction",
      ],
      evidence1: "troponin I rising from 0.62 to 2.90 ng/mL with ST depression deepening to 2 mm in V3–V6",
      distractorEv1: ["SpO2 of 95% on room air", "serum potassium of 4.1 mEq/L"],
      evidence2: "crushing pain that remains 9/10 at rest despite aspirin, heparin and ticagrelor",
      distractorEv2: ["family history of a father with MI at age 52", "daily metformin use"],
    },
    q4Solutions: {
      indicated: [
        "Withhold sublingual nitroglycerin because sildenafil was taken within 24 hours and notify the provider.",
        "Have the client chew aspirin 324 mg (non-enteric-coated) and administer ticagrelor 180 mg and weight-based heparin as ordered.",
        "Keep continuous telemetry with a defibrillator at the bedside, repeat the 12-lead ECG with pain changes, and prepare for immediate cardiac catheterization (consent, NPO, access site prep).",
        "Reserve supplemental oxygen for SpO2 below 90% and continue serial troponin and aPTT monitoring.",
      ],
      contraindicated: [
        "Administer nitroglycerin 0.4 mg SL every 5 minutes for three doses to relieve the 9/10 chest pain.",
        "Have the client swallow an enteric-coated aspirin 81 mg tablet whole because he already took his daily aspirin.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Non-ST-Elevation Myocardial Infarction (NSTEMI) from Unstable Coronary Plaque",
      distractorConditions: ["Stable Angina Pectoris", "Acute Pericarditis", "Aortic Dissection"],
      actions: [
        "Give chewed aspirin 324 mg, P2Y12 inhibitor and weight-based heparin while withholding nitroglycerin because of recent sildenafil",
        "Keep telemetry and defibrillator ready and prepare for early invasive coronary angiography with PCI",
      ],
      distractorActions: [
        "Administer nitroglycerin 0.4 mg SL immediately for chest pain",
        "Administer alteplase intravenously for ST depression",
        "Apply a non-rebreather mask at 15 L/min regardless of SpO2",
      ],
      parameters: [
        "Serial troponin, 12-lead ECG ST-segment changes and chest pain score",
        "Blood pressure, heart rhythm, aPTT and bleeding or access-site assessment",
      ],
      distractorParameters: [
        "Serum amylase and lipase",
        "Peak expiratory flow rate",
        "ASO titer and urine specific gravity",
      ],
    },
    q6Evaluate: {
      effective: [
        "Chest pain decreased from 9/10 to 0/10 with ST segments returning near the isoelectric baseline",
        "Heart rate 72/min and blood pressure 128/76 mm Hg after PCI, with no dysrhythmia on telemetry",
        "Right radial pulse palpable, hand warm and pink with capillary refill under 2 seconds and no wrist hematoma",
      ],
      ineffective: [
        "Client asks if he can stop ticagrelor when he feels well and may resume sildenafil, which shows a knowledge deficit about dual antiplatelet therapy and nitrate-PDE-5 inhibitor danger",
        "LDL cholesterol remains 164 mg/dL, requiring high-intensity statin and lifestyle and smoking-cessation counseling",
      ],
      unrelated: "Client has a documented codeine intolerance (nausea and vomiting)",
    },
  },

  /* ================================================================== */
  /* 23. AORTIC DISSECTION                                               */
  /* ================================================================== */
  {
    no: 23,
    systemGroup: "4. Cardiovascular System",
    system: "Cardiovascular",
    category: "Reduction of Risk Potential",
    topic: "Aortic Dissection",
    title: "Case 23: Aortic Dissection — Acute Stanford Type A, Tearing Pain, Arm BP Differential & Beta-Blocker-First Impulse Control",
    difficulty: "advanced",
    summary:
      "A 58-year-old man with poorly controlled hypertension presents with abrupt tearing interscapular pain, a 48 mm Hg systolic difference between arms and a new diastolic murmur. CT angiography confirms an acute Stanford type A dissection; the nurse must give an IV beta-blocker before any vasodilator, avoid anticoagulants, and recognize left-leg and renal malperfusion while awaiting emergency surgery.",
    patient: {
      name: "Desmond Hargrove",
      age: "58 years",
      gender: "Male",
      setting: "Emergency Department to Cardiac Surgery Pre-operative Holding",
      chiefComplaint: "Sudden, severe 'ripping' pain between the shoulder blades that started while lifting a heavy box",
      history:
        "Hypertension for 15 years with poor adherence, 30-pack-year smoker, no prior chest pain or cardiac surgery; weight 90 kg",
      meds: ["Amlodipine 10 mg PO daily (missed for 2 weeks)", "Hydrochlorothiazide 25 mg PO daily (missed)"],
      allergies: "No known allergies",
      vitals: {
        Temperature: "36.8 °C (98.2 °F)",
        "Heart rate": "112/min",
        "Respiratory rate": "22/min",
        "Blood pressure": "Right arm 196/112 mm Hg; left arm 148/84 mm Hg",
        SpO2: "96% on room air",
      },
    },
    vitalsTrend: [
      ["Pain (0–10)", "9/10 tearing interscapular", "8/10 plus new left flank and left leg pain", "3/10 after IV fentanyl titration"],
      ["Heart rate", "112/min", "64/min on esmolol infusion", "58/min on esmolol infusion"],
      ["Blood pressure (right arm / arterial line)", "196/112 mm Hg (left arm 148/84)", "118/68 mm Hg", "110/62 mm Hg"],
      ["Peripheral pulses / perfusion", "Right radial 3+, left radial 1+; early diastolic murmur at left sternal border", "Left femoral, popliteal and pedal pulses absent; left leg pale, cool, mottled", "Unchanged: left leg pulseless and cool; Doppler signal absent"],
      ["Urine output (hourly)", "45 mL/hr", "10 mL/hr", "15 mL/hr"],
    ],
    labRows: [
      ["D-dimer", "< 500 ng/mL FEU", "4,850 ng/mL FEU (H)", "Not repeated"],
      ["Troponin I", "< 0.04 ng/mL", "0.03 ng/mL (normal)", "0.04 ng/mL (normal)"],
      ["Serum creatinine", "0.7–1.3 mg/dL", "2.6 mg/dL (H) [baseline 1.2]", "3.1 mg/dL (H)"],
      ["Lactate", "0.5–2.0 mmol/L", "4.4 mmol/L (C)", "3.8 mmol/L (C)"],
      ["Hemoglobin", "13.5–17.5 g/dL", "13.1 g/dL (L)", "12.6 g/dL (L)"],
    ],
    labsAndDiagnostics: [
      "CT angiography (CTA) of chest/abdomen/pelvis is the preferred first-line test in a stable client: shows the intimal flap, true and false lumens and branch-vessel involvement. Transesophageal echocardiography (TEE) is used in unstable clients and shows aortic regurgitation and pericardial effusion. MRI is reserved for stable follow-up. Chest radiograph may show a widened mediastinum (> 8 cm; here 9.4 cm), left pleural effusion and a displaced calcium sign.",
      "Stanford classification: Type A involves the ascending aorta (surgical emergency, mortality rises 1–2% per hour in the first 48 hours); Type B involves only the descending aorta distal to the left subclavian (usually managed medically with anti-impulse therapy unless complicated by malperfusion, rupture or refractory pain). DeBakey I = ascending through the arch and descending aorta (this client, extending to the left iliac).",
      "Classic presentation: abrupt maximal-onset tearing or ripping pain in the anterior chest (type A) or interscapular back (type B) that migrates as the dissection propagates; pulse deficit or arm systolic BP difference > 20 mm Hg; new diastolic decrescendo murmur of aortic regurgitation; syncope, stroke symptoms or paraplegia from branch-vessel occlusion; hypotension suggests tamponade, rupture or severe AR.",
      "D-dimer < 500 ng/mL helps exclude dissection in low-risk clients; this client's value of 4,850 ng/mL and normal troponin (0.03 ng/mL) with no ST elevation distinguish dissection from acute MI. Risk factors: hypertension (most common), connective tissue disease (Marfan, Ehlers-Danlos), bicuspid aortic valve, cocaine or amphetamine use, pregnancy, aortic aneurysm, and trauma.",
      "Anti-impulse therapy goal: heart rate below 60/min and SBP 100–120 mm Hg (use the arm with the higher reading or a radial arterial line) to reduce aortic wall shear stress (dP/dt, the rate of pressure rise with each ejection). Surgical repair of type A: ascending aorta graft replacement, with or without aortic valve resuspension or replacement.",
    ],
    nursesNote0800:
      "58-year-old male arrives with sudden 9/10 tearing pain between the shoulder blades that began 1 hour ago. He is pale, diaphoretic and anxious. Right arm BP 196/112 mm Hg, left arm BP 148/84 mm Hg, HR 112/min, RR 22/min, SpO2 96% on room air. Right radial pulse 3+, left radial pulse 1+. A new early diastolic decrescendo murmur is heard at the left sternal border. 12-lead ECG shows sinus tachycardia with left ventricular hypertrophy and no ST elevation. Troponin I is 0.03 ng/mL, D-dimer 4,850 ng/mL FEU. CXR shows mediastinal widening (9.4 cm). CTA confirms an acute Stanford type A dissection from the aortic root extending to the left common iliac artery.",
    hpNote:
      "Acute Stanford type A (DeBakey I) aortic dissection with probable aortic regurgitation in a client with long-standing uncontrolled hypertension. Emergency cardiothoracic surgery consulted. Medical stabilization with anti-impulse therapy while awaiting the operating room. Anticoagulants, antiplatelets and thrombolytics are contraindicated.",
    ordersText:
      "1. Two large-bore IV lines and arterial line (use the arm with the higher BP); continuous ECG and SpO2 monitoring. 2. Esmolol 500 mcg/kg IV bolus over 1 minute, then infusion 50–300 mcg/kg/min titrated to HR < 60/min FIRST. 3. After heart rate control, nicardipine 5 mg/hr IV (increase by 2.5 mg/hr every 5–15 minutes, maximum 15 mg/hr) to SBP 100–120 mm Hg. 4. Fentanyl 25–50 mcg IV every 5–10 minutes PRN for pain. 5. NO aspirin, heparin, clopidogrel or thrombolytics. 6. Type and crossmatch 6 units packed red blood cells. 7. STAT cardiothoracic surgery consult; NPO. 8. Hourly urine output, neurovascular checks (pulses, color, temperature, sensation, motor) every 15 minutes.",
    nursesNote1015:
      "While awaiting the operating room, the client reports 8/10 recurrent pain now radiating into the left flank and left leg. HR 64/min on esmolol infusion, right-arm BP 118/68 mm Hg. Left femoral, popliteal and dorsalis pedis pulses are absent with no Doppler signal; the left leg is pale, cool and mottled. Urine output has fallen to 10 mL/hr. Repeat labs: creatinine 2.6 mg/dL (baseline 1.2), lactate 4.4 mmol/L, hemoglobin 13.1 g/dL. Findings indicate extension of the dissection flap with left iliac and renal artery malperfusion.",
    progressNote1130:
      "Cardiac surgery has accepted the client for emergent ascending aorta replacement and the operating room is being prepared. In pre-operative holding the client has radial arterial-line BP 110/62 mm Hg and HR 58/min on esmolol 120 mcg/kg/min and nicardipine 7.5 mg/hr. Pain is 3/10 after fentanyl titration. Six units of crossmatched packed red cells are available and consent is signed. Left leg remains cool and pulseless on Doppler, urine output 15 mL/hr, creatinine 3.1 mg/dL and lactate 3.8 mmol/L. Client asks why he cannot receive a blood thinner if it is a heart problem.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify abrupt tearing interscapular pain, right-left arm BP difference of 48 mm Hg, new diastolic murmur, widened mediastinum, D-dimer 4,850 ng/mL, normal troponin with no ST elevation, and later pulseless cool left leg with oliguria.",
      analyzeCues:
        "Explain how the intimal tear creates a false lumen that compromises branch vessels, how high dP/dt propagates the dissection, and why beta-blockade must precede vasodilators.",
      prioritizeHypotheses:
        "Prioritize propagation of the dissection with rupture, cardiac tamponade, and end-organ malperfusion (renal, mesenteric, limb, spinal cord, brain).",
      generateSolutions:
        "Start IV esmolol before nicardipine to HR < 60 and SBP 100–120, give titrated IV opioid analgesia, withhold all antithrombotics, prepare blood, and call cardiothoracic surgery.",
      takeAction:
        "Titrate esmolol then nicardipine using an arterial line, perform neurovascular and urine output checks frequently, report the limb and renal malperfusion, and prepare the client for emergent surgery.",
      evaluateOutcomes:
        "Confirm SBP 100–120, HR below 60, pain 3/10 or less, blood available and consent signed, while recognizing that persistent left leg pulselessness, oliguria and rising creatinine require urgent surgical repair.",
    },
    pharmacologyAndAntidotes: [
      "Esmolol (ultra-short-acting beta-1 blocker; half-life 9 minutes): first-line anti-impulse agent given as 500 mcg/kg bolus then 50–300 mcg/kg/min; lowers heart rate and contractility (dP/dt). Hold or reduce for HR < 50, SBP < 100 or high-grade AV block. Labetalol (alpha/beta blocker) is an alternative. If beta-blockers are contraindicated (severe asthma, acute decompensated heart failure), use diltiazem or verapamil. Extravasation can cause tissue injury.",
      "Nicardipine (IV dihydropyridine calcium channel blocker) or clevidipine and nitroprusside: vasodilators used AFTER heart rate is controlled to reach SBP 100–120 mm Hg. A vasodilator alone causes reflex tachycardia and increases aortic wall shear stress (dP/dt), which can extend the dissection. Nitroprusside carries a cyanide/thiocyanate toxicity risk with prolonged high-dose or renal impairment use and requires light-protected tubing.",
      "IV opioid analgesia (fentanyl or morphine titrated 25–50 mcg or 2–4 mg IV): pain triggers catecholamine surge, tachycardia and hypertension that worsen shear stress; treat pain aggressively and monitor respiratory rate and sedation.",
      "Anticoagulants, antiplatelets and thrombolytics (heparin, aspirin, clopidogrel, alteplase) are CONTRAINDICATED: they can cause fatal hemorrhage into the false lumen, pericardium or mediastinum. If the diagnosis is uncertain and chest pain is initially treated as ACS, stop antithrombotics once dissection is suspected; protamine reverses unfractionated heparin.",
      "Hypotension in dissection is a late and ominous sign (tamponade, rupture, severe aortic regurgitation, acute blood loss): treat with emergent surgery and blood/volume resuscitation; avoid pericardiocentesis delay and avoid aggressive fluid loading that raises aortic pressure. Never give a pure vasopressor-only approach before surgery team input.",
    ],
    redFlagsAndComplications: [
      "Pericardial tamponade from retrograde rupture into the pericardium: hypotension, JVD, muffled heart sounds (Beck triad), pulsus paradoxus > 10 mm Hg, narrowing pulse pressure",
      "Aortic rupture and exsanguination: sudden severe pain, hypotension, falling hemoglobin, left hemothorax with dullness at the left base",
      "Branch-vessel malperfusion: stroke or syncope (carotid), limb ischemia (6 Ps: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia), renal failure (oliguria, rising creatinine), mesenteric ischemia (pain out of proportion, lactate elevation, bloody stool), spinal cord ischemia (paraplegia)",
      "Acute severe aortic regurgitation causing pulmonary edema and cardiogenic shock",
      "Never massage or apply heat to an ischemic limb, never delay surgery for further tests once type A dissection is confirmed, and always compare blood pressure in both arms before treatment",
    ],
    q1Recognize: {
      abnormalCues: [
        "Abrupt 9/10 tearing pain between the shoulder blades while lifting",
        "Right arm BP 196/112 mm Hg versus left arm 148/84 mm Hg with weaker left radial pulse",
        "New early diastolic decrescendo murmur at the left sternal border with widened mediastinum (9.4 cm) and D-dimer 4,850 ng/mL FEU",
        "Left leg pale, cool, pulseless with urine output 10 mL/hr and creatinine rising from 1.2 to 2.6 mg/dL",
      ],
      normalCues: [
        "Troponin I 0.03 ng/mL with no ST elevation on the 12-lead ECG",
        "SpO2 96% on room air with no respiratory distress",
      ],
    },
    q2Analyze: {
      col1Label: "Intimal tear and false lumen pathophysiology",
      col2Label: "Aortic wall shear stress and anti-impulse control",
      col3Label: "Branch-vessel malperfusion and end-organ injury",
      rows: [
        { text: "Right arm BP 196/112 mm Hg versus left arm 148/84 mm Hg", col: "c1", explanation: "The intimal flap or false lumen compromises the origin of the left subclavian (or innominate) artery, producing a measurable inter-arm pressure difference of more than 20 mm Hg." },
        { text: "New diastolic decrescendo murmur at the left sternal border", col: "c1", explanation: "Retrograde extension into the aortic root distorts the annulus and valve leaflets, causing acute aortic regurgitation." },
        { text: "Esmolol must be started and heart rate lowered below 60/min before nicardipine", col: "c2", explanation: "A vasodilator alone triggers reflex tachycardia and a higher rate of pressure rise (dP/dt) in the aorta, which propagates the dissection; beta-blockade first lowers contractility and heart rate." },
        { text: "Target SBP 100–120 mm Hg measured in the arm with the higher reading", col: "c2", explanation: "Lowest pressure that still perfuses the brain, kidneys and gut minimizes shear stress on the weakened wall; the lower-reading arm would underestimate true aortic pressure." },
        { text: "Left leg pulseless with cool mottled skin and left flank pain", col: "c3", explanation: "Dissection extension into the left iliac artery cuts off limb blood flow; this is a surgical emergency, so the leg is never massaged or heated." },
        { text: "Urine output 10 mL/hr, creatinine 2.6 mg/dL, and lactate 4.4 mmol/L", col: "c3", explanation: "Renal artery involvement produces acute kidney injury, and anaerobic metabolism from tissue hypoperfusion elevates lactate." },
      ],
    },
    q3Prioritize: {
      topRisk: "dissection extension with aortic rupture and end-organ malperfusion",
      distractorRisks: ["acute anterior wall ST-elevation myocardial infarction", "tension pneumothorax", "acute pulmonary embolism"],
      evidence1: "pulseless cool left leg with urine output 10 mL/hr and creatinine rising to 2.6 mg/dL",
      distractorEv1: ["temperature of 36.8 °C", "30-pack-year smoking history"],
      evidence2: "recurrent 8/10 pain with lactate 4.4 mmol/L and hemoglobin dropping to 13.1 g/dL",
      distractorEv2: ["troponin I of 0.03 ng/mL", "missed doses of amlodipine for two weeks"],
    },
    q4Solutions: {
      indicated: [
        "Titrate the esmolol infusion to a heart rate below 60/min first, then add nicardipine to maintain SBP 100–120 mm Hg using the arterial line.",
        "Administer IV fentanyl titrated for pain because pain and catecholamine release raise aortic shear stress.",
        "Keep the client NPO with two large-bore IVs, confirm 6 units of crossmatched blood, and notify cardiothoracic surgery immediately of the limb and renal malperfusion.",
        "Perform neurovascular checks of all extremities with Doppler, neurological checks, and hourly urine output measurement.",
      ],
      contraindicated: [
        "Start nicardipine alone and titrate until SBP is below 100 mm Hg before beginning the esmolol infusion.",
        "Administer a heparin bolus and aspirin 325 mg for presumed acute coronary syndrome.",
      ],
    },
    q5Bowtie: {
      condition: "Acute Stanford Type A Aortic Dissection with Branch-Vessel Malperfusion",
      distractorConditions: ["Acute ST-Elevation Myocardial Infarction", "Stable Thoracic Aortic Aneurysm", "Acute Pericarditis"],
      actions: [
        "Start IV esmolol to HR below 60/min, then nicardipine to SBP 100–120 mm Hg, with titrated IV opioid analgesia",
        "Prepare for emergent cardiothoracic surgery with type and crossmatch, NPO status, consent and urgent notification of limb and renal malperfusion",
      ],
      distractorActions: [
        "Administer alteplase for presumed coronary thrombosis",
        "Start a heparin infusion to treat the false lumen",
        "Administer hydralazine 10 mg IV push as the only antihypertensive",
      ],
      parameters: [
        "Arterial-line blood pressure, heart rate and pain score",
        "Peripheral pulses with Doppler, limb color and temperature, hourly urine output, creatinine, lactate and neurological status",
      ],
      distractorParameters: [
        "Fasting glucose and hemoglobin A1c",
        "Serum amylase and lipase",
        "Thyroid-stimulating hormone",
      ],
    },
    q6Evaluate: {
      effective: [
        "Arterial-line BP 110/62 mm Hg and heart rate 58/min, within the SBP 100–120 and HR below 60 goals",
        "Pain reduced from 9/10 to 3/10 with titrated IV fentanyl",
        "Six units of crossmatched red cells ready and informed consent signed before emergent surgery",
      ],
      ineffective: [
        "Left leg remains cool and pulseless with absent Doppler signal, urine output only 15 mL/hr and creatinine 3.1 mg/dL, which means malperfusion persists and surgery cannot be delayed",
        "Lactate remains elevated at 3.8 mmol/L, showing ongoing tissue hypoperfusion",
      ],
      unrelated: "Client has no known medication allergies",
    },
  },

  /* ================================================================== */
  /* 24. DEEP VEIN THROMBOSIS (DVT)                                      */
  /* ================================================================== */
  {
    no: 24,
    systemGroup: "4. Cardiovascular System",
    system: "Cardiovascular",
    category: "Physiological Adaptation",
    topic: "Deep Vein Thrombosis (DVT)",
    title: "Case 24: Deep Vein Thrombosis (DVT) — Post-Knee-Replacement Popliteal Clot, Heparin Therapy & Pulmonary Embolism Extension",
    difficulty: "difficult",
    summary:
      "A 66-year-old woman on post-operative day 3 after right total knee replacement develops unilateral calf swelling, warmth and tenderness; duplex ultrasound confirms popliteal vein thrombosis and a weight-based heparin infusion is started. Two hours later she develops sudden pleuritic chest pain, tachypnea and hypoxemia consistent with pulmonary embolism, testing the nurse's priorities for oxygenation, anticoagulation continuation and avoiding calf massage.",
    patient: {
      name: "Loretta Hutchinson",
      age: "66 years",
      gender: "Female",
      setting: "Orthopedic Surgical Unit",
      chiefComplaint: "Throbbing right calf pain with swelling and warmth since last evening, post-operative day 3",
      history:
        "Right total knee arthroplasty 3 days ago with tourniquet, osteoarthritis, obesity (BMI 34), hypothyroidism, hypertension; weight 82 kg; slow post-operative mobilization",
      meds: [
        "Enoxaparin 40 mg subcutaneous daily (prophylaxis since post-operative day 1)",
        "Levothyroxine 100 mcg PO daily",
        "Lisinopril 10 mg PO daily",
        "Oxycodone-acetaminophen 5/325 mg PO every 6 hours PRN",
      ],
      allergies: "Latex (rash)",
      vitals: {
        Temperature: "37.8 °C (100.0 °F)",
        "Heart rate": "96/min",
        "Respiratory rate": "20/min",
        "Blood pressure": "138/82 mm Hg",
        SpO2: "96% on room air",
      },
    },
    vitalsTrend: [
      ["Right calf circumference (10 cm below tibial tuberosity)", "41 cm (left 36 cm); warm, red, pitting edema", "41 cm", "40 cm"],
      ["Heart rate", "96/min", "124/min", "98/min"],
      ["Respiratory rate", "20/min", "30/min, shallow", "22/min"],
      ["Blood pressure", "138/82 mm Hg", "104/62 mm Hg", "122/74 mm Hg"],
      ["SpO2 / Pain", "96% room air; calf pain 5/10", "88% room air; pleuritic chest pain 8/10", "95% on 3 L/min nasal cannula; chest pain 3/10"],
    ],
    labRows: [
      ["D-dimer", "< 500 ng/mL FEU", "2,840 ng/mL FEU (H)", "Not repeated"],
      ["Platelet count", "150–400 x10^3/mcL", "214 x10^3/mcL", "212 x10^3/mcL"],
      ["aPTT", "25–35 sec (heparin goal 60–80 sec)", "Pending (first check due 6 hours after the 0845 bolus)", "Pending (still not due)"],
      ["Arterial blood gas", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100 mm Hg", "pH 7.49 (H) / PaCO2 29 (L) / PaO2 56 (L) on room air", "pH 7.44 / PaCO2 34 / PaO2 78 on 3 L/min"],
      ["Troponin I / BNP", "< 0.04 ng/mL / < 100 pg/mL", "0.08 ng/mL (H) / 310 pg/mL (H)", "0.07 ng/mL (H) / 280 pg/mL (H)"],
      ["Serum creatinine", "0.6–1.1 mg/dL", "0.8 mg/dL (safe for CT contrast)", "0.8 mg/dL"],
    ],
    labsAndDiagnostics: [
      "Virchow triad drives venous thrombosis: venous stasis (immobility, tourniquet, long surgery), endothelial injury (surgical vein wall trauma) and hypercoagulability (post-operative inflammation, obesity, estrogen, malignancy, inherited thrombophilia). Orthopedic hip or knee surgery without prophylaxis carries a DVT incidence of 40–60%.",
      "Wells score for DVT: active cancer, paralysis/immobilization, bedridden > 3 days or major surgery within 12 weeks, localized tenderness along the deep veins, entire leg swollen, calf swelling > 3 cm compared with the asymptomatic leg, pitting edema in the symptomatic leg, collateral superficial veins (+1 each), minus 2 if an alternative diagnosis is as likely. Score 3 or more = high probability. This client scores 4 (surgery, calf swelling 5 cm, pitting edema, tenderness).",
      "Diagnosis: compression duplex ultrasound is the first-line imaging test (non-compressible vein, absent flow); D-dimer (< 500 ng/mL FEU) is useful only to exclude DVT in low-probability clients and is nonspecific after surgery. Here duplex showed an occlusive thrombus in the right popliteal and posterior tibial veins. Homans sign is unreliable and must not be used to rule in or out.",
      "Pulmonary embolism recognition: sudden dyspnea, pleuritic chest pain, tachypnea, tachycardia, hypoxemia, anxiety or sense of doom, hemoptysis, and respiratory alkalosis (pH 7.49, PaCO2 29 mm Hg) from hyperventilation; troponin and BNP rise with right ventricular strain. CT pulmonary angiography is the standard test; V/Q scan if contrast or renal limitations exist.",
      "Monitoring unfractionated heparin: aPTT 6 hours after the bolus and after every rate change (goal 60–80 sec, 1.5–2.5 times control) or anti-Xa 0.3–0.7 IU/mL; platelets every 2–3 days from day 4 to 14 to detect heparin-induced thrombocytopenia (fall > 50% from baseline or < 100 x10^3/mcL at days 5–10 with paradoxical thrombosis, which requires stopping heparin and starting a non-heparin agent such as argatroban). Treatment duration for provoked DVT or PE is at least 3 months.",
    ],
    nursesNote0800:
      "66-year-old female on post-operative day 3 after right total knee replacement reports throbbing right calf pain (5/10) since last evening. The right calf is 41 cm compared with 36 cm on the left, warm, erythematous, tender along the posterior calf, with pitting edema. T 37.8 °C, HR 96/min, RR 20/min, BP 138/82 mm Hg, SpO2 96% on room air, lungs clear. D-dimer 2,840 ng/mL FEU. STAT venous duplex ultrasound shows a non-compressible occlusive thrombus in the right popliteal and posterior tibial veins. The surgical incision is clean, dry and intact.",
    hpNote:
      "Acute right lower extremity proximal deep vein thrombosis (popliteal) provoked by recent major orthopedic surgery and immobility. Start therapeutic unfractionated heparin (chosen over enoxaparin because of the fresh surgical wound and need for rapid reversibility) and transition to an oral anticoagulant.",
    ordersText:
      "1. Discontinue prophylactic enoxaparin 40 mg. 2. Heparin 80 units/kg IV bolus (6,560 units), then 18 units/kg/hour (1,476 units/hour) via pump with aPTT 6 hours after the bolus, goal 60–80 seconds. 3. Platelet count and CBC daily; baseline aPTT and INR drawn. 4. Elevate the right leg when resting, DO NOT massage or rub the calf, no sequential compression device on the right leg. 5. Pain control with acetaminophen; avoid NSAIDs. 6. Check surgical site and drain output for bleeding. 7. Continuous pulse oximetry. 8. Notify provider immediately for chest pain, dyspnea or SpO2 below 92%. 9. Protamine at bedside per policy. 10. Pharmacy to plan oral anticoagulant transition.",
    nursesNote1015:
      "Heparin bolus was given at 0845 and the infusion is running at 1,476 units/hour. The client suddenly cries out with sharp right-sided chest pain on inspiration (8/10), reports being unable to catch her breath and feeling a sense of impending doom. She coughs up a small amount of blood-streaked sputum. HR 124/min, RR 30/min and shallow, BP 104/62 mm Hg, SpO2 88% on room air. Lung sounds are clear bilaterally. ABG: pH 7.49, PaCO2 29 mm Hg, PaO2 56 mm Hg. Troponin I 0.08 ng/mL, BNP 310 pg/mL. The nurse stays with the client, raises the head of the bed, applies oxygen and calls the rapid response team.",
    progressNote1130:
      "CT pulmonary angiography (creatinine 0.8 mg/dL, latex-free supplies used) shows segmental emboli in the right lower lobe without right ventricular dilation. The heparin infusion was continued without interruption. The client is now on 3 L/min nasal cannula with SpO2 95%, HR 98/min, RR 22/min, BP 122/74 mm Hg, chest pain 3/10. ABG shows pH 7.44, PaCO2 34 mm Hg, PaO2 78 mm Hg. The provider plans to transition to apixaban 10 mg PO BID for 7 days, then 5 mg BID. Client asks if she may rub her sore calf and cross her legs, and whether she can walk to the bathroom.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify unilateral calf swelling of 5 cm, warmth, erythema and pitting edema with D-dimer 2,840 ng/mL, followed by sudden pleuritic chest pain, SpO2 88%, HR 124/min, RR 30/min, hemoptysis and ABG pH 7.49 / PaO2 56 mm Hg.",
      analyzeCues:
        "Connect post-operative stasis, vessel injury and hypercoagulability to the popliteal thrombus, and recognize that a fragment embolized to the pulmonary artery causing V/Q mismatch, hypoxemia and respiratory alkalosis.",
      prioritizeHypotheses:
        "Prioritize pulmonary embolism with progression to hemodynamic collapse (obstructive shock) over local DVT complications.",
      generateSolutions:
        "Elevate the head of the bed, give oxygen, continue therapeutic heparin, prepare for CT pulmonary angiography after confirming renal function and allergies, avoid massage or compression of the leg, and activate rapid response.",
      takeAction:
        "Stay with the client, position upright, apply oxygen to SpO2 94% or higher, keep the heparin infusion running, monitor aPTT and platelets, and assess for bleeding at the surgical site.",
      evaluateOutcomes:
        "Confirm SpO2 95% on 3 L/min, HR 98/min, RR 22/min, BP 122/74 mm Hg, pain 3/10, and ABG PaO2 78 mm Hg, while teaching anticoagulant safety and activity precautions.",
    },
    pharmacologyAndAntidotes: [
      "Unfractionated heparin (80 units/kg bolus then 18 units/kg/hr for VTE): binds antithrombin III and inactivates thrombin and factor Xa; monitor aPTT 6 hours after any change (60–80 sec) and platelets for HIT; antidote protamine sulfate 1 mg per 100 units heparin given in the preceding 2–3 hours (maximum 50 mg), given slowly to avoid hypotension, bradycardia and anaphylaxis.",
      "Enoxaparin therapeutic dose 1 mg/kg subcutaneously every 12 hours (or 1.5 mg/kg daily): predictable response with no routine aPTT monitoring; reduce dose to 1 mg/kg once daily if creatinine clearance is below 30 mL/min; give in the abdomen, do not expel the air bubble, do not rub the site; protamine only partially reverses it.",
      "Warfarin (target INR 2.0–3.0): inhibits vitamin K-dependent factors II, VII, IX, X; takes 5–7 days to become effective so overlap with heparin or LMWH for at least 5 days AND until INR is 2.0 or higher for 24 hours; antidote is vitamin K (phytonadione), with 4-factor prothrombin complex concentrate and fresh frozen plasma for urgent reversal; keep vitamin K intake consistent; many drug and herb interactions.",
      "Direct oral anticoagulants: apixaban 10 mg BID for 7 days then 5 mg BID, rivaroxaban 15 mg BID for 21 days then 20 mg daily with food, dabigatran (after 5 days of parenteral therapy) and edoxaban. They require no routine INR monitoring. Reversal: andexanet alfa or 4-factor PCC for apixaban/rivaroxaban, idarucizumab for dabigatran. Do not skip doses; avoid NSAIDs, aspirin and many CYP3A4/P-gp interacting drugs.",
      "Thrombolytics (alteplase) are reserved for massive PE with hemodynamic instability or catheter-directed therapy; an inferior vena cava filter is indicated only when anticoagulation is contraindicated or fails. Patient teaching: bleeding precautions (soft toothbrush, electric razor, avoid contact sports), report black stools, hematuria, severe headache, falls; walk early once therapeutic, avoid crossing legs and prolonged sitting, hydrate, and wear a medical alert bracelet.",
    ],
    redFlagsAndComplications: [
      "Pulmonary embolism: sudden dyspnea, pleuritic pain, hemoptysis, tachycardia, hypoxemia, hypotension and syncope; massive PE with obstructive shock needs immediate rapid response and possible thrombolysis",
      "Heparin-induced thrombocytopenia: platelets fall more than 50% on days 5–10 with new thrombosis; stop all heparin including flushes and LMWH and start a direct thrombin inhibitor (argatroban)",
      "Bleeding from therapeutic anticoagulation: surgical-site hematoma, hemarthrosis of the new knee, GI bleeding, intracranial hemorrhage; check hemoglobin, stool, urine and neurological status",
      "Phlegmasia cerulea dolens (massive iliofemoral DVT with cyanotic, painful, swollen limb) threatens limb viability",
      "Never massage, rub or apply compression devices to a leg with acute DVT because the clot may dislodge and embolize; avoid IM injections while on therapeutic anticoagulation",
    ],
    q1Recognize: {
      abnormalCues: [
        "Right calf 41 cm versus left 36 cm with warmth, erythema, tenderness and pitting edema on post-operative day 3",
        "D-dimer 2,840 ng/mL FEU with a non-compressible popliteal vein on duplex ultrasound",
        "Sudden pleuritic chest pain with blood-streaked sputum, SpO2 88% on room air, HR 124/min and RR 30/min",
        "ABG pH 7.49, PaCO2 29 mm Hg and PaO2 56 mm Hg with troponin I 0.08 ng/mL and BNP 310 pg/mL",
      ],
      normalCues: [
        "Platelet count 214 x10^3/mcL (no evidence of heparin-induced thrombocytopenia)",
        "Serum creatinine 0.8 mg/dL and clear bilateral lung sounds",
      ],
    },
    q2Analyze: {
      col1Label: "Virchow triad: why the DVT formed",
      col2Label: "Embolization and pulmonary embolism pathophysiology",
      col3Label: "Anticoagulation monitoring and safety",
      rows: [
        { text: "Post-operative day 3 after knee replacement with limited mobility and a thigh tourniquet used during surgery", col: "c1", explanation: "Immobility causes venous stasis and surgical manipulation or tourniquet injury damages the vein endothelium, both limbs of the Virchow triad." },
        { text: "Obesity (BMI 34) and the post-surgical inflammatory state", col: "c1", explanation: "Obesity and post-operative inflammation increase clotting factors and platelet activity, creating hypercoagulability." },
        { text: "Sudden pleuritic chest pain, RR 30/min, SpO2 88% and PaO2 56 mm Hg", col: "c2", explanation: "A clot fragment lodging in a pulmonary artery creates dead-space ventilation with a ventilation-perfusion mismatch, causing hypoxemia and pleural irritation from lung infarction." },
        { text: "ABG pH 7.49 with PaCO2 29 mm Hg", col: "c2", explanation: "Hypoxemia, pain and anxiety drive hyperventilation and blow off CO2, producing acute respiratory alkalosis." },
        { text: "Heparin infusion aPTT goal of 60–80 seconds with platelet counts", col: "c3", explanation: "aPTT confirms the infusion is therapeutic without being excessive, and a falling platelet count on days 5–10 flags heparin-induced thrombocytopenia." },
        { text: "Protamine sulfate kept available for the heparin infusion", col: "c3", explanation: "Protamine neutralizes heparin and is the specific antidote for life-threatening bleeding, while vitamin K reverses warfarin." },
      ],
    },
    q3Prioritize: {
      topRisk: "massive pulmonary embolism with hypoxemia and hemodynamic collapse",
      distractorRisks: ["surgical site infection of the knee", "post-thrombotic syndrome", "chronic venous insufficiency with stasis ulcer"],
      evidence1: "SpO2 88% on room air with RR 30/min, HR 124/min and PaO2 56 mm Hg",
      distractorEv1: ["temperature of 37.8 °C", "platelet count of 214 x10^3/mcL"],
      evidence2: "sudden pleuritic chest pain with blood-streaked sputum and blood pressure falling to 104/62 mm Hg",
      distractorEv2: ["serum creatinine of 0.8 mg/dL", "daily levothyroxine use for hypothyroidism"],
    },
    q4Solutions: {
      indicated: [
        "Stay with the client, raise the head of the bed to high Fowler position, apply oxygen to keep SpO2 at 94% or higher and activate the rapid response team.",
        "Continue the therapeutic heparin infusion without interruption and report symptoms to the provider immediately.",
        "Prepare for CT pulmonary angiography by confirming creatinine 0.8 mg/dL, IV access, and latex-free supplies for the latex allergy.",
        "Monitor continuous SpO2 and telemetry, aPTT per protocol, platelet counts, and the knee incision and drain for bleeding.",
      ],
      contraindicated: [
        "Massage the right calf and apply an intermittent pneumatic compression device to the right leg to improve circulation.",
        "Stop the heparin infusion until the CT results are reported to reduce bleeding risk.",
      ],
    },
    q5Bowtie: {
      condition: "Pulmonary Embolism Secondary to Post-Operative Deep Vein Thrombosis",
      distractorConditions: ["Acute Myocardial Infarction", "Hospital-Acquired Pneumonia", "Cellulitis of the Right Leg"],
      actions: [
        "Elevate head of bed, administer oxygen and call rapid response while keeping the heparin infusion running",
        "Prepare for CT pulmonary angiography after verifying renal function, IV access and latex-safe supplies",
      ],
      distractorActions: [
        "Massage the calf to break up the clot",
        "Administer ketorolac IV for pleuritic pain",
        "Encourage the client to ambulate independently to the bathroom",
      ],
      parameters: [
        "SpO2, respiratory rate, heart rate, blood pressure, ABG and level of anxiety",
        "aPTT per heparin protocol, platelet count and signs of bleeding at the surgical site",
      ],
      distractorParameters: [
        "Serum calcium and parathyroid hormone",
        "Peak expiratory flow rate",
        "Fasting blood glucose",
      ],
    },
    q6Evaluate: {
      effective: [
        "SpO2 improved from 88% on room air to 95% on 3 L/min and PaO2 from 56 to 78 mm Hg",
        "Heart rate 98/min, respiratory rate 22/min and blood pressure 122/74 mm Hg after treatment",
        "Pleuritic chest pain decreased from 8/10 to 3/10 while the heparin infusion continued uninterrupted",
      ],
      ineffective: [
        "Client states she will rub her sore calf and cross her legs, showing a teaching need about avoiding massage and venous stasis",
        "Ongoing need for supplemental oxygen at 3 L/min with PaO2 only 78 mm Hg requires continued respiratory monitoring",
      ],
      unrelated: "Client takes levothyroxine 100 mcg daily for hypothyroidism",
    },
  },

  /* ================================================================== */
  /* 25. DYSRHYTHMIAS – ATRIAL FIBRILLATION / ATRIAL FLUTTER             */
  /* ================================================================== */
  {
    no: 25,
    systemGroup: "4. Cardiovascular System",
    system: "Cardiovascular",
    category: "Physiological Adaptation",
    topic: "Dysrhythmias – Atrial Fibrillation / Atrial Flutter",
    title: "Case 25: Atrial Fibrillation with Rapid Ventricular Response — Thiazide-Induced Hypokalemia, Diltiazem Hypotension & Synchronized Cardioversion",
    difficulty: "advanced",
    summary:
      "A 74-year-old woman with CHA2DS2-VASc score of 4 presents with atrial fibrillation and rapid ventricular response (HR 148/min) with hypokalemia and hypomagnesemia from thiazide use. After IV diltiazem she becomes hypotensive (84/48 mm Hg) with chest tightness and near-syncope, requiring synchronized cardioversion, anticoagulation and electrolyte replacement.",
    patient: {
      name: "Beatrice Lindqvist",
      age: "74 years",
      gender: "Female",
      setting: "Emergency Department and Telemetry Unit",
      chiefComplaint: "Fluttering, racing heartbeat with lightheadedness and fatigue since 2300 last night",
      history:
        "Hypertension, type 2 diabetes mellitus, hyperlipidemia; no prior atrial fibrillation, stroke or heart failure; weight 68 kg; not currently anticoagulated",
      meds: [
        "Hydrochlorothiazide 25 mg PO daily",
        "Lisinopril 20 mg PO daily",
        "Metformin 500 mg PO BID",
        "Atorvastatin 20 mg PO daily",
      ],
      allergies: "Penicillin (hives)",
      vitals: {
        Temperature: "36.9 °C (98.4 °F)",
        "Heart rate": "148/min irregularly irregular",
        "Respiratory rate": "22/min",
        "Blood pressure": "124/76 mm Hg",
        SpO2: "95% on room air",
      },
    },
    vitalsTrend: [
      ["Heart rate / rhythm", "148/min, atrial fibrillation with RVR (irregularly irregular)", "156/min, atrial fibrillation with RVR", "78/min, normal sinus rhythm"],
      ["Blood pressure", "124/76 mm Hg", "84/48 mm Hg", "118/70 mm Hg"],
      ["Respiratory rate", "22/min", "26/min", "16/min"],
      ["SpO2", "95% on room air", "93% on room air", "97% on room air"],
      ["Symptoms / level of consciousness", "Palpitations, mild lightheadedness, alert", "Diaphoretic, chest tightness, dizziness, near-syncope", "Alert, no chest pain, mild erythema at pad sites"],
    ],
    labRows: [
      ["12-lead ECG", "Regular rhythm, P wave before each QRS, PR 120–200 ms", "No P waves, irregularly irregular narrow QRS at 156/min, no acute ST elevation", "Sinus rhythm 78/min, PR 164 ms, no acute ST changes"],
      ["Serum potassium", "3.5–5.0 mEq/L", "3.4 mEq/L (L)", "3.9 mEq/L"],
      ["Serum magnesium", "1.6–2.6 mg/dL", "1.5 mg/dL (L) (replacement infusing)", "1.9 mg/dL"],
      ["Troponin I", "< 0.04 ng/mL", "0.07 ng/mL (H) (demand injury)", "0.06 ng/mL (H)"],
      ["TSH / Creatinine / INR", "0.4–4.0 mIU/L / 0.6–1.1 mg/dL / 0.8–1.2", "1.8 mIU/L / 0.9 mg/dL / 1.0", "Not repeated"],
    ],
    labsAndDiagnostics: [
      "ECG of atrial fibrillation: no discernible P waves (chaotic fibrillatory baseline, atrial rate 350–600/min), irregularly irregular R-R intervals and variable ventricular rate; rapid ventricular response (RVR) is rate above 100–110/min (here 148/min). Pulse deficit: apical rate exceeds the radial rate because short-filling beats fail to produce a palpable pulse. Atrial flutter: regular sawtooth flutter (F) waves at about 300/min best seen in II, III and aVF, with 2:1 conduction giving a ventricular rate near 150/min; common type is cavotricuspid isthmus-dependent and curable by catheter ablation.",
      "Stroke risk (CHA2DS2-VASc): Congestive heart failure 1, Hypertension 1, Age 75 or older 2, Diabetes 1, prior Stroke/TIA 2, Vascular disease 1, Age 65–74 1, Sex category (female) 1. A score of 2 or more in men or 3 or more in women warrants long-term oral anticoagulation. This client scores 4 (age 65–74, female, hypertension, diabetes), so the annual stroke risk is about 4–5% without anticoagulation. Atrial stasis in the left atrial appendage forms thrombi.",
      "Cardioversion rules: emergency synchronized cardioversion for hemodynamic instability (hypotension, ischemic chest pain, acute heart failure, altered mentation, shock) irrespective of anticoagulation status. Elective cardioversion requires atrial fibrillation lasting less than 48 hours with anticoagulation started or at least 3 weeks of therapeutic anticoagulation first (or a transesophageal echocardiogram excluding left atrial thrombus), then at least 4 weeks of anticoagulation afterward. Biphasic energy: AF 120–200 J, atrial flutter 50–100 J.",
      "Reversible triggers to check: hypokalemia and hypomagnesemia (thiazides, loop diuretics), hyperthyroidism (TSH), alcohol (holiday heart), sepsis, pulmonary embolism, pericarditis, post-cardiac surgery, sleep apnea, caffeine and stimulants. Troponin may rise because of demand ischemia during rapid rates.",
      "Rate versus rhythm control: first-line rate control in stable clients is a beta-blocker (metoprolol) or non-dihydropyridine calcium channel blocker (diltiazem or verapamil), with the target resting rate below 110/min (lenient) or below 80/min if symptomatic. Avoid diltiazem and verapamil in heart failure with reduced ejection fraction and avoid AV-nodal blockers in pre-excited AF (WPW). Amiodarone, flecainide, propafenone, ibutilide and dofetilide are rhythm-control agents.",
    ],
    nursesNote0800:
      "74-year-old female presents with palpitations and lightheadedness that began last night at 2300 (9 hours ago). HR 148/min and irregularly irregular on the monitor, BP 124/76 mm Hg, RR 22/min, SpO2 95% on room air, alert and oriented. Radial pulse is 118/min while the apical rate is 148/min (pulse deficit). 12-lead ECG shows atrial fibrillation with rapid ventricular response with no P waves and a narrow QRS. Serum potassium 3.3 mEq/L, magnesium 1.5 mg/dL, troponin I 0.03 ng/mL, TSH 1.8 mIU/L, creatinine 0.9 mg/dL. Client takes hydrochlorothiazide and has never been on a blood thinner.",
    hpNote:
      "New-onset atrial fibrillation with rapid ventricular response, onset less than 48 hours, hemodynamically stable at presentation. CHA2DS2-VASc score 4. Contributing factors: thiazide-induced hypokalemia and hypomagnesemia. Plan: rate control with IV diltiazem, electrolyte replacement and anticoagulation discussion.",
    ordersText:
      "1. Continuous telemetry, 12-lead ECG, IV access x 2, oxygen to keep SpO2 94% or higher. 2. Diltiazem 15 mg IV over 2 minutes (0.25 mg/kg), then diltiazem infusion 5 mg/hour titrated to HR < 110/min; hold if SBP < 90 mm Hg. 3. Potassium chloride 40 mEq IV (maximum 10 mEq/hour peripherally) and magnesium sulfate 2 g IV over 1 hour. 4. Hold hydrochlorothiazide and lisinopril until electrolytes and blood pressure stabilize. 5. Pre-cardioversion and procedural sedation set-up with defibrillator pads on the client. 6. Anticoagulation plan: heparin 60 units/kg IV bolus (maximum 4,000 units) then apixaban 5 mg PO BID once stable. 7. Repeat potassium, magnesium and troponin in 2 hours.",
    nursesNote1015:
      "After diltiazem 15 mg IV and the start of electrolyte replacement, the client becomes diaphoretic and says her chest feels tight and she feels about to faint. HR 156/min atrial fibrillation with RVR, BP 84/48 mm Hg, RR 26/min, SpO2 93% on room air. Skin is cool and pale. Troponin I rises to 0.07 ng/mL and potassium is 3.4 mEq/L. The diltiazem infusion is stopped. The provider declares hemodynamic instability due to atrial fibrillation with rapid ventricular response and orders emergency synchronized cardioversion with procedural sedation after a heparin bolus of 4,000 units.",
    progressNote1130:
      "Pads were placed in the anterior-posterior position, the defibrillator was placed in SYNC mode with markers confirmed on each R wave, and one 120 J biphasic synchronized shock was delivered after procedural sedation. The rhythm converted to normal sinus rhythm at 78/min with PR 164 ms. BP 118/70 mm Hg, RR 16/min, SpO2 97% on room air; client is awake, denies chest pain, and has mild erythema at pad sites. Potassium 3.9 mEq/L, magnesium 1.9 mg/dL. Apixaban 5 mg PO BID is started (age under 80, weight 68 kg, creatinine 0.9 mg/dL, so no dose reduction). Client says her heart feels normal and asks if she can stop the blood thinner.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify irregularly irregular rhythm without P waves at 148/min, pulse deficit, K 3.3 mEq/L, Mg 1.5 mg/dL on hydrochlorothiazide, CHA2DS2-VASc 4, and later BP 84/48 mm Hg with chest tightness and near-syncope at 156/min.",
      analyzeCues:
        "Explain chaotic atrial activity and AV-nodal filtering, why rapid rates reduce diastolic filling and coronary perfusion, why electrolyte deficits increase atrial irritability, and why the additive negative inotropic and vasodilatory effects of diltiazem contributed to hypotension.",
      prioritizeHypotheses:
        "Prioritize hemodynamic collapse and myocardial ischemia from unstable atrial fibrillation with rapid ventricular response.",
      generateSolutions:
        "Stop diltiazem, prepare for synchronized cardioversion with sedation, anticoagulate, replace potassium and magnesium, and then maintain long-term anticoagulation.",
      takeAction:
        "Apply pads, confirm SYNC mode on each R wave, deliver 120–200 J biphasic synchronized shock, clear all personnel, monitor airway and rhythm after the shock, and replace electrolytes.",
      evaluateOutcomes:
        "Confirm normal sinus rhythm 78/min, BP 118/70 mm Hg, no chest pain, K 3.9 and Mg 1.9, and teach that anticoagulation must continue at least 4 weeks after cardioversion and long term because of the CHA2DS2-VASc score of 4.",
    },
    pharmacologyAndAntidotes: [
      "Diltiazem IV (0.25 mg/kg over 2 min, then 5–15 mg/hr): non-dihydropyridine calcium channel blocker that slows AV-nodal conduction; causes hypotension, bradycardia, AV block and heart failure exacerbation. Avoid in HFrEF, decompensated heart failure, WPW and hypotension. Calcium chloride or gluconate and IV fluids are used for overdose hypotension; metoprolol IV 2.5–5 mg is an alternative but should not be combined with IV calcium channel blockers.",
      "Synchronized cardioversion procedure: pads anterior-posterior, SYNC button pressed with marker on each R wave (unsynchronized delivery during the T wave can cause ventricular fibrillation), energy AF 120–200 J biphasic (flutter 50–100 J), sedation (etomidate, propofol or midazolam), oxygen turned away during shock, 'clear' call, and check rhythm and pulse afterward. Risks: embolic stroke if no anticoagulation, post-shock bradycardia, skin burns, ventricular dysrhythmia.",
      "Amiodarone IV (150 mg over 10 minutes, then 1 mg/min for 6 hours, then 0.5 mg/min) for rate and rhythm control in heart failure or hypotension: may chemically cardiovert and release thrombi in a non-anticoagulated client; monitor QT, hypotension, bradycardia, thyroid, liver and pulmonary toxicity with long-term use. Ibutilide risks torsades de pointes (correct K and Mg first); adenosine does not convert AF but slows conduction to unmask flutter waves.",
      "Anticoagulants: apixaban 5 mg BID (reduce to 2.5 mg BID if 2 of 3 criteria: age 80 or older, weight 60 kg or less, creatinine 1.5 mg/dL or more); rivaroxaban 20 mg daily with evening meal; dabigatran 150 mg BID; warfarin INR 2.0–3.0 (valvular AF with mechanical valve or moderate-severe mitral stenosis needs warfarin). Reversal: andexanet alfa for apixaban and rivaroxaban, idarucizumab for dabigatran, vitamin K and prothrombin complex concentrate for warfarin.",
      "Electrolyte replacement: potassium chloride IV no faster than 10 mEq/hour peripherally (20 mEq/hour only via central line with monitoring) and never IV push; magnesium sulfate 2 g IV over 1 hour (watch hypotension, loss of deep tendon reflexes, respiratory depression, calcium gluconate antidote); correcting K to 4.0 mEq/L or higher and Mg to 2.0 mg/dL or higher lowers arrhythmia recurrence and torsades risk.",
    ],
    redFlagsAndComplications: [
      "Cardioembolic stroke from left atrial appendage thrombus: sudden facial droop, arm weakness, speech difficulty; use FAST assessment and call a stroke code (last known well time determines thrombolysis eligibility)",
      "Hemodynamic instability (SBP < 90 mm Hg, chest pain, dyspnea, syncope, pulmonary edema) with rapid ventricular rate: do immediate synchronized cardioversion, not more AV-nodal blockers",
      "Tachycardia-induced cardiomyopathy and heart failure from prolonged uncontrolled rates above 110–120/min",
      "Pre-excited atrial fibrillation (WPW): wide, irregular, very rapid QRS above 200/min; avoid diltiazem, verapamil, digoxin, beta-blockers and adenosine because they can precipitate ventricular fibrillation; use procainamide or cardioversion",
      "Post-cardioversion complications: bradycardia, stroke within the first 10 days, skin burns, aspiration from sedation; never deliver an unsynchronized shock to an organized rhythm with a pulse",
    ],
    q1Recognize: {
      abnormalCues: [
        "Irregularly irregular rhythm at 148/min with no P waves and a pulse deficit (radial 118/min versus apical 148/min)",
        "Serum potassium 3.3 mEq/L and magnesium 1.5 mg/dL in a client taking hydrochlorothiazide",
        "BP 84/48 mm Hg with chest tightness, diaphoresis and near-syncope at a rate of 156/min",
        "Troponin I rising from 0.03 to 0.07 ng/mL during rapid ventricular rates",
      ],
      normalCues: [
        "TSH 1.8 mIU/L (hyperthyroidism excluded as a trigger)",
        "Blood pressure 124/76 mm Hg and SpO2 95% on room air at presentation",
      ],
    },
    q2Analyze: {
      col1Label: "Atrial fibrillation electrophysiology and stroke risk",
      col2Label: "Precipitating and contributing factors",
      col3Label: "Hemodynamic instability and cardioversion indications",
      rows: [
        { text: "No P waves with an irregularly irregular narrow-complex rhythm at 148/min", col: "c1", explanation: "Chaotic atrial electrical activity (350–600/min) bombards the AV node, which conducts impulses randomly and produces an irregularly irregular ventricular response." },
        { text: "CHA2DS2-VASc score of 4 (age 65–74, female, hypertension, diabetes)", col: "c1", explanation: "Blood pools in the quivering left atrial appendage and forms thrombi; a score of 3 or more in women indicates long-term anticoagulation to prevent embolic stroke." },
        { text: "Potassium 3.3 mEq/L and magnesium 1.5 mg/dL on hydrochlorothiazide", col: "c2", explanation: "Thiazide diuretics waste potassium and magnesium, which lower the atrial and ventricular depolarization threshold and promote atrial ectopy and sustained fibrillation." },
        { text: "Diltiazem 15 mg IV given shortly before BP fell to 84/48 mm Hg", col: "c2", explanation: "Diltiazem adds negative inotropy and arterial vasodilation to an already filling-limited heart, so hypotension is an expected adverse effect that requires stopping the infusion." },
        { text: "BP 84/48 mm Hg, chest tightness and near-syncope at 156/min", col: "c3", explanation: "Very fast rates shorten diastolic filling and coronary perfusion time, lowering cardiac output; these are signs of hemodynamic instability that mandate immediate synchronized cardioversion rather than more drugs." },
        { text: "Troponin I rising from 0.03 to 0.07 ng/mL", col: "c3", explanation: "Demand (type 2) myocardial ischemia from rapid rates and low coronary perfusion; trend it and treat the rhythm rather than starting a primary ACS protocol." },
      ],
    },
    q3Prioritize: {
      topRisk: "hemodynamic collapse with myocardial ischemia from unstable atrial fibrillation with rapid ventricular response",
      distractorRisks: ["thyroid storm from hyperthyroidism", "hyperkalemic cardiac arrest", "acute respiratory failure from pulmonary edema"],
      evidence1: "BP 84/48 mm Hg with chest tightness and near-syncope at a ventricular rate of 156/min",
      distractorEv1: ["TSH of 1.8 mIU/L", "INR of 1.0"],
      evidence2: "troponin I rising from 0.03 to 0.07 ng/mL with cool, pale, diaphoretic skin",
      distractorEv2: ["serum creatinine of 0.9 mg/dL", "daily atorvastatin use"],
    },
    q4Solutions: {
      indicated: [
        "Stop the diltiazem infusion and prepare for emergency synchronized cardioversion with the pads in the anterior-posterior position and the defibrillator in SYNC mode.",
        "Confirm that the sync markers appear on each R wave, set 120–200 J biphasic, ensure procedural sedation, suction and airway equipment, and clear all personnel before delivering the shock.",
        "Administer the ordered heparin bolus and plan uninterrupted anticoagulation (apixaban) around and after cardioversion.",
        "Continue potassium and magnesium replacement as ordered and repeat levels, then obtain a 12-lead ECG after the shock.",
      ],
      contraindicated: [
        "Deliver an unsynchronized 200 J defibrillation shock to the client.",
        "Administer a second diltiazem 20 mg IV push to slow the ventricular rate.",
      ],
    },
    q5Bowtie: {
      condition: "Unstable Atrial Fibrillation with Rapid Ventricular Response",
      distractorConditions: ["Pulseless Ventricular Tachycardia", "Stable Supraventricular Tachycardia (AVNRT)", "Third-Degree AV Block"],
      actions: [
        "Perform synchronized cardioversion (120–200 J biphasic in SYNC mode) with procedural sedation",
        "Start anticoagulation (heparin then apixaban) and replace potassium and magnesium",
      ],
      distractorActions: [
        "Deliver an unsynchronized 360 J defibrillation shock",
        "Administer adenosine 6 mg rapid IV push to convert the atrial fibrillation",
        "Administer atropine 1 mg IV to increase the heart rate",
      ],
      parameters: [
        "12-lead ECG rhythm, heart rate, blood pressure and level of consciousness after the shock",
        "Serum potassium and magnesium, troponin, and neurological (FAST) assessment for stroke",
      ],
      distractorParameters: [
        "Serum bilirubin and ammonia",
        "Peak expiratory flow rate",
        "Urine ketones and specific gravity",
      ],
    },
    q6Evaluate: {
      effective: [
        "Heart rhythm converted to normal sinus rhythm at 78/min with a PR interval of 164 ms",
        "Blood pressure improved from 84/48 to 118/70 mm Hg with resolution of chest tightness and near-syncope",
        "Potassium 3.9 mEq/L and magnesium 1.9 mg/dL after replacement",
      ],
      ineffective: [
        "Client plans to stop apixaban because her heart feels normal, but anticoagulation must continue at least 4 weeks after cardioversion and long term with a CHA2DS2-VASc score of 4",
        "Troponin I remains mildly elevated at 0.06 ng/mL, requiring continued trending and monitoring",
      ],
      unrelated: "Client has a documented penicillin allergy (hives)",
    },
  },

  /* ================================================================== */
  /* 26. SEPSIS & SEPTIC SHOCK                                           */
  /* ================================================================== */
  {
    no: 26,
    systemGroup: "5. Critical Care / Emergency",
    system: "Multisystem",
    category: "Physiological Adaptation",
    topic: "Sepsis & Septic Shock",
    title: "Case 26: Sepsis & Septic Shock — Catheter-Associated Urosepsis, Lactate 4.8, 30 mL/kg Fluid Bolus & Norepinephrine",
    difficulty: "advanced",
    summary:
      "A 71-year-old man with an indwelling urinary catheter develops fever, tachycardia, confusion, leukocytosis with bandemia and lactate 2.9 mmol/L. Despite an initial fluid bolus he progresses to septic shock (MAP 57 mm Hg, lactate 4.8, oliguria), requiring the hour-1 sepsis bundle, completion of 30 mL/kg crystalloid, broad-spectrum antibiotics after cultures and norepinephrine titrated to MAP 65 mm Hg or higher.",
    patient: {
      name: "Anselm Whitfield",
      age: "71 years",
      gender: "Male",
      setting: "Emergency Department to Intensive Care Unit",
      chiefComplaint: "Fever, shaking chills, new confusion and decreased urine output for 24 hours",
      history:
        "Benign prostatic hyperplasia with urinary retention and indwelling urethral catheter placed 6 days ago, type 2 diabetes mellitus, hypertension; baseline creatinine 1.0 mg/dL; weight 80 kg",
      meds: [
        "Metformin 1,000 mg PO BID",
        "Lisinopril 10 mg PO daily",
        "Tamsulosin 0.4 mg PO daily",
      ],
      allergies: "Sulfonamide antibiotics (rash)",
      vitals: {
        Temperature: "39.1 °C (102.4 °F)",
        "Heart rate": "118/min",
        "Respiratory rate": "26/min",
        "Blood pressure": "102/58 mm Hg (MAP 73)",
        SpO2: "94% on room air",
      },
    },
    vitalsTrend: [
      ["Temperature", "39.1 °C (102.4 °F)", "38.4 °C (101.1 °F)", "38.0 °C (100.4 °F)"],
      ["Heart rate", "118/min", "132/min", "108/min"],
      ["Respiratory rate", "26/min", "30/min", "22/min"],
      ["Blood pressure (MAP)", "102/58 mm Hg (MAP 73)", "82/44 mm Hg (MAP 57) after 1,000 mL fluid", "104/60 mm Hg (MAP 75) on norepinephrine"],
      ["Mental status / Perfusion / Urine output", "Mildly confused (GCS 14), warm flushed skin, 40 mL/hr", "GCS 12, cool mottled knees, capillary refill 5 sec, 15 mL/hr", "GCS 14, capillary refill 3 sec, 48 mL/hr"],
    ],
    labRows: [
      ["WBC count", "4.5–11.0 x10^3/mcL", "24.8 x10^3/mcL (H)", "19.6 x10^3/mcL (H)"],
      ["Lactate", "0.5–2.0 mmol/L", "4.8 mmol/L (C)", "2.3 mmol/L (H)"],
      ["Serum creatinine", "0.7–1.3 mg/dL", "1.9 mg/dL (H) [baseline 1.0]", "1.8 mg/dL (H)"],
      ["Platelet count", "150–400 x10^3/mcL", "112 x10^3/mcL (L)", "104 x10^3/mcL (L)"],
      ["Arterial pH / HCO3", "7.35–7.45 / 22–26 mEq/L", "pH 7.30 (L) / 15 mEq/L (L)", "pH 7.36 / 19 mEq/L (L)"],
      ["Procalcitonin", "< 0.1 ng/mL", "14.2 ng/mL (H)", "Not repeated"],
    ],
    labsAndDiagnostics: [
      "Sepsis-3 definition: life-threatening organ dysfunction caused by a dysregulated host response to infection, identified as an acute rise of 2 or more points in the SOFA score (respiratory PaO2/FiO2, platelets, bilirubin, MAP or vasopressor need, Glasgow Coma Scale, creatinine or urine output). Septic shock: sepsis with persistent hypotension requiring vasopressors to keep MAP at 65 mm Hg or higher AND lactate above 2 mmol/L despite adequate fluid resuscitation (hospital mortality above 40%). qSOFA bedside screen: respiratory rate 22/min or more, SBP 100 mm Hg or less, altered mentation (2 of 3 = high risk).",
      "Hour-1 bundle (Surviving Sepsis Campaign): measure lactate and re-measure within 2–4 hours if above 2 mmol/L; obtain blood cultures x 2 sets (aerobic and anaerobic from separate sites) BEFORE antibiotics, provided it does not delay therapy more than 45 minutes; administer broad-spectrum IV antibiotics within 1 hour for septic shock or probable sepsis; give 30 mL/kg balanced crystalloid (lactated Ringer) within the first 3 hours for hypotension or lactate 4 mmol/L or more; start vasopressors if MAP stays below 65 mm Hg.",
      "Urinalysis and cultures: positive nitrite, large leukocyte esterase, pyuria above 100 WBC/hpf, and bacteriuria in a catheterized client indicate catheter-associated urinary tract infection (E. coli, Klebsiella, Pseudomonas). Replace the long-standing catheter before collecting the culture. Procalcitonin 14.2 ng/mL (> 2 suggests severe systemic bacterial infection) supports bacterial sepsis and helps guide antibiotic de-escalation.",
      "Resuscitation targets: MAP 65 mm Hg or higher, urine output 0.5 mL/kg/hr or more (40 mL/hr for 80 kg), lactate normalizing (clearance of 10% or more), capillary refill under 3 seconds, improved mental status, and central or peripheral venous oxygen saturation targets. Dynamic assessments (passive leg raise, pulse-pressure variation) guide further fluids; avoid starch colloids; albumin is optional after large crystalloid volumes.",
      "Lactate pathophysiology: tissue hypoperfusion and mitochondrial dysfunction cause anaerobic glycolysis, producing lactic acid (high anion-gap metabolic acidosis: pH 7.30, HCO3 15 mEq/L); metformin also raises lactate and must be held in sepsis with acute kidney injury. Early recognition and antibiotics within 1 hour lowers mortality roughly 7–8% for every hour of delay in septic shock.",
    ],
    nursesNote0800:
      "71-year-old male with an indwelling urethral catheter for 6 days arrives with fever, shaking chills and new confusion. T 39.1 °C, HR 118/min, RR 26/min, BP 102/58 mm Hg (MAP 73), SpO2 94% on room air, GCS 14, skin warm and flushed. Urine in the catheter bag is cloudy and malodorous. WBC 21.4 x10^3/mcL with 18% bands, lactate 2.9 mmol/L, procalcitonin 14.2 ng/mL, glucose 262 mg/dL. Urinalysis shows nitrite positive, large leukocyte esterase and more than 100 WBC/hpf. qSOFA score 3. Blood cultures x 2 are drawn from separate sites at 0745 before any antibiotic and a new catheter is placed with a fresh urine culture.",
    hpNote:
      "Sepsis from catheter-associated urinary tract infection (likely gram-negative bacteremia) with early organ dysfunction (confusion, thrombocytopenia 148, lactate 2.9). Hour-1 sepsis bundle initiated. Sulfonamide allergy does not preclude beta-lactam use. Hold metformin and lisinopril.",
    ordersText:
      "1. Blood cultures x 2 (done) and urine culture from the new catheter. 2. Piperacillin-tazobactam 4.5 g IV now then every 6 hours (within 1 hour of recognition). 3. Lactated Ringer 1,000 mL IV bolus over 30 minutes and reassess; complete 30 mL/kg (2,400 mL) if MAP remains below 65 mm Hg or lactate 4 mmol/L or more. 4. Repeat lactate in 2 hours if initial lactate above 2 mmol/L. 5. Norepinephrine infusion starting at 0.05 mcg/kg/min, titrate to MAP 65 mm Hg or higher if hypotension persists during or after fluids (central line or large proximal peripheral vein for short-term use). 6. Hourly urine output, continuous cardiac monitoring and arterial line if on vasopressor. 7. Hold metformin and lisinopril; insulin infusion or sliding scale for glucose 140–180 mg/dL. 8. Acetaminophen 650 mg PO or PR for fever. 9. Transfer to ICU if vasopressors required. 10. Consider hydrocortisone 200 mg/day IV if norepinephrine dose is 0.25 mcg/kg/min or higher for at least 4 hours.",
    nursesNote1015:
      "After the first 1,000 mL lactated Ringer bolus, the client is worse. BP 82/44 mm Hg (MAP 57), HR 132/min, RR 30/min, T 38.4 °C, GCS 12. Knees are cool and mottled with capillary refill of 5 seconds. Urine output has dropped to 15 mL/hr (0.19 mL/kg/hr) for 2 hours. Repeat labs: lactate 4.8 mmol/L, WBC 24.8, creatinine 1.9 mg/dL, platelets 112, ABG pH 7.30 / HCO3 15 mEq/L. Piperacillin-tazobactam was started at 0835 (50 minutes after cultures). The team recognizes fluid-refractory septic shock.",
    progressNote1130:
      "The client received the remaining 1,400 mL to complete 2,400 mL (30 mL/kg) lactated Ringer and norepinephrine was started via a large antecubital vein and titrated to 0.12 mcg/kg/min. Now BP 104/60 mm Hg (MAP 75), HR 108/min, RR 22/min, T 38.0 °C, SpO2 96% on 2 L/min, GCS 14, capillary refill 3 seconds, urine output 48 mL/hr. Repeat lactate 2.3 mmol/L (52% clearance). Creatinine 1.8 mg/dL and platelets 104 remain abnormal. Transfer to the ICU is in progress with a central line planned. Blood glucose 262 mg/dL requires insulin.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify T 39.1 °C, HR 118/min, RR 26/min, new confusion, WBC 21.4 with 18% bands, lactate 2.9 then 4.8 mmol/L, cloudy catheter urine, MAP falling to 57 mm Hg after fluids, mottled knees, and urine output 15 mL/hr.",
      analyzeCues:
        "Link the infected catheter to a gram-negative systemic inflammatory response with vasodilation and capillary leak, tissue hypoperfusion and lactic acidosis, and organ dysfunction (AKI, thrombocytopenia, encephalopathy) with fluid-refractory hypotension.",
      prioritizeHypotheses:
        "Prioritize progression of septic shock to multiple organ dysfunction syndrome and death.",
      generateSolutions:
        "Give antibiotics within 1 hour after cultures, complete 30 mL/kg balanced crystalloid, start norepinephrine for MAP below 65 mm Hg, remove or replace the source, hold nephrotoxic and lactate-raising drugs, and transfer to the ICU.",
      takeAction:
        "Infuse lactated Ringer 2,400 mL total, run antibiotics, titrate norepinephrine to MAP 65 mm Hg or higher with extravasation monitoring, measure hourly urine output, and repeat lactate.",
      evaluateOutcomes:
        "Confirm MAP 75 mm Hg, urine output 48 mL/hr, lactate falling from 4.8 to 2.3 mmol/L, improved mental status and capillary refill, while continuing to monitor creatinine, platelets and vasopressor requirements.",
    },
    pharmacologyAndAntidotes: [
      "Broad-spectrum antibiotics within 1 hour of recognition (after cultures if no delay): piperacillin-tazobactam 4.5 g IV every 6 hours or cefepime 2 g IV every 8 hours; add vancomycin for MRSA risk; carbapenem (meropenem) for ESBL risk. Check allergy history (sulfa allergy does not preclude beta-lactams; true penicillin anaphylaxis does), renal dosing, and de-escalate to culture results at 48–72 hours. Each hour of delay raises mortality.",
      "Balanced crystalloids (lactated Ringer or Plasma-Lyte) 30 mL/kg (2,400 mL for 80 kg) over 3 hours: preferred to normal saline because of less hyperchloremic acidosis; reassess after each bolus (lung sounds, SpO2, JVD, urine output, passive leg raise) to prevent pulmonary edema, especially in heart failure or renal disease.",
      "Norepinephrine (first-line vasopressor, 0.05–0.5 mcg/kg/min): alpha-1 vasoconstriction with modest beta-1 effect to restore MAP 65 mm Hg or higher; start early rather than waiting for all fluid; infuse via a central line when possible, or a large proximal peripheral vein for a limited time; check the site hourly for extravasation (blanching, coolness, pain) and infiltrate with phentolamine per policy. Add vasopressin 0.03 units/min if norepinephrine exceeds 0.25–0.5 mcg/kg/min, and epinephrine as a third agent.",
      "Hydrocortisone 200 mg/day IV (50 mg every 6 hours) when norepinephrine remains 0.25 mcg/kg/min or higher for at least 4 hours; insulin to keep glucose 140–180 mg/dL; avoid dopamine as first-line (more arrhythmias); avoid furosemide while hypotensive (can worsen hypovolemia and renal perfusion); avoid sodium bicarbonate unless pH below 7.2 with AKI.",
      "Supportive and preventive care: venous thromboembolism prophylaxis (heparin or enoxaparin), stress ulcer prophylaxis (pantoprazole) if at risk, early enteral nutrition, remove or replace infected devices, lung-protective ventilation if ARDS develops, and early mobility. Hold metformin (lactic acidosis risk) and lisinopril (hypotension and AKI risk) during septic shock.",
    ],
    redFlagsAndComplications: [
      "Fluid-refractory hypotension with MAP below 65 mm Hg, lactate above 4 mmol/L, mottled skin, capillary refill 5 seconds or more, and oliguria below 0.5 mL/kg/hr: septic shock needs vasopressors and ICU care",
      "Acute kidney injury (creatinine up 0.3 mg/dL or more) and acute respiratory distress syndrome (PaO2/FiO2 below 300 with bilateral infiltrates)",
      "Disseminated intravascular coagulation: falling platelets, prolonged PT/aPTT, low fibrinogen, elevated D-dimer, bleeding from IV sites and mucosa alongside microvascular thrombosis",
      "Delay in antibiotics, giving antibiotics before cultures when no delay would result, or underdosing fluids; each hour of delay in septic shock is associated with increased mortality",
      "Norepinephrine extravasation with skin necrosis; pulmonary edema from over-resuscitation; hyperglycemia and steroid complications; persistent hypotension may signal adrenal insufficiency",
    ],
    q1Recognize: {
      abnormalCues: [
        "Temperature 39.1 °C, heart rate 118/min, respiratory rate 26/min and new confusion in a client with a 6-day indwelling catheter",
        "WBC 21.4 x10^3/mcL with 18% bands, procalcitonin 14.2 ng/mL and cloudy urine with nitrite positive and more than 100 WBC/hpf",
        "Lactate rising from 2.9 to 4.8 mmol/L with ABG pH 7.30 and HCO3 15 mEq/L",
        "BP 82/44 mm Hg (MAP 57) after a 1,000 mL bolus with mottled knees, capillary refill 5 seconds and urine output 15 mL/hr",
      ],
      normalCues: [
        "MAP of 73 mm Hg at presentation (above 65 mm Hg threshold)",
        "Baseline creatinine of 1.0 mg/dL documented in the history",
      ],
    },
    q2Analyze: {
      col1Label: "Infection source and systemic inflammatory response",
      col2Label: "Tissue hypoperfusion and organ dysfunction",
      col3Label: "Hour-1 bundle priority and safety actions",
      rows: [
        { text: "Temperature 39.1 °C, WBC 21.4 with 18% bands and procalcitonin 14.2 ng/mL", col: "c1", explanation: "Bandemia and very high procalcitonin indicate a severe bacterial infection with a dysregulated cytokine response." },
        { text: "Nitrite-positive cloudy urine with more than 100 WBC/hpf in a client with a 6-day catheter", col: "c1", explanation: "Biofilm on the catheter allows gram-negative bacteria such as E. coli and Klebsiella to ascend and seed the bloodstream, making the urinary tract the likely source." },
        { text: "Lactate 4.8 mmol/L, BP 82/44 mm Hg and capillary refill 5 seconds with mottled knees", col: "c2", explanation: "Vasodilation and capillary leak reduce effective circulating volume; tissue hypoxia produces anaerobic metabolism, so a high lactate plus pressor need after adequate fluids defines septic shock." },
        { text: "Creatinine 1.9 mg/dL, urine output 15 mL/hr, platelets 112 and GCS 12", col: "c2", explanation: "These are SOFA organ-dysfunction criteria (kidney, coagulation and brain), showing that the infection has progressed to severe sepsis." },
        { text: "Drawing blood cultures before the first antibiotic dose and giving the antibiotic within 1 hour", col: "c3", explanation: "Cultures taken before antibiotics preserve diagnostic yield, but treatment must not be delayed because each hour of delay in septic shock increases mortality." },
        { text: "30 mL/kg lactated Ringer (2,400 mL) then norepinephrine to MAP 65 mm Hg or higher", col: "c3", explanation: "Volume restores preload; if MAP stays below 65 mm Hg, norepinephrine is the first-line vasopressor and should be started early rather than waiting for all fluid to finish." },
      ],
    },
    q3Prioritize: {
      topRisk: "septic shock progressing to multiple organ dysfunction syndrome and death",
      distractorRisks: ["hypovolemic shock from hemorrhage", "anaphylactic shock to piperacillin-tazobactam", "neurogenic shock from spinal cord injury"],
      evidence1: "MAP 57 mm Hg with lactate 4.8 mmol/L after the initial 1,000 mL fluid bolus",
      distractorEv1: ["history of benign prostatic hyperplasia", "blood glucose of 262 mg/dL"],
      evidence2: "urine output 15 mL/hr, creatinine 1.9 mg/dL and platelets falling to 112 x10^3/mcL",
      distractorEv2: ["documented sulfonamide allergy", "daily tamsulosin use"],
    },
    q4Solutions: {
      indicated: [
        "Complete the remaining balanced crystalloid to total 30 mL/kg (2,400 mL of lactated Ringer) with frequent reassessment of lung sounds, SpO2 and perfusion.",
        "Start norepinephrine and titrate to MAP 65 mm Hg or higher through a central line or large proximal vein while checking the IV site hourly for extravasation.",
        "Confirm blood cultures were collected, administer piperacillin-tazobactam within the first hour after recognition, and replace the indwelling catheter.",
        "Hold metformin and lisinopril, measure hourly urine output (goal 40 mL/hr or more), repeat lactate in 2 hours and give insulin for glucose 140–180 mg/dL.",
      ],
      contraindicated: [
        "Delay antibiotics until the culture results return in 48 hours.",
        "Administer furosemide 40 mg IV push to increase urine output while the MAP is 57 mm Hg.",
      ],
    },
    q5Bowtie: {
      condition: "Septic Shock Secondary to Catheter-Associated Urinary Tract Infection (Urosepsis)",
      distractorConditions: ["Hypovolemic Shock from Dehydration", "Cardiogenic Shock", "Neurogenic Shock"],
      actions: [
        "Administer 30 mL/kg balanced crystalloid and broad-spectrum IV antibiotics within 1 hour after blood cultures are collected",
        "Titrate norepinephrine to keep MAP at 65 mm Hg or higher and transfer to the ICU",
      ],
      distractorActions: [
        "Give oral ciprofloxacin and encourage oral fluids on the medical-surgical unit",
        "Administer furosemide 40 mg IV push for oliguria",
        "Withhold IV fluids because of the client's age and give acetaminophen only",
      ],
      parameters: [
        "Mean arterial pressure, hourly urine output, repeat lactate and level of consciousness",
        "WBC, culture results, serum creatinine and platelet count",
      ],
      distractorParameters: [
        "Chvostek sign",
        "Serum uric acid",
        "Hemoglobin A1c only",
      ],
    },
    q6Evaluate: {
      effective: [
        "MAP improved from 57 to 75 mm Hg on norepinephrine at 0.12 mcg/kg/min",
        "Urine output increased from 15 mL/hr to 48 mL/hr (0.6 mL/kg/hr)",
        "Lactate decreased from 4.8 to 2.3 mmol/L (52% clearance) with GCS improving from 12 to 14",
      ],
      ineffective: [
        "Client remains dependent on vasopressor support with temperature 38.0 °C and creatinine 1.8 mg/dL, which means ongoing organ dysfunction needs ICU monitoring",
        "Platelets continue to fall (104 x10^3/mcL), requiring monitoring for disseminated intravascular coagulation",
      ],
      unrelated: "Client has a documented sulfonamide antibiotic allergy (rash)",
    },
  },

  /* ================================================================== */
  /* 27. ANAPHYLACTIC SHOCK                                              */
  /* ================================================================== */
  {
    no: 27,
    systemGroup: "5. Critical Care / Emergency",
    system: "Multisystem",
    category: "Physiological Adaptation",
    topic: "Anaphylactic Shock",
    title: "Case 27: Anaphylactic Shock — Tree-Nut Reaction, IM Epinephrine, Biphasic Recurrence on Propranolol & Glucagon Rescue",
    difficulty: "advanced",
    summary:
      "A 27-year-old woman taking propranolol for migraine prophylaxis develops urticaria, lip angioedema, stridor and hypotension (78/42 mm Hg, SpO2 88%) minutes after eating walnuts. After initial improvement with IM epinephrine she has a biphasic recurrence with blunted tachycardia (HR 62/min) and poor epinephrine response from beta-blockade, requiring IV glucagon, epinephrine infusion, fluids and airway readiness.",
    patient: {
      name: "Priya Nair",
      age: "27 years",
      gender: "Female",
      setting: "Emergency Department",
      chiefComplaint: "Swelling of lips and tongue, hives, wheezing and lightheadedness beginning 15 minutes after eating a cookie containing walnuts",
      history:
        "Migraine with aura, seasonal allergic rhinitis, known tree-nut allergy (previous hives only; never prescribed an epinephrine auto-injector); weight 60 kg",
      meds: [
        "Propranolol ER 80 mg PO daily (migraine prophylaxis)",
        "Sumatriptan 50 mg PO PRN",
        "Combined oral contraceptive pill daily",
      ],
      allergies: "Tree nuts (walnuts, pecans: hives)",
      vitals: {
        Temperature: "37.0 °C (98.6 °F)",
        "Heart rate": "112/min (blunted by beta-blocker)",
        "Respiratory rate": "30/min",
        "Blood pressure": "78/42 mm Hg",
        SpO2: "88% on room air",
      },
    },
    vitalsTrend: [
      ["Heart rate", "112/min", "62/min despite hypotension", "84/min"],
      ["Blood pressure", "78/42 mm Hg", "76/38 mm Hg", "106/64 mm Hg"],
      ["Respiratory status", "RR 30/min, inspiratory stridor, wheeze, hoarse voice", "RR 28/min, recurrent stridor and wheeze", "RR 18/min, no stridor, lungs clear"],
      ["SpO2", "88% on room air", "89% on 15 L non-rebreather", "96% on 4 L/min nasal cannula"],
      ["Skin / swelling", "Diffuse urticaria, lip and tongue angioedema, flushing", "Urticaria returned, lip swelling recurred", "Faint erythema only; angioedema resolved"],
    ],
    labRows: [
      ["Serum tryptase", "< 11.4 ng/mL (drawn 1–3 hours after onset)", "Drawn at 0825; result pending", "31.4 ng/mL (H)"],
      ["Arterial blood gas", "pH 7.35–7.45 / PaCO2 35–45 / PaO2 80–100 mm Hg", "pH 7.26 (L) / PaCO2 38 / PaO2 61 (L) on non-rebreather", "pH 7.37 / PaCO2 38 / PaO2 92 on 4 L/min"],
      ["Lactate", "0.5–2.0 mmol/L", "4.4 mmol/L (C)", "1.8 mmol/L"],
      ["Random blood glucose", "70–140 mg/dL", "88 mg/dL (before glucagon)", "176 mg/dL (H) (after glucagon)"],
      ["Serum potassium", "3.5–5.0 mEq/L", "3.7 mEq/L", "3.6 mEq/L"],
    ],
    labsAndDiagnostics: [
      "Clinical diagnosis (do not wait for labs): anaphylaxis is highly likely when there is (1) acute skin or mucosal involvement (hives, flushing, angioedema) plus respiratory compromise or reduced blood pressure, or (2) two or more of skin/mucosa, respiratory, hypotension/end-organ dysfunction, and persistent gastrointestinal symptoms after a likely allergen, or (3) hypotension after a known allergen. Systolic BP below 90 mm Hg (or 30% below baseline) in an adult defines anaphylactic shock.",
      "Pathophysiology: Type I IgE-mediated hypersensitivity. Allergen cross-links IgE on mast cells and basophils, causing degranulation with histamine, tryptase, leukotrienes and prostaglandins: vasodilation, capillary leak (up to 35% of plasma volume shifts into tissues within minutes), bronchospasm, laryngeal edema and myocardial depression. Common triggers: foods (peanut, tree nuts, shellfish, milk), insect stings, medications (penicillins, cephalosporins, NSAIDs, contrast), and latex.",
      "Serum tryptase (peaks 1–2 hours after onset, drawn within 1–3 hours; compare with baseline: acute value above 1.2 times baseline plus 2 ng/mL supports anaphylaxis) was 31.4 ng/mL (reference below 11.4). A normal tryptase does not exclude food-triggered anaphylaxis. Metabolic changes: lactic acidosis (lactate 3.8 to 4.4 mmol/L) from hypoperfusion and epinephrine, and mild hypokalemia from beta-2 stimulation.",
      "Biphasic reactions occur in 4–5% of clients (up to 72 hours later, typically within 8 hours) and are more likely with severe initial reactions, more than one dose of epinephrine needed, delayed epinephrine, and beta-blocker or ACE-inhibitor therapy. Observation of at least 4–6 hours is standard after a good response to one dose and mild reactions; severe or refractory reactions require 12–24 hours of monitored observation or admission.",
      "Beta-blocker interference: propranolol (non-selective) blocks beta-1 (heart rate and contractility) and beta-2 (bronchodilation) receptors, which blunts epinephrine response, can cause paradoxical bradycardia from unopposed alpha stimulation and vagal reflex, and makes bronchospasm and hypotension refractory. Glucagon bypasses beta receptors by activating glucagon-receptor adenylyl cyclase to raise cAMP in the heart and smooth muscle.",
    ],
    nursesNote0800:
      "27-year-old female arrives in distress 20 minutes after eating a cookie later found to contain walnuts. She has diffuse urticaria, flushing, swollen lips and tongue, a hoarse voice, audible inspiratory stridor and expiratory wheeze, and has vomited once. BP 78/42 mm Hg, HR 112/min, RR 30/min, SpO2 88% on room air, T 37.0 °C. She is anxious and reports lightheadedness and a sense of doom. Medications include daily propranolol ER 80 mg. Epinephrine 0.5 mg IM was given in the mid-anterolateral thigh at 0803 with a second IM dose at 0812. Two large-bore IVs are placed and a 1,000 mL lactated Ringer bolus is running with 15 L/min oxygen by non-rebreather mask.",
    hpNote:
      "Anaphylactic shock due to IgE-mediated tree-nut allergy, with airway involvement (laryngeal edema and bronchospasm) and distributive hypotension. Client takes a non-selective beta-blocker (propranolol), which may blunt the response to epinephrine and cause a refractory course. Observe for biphasic reaction.",
    ordersText:
      "1. Epinephrine 1 mg/mL (1:1,000) 0.5 mg IM into the anterolateral mid-thigh now, repeat every 5–15 minutes as needed (0.01 mg/kg, maximum 0.5 mg per dose). 2. Place supine with legs elevated; if respiratory distress or vomiting, allow position of comfort or lateral recumbent; do NOT allow standing or sitting suddenly. 3. High-flow oxygen 15 L/min by non-rebreather mask. 4. Two large-bore IV lines with 1,000 mL lactated Ringer bolus (20 mL/kg), repeat as needed. 5. Albuterol 2.5 mg nebulized for wheeze. 6. Adjunctive (after epinephrine): diphenhydramine 50 mg IV, famotidine 20 mg IV. 7. Continuous cardiac monitor and SpO2; BP every 5 minutes. 8. Serum tryptase, ABG and lactate. 9. If refractory to epinephrine or taking beta-blocker: glucagon 1–5 mg IV over 5 minutes, then 5–15 mcg/min infusion; epinephrine IV infusion 0.1 mcg/kg/min (titrate), difficult-airway cart at bedside. 10. Hold propranolol.",
    nursesNote1015:
      "At 0900 the client had improved (BP 106/64 mm Hg, stridor resolved). At 1015, about 2 hours later, urticaria and lip swelling return with recurrent inspiratory stridor and wheeze. BP 76/38 mm Hg, HR 62/min (inappropriately slow for shock), RR 28/min, SpO2 89% on a non-rebreather. A third IM epinephrine 0.5 mg dose was given at 1012 with minimal response. ABG pH 7.26, PaCO2 38 mm Hg, PaO2 61 mm Hg, lactate 4.4 mmol/L. The provider diagnoses biphasic, beta-blocker-refractory anaphylactic shock and orders glucagon 1–5 mg IV over 5 minutes, an epinephrine IV infusion, a second 1,000 mL crystalloid bolus and airway preparation.",
    progressNote1130:
      "Glucagon 5 mg IV was given over 5 minutes with the client turned side-lying and suction ready after one episode of emesis. An epinephrine infusion at 0.1 mcg/kg/min was titrated and is now weaning. BP 106/64 mm Hg, HR 84/min, RR 18/min, SpO2 96% on 4 L/min nasal cannula, no stridor and lungs clear. ABG pH 7.37, PaCO2 38 mm Hg, PaO2 92 mm Hg, lactate 1.8 mmol/L. Blood glucose 176 mg/dL after glucagon; tryptase 31.4 ng/mL. She will be observed in the step-down unit for at least 24 hours. Client asks how she will know if the reaction comes back at home and whether she should keep taking propranolol.",
    ncjmmBlueprint: {
      recognizeCues:
        "Identify urticaria, lip and tongue angioedema, hoarse voice, stridor and wheeze, BP 78/42 mm Hg, SpO2 88%, walnut exposure, daily propranolol, and the later biphasic recurrence with HR 62/min and BP 76/38 mm Hg after three IM epinephrine doses.",
      analyzeCues:
        "Explain IgE-mediated mast-cell degranulation causing vasodilation, capillary leak and airway edema, and why non-selective beta-blockade blunts epinephrine and produces bradycardia, necessitating glucagon.",
      prioritizeHypotheses:
        "Prioritize airway obstruction and refractory anaphylactic shock progressing to cardiopulmonary arrest.",
      generateSolutions:
        "Give IM epinephrine immediately (anterolateral thigh), start IV glucagon for beta-blocker refractoriness, give crystalloid boluses and oxygen, keep the client supine with legs elevated, prepare a difficult airway, and observe for biphasic reactions.",
      takeAction:
        "Administer glucagon slowly with side-lying positioning and suction for vomiting, maintain epinephrine infusion with continuous monitoring, give fluids and oxygen, and have the airway team available.",
      evaluateOutcomes:
        "Confirm BP 106/64 mm Hg, HR 84/min, resolved stridor and SpO2 96%, then teach auto-injector use, strict allergen avoidance, medical alert identification and review of propranolol with the prescriber.",
    },
    pharmacologyAndAntidotes: [
      "Epinephrine is the first-line and only life-saving drug: 0.01 mg/kg of the 1 mg/mL (1:1,000) concentration IM (adult maximum 0.5 mg; auto-injector 0.3 mg) into the anterolateral mid-thigh (vastus lateralis), repeated every 5–15 minutes. It reverses vasodilation (alpha-1), bronchospasm (beta-2), and mast-cell mediator release, and increases cardiac output (beta-1). IM thigh absorption is faster than deltoid or subcutaneous. Never give undiluted 1 mg/mL IV push (fatal dysrhythmias); IV use is limited to a diluted infusion (0.1 mcg/kg/min) with continuous monitoring in refractory shock.",
      "Glucagon 1–5 mg IV over 5 minutes then 5–15 mcg/min infusion: rescue for beta-blocker-associated refractory anaphylaxis because it raises cAMP independent of beta receptors, increasing contractility and heart rate. Adverse effects: nausea and vomiting (aspiration risk, so position lateral and have suction ready), hyperglycemia and hypokalemia; monitor blood glucose.",
      "H1 antihistamine (diphenhydramine 25–50 mg IV) and H2 antagonist (famotidine 20 mg IV) relieve itching and hives but do NOT treat airway edema, shock or bronchospasm and must never delay epinephrine. Diphenhydramine causes sedation that can mask deterioration. Albuterol treats wheeze; IV or oral corticosteroids (methylprednisolone) have no proven effect on acute shock or on preventing biphasic reactions and are not first-line.",
      "Fluid resuscitation: 1,000 mL (20 mL/kg) isotonic crystalloid boluses repeated for persistent hypotension because capillary leak can shift up to 35% of intravascular volume; position supine with legs elevated (never sit or stand suddenly: empty ventricle syndrome and sudden cardiac arrest). Vasopressors (norepinephrine, vasopressin) are second-line when epinephrine and fluids fail.",
      "Discharge teaching: prescribe two epinephrine auto-injectors, teach to inject into the outer mid-thigh (through clothing) and hold in place 3 seconds, call 911 after every use even if symptoms improve, lie flat, avoid all tree nuts and cross-contact (read labels, ask restaurants), wear a medical alert bracelet, carry the auto-injectors at all times, obtain allergist referral and review non-selective beta-blockers and ACE inhibitors with the prescriber (alternative migraine prophylaxis such as candesartan or topiramate).",
    ],
    redFlagsAndComplications: [
      "Airway obstruction: hoarseness, drooling, stridor, voice change, tongue and uvular swelling; prepare for rapid-sequence intubation, difficult-airway cart and surgical airway (cricothyrotomy) early",
      "Refractory anaphylactic shock in clients taking beta-blockers or ACE inhibitors: poor epinephrine response, bradycardia and persistent hypotension require glucagon, epinephrine infusion and ICU-level care",
      "Biphasic reaction (recurrence 1–72 hours later without re-exposure) requires extended monitored observation after a severe reaction",
      "Cardiovascular collapse and arrest when the client stands or sits abruptly during shock; myocardial ischemia after epinephrine in older clients or those with coronary disease",
      "Giving antihistamines or steroids instead of epinephrine, delaying epinephrine, using subcutaneous or deltoid sites, or administering IV push 1 mg/mL epinephrine are critical medication errors",
    ],
    q1Recognize: {
      abnormalCues: [
        "Diffuse urticaria with lip and tongue angioedema and hoarse voice 15–20 minutes after eating walnuts",
        "Inspiratory stridor and wheeze with RR 30/min and SpO2 88% on room air",
        "Blood pressure 78/42 mm Hg with a heart rate of only 112/min on daily propranolol (blunted tachycardia)",
        "At 1015, recurrent stridor with BP 76/38 mm Hg and heart rate 62/min after three IM epinephrine doses, and serum tryptase 31.4 ng/mL",
      ],
      normalCues: [
        "Temperature 37.0 °C (afebrile, no infectious process)",
        "Serum potassium 3.7 mEq/L within normal limits at 1015",
      ],
    },
    q2Analyze: {
      col1Label: "IgE-mediated anaphylaxis pathophysiology",
      col2Label: "Beta-blocker interference and refractory reaction",
      col3Label: "Safe epinephrine and positioning practice",
      rows: [
        { text: "Urticaria, lip and tongue angioedema within 20 minutes of eating walnuts", col: "c1", explanation: "Allergen cross-links IgE on mast cells, causing histamine and tryptase release that increase vascular permeability and cause skin and mucosal swelling." },
        { text: "BP 78/42 mm Hg and lactate 4.4 mmol/L at 1015", col: "c1", explanation: "Widespread vasodilation and capillary leak shift plasma out of the circulation, producing distributive hypovolemic shock with tissue hypoperfusion." },
        { text: "Heart rate of 62/min and minimal response to a third IM epinephrine dose while hypotensive", col: "c2", explanation: "Propranolol blocks beta-1 and beta-2 receptors, blunting epinephrine's inotropic, chronotropic and bronchodilating effects and allowing unopposed alpha effects with reflex bradycardia." },
        { text: "Glucagon 1–5 mg IV over 5 minutes with suction ready", col: "c2", explanation: "Glucagon raises cAMP through glucagon receptors, bypassing the blocked beta receptors to restore heart rate and contractility, but it commonly causes vomiting, so aspiration precautions are needed." },
        { text: "Epinephrine 1 mg/mL given as 0.5 mg IM into the mid-anterolateral thigh", col: "c3", explanation: "The thigh muscle has high blood flow for rapid absorption; the adult dose is 0.01 mg/kg with a 0.5 mg maximum; IV push of the 1 mg/mL concentration risks fatal dysrhythmia." },
        { text: "Keeping the client supine with legs elevated and preventing sudden standing", col: "c3", explanation: "Sudden upright posture in shock can cause empty ventricle syndrome and cardiac arrest because venous return falls abruptly." },
      ],
    },
    q3Prioritize: {
      topRisk: "refractory anaphylactic shock with airway obstruction leading to cardiopulmonary arrest",
      distractorRisks: ["delayed type IV contact dermatitis", "serum sickness from immune complexes", "acute exacerbation of seasonal rhinitis"],
      evidence1: "recurrent stridor with BP 76/38 mm Hg and heart rate 62/min after three IM epinephrine doses",
      distractorEv1: ["afebrile temperature of 37.0 °C", "serum potassium of 3.7 mEq/L"],
      evidence2: "daily propranolol use that blunts the epinephrine response",
      distractorEv2: ["oral contraceptive use", "as-needed sumatriptan use"],
    },
    q4Solutions: {
      indicated: [
        "Administer glucagon 1–5 mg IV over 5 minutes as ordered for beta-blocker-refractory anaphylaxis and position the client side-lying with suction ready for vomiting.",
        "Continue high-flow oxygen, give the 1,000 mL crystalloid bolus through two large-bore IVs, and maintain the epinephrine infusion with continuous cardiac and BP monitoring.",
        "Prepare for advanced airway management with the difficult-airway cart, intubation and cricothyrotomy equipment because stridor and angioedema recurred.",
        "Check blood glucose after glucagon and keep the client under monitored observation for a biphasic reaction for at least 24 hours.",
      ],
      contraindicated: [
        "Allow the client to sit up and walk to the restroom because she is nauseated.",
        "Give diphenhydramine 50 mg IV push and hold further epinephrine until the antihistamine takes effect.",
      ],
    },
    q5Bowtie: {
      condition: "Beta-Blocker-Refractory Anaphylactic Shock with Biphasic Reaction (Tree-Nut Allergy)",
      distractorConditions: ["Panic Attack with Hyperventilation", "Acute Asthma Exacerbation", "Vasovagal Syncope"],
      actions: [
        "Give epinephrine 0.5 mg IM (1 mg/mL) into the mid-thigh with IV glucagon and a crystalloid bolus",
        "Maintain the airway with high-flow oxygen and prepare for intubation while keeping the client supine with legs elevated and on continuous monitoring",
      ],
      distractorActions: [
        "Administer diphenhydramine alone and observe",
        "Administer undiluted epinephrine 1 mg/mL as an IV push",
        "Administer epinephrine subcutaneously into the deltoid",
      ],
      parameters: [
        "Airway patency (stridor, voice, angioedema), respiratory rate and SpO2",
        "Blood pressure, heart rate, mental status, skin findings and blood glucose",
      ],
      distractorParameters: [
        "Serum LDL cholesterol",
        "Urine specific gravity",
        "Bowel sounds",
      ],
    },
    q6Evaluate: {
      effective: [
        "Blood pressure improved from 76/38 to 106/64 mm Hg and heart rate from 62 to 84/min",
        "Stridor and wheeze resolved with respiratory rate 18/min and SpO2 96% on 4 L/min",
        "ABG improved to pH 7.37 and PaO2 92 mm Hg with lactate normalizing to 1.8 mmol/L",
      ],
      ineffective: [
        "Client has no epinephrine auto-injector at home and asks whether to continue propranolol, which requires prescriber review and discharge teaching",
        "Blood glucose is 176 mg/dL after glucagon and the client remains at risk for another biphasic reaction, requiring extended monitored observation",
      ],
      unrelated: "Client takes a combined oral contraceptive pill daily",
    },
  },
];
