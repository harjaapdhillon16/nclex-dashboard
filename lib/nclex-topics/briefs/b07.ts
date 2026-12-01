import type { Brief } from "../index";

export const BRIEFS_07: Record<string, Brief> = {
  "M03-A-057": {
    summary: "Child abuse is physical, sexual, or emotional harm or neglect of a child by a caregiver. Nurses are mandated reporters and must recognize cues and report suspicion promptly.",
    key: [
      "Types: physical abuse, sexual abuse, emotional abuse, and neglect (most common).",
      "Nurses are mandated reporters: report reasonable suspicion, not proof, to child protective services.",
      "Reporters acting in good faith are legally protected; the nurse does not investigate or confront the family.",
      "Abusive head trauma (shaken baby) can cause retinal hemorrhage, subdural hematoma, and seizures with few outward signs.",
      "Risk factors include caregiver stress, substance use, domestic violence, and a child with special needs.",
    ],
    assess: [
      "Injury history that is inconsistent with the injury or the child's developmental ability",
      "Delay in seeking care; caregiver gives changing stories",
      "Bruises in various stages of healing, or patterned marks (belt, cigarette burn, bite)",
      "Bruising on the torso, ears, neck, or in a non-mobile infant",
      "Child is fearful, withdrawn, overly compliant, or shows regressive behavior",
    ],
    care: [
      "Ensure the child's immediate physical safety and treat injuries first.",
      "Report suspected abuse to child protective services/law enforcement per state law and agency policy.",
      "Document objectively: exact quotes, injury location and size, body map, photographs per policy.",
      "Interview the child privately in a calm setting using open-ended, non-leading questions.",
      "Remain nonjudgmental with caregivers; do not accuse, and notify the charge nurse or provider.",
      "Anticipate admission or a safe discharge plan until protective services evaluate the home.",
    ],
    teach: [
      "Teach caregivers about nonviolent discipline and age-appropriate expectations.",
      "Never shake an infant; teach coping strategies for inconsolable crying (put the baby down safely and step away).",
      "Refer caregivers to parenting classes, support groups, and counseling.",
    ],
    redFlags: [
      "Infant with altered consciousness, vomiting, or bulging fontanel after unexplained trauma -> suspect abusive head trauma, call provider/rapid response",
      "Child discloses abuse -> stay calm, believe the child, do not promise secrecy, and report",
      "Caregiver attempts to remove a child against medical advice -> notify provider, security, and protective services",
    ],
    priority: "Protect the child first and report reasonable suspicion of abuse to protective services; the nurse's job is to report, not to prove.",
  },

  "M03-A-058": {
    summary: "Elder abuse includes physical, emotional, sexual, and financial abuse, neglect, and abandonment of older adults. Early recognition and reporting protect vulnerable adults.",
    key: [
      "Types: physical, psychological, sexual, financial exploitation, neglect, abandonment, and self-neglect.",
      "Most abusers are known to the elder, often family caregivers under stress.",
      "Reporting to Adult Protective Services is required for nurses in most states; follow state law.",
      "Risk factors: dependence, dementia, isolation, caregiver burnout, and caregiver substance use.",
    ],
    assess: [
      "Unexplained bruises, fractures, burns, pressure injuries, or poor hygiene",
      "Dehydration, weight loss, or untreated medical conditions",
      "Sudden financial changes, missing belongings, or new signatories on accounts",
      "Elder appears fearful, withdrawn, or the caregiver will not let the elder speak alone",
    ],
    care: [
      "Interview the older adult privately and ask direct, nonjudgmental questions.",
      "Treat injuries and ensure immediate safety; consider admission if home is unsafe.",
      "Report suspected abuse or neglect to Adult Protective Services per state law.",
      "Document findings objectively with body maps, photographs per policy, and direct quotes.",
      "Assess caregiver stress and offer resources such as respite care and support groups.",
    ],
    teach: [
      "Teach older adults and families about community resources and adult day programs.",
      "Encourage protecting finances through trusted financial arrangements and regular account review.",
      "Teach caregivers stress management and where to find respite services.",
    ],
    redFlags: [
      "Elder reports fear of going home or of a specific person -> keep elder safe, notify provider and report",
      "Injuries inconsistent with explanation -> document, notify provider, and report",
      "Severe neglect (dehydration, untreated pressure injury, malnutrition) -> treat urgently and report",
    ],
    priority: "Assess the older adult alone, ensure safety, and report suspected abuse or neglect to Adult Protective Services.",
  },

  "M03-A-059": {
    summary: "Intimate partner violence (IPV) is physical, sexual, psychological, or economic abuse by a current or former partner. The nurse screens privately, ensures safety, documents, and refers.",
    key: [
      "Cycle of violence: tension building, acute battering, then honeymoon (reconciliation) phase.",
      "Victims may stay because of fear, financial dependence, children, love, or hope for change.",
      "Screen all women (and patients of any gender) privately with direct questions; never when the partner is present.",
      "Reporting requirements vary by state; child abuse and some injuries must be reported.",
      "Strangulation history, escalation, and weapons raise risk of homicide.",
    ],
    assess: [
      "Injuries in various healing stages, especially face, neck, breasts, abdomen, or defensive forearm injuries",
      "Explanations that do not match the injuries; delay in seeking care; frequent ED visits",
      "Partner is controlling, answers for the patient, or refuses to leave the room",
      "Anxiety, depression, sleep problems, substance use, or suicidal ideation",
      "Pregnancy-related complications such as late prenatal care or abdominal trauma",
    ],
    care: [
      "Provide privacy and ask directly and nonjudgmentally about violence.",
      "Treat injuries and assess immediate safety, including risk to children.",
      "Document in the patient's own words with body maps and photographs with consent.",
      "Help create a safety plan: safe place, emergency bag, documents, code word, and hotline number.",
      "Provide shelter and hotline referrals; respect the patient's right to make decisions.",
      "Do not recommend couples counseling or confront the abuser.",
    ],
    teach: [
      "Share the National Domestic Violence Hotline and local shelter contacts in a safe, discreet form.",
      "Teach that abuse is not the victim's fault and often escalates over time.",
      "Review how to prepare an escape plan and keep important documents accessible.",
    ],
    redFlags: [
      "Patient reports being strangled or threatened with a weapon -> high lethality risk, involve provider, social work, and safety planning",
      "Pregnant patient with abdominal trauma -> evaluate maternal and fetal status urgently",
      "Immediate danger to patient or children -> contact security/law enforcement per policy",
    ],
    priority: "Ensure the patient's safety and screen privately; support the patient's choices and do not blame or pressure her to leave.",
  },

  "M03-A-060": {
    summary: "Electroconvulsive therapy (ECT) delivers a controlled electrical stimulus under anesthesia to induce a brief seizure. It treats severe depression, catatonia, and treatment-resistant psychiatric disorders.",
    key: [
      "Used for severe depression (especially psychotic or suicidal), bipolar mania, and catatonia, when medications fail or rapid response is needed.",
      "Given under general anesthesia with a short-acting anesthetic and a muscle relaxant (succinylcholine) to prevent injury.",
      "Typical course is 6-12 treatments, two to three times per week.",
      "Informed consent is required; the patient may withdraw consent.",
      "Common effects: temporary confusion, headache, nausea, and short-term memory loss.",
    ],
    assess: [
      "Baseline mental status, memory, and mood before treatment",
      "Medical history: cardiac disease, increased intracranial pressure, recent stroke, pregnancy",
      "Vital signs, ECG, labs, and medications per provider order",
      "After treatment: level of consciousness, airway, orientation, and nausea",
    ],
    care: [
      "Verify signed informed consent and confirm NPO status for 6-8 hours.",
      "Remove dentures, jewelry, and hairpins; have the patient void before the procedure.",
      "Give pre-treatment medications (e.g., anticholinergic glycopyrrolate) as ordered; hold or give other drugs per provider.",
      "After ECT, position side-lying, monitor airway and vital signs until fully awake.",
      "Reorient the patient frequently; stay with them and provide a calm environment.",
      "Assist with ambulation and manage headache and nausea per orders.",
    ],
    meds: [
      "Short-acting anesthetic plus succinylcholine muscle relaxant are given; oxygenate before and after the seizure.",
      "Anticholinergic (glycopyrrolate) reduces secretions and bradycardia.",
      "Anticonvulsants and benzodiazepines may raise seizure threshold; follow provider orders on holding them.",
    ],
    teach: [
      "Explain that memory loss and confusion are usually temporary.",
      "Do not drive or make important decisions for 24 hours after treatment.",
      "Explain that maintenance medication or continuation ECT may be needed to prevent relapse.",
    ],
    redFlags: [
      "Prolonged seizure or apnea after ECT -> maintain airway, give oxygen, call provider/rapid response",
      "Persistent severe confusion or chest pain after ECT -> notify provider",
      "Patient refuses or revokes consent -> stop and notify provider; do not proceed",
    ],
    priority: "Confirm informed consent, NPO status, and airway readiness before ECT; afterwards protect the airway and reorient the patient.",
  },

  "M03-A-061": {
    summary: "Cognitive behavioral therapy (CBT) teaches patients to identify and change distorted thoughts that drive feelings and behaviors. It is a structured, time-limited, evidence-based therapy for depression, anxiety, and more.",
    key: [
      "Core idea: thoughts influence feelings and behaviors; changing distorted thinking changes mood.",
      "Structured, goal-oriented, time-limited (often 12-20 sessions), with homework between sessions.",
      "Cognitive distortions include all-or-nothing thinking, catastrophizing, overgeneralization, and personalization.",
      "Techniques: thought records, cognitive restructuring, behavioral activation, exposure, and problem solving.",
      "Effective for depression, anxiety, PTSD, OCD, and eating disorders.",
    ],
    assess: [
      "Negative automatic thoughts and recurring self-critical statements",
      "Avoidance behaviors and withdrawal from usual activities",
      "Patient's ability to engage in structured sessions and complete homework",
      "Suicidal ideation or safety risk that needs urgent intervention first",
    ],
    care: [
      "Build a collaborative relationship; the patient and therapist work together.",
      "Help the patient identify the link between events, thoughts, feelings, and behaviors.",
      "Guide the patient to challenge distortions and replace them with realistic thoughts.",
      "Assign and review homework such as thought logs and behavioral experiments.",
      "Reinforce progress and encourage practice of coping skills in daily life.",
    ],
    teach: [
      "Explain that thought changes take practice and improvement is gradual.",
      "Teach the patient to keep a daily thought record of triggers, thoughts, and feelings.",
      "Encourage completing homework and attending all sessions.",
    ],
    redFlags: [
      "Patient expresses suicidal thoughts or a plan -> stop therapy focus, assess safety, and notify provider immediately",
      "Worsening symptoms or inability to function -> notify provider",
    ],
    priority: "CBT works by changing distorted thoughts; the nurse supports the patient in identifying them and practicing homework.",
  },

  "M03-A-062": {
    summary: "Group therapy uses interaction among members and a leader to promote insight, support, and behavior change. Nurses must understand group phases, roles, and rules.",
    key: [
      "Phases: orientation (forming), working, and termination.",
      "The leader sets ground rules, ensures confidentiality, and keeps the group on task.",
      "Therapeutic factors include universality, hope, sharing information, and learning from others.",
      "Common roles: monopolizer, silent member, and help-rejecting complainer; the leader manages each.",
      "Group therapy is not appropriate for actively psychotic, violent, or acutely suicidal patients.",
    ],
    assess: [
      "Participation level and behavior toward other members",
      "Group cohesion, conflict, and subgroup formation",
      "Whether the patient is stable and able to tolerate group interaction",
      "Signs of distress or escalation during sessions",
    ],
    care: [
      "Set the purpose, rules, and confidentiality expectations at the first meeting.",
      "Encourage quiet members gently and limit monopolizing members respectfully.",
      "Address conflict openly and redirect hostile comments.",
      "Prepare members for termination in advance to reduce anxiety about ending.",
      "Document each member's participation and progress.",
    ],
    teach: [
      "Teach members to use I statements and listen without judgment.",
      "Explain that confidentiality has limits when safety is at risk.",
      "Encourage practicing new skills learned in group outside sessions.",
    ],
    redFlags: [
      "Member threatens self or others -> stop and assess, remove from group if needed, notify provider",
      "Member becomes agitated or violent -> maintain safety and use de-escalation",
      "Breach of confidentiality -> address it with the member and the group",
    ],
    priority: "Establish ground rules and confidentiality early, and keep the group safe and focused on its therapeutic purpose.",
  },

  "M03-A-063": {
    summary: "Family therapy treats the family as a system, targeting communication, roles, and boundaries rather than one individual. It helps when one member's problems affect the whole family.",
    key: [
      "The family is viewed as a system in which one member's behavior affects all others.",
      "The identified patient is the symptomatic member, who often reflects family dysfunction.",
      "Key concepts: boundaries, roles, triangulation, homeostasis, and communication patterns.",
      "A genogram maps relationships and patterns across generations.",
      "All relevant family members should be included; the therapist remains neutral.",
    ],
    assess: [
      "Family communication, roles, and decision making",
      "Boundaries: enmeshed (too close) or disengaged (too distant)",
      "Triangulation, scapegoating, and coalitions",
      "Strengths, supports, and coping patterns",
    ],
    care: [
      "Include all involved family members and encourage each person to speak.",
      "Remain neutral and avoid taking sides.",
      "Help members express feelings and listen to each other.",
      "Clarify roles and set healthy boundaries.",
      "Reinforce family strengths and set realistic shared goals.",
    ],
    teach: [
      "Teach direct, respectful communication and active listening.",
      "Explain that change in one member affects the whole family system.",
      "Provide community resources and support groups.",
    ],
    redFlags: [
      "Disclosure of abuse or violence in the family -> ensure safety and report as required",
      "Family member threatens self or others -> assess safety and notify provider",
    ],
    priority: "Treat the family as the client, stay neutral, and improve communication and boundaries among all members.",
  },

  "M03-A-064": {
    summary: "Lithium toxicity occurs when serum lithium exceeds the therapeutic range, causing neurologic and GI effects. Lithium has a narrow therapeutic index, so regular levels and monitoring are essential.",
    key: [
      "Therapeutic lithium level is about 0.6-1.2 mEq/L; toxicity begins above about 1.5 mEq/L.",
      "Dehydration, low sodium, and low-salt diets cause lithium retention and toxicity.",
      "NSAIDs, thiazide diuretics, and ACE inhibitors raise lithium levels.",
      "Lithium is renally excreted; kidney impairment increases risk.",
      "Draw trough levels 12 hours after the last dose.",
    ],
    assess: [
      "Early signs: fine hand tremor, nausea, diarrhea, polyuria, thirst",
      "Moderate signs: coarse tremor, vomiting, ataxia, slurred speech, muscle weakness",
      "Severe signs: confusion, seizures, coma, arrhythmias",
      "Hydration status, sodium intake, and renal function",
    ],
    care: [
      "Hold the next dose and notify the provider if toxicity signs appear.",
      "Obtain a stat serum lithium level; monitor sodium and renal function.",
      "Ensure airway, seizure precautions, and cardiac monitoring in severe toxicity.",
      "Give IV isotonic saline as ordered to promote excretion; hemodialysis may be needed for severe toxicity.",
      "Maintain fluids and consistent sodium intake.",
    ],
    labs: [
      "Lithium 0.6-1.2 mEq/L therapeutic; > 1.5 mEq/L toxic; > 2.0 mEq/L severe and may require dialysis.",
      "Sodium 135-145 mEq/L (typical adult range); low sodium increases lithium retention.",
      "BUN 10-20 mg/dL and creatinine 0.6-1.2 mg/dL (typical adult ranges); monitor kidney function.",
    ],
    meds: [
      "Lithium has a narrow therapeutic index; no antidote exists.",
      "Avoid NSAIDs and thiazide diuretics unless the provider adjusts the lithium dose.",
    ],
    teach: [
      "Drink 2-3 liters of fluid daily and keep sodium intake consistent.",
      "Report vomiting, diarrhea, or heavy sweating, which cause dehydration.",
      "Do not skip or stop lithium abruptly; keep regular lab appointments.",
    ],
    redFlags: [
      "Seizure, coma, or severe confusion -> call emergency team, protect airway, prepare for dialysis",
      "Persistent vomiting, diarrhea, or coarse tremor -> hold lithium, notify provider, get level",
    ],
    priority: "Hold lithium and notify the provider for toxicity signs; maintain hydration and sodium, and check serum lithium levels.",
  },

  "M03-A-065": {
    summary: "Serotonin syndrome is a potentially life-threatening reaction to excess serotonergic activity, usually from combining serotonergic drugs. It develops rapidly, within hours of starting or increasing a drug.",
    key: [
      "Caused by SSRIs, SNRIs, MAOIs, TCAs, triptans, tramadol, linezolid, St. John's wort, or combinations of them.",
      "Onset is rapid (hours); the triad is mental status change, autonomic instability, and neuromuscular hyperactivity.",
      "Clonus, hyperreflexia, and diarrhea help distinguish it from neuroleptic malignant syndrome (NMS).",
      "It is a medical emergency; management is stopping the serotonergic drugs and supportive care.",
    ],
    assess: [
      "Agitation, restlessness, confusion, hallucinations",
      "Tachycardia, hypertension, hyperthermia, diaphoresis, shivering",
      "Hyperreflexia, tremor, clonus (inducible or ocular), muscle rigidity",
      "Diarrhea, nausea, and dilated pupils",
    ],
    care: [
      "Stop all serotonergic drugs and notify the provider immediately.",
      "Provide cooling measures, IV fluids, and continuous cardiac monitoring.",
      "Maintain a calm, low-stimulation environment and seizure precautions.",
      "Anticipate benzodiazepines for agitation and cyproheptadine (serotonin antagonist) per provider.",
      "Monitor vital signs, temperature, and neurologic status frequently.",
    ],
    labs: [
      "CK, electrolytes, renal function, and WBC may be checked to rule out other causes and assess complications.",
    ],
    meds: [
      "Cyproheptadine is the serotonin antagonist used in moderate to severe cases.",
      "Benzodiazepines control agitation and muscle activity; avoid physical restraints, which worsen hyperthermia.",
      "Do not combine MAOIs with SSRIs; allow a washout period between them as prescribed.",
    ],
    teach: [
      "Tell all providers about every medication, supplement, and herbal product, including St. John's wort.",
      "Do not combine antidepressants or add new serotonergic drugs without provider approval.",
      "Know the early signs: agitation, sweating, tremor, and diarrhea; seek care at once.",
    ],
    redFlags: [
      "Temperature above 104 F (40 C), rigidity, or seizures -> emergency; cool the patient and call rapid response",
      "Rapid worsening of confusion or tachycardia after a medication change -> stop the drug and notify the provider",
    ],
    priority: "Stop the serotonergic drugs and notify the provider immediately; treat the symptoms and monitor for hyperthermia.",
  },

  "M03-A-066": {
    summary: "Neuroleptic malignant syndrome (NMS) is a rare, life-threatening reaction to antipsychotics causing severe rigidity, fever, and autonomic instability. It is a medical emergency.",
    key: [
      "Caused by antipsychotics (especially high-potency first-generation drugs); also by abrupt dopamine agonist withdrawal.",
      "Classic signs: lead-pipe muscle rigidity, high fever, autonomic instability, and altered mental status.",
      "Develops over days (slower than serotonin syndrome); no clonus, which helps distinguish it.",
      "Elevated creatine kinase (CK) reflects muscle breakdown; risk of rhabdomyolysis and renal failure.",
    ],
    assess: [
      "Temperature often above 101 F (38.3 C) up to 104 F or more",
      "Severe lead-pipe rigidity, tremor, and dysphagia",
      "Tachycardia, labile blood pressure, diaphoresis, tachypnea",
      "Confusion, agitation, stupor, or coma",
      "Dark (myoglobin) urine and reduced urine output",
    ],
    care: [
      "Stop the antipsychotic immediately and call the provider or rapid response.",
      "Provide cooling measures and IV fluids to maintain hydration and urine output.",
      "Monitor vital signs, ECG, oxygenation, and neurologic status continuously.",
      "Anticipate dantrolene (muscle relaxant) and bromocriptine (dopamine agonist) per provider.",
      "Maintain safety and a quiet environment; transfer to ICU as needed.",
    ],
    labs: [
      "CK markedly elevated (typical adult range roughly 30-200 U/L; thousands in NMS).",
      "WBC elevated; monitor BUN/creatinine for renal injury and potassium for hyperkalemia.",
      "Urine myoglobin may be positive; iron may be low.",
    ],
    meds: [
      "Dantrolene reduces muscle rigidity; bromocriptine is a dopamine agonist used in treatment.",
      "Hold all antipsychotics; later rechallenge only under close provider supervision.",
    ],
    teach: [
      "Teach patients and families to report fever, stiffness, or confusion promptly after starting an antipsychotic.",
      "Explain the importance of taking antipsychotics as prescribed and of hydration.",
    ],
    redFlags: [
      "High fever with rigidity and confusion on an antipsychotic -> stop drug, call rapid response, start cooling",
      "Dark urine or decreased urine output -> notify provider; risk of rhabdomyolysis and kidney failure",
    ],
    priority: "Stop the antipsychotic and call for emergency help when fever, rigidity, and altered mental status appear together.",
  },

  "M03-A-067": {
    summary: "Extrapyramidal symptoms (EPS) are movement disorders caused by dopamine blockade from antipsychotics. Nurses recognize them early and report them for treatment.",
    key: [
      "Four categories: acute dystonia, pseudoparkinsonism, akathisia, and tardive dyskinesia.",
      "Acute dystonia: sudden muscle spasms of neck, jaw, tongue, or eyes within hours to days of starting a drug.",
      "Pseudoparkinsonism: tremor, rigidity, shuffling gait, and drooling.",
      "High-potency first-generation antipsychotics (haloperidol) cause the most EPS.",
      "Acute dystonia and laryngeal spasm are emergencies that need prompt treatment.",
    ],
    assess: [
      "Muscle spasms of the neck (torticollis), eyes rolling up (oculogyric crisis), or tongue protrusion",
      "Resting tremor, mask-like face, shuffling gait, drooling, rigidity",
      "Restlessness and inability to sit still",
      "Involuntary mouth, lip, or tongue movements",
    ],
    care: [
      "Report new movement symptoms to the provider immediately.",
      "Anticipate anticholinergics such as benztropine or diphenhydramine for dystonia and parkinsonism.",
      "Provide safety, comfort, and reassurance; the patient may be frightened by spasms.",
      "Anticipate dose reduction or a change to another antipsychotic.",
      "Assess regularly with a standardized tool such as the AIMS scale.",
    ],
    meds: [
      "Benztropine and diphenhydramine treat dystonia and parkinsonism; monitor for dry mouth, urinary retention, constipation, and confusion.",
      "Propranolol or benzodiazepines may be used for akathisia.",
    ],
    teach: [
      "Explain that these side effects are treatable and to report them early.",
      "Do not stop the antipsychotic abruptly without talking to the provider.",
      "Use sugarless candy and fluids for dry mouth from anticholinergics.",
    ],
    redFlags: [
      "Dystonia of throat or tongue with difficulty breathing or swallowing -> airway emergency, call rapid response, anticipate IM benztropine",
      "Fever with rigidity -> suspect NMS; stop the drug and call the provider",
    ],
    priority: "Recognize and report EPS early; acute dystonia is treated promptly with an anticholinergic, and the airway must be protected.",
  },

  "M03-A-068": {
    summary: "Tardive dyskinesia (TD) is a late-onset, often irreversible movement disorder from long-term antipsychotic use. Early detection and prevention are key.",
    key: [
      "Involuntary, repetitive movements of the face, mouth, tongue, and sometimes limbs or trunk.",
      "Appears after months to years of antipsychotic use; it may persist after the drug is stopped.",
      "Risk factors: first-generation antipsychotics, long duration, older age, and female sex.",
      "Prevention: use the lowest effective dose and monitor regularly with the AIMS tool.",
    ],
    assess: [
      "Lip smacking, chewing, tongue thrusting or darting",
      "Facial grimacing and excessive blinking",
      "Writhing finger movements, limb or trunk movements",
      "AIMS scoring at baseline and every 3-6 months",
    ],
    care: [
      "Report early signs to the provider; do not wait for symptoms to worsen.",
      "Anticipate dose reduction, switching to an atypical antipsychotic, or VMAT2 inhibitors (valbenazine, deutetrabenazine).",
      "Perform AIMS assessments routinely and document the results.",
      "Support self-esteem and address stigma from visible movements.",
      "Encourage a safe environment and help with eating if chewing is affected.",
    ],
    meds: [
      "Valbenazine and deutetrabenazine reduce TD movements; monitor for sedation and depression.",
      "Anticholinergics (benztropine) can worsen TD; avoid them unless prescribed for another reason.",
    ],
    teach: [
      "Explain that TD can occur after long-term use and may not go away.",
      "Report any unusual movements of the mouth, tongue, or limbs promptly.",
      "Do not stop antipsychotic medication abruptly; the provider will adjust it.",
    ],
    redFlags: [
      "New involuntary tongue or mouth movements on antipsychotics -> report to provider for evaluation",
      "Movements interfering with swallowing, breathing, or speech -> notify provider urgently",
    ],
    priority: "Screen regularly with AIMS and report early movement changes; TD may be irreversible, so prevention and early detection matter.",
  },

  "M03-A-069": {
    summary: "Akathisia is an extrapyramidal side effect of antipsychotics causing intense inner restlessness and inability to stay still. It is distressing and can lead to nonadherence or suicidality.",
    key: [
      "Subjective feeling of restlessness with a compelling urge to move; usually appears within days to weeks.",
      "Often mistaken for anxiety, agitation, or worsening psychosis.",
      "Caused by antipsychotics and also by some antidepressants and antiemetics.",
      "Treatment includes dose reduction, propranolol, benzodiazepines, or switching drugs.",
    ],
    assess: [
      "Pacing, rocking, shifting weight, inability to sit still",
      "Patient reports feeling restless or driven to move",
      "Anxiety, irritability, or insomnia",
      "Timing in relation to starting or increasing a drug dose",
    ],
    care: [
      "Report symptoms to the provider; do not increase the antipsychotic dose for presumed agitation.",
      "Anticipate dose reduction or switch to another antipsychotic.",
      "Administer propranolol or benzodiazepines as ordered.",
      "Provide a calm space for walking and reassure the patient.",
      "Assess for suicidal thoughts because akathisia raises the risk.",
    ],
    meds: [
      "Propranolol (beta blocker): check heart rate and blood pressure before each dose.",
      "Benzodiazepines relieve akathisia: monitor sedation and the risk of dependence.",
    ],
    teach: [
      "Explain that this restlessness is a medication side effect that can be treated.",
      "Report restlessness early rather than stopping the medication alone.",
      "Safe movement and walking can provide temporary relief.",
    ],
    redFlags: [
      "Patient expresses distress, hopelessness, or suicidal thoughts due to restlessness -> safety assessment and notify provider",
      "Severe agitation mistaken for psychosis and treated with more antipsychotic -> clarify the cause before giving more",
    ],
    priority: "Recognize akathisia as a drug side effect, not worsening psychosis; report it and avoid raising the antipsychotic dose.",
  },

  "M03-A-070": {
    summary: "Psychotropic medication management covers safe administration, monitoring, and teaching for antipsychotics, antidepressants, mood stabilizers, and anxiolytics. Nurses focus on safety, adherence, and adverse effects.",
    key: [
      "Antipsychotics: monitor for EPS, metabolic syndrome, QT prolongation, and NMS; clozapine requires absolute neutrophil count monitoring.",
      "SSRIs: takes 2-6 weeks to work; risk of serotonin syndrome and suicidality in young people early in treatment.",
      "MAOIs: avoid tyramine-rich foods to prevent hypertensive crisis.",
      "Lithium: narrow therapeutic index; maintain hydration and sodium.",
      "Benzodiazepines: risk of sedation, dependence, and withdrawal; avoid abrupt stopping.",
    ],
    assess: [
      "Target symptoms, mood, thoughts, and level of functioning",
      "Suicidal ideation, particularly early in antidepressant treatment",
      "Vital signs, weight, glucose, lipids, and ECG as indicated",
      "Adherence, side effects, and understanding of the regimen",
    ],
    care: [
      "Verify the drug, dose, and indication; check cheek the patient swallowed the medication.",
      "Monitor for adverse effects and report them promptly.",
      "Check required lab levels or monitoring before the next dose (lithium level, clozapine ANC, metabolic labs).",
      "Never stop psychotropic drugs abruptly unless ordered; taper as directed.",
      "Reassess effectiveness and involve the patient in decisions.",
    ],
    labs: [
      "Lithium 0.6-1.2 mEq/L therapeutic; > 1.5 mEq/L toxic.",
      "Clozapine: ANC must be monitored; hold and notify the provider for severe neutropenia (ANC < 500/mm3).",
      "Fasting glucose < 100 mg/dL and lipids monitored with atypical antipsychotics (typical adult ranges).",
    ],
    meds: [
      "Antidepressants carry a boxed warning for suicidality in children and young adults; watch closely early on.",
      "MAOI plus SSRI or tyramine foods can cause hypertensive crisis or serotonin syndrome.",
      "Benzodiazepines plus alcohol or opioids cause dangerous respiratory depression.",
    ],
    teach: [
      "Take medications exactly as prescribed; antidepressants take weeks for full effect.",
      "Avoid alcohol and report side effects instead of stopping the drug.",
      "Keep appointments for lab monitoring and report suicidal thoughts or severe side effects at once.",
    ],
    redFlags: [
      "Suicidal thoughts after starting an antidepressant -> notify provider immediately and ensure safety",
      "Fever, rigidity, and confusion on an antipsychotic -> suspect NMS; stop drug and call rapid response",
      "Hypertensive crisis symptoms on an MAOI (severe headache, stiff neck) -> emergency; check BP and call provider",
    ],
    priority: "Know each drug class's key monitoring requirement and never stop psychotropic medication abruptly without a provider order.",
  },

  "M04-A-001": {
    summary: "Newborn assessment evaluates transition to extrauterine life using Apgar scoring, vital signs, measurements, and a head-to-toe exam. It identifies problems requiring early intervention.",
    key: [
      "Apgar at 1 and 5 minutes scores heart rate, respiratory effort, muscle tone, reflex irritability, and color (0-2 each); 7-10 is reassuring.",
      "Normal term newborn: weight about 2500-4000 g (5.5-8.8 lb), length 45-55 cm, head circumference 32-37 cm.",
      "Normal vital signs: heart rate 120-160/min, respirations 30-60/min, axillary temperature 36.5-37.5 C (97.7-99.5 F).",
      "Expected findings: acrocyanosis, milia, Mongolian spots, caput succedaneum, and physiologic jaundice after 24 hours.",
      "Cephalohematoma does not cross suture lines; caput succedaneum does.",
    ],
    assess: [
      "Respiratory effort: nasal flaring, grunting, or retractions suggest distress",
      "Jaundice in the first 24 hours is pathologic and needs urgent evaluation",
      "Fontanels: anterior soft and flat; bulging or sunken is abnormal",
      "Reflexes: Moro, rooting, sucking, palmar and plantar grasp, tonic neck, Babinski",
      "Umbilical cord with two arteries and one vein; check for bleeding or drainage",
    ],
    care: [
      "Maintain airway, dry and stimulate the newborn, and keep warm with skin-to-skin contact or a radiant warmer.",
      "Give vitamin K, erythromycin eye ointment, and hepatitis B vaccine per protocol.",
      "Apply identification bands and monitor blood glucose in at-risk infants.",
      "Support early breastfeeding and monitor weight and output.",
      "Perform newborn screening (heel stick) and hearing and critical congenital heart disease screening before discharge.",
    ],
    labs: [
      "Newborn blood glucose: maintain above 40-45 mg/dL (typical newborn threshold) and treat low values per protocol.",
      "Bilirubin: monitor total serum bilirubin against hour-specific nomograms; early jaundice needs prompt evaluation.",
    ],
    teach: [
      "Teach safe sleep: back to sleep on a firm surface.",
      "Teach cord care: keep clean and dry, fold diaper below the cord.",
      "Review feeding cues, jaundice signs, and when to call the provider (fever 100.4 F/38 C or higher).",
    ],
    redFlags: [
      "Apgar below 7 or respiratory distress -> start resuscitation steps, call for help",
      "Temperature below 97.7 F (36.5 C) or above 99.5 F (37.5 C) -> rewarm or evaluate for infection",
      "Jaundice in first 24 hours -> notify provider immediately",
    ],
    priority: "Support airway, breathing, and temperature in the newborn first; low Apgar or jaundice in the first 24 hours needs immediate action.",
  },

  "M04-A-002": {
    summary: "Infancy (birth to 12 months) is a period of rapid growth and development in which trust is established. The nurse teaches parents about expected growth, milestones, feeding, and safety.",
    key: [
      "Birth weight doubles by about 5-6 months and triples by 12 months.",
      "Length increases about 50% by 12 months; head and chest circumference are about equal by 1 year.",
      "Posterior fontanel closes by 2-3 months; anterior fontanel closes by 12-18 months.",
      "Erikson: trust vs mistrust. Piaget: sensorimotor; object permanence develops around 8-12 months.",
      "Stranger and separation anxiety appear around 6-8 months.",
    ],
    assess: [
      "Growth plotted on standard growth charts for weight, length, head circumference",
      "Developmental milestones appropriate to age (head control, rolling, sitting, pincer grasp)",
      "Feeding tolerance, stool and urine patterns",
      "Parent-infant bonding and response to the infant's cues",
    ],
    care: [
      "Respond promptly to infant cries to build trust.",
      "Introduce solid foods at about 6 months, one new food at a time over 3-5 days.",
      "Promote tummy time while awake and supervised.",
      "Review the immunization schedule and keep well-child visits.",
      "Provide safety teaching for rolling, crawling, and mouthing objects.",
    ],
    teach: [
      "Breast milk or iron-fortified formula until 12 months; no honey or cow's milk before 12 months.",
      "Place infant on the back to sleep on a firm, empty crib.",
      "Use a rear-facing car seat; childproof for crawling and mouthing.",
      "Teething begins around 6 months; offer a chilled teething ring, not numbing gels.",
    ],
    redFlags: [
      "Failure to gain weight or loss of previously acquired skills -> notify provider for evaluation",
      "Bulging fontanel with vomiting or lethargy -> possible increased intracranial pressure; urgent evaluation",
      "Fever of 100.4 F (38 C) or higher in a young infant -> immediate medical evaluation",
    ],
    priority: "Build trust through consistent responsive care and teach safe sleep, feeding, and safety; infants cannot protect themselves.",
  },

  "M04-A-003": {
    summary: "Toddlerhood (1-3 years) centers on autonomy and independence. The nurse guides parents through negativism, toilet training, safety, and discipline.",
    key: [
      "Erikson: autonomy vs shame and doubt. Piaget: late sensorimotor transitioning to preoperational.",
      "Birth weight quadruples by about 2.5 years; growth slows; anterior fontanel closes by 18 months.",
      "Typical behaviors: negativism (no), ritualism, temper tantrums, and parallel play.",
      "Toilet training readiness appears around 18-24 months (can walk, stay dry 2 hours, communicate).",
      "Language: about 2-word phrases by age 2; vocabulary grows quickly.",
    ],
    assess: [
      "Readiness for toilet training and ability to follow simple directions",
      "Language development and receptive understanding",
      "Safety hazards in the home: poisons, stairs, water, and choking foods",
      "Separation anxiety and sleep routines",
    ],
    care: [
      "Offer limited choices (this or that) rather than open choices to support autonomy.",
      "Use consistent, brief explanations and ritual during care and procedures.",
      "Allow the child to participate (hold equipment, help with dressing) to reduce fear.",
      "Teach positive discipline: time-outs of about 1 minute per year of age and consistency.",
      "Encourage safe exploration and parallel play with peers.",
    ],
    teach: [
      "Avoid choking foods: hot dogs, grapes, nuts, popcorn, hard candy.",
      "Keep the child in a rear-facing car seat as long as the seat limits allow.",
      "Lock up medicines, cleaners, and firearms; supervise near water at all times.",
      "Do not force toilet training; praise successes and avoid punishment for accidents.",
    ],
    redFlags: [
      "Not walking by 18 months or no words by 16 months -> refer for developmental evaluation",
      "Loss of language or social skills -> evaluate for autism spectrum disorder",
      "Ingestion of unknown substance -> call Poison Control, do not induce vomiting",
    ],
    priority: "Support autonomy with simple choices and consistent limits, and prioritize safety because toddlers are mobile and curious.",
  },

  "M04-A-004": {
    summary: "Preschoolers (3-5 years) develop initiative, imagination, and language. Nurses use play, simple explanations, and honesty to address fears and promote cooperation.",
    key: [
      "Erikson: initiative vs guilt. Piaget: preoperational (magical thinking, egocentric).",
      "Play is associative; imaginary friends are normal.",
      "Common fears: mutilation, the dark, and separation; they may see illness as punishment.",
      "Language expands to sentences; mild stuttering can be normal.",
      "Weight gain is about 2-3 kg/year; height about 6-8 cm/year.",
    ],
    assess: [
      "Language, motor skills (tricycle at 3, hops on one foot by 4), and self-care",
      "Fears, magical beliefs, and understanding of illness",
      "Social interactions and ability to share and take turns",
      "Safety awareness and supervision",
    ],
    care: [
      "Use simple, concrete explanations and let the child handle equipment (doll play).",
      "Allow choices and praise cooperation; avoid long waiting before procedures.",
      "Reassure that illness or hospitalization is not a punishment.",
      "Use band-aids on injection sites to reduce fear of body integrity loss.",
      "Encourage dramatic play to express feelings.",
    ],
    teach: [
      "Child safety: car seat or booster per size, bike helmets, water safety, and stranger awareness.",
      "Limit screen time and read together daily.",
      "Preschoolers may have nightmares; maintain bedtime routines.",
    ],
    redFlags: [
      "Speech not understandable to strangers by age 4 -> refer for evaluation",
      "Regression in toilet training or sudden behavior change -> assess for stress or abuse",
    ],
    priority: "Use play and simple, honest explanations; reassure the preschooler that illness is not punishment.",
  },

  "M04-A-005": {
    summary: "School-age children (6-12 years) develop industry, logical thinking, and peer relationships. Nurses use explanations, privacy, and involvement to support them.",
    key: [
      "Erikson: industry vs inferiority. Piaget: concrete operational (logical thinking, conservation).",
      "Play is cooperative with rules, peer groups, and best friends become important.",
      "Growth is slow and steady; permanent teeth erupt; puberty may begin in girls around 8-10.",
      "Concerns: modesty, body image, school performance, and fear of failure.",
      "Common issues: bullying, obesity, and injuries from sports and bicycles.",
    ],
    assess: [
      "School performance, friendships, and participation in activities",
      "Understanding of illness and ability to explain symptoms",
      "Body image, modesty, and signs of bullying",
      "Nutrition, physical activity, and screen time",
    ],
    care: [
      "Explain procedures in detail with simple scientific terms and allow questions.",
      "Provide privacy and respect modesty.",
      "Allow the child to participate in care and decisions.",
      "Encourage hobbies, sports, and school involvement to build competence.",
      "Maintain contact with school during prolonged illness.",
    ],
    teach: [
      "Use a booster seat until the seat belt fits (usually 4 ft 9 in tall) and wear helmets.",
      "Teach about bullying, internet safety, and good hygiene and dental care.",
      "Encourage 60 minutes of physical activity daily and a balanced diet.",
    ],
    redFlags: [
      "Sudden drop in grades, withdrawal, or school refusal -> assess for bullying, abuse, or depression",
      "Rapid weight gain or loss -> evaluate for obesity, eating disorder, or illness",
    ],
    priority: "Explain procedures logically and honestly, respect privacy, and promote competence, since industry is the developmental task.",
  },

  "M04-A-006": {
    summary: "Adolescence (about 12-18 years) is a period of puberty, identity formation, and growing independence. Nurses promote confidential, respectful care and screen for risky behaviors.",
    key: [
      "Erikson: identity vs role confusion. Piaget: formal operational (abstract thinking).",
      "Puberty is described by Tanner stages; girls typically start 8-13, boys 9-14.",
      "Peers become the dominant influence; body image concerns are common.",
      "Leading causes of death: injuries (motor vehicle crashes), suicide, and homicide.",
      "Kohlberg: conventional to postconventional moral reasoning.",
    ],
    assess: [
      "Use the HEADSS approach: Home, Education, Activities, Drugs, Sexuality, Suicide/depression",
      "Mood, school performance, peer relationships, and body image",
      "Substance use, sexual activity, and safety practices (seat belts, helmets)",
      "Scoliosis screening and nutrition",
    ],
    care: [
      "Provide privacy, interview the adolescent alone, and explain limits of confidentiality.",
      "Be honest, nonjudgmental, and treat the adolescent as an adult in decision making when possible.",
      "Screen for depression and suicide risk at visits.",
      "Provide education about sexuality, contraception, and sexually transmitted infections.",
      "Involve the adolescent in treatment planning to improve adherence.",
    ],
    teach: [
      "Promote seat belts, helmets, and avoidance of drinking and driving.",
      "Teach about vaping, alcohol, and drug dangers, and safe social media use.",
      "Encourage balanced nutrition, sleep, and regular activity.",
      "Review HPV, Tdap, meningococcal, and annual influenza vaccines.",
    ],
    redFlags: [
      "Suicidal ideation or self-harm -> do not leave alone, ensure safety, notify provider",
      "Signs of eating disorder, abuse, or substance use -> assess and refer promptly",
    ],
    priority: "Respect privacy and confidentiality, listen without judgment, and screen for suicide, substance use, and safety risks.",
  },

  "M04-A-007": {
    summary: "Developmental milestones are expected skills at typical ages in motor, language, cognitive, and social domains. Nurses recognize delays and refer early.",
    key: [
      "Social smile about 2 months; holds head up and rolls over by 4-6 months.",
      "Sits with support by 6 months; sits alone by about 6-9 months; pincer grasp by 9-10 months.",
      "Walks alone around 12-15 months; first words around 12 months; two-word phrases by 2 years.",
      "Tricycle at 3 years, hops on one foot at 4, skips by 5-6 years.",
      "Primitive reflexes (Moro, rooting, palmar grasp) fade in the first months; persistent reflexes suggest neurologic problems.",
    ],
    assess: [
      "Use standardized tools such as Denver II or ASQ for screening",
      "Compare skills against age expectations, correcting for prematurity",
      "Loss of previously acquired skills (regression)",
      "Hearing and vision, which affect language and learning",
    ],
    care: [
      "Screen at well-child visits (ASQ at 9, 18, 30 months; autism screening at 18 and 24 months).",
      "Refer children with suspected delay to early intervention services.",
      "Correct for prematurity when evaluating a preterm infant's skills until about age 2.",
      "Praise parents' observations and take their concerns seriously.",
      "Provide stimulation: talk, read, play, and tummy time.",
    ],
    teach: [
      "Explain that children develop at different rates but should follow a general pattern.",
      "Encourage daily reading, talking, and interactive play.",
      "Teach parents to report any loss of skills or lack of eye contact.",
    ],
    redFlags: [
      "No social smile or eye contact by 3-4 months -> refer for evaluation",
      "Not walking by 18 months or no words by 16 months -> developmental evaluation",
      "Any loss of previously acquired skills -> urgent referral",
    ],
    priority: "Screen at every visit, correct for prematurity, and refer early for any delay or loss of skills.",
  },

  "M04-A-008": {
    summary: "Erikson's theory describes eight psychosocial stages, each with a crisis to resolve. The NCLEX tests matching age with stage and nursing responses.",
    key: [
      "Trust vs mistrust (birth-1 year): consistent, responsive care.",
      "Autonomy vs shame and doubt (1-3 years): offer choices and independence.",
      "Initiative vs guilt (3-6 years): encourage play and imagination.",
      "Industry vs inferiority (6-12 years): promote accomplishment and competence.",
      "Identity vs role confusion (12-18 years); then intimacy vs isolation, generativity vs stagnation, integrity vs despair.",
    ],
    assess: [
      "Infant who cries and is comforted develops trust",
      "Toddler saying no and insisting on self-feeding is working on autonomy",
      "Preschooler who pretends and starts activities shows initiative",
      "School-age child proud of completed projects shows industry",
      "Adolescent exploring identity, peers, and values",
    ],
    care: [
      "Infant: respond promptly to needs and provide consistent caregivers.",
      "Toddler: give simple choices and allow safe independence.",
      "Preschooler: allow play, questions, and participation in care.",
      "School-age: praise efforts, assign tasks, and encourage achievements.",
      "Adolescent: respect privacy and support identity and peer relationships.",
    ],
    teach: [
      "Do not mix the stages and ages; learn them in order with a mnemonic.",
      "Identify the stage first, then choose the intervention that supports its task.",
      "Do not choose answers that shame or take away a toddler's independence.",
    ],
    redFlags: [
      "Choosing an intervention that ignores the developmental task -> loses points",
      "Confusing Erikson (psychosocial) with Piaget (cognitive) stages",
    ],
    priority: "Match the child's age to the Erikson task and choose the intervention that supports that task.",
  },

  "M04-A-009": {
    summary: "Piaget's theory describes four stages of cognitive development. Nurses use the stage to tailor explanations and expectations.",
    key: [
      "Sensorimotor (birth-2 years): learns through senses and movement; object permanence develops around 8-12 months.",
      "Preoperational (2-7 years): egocentric, magical thinking, symbolic play, cannot think logically.",
      "Concrete operational (7-11 years): logical thinking, conservation, classification; needs concrete examples.",
      "Formal operational (11+ years): abstract and hypothetical reasoning.",
    ],
    assess: [
      "Infant searches for a hidden toy (object permanence)",
      "Preschooler believes illness is punishment or thinks the doll feels pain",
      "School-age child understands cause and effect and rules",
      "Adolescent considers abstract consequences and ideals",
    ],
    care: [
      "Sensorimotor: use sensory comfort and consistent caregivers.",
      "Preoperational: use simple language, play, and demonstration; avoid abstract words.",
      "Concrete operational: give logical, step-by-step explanations.",
      "Formal operational: discuss options and consequences; involve in decisions.",
    ],
    teach: [
      "Do not confuse Piaget (cognitive) with Erikson (psychosocial).",
      "Match the explanation to the stage; use the child's understanding, not age alone.",
      "Avoid abstract or euphemistic explanations for preschoolers (put to sleep).",
    ],
    redFlags: [
      "Giving a preschooler a complex explanation -> child is likely to misunderstand and fear",
      "Using only concrete examples with an adolescent -> misses their capacity for abstract reasoning",
    ],
    priority: "Tailor explanations to the cognitive stage: concrete and play-based for preschoolers, logical for school-age, abstract for adolescents.",
  },

  "M04-A-010": {
    summary: "Kohlberg's theory describes three levels of moral reasoning, from avoiding punishment to following universal principles. Nurses use it to understand a child's reasoning about rules.",
    key: [
      "Preconventional (to about age 9): obey to avoid punishment, then to get rewards.",
      "Conventional (about 9-20): good boy/good girl approval, then law and order.",
      "Postconventional (later adolescence and adulthood): social contract and universal ethical principles.",
      "Moral reasoning depends on cognitive development; not everyone reaches the highest level.",
    ],
    assess: [
      "Toddler or preschooler obeys because of fear of punishment",
      "School-age child follows rules to please others and gain approval",
      "Adolescent follows laws and begins questioning them",
      "Adult reasons from principles such as justice and human rights",
    ],
    care: [
      "Preconventional: use clear rules, consistent consequences, and praise.",
      "Conventional: appeal to doing right, rules, and group norms.",
      "Postconventional: discuss values, ethics, and rights openly.",
      "Model honesty and fairness in nursing care.",
    ],
    teach: [
      "Memorize the three levels and approximate ages.",
      "Do not confuse Kohlberg (moral) with Erikson or Piaget.",
      "Identify the motive in the stem: punishment, approval, law, or principle.",
    ],
    redFlags: [
      "Mixing up levels (e.g., approval vs law and order) -> read the motive carefully",
      "Assuming all adolescents reason at the postconventional level",
    ],
    priority: "Identify the child's motive for following rules and match it to the Kohlberg level.",
  },

  "M04-A-011": {
    summary: "Pediatric vital signs vary by age and differ from adult values. Nurses must know age-based norms to recognize deterioration early.",
    key: [
      "Newborn: HR 120-160, RR 30-60. Infant: HR 100-160, RR 30-53.",
      "Toddler: HR 90-150, RR 22-37. Preschool: HR 80-140, RR 20-28.",
      "School-age: HR 70-120, RR 18-25. Adolescent: HR 60-100, RR 12-20.",
      "Take apical pulse for 1 full minute in infants and young children; count respirations for 1 full minute by observing the abdomen.",
      "Hypotension is a late sign of shock in children; tachycardia and poor perfusion come first.",
    ],
    assess: [
      "Heart rate, respiratory rate and effort, temperature, blood pressure, SpO2, and pain",
      "Capillary refill (normal under 2-3 seconds), skin color, and level of activity",
      "Use correct cuff size covering about two thirds of the upper arm",
      "Compare to age-appropriate norms and the child's own baseline",
    ],
    care: [
      "Take respirations first while the child is quiet, then pulse, then temperature.",
      "Use a rectal temperature only when ordered and appropriate; axillary or temporal is common in young children.",
      "Allow the parent to hold the child and let the child see equipment.",
      "Report abnormal values promptly and trend changes.",
      "Take blood pressure in children over 3 years, and in younger children with risk factors.",
    ],
    teach: [
      "Teach parents to measure fever, and call for temperature of 100.4 F (38 C) or higher in infants under 3 months.",
      "Explain signs of breathing difficulty: flaring, retractions, and grunting.",
    ],
    redFlags: [
      "Heart rate or respiratory rate far outside age norms with lethargy -> urgent evaluation and rapid response",
      "Bradycardia in an infant or child in distress -> impending arrest; start resuscitation and call for help",
      "Grunting, retractions, or cyanosis -> respiratory distress emergency",
    ],
    priority: "Compare vital signs to age-specific norms; tachycardia and poor perfusion precede hypotension, which is a late sign.",
  },

  "M04-A-012": {
    summary: "Pediatric pain assessment uses age-appropriate tools and behavior observation because children cannot always verbalize pain. Pain is treated promptly and not underestimated.",
    key: [
      "FLACC (Face, Legs, Activity, Cry, Consolability) for ages 2 months-7 years or nonverbal children.",
      "Wong-Baker FACES for ages 3 and older; numeric 0-10 scale for ages 8 and older.",
      "CRIES or NIPS for neonates; r-FLACC for children with cognitive impairment.",
      "Self-report is the gold standard when the child can give it.",
      "Pain affects vital signs and behavior; absence of crying does not mean no pain.",
    ],
    assess: [
      "Location, quality, intensity, duration, and aggravating or relieving factors",
      "Behavior: crying, grimacing, guarding, irritability, or unusual quiet",
      "Increased heart rate, blood pressure, and respiratory rate",
      "Response to interventions and pain goal",
    ],
    care: [
      "Use the right tool for the child's age and developmental level.",
      "Give analgesics as scheduled, by the least invasive route, and reassess in 30-60 minutes.",
      "Use nonpharmacologic measures: distraction, comfort, swaddling, breastfeeding, sucrose for neonatal procedures.",
      "Apply topical anesthetic before needle procedures when possible.",
      "Believe the child's report and involve parents.",
    ],
    meds: [
      "Acetaminophen and ibuprofen are first-line for mild pain; dose by weight; ibuprofen not for infants under 6 months.",
      "Opioids need careful weight-based dosing and respiratory monitoring; have naloxone available.",
      "Avoid aspirin in children because of Reye syndrome.",
    ],
    teach: [
      "Explain to parents that children feel pain and should receive treatment.",
      "Teach safe dosing by weight and avoid duplicate acetaminophen products.",
      "Encourage comfort strategies such as holding, distraction, and play.",
    ],
    redFlags: [
      "Sudden severe pain with rigidity or fever -> notify provider immediately",
      "Respiratory depression or oversedation after opioid -> stop dose, support breathing, give naloxone",
    ],
    priority: "Use an age-appropriate pain tool, trust the child's report, and treat and reassess pain promptly.",
  },

  "M04-A-013": {
    summary: "Pediatric nutrition needs change with age, from breast milk or formula to solid foods and a balanced diet. Nurses teach safe feeding and prevent deficiency, obesity, and choking.",
    key: [
      "Exclusive breastfeeding or iron-fortified formula for about 6 months; breastfed infants need vitamin D supplement (400 IU/day).",
      "Introduce solids at about 6 months, one new food every 3-5 days; start with iron-rich foods.",
      "No honey (botulism) or cow's milk before 12 months.",
      "Toddlers: whole milk 16-24 oz/day from 12-24 months; limit juice and sugary drinks.",
      "Avoid choking foods: hot dogs, whole grapes, nuts, popcorn, hard candy, raw carrots.",
    ],
    assess: [
      "Growth curves, feeding patterns, and appetite",
      "Intake of milk, juice, and iron-rich foods",
      "Signs of food allergy: rash, vomiting, wheezing, swelling",
      "Parent understanding and feeding behaviors",
    ],
    care: [
      "Support breastfeeding and correct formula preparation.",
      "Introduce one food at a time to identify allergies.",
      "Offer finger foods and cups as developmentally ready; do not put infants to bed with a bottle.",
      "Encourage family meals and limit sweets and screens at meals.",
      "Monitor weight and height at every well visit.",
    ],
    teach: [
      "Do not add cereal to the bottle; do not microwave bottles.",
      "Limit juice to 4 oz or less for ages 1-3; avoid sugary drinks.",
      "Offer a variety of foods and avoid using food as a reward.",
      "Early introduction of peanut-containing foods per provider guidance in high-risk infants.",
    ],
    redFlags: [
      "Swelling of lips or tongue, wheezing, or hives after a food -> anaphylaxis; call 911, give epinephrine",
      "Poor weight gain or refusal to eat -> notify provider",
      "Choking and inability to cough or breathe -> perform age-appropriate choking maneuver",
    ],
    priority: "Match feeding to developmental stage: no honey or cow's milk before 12 months, and introduce solids at about 6 months one at a time.",
  },

  "M04-A-014": {
    summary: "Pediatric safety is guided by developmental stage because the leading causes of childhood injury change with age. Nurses teach prevention at every visit.",
    key: [
      "Infants: suffocation, falls, choking, and SIDS; use back sleeping and rear-facing car seats.",
      "Toddlers: poisoning, drowning, burns, falls, and choking.",
      "Preschoolers and school-age: pedestrian and bicycle injuries, drowning, and burns.",
      "Adolescents: motor vehicle crashes, firearms, suicide, and substance use.",
      "Motor vehicle crashes are a leading cause of death in children; correct car seats save lives.",
    ],
    assess: [
      "Home hazards: stairs, pools, medications, cleaners, and firearm storage",
      "Use of car seats, booster seats, and helmets",
      "Supervision and child's developmental ability",
      "Risk behaviors in older children and adolescents",
    ],
    care: [
      "Teach age-specific anticipatory guidance at each well-child visit.",
      "Verify correct car seat use and installation.",
      "Reinforce locked storage of medications and firearms.",
      "Assess for signs of abuse if the injury does not match the history.",
      "Keep side rails up and use safety restraints in the hospital.",
    ],
    teach: [
      "Rear-facing car seat as long as the seat limit allows; booster until seat belt fits.",
      "Set water heater at 120 F or lower; never leave a child alone near water.",
      "Keep Poison Control number (1-800-222-1222) handy; use window guards, gates, and outlet covers.",
      "Always wear helmets for bicycles and sports.",
    ],
    redFlags: [
      "Ingestion or poisoning -> call Poison Control or 911 immediately",
      "Drowning or choking with unresponsiveness -> start CPR and call 911",
      "Firearm accessible in the home -> counsel on locked, unloaded storage",
    ],
    priority: "Match safety teaching to the child's developmental stage; supervision and car seat use prevent most serious injuries.",
  },

  "M04-A-015": {
    summary: "Pediatric immunization follows the CDC schedule to protect children from preventable disease. Nurses give vaccines, provide information, and screen for contraindications.",
    key: [
      "Hepatitis B at birth, then DTaP, Hib, IPV, PCV, and rotavirus at 2, 4, and (some) 6 months.",
      "MMR and varicella at 12-15 months (second dose at 4-6 years); hepatitis A at 12-23 months.",
      "Annual influenza vaccine from 6 months; Tdap, HPV, and MenACWY at 11-12 years.",
      "Provide Vaccine Information Statements (VIS) and record vaccine details.",
      "Minor reactions: low-grade fever, soreness, and fussiness; use acetaminophen as directed.",
    ],
    assess: [
      "Immunization history and allergy history before each vaccine",
      "Current illness, immunocompromise, and recent blood product or immune globulin",
      "Prior vaccine reactions",
      "Parent concerns and understanding",
    ],
    care: [
      "Verify the right vaccine, dose, route, site, and age.",
      "Use the vastus lateralis for infants and deltoid for older children for IM vaccines.",
      "Keep epinephrine available; observe the child for 15 minutes after vaccination.",
      "Document vaccine, lot number, site, date, and VIS version.",
      "Address parental concerns with accurate information.",
    ],
    teach: [
      "Mild fever and soreness are common; give acetaminophen for discomfort if advised.",
      "Vaccines do not cause autism; they protect the child and the community.",
      "Keep the immunization record and bring it to every visit.",
    ],
    redFlags: [
      "Hives, swelling, wheeze, or hypotension after a vaccine -> anaphylaxis; give IM epinephrine and call 911",
      "High fever, seizures, or inconsolable crying for 3+ hours after a vaccine -> notify provider",
    ],
    priority: "Screen for contraindications before each vaccine and keep epinephrine available for anaphylaxis.",
  },

  "M04-A-016": {
    summary: "Vaccine contraindications are conditions that prevent safe administration, while precautions require weighing risk. Mild illness and egg allergy are common non-contraindications.",
    key: [
      "True contraindications: anaphylaxis to a previous dose or vaccine component, and severe immunocompromise for live vaccines.",
      "Live vaccines (MMR, varicella, intranasal influenza, rotavirus) are avoided in pregnancy and severe immunosuppression.",
      "Rotavirus vaccine is contraindicated with history of intussusception or severe combined immunodeficiency.",
      "Moderate or severe acute illness is a precaution; mild illness with low fever is not a contraindication.",
      "Egg allergy is not a contraindication to influenza or MMR vaccine.",
    ],
    assess: [
      "Allergies to vaccine components (gelatin, neomycin, yeast) and prior anaphylaxis",
      "Immune status, chemotherapy, high-dose steroids, HIV, or recent transplant",
      "Recent blood products or immune globulin that can interfere with live vaccines",
      "Pregnancy status for adolescent patients",
    ],
    care: [
      "Review the screening questions before every vaccine.",
      "Defer vaccine during moderate to severe illness and reschedule.",
      "Give live vaccines on the same day or separate by 4 weeks.",
      "Consult the provider for precautions and unusual histories.",
      "Document any exemption or deferral.",
    ],
    teach: [
      "Explain that mild colds and low-grade fever do not prevent vaccination.",
      "Tell families to report any severe reaction after a vaccine.",
      "Household contacts of immunocompromised children should stay up to date on vaccines.",
    ],
    redFlags: [
      "History of anaphylaxis to a vaccine component -> do not give; notify provider",
      "Child on chemotherapy or high-dose steroids -> do not give live vaccines without provider approval",
    ],
    priority: "Anaphylaxis to a prior dose or component, and severe immunocompromise for live vaccines, are the key contraindications; minor illness is not.",
  },

  "M04-A-017": {
    summary: "Pediatric dosing is weight-based, so small calculation errors can be dangerous. Nurses convert units, calculate the dose, and verify it falls within the safe range before giving.",
    key: [
      "Convert weight: lb / 2.2 = kg. Dose (mg) = ordered mg/kg x weight in kg.",
      "Volume (mL) = dose needed / dose on hand x quantity (mL). Example: 22 lb child, order 10 mg/kg; 22 / 2.2 = 10 kg; 10 x 10 = 100 mg.",
      "With supply 50 mg/mL: 100 mg / 50 mg x 1 mL = 2 mL.",
      "Divided daily doses: 25 mg/kg/day x 20 kg = 500 mg/day; every 8 h is 3 doses, so 500 / 3 = 166.7 mg per dose.",
      "Compare the calculated dose to the safe range (mg/kg/day) before giving.",
    ],
    assess: [
      "Current weight in kilograms (use an actual weight, not an estimate)",
      "Allergies, renal and hepatic function, and the route ordered",
      "Safe dose range from a reliable drug reference",
      "Dose units: mcg vs mg and mL vs mg",
    ],
    care: [
      "Weigh the child and double-check lb to kg conversion.",
      "Verify the order is within the safe range and calculate twice; have a second nurse check high-alert drugs.",
      "Do not round a dose in the wrong direction; follow facility rules (commonly mL to the hundredths for under 1 mL).",
      "Use oral syringes for oral liquids and the smallest appropriate measuring device.",
      "If the dose is outside the safe range, hold it and clarify with the provider.",
    ],
    teach: [
      "Teach parents to use an oral syringe, not a household spoon.",
      "Teach to dose by weight and not by age or guess, and never combine products with the same ingredient.",
    ],
    redFlags: [
      "Calculated dose exceeds the safe range -> do not give; contact the prescriber to clarify",
      "Decimal point or unit error (10-fold error) -> recheck and have another nurse verify",
    ],
    priority: "Always convert to kilograms, calculate, and compare to the safe range; if the dose looks wrong, clarify before giving.",
  },

  "M04-B-001": {
    summary: "Congenital heart disease (CHD) is a structural heart defect present at birth. Defects are classed as acyanotic or cyanotic, and nurses monitor for heart failure and hypoxemia.",
    key: [
      "Acyanotic with increased pulmonary blood flow: VSD, ASD, PDA (left-to-right shunts).",
      "Obstructive defects: coarctation of the aorta, aortic stenosis, pulmonary stenosis.",
      "Cyanotic (right-to-left): tetralogy of Fallot, transposition, truncus arteriosus, tricuspid atresia, total anomalous pulmonary venous return.",
      "Heart failure in infants: tachypnea, tachycardia, poor feeding, diaphoresis with feeding, and poor weight gain.",
      "Ductal-dependent lesions need prostaglandin E1 to keep the ductus open until surgery.",
    ],
    assess: [
      "Cyanosis, clubbing, and squatting in cyanotic defects",
      "Tachypnea, retractions, hepatomegaly, edema, and fatigue with feeds",
      "Heart murmurs, pulses, and blood pressure in all four extremities",
      "Growth and weight gain",
    ],
    care: [
      "Monitor oxygen saturation, heart rate, respirations, and perfusion.",
      "Cluster care, minimize crying, and conserve energy.",
      "Feed small frequent meals using a soft nipple; provide high-calorie formula if prescribed.",
      "Give digoxin, diuretics, and ACE inhibitors as ordered; check apical pulse before digoxin.",
      "Weigh daily and monitor intake and output; fluid restriction as ordered.",
      "Prepare child and parents for catheterization or surgery.",
    ],
    labs: [
      "Digoxin therapeutic level about 0.5-2.0 ng/mL (typical range); toxicity causes vomiting and bradycardia.",
      "Potassium 3.5-5.0 mEq/L (typical adult range); low potassium increases digoxin toxicity.",
      "Hematocrit may be elevated in chronic cyanotic defects.",
    ],
    meds: [
      "Digoxin: take apical pulse for 1 minute; hold and notify the provider if HR < 90-110/min in infants or < 70/min in older children.",
      "Furosemide: monitor potassium, weight, and urine output.",
      "Prostaglandin E1: monitor for apnea; keep the airway equipment ready.",
    ],
    teach: [
      "Teach signs of heart failure: poor feeding, sweating, fast breathing, and weight gain.",
      "Give digoxin exactly on time and do not double doses; keep out of reach.",
      "Provide infection prevention and keep immunizations current, including RSV prophylaxis as advised.",
    ],
    redFlags: [
      "Increased cyanosis, SpO2 dropping, or respiratory distress -> position, give oxygen, call provider",
      "Hypercyanotic (tet) spell -> knee-chest position, oxygen, morphine, call rapid response",
      "Digoxin HR below the hold parameter -> hold dose and notify provider",
    ],
    priority: "Reduce cardiac workload and monitor oxygenation; check apical pulse before digoxin and report signs of heart failure.",
  },

  "M04-B-002": {
    summary: "Tetralogy of Fallot is the most common cyanotic congenital heart defect, with four abnormalities that cause right-to-left shunting. Hypercyanotic (tet) spells are an emergency.",
    key: [
      "Four defects: ventricular septal defect, pulmonic stenosis, overriding aorta, and right ventricular hypertrophy.",
      "Cyanosis increases with crying, feeding, and exertion.",
      "Squatting increases systemic vascular resistance and improves oxygenation.",
      "Complete surgical repair is usually done in infancy; a shunt may be used first.",
    ],
    assess: [
      "Cyanosis, clubbing of fingers, and dyspnea on exertion",
      "Systolic ejection murmur at the left sternal border",
      "Child squatting or assuming knee-chest position",
      "Hypercyanotic spell: sudden deep cyanosis, limpness, hyperpnea",
    ],
    care: [
      "During a tet spell, place the child in knee-chest position, give 100% oxygen, and stay calm.",
      "Anticipate morphine, IV fluids, and phenylephrine per provider.",
      "Minimize crying, feed small amounts, and cluster care.",
      "Maintain hydration to prevent thrombosis from polycythemia.",
      "Prepare for surgical repair and provide postoperative care.",
    ],
    labs: [
      "Hemoglobin and hematocrit are elevated from chronic hypoxemia (polycythemia).",
      "Oxygen saturation is persistently low; trend the values.",
    ],
    meds: [
      "Morphine sedates and reduces spasm during a tet spell; monitor breathing.",
      "Propranolol may be used to prevent spells; check heart rate before giving.",
    ],
    teach: [
      "Teach parents to place the child in knee-chest position during a spell and call 911.",
      "Encourage fluids to avoid dehydration and clot formation.",
      "Provide antibiotic prophylaxis before dental procedures as ordered, and practice good oral hygiene.",
    ],
    redFlags: [
      "Tet spell with deepening cyanosis or loss of consciousness -> knee-chest position, oxygen, call rapid response",
      "Signs of stroke or seizure -> emergency evaluation",
    ],
    priority: "During a tet spell, place the child knee-chest, give 100% oxygen, and call for help.",
  },

  "M04-B-003": {
    summary: "Ventricular septal defect (VSD) is an opening between the ventricles causing a left-to-right shunt. Many small defects close on their own; large ones cause heart failure.",
    key: [
      "Most common congenital heart defect; blood flows from the left to the right ventricle (acyanotic).",
      "Small VSDs may close spontaneously; large ones cause pulmonary overcirculation and heart failure.",
      "Untreated large VSD can lead to pulmonary hypertension and Eisenmenger syndrome (cyanosis from shunt reversal).",
      "Treatment: medical management of heart failure, then surgical or catheter closure.",
    ],
    assess: [
      "Harsh holosystolic murmur at the left lower sternal border",
      "Tachypnea, poor feeding, sweating with feeds, poor weight gain",
      "Hepatomegaly and frequent respiratory infections",
      "Late cyanosis suggests Eisenmenger syndrome",
    ],
    care: [
      "Monitor oxygenation, heart rate, and respiratory effort.",
      "Give digoxin, diuretics, and ACE inhibitors as ordered.",
      "Provide small frequent high-calorie feedings; tube feeds if needed.",
      "Weigh daily and track intake and output.",
      "Prepare for closure procedure and give post-op teaching.",
    ],
    meds: [
      "Digoxin: check apical pulse for 1 minute and hold per parameters.",
      "Furosemide: monitor potassium and fluid status.",
    ],
    teach: [
      "Explain that small defects may close and need regular follow-up.",
      "Teach signs of heart failure and when to call the provider.",
      "Provide endocarditis prevention and dental care education.",
    ],
    redFlags: [
      "Increasing respiratory distress, poor feeding, or lethargy -> notify provider; possible heart failure",
      "New cyanosis -> urgent evaluation for pulmonary hypertension",
    ],
    priority: "Monitor for heart failure signs and support feeding; many small VSDs close on their own.",
  },

  "M04-B-004": {
    summary: "Atrial septal defect (ASD) is an opening between the atria causing a left-to-right shunt. Many children are asymptomatic and the defect is closed electively.",
    key: [
      "Blood flows from the left atrium to the right atrium (acyanotic).",
      "Often discovered incidentally from a murmur; symptoms may appear later.",
      "Fixed split second heart sound and a soft systolic ejection murmur at the upper left sternal border.",
      "Closure with a catheter device or surgery, usually in early childhood.",
    ],
    assess: [
      "Murmur at the upper left sternal border with a fixed split S2",
      "Fatigue or exercise intolerance, frequent respiratory infections",
      "Possible poor growth in larger defects",
      "Atrial arrhythmias in adults",
    ],
    care: [
      "Monitor heart rate, rhythm, and oxygen saturation.",
      "Prepare child and family for cardiac catheterization or surgery.",
      "After catheterization, check the insertion site, distal pulses, and bleeding.",
      "Keep the leg straight and the child on bed rest as ordered after the procedure.",
      "Give pain medication and monitor for arrhythmias.",
    ],
    teach: [
      "Explain that many ASDs cause few symptoms but need follow-up.",
      "Review endocarditis prevention and dental care as instructed.",
      "Teach signs of complications such as irregular heartbeat or breathing difficulty.",
    ],
    redFlags: [
      "Bleeding or swelling at the catheter site -> apply pressure and notify provider",
      "Decreased or absent distal pulse after catheterization -> notify provider immediately",
      "Neurologic changes (possible paradoxical embolus) -> emergency evaluation",
    ],
    priority: "ASD is often silent; monitor for complications and, after catheterization, watch the insertion site and distal pulses.",
  },

  "M04-B-005": {
    summary: "Patent ductus arteriosus (PDA) is persistence of the fetal vessel connecting the aorta and pulmonary artery after birth. It causes a left-to-right shunt and is common in premature infants.",
    key: [
      "Ductus normally closes within the first days of life; failure to close causes a left-to-right shunt.",
      "Classic finding is a continuous machinery-like murmur at the left upper sternal border.",
      "Wide pulse pressure and bounding pulses reflect aortic runoff.",
      "Indomethacin or ibuprofen can close a PDA in premature infants; otherwise catheter or surgical closure.",
      "In ductal-dependent heart defects, prostaglandin E1 is used to keep the ductus open.",
    ],
    assess: [
      "Machinery murmur, bounding pulses, and wide pulse pressure",
      "Tachypnea, respiratory distress, poor feeding, and poor weight gain",
      "Signs of heart failure in large PDAs",
      "Urine output and renal function during NSAID therapy",
    ],
    care: [
      "Monitor respiratory status and oxygen saturation.",
      "Give indomethacin or ibuprofen as ordered, and monitor urine output, creatinine, and bleeding.",
      "Restrict fluids if ordered and weigh daily.",
      "Prepare for closure procedure and give post-procedure care.",
      "Provide small frequent feedings and conserve energy.",
    ],
    labs: [
      "Creatinine and BUN to monitor kidney function during NSAID treatment (typical neonatal values vary).",
      "Platelets and bleeding indicators since NSAIDs affect platelet function.",
    ],
    meds: [
      "Indomethacin/ibuprofen: monitor decreased urine output, bleeding, and GI bleeding.",
      "Prostaglandin E1 keeps the ductus open in cyanotic defects; monitor for apnea.",
    ],
    teach: [
      "Explain that the vessel normally closes after birth and why treatment is needed.",
      "Teach parents signs of heart failure and when to call the provider.",
    ],
    redFlags: [
      "Urine output falling during NSAID therapy -> notify provider; kidney injury risk",
      "Respiratory distress or heart failure signs -> notify provider urgently",
    ],
    priority: "PDA causes a continuous machinery murmur; give NSAIDs to close it and monitor urine output and bleeding.",
  },

  "M04-B-006": {
    summary: "Coarctation of the aorta is a narrowing of the aorta that causes high blood pressure in the upper body and low pressure in the lower body. Severe cases present in infancy with heart failure.",
    key: [
      "Narrowing is usually near the ductus arteriosus, causing obstruction to blood flow.",
      "Classic finding: blood pressure higher in the arms than in the legs, with weak or absent femoral pulses.",
      "Infants may present with heart failure and shock when the ductus closes.",
      "Treatment: balloon angioplasty or surgical repair.",
      "Associated with Turner syndrome and bicuspid aortic valve.",
    ],
    assess: [
      "Blood pressure higher in upper extremities than lower; weak or absent femoral pulses",
      "Cool legs, leg pain with exercise, headache, and nosebleeds in older children",
      "Infants: tachypnea, poor feeding, and heart failure signs",
      "Murmur and bounding brachial pulses",
    ],
    care: [
      "Measure blood pressure in all four extremities and compare.",
      "Monitor for heart failure and give digoxin and diuretics as ordered.",
      "Maintain prostaglandin E1 infusion in a neonate as ordered; watch for apnea.",
      "Prepare for surgery; post-op watch for hypertension and abdominal pain.",
      "Monitor perfusion, pulses, and urine output.",
    ],
    meds: [
      "Prostaglandin E1 keeps the ductus open in critical neonates: monitor for apnea.",
      "Antihypertensives may be needed after repair; monitor blood pressure closely.",
      "Digoxin: check apical pulse before each dose.",
    ],
    teach: [
      "Explain that the narrowing needs repair and regular follow-up for blood pressure.",
      "Teach signs of heart failure and when to seek care.",
      "Review endocarditis prevention if instructed.",
    ],
    redFlags: [
      "Infant with shock, absent pulses, or severe distress -> emergency; call rapid response, prepare for prostaglandin",
      "Severe hypertension or abdominal pain after repair -> notify provider immediately",
    ],
    priority: "Compare blood pressures and pulses in the upper and lower extremities; higher arm pressure with weak femoral pulses signals coarctation.",
  },

  "M04-B-007": {
    summary: "Kawasaki disease is an acute vasculitis of childhood that can cause coronary artery aneurysms. Prompt IVIG and aspirin reduce cardiac complications.",
    key: [
      "Fever for 5 or more days plus 4 of 5 features: conjunctivitis, oral changes, rash, cervical lymphadenopathy, and extremity changes.",
      "Occurs mostly in children under 5 years; leading cause of acquired heart disease in children.",
      "Treat with IV immunoglobulin (IVIG) and aspirin.",
      "Live vaccines (MMR, varicella) are delayed for about 11 months after IVIG.",
      "Stages: acute, subacute (peeling and thrombocytosis), and convalescent.",
    ],
    assess: [
      "Persistent high fever, bilateral nonexudative conjunctivitis",
      "Strawberry tongue, red cracked lips, and polymorphous rash",
      "Swollen red hands and feet, later peeling of fingers and toes",
      "Irritability and signs of heart involvement (tachycardia, murmur)",
    ],
    care: [
      "Administer IVIG as ordered and monitor for infusion reactions.",
      "Give aspirin as prescribed (high dose then low dose) and monitor for bleeding.",
      "Monitor cardiac status; anticipate echocardiogram and follow-up.",
      "Provide mouth care, skin care, and a calm environment for the irritable child.",
      "Maintain hydration and monitor temperature.",
    ],
    labs: [
      "Platelets rise in the subacute phase (thrombocytosis); ESR and CRP are elevated.",
      "Echocardiography is used to monitor coronary arteries.",
    ],
    meds: [
      "IVIG: monitor vital signs and for allergic reaction; delay live vaccines for about 11 months.",
      "Aspirin: unusual in children; monitor for bleeding and Reye syndrome risk; give inactivated flu vaccine.",
    ],
    teach: [
      "Explain the need for follow-up echocardiograms and long-term cardiology care.",
      "Avoid live vaccines for 11 months after IVIG and keep annual influenza vaccination.",
      "Report aspirin side effects: bruising, bleeding, or flu or chickenpox exposure.",
    ],
    redFlags: [
      "Chest pain, arrhythmia, or signs of heart failure -> notify provider immediately",
      "Flu or varicella exposure while on aspirin -> notify provider (Reye syndrome risk)",
    ],
    priority: "Give IVIG and aspirin promptly to prevent coronary aneurysms, and delay live vaccines after IVIG.",
  },

  "M04-B-008": {
    summary: "Rheumatic fever is an inflammatory complication that follows untreated group A beta-hemolytic strep pharyngitis. It can permanently damage heart valves, so prevention and prophylaxis are crucial.",
    key: [
      "Follows strep throat by 2-4 weeks; treat strep pharyngitis promptly to prevent it.",
      "Jones major criteria: carditis, polyarthritis, chorea, erythema marginatum, subcutaneous nodules.",
      "Minor criteria: fever, arthralgia, elevated ESR/CRP, prolonged PR interval.",
      "Evidence of recent strep (elevated ASO titer) plus criteria confirms diagnosis.",
      "Treatment: penicillin, anti-inflammatory therapy, rest, and long-term antibiotic prophylaxis.",
    ],
    assess: [
      "Recent sore throat, fever, and migratory joint pain",
      "Murmur, tachycardia, or chest pain indicating carditis",
      "Involuntary jerky movements (Sydenham chorea)",
      "Rash with pink rings and subcutaneous nodules over bony areas",
    ],
    care: [
      "Administer penicillin as prescribed to eradicate strep.",
      "Promote bed rest during acute carditis and gradually increase activity.",
      "Give salicylates or anti-inflammatory drugs for joint pain as ordered.",
      "Provide a calm, safe environment for choreiform movements.",
      "Teach about long-term antibiotic prophylaxis.",
    ],
    labs: [
      "Elevated ASO titer shows recent strep infection; ESR and CRP are elevated.",
      "Throat culture or rapid strep test to confirm group A strep.",
    ],
    meds: [
      "Penicillin (oral or IM benzathine) for treatment and prophylaxis; ask about penicillin allergy first.",
      "Aspirin or NSAIDs for arthritis; monitor for GI bleeding.",
    ],
    teach: [
      "Complete the full antibiotic course for strep throat.",
      "Long-term prophylactic antibiotics may be needed for years to prevent recurrence.",
      "Report sore throat, fever, chest pain, or joint pain promptly.",
    ],
    redFlags: [
      "Chest pain, shortness of breath, or new murmur -> notify provider; possible carditis or heart failure",
      "Recurrent strep throat in a child with prior rheumatic fever -> immediate antibiotic treatment",
    ],
    priority: "Treat strep throat fully and give long-term prophylaxis to prevent recurrent rheumatic fever and valve damage.",
  },

  "M04-B-010": {
    summary: "Croup (laryngotracheobronchitis) is a viral upper airway infection causing a barking cough and stridor in young children. Most cases are mild, but severe cases need steroids and nebulized epinephrine.",
    key: [
      "Usually caused by parainfluenza virus in children 6 months to 3 years; worse at night.",
      "Classic signs: barking (seal-like) cough, hoarseness, and inspiratory stridor.",
      "X-ray shows steeple sign (subglottic narrowing).",
      "Treat with dexamethasone and racemic epinephrine nebulizer for stridor at rest.",
      "Keep the child calm; crying increases airway obstruction.",
    ],
    assess: [
      "Barking cough, hoarseness, inspiratory stridor, low-grade fever",
      "Retractions, nasal flaring, and respiratory rate",
      "Oxygen saturation and work of breathing",
      "Level of consciousness and hydration",
    ],
    care: [
      "Keep the child calm and allow position of comfort, upright on the parent's lap.",
      "Give dexamethasone and racemic epinephrine as ordered; observe 3-4 hours after epinephrine for rebound.",
      "Provide oxygen if SpO2 is below 90-92%.",
      "Encourage fluids and monitor for dehydration.",
      "Do not examine the throat with a tongue depressor if epiglottitis is suspected.",
    ],
    meds: [
      "Dexamethasone reduces airway inflammation; usually a single dose.",
      "Racemic epinephrine nebulizer: monitor heart rate and observe for rebound edema after 2-3 hours.",
    ],
    teach: [
      "Cool night air or a steamy bathroom may comfort the child, though evidence is limited.",
      "Return for stridor at rest, drooling, or difficulty breathing.",
      "Keep the child upright and calm; encourage fluids.",
    ],
    redFlags: [
      "Stridor at rest, severe retractions, or cyanosis -> airway emergency; call rapid response",
      "Drooling with high fever and tripod position -> suspect epiglottitis; do not examine the throat",
    ],
    priority: "Keep the child calm to avoid worsening airway obstruction, and give dexamethasone and nebulized epinephrine as ordered.",
  },

  "M04-B-011": {
    summary: "Epiglottitis is a rapidly progressing bacterial infection of the epiglottis that can completely obstruct the airway. It is an emergency and the throat must not be examined.",
    key: [
      "Often due to Haemophilus influenzae type B; much less common since the Hib vaccine.",
      "The 4 Ds: drooling, dysphagia, dysphonia (muffled voice), and distress.",
      "Child sits in tripod position leaning forward with the neck extended.",
      "Lateral neck X-ray shows the thumb sign.",
      "Do not use a tongue depressor, lie the child flat, or agitate the child.",
    ],
    assess: [
      "High fever, severe sore throat, drooling, and muffled voice",
      "Tripod position, stridor, and retractions",
      "Anxious, toxic appearance",
      "Oxygen saturation and respiratory effort",
    ],
    care: [
      "Keep the child calm in a position of comfort and avoid throat exam or blood draws.",
      "Call for emergency airway management; have intubation and tracheostomy equipment ready.",
      "Give oxygen as tolerated and IV antibiotics (e.g., ceftriaxone) once airway is secure.",
      "Keep parents with the child to reduce anxiety.",
      "Monitor continuously for airway obstruction.",
    ],
    meds: [
      "IV antibiotics such as ceftriaxone after the airway is secured.",
      "Corticosteroids may be used; the airway remains the priority.",
    ],
    teach: [
      "Explain that the Hib vaccine prevents most cases.",
      "Complete the full antibiotic course and keep immunizations current.",
    ],
    redFlags: [
      "Drooling, tripod posture, and stridor -> do not examine throat; call rapid response and anesthesia/ENT",
      "Complete airway obstruction -> start emergency airway support and call for help",
    ],
    priority: "Protect the airway: keep the child calm, do not examine the throat, and call for emergency airway management.",
  },

  "M04-B-012": {
    summary: "Bronchiolitis is a viral lower respiratory infection, usually RSV, causing small airway inflammation in infants under 2 years. Care is supportive: oxygen, hydration, and suction.",
    key: [
      "Most common in infants during winter; RSV is the most common cause.",
      "Wheezing, crackles, cough, tachypnea, and retractions.",
      "Treatment is supportive: suction, oxygen if SpO2 below 90%, and hydration.",
      "Routine bronchodilators, steroids, and antibiotics are not recommended.",
      "Use contact and droplet precautions and strict hand hygiene.",
    ],
    assess: [
      "Respiratory rate, retractions, nasal flaring, grunting, and wheezing",
      "Oxygen saturation and feeding ability",
      "Hydration: wet diapers, mucous membranes, fontanel",
      "Apnea in young infants and preterm babies",
    ],
    care: [
      "Perform nasal suctioning before feedings and as needed.",
      "Provide supplemental oxygen if SpO2 is persistently below 90%.",
      "Keep the head of the bed elevated and the neck slightly extended.",
      "Give small frequent feeds; use IV fluids if unable to feed safely.",
      "Use contact and droplet isolation; cluster care to reduce fatigue.",
    ],
    meds: [
      "Palivizumab or nirsevimab for RSV prevention in high-risk infants: given as prevention, not treatment.",
      "Ribavirin is rarely used for severe disease; follow facility policy.",
    ],
    teach: [
      "Teach hand washing and avoiding sick contacts and smoke exposure.",
      "Teach parents how to suction the nose with saline and bulb syringe.",
      "Seek care for increased work of breathing, poor feeding, or fewer wet diapers.",
    ],
    redFlags: [
      "Apnea, cyanosis, or severe retractions -> airway support, oxygen, call rapid response",
      "Dehydration or inability to feed -> notify provider; IV fluids may be needed",
    ],
    priority: "Support breathing with suctioning, oxygen as needed, and hydration, and use contact and droplet precautions.",
  },

  "M04-B-013": {
    summary: "Pediatric asthma is chronic airway inflammation causing recurrent wheeze, cough, and breathlessness. Nurses teach trigger avoidance, inhaler use, and when to seek emergency help.",
    key: [
      "Triggers: allergens, viral infections, smoke, cold air, exercise, and stress.",
      "Quick-relief (rescue) drug: albuterol; controller drugs: inhaled corticosteroids and leukotriene modifiers.",
      "Peak flow zones: green (80-100%), yellow (50-80%), red (below 50% of personal best).",
      "Status asthmaticus is a life-threatening attack unresponsive to treatment; a silent chest is ominous.",
      "Use a spacer with metered-dose inhalers for children.",
    ],
    assess: [
      "Wheezing, cough, chest tightness, retractions, and use of accessory muscles",
      "Oxygen saturation, respiratory rate, and ability to speak in sentences",
      "Decreased or absent breath sounds, silent chest, or drowsiness (impending failure)",
      "Peak flow readings and trigger history",
    ],
    care: [
      "During an attack, give oxygen and albuterol first; position upright.",
      "Give systemic corticosteroids as ordered for moderate to severe exacerbations.",
      "Monitor oxygen saturation, respiratory rate, and heart rate.",
      "Keep child calm and give fluids; avoid sedation.",
      "Use controller medicines daily and reliever as needed.",
    ],
    meds: [
      "Albuterol (SABA): monitor heart rate and tremor; use first for acute symptoms.",
      "Inhaled corticosteroid: rinse mouth after use to prevent thrush.",
      "Oral steroids: take with food; short courses for exacerbations.",
    ],
    teach: [
      "Teach correct inhaler technique with a spacer and to use controller medicines daily.",
      "Create an asthma action plan with green, yellow, and red zones.",
      "Avoid smoke exposure and identify and limit triggers; keep annual influenza vaccine.",
    ],
    redFlags: [
      "Silent chest, cyanosis, or exhaustion -> impending respiratory failure; call rapid response",
      "No relief after rescue inhaler -> seek emergency care immediately",
    ],
    priority: "During an asthma attack give oxygen and rapid-acting albuterol; a silent chest or drowsiness signals impending respiratory failure.",
  },

  "M04-B-015": {
    summary: "Pediatric pneumonia is infection of the lung parenchyma caused by viruses or bacteria. Nurses monitor oxygenation, support hydration, and give antibiotics for bacterial disease.",
    key: [
      "Viral pneumonia is most common in young children; bacterial causes include Streptococcus pneumoniae.",
      "Common signs: fever, cough, tachypnea, retractions, and decreased breath sounds or crackles.",
      "First-line outpatient treatment for bacterial pneumonia is amoxicillin.",
      "Pneumococcal and Hib vaccines reduce risk.",
    ],
    assess: [
      "Respiratory rate, retractions, grunting, and nasal flaring",
      "Oxygen saturation, breath sounds, and cough character",
      "Fever, lethargy, poor feeding, and dehydration",
      "Chest X-ray results as ordered",
    ],
    care: [
      "Give oxygen if SpO2 is below 90-92% and monitor work of breathing.",
      "Position with head elevated; promote rest and cluster care.",
      "Encourage fluids and treat fever with acetaminophen or ibuprofen as ordered.",
      "Give antibiotics on time for bacterial pneumonia.",
      "Use standard and droplet precautions as indicated.",
    ],
    meds: [
      "Amoxicillin for bacterial pneumonia; ask about penicillin allergy and complete the course.",
      "Antipyretics by weight; avoid cough suppressants in young children.",
    ],
    teach: [
      "Complete the entire antibiotic course even when the child feels better.",
      "Encourage fluids and rest; keep the child away from smoke.",
      "Return for fast breathing, retractions, or poor feeding.",
      "Keep pneumococcal, Hib, and influenza vaccines up to date.",
    ],
    redFlags: [
      "Grunting, cyanosis, or severe retractions -> respiratory failure risk; give oxygen and call provider",
      "Persistent high fever or deteriorating status after 48-72 hours -> notify provider",
    ],
    priority: "Monitor work of breathing and oxygenation, support hydration, and give prescribed antibiotics on time for bacterial pneumonia.",
  },

  "M04-B-016": {
    summary: "Tonsillitis is inflammation of the tonsils, often from viruses or group A strep. Tonsillectomy is considered for recurrent or obstructive disease, and postoperative bleeding is the key risk.",
    key: [
      "Symptoms: sore throat, fever, difficulty swallowing, and swollen tonsils.",
      "Group A strep tonsillitis needs a full 10-day antibiotic course (penicillin or amoxicillin).",
      "Postoperative bleeding is the major risk after tonsillectomy, especially in the first 24 hours and at 5-10 days.",
      "Frequent swallowing after surgery signals bleeding.",
    ],
    assess: [
      "Throat pain, redness, exudate, fever, and swollen lymph nodes",
      "Post-op: frequent swallowing, clearing throat, bright red bleeding, and restlessness",
      "Pain level, hydration, and airway status",
      "Vital signs: tachycardia and falling blood pressure with bleeding",
    ],
    care: [
      "Post-op position the child side-lying or prone until awake to promote drainage.",
      "Monitor for frequent swallowing, bleeding, and airway compromise.",
      "Give ice chips, cool clear fluids, and ice collar; avoid red or brown liquids that mimic blood.",
      "Avoid straws, throat clearing, coughing, and gargling; do not suction deeply or inspect the throat with objects.",
      "Give acetaminophen for pain; avoid aspirin and NSAIDs unless prescribed.",
    ],
    meds: [
      "Acetaminophen for pain; avoid aspirin due to bleeding and Reye syndrome.",
      "Penicillin or amoxicillin for group A strep; finish the full course.",
    ],
    teach: [
      "Offer soft, cool foods and avoid spicy, acidic, or rough foods for 1-2 weeks.",
      "Avoid vigorous activity for about 2 weeks; sore throat and mild ear pain are expected.",
      "Seek help for bleeding, fever, or inability to drink.",
    ],
    redFlags: [
      "Frequent swallowing, bright red blood, or vomiting blood after surgery -> notify provider, keep NPO, prepare for return to OR",
      "Respiratory distress or stridor -> airway emergency; call rapid response",
    ],
    priority: "After tonsillectomy, frequent swallowing signals hemorrhage; report it immediately.",
  },

  "M04-B-018": {
    summary: "Pyloric stenosis is hypertrophy of the pyloric muscle that obstructs gastric emptying in young infants. It causes projectile vomiting and requires surgical correction after fluid and electrolyte repair.",
    key: [
      "Occurs at 2-8 weeks of age, more often in firstborn boys.",
      "Projectile, nonbilious vomiting after feeding; infant remains hungry.",
      "Olive-shaped mass in the right upper abdomen and visible peristaltic waves.",
      "Causes dehydration and hypochloremic hypokalemic metabolic alkalosis.",
      "Treatment: pyloromyotomy after correcting fluids and electrolytes.",
    ],
    assess: [
      "Projectile vomiting soon after feeds, hungry after vomiting",
      "Palpable olive-shaped mass, visible gastric peristalsis",
      "Dehydration: sunken fontanel, dry membranes, decreased wet diapers",
      "Weight loss or poor weight gain",
    ],
    care: [
      "Maintain NPO and give IV fluids and electrolytes as ordered before surgery.",
      "Monitor intake, output, weight, and electrolytes.",
      "Post-op: assess incision, pain, and resume small feeds as ordered.",
      "Position on the right side, upright during feeds, and burp frequently.",
      "Comfort the infant and support parent involvement.",
    ],
    labs: [
      "Chloride 98-106 mEq/L and potassium 3.5-5.0 mEq/L (typical adult ranges); expect low values.",
      "Bicarbonate elevated (metabolic alkalosis); pH above 7.45.",
      "Ultrasound confirms pyloric thickening.",
    ],
    teach: [
      "Explain that surgery is simple and curative; vomiting may continue briefly after surgery.",
      "Teach incision care and signs of infection.",
      "Feed small amounts and hold upright after feeds as instructed.",
    ],
    redFlags: [
      "Persistent vomiting, lethargy, or no wet diapers -> dehydration; notify provider",
      "Fever or wound redness after surgery -> report possible infection",
    ],
    priority: "Correct dehydration and electrolyte imbalance (alkalosis) before surgery; projectile nonbilious vomiting is the key sign.",
  },

  "M04-B-019": {
    summary: "Intussusception is the telescoping of one bowel segment into another, causing obstruction and ischemia. It is a pediatric surgical emergency, classically in infants 3 months to 3 years.",
    key: [
      "Sudden severe intermittent colicky abdominal pain with the child drawing knees to chest.",
      "Currant jelly stools (blood and mucus), vomiting, and sausage-shaped abdominal mass.",
      "Ultrasound shows a target sign; air or barium enema is both diagnostic and therapeutic.",
      "Surgery is needed if enema reduction fails or perforation occurs.",
    ],
    assess: [
      "Episodes of crying with legs drawn up, then calm between episodes",
      "Currant jelly stool, vomiting (may become bilious), and lethargy",
      "Abdominal distension and sausage-shaped mass",
      "Signs of shock and dehydration",
    ],
    care: [
      "Keep NPO and start IV fluids as ordered.",
      "Monitor vital signs, abdominal girth, and stool for blood.",
      "Do not give laxatives or enemas except as ordered for reduction.",
      "Prepare for air/barium enema reduction or surgery.",
      "After reduction, monitor for passage of normal stool and recurrence.",
    ],
    teach: [
      "Explain the procedure and expect normal stool afterward.",
      "Return for repeat colicky pain, vomiting, or bloody stool.",
    ],
    redFlags: [
      "Currant jelly stool with colicky pain -> emergency; notify provider and keep NPO",
      "Signs of perforation or shock (rigid abdomen, fever, hypotension) -> emergency surgery",
    ],
    priority: "Recognize colicky pain with currant jelly stool, keep the child NPO, and notify the provider immediately.",
  },

  "M04-B-020": {
    summary: "Hirschsprung disease is the absence of ganglion cells in part of the colon, causing a functional obstruction. Enterocolitis is the major life-threatening complication.",
    key: [
      "Failure to pass meconium within 48 hours of birth is a classic sign.",
      "Chronic constipation, ribbon-like foul stools, and abdominal distension.",
      "Diagnosis by rectal biopsy; barium enema shows a transition zone.",
      "Treatment: surgical removal of the aganglionic segment with temporary colostomy and pull-through.",
      "Enterocolitis presents with fever, explosive diarrhea, abdominal distension, and lethargy.",
    ],
    assess: [
      "Delayed meconium, abdominal distension, vomiting (may be bilious)",
      "Ribbon-like, foul-smelling stool, poor weight gain",
      "Signs of enterocolitis: fever, diarrhea, and distension",
      "Hydration and nutritional status",
    ],
    care: [
      "Monitor abdominal girth, bowel movements, and vital signs.",
      "Pre-op: give isotonic saline enemas only; never use tap water enemas (water intoxication).",
      "Do not take rectal temperatures in suspected Hirschsprung disease.",
      "Provide TPN or IV fluids if ordered; monitor intake and output.",
      "Post-op: colostomy care, pain management, and skin protection.",
    ],
    teach: [
      "Teach ostomy care and skin protection.",
      "Explain the staged surgical plan and expected bowel function.",
      "Teach signs of enterocolitis: fever, abdominal swelling, diarrhea, vomiting.",
    ],
    redFlags: [
      "Fever, explosive diarrhea, and distension -> enterocolitis emergency; notify provider",
      "Bilious vomiting or rigid abdomen -> possible obstruction or perforation; emergency",
    ],
    priority: "Monitor for enterocolitis and use only isotonic saline enemas; a delay in passing meconium is a classic sign.",
  },

  "M04-B-021": {
    summary: "Gastroesophageal reflux (GER) is the backward flow of stomach contents into the esophagus, common and usually benign in infants. Nurses distinguish normal spit-up from GERD complications.",
    key: [
      "Common in the first year; most infants improve by 12-18 months.",
      "Normal GER: happy spitter who gains weight well; GERD adds poor weight gain, pain, or respiratory problems.",
      "Management: positioning and feeding changes first; medication only for GERD.",
      "Infants should still sleep on their back even with reflux.",
    ],
    assess: [
      "Frequency and volume of spit-up, relation to feeds",
      "Weight gain, irritability, arching during feeds, and refusal to eat",
      "Respiratory signs: chronic cough, wheezing, and apnea",
      "Bilious or bloody vomit, which is abnormal",
    ],
    care: [
      "Feed smaller, more frequent meals and burp frequently.",
      "Hold the infant upright for 20-30 minutes after feeding.",
      "Thicken feeds only if prescribed; avoid overfeeding.",
      "Give acid suppressants as ordered in GERD.",
      "Weigh regularly and monitor for aspiration.",
    ],
    meds: [
      "H2 blockers or PPIs reduce acid in GERD; monitor response and adverse effects.",
      "Avoid routine medication for simple spit-up in a thriving infant.",
    ],
    teach: [
      "Place the infant on the back to sleep and avoid prone or elevated sleep positions.",
      "Avoid tight diapers or clothing and secondhand smoke.",
      "Seek care for poor weight gain, bilious or bloody vomit, or breathing problems.",
    ],
    redFlags: [
      "Bilious or bloody vomiting -> notify provider immediately; possible obstruction",
      "Apnea, choking, or cyanosis with feeds -> emergency; stop feeding and call for help",
    ],
    priority: "Use positioning and feeding adjustments first, keep sleeping on the back, and report weight loss or bilious vomiting.",
  },

  "M04-B-022": {
    summary: "Cleft lip is a congenital opening in the upper lip that affects feeding and appearance. Surgical repair is done in early infancy, with careful postoperative protection of the suture line.",
    key: [
      "Repair is usually done at about 2-3 months of age.",
      "Special nipples or feeding devices help the infant feed; upright positioning reduces aspiration.",
      "Post-op priority is protecting the suture line from tension and injury.",
      "Parents need emotional support and education about the infant's appearance and care.",
    ],
    assess: [
      "Feeding ability, weight gain, and aspiration risk",
      "Parent coping and bonding",
      "Post-op: airway, incision appearance, pain, and bleeding",
      "Hearing problems and ear infections",
    ],
    care: [
      "Feed with a special nipple, hold the infant upright, and burp frequently.",
      "Post-op: use elbow restraints and keep arms from touching the lip.",
      "Avoid crying and sucking: use a cup or syringe and no pacifier or straws.",
      "Clean the suture line with saline or per protocol after feeding.",
      "Place the infant on the back or side, never prone, to protect the incision.",
    ],
    teach: [
      "Teach incision cleaning, feeding techniques, and positioning.",
      "Encourage bonding and discuss follow-up care and future surgeries.",
      "Report redness, drainage, or fever from the incision.",
    ],
    redFlags: [
      "Breathing difficulty or choking during feeding -> stop feeding, clear airway, call for help",
      "Incision dehiscence or bleeding -> apply gentle pressure and notify provider",
    ],
    priority: "After cleft lip repair, protect the suture line (no pacifier, straws, or pressure) and avoid crying.",
  },

  "M04-B-023": {
    summary: "Cleft palate is a congenital opening in the roof of the mouth that affects feeding, hearing, and speech. Repair is done later in infancy than cleft lip, and feeding and airway care are priorities.",
    key: [
      "Repair is usually done at about 9-18 months, before speech develops.",
      "Increased risk for aspiration, ear infections, hearing loss, and speech problems.",
      "Use special bottles or nipples and feed upright.",
      "Post-op: avoid hard or sharp objects in the mouth (spoons, straws, pacifiers).",
    ],
    assess: [
      "Feeding difficulty, nasal regurgitation, and poor weight gain",
      "Aspiration signs: coughing and choking with feeds",
      "Frequent ear infections and hearing changes",
      "Post-op: airway, bleeding, pain, and swallowing",
    ],
    care: [
      "Feed with special nipples, hold upright, and burp often.",
      "Post-op: avoid placing objects in the mouth and use a cup, not a straw or bottle, per protocol.",
      "Use elbow restraints to keep hands from the mouth.",
      "Keep the infant on the abdomen or side until awake, per post-op protocol, and suction gently only as needed.",
      "Monitor airway and bleeding closely and give pain medication.",
    ],
    teach: [
      "Teach feeding techniques and the need for ear and hearing follow-up.",
      "Explain speech therapy and dental care follow-up.",
      "Rinse the mouth with water after feeding.",
    ],
    redFlags: [
      "Airway obstruction, bleeding, or aspiration after surgery -> emergency; suction and call rapid response",
      "Repeated ear infections or hearing loss -> refer for audiology",
    ],
    priority: "Protect the airway and repair site; use special feeding methods and keep hard objects out of the mouth after surgery.",
  },

  "M04-B-024": {
    summary: "Spina bifida is a neural tube defect in which the spinal column fails to close, with myelomeningocele the most serious form. Nurses protect the sac, prevent infection, and manage hydrocephalus.",
    key: [
      "Types: spina bifida occulta (mild), meningocele, and myelomeningocele (sac with nerves).",
      "Folic acid 400 mcg daily before and during pregnancy reduces risk; higher doses with prior affected pregnancy as prescribed.",
      "Associated with hydrocephalus (Chiari II) and neurogenic bladder and bowel.",
      "Latex allergy is common; use latex-free products.",
      "Closure of the defect is usually done within 24-72 hours of birth.",
    ],
    assess: [
      "Sac on the back, leg movement and sensation, and hip or foot deformities",
      "Head circumference, bulging fontanel, and signs of increased intracranial pressure",
      "Urinary retention and bowel incontinence",
      "Signs of infection: fever, irritability, or leaking fluid",
    ],
    care: [
      "Keep the infant prone or side-lying to avoid pressure on the sac.",
      "Cover the sac with a sterile saline-moistened non-adherent dressing and keep it moist and intact.",
      "Use latex-free gloves and equipment.",
      "Measure head circumference daily and monitor for hydrocephalus.",
      "Teach clean intermittent catheterization and bowel program.",
    ],
    labs: [
      "Maternal serum alpha-fetoprotein is elevated in neural tube defects (screening result).",
      "CSF or urine cultures if infection is suspected.",
    ],
    teach: [
      "Women of childbearing age should take 400 mcg folic acid daily.",
      "Teach catheterization, skin checks, and prevention of pressure injury.",
      "Teach signs of shunt malfunction: vomiting, lethargy, headache, bulging fontanel.",
      "Promote latex avoidance for life.",
    ],
    redFlags: [
      "Sac leaking, ruptured, or infected -> cover with sterile moist dressing and call provider immediately",
      "Increased intracranial pressure signs (high-pitched cry, bulging fontanel) -> notify provider urgently",
      "Fever or irritability suggesting meningitis -> emergency evaluation",
    ],
    priority: "Protect the sac with a sterile moist dressing, keep the infant prone, use latex-free supplies, and watch for infection and hydrocephalus.",
  },

  "M04-B-026": {
    summary: "Cerebral palsy is a nonprogressive disorder of movement and posture caused by brain injury before, during, or soon after birth. Care focuses on mobility, nutrition, safety, and independence.",
    key: [
      "Most common type is spastic CP; others are dyskinetic, ataxic, and mixed.",
      "The brain injury is not progressive, though problems may change as the child grows.",
      "Associated problems: seizures, intellectual disability, vision and hearing deficits, and swallowing problems.",
      "Treatment: physical and occupational therapy, assistive devices, and medications for spasticity.",
    ],
    assess: [
      "Delayed milestones, persistent primitive reflexes, and abnormal muscle tone",
      "Feeding and swallowing difficulty, aspiration risk",
      "Contractures, scoliosis, and hip problems",
      "Seizures, vision, hearing, and learning abilities",
    ],
    care: [
      "Promote independence and participation in therapy.",
      "Position for comfort and prevent contractures with range of motion.",
      "Provide high-calorie, texture-modified diet and use feeding precautions to prevent aspiration.",
      "Protect from injury with seizure precautions and safe equipment.",
      "Support family and encourage normal school and social activities.",
    ],
    meds: [
      "Baclofen reduces spasticity: do not stop abruptly, as withdrawal can cause seizures and high fever.",
      "Botulinum toxin injections relax muscles; effects last months.",
      "Antiepileptic drugs per seizure plan.",
    ],
    teach: [
      "Teach positioning, range of motion, and use of assistive devices.",
      "Teach safe feeding and aspiration precautions.",
      "Connect family with support groups and community resources.",
    ],
    redFlags: [
      "Choking, aspiration, or respiratory distress with feeding -> stop feeding, suction, call for help",
      "Seizure lasting more than 5 minutes -> emergency; give anticonvulsant and call 911",
    ],
    priority: "Promote mobility and independence while preventing aspiration, injury, and contractures; CP is nonprogressive.",
  },

  "M04-B-027": {
    summary: "Febrile seizures are seizures triggered by fever in children aged 6 months to 5 years without intracranial infection. Most are brief and benign, but they frighten parents.",
    key: [
      "Simple febrile seizure: generalized, lasts less than 15 minutes, does not recur within 24 hours.",
      "Fever control does not prevent febrile seizures but improves comfort.",
      "Recurrence risk is about one in three; epilepsy risk is low.",
      "Call 911 if the seizure lasts more than 5 minutes.",
    ],
    assess: [
      "Fever and rapid temperature rise before seizure",
      "Seizure type, duration, and postictal state",
      "Source of fever: ear, throat, urine, or meningitis signs",
      "Level of consciousness and neurologic status",
    ],
    care: [
      "Protect the child from injury, turn onto the side, and loosen clothing.",
      "Do not restrain the child or put anything in the mouth.",
      "Time the seizure and document its characteristics.",
      "Give acetaminophen or ibuprofen after the seizure for comfort.",
      "Treat the underlying cause of the fever; monitor airway and breathing.",
    ],
    meds: [
      "Acetaminophen or ibuprofen for comfort: dose by weight.",
      "Rectal or intranasal benzodiazepine for prolonged seizures per provider.",
    ],
    teach: [
      "Teach parents to stay calm, place the child on the side, and time the seizure.",
      "Explain that febrile seizures are usually harmless and do not cause brain damage.",
      "Call 911 for a seizure over 5 minutes, repeated seizures, or breathing difficulty.",
    ],
    redFlags: [
      "Seizure longer than 5 minutes or child not waking up -> call 911; give anticonvulsant",
      "Stiff neck, bulging fontanel, or lethargy with fever -> suspect meningitis; emergency evaluation",
    ],
    priority: "Protect the airway and prevent injury during the seizure; do not restrain the child or put anything in the mouth.",
  },

  "M04-B-028": {
    summary: "Epilepsy is a chronic condition of recurrent unprovoked seizures. Nurses protect the child during seizures, ensure medication adherence, and support safe daily living.",
    key: [
      "Seizure types: generalized (tonic-clonic, absence) and focal.",
      "Treatment: antiepileptic drugs, sometimes ketogenic diet, VNS, or surgery.",
      "Status epilepticus is a seizure lasting over 5 minutes or repeated seizures without recovery: an emergency.",
      "Never stop antiepileptic medications abruptly.",
    ],
    assess: [
      "Aura, seizure onset, body parts involved, duration, and postictal state",
      "Triggers: missed medication, sleep deprivation, fever, and flashing lights",
      "Airway, breathing, and oxygen saturation during and after seizure",
      "Medication adherence and drug levels",
    ],
    care: [
      "During a seizure, turn the child to the side, protect the head, and never restrain or place objects in the mouth.",
      "Time the seizure and maintain the airway; give oxygen as needed.",
      "Give lorazepam IV, rectal diazepam, or intranasal/buccal midazolam for prolonged seizures per order.",
      "Keep padded side rails and suction at the bedside for seizure precautions.",
      "After the seizure, monitor and reorient; document details.",
    ],
    labs: [
      "Phenytoin level 10-20 mcg/mL (typical range); carbamazepine 4-12 mcg/mL; valproate 50-100 mcg/mL.",
    ],
    meds: [
      "Phenytoin: gingival hyperplasia and toxicity (nystagmus, ataxia); good oral hygiene.",
      "Valproate: monitor liver function and platelets.",
      "Carbamazepine: monitor CBC and liver function; watch for rash.",
      "Do not stop antiepileptics abruptly; this can trigger status epilepticus.",
    ],
    teach: [
      "Give medication on schedule, and do not skip doses or stop without the provider.",
      "Wear medical alert identification; use helmets and supervise bathing and swimming.",
      "Maintain regular sleep and avoid known triggers.",
      "Teach family seizure first aid and when to call 911.",
    ],
    redFlags: [
      "Seizure longer than 5 minutes or back-to-back seizures -> status epilepticus; call 911 and give rescue medication",
      "Rash or fever after starting an anticonvulsant -> notify provider (possible severe reaction)",
    ],
    priority: "Protect the airway and prevent injury during seizures, and never stop anticonvulsants abruptly; treat seizures over 5 minutes as an emergency.",
  },

  "M04-B-031": {
    summary: "Wilms tumor (nephroblastoma) is a childhood kidney cancer usually found as a painless abdominal mass. The key safety rule is to avoid palpating the abdomen.",
    key: [
      "Most common in children ages 2-5 years; usually unilateral.",
      "Presents as a firm, nontender abdominal mass; may have hematuria and hypertension.",
      "Do not palpate the abdomen; a sign should be posted at the bedside to avoid spreading tumor cells.",
      "Treatment: nephrectomy, chemotherapy, and sometimes radiation.",
    ],
    assess: [
      "Painless abdominal mass that does not cross the midline",
      "Hematuria, hypertension, fever, and decreased appetite",
      "Blood pressure and urine output",
      "Post-op: pain, bowel function, and urine output from remaining kidney",
    ],
    care: [
      "Post a sign: Do not palpate abdomen; handle gently when bathing and moving.",
      "Monitor blood pressure and urine output.",
      "Prepare child and parents for surgery and chemotherapy.",
      "Post-op: monitor for bowel obstruction, infection, and bleeding; manage pain.",
      "Provide psychosocial support and age-appropriate explanation.",
    ],
    labs: [
      "Urinalysis may show hematuria; monitor renal function (creatinine 0.6-1.2 mg/dL, typical adult range).",
      "CBC to monitor for chemotherapy effects.",
    ],
    meds: [
      "Chemotherapy (e.g., vincristine, dactinomycin): monitor for neutropenia, mucositis, and nausea.",
      "Antiemetics before chemotherapy to prevent nausea.",
    ],
    teach: [
      "Explain that the family should not press on the abdomen before surgery.",
      "Teach infection prevention and signs of low blood counts.",
      "Provide follow-up and long-term surveillance information.",
    ],
    redFlags: [
      "Severe hypertension or sudden abdominal pain -> notify provider immediately",
      "Fever during chemotherapy -> emergency evaluation for neutropenic infection",
    ],
    priority: "Do not palpate the abdomen of a child with suspected Wilms tumor; handle gently and monitor blood pressure.",
  },

  "M04-B-032": {
    summary: "Neuroblastoma is a childhood cancer of sympathetic nerve tissue, often arising in the adrenal gland. It is frequently metastatic at diagnosis and presents with a firm abdominal mass.",
    key: [
      "Most common extracranial solid tumor in children; usually diagnosed before age 5.",
      "Firm, nontender abdominal mass that may cross the midline (unlike Wilms tumor).",
      "Elevated urinary catecholamines (VMA and HVA) support diagnosis.",
      "Treatment depends on risk: surgery, chemotherapy, radiation, and immunotherapy.",
    ],
    assess: [
      "Abdominal mass, abdominal pain, poor appetite, weight loss, and fatigue",
      "Periorbital bruising (raccoon eyes) and bone pain from metastasis",
      "Hypertension, diarrhea, and opsoclonus-myoclonus (rapid eye movements)",
      "Neurologic signs if spinal cord compression occurs",
    ],
    care: [
      "Handle the abdomen gently and monitor vital signs including blood pressure.",
      "Provide pain control and nutritional support.",
      "Prepare for diagnostic tests (urine catecholamines, imaging, biopsy) and treatment.",
      "Monitor for chemotherapy effects and infection.",
      "Offer emotional support and referral to oncology services.",
    ],
    labs: [
      "Urine VMA and HVA are elevated (24-hour collection or spot sample as ordered).",
      "CBC to monitor for marrow involvement and chemotherapy effects.",
    ],
    meds: [
      "Chemotherapy: monitor for neutropenia, nausea, and mucositis.",
      "Immunotherapy can cause pain and allergic reactions; premedicate as ordered.",
    ],
    teach: [
      "Teach family about the diagnostic process and treatment plan.",
      "Teach infection prevention and when to seek urgent care for fever.",
      "Provide support resources and long-term follow-up information.",
    ],
    redFlags: [
      "Sudden leg weakness or loss of bowel or bladder control -> spinal cord compression; emergency",
      "Fever during chemotherapy -> emergency evaluation for neutropenic infection",
    ],
    priority: "Report an abdominal mass in a child promptly; neuroblastoma is often advanced at diagnosis and monitored with urine catecholamines.",
  },

  "M04-B-033": {
    summary: "Retinoblastoma is a malignant eye tumor of childhood, usually diagnosed before age 5. Early detection through the red reflex and leukocoria can save vision and life.",
    key: [
      "Hallmark sign is leukocoria: a white or cat's-eye pupillary reflex instead of a red reflex.",
      "May be hereditary (RB1 gene mutation) and bilateral; genetic counseling is important.",
      "Treatment: chemotherapy, laser or cryotherapy, radiation, or enucleation.",
      "Hereditary type carries increased risk of secondary cancers.",
    ],
    assess: [
      "White pupil in photographs or on exam; absent red reflex",
      "Strabismus, eye redness, and decreased vision",
      "Family history of retinoblastoma",
      "Post-enucleation: socket appearance and bleeding",
    ],
    care: [
      "Perform and document red reflex at each well-child visit.",
      "Refer immediately to an ophthalmologist for abnormal red reflex or leukocoria.",
      "Provide pre- and post-operative care if enucleation is needed.",
      "Post-op: keep the dressing dry, monitor bleeding, and manage pain.",
      "Support family emotionally and provide genetic counseling.",
    ],
    meds: [
      "Chemotherapy: monitor for neutropenia, infection, and nausea.",
    ],
    teach: [
      "Explain that early detection greatly improves survival.",
      "Teach prosthesis care after enucleation and eye protection.",
      "Encourage regular surveillance for other cancers and examination of siblings.",
    ],
    redFlags: [
      "White pupil or absent red reflex -> urgent ophthalmology referral",
      "Bleeding or swelling after enucleation -> notify provider",
    ],
    priority: "Leukocoria (white pupil reflex) requires immediate ophthalmology referral.",
  },

  "M04-B-034": {
    summary: "Hemophilia is an X-linked recessive bleeding disorder caused by deficient clotting factor VIII (A) or IX (B). Bleeding into joints and soft tissue is treated with factor replacement and RICE.",
    key: [
      "Hemophilia A: factor VIII deficiency; hemophilia B: factor IX deficiency.",
      "X-linked recessive: affects males; females are carriers.",
      "Prolonged PTT with normal PT, platelets, and bleeding time.",
      "Hemarthrosis (joint bleeding) is the most common bleeding problem.",
      "Treatment: factor replacement, and desmopressin for mild hemophilia A.",
    ],
    assess: [
      "Joint pain, swelling, warmth, and limited motion (hemarthrosis)",
      "Easy bruising, prolonged bleeding after minor injury or circumcision",
      "Nosebleeds, hematuria, and GI bleeding",
      "Signs of intracranial bleeding: headache, vomiting, and changes in consciousness",
    ],
    care: [
      "Apply RICE: rest, ice, compression, and elevation to the affected joint.",
      "Administer factor replacement as ordered, promptly at the first sign of bleeding.",
      "Apply firm pressure for 10-15 minutes to external bleeding.",
      "Avoid IM injections and rectal temperatures; use the smallest needle and apply pressure after venipuncture.",
      "Promote safe activities and a soft toothbrush.",
    ],
    labs: [
      "aPTT prolonged (typical normal 25-35 seconds); PT, platelet count, and bleeding time normal.",
      "Factor VIII or IX assay confirms the type and severity.",
    ],
    meds: [
      "Factor VIII or IX concentrate: given IV at the first sign of bleeding.",
      "Desmopressin raises factor VIII in mild hemophilia A.",
      "Avoid aspirin and NSAIDs because they increase bleeding.",
    ],
    teach: [
      "Teach families to give factor at home and recognize early bleeding.",
      "Wear a medical alert bracelet and avoid contact sports.",
      "Avoid aspirin and ibuprofen; use acetaminophen for pain.",
      "Practice good dental care to prevent gum bleeding.",
    ],
    redFlags: [
      "Head injury, severe headache, or vomiting -> possible intracranial bleed; emergency and factor replacement",
      "Swelling in the neck or mouth -> airway threat; emergency",
      "Uncontrolled bleeding despite pressure -> call provider and give factor",
    ],
    priority: "Give factor replacement at the first sign of bleeding and avoid IM injections, aspirin, and NSAIDs.",
  },

  "M04-B-037": {
    summary: "Pediatric diabetes is most often type 1, an autoimmune insulin deficiency requiring lifelong insulin. Nurses teach glucose monitoring, hypoglycemia treatment, and sick-day management.",
    key: [
      "Classic symptoms: polyuria, polydipsia, polyphagia, and weight loss.",
      "Diabetic ketoacidosis (DKA) may be the first presentation: Kussmaul respirations, fruity breath, dehydration.",
      "Hypoglycemia: blood glucose below 70 mg/dL; treat with 15 grams of fast-acting carbohydrate and recheck in 15 minutes.",
      "A1C target for most children is below 7% per ADA guidance.",
      "Rotate injection sites to prevent lipodystrophy.",
    ],
    assess: [
      "Blood glucose, ketones, and hydration status",
      "Hypoglycemia: shakiness, sweating, hunger, irritability, confusion",
      "Hyperglycemia/DKA: abdominal pain, vomiting, fruity breath, deep rapid breathing",
      "Growth, injection sites, and school and family coping",
    ],
    care: [
      "For hypoglycemia, give 15 g fast-acting carbohydrate and repeat if needed; use glucagon if unable to swallow.",
      "For DKA, give IV fluids and insulin as ordered and monitor potassium and neurologic status closely.",
      "Teach insulin administration, carbohydrate counting, and glucose monitoring.",
      "Check ketones during illness or when glucose is high.",
      "Coordinate a school plan and support family coping.",
    ],
    labs: [
      "Fasting glucose 70-100 mg/dL (typical adult range); A1C below 7% target for most children.",
      "DKA: glucose above 250 mg/dL, pH below 7.3, bicarbonate below 18 mEq/L, and ketones present.",
      "Potassium 3.5-5.0 mEq/L (typical adult range); monitor closely during DKA treatment.",
    ],
    meds: [
      "Insulin is high-alert: verify dose, type, and timing; rapid-acting with meals, basal long-acting.",
      "Glucagon (IM, SC, or intranasal) for severe hypoglycemia when the child cannot swallow.",
    ],
    teach: [
      "Never skip insulin when sick; check glucose and ketones and call the provider.",
      "Always carry fast-acting sugar and wear medical identification.",
      "Rotate injection sites and store insulin correctly.",
      "Balance food, activity, and insulin.",
    ],
    redFlags: [
      "Unresponsive or seizing with low glucose -> give glucagon or IV dextrose and call 911",
      "Vomiting, abdominal pain, deep breathing, fruity breath -> suspect DKA; check glucose and ketones, call provider",
      "Headache or declining consciousness during DKA treatment -> possible cerebral edema; emergency",
    ],
    priority: "Treat hypoglycemia first with 15 g fast carbohydrate, and recognize DKA as an emergency needing fluids and insulin.",
  },

  "M04-B-040": {
    summary: "Phenylketonuria (PKU) is an inherited inability to metabolize phenylalanine that causes intellectual disability if untreated. Early newborn screening and a lifelong low-phenylalanine diet prevent damage.",
    key: [
      "Autosomal recessive; lacks the enzyme phenylalanine hydroxylase.",
      "Detected by newborn screening after protein feeding has begun (usually 24-48 hours).",
      "Treatment is a lifelong low-phenylalanine diet with special formula.",
      "Avoid high-protein foods (meat, fish, eggs, dairy, nuts) and aspartame.",
      "Untreated PKU causes intellectual disability, seizures, and a musty or mousy odor.",
    ],
    assess: [
      "Newborn screening result and repeat testing if drawn too early",
      "Musty odor, light skin and hair, and developmental delay if untreated",
      "Dietary intake and adherence",
      "Growth and developmental milestones",
    ],
    care: [
      "Ensure newborn screening is done after the infant has taken protein feeds.",
      "Plan the diet with a dietitian: special phenylalanine-free formula plus limited foods.",
      "Monitor serum phenylalanine levels regularly.",
      "Allow a controlled amount of breast milk with monitoring as prescribed.",
      "Support family adherence and adolescent self-management.",
    ],
    labs: [
      "Target phenylalanine about 2-6 mg/dL (120-360 mcmol/L) in treated patients (typical goal); levels vary by age and guidelines.",
      "Newborn screen: elevated phenylalanine confirms disease.",
    ],
    teach: [
      "Maintain the diet for life, especially during pregnancy in women with PKU.",
      "Read labels and avoid aspartame (diet sodas, sweeteners).",
      "Keep regular follow-up and lab monitoring.",
    ],
    redFlags: [
      "Poor adherence with rising phenylalanine -> notify provider and dietitian",
      "Developmental regression or seizures -> urgent evaluation",
    ],
    priority: "Early detection and a lifelong low-phenylalanine diet, avoiding aspartame and high-protein foods, prevent intellectual disability.",
  },

  "M04-B-041": {
    summary: "Down syndrome (trisomy 21) is a chromosomal disorder with characteristic features, intellectual disability, and increased risk for heart defects and other conditions. Nurses support feeding, development, and family adjustment.",
    key: [
      "Caused by an extra chromosome 21; risk rises with maternal age.",
      "Features: upslanting eyes, epicanthal folds, flat nasal bridge, single palmar crease, hypotonia, and protruding tongue.",
      "Associated problems: congenital heart defects, hypothyroidism, hearing and vision issues, and atlantoaxial instability.",
      "Higher risk for leukemia, sleep apnea, and early-onset Alzheimer disease.",
    ],
    assess: [
      "Muscle tone, feeding ability, and growth on Down syndrome growth charts",
      "Heart murmurs and signs of heart failure",
      "Hearing, vision, and thyroid function",
      "Developmental milestones and parent coping",
    ],
    care: [
      "Support feeding with positioning and, if needed, special nipples; tongue protrusion can interfere with feeding.",
      "Promote early intervention, physical, speech, and occupational therapy.",
      "Prevent infection and keep immunizations up to date.",
      "Screen for heart defects, thyroid problems, and hearing and vision issues.",
      "Provide emotional support and resources to the family.",
    ],
    teach: [
      "Teach about early intervention and inclusion opportunities.",
      "Avoid neck hyperextension and screen for atlantoaxial instability before contact sports.",
      "Encourage nutrition and activity to prevent obesity.",
      "Connect families with Down syndrome support organizations.",
    ],
    redFlags: [
      "Neck pain, weakness, or gait changes -> possible atlantoaxial instability; emergency evaluation",
      "Cyanosis, tachypnea, or poor feeding -> possible heart failure; notify provider",
    ],
    priority: "Provide early intervention, screen for associated problems (heart, thyroid, hearing), and support family adjustment.",
  },

  "M04-B-042": {
    summary: "Autism spectrum disorder (ASD) is a neurodevelopmental condition with deficits in social communication and restricted, repetitive behaviors. Early screening and structured, predictable care improve outcomes.",
    key: [
      "Screening with M-CHAT at 18 and 24 months; diagnosis is based on social communication deficits and repetitive behaviors.",
      "Common features: poor eye contact, delayed speech, insistence on sameness, and sensory sensitivities.",
      "Vaccines do not cause autism.",
      "Early intensive behavioral and developmental therapy gives the best outcomes.",
    ],
    assess: [
      "Lack of eye contact, limited response to name, and delayed or absent speech",
      "Repetitive movements (hand flapping, rocking) and strict routines",
      "Sensory reactions to sounds, lights, textures, and touch",
      "Loss of previously acquired language or social skills",
    ],
    care: [
      "Maintain a consistent routine and environment; minimize sensory overload.",
      "Use simple, concrete language and one-step directions; use visual schedules and pictures.",
      "Prepare the child for changes and procedures in advance.",
      "Allow a comfort object and keep the same caregivers where possible.",
      "Ensure safety, including wandering and elopement prevention.",
    ],
    meds: [
      "Risperidone or aripiprazole may be used for severe irritability or aggression: monitor weight, metabolic effects, and EPS.",
      "No medication cures autism; therapy is the foundation.",
    ],
    teach: [
      "Teach consistent routines and use of visual supports at home.",
      "Provide information about early intervention, speech, and behavioral therapy.",
      "Explain that vaccines do not cause autism and keep immunizations current.",
      "Provide safety measures: door alarms and identification.",
    ],
    redFlags: [
      "Regression in language or social skills -> urgent referral for evaluation",
      "Self-injurious behavior or aggression -> assess safety and notify provider",
    ],
    priority: "Use predictable routines, simple concrete communication, and minimal sensory stimulation, and refer for early intervention.",
  },

  "M04-B-043": {
    summary: "ADHD is a neurodevelopmental disorder with inattention, hyperactivity, and impulsivity present in multiple settings. Treatment combines behavioral therapy and often stimulant medication with careful monitoring.",
    key: [
      "Symptoms start before age 12 and occur in at least two settings (home and school) for 6 months or more.",
      "Types: predominantly inattentive, hyperactive-impulsive, and combined.",
      "CNS stimulants (methylphenidate, amphetamine) are first-line medications; atomoxetine and guanfacine are alternatives.",
      "Stimulants are controlled substances and can suppress appetite and growth.",
    ],
    assess: [
      "Inattention, forgetfulness, difficulty following directions",
      "Fidgeting, excessive talking, and impulsivity",
      "School performance and peer relationships",
      "Height, weight, heart rate, blood pressure, sleep, and appetite on medication",
    ],
    care: [
      "Provide a structured, consistent routine with clear expectations.",
      "Give stimulants in the morning to reduce insomnia; give with or after meals to reduce appetite loss.",
      "Monitor height, weight, heart rate, and blood pressure regularly.",
      "Offer nutrient-dense snacks and meals when appetite returns.",
      "Praise positive behavior and use behavior modification strategies.",
    ],
    meds: [
      "Methylphenidate/amphetamine: monitor appetite, weight, sleep, heart rate, and blood pressure; controlled substances with abuse potential.",
      "Atomoxetine (non-stimulant): boxed warning for suicidal ideation; monitor mood.",
      "Guanfacine/clonidine: do not stop abruptly; monitor blood pressure and heart rate.",
    ],
    teach: [
      "Keep medication secure and give it exactly as prescribed; do not crush extended-release forms.",
      "Offer high-calorie breakfast before the morning dose and a snack at bedtime.",
      "Maintain routine, limit distractions, and coordinate with school.",
      "Report chest pain, fainting, or mood changes promptly.",
    ],
    redFlags: [
      "Chest pain, syncope, or palpitations on a stimulant -> stop and notify provider urgently",
      "Suicidal thoughts or severe mood changes -> ensure safety and notify provider",
    ],
    priority: "Monitor growth, appetite, heart rate, and blood pressure on stimulants, and give them in the morning with structure and behavioral support.",
  },

  "M04-B-044": {
    summary: "Pediatric dehydration is fluid loss exceeding intake, common with vomiting and diarrhea, and children are at high risk because of higher fluid turnover. Oral rehydration is first-line for mild to moderate cases.",
    key: [
      "Mild 3-5%, moderate 6-9%, and severe 10% or more fluid loss of body weight.",
      "Weight change is the most accurate measure of fluid loss.",
      "Oral rehydration solution (ORS) in small frequent amounts for mild to moderate dehydration.",
      "Severe dehydration or shock needs IV isotonic fluid bolus (20 mL/kg normal saline).",
      "Continue breastfeeding and resume age-appropriate diet early.",
    ],
    assess: [
      "Sunken fontanel, dry mucous membranes, decreased tears, and sunken eyes",
      "Tachycardia, delayed capillary refill, and poor skin turgor",
      "Decreased urine output (below 1 mL/kg/hr) and dark urine",
      "Lethargy, irritability, and hypotension (late sign)",
    ],
    care: [
      "Give ORS 5 mL every 1-5 minutes by spoon or syringe for mild to moderate dehydration.",
      "For severe dehydration, give IV isotonic fluids as ordered and monitor closely.",
      "Weigh daily or per order and track intake and output strictly.",
      "Monitor electrolytes and vital signs and watch for improvement.",
      "Continue breastfeeding or formula; avoid juice, soda, and sports drinks as the main rehydration fluid.",
    ],
    labs: [
      "Urine specific gravity above 1.030 suggests dehydration (typical range 1.005-1.030).",
      "Sodium 135-145 mEq/L and potassium 3.5-5.0 mEq/L (typical adult ranges); check with moderate to severe loss.",
      "BUN elevated and bicarbonate low in significant dehydration.",
    ],
    teach: [
      "Teach parents to give small frequent sips of ORS and monitor wet diapers.",
      "Avoid plain water and juice as the main fluid for infants.",
      "Call for no urine in 8 hours, lethargy, or persistent vomiting.",
      "Teach hand washing to prevent spread of gastroenteritis.",
    ],
    redFlags: [
      "Lethargy, cool mottled skin, weak pulses, and no urine -> shock; call rapid response and start IV fluids",
      "Persistent vomiting unable to keep fluids down -> notify provider for IV rehydration",
    ],
    priority: "Rehydrate with ORS for mild to moderate loss and an IV isotonic bolus for severe dehydration; hypotension is a late sign.",
  },

  "M04-B-045": {
    summary: "Failure to thrive is inadequate growth, defined by weight falling below the 5th percentile or crossing two major percentile lines. Causes may be organic, nonorganic, or mixed, and require assessment of feeding and the home.",
    key: [
      "Weight is affected first, then length, then head circumference.",
      "Nonorganic causes include inadequate caloric intake, feeding problems, neglect, and poverty.",
      "Organic causes include cardiac, GI, and endocrine disease.",
      "Observe parent-child interaction and feeding; weight gain in hospital suggests a nonorganic cause.",
    ],
    assess: [
      "Growth plotted on percentile charts over time",
      "Detailed feeding history and 3-day food diary",
      "Parent-infant interaction, feeding technique, and home environment",
      "Signs of illness, developmental delay, or neglect",
    ],
    care: [
      "Obtain accurate weight, length, and head circumference at each visit.",
      "Provide high-calorie, nutrient-dense feedings; fortify formula or food as ordered.",
      "Observe feedings and model proper technique; create a calm feeding environment.",
      "Use consistent caregivers and weigh at the same time on the same scale.",
      "Refer to social services if neglect is suspected and report if required.",
    ],
    teach: [
      "Teach correct formula preparation and feeding schedules.",
      "Encourage responsive, unhurried feeding and avoid forcing food.",
      "Provide support, resources, and follow-up for weight checks.",
    ],
    redFlags: [
      "Suspected neglect or abuse -> report to protective services",
      "Weight loss, lethargy, or dehydration -> urgent evaluation",
    ],
    priority: "Assess feeding, growth, and the parent-child relationship; a high-calorie diet and consistent feeding technique restore weight gain.",
  },

  "M04-B-046": {
    summary: "Pediatric obesity is a BMI at or above the 95th percentile for age and sex. It raises the risk for diabetes, hypertension, sleep apnea, and psychosocial problems.",
    key: [
      "Overweight: BMI 85th to below 95th percentile; obesity: 95th percentile or higher.",
      "Treatment focuses on family-based lifestyle changes rather than rapid weight loss.",
      "The 5-2-1-0 approach: 5 fruits/vegetables, 2 hours or less of screen time, 1 hour of activity, 0 sugary drinks.",
      "Comorbidities: type 2 diabetes, hypertension, fatty liver, sleep apnea, and orthopedic problems.",
    ],
    assess: [
      "BMI percentile, blood pressure, and growth pattern",
      "Dietary habits, screen time, and activity level",
      "Acanthosis nigricans (a sign of insulin resistance)",
      "Self-esteem, bullying, and mood",
    ],
    care: [
      "Use nonjudgmental, supportive communication and focus on health, not weight shame.",
      "Set small, realistic goals involving the whole family.",
      "Encourage physical activity and limit screen time and sugary drinks.",
      "Screen for comorbidities such as hypertension and diabetes.",
      "Refer to a dietitian and weight management programs as needed.",
    ],
    labs: [
      "Fasting lipids and glucose or A1C as ordered; fasting glucose 70-100 mg/dL (typical adult range).",
      "Liver enzymes (ALT) to screen for fatty liver disease.",
    ],
    teach: [
      "Make healthy foods available and eat family meals together.",
      "Limit sweetened drinks and fast food, and replace screen time with active play.",
      "Parents should model healthy behaviors.",
    ],
    redFlags: [
      "Snoring with daytime sleepiness -> evaluate for sleep apnea",
      "Polyuria, polydipsia, or acanthosis nigricans -> screen for type 2 diabetes",
      "Hip or knee pain with limping -> evaluate for slipped capital femoral epiphysis",
    ],
    priority: "Use a nonjudgmental family-based approach with gradual lifestyle change, and screen for comorbidities.",
  },

  "M04-B-047": {
    summary: "Childhood leukemia, most often acute lymphoblastic leukemia (ALL), is uncontrolled growth of immature white blood cells in the marrow. Nursing care centers on infection prevention, bleeding precautions, and chemotherapy support.",
    key: [
      "ALL is the most common childhood cancer; peak age is 2-6 years.",
      "Marrow failure causes anemia, neutropenia, and thrombocytopenia.",
      "Diagnosis by bone marrow aspiration.",
      "Treatment: induction, consolidation, and maintenance chemotherapy, with CNS prophylaxis.",
      "Neutropenic precautions are essential; ANC below 500/mm3 is severe neutropenia.",
    ],
    assess: [
      "Fever, pallor, fatigue, and bone or joint pain",
      "Bruising, petechiae, and bleeding gums",
      "Lymphadenopathy and hepatosplenomegaly",
      "Signs of infection and tumor lysis syndrome",
    ],
    care: [
      "Protect from infection: hand hygiene, private room, no live plants, and no sick visitors.",
      "Avoid rectal temperatures, IM injections, and rectal suppositories.",
      "Use bleeding precautions: soft toothbrush and pressure after venipuncture.",
      "Provide mouth care for mucositis and manage nausea with antiemetics.",
      "Report fever promptly; it is an emergency in a neutropenic child.",
      "Support the child and family emotionally.",
    ],
    labs: [
      "WBC may be high or low with blasts present; hemoglobin and platelets are low.",
      "ANC below 1500/mm3 is neutropenia and below 500/mm3 is severe; platelets typical range 150,000-400,000/mm3.",
      "Uric acid, potassium, and phosphorus to monitor for tumor lysis syndrome.",
    ],
    meds: [
      "Chemotherapy: monitor for myelosuppression, nausea, mucositis, and extravasation.",
      "Allopurinol and hydration prevent tumor lysis syndrome.",
      "Live vaccines are avoided during chemotherapy.",
    ],
    teach: [
      "Teach hand washing, avoiding crowds, and fever reporting.",
      "Avoid live vaccines and exposure to varicella or measles; notify the provider after exposure.",
      "Teach mouth care and bleeding precautions.",
    ],
    redFlags: [
      "Fever of 100.4 F (38 C) or higher in a neutropenic child -> emergency; cultures and antibiotics promptly",
      "Bleeding, severe headache, or confusion -> notify provider immediately",
      "Muscle cramps, arrhythmias, and low urine output after chemotherapy -> possible tumor lysis syndrome",
    ],
    priority: "Protect the neutropenic child from infection and treat any fever as an emergency.",
  },

  "M04-B-048": {
    summary: "Osteogenesis imperfecta (brittle bone disease) is a genetic disorder of collagen causing fragile bones that fracture easily. Careful handling and fracture prevention are the main nursing concerns.",
    key: [
      "Defective collagen leads to brittle bones, blue sclerae, hearing loss, and dental problems.",
      "Fractures can occur with minimal trauma and may be mistaken for child abuse.",
      "Treatment: bisphosphonates, fracture care, and orthopedic support.",
      "Handle gently and support the whole body when moving.",
    ],
    assess: [
      "Frequent fractures, bone pain, and deformities",
      "Blue sclerae, hearing loss, and dentinogenesis imperfecta",
      "Short stature and scoliosis",
      "Pain and neurovascular status of fractured limbs",
    ],
    care: [
      "Handle gently; support the infant's whole body and never lift by the ankles or pull on the limbs.",
      "Use padded surfaces and avoid forceful range of motion.",
      "Manage pain and immobilize fractures as ordered.",
      "Encourage safe weight-bearing and physical therapy as tolerated.",
      "Provide support and education to prevent assumptions of abuse.",
    ],
    meds: [
      "Bisphosphonates increase bone density: give with water on an empty stomach and keep upright; monitor calcium.",
      "Analgesics for fracture pain; avoid excessive sedation.",
    ],
    teach: [
      "Teach safe lifting and handling and fracture first aid.",
      "Encourage safe activity such as swimming and protective equipment.",
      "Provide adequate calcium and vitamin D and promote dental care.",
    ],
    redFlags: [
      "Suspected fracture with swelling or deformity -> immobilize and seek care",
      "Persistent severe pain or loss of pulses distal to injury -> notify provider urgently",
    ],
    priority: "Handle the child gently with full body support to prevent fractures, and recognize that fractures may not indicate abuse.",
  },

  "M04-B-049": {
    summary: "Juvenile idiopathic arthritis (JIA) is chronic joint inflammation in children under 16, lasting at least 6 weeks. Treatment focuses on controlling inflammation, preserving function, and monitoring for eye involvement.",
    key: [
      "Joint swelling, pain, and stiffness lasting 6 weeks or longer in a child under 16.",
      "Morning stiffness is characteristic; the systemic form has high spiking fevers and rash.",
      "Uveitis is a serious complication; regular slit-lamp eye exams are needed.",
      "Treatment: NSAIDs, methotrexate, and biologics, with physical and occupational therapy.",
    ],
    assess: [
      "Joint swelling, warmth, stiffness, and limited range of motion",
      "Morning stiffness and limping",
      "Fever and rash in systemic disease",
      "Eye redness or pain; ANA positivity increases uveitis risk",
    ],
    care: [
      "Give anti-inflammatory medications as ordered; give NSAIDs with food.",
      "Encourage range-of-motion exercise and low-impact activity such as swimming.",
      "Apply warm baths or heat in the morning to reduce stiffness.",
      "Use splints and positioning to prevent contractures.",
      "Arrange regular ophthalmology exams.",
    ],
    labs: [
      "ESR and CRP elevated with inflammation; ANA may be positive.",
      "CBC and liver function for monitoring methotrexate and NSAIDs.",
    ],
    meds: [
      "NSAIDs (ibuprofen, naproxen): take with food; monitor for GI bleeding.",
      "Methotrexate: monitor liver function and CBC; folic acid supplement; avoid pregnancy.",
      "Biologics (etanercept): monitor for infection; avoid live vaccines on immunosuppressants.",
    ],
    teach: [
      "Encourage daily exercise and warm baths to reduce stiffness.",
      "Teach about medication adherence and side effects.",
      "Schedule regular eye examinations and report eye redness or vision changes.",
      "Coordinate with school for rest breaks and accommodations.",
    ],
    redFlags: [
      "Eye pain, redness, or vision changes -> urgent ophthalmology evaluation for uveitis",
      "Fever on immunosuppressants -> notify provider; possible infection",
    ],
    priority: "Control inflammation and preserve joint function, and ensure regular eye exams to detect uveitis.",
  },

  "M04-B-050": {
    summary: "Duchenne muscular dystrophy is an X-linked recessive disorder of progressive muscle weakness due to absent dystrophin. It primarily affects boys and leads to loss of mobility and cardiac and respiratory complications.",
    key: [
      "X-linked recessive; symptoms appear around ages 2-5 years.",
      "Gowers sign: child uses hands to push up the legs when rising from the floor.",
      "Calf pseudohypertrophy, waddling gait, and frequent falls.",
      "CK is markedly elevated; diagnosis confirmed by genetic testing.",
      "Corticosteroids slow progression; death is usually from respiratory or cardiac failure.",
    ],
    assess: [
      "Muscle weakness, frequent falls, and difficulty climbing stairs",
      "Gowers sign and enlarged calves",
      "Respiratory function and signs of cardiomyopathy",
      "Contractures, scoliosis, and mobility level",
    ],
    care: [
      "Encourage activity as tolerated; avoid prolonged bed rest, which accelerates weakness.",
      "Maintain mobility with physical therapy, range of motion, and assistive devices.",
      "Monitor respiratory function and cardiac status; provide breathing support as needed.",
      "Prevent contractures and skin breakdown; support nutrition and prevent obesity.",
      "Provide emotional support and genetic counseling.",
    ],
    labs: [
      "Creatine kinase is markedly elevated (typical adult range roughly 30-200 U/L; many times higher in DMD).",
      "Genetic testing for dystrophin gene mutation confirms diagnosis.",
    ],
    meds: [
      "Corticosteroids (prednisone, deflazacort): monitor weight gain, bone health, blood pressure, and infection risk.",
    ],
    teach: [
      "Encourage independence and use of mobility devices.",
      "Teach signs of respiratory infection and importance of immunizations.",
      "Provide genetic counseling for the family and support resources.",
    ],
    redFlags: [
      "Respiratory distress, shortness of breath, or weak cough -> notify provider urgently; ventilatory support may be needed",
      "Chest pain, edema, or palpitations -> possible cardiomyopathy; urgent evaluation",
    ],
    priority: "Keep the child as active as possible, avoid prolonged bed rest, and monitor respiratory and cardiac function.",
  },

  "M04-B-051": {
    summary: "Pediatric burns are especially dangerous because children have greater body surface area relative to weight, thinner skin, and high fluid and heat loss. Nurses prioritize airway, fluids, pain control, and recognition of abuse.",
    key: [
      "Use a pediatric burn chart (Lund-Browder) because body proportions differ from adults.",
      "Fluid resuscitation is guided by formulas such as Parkland (4 mL x kg x %TBSA; half in the first 8 hours).",
      "Children are at high risk for hypothermia and hypovolemia.",
      "Burn patterns that suggest abuse: immersion, stocking/glove, cigarette-shaped, or sharply demarcated burns.",
    ],
    assess: [
      "Airway: facial burns, singed nasal hairs, soot, hoarseness",
      "Burn depth and percent total body surface area",
      "Hydration, urine output (about 1 mL/kg/hr), and vital signs",
      "Pain, infection signs, and history consistent with the injury",
    ],
    care: [
      "Stop the burning process, ensure airway, and give 100% oxygen if inhalation injury is suspected.",
      "Cover with clean dry or saline dressings and keep the child warm.",
      "Start IV fluids per burn formula and monitor urine output closely.",
      "Manage pain with appropriate analgesics and provide emotional support.",
      "Report suspected abuse and provide nutrition support.",
    ],
    meds: [
      "Opioid analgesics: monitor respiratory status and sedation.",
      "Topical antimicrobials (silver sulfadiazine) as ordered; avoid in infants under 2 months.",
      "Tetanus prophylaxis if not up to date.",
    ],
    teach: [
      "Teach burn prevention: water heater at 120 F or lower, stove safety, and smoke detectors.",
      "Teach wound care and signs of infection.",
      "Provide support for scarring and body image.",
    ],
    redFlags: [
      "Stridor, hoarseness, or facial burns -> airway at risk; call rapid response and prepare for intubation",
      "Burn pattern inconsistent with history -> suspect abuse and report",
      "Falling urine output or hypotension -> adjust fluids; notify provider",
    ],
    priority: "Protect the airway and provide fluid resuscitation; remember that children lose heat and fluid rapidly and burns may signal abuse.",
  },

  "M04-B-053": {
    summary: "Sudden infant death syndrome (SIDS) is the sudden death of an infant under 1 year that remains unexplained after investigation. Nurses teach risk reduction and support grieving families.",
    key: [
      "Diagnosis of exclusion after autopsy, scene investigation, and clinical history.",
      "Peak incidence at 2-4 months of age.",
      "Risk factors: prone sleep, soft bedding, smoke exposure, overheating, and prematurity.",
      "Back-to-sleep on a firm, flat surface is the key prevention measure.",
    ],
    assess: [
      "Sleep position, bedding, and sleep environment",
      "Smoke exposure, prematurity, and maternal risk factors",
      "Family understanding of safe sleep",
      "Family coping and need for support after loss",
    ],
    care: [
      "Place infants on their back for every sleep.",
      "Teach a safe sleep environment: firm mattress, fitted sheet, no pillows, blankets, bumpers, or toys.",
      "Room-share without bed-sharing; offer a pacifier at sleep time once breastfeeding is established.",
      "After a death, allow parents to hold the infant and provide compassionate support and grief referrals.",
      "Avoid blame; explain that SIDS is not caused by something the parents did.",
    ],
    teach: [
      "Always place the baby on the back to sleep, including naps.",
      "Do not smoke around the baby; avoid overheating; do not use sleep positioners or wedges.",
      "Breastfeeding and immunizations are protective; provide supervised tummy time while awake.",
    ],
    redFlags: [
      "Infant found unresponsive -> start CPR and call 911",
      "Family unaware of safe sleep -> teach immediately before discharge",
      "Bereaved parents in acute distress -> provide support and refer to counseling or SIDS support groups",
    ],
    priority: "Teach back-to-sleep on a firm, empty surface for every sleep; support bereaved families without blame.",
  },

  "M04-B-054": {
    summary: "Sudden unexpected infant death (SUID) is the umbrella term for any sudden unexpected death of an infant under 1 year, including SIDS, accidental suffocation, and unknown causes. Safe sleep practices reduce risk.",
    key: [
      "SUID includes SIDS, accidental suffocation and strangulation in bed, and undetermined causes.",
      "Soft bedding, bed-sharing, couches, and prone sleeping increase risk.",
      "Safe sleep: on the back, on a firm flat surface, in the infant's own crib or bassinet.",
      "Room-sharing without bed-sharing is recommended.",
    ],
    assess: [
      "Sleep location, position, and bedding materials",
      "Exposure to smoke, alcohol, or drugs among caregivers",
      "Infant age, prematurity, and feeding method",
      "Knowledge of caregivers about safe sleep",
    ],
    care: [
      "Teach safe sleep at every contact: back to sleep, bare crib, no pillows, bumpers, or loose blankets.",
      "Discourage bed-sharing and sleeping on sofas or armchairs.",
      "Encourage breastfeeding and routine immunizations.",
      "Avoid overheating; do not use wedges or positioners.",
      "Provide supportive, nonjudgmental care for bereaved families.",
    ],
    teach: [
      "Place baby on back in a crib with only a fitted sheet.",
      "Keep soft objects, toys, and loose bedding out of the crib.",
      "Do not smoke around the baby; avoid alcohol or sedating drugs when caring for the infant.",
      "Use a pacifier at nap and bedtime if the infant is not breastfed or after breastfeeding is established.",
    ],
    redFlags: [
      "Infant found with face covered or unresponsive -> start CPR and call 911",
      "Caregiver reports bed-sharing with sofa or recliner -> teach about the high risk and move infant to a crib",
    ],
    priority: "Reduce SUID risk by teaching back sleeping on a firm, bare surface in a separate crib near the parents' bed.",
  },

  "M04-B-055": {
    summary: "Pediatric poisoning is a leading cause of injury in young children, often from household products and medications. Nurses act quickly, contact Poison Control, and know common antidotes.",
    key: [
      "Call Poison Control (1-800-222-1222) or 911 right away; do not induce vomiting.",
      "Assess airway, breathing, and circulation first; identify the substance, amount, and time.",
      "Acetaminophen: antidote is acetylcysteine. Iron: deferoxamine. Opioids: naloxone.",
      "Lead poisoning is treated with chelation at high blood lead levels; prevention is key.",
      "Button batteries and magnets are emergencies requiring urgent removal.",
    ],
    assess: [
      "Substance, amount, time, and route of exposure",
      "Level of consciousness, vital signs, and respiratory status",
      "Symptoms specific to the toxin (vomiting, lethargy, seizures)",
      "Child's weight and home hazards",
    ],
    care: [
      "Stabilize airway, breathing, and circulation; give oxygen as needed.",
      "Contact Poison Control and follow instructions.",
      "Give activated charcoal only if ordered and the airway is protected.",
      "Bring the product container to the emergency department.",
      "Administer antidotes as ordered and monitor levels.",
      "Assess for neglect or abuse if the history is unclear.",
    ],
    labs: [
      "Acetaminophen level at 4 hours after ingestion plotted on a nomogram.",
      "Blood lead: CDC reference value is 3.5 mcg/dL; chelation is used at higher levels per provider.",
      "Iron levels and electrolytes for iron ingestion.",
    ],
    meds: [
      "Acetylcysteine (antidote for acetaminophen): monitor for allergic reactions.",
      "Deferoxamine (iron antidote): urine may turn vin rose.",
      "Naloxone reverses opioids: monitor for recurring respiratory depression.",
    ],
    teach: [
      "Store medicines, cleaners, and chemicals locked and out of reach; use child-resistant containers.",
      "Keep the Poison Control number posted; do not induce vomiting at home.",
      "Test older homes (built before 1978) for lead paint.",
    ],
    redFlags: [
      "Unresponsive, seizing, or breathing poorly after ingestion -> call 911 and start life support",
      "Suspected button battery or magnet ingestion -> emergency imaging and removal",
      "Intentional ingestion by an adolescent -> ensure safety and suicide assessment",
    ],
    priority: "Support airway and breathing and call Poison Control immediately; do not induce vomiting.",
  },

  "M04-B-056": {
    summary: "Pediatric shock is inadequate tissue perfusion, most often hypovolemic from dehydration or hemorrhage, but also septic, cardiogenic, or anaphylactic. Children compensate until sudden collapse, so hypotension is a late sign.",
    key: [
      "Compensated shock: tachycardia, delayed capillary refill, cool extremities, and normal blood pressure.",
      "Decompensated shock: hypotension, altered mental status, and weak pulses; may precede cardiac arrest.",
      "Hypovolemic shock is most common; treat with isotonic fluid bolus 20 mL/kg.",
      "Early recognition and treatment prevent organ failure.",
    ],
    assess: [
      "Tachycardia, tachypnea, and prolonged capillary refill over 2-3 seconds",
      "Cool, mottled, pale extremities and weak peripheral pulses",
      "Lethargy, irritability, or decreased responsiveness",
      "Decreased urine output (below 1 mL/kg/hr)",
    ],
    care: [
      "Assess airway, breathing, and circulation; give high-flow oxygen.",
      "Obtain IV or IO access and give 20 mL/kg isotonic fluid boluses and reassess after each.",
      "Treat the cause (control bleeding, antibiotics for sepsis, epinephrine for anaphylaxis).",
      "Monitor heart rate, blood pressure, perfusion, urine output, and glucose.",
      "Call rapid response and prepare for ICU care.",
    ],
    labs: [
      "Lactate above 2 mmol/L suggests poor perfusion (typical range 0.5-2 mmol/L).",
      "Blood glucose should be checked and corrected; monitor electrolytes and blood gas.",
    ],
    teach: [
      "Teach parents to seek care for lethargy, cool mottled skin, and decreased urine output.",
      "Teach prevention of dehydration and early treatment of illness.",
    ],
    redFlags: [
      "Hypotension, weak pulses, or unresponsiveness -> decompensated shock; start resuscitation and call for help",
      "Bradycardia in a critically ill child -> impending arrest; begin CPR per PALS",
    ],
    priority: "Recognize compensated shock by tachycardia and poor perfusion before hypotension, and start fluid resuscitation immediately.",
  },

  "M04-B-057": {
    summary: "Pediatric sepsis is a life-threatening dysregulated response to infection that can progress to shock and organ failure. Early recognition, cultures, fluids, and prompt antibiotics save lives.",
    key: [
      "Suspect sepsis with fever or hypothermia plus tachycardia, altered mental status, or poor perfusion.",
      "Neonates and infants may show only poor feeding, lethargy, temperature instability, or apnea.",
      "Obtain blood cultures and give broad-spectrum antibiotics within 1 hour of recognition; do not delay for cultures.",
      "Give isotonic fluid boluses (20 mL/kg) and reassess; vasopressors if fluid-refractory.",
    ],
    assess: [
      "Temperature instability, tachycardia, tachypnea, and mottled skin",
      "Prolonged capillary refill, lethargy, and irritability",
      "Petechial or purpuric rash (possible meningococcemia)",
      "Urine output, blood pressure, and mental status",
    ],
    care: [
      "Call rapid response and give oxygen; obtain IV or IO access.",
      "Draw cultures and lactate, then start antibiotics within 1 hour.",
      "Give fluid boluses of isotonic crystalloid and reassess after each.",
      "Monitor continuously: vital signs, perfusion, urine output, and glucose.",
      "Use isolation precautions as indicated (droplet for suspected meningococcus).",
    ],
    labs: [
      "Lactate above 2 mmol/L suggests hypoperfusion (typical range 0.5-2 mmol/L).",
      "WBC may be very high or low; elevated CRP or procalcitonin support infection.",
      "Blood, urine, and CSF cultures as ordered; monitor glucose and platelets.",
    ],
    meds: [
      "Broad-spectrum IV antibiotics: give promptly and check allergies and weight-based dose.",
      "Vasopressors (epinephrine, norepinephrine) for fluid-refractory shock; monitor via central access.",
    ],
    teach: [
      "Teach parents to seek urgent care for fever with lethargy, poor feeding, or rash.",
      "Keep immunizations up to date (Hib, pneumococcal, meningococcal).",
    ],
    redFlags: [
      "Fever with petechiae or purpura and ill appearance -> suspect meningococcemia; call rapid response, droplet precautions, antibiotics",
      "Hypotension, mottled skin, or unresponsiveness -> septic shock; start resuscitation immediately",
    ],
    priority: "Recognize sepsis early and give fluids and antibiotics within the first hour.",
  },

  "M04-B-058": {
    summary: "Pediatric respiratory distress is increased work of breathing that can progress rapidly to respiratory failure and arrest. Children have small airways and limited reserve, so early recognition is key.",
    key: [
      "Signs of distress: tachypnea, nasal flaring, retractions, grunting, head bobbing, and use of accessory muscles.",
      "Grunting is an infant's attempt to keep the airways open and signals significant distress.",
      "Cyanosis, bradycardia, and decreased level of consciousness are late and ominous signs.",
      "Respiratory failure is the most common cause of cardiac arrest in children.",
    ],
    assess: [
      "Respiratory rate, effort, retractions, and breath sounds (stridor, wheeze, crackles)",
      "Oxygen saturation, color, and level of consciousness",
      "Heart rate: tachycardia early, bradycardia late",
      "Ability to feed or speak; position of comfort",
    ],
    care: [
      "Call for help; open the airway and position for comfort (upright, sniffing position in infants).",
      "Give oxygen to maintain SpO2 at or above 92-94% and prepare for bag-valve-mask ventilation.",
      "Suction secretions and keep the child calm; keep NPO if severe.",
      "Give ordered treatments: albuterol, epinephrine, steroids, or IV access as needed.",
      "Monitor continuously and prepare for intubation if worsening.",
    ],
    meds: [
      "Albuterol for wheezing: monitor heart rate and tremor.",
      "Racemic epinephrine for stridor (croup): observe for rebound.",
      "Oxygen is the first-line medication in hypoxemia.",
    ],
    teach: [
      "Teach parents signs of breathing difficulty: fast breathing, retractions, grunting, blue lips.",
      "Avoid smoke exposure and keep vaccines current; know when to call 911.",
    ],
    redFlags: [
      "Cyanosis, bradycardia, or lethargy -> impending respiratory failure; call rapid response and start bag-valve-mask support",
      "Stridor with drooling and tripod position -> suspect epiglottitis; do not examine throat; call for airway help",
    ],
    priority: "Recognize increased work of breathing early, position for comfort, and give oxygen; bradycardia or lethargy signals impending arrest.",
  },

  "M05-A-001": {
    summary: "Female reproductive anatomy includes external genitalia, vagina, uterus, fallopian tubes, and ovaries, plus the bony pelvis. Knowing structures and pelvis types underpins pregnancy and labor care.",
    key: [
      "External structures (vulva): mons pubis, labia majora and minora, clitoris, vestibule, and Bartholin and Skene glands.",
      "Internal organs: vagina, cervix, uterus (fundus, body, isthmus), fallopian tubes, and ovaries.",
      "Fertilization usually occurs in the ampulla of the fallopian tube.",
      "Uterine layers: endometrium, myometrium, and perimetrium.",
      "Gynecoid pelvis is the most favorable for vaginal birth.",
    ],
    assess: [
      "Pelvic shape and measurements on prenatal exam (diagonal conjugate)",
      "Cervix color and consistency (Chadwick and Goodell signs in pregnancy)",
      "External genital exam for lesions, discharge, or abnormalities",
      "History of surgery, infection, or female genital cutting",
    ],
    care: [
      "Provide privacy and explain the exam; use warmed equipment.",
      "Use correct anatomic terms and encourage patient questions.",
      "Document findings clearly and screen for infection and cancer as recommended.",
      "Teach about anatomy during prenatal and contraception education.",
    ],
    teach: [
      "Explain the roles of the ovaries, tubes, uterus, and cervix in conception and birth.",
      "Teach about regular Pap and HPV screening per guidelines.",
      "Encourage hygiene practices and reporting of unusual discharge or pain.",
    ],
    redFlags: [
      "Severe unilateral pelvic pain in a woman who might be pregnant -> suspect ectopic pregnancy; notify provider immediately",
      "Heavy vaginal bleeding with dizziness -> assess vital signs and call provider",
    ],
    priority: "Know the structures and the gynecoid pelvis; severe pelvic pain with possible pregnancy suggests ectopic pregnancy.",
  },

  "M05-A-002": {
    summary: "The menstrual cycle is a monthly hormonal cycle preparing the uterus for pregnancy. Phases are regulated by estrogen, progesterone, FSH, and LH.",
    key: [
      "Average cycle is 28 days (normal range 21-35); menstrual flow lasts 3-7 days.",
      "Menstrual phase: shedding of the endometrium (day 1 is the first day of flow).",
      "Proliferative (follicular) phase: rising estrogen thickens the endometrium.",
      "Ovulation occurs around day 14 after an LH surge.",
      "Secretory (luteal) phase: progesterone prepares the endometrium for implantation; if no pregnancy, hormones fall and menses begins.",
    ],
    assess: [
      "Cycle length, regularity, flow, and duration",
      "Dysmenorrhea, heavy bleeding, or missed periods",
      "Premenstrual symptoms",
      "Date of last menstrual period (LMP)",
    ],
    care: [
      "Obtain an accurate menstrual history including LMP.",
      "Teach cycle tracking and hygiene.",
      "Offer NSAIDs and heat for dysmenorrhea per provider.",
      "Evaluate heavy bleeding, soaking a pad hourly, or missed periods and refer.",
    ],
    teach: [
      "Explain hormonal changes through the cycle in simple terms.",
      "Teach to track cycles with a calendar or app.",
      "Report very heavy bleeding, severe pain, or absence of periods.",
    ],
    redFlags: [
      "Soaking a pad every hour or dizziness with bleeding -> emergency evaluation",
      "Missed period with severe pain -> rule out pregnancy and ectopic pregnancy",
    ],
    priority: "Know the phases, with ovulation about day 14 of a 28-day cycle, and always record the LMP.",
  },

  "M05-A-003": {
    summary: "Ovulation is the release of a mature ovum from the ovary, triggered by an LH surge. Understanding it is the basis of fertility awareness and conception counseling.",
    key: [
      "LH surge occurs about 24-36 hours before ovulation.",
      "The ovum survives 12-24 hours; sperm can survive up to about 5 days in the reproductive tract.",
      "Fertile window is roughly the 5 days before ovulation and the day of ovulation.",
      "Signs: clear, slippery, stretchy cervical mucus (spinnbarkeit), mittelschmerz, and a rise in basal body temperature of about 0.5-1 F after ovulation.",
    ],
    assess: [
      "Cervical mucus changes",
      "Basal body temperature pattern",
      "One-sided mid-cycle pain (mittelschmerz) and slight spotting",
      "Ovulation test kit results (LH detection)",
    ],
    care: [
      "Teach women how to track ovulation using temperature, mucus, and LH test kits.",
      "Advise timing intercourse in the fertile window when trying to conceive.",
      "Refer to a provider if pregnancy is not achieved after 12 months (6 months if age 35 or older).",
      "Counsel that fertility awareness methods are less reliable for contraception.",
    ],
    labs: [
      "LH surge detected in urine signals ovulation within about 24-36 hours.",
      "Mid-luteal progesterone confirms ovulation (provider ordered).",
    ],
    teach: [
      "Take basal temperature at the same time each morning before rising.",
      "Intercourse every 1-2 days around the fertile window increases chance of conception.",
      "Basal temperature rises after ovulation has occurred, so it is a retrospective marker.",
    ],
    redFlags: [
      "Severe one-sided pain with fainting or bleeding -> suspect ovarian cyst rupture or ectopic pregnancy; urgent evaluation",
      "Absent periods and no ovulation signs -> refer for evaluation",
    ],
    priority: "Ovulation follows the LH surge; the fertile window is the days before and the day of ovulation, and a temperature rise confirms it afterward.",
  },

  "M05-A-004": {
    summary: "Fertilization is the union of sperm and ovum, forming a zygote with 46 chromosomes. It typically occurs in the ampulla of the fallopian tube within about 24 hours of ovulation.",
    key: [
      "Sperm undergo capacitation and the acrosomal reaction to penetrate the ovum.",
      "The zygote has 46 chromosomes: 23 from each parent.",
      "Sex is determined by the sperm: X or Y chromosome.",
      "The zygote divides to a morula and then a blastocyst while traveling to the uterus.",
      "Twins: dizygotic (two ova, fraternal) and monozygotic (one ovum splits, identical).",
    ],
    assess: [
      "Timing of intercourse relative to ovulation",
      "Early signs of pregnancy after missed menses",
      "Risk factors for infertility (age, STIs, irregular cycles)",
      "History of tubal disease, which raises ectopic pregnancy risk",
    ],
    care: [
      "Provide preconception counseling: folic acid, healthy lifestyle, and avoiding teratogens.",
      "Teach about the fertile window and timing.",
      "Offer emotional support and referral for infertility concerns.",
      "Confirm pregnancy with testing and begin prenatal care early.",
    ],
    teach: [
      "Take 400 mcg folic acid daily before conception and early pregnancy.",
      "Avoid alcohol, tobacco, and drugs when trying to conceive.",
      "Review medications with the provider before conception.",
    ],
    redFlags: [
      "Positive pregnancy test with severe unilateral pain or spotting -> suspect ectopic pregnancy; urgent evaluation",
      "Exposure to teratogens early in pregnancy -> notify provider",
    ],
    priority: "Fertilization occurs in the fallopian tube ampulla; counsel preconception folic acid and teratogen avoidance.",
  },

  "M05-A-005": {
    summary: "Implantation is the embedding of the blastocyst into the endometrium about 6-10 days after fertilization. The trophoblast then produces hCG, which maintains the pregnancy.",
    key: [
      "Occurs about 6-10 days after fertilization in the upper uterus.",
      "Trophoblast cells secrete hCG, which maintains the corpus luteum and progesterone production.",
      "Endometrium becomes the decidua during pregnancy.",
      "Implantation outside the uterus is an ectopic pregnancy, most often in the fallopian tube.",
    ],
    assess: [
      "Light implantation spotting around the time of expected menses",
      "Positive pregnancy test (hCG) after implantation",
      "Cramping or severe one-sided pain (concern for ectopic pregnancy)",
      "Nausea and breast tenderness as hCG rises",
    ],
    care: [
      "Differentiate light implantation spotting from heavy bleeding.",
      "Confirm pregnancy with urine or serum hCG.",
      "Teach early prenatal care and healthy habits.",
      "Evaluate any heavy bleeding or severe pain urgently.",
    ],
    labs: [
      "Serum hCG doubles roughly every 48-72 hours in early normal pregnancy (a slower rise raises concern).",
      "Urine pregnancy tests detect hCG; false negatives can occur if done too early.",
    ],
    teach: [
      "Light spotting at implantation can be normal; heavy bleeding or pain needs evaluation.",
      "Take a pregnancy test after a missed period for best accuracy.",
      "Begin prenatal vitamins with folic acid.",
    ],
    redFlags: [
      "Severe lower abdominal pain, shoulder pain, or dizziness -> possible ectopic rupture; emergency",
      "Heavy bleeding with clots in early pregnancy -> notify provider immediately",
    ],
    priority: "Implantation occurs 6-10 days after fertilization and triggers hCG; severe pain or heavy bleeding suggests ectopic pregnancy or miscarriage.",
  },

  "M05-A-006": {
    summary: "The placenta is a temporary organ that supplies oxygen and nutrients to the fetus and makes pregnancy hormones. The umbilical cord, membranes, and amniotic fluid support fetal growth.",
    key: [
      "Placenta produces hCG, estrogen, progesterone, and human placental lactogen; it takes over hormone production by about 10-12 weeks.",
      "Umbilical cord has two arteries (deoxygenated blood to the placenta) and one vein (oxygenated blood to the fetus).",
      "Amniotic fluid: about 800-1200 mL at term; protects the fetus and allows movement.",
      "Polyhydramnios (excess fluid) may indicate GI obstruction or maternal diabetes; oligohydramnios (low fluid) may indicate renal problems.",
      "Many drugs, alcohol, and some viruses cross the placenta.",
    ],
    assess: [
      "Placental location and function on ultrasound",
      "Amniotic fluid volume and fetal growth",
      "Umbilical cord vessels (two arteries, one vein) at birth",
      "Placenta inspection after delivery: complete, intact",
    ],
    care: [
      "Counsel avoidance of alcohol, tobacco, and unprescribed drugs.",
      "Monitor fetal status and amniotic fluid on ultrasound for high-risk pregnancies.",
      "After birth, inspect the placenta and cord for completeness and abnormalities.",
      "Report a single umbilical artery or missing placental tissue to the provider.",
    ],
    teach: [
      "Explain that the placenta supports the baby but does not block all harmful substances.",
      "Teach to avoid alcohol, tobacco, and drugs in pregnancy.",
      "Report bleeding, leaking fluid, or decreased fetal movement.",
    ],
    redFlags: [
      "Painless bright red vaginal bleeding in late pregnancy -> suspect placenta previa; do not perform a vaginal exam, call provider",
      "Painful bleeding with a rigid abdomen -> suspect abruption; emergency",
    ],
    priority: "The cord has two arteries and one vein; painless bleeding suggests previa and painful bleeding suggests abruption.",
  },

  "M05-A-007": {
    summary: "Fetal development proceeds through the pre-embryonic, embryonic, and fetal stages. Teratogen exposure is most harmful in the embryonic period when organs form.",
    key: [
      "Embryonic period (about weeks 3-8 after fertilization) is organogenesis and the time of greatest teratogen sensitivity.",
      "Neural tube closes by about 4 weeks after conception; folic acid reduces neural tube defects.",
      "Fetal movement (quickening) is felt around 16-20 weeks; lanugo appears by about 20 weeks.",
      "Surfactant production begins around 24 weeks and matures at about 34-36 weeks.",
      "Fetal circulation shunts: foramen ovale, ductus arteriosus, and ductus venosus.",
    ],
    assess: [
      "Gestational age and ultrasound dating",
      "Fetal heart rate and fetal movement",
      "Growth by fundal height and ultrasound",
      "Maternal exposure to teratogens, infection, and medications",
    ],
    care: [
      "Provide preconception and early prenatal counseling about teratogens.",
      "Monitor fetal growth and well-being at every prenatal visit.",
      "Teach fetal movement counting in the third trimester.",
      "Give antenatal corticosteroids as ordered when preterm birth is likely to promote lung maturity.",
    ],
    labs: [
      "Lecithin/sphingomyelin (L/S) ratio of 2:1 or greater indicates fetal lung maturity.",
      "Maternal serum screening and ultrasound for anomalies per protocol.",
    ],
    teach: [
      "Avoid alcohol, tobacco, drugs, and certain medications throughout pregnancy.",
      "Take prenatal vitamins with folic acid.",
      "Report decreased fetal movement.",
    ],
    redFlags: [
      "Decreased fetal movement in the third trimester -> perform kick counts and contact provider promptly",
      "Exposure to known teratogen in early pregnancy -> notify provider",
    ],
    priority: "Organs form in the embryonic period, the time of greatest teratogen risk, so counsel early; surfactant matures near 34-36 weeks.",
  },

  "M05-A-008": {
    summary: "Signs of pregnancy are grouped as presumptive, probable, and positive. Only positive signs confirm pregnancy with certainty.",
    key: [
      "Presumptive (subjective): amenorrhea, nausea and vomiting, breast tenderness, fatigue, urinary frequency, and quickening.",
      "Probable (objective): Chadwick sign (bluish cervix), Goodell sign (soft cervix), Hegar sign (soft isthmus), Braxton Hicks contractions, ballottement, positive pregnancy test, and enlarged abdomen.",
      "Positive (diagnostic): fetal heart tones by Doppler (about 10-12 weeks), fetal movement felt by the examiner, and ultrasound visualization of the fetus.",
      "A positive pregnancy test is only a probable sign because hCG can be elevated for other reasons.",
    ],
    assess: [
      "Missed period, nausea, breast changes, and urinary frequency",
      "Cervical and uterine changes on exam",
      "Fetal heart tones and ultrasound",
      "Pregnancy test results",
    ],
    care: [
      "Classify each finding as presumptive, probable, or positive.",
      "Confirm pregnancy using hCG testing and ultrasound.",
      "Start prenatal care early and review lifestyle and medication safety.",
      "Provide emotional support for planned and unplanned pregnancies.",
    ],
    teach: [
      "Explain that nausea and breast tenderness are common but not proof of pregnancy.",
      "Begin prenatal vitamins and avoid harmful substances.",
      "Schedule the first prenatal visit as soon as pregnancy is suspected.",
    ],
    redFlags: [
      "Positive test with severe abdominal pain or heavy bleeding -> urgent evaluation for ectopic pregnancy or miscarriage",
      "Severe persistent vomiting with weight loss -> possible hyperemesis gravidarum; notify provider",
    ],
    priority: "Only fetal heart tones, fetal movement felt by the examiner, and ultrasound visualization are positive signs of pregnancy.",
  },

  "M05-A-009": {
    summary: "Pregnancy is divided into three trimesters, each with characteristic maternal changes and fetal milestones. Nurses tailor teaching and assessment to the trimester.",
    key: [
      "First trimester (up to about 14 weeks): nausea, fatigue, breast tenderness, urinary frequency, and organ formation.",
      "Second trimester (about 14-27 weeks): usually the most comfortable; quickening and visible growth.",
      "Third trimester (about 28 weeks to birth): backache, edema, Braxton Hicks, and growth and lung maturation.",
      "Maternal blood volume increases about 30-50%, causing physiologic anemia of pregnancy.",
    ],
    assess: [
      "Weight gain, blood pressure, and urine protein and glucose at each visit",
      "Fetal heart rate and fundal height",
      "Common discomforts and danger signs",
      "Emotional adaptation and support systems",
    ],
    care: [
      "First trimester: manage nausea with small frequent meals and dry crackers, and begin prenatal care.",
      "Second trimester: screen for gestational diabetes at 24-28 weeks and review fetal movement.",
      "Third trimester: teach labor signs, kick counts, and birth preparation.",
      "Teach about comfort measures, rest, and exercise.",
    ],
    teach: [
      "Report vaginal bleeding, leaking fluid, severe headache, visual changes, and decreased fetal movement.",
      "Lie on the left side to improve placental perfusion in late pregnancy.",
      "Attend all prenatal visits and childbirth classes.",
    ],
    redFlags: [
      "Severe headache, visual changes, and epigastric pain -> possible preeclampsia; notify provider",
      "Regular contractions before 37 weeks -> possible preterm labor; contact provider immediately",
    ],
    priority: "Tailor teaching to the trimester and teach danger signs, especially bleeding, preeclampsia signs, and decreased fetal movement.",
  },

  "M05-A-010": {
    summary: "Prenatal assessment includes a thorough history, physical exam, and routine labs to identify risk early. Visit frequency follows a standard schedule.",
    key: [
      "Visits: every 4 weeks until 28 weeks, every 2 weeks from 28-36 weeks, then weekly until birth.",
      "Initial labs: CBC, blood type and Rh, antibody screen, rubella, hepatitis B, HIV, syphilis, urine culture, and chlamydia/gonorrhea.",
      "Glucose screening at 24-28 weeks; GBS culture at 36-37 weeks.",
      "Rh-negative women receive Rh immune globulin at about 28 weeks and within 72 hours after birth of an Rh-positive infant.",
      "Tdap at 27-36 weeks of each pregnancy and seasonal influenza vaccine.",
    ],
    assess: [
      "Blood pressure, weight, urine protein and glucose, fundal height, and fetal heart rate at each visit",
      "Edema, headache, vision changes, and danger signs",
      "Psychosocial status, safety, and substance use",
      "Gestational age and EDD",
    ],
    care: [
      "Take a complete obstetric, medical, and family history.",
      "Obtain baseline weight, BP, and labs, and update at each visit.",
      "Screen for gestational diabetes, anemia, and infections on schedule.",
      "Screen for intimate partner violence and depression.",
      "Provide individualized education and answer questions.",
    ],
    labs: [
      "One-hour glucose challenge test: abnormal if above about 130-140 mg/dL (varies by facility); follow with a 3-hour test.",
      "Hemoglobin below 11 g/dL in the first or third trimester suggests anemia (typical threshold).",
      "GBS culture at 36 0/7 to 37 6/7 weeks; positive result means IV antibiotics in labor.",
    ],
    teach: [
      "Report bleeding, leaking fluid, severe headache, vision changes, or decreased fetal movement.",
      "Keep all prenatal appointments and complete lab testing.",
      "Review vaccines recommended in pregnancy.",
    ],
    redFlags: [
      "Blood pressure at or above 140/90 mm Hg with proteinuria -> possible preeclampsia; notify provider",
      "Vaginal bleeding or loss of fluid -> urgent evaluation",
    ],
    priority: "Follow the visit schedule, screen for preeclampsia and diabetes, and give Rh immune globulin to Rh-negative women at 28 weeks and after birth if indicated.",
  },

  "M05-A-011": {
    summary: "Prenatal nutrition supports fetal growth and maternal health through added calories, protein, and key nutrients. Weight gain goals depend on pre-pregnancy BMI.",
    key: [
      "Extra calories: about 340 kcal/day in the second trimester and about 450 kcal/day in the third; none needed in the first.",
      "Folic acid 400 mcg daily; iron about 27 mg/day; calcium 1000 mg/day; protein about 71 g/day.",
      "Recommended weight gain: normal BMI 25-35 lb; underweight 28-40 lb; overweight 15-25 lb; obese 11-20 lb.",
      "Avoid raw or undercooked meat, unpasteurized dairy, high-mercury fish, and alcohol.",
      "Limit caffeine to less than 200 mg/day.",
    ],
    assess: [
      "Pre-pregnancy BMI and weight gain pattern",
      "Dietary intake, food aversions, and pica",
      "Hemoglobin and signs of anemia",
      "Nausea, vomiting, and ability to eat",
    ],
    care: [
      "Provide individualized dietary counseling and referral to a dietitian.",
      "Encourage small frequent meals for nausea and heartburn.",
      "Recommend prenatal vitamins and iron supplements with vitamin C, away from calcium or tea.",
      "Teach safe food handling to prevent listeriosis and toxoplasmosis.",
      "Monitor weight gain at each visit.",
    ],
    labs: [
      "Hemoglobin below 11 g/dL (first and third trimesters) suggests anemia (typical threshold).",
      "Fasting or random glucose per screening schedule for gestational diabetes.",
    ],
    teach: [
      "Avoid shark, swordfish, king mackerel, and tilefish because of mercury.",
      "Heat deli meats until steaming and avoid soft unpasteurized cheeses.",
      "Take prenatal vitamins daily and drink plenty of fluids.",
      "Avoid alcohol completely; no safe level in pregnancy.",
    ],
    redFlags: [
      "Persistent vomiting with weight loss or dehydration -> notify provider; possible hyperemesis gravidarum",
      "Craving non-food items (pica) such as clay or ice -> assess for iron deficiency",
      "Rapid weight gain with swelling -> assess blood pressure for preeclampsia",
    ],
    priority: "Folic acid before and during early pregnancy prevents neural tube defects; avoid alcohol, raw foods, and high-mercury fish.",
  },

  "M05-A-012": {
    summary: "Prenatal education prepares expectant parents for pregnancy, labor, birth, and newborn care. It focuses on healthy habits, danger signs, and informed decisions.",
    key: [
      "Teach warning signs that require immediate care.",
      "Cover nutrition, exercise, rest, travel, and avoidance of teratogens.",
      "Childbirth preparation methods (Lamaze, Bradley) teach breathing, relaxation, and coping.",
      "Fetal movement counting from about 28 weeks (for example, 10 movements in 2 hours).",
      "Prepare for breastfeeding, infant safety, and postpartum changes.",
    ],
    assess: [
      "Learning needs, health literacy, and cultural beliefs",
      "Support system and birth plan preferences",
      "Understanding of danger signs",
      "Readiness for labor and newborn care",
    ],
    care: [
      "Use teach-back to confirm understanding.",
      "Encourage attendance at childbirth and breastfeeding classes.",
      "Review signs of labor and when to go to the hospital.",
      "Discuss birth plan, pain management options, and infant car seat use.",
      "Address anxiety and provide referrals for depression or violence.",
    ],
    teach: [
      "Report vaginal bleeding, leaking fluid, severe headache, vision changes, epigastric pain, fever, or decreased fetal movement.",
      "Return for regular contractions before 37 weeks, which may be preterm labor.",
      "Moderate exercise like walking is encouraged; avoid hot tubs and contact sports.",
      "Wear seat belts with the lap belt below the abdomen.",
    ],
    redFlags: [
      "Decreased fetal movement -> count kicks and call the provider promptly",
      "Gush of fluid or regular painful contractions before 37 weeks -> go to the hospital",
      "Severe headache with visual changes -> notify provider immediately",
    ],
    priority: "Teach danger signs and when to call; reinforce with teach-back so patients can act on them.",
  },

  "M05-A-013": {
    summary: "A high-risk pregnancy involves maternal or fetal conditions that raise the chance of complications. These patients need closer surveillance and early intervention.",
    key: [
      "Maternal risks: diabetes, chronic hypertension, cardiac or renal disease, age under 17 or 35 and over, obesity, and substance use.",
      "Obstetric risks: multiple gestation, prior preterm birth, preeclampsia, placenta previa, and Rh isoimmunization.",
      "Fetal surveillance tools: nonstress test (NST), biophysical profile, Doppler flow studies, and kick counts.",
      "Management is individualized and often involves a perinatal specialist.",
    ],
    assess: [
      "Obstetric and medical history for risk factors",
      "Blood pressure, weight, urine protein, and glucose",
      "Fetal growth, amniotic fluid, and fetal heart rate",
      "Psychosocial stressors, access to care, and adherence",
    ],
    care: [
      "Increase visit frequency and monitoring per provider.",
      "Teach and review fetal movement counting and danger signs.",
      "Coordinate care with specialists and educate about the condition.",
      "Provide emotional support; anxiety is common.",
      "Prepare for possible early delivery and neonatal intensive care.",
    ],
    labs: [
      "A reactive NST: two accelerations of at least 15 bpm for 15 seconds within 20 minutes (at 32 weeks or later).",
      "Biophysical profile scores 8-10 are reassuring; scores of 4 or less need immediate action.",
    ],
    teach: [
      "Take medications as prescribed and keep all appointments.",
      "Report decreased fetal movement, bleeding, or contractions at once.",
      "Rest in the left lateral position as advised.",
    ],
    redFlags: [
      "Decreased fetal movement or nonreactive NST -> notify provider; further evaluation needed",
      "Severe hypertension, headache, or vision changes -> possible preeclampsia; emergency",
      "Preterm contractions or bleeding -> urgent evaluation",
    ],
    priority: "Identify risk factors early, increase surveillance, and teach reporting of decreased fetal movement and danger signs.",
  },

  "M05-A-014": {
    summary: "GTPAL is a shorthand for a woman's obstetric history. Nurses must count each element correctly, with the current pregnancy counted in gravida.",
    key: [
      "G = gravida: total number of pregnancies, including the current one and regardless of outcome.",
      "T = term births (37 weeks or later); P = preterm births (20 to before 37 weeks).",
      "A = abortions (spontaneous or induced) before 20 weeks; L = number of living children.",
      "Example: current pregnancy, one term birth, one preterm birth, one miscarriage, two living children = G4 T1 P1 A1 L2.",
      "Twins count as one pregnancy and one birth; multiples count as separate living children.",
    ],
    assess: [
      "Number of prior pregnancies and their outcomes",
      "Gestational age of each delivery",
      "Prior pregnancy losses and complications",
      "Number of children currently living",
    ],
    care: [
      "Obtain a complete obstetric history and record it accurately.",
      "Count the current pregnancy as gravida but do not include it in para.",
      "Ask about complications in prior pregnancies, as they raise current risk.",
      "Document in the chart using the standard GTPAL format.",
    ],
    teach: [
      "Explain why obstetric history helps predict risk.",
      "Count gravida by pregnancies, not babies: twins are one pregnancy.",
      "Para refers to births at 20 weeks or beyond, whether living or stillborn.",
    ],
    redFlags: [
      "History of preterm birth or recurrent loss -> notify provider; may need extra surveillance",
      "Miscounting the current pregnancy or twin births -> recheck the definitions",
    ],
    priority: "Gravida includes the current pregnancy; twins count as one pregnancy and one birth, and term is 37 weeks or more.",
  },

  "M05-A-015": {
    summary: "The estimated date of delivery (EDD) predicts the due date and is used to guide prenatal care. It is calculated from the last menstrual period and refined by early ultrasound.",
    key: [
      "A full-term pregnancy is about 40 weeks (280 days) from the first day of the LMP.",
      "Early ultrasound is the most accurate dating tool and may override the LMP date if the difference is large.",
      "Term is 37 0/7 to 41 6/7 weeks: early term 37-38, full term 39, late term 41, postterm 42 and beyond.",
      "Only a small percentage of women deliver on the EDD.",
    ],
    assess: [
      "Reliable first day of the LMP and cycle regularity",
      "Early ultrasound measurements (crown-rump length)",
      "Fundal height and quickening timing",
      "Hormonal contraceptive use or irregular cycles that affect dating",
    ],
    care: [
      "Ask for the first day of the last normal menstrual period.",
      "Calculate the EDD using Naegele rule and confirm with ultrasound.",
      "Plan screening tests based on gestational age.",
      "Explain that the EDD is an estimate.",
    ],
    teach: [
      "Explain that most babies are born within 2 weeks of the EDD.",
      "Report signs of labor, decreased movement, or fluid leakage as pregnancy advances.",
      "Keep appointments for postterm monitoring if needed.",
    ],
    redFlags: [
      "Uncertain dates with signs of preterm labor -> ultrasound dating and prompt evaluation",
      "Pregnancy past 41 weeks -> expect increased fetal monitoring and possible induction",
    ],
    priority: "Use the first day of the LMP and confirm with early ultrasound; the EDD is an estimate, not an exact date.",
  },

  "M05-A-016": {
    summary: "Naegele's rule is a quick method to estimate the due date from the first day of the last menstrual period. It assumes a regular 28-day cycle.",
    key: [
      "Rule: take the first day of the LMP, subtract 3 months, add 7 days, and adjust the year (add 1 year).",
      "Example: LMP May 12 -> subtract 3 months = February 12, add 7 days = February 19 of the next year.",
      "Equivalent shortcut: add 9 months and 7 days to the LMP.",
      "Less accurate with irregular cycles, recent contraceptive use, or uncertain LMP.",
    ],
    assess: [
      "Exact first day of the last normal menstrual period",
      "Regularity and length of cycles",
      "Recent hormonal contraceptive use or breastfeeding",
      "Early ultrasound results for confirmation",
    ],
    care: [
      "Ask for the first day of the LMP, not the last day.",
      "Apply the rule carefully and double-check the arithmetic.",
      "Confirm the date with ultrasound when the LMP is uncertain.",
      "Document the EDD and gestational age.",
    ],
    teach: [
      "Subtract 3 months, add 7 days, then move forward one year.",
      "Use the first day of the LMP, not ovulation or intercourse date.",
      "The rule assumes a 28-day cycle; adjust for cycle length when told.",
    ],
    redFlags: [
      "Irregular cycles or unknown LMP -> do not rely on Naegele's rule alone; ultrasound dating is needed",
      "Arithmetic errors in month or year -> recalculate before documenting",
    ],
    priority: "Naegele's rule: first day of LMP, minus 3 months, plus 7 days, plus 1 year.",
  },

  "M05-A-017": {
    summary: "Fundal height is the distance in centimeters from the pubic symphysis to the top of the uterine fundus. Between 20 and 34 weeks it roughly equals the gestational age in weeks.",
    key: [
      "Between 20 and 34 weeks, fundal height in cm is about equal to weeks of gestation (plus or minus 2 cm).",
      "The fundus is at the pubic symphysis at about 12 weeks, at the umbilicus at about 20 weeks, and near the xiphoid at about 36 weeks.",
      "A measurement much smaller or larger than expected needs evaluation.",
      "Fundal height drops slightly when the fetus descends into the pelvis (lightening) at about 38-40 weeks.",
    ],
    assess: [
      "Fundal height measured with a tape from the symphysis pubis to the top of the fundus",
      "Gestational age for comparison",
      "Fetal growth patterns across visits",
      "Maternal bladder status and position",
    ],
    care: [
      "Have the woman empty her bladder and lie supine with the knees slightly flexed.",
      "Measure from the top of the symphysis pubis over the abdomen to the fundus using a nonelastic tape.",
      "Use the same technique at each visit and document in centimeters.",
      "Report a difference of more than 2 cm from gestational age for further evaluation.",
    ],
    teach: [
      "Explain that measurements track growth of the baby.",
      "Attend all visits so growth can be monitored.",
      "Report decreased fetal movement or rapid abdominal growth.",
    ],
    redFlags: [
      "Fundal height larger than expected -> possible multiple gestation, polyhydramnios, macrosomia, or molar pregnancy; notify provider",
      "Fundal height smaller than expected -> possible growth restriction or oligohydramnios; notify provider",
    ],
    priority: "From 20-34 weeks, fundal height in cm should approximate gestational weeks (plus or minus 2); report larger or smaller discrepancies.",
  },

  "M05-A-018": {
    summary: "Fetal heart rate (FHR) assessment evaluates fetal oxygenation using auscultation or electronic monitoring. Nurses must interpret baseline, variability, and decelerations and act on abnormal patterns.",
    key: [
      "Normal baseline FHR is 110-160 beats per minute; moderate variability (6-25 bpm) indicates adequate oxygenation.",
      "Early decelerations (head compression) are benign; variable decelerations (cord compression) look like V or W shapes.",
      "Late decelerations (uteroplacental insufficiency) begin after the contraction peak and are a concerning sign.",
      "Category I is normal, Category II is indeterminate, and Category III is abnormal and needs immediate intervention.",
      "Fetal heart tones are heard by Doppler at about 10-12 weeks.",
    ],
    assess: [
      "Baseline rate, variability, accelerations, and decelerations",
      "Relationship of decelerations to contractions",
      "Contraction frequency, duration, and uterine resting tone",
      "Maternal pulse (to distinguish from FHR) and blood pressure",
    ],
    care: [
      "For late decelerations: turn the woman to her left side, give IV fluids, give oxygen at 10 L/min by face mask, and stop oxytocin.",
      "For variable decelerations: change position and consider amnioinfusion per provider.",
      "Notify the provider for any Category II or III pattern.",
      "Auscultate low-risk women in active labor every 30 minutes and every 15 minutes in the second stage.",
      "Count the FHR for a full 60 seconds if auscultating and compare to the maternal pulse.",
    ],
    labs: [
      "A reactive nonstress test has at least two accelerations of 15 bpm lasting 15 seconds within 20 minutes at 32 weeks or later.",
    ],
    teach: [
      "Explain monitoring and the reason for position changes.",
      "Teach kick counts in the third trimester.",
      "Explain when to call: decreased fetal movement or leaking fluid.",
    ],
    redFlags: [
      "Late decelerations, absent variability, or bradycardia (below 110 bpm) -> reposition left, oxygen, stop oxytocin, IV fluids, notify provider",
      "Prolapsed cord -> position knees-chest, elevate the presenting part, and call for emergency cesarean birth",
    ],
    priority: "For late decelerations or nonreassuring patterns, turn the mother to her left side, give oxygen, increase IV fluids, stop oxytocin, and notify the provider.",
  },
};
