/**
 * Original starter practice content for examination modules that previously had little or
 * no seeded content: nursing school, the preclinical and clinical qbanks, pharmacy
 * jurisprudence (UMPJE/MPJE/CPJE), COMLEX Level 2, UKMLA, PLAB, ABIM, ABFM, and the
 * admission and professional certification exams (MCAT, SAT, ACT, GRE, GMAT, AP, CPA,
 * CFA, CMA, LSAT, MBE).
 *
 * Every item is written from scratch for this app; none are copied from commercial question
 * banks, official sample items or copyrighted preparation material. Taxonomy names follow the
 * exam outlines in lib/seed/catalog.ts so the importer can resolve or create them.
 */
import type { SeedQuestion } from "@/lib/questions/types";
import type { SeedMaterial, SeedFlashcard } from "../materials";

type Diff = "easy" | "moderate" | "difficult";
/** [option text, explanation] — array position determines the option id: a, b, c, d, e. */
type O = [string, string];
const IDS = ["a", "b", "c", "d", "e"];

type Item = {
  /** Exam section, subject or client-needs category the item is filed under. */
  category: string;
  /** Secondary discipline for exams that filter by subject as well as section. */
  subject?: string;
  topic: string;
  subtopic?: string;
  difficulty: Diff;
  stem: string;
  options: O[];
  /** Zero-based index of the correct option. */
  correct: number;
  rationale: string;
  tags: string[];
  strategy: string;
  takeaway: string;
};

/** Builds a single-best-answer question with a full teaching explanation. */
const mk = (exam: string) => (o: Item): SeedQuestion => ({
  exam,
  category: o.category,
  subject: o.subject,
  topic: o.topic,
  subtopic: o.subtopic,
  type: "mcq",
  difficulty: o.difficulty,
  stem: o.stem,
  content: { options: o.options.map(([text], i) => ({ id: IDS[i], text })) },
  answer: { correct: IDS[o.correct] },
  rationale: o.rationale,
  optionExplanations: Object.fromEntries(o.options.map(([, explanation], i) => [IDS[i], explanation])),
  extras: { whyCorrect: o.options[o.correct][1], strategy: o.strategy, keyTakeaway: o.takeaway },
  tags: o.tags,
});

const note =
  (exam: string) =>
  (
    category: string,
    topic: string,
    title: string,
    summary: string,
    durationMinutes: number,
    body: string,
    kind: "notes" | "guide" = "notes",
  ): SeedMaterial => ({
    exam,
    category,
    topic,
    kind,
    title,
    summary,
    body: body.trim() + "\n",
    durationMinutes,
  });

const fc =
  (exam: string) =>
  (category: string, topic: string, front: string, back: string): SeedFlashcard => ({ exam, category, topic, front, back });

/* ================================================================== */
/* 1. NURSING SCHOOL                                                   */
/* ================================================================== */
const ns = mk("nursing-school");
const NS_Q: SeedQuestion[] = [
  ns({
    category: "Fundamentals of Nursing",
    topic: "Nursing process and care plans",
    subtopic: "Measurable outcomes",
    difficulty: "easy",
    stem: "A nurse is revising the plan of care for a client admitted with dehydration. Which statement is the best-written expected outcome?",
    options: [
      ["Client will be adequately hydrated.", "Vague terms such as adequately cannot be measured or evaluated."],
      ["Client will drink 2,400 mL of oral fluids by the end of the shift.", "It is client-centred, measurable and has a clear time frame."],
      ["Nurse will administer 0.9% sodium chloride as ordered.", "This is a nursing intervention, not a client outcome."],
      ["Client will not develop any complications.", "It is neither measurable nor realistic, and it lacks a time frame."],
    ],
    correct: 1,
    rationale: "An expected outcome states a measurable, client-centred behaviour or status with a target and a time frame. Drinking a specified volume by the end of the shift meets those criteria. Nursing actions belong in the intervention column, and words such as adequately or no complications cannot be evaluated objectively.",
    tags: ["nursing process", "care planning"],
    strategy: "Reject outcomes that name a nursing action or lack a number and a deadline.",
    takeaway: "A good outcome = client + measurable verb + target + time frame.",
  }),
  ns({
    category: "Pharmacology",
    topic: "Endocrine and diabetes drugs",
    subtopic: "Hypoglycemia",
    difficulty: "moderate",
    stem: "A client with type 1 diabetes has a capillary glucose of 58 mg/dL. The client is diaphoretic and tremulous but alert and able to swallow. What should the nurse do first?",
    options: [
      ["Give 15 g of a fast-acting carbohydrate and recheck the glucose in 15 minutes.", "This follows the rule of 15 for a conscious client who can swallow."],
      ["Administer the scheduled dose of insulin glargine.", "Giving insulin at this glucose could cause severe neuroglycopenia."],
      ["Start an intravenous infusion of 5% dextrose at 100 mL/hr.", "Oral carbohydrate is faster and appropriate for an alert client."],
      ["Notify the provider and wait for further orders.", "Treatment should not be delayed for a symptomatic low glucose."],
    ],
    correct: 0,
    rationale: "Symptomatic hypoglycaemia in an alert client who can swallow is treated with 15 g of fast-acting carbohydrate, followed by a glucose recheck in 15 minutes and a protein-containing snack if the next meal is more than about an hour away. Intravenous dextrose or glucagon is reserved for clients who cannot swallow or are unresponsive. Insulin is never given to treat hypoglycaemia.",
    tags: ["insulin", "hypoglycemia", "safety"],
    strategy: "Treat the low first; oral carbohydrate is first-line whenever the client can swallow safely.",
    takeaway: "Rule of 15: 15 g carbohydrate, recheck in 15 minutes, repeat if still low.",
  }),
  ns({
    category: "Pharmacology",
    topic: "Medication safety and error prevention",
    subtopic: "Intravenous potassium",
    difficulty: "moderate",
    stem: "A nurse is preparing to give 40 mEq of potassium chloride intravenously to a client with hypokalaemia. Which action is essential?",
    options: [
      ["Give the undiluted dose by slow intravenous push.", "Undiluted potassium by push can cause fatal cardiac arrest."],
      ["Infuse the dose as rapidly as tolerated to correct the deficit.", "Rapid infusion can cause hyperkalaemia and dysrhythmias."],
      ["Dilute the dose in a compatible fluid and infuse it with an infusion pump.", "Dilution and a controlled rate are required for this high-alert drug."],
      ["Hold the dose until the client has a bowel movement.", "Bowel function is not a prerequisite for replacing a low potassium level."],
    ],
    correct: 2,
    rationale: "Potassium chloride is a high-alert medication and must never be given by intravenous push. It is diluted in a compatible fluid, infused at a controlled rate with a pump, and given only when renal function and urine output are adequate. The nurse also verifies the concentration and rate limits in policy and monitors the cardiac rhythm and repeat potassium levels.",
    tags: ["high-alert medication", "electrolytes", "safety"],
    strategy: "Never push potassium, never give it undiluted and never give it faster than policy allows.",
    takeaway: "IV potassium: dilute, pump, verify urine output, monitor the rhythm.",
  }),
  ns({
    category: "Medical-Surgical Nursing I",
    topic: "Perioperative care and anesthesia",
    subtopic: "Postoperative haemorrhage",
    difficulty: "moderate",
    stem: "A client is 36 hours after an open abdominal procedure. Which finding should the nurse report to the surgeon immediately?",
    options: [
      ["Temperature 37.9 C (100.2 F)", "A low-grade fever in the first 48 hours is common and usually related to atelectasis."],
      ["Serosanguineous drainage on the incision dressing", "Small amounts of serosanguineous drainage are expected."],
      ["Pain rated 4/10 that improves after the prescribed analgesic", "Expected postoperative pain that responds to treatment is not the priority."],
      ["Blood pressure 84/52 mm Hg with a heart rate of 124/min", "Hypotension with compensatory tachycardia suggests hypovolaemia or haemorrhage."],
    ],
    correct: 3,
    rationale: "Hypotension with tachycardia after abdominal surgery suggests bleeding, dehydration or sepsis and requires immediate assessment and notification. The nurse checks the dressing, drains, abdomen and urine output, starts or increases isotonic fluid per protocol, and keeps the client supine. Expected postoperative discomfort and low-grade early fever do not take priority over haemodynamic instability.",
    tags: ["postoperative", "hemorrhage", "deterioration"],
    strategy: "In the postoperative period, treat vital-sign instability as bleeding until proven otherwise.",
    takeaway: "Postoperative hypotension plus tachycardia = assess for haemorrhage and escalate.",
  }),
  ns({
    category: "Medical-Surgical Nursing I",
    topic: "Cardiovascular disorders",
    subtopic: "Heart failure self-management",
    difficulty: "moderate",
    stem: "A client with heart failure with reduced ejection fraction is being discharged. Which statement indicates that teaching about self-management was effective?",
    options: [
      ["I will take ibuprofen for my arthritis pain.", "NSAIDs cause sodium and water retention and can precipitate heart failure."],
      ["I will stop my beta blocker once my breathing improves.", "Beta blockers reduce mortality and must not be stopped abruptly."],
      ["I will use a salt substitute instead of table salt.", "Many salt substitutes are potassium chloride, which is dangerous with heart failure medications."],
      ["I will weigh myself every morning and call if I gain 3 pounds in a day.", "Daily weights detect fluid retention early, before symptoms worsen."],
    ],
    correct: 3,
    rationale: "Daily weighing at the same time, on the same scale, is the most sensitive home indicator of fluid retention. Clients are typically told to report a gain of 2-3 lb in a day or 5 lb in a week. Teaching should also cover sodium restriction, medication adherence, avoid NSAIDs and stopping beta blockers, and recognising worsening dyspnoea or oedema.",
    tags: ["heart failure", "education", "safety"],
    strategy: "Choose the option that reflects an early, objective warning sign the client can act on.",
    takeaway: "Daily weights plus a weight-gain threshold are core heart failure teaching.",
  }),
  ns({
    category: "Maternal-Newborn Nursing",
    topic: "Obstetric emergencies",
    subtopic: "Magnesium sulfate toxicity",
    difficulty: "moderate",
    stem: "A client receiving a magnesium sulfate infusion for preeclampsia has absent deep tendon reflexes and a respiratory rate of 10 breaths/min. What is the nurse's first action?",
    options: [
      ["Increase the infusion rate to control her blood pressure.", "Magnesium sulfate treats seizures; increasing it worsens toxicity."],
      ["Stop the infusion and prepare calcium gluconate.", "These findings indicate magnesium toxicity, which requires stopping the drug and giving the antidote."],
      ["Administer hydralazine as prescribed.", "Hydralazine lowers blood pressure but does not reverse magnesium toxicity."],
      ["Reassess the reflexes in 30 minutes.", "Waiting risks respiratory depression and cardiac arrest."],
    ],
    correct: 1,
    rationale: "The earliest sign of magnesium toxicity is loss of deep tendon reflexes, followed by respiratory depression and then cardiac arrest. The nurse stops the infusion, supports airway and breathing, notifies the provider and gives calcium gluconate, the antidote. Magnesium is renally cleared, so urine output below 30 mL/hr also increases toxicity risk.",
    tags: ["preeclampsia", "magnesium", "obstetric emergency"],
    strategy: "For a high-alert infusion, stop the drug first when toxicity signs appear, then give the antidote.",
    takeaway: "Magnesium toxicity: reflexes, then respirations, then heart. Antidote = calcium gluconate.",
  }),
  ns({
    category: "Pediatric Nursing",
    topic: "Pediatric assessment and vital signs",
    subtopic: "Dehydration",
    difficulty: "moderate",
    stem: "A 10-month-old has had vomiting and diarrhoea for 3 days. The infant is lethargic, has a sunken anterior fontanelle, no tears when crying and no urine output for 10 hours. What is the nurse's best interpretation?",
    options: [
      ["Mild dehydration that can be managed with oral rehydration at home", "These are not mild findings and oral rehydration is unlikely to succeed in a lethargic child."],
      ["Severe dehydration requiring intravenous fluid resuscitation", "Lethargy, sunken fontanelle, absent tears and oliguria indicate severe dehydration."],
      ["Overhydration requiring fluid restriction", "The history and findings point to volume depletion, not excess."],
      ["Expected findings that need no intervention", "These are red flags for shock and require immediate treatment."],
    ],
    correct: 1,
    rationale: "Severe dehydration in an infant is suggested by lethargy, a sunken fontanelle, absent tears, dry mucous membranes, prolonged capillary refill and markedly reduced urine output. Treatment is an isotonic crystalloid bolus (commonly 20 mL/kg) with reassessment, followed by deficit and maintenance fluids. The nurse monitors glucose, electrolytes, weight and urine output and watches for shock.",
    tags: ["dehydration", "pediatric assessment", "shock"],
    strategy: "Count the red flags; lethargy plus oliguria plus a sunken fontanelle excludes mild disease.",
    takeaway: "Severe paediatric dehydration needs IV isotonic fluid, not a trial of oral rehydration.",
  }),
  ns({
    category: "Mental Health Nursing",
    topic: "Schizophrenia spectrum disorders",
    subtopic: "Command hallucinations",
    difficulty: "moderate",
    stem: "A client with schizophrenia says, \"The voices are telling me to hurt the other clients.\" What is the nurse's priority action?",
    options: [
      ["Tell the client that the voices are not real and leave the room.", "Challenging the hallucination and withdrawing does not address the safety risk."],
      ["Ask the client to join the unit group activity.", "Group activity does not assess or manage an immediate risk of violence."],
      ["Stay with the client and ask directly whether they intend to act on the voices.", "Direct assessment of intent and staying with the client addresses immediate safety."],
      ["Document the statement and reassess at the end of the shift.", "Documentation alone delays an urgent safety intervention."],
    ],
    correct: 2,
    rationale: "Command hallucinations are a psychiatric emergency because the client may act on them. The nurse stays with the client, asks directly about intent and plan, removes the client from other clients if needed, and notifies the treatment team for one-to-one observation and medication adjustment. Presenting reality can be used calmly, but safety assessment comes first.",
    tags: ["psychosis", "safety", "hallucinations"],
    strategy: "When a client voices intent to harm, ask directly about intent and stay with them.",
    takeaway: "Command hallucinations: assess intent, maintain observation, escalate.",
  }),
  ns({
    category: "Leadership and Management in Nursing",
    topic: "Delegation and supervision",
    subtopic: "Unlicensed assistive personnel",
    difficulty: "moderate",
    stem: "A nurse is assigning care for four clients. Which task is appropriate to delegate to unlicensed assistive personnel (UAP)?",
    options: [
      ["Reinforcing discharge teaching about a new colostomy pouch", "Teaching, even reinforcement of initial teaching, requires a licensed nurse."],
      ["Obtaining vital signs for a stable client who is 2 days after hip replacement", "Vital signs on a stable client with a predictable outcome is a routine UAP task."],
      ["Assessing a client who has become acutely confused", "Assessment of a changing or unstable client stays with the nurse."],
      ["Deciding whether a PRN opioid should be given for pain", "Decisions requiring clinical judgement cannot be delegated."],
    ],
    correct: 1,
    rationale: "Delegation to UAP is limited to routine, standardised tasks with a predictable outcome for stable clients, such as vital signs, hygiene, ambulation and intake and output. Assessment, teaching, evaluation and any decision that requires nursing judgement remain with the registered nurse. The nurse also gives clear parameters for what to report back.",
    tags: ["delegation", "scope of practice"],
    strategy: "Eliminate options containing assess, teach, evaluate or decide.",
    takeaway: "UAP: stable, routine, standardised tasks only.",
  }),
  ns({
    category: "Gerontological Nursing",
    topic: "Delirium, dementia and depression",
    subtopic: "Delirium recognition",
    difficulty: "moderate",
    stem: "An 82-year-old is admitted with a hip fracture. Overnight he becomes agitated and inattentive, and by morning he is calm but disoriented. Before admission he lived independently and was fully oriented. What is the most likely explanation?",
    options: [
      ["A new diagnosis of Alzheimer disease", "Dementia is gradual and does not appear overnight, although it can co-exist."],
      ["Delirium related to hospitalization, pain and medications", "Acute onset, fluctuating course and inattention define delirium."],
      ["Normal age-related cognitive decline", "Normal ageing does not cause acute disorientation."],
      ["Major depressive disorder", "Depression causes a sustained low mood and psychomotor change, not acute fluctuation."],
    ],
    correct: 1,
    rationale: "Delirium is an acute, fluctuating disturbance of attention and awareness, usually caused by an underlying medical problem or drug. In an older postoperative client, look for pain, urinary retention, constipation, dehydration, hypoxia, infection and anticholinergic or opioid medications. Non-drug measures and treating the cause come first; antipsychotics are reserved for severe distress or danger.",
    tags: ["delirium", "older adult", "safety"],
    strategy: "Acute onset plus fluctuating attention equals delirium until proven otherwise.",
    takeaway: "Delirium is acute and fluctuating; dementia is gradual and progressive.",
  }),
  ns({
    category: "Community and Public Health Nursing",
    topic: "Levels of prevention",
    difficulty: "easy",
    stem: "Which activity is an example of secondary prevention?",
    options: [
      ["Administering the influenza vaccine to an older adult", "Vaccination prevents disease before it occurs and is primary prevention."],
      ["Providing annual mammography for a 52-year-old woman", "Screening detects disease in an asymptomatic person, which is secondary prevention."],
      ["Referring a client to cardiac rehabilitation after a myocardial infarction", "Rehabilitation limits disability after established disease, which is tertiary prevention."],
      ["Supporting a city ordinance that bans indoor smoking", "Population-level policy to prevent disease is primary prevention."],
    ],
    correct: 1,
    rationale: "Primary prevention prevents disease (immunisation, smoking bans), secondary prevention detects and treats disease early (mammography, colonoscopy, blood pressure screening), and tertiary prevention limits complications and disability after disease is established (cardiac rehabilitation, diabetes foot care). Screening asymptomatic people is the defining feature of secondary prevention.",
    tags: ["prevention", "screening", "community health"],
    strategy: "Ask whether the activity happens before disease, at early detection, or after diagnosis.",
    takeaway: "Primary prevents, secondary detects, tertiary limits complications.",
  }),
  ns({
    category: "Fundamentals of Nursing",
    topic: "Safety and fall prevention",
    difficulty: "easy",
    stem: "A client with new left-sided weakness after a stroke tries to get out of bed without help. Which intervention best prevents a fall while preserving the client's independence?",
    options: [
      ["Apply all four side rails while the client is alone.", "Full side rails are a restraint and increase the risk of climbing over them."],
      ["Ask a family member to stay at the bedside at all times.", "This is not a sustainable care plan and does not teach safe mobility."],
      ["Keep the bed low with the call light within reach and assist with toileting on a schedule.", "This addresses the main fall triggers while supporting safe independence."],
      ["Keep the client in a wheelchair for all mobility.", "Unnecessary wheelchair use promotes deconditioning and does not prevent all falls."],
    ],
    correct: 2,
    rationale: "Most hospital falls occur during unassisted toileting or transfers. A low bed, an accessible call light, non-skid footwear, scheduled toileting and bed alarms when indicated reduce risk without restraining the client. Physical restraints and full side rails require a specific order and are associated with injury, so less restrictive measures are used first.",
    tags: ["falls", "safety", "restraints"],
    strategy: "Choose the least restrictive measure that addresses the actual trigger.",
    takeaway: "Fall prevention: low bed, call light, scheduled toileting, non-skid footwear.",
  }),
];

const nsNote = note("nursing-school");
const NS_M: SeedMaterial[] = [
  nsNote(
    "Fundamentals of Nursing",
    "Nursing process and care plans",
    "The Nursing Process and Measurable Outcomes",
    "How to write outcomes that can actually be evaluated, and the traps that make an outcome unusable.",
    6,
    `
# The Nursing Process and Measurable Outcomes

The nursing process is a cyclic five-step framework: **assessment, diagnosis, planning, implementation and evaluation** (ADPIE). Each step depends on the quality of the data collected in the first.

## The five steps
- **Assessment:** gather subjective data (what the client reports) and objective data (what you observe and measure).
- **Diagnosis:** analyse the data and name the client's actual or potential problem. A nursing diagnosis is not a medical diagnosis.
- **Planning:** set priorities and write measurable, client-centred outcomes.
- **Implementation:** carry out the interventions, including teaching and delegation.
- **Evaluation:** compare the client's response with the outcome and revise the plan when it is not met.

## Writing outcomes that score
A useful outcome is **SMART**: specific, measurable, achievable, relevant and time-bound.

| Weak outcome | Why | Strong outcome |
|---|---|---|
| Client will be adequately hydrated. | No measure | Client will drink 2,400 mL of oral fluids by the end of the shift. |
| Client will not develop complications. | Impossible to measure | Client will remain afebrile (below 38 C) through postoperative day 3. |
| Nurse will administer antibiotics. | An intervention, not an outcome | Client will report reduced pain (3/10 or less) within 1 hour of analgesia. |

Outcomes describe the **client's** behaviour or status. Terms such as *adequate*, *normal*, *improved* and *comfortable* need a number or a defined scale before they can be evaluated.

## Prioritisation
Use ABCs first, then Maslow, then acute over chronic, and actual over potential problems. Assess before acting unless the client is unstable or the stem already provides enough data to act.

## Evaluation traps
- Do not evaluate an intervention that has not been implemented.
- "Outcome met" requires evidence in the stem, not assumption.
- A new abnormal finding restarts the cycle at assessment.

> **High-yield:** Outcome = client + measurable verb + target + time frame. If an option names a nursing action, it is an intervention, not an outcome.
`,
  ),
  nsNote(
    "Medical-Surgical Nursing I",
    "Perioperative care and anesthesia",
    "Postoperative Complications: A Timeline Approach",
    "The classic day-by-day postoperative clock, from haemorrhage to anastomotic leak.",
    7,
    `
# Postoperative Complications: A Timeline Approach

Most postoperative complications follow a predictable clock. Match the day to the likely problem before you read the options.

## Immediate (first 24 hours)
- **Airway obstruction and hypoxaemia:** laryngospasm, residual anaesthesia, obstructive sleep apnoea and opioid-induced respiratory depression.
- **Haemorrhage and hypovolaemic shock:** tachycardia, narrowing pulse pressure, falling urine output, restlessness. A drain that suddenly fills with bright blood is an emergency.
- **Hypothermia** and, rarely, **malignant hyperthermia** (rising temperature, rigidity, tachycardia and hypercapnia after volatile anaesthetics or succinylcholine).
- **Urinary retention** from anaesthesia and opioids: palpate the bladder and scan if needed.

## Early (24-72 hours)
- **Atelectasis** is the commonest cause of early fever. Encourage coughing, deep breathing and early ambulation.
- **Pneumonia** follows retained secretions, especially after abdominal or thoracic surgery.
- **Venous thromboembolism:** calf pain, unilateral swelling, sudden dyspnoea or tachycardia.
- **Paralytic ileus:** absent bowel sounds, distension and nausea. Ambulation and early feeding help.

## Later (5-10 days)
- **Surgical site infection:** increasing pain, warmth, erythema, purulent drainage and fever around day 5-7.
- **Anastomotic leak:** tachycardia, abdominal pain, fever, rising lactate or new peritonitis around day 5-7. Report immediately.
- **Dehiscence and evisceration:** sudden wound opening. Cover with sterile saline-soaked gauze and call for help.
- **Abscess** and, rarely, **parotitis**.

## The classic fever framework
| Day | Cause |
|---|---|
| 1-2 | Wind (atelectasis, pneumonia) |
| 3-5 | Water (urinary tract infection, IV line) |
| 5-7 | Wound (surgical site infection) |
| 7-10 | Walk (deep vein thrombosis, pulmonary embolism) |
| Any day | Wonder drugs (drug fever), transfusion reaction |

## Nursing priorities
1. Airway and breathing before wound care.
2. A new fever with tachycardia and hypotension is sepsis until proven otherwise.
3. Document the trend; one abnormal vital sign matters less than a changing pattern.

> **High-yield:** Day 1-2 wind, day 3-5 water, day 5-7 wound, day 7-10 walk. A patient who becomes tachycardic and confused after day 5 may have a leak, not "just" a fever.
`,
    "guide",
  ),
];

const nsFc = fc("nursing-school");
const NS_F: SeedFlashcard[] = [
  nsFc("Pharmacology", "Medication administration basics", "List the six rights of medication administration.", "Right client, right drug, right dose, right route, right time and right documentation. Many programmes add right reason and right to refuse."),
  nsFc("Maternal-Newborn Nursing", "Obstetric emergencies", "What is the first sign of magnesium sulfate toxicity, and what is the antidote?", "Loss of deep tendon reflexes; stop the infusion and give calcium gluconate."),
  nsFc("Pharmacology", "Endocrine and diabetes drugs", "Describe the rule of 15 for a conscious hypoglycaemic client.", "Give 15 g of fast-acting carbohydrate, recheck glucose in 15 minutes, and repeat if the glucose is still below 70 mg/dL."),
  nsFc("Fundamentals of Nursing", "Fluid, electrolyte and acid-base basics", "What is the minimum expected urine output for an adult?", "About 30 mL/hour, or roughly 0.5 mL/kg/hour."),
  nsFc("Pediatric Nursing", "Pediatric assessment and vital signs", "Which findings suggest severe dehydration in an infant?", "Lethargy, sunken fontanelle, absent tears, dry mucous membranes, prolonged capillary refill and markedly decreased urine output."),
  nsFc("Fundamentals of Nursing", "Nursing process and care plans", "What makes a nursing outcome measurable?", "A client-centred behaviour or status, a measurable verb and target, and a time frame."),
  nsFc("Leadership and Management in Nursing", "Delegation and supervision", "Which tasks should never be delegated to unlicensed assistive personnel?", "Assessment, teaching, evaluation and any decision that requires nursing judgement."),
  nsFc("Gerontological Nursing", "Delirium, dementia and depression", "How do delirium and dementia differ?", "Delirium is acute, fluctuating and marked by inattention; dementia is gradual and progressive and is stable over hours."),
];

/* ================================================================== */
/* 2. PRECLINICAL QBANK                                                */
/* ================================================================== */
const pq = mk("preclinical-qbank");
const PQ_Q: SeedQuestion[] = [
  pq({
    category: "Gross Anatomy",
    topic: "Cranial nerves and neck anatomy",
    subtopic: "Recurrent laryngeal nerve",
    difficulty: "moderate",
    stem: "A 45-year-old woman develops hoarseness immediately after a total thyroidectomy. Which nerve was most likely injured, and where does it normally run?",
    options: [
      ["External branch of the superior laryngeal nerve, running with the superior thyroid artery", "This branch supplies cricothyroid and affects pitch, but it does not cause frank hoarseness from vocal cord paresis."],
      ["Recurrent laryngeal nerve, running in the tracheo-oesophageal groove near the inferior thyroid artery", "This nerve supplies most intrinsic laryngeal muscles and is at risk during ligation of the inferior thyroid artery."],
      ["Hypoglossal nerve, running deep to the digastric muscle", "Hypoglossal injury causes tongue deviation, not hoarseness."],
      ["Vagus nerve, running between the internal jugular vein and the common carotid artery", "Vagal injury in the neck would also affect swallowing and other branches before causing isolated hoarseness."],
    ],
    correct: 1,
    rationale: "The recurrent laryngeal nerve supplies all intrinsic laryngeal muscles except cricothyroid and is vulnerable where it passes near the inferior thyroid artery. Unilateral injury causes hoarseness and a weak cough; bilateral injury can cause stridor and airway obstruction. The external branch of the superior laryngeal nerve is at risk higher in the field and mainly affects pitch.",
    tags: ["anatomy", "surgery", "nerve injury"],
    strategy: "Link the operative field to the structure that crosses it: thyroid surgery, inferior thyroid artery, recurrent laryngeal nerve.",
    takeaway: "Hoarseness after thyroidectomy points to the recurrent laryngeal nerve.",
  }),
  pq({
    category: "Gross Anatomy",
    topic: "Skull foramina",
    subtopic: "Foramen ovale",
    difficulty: "easy",
    stem: "Which structure passes through the foramen ovale of the sphenoid bone?",
    options: [
      ["Maxillary nerve (V2)", "V2 passes through the foramen rotundum."],
      ["Ophthalmic nerve (V1)", "V1 passes through the superior orbital fissure."],
      ["Mandibular nerve (V3)", "V3 is the contents classically tested for the foramen ovale."],
      ["Facial nerve (VII)", "The facial nerve exits the skull through the stylomastoid foramen."],
    ],
    correct: 2,
    rationale: "The foramen ovale transmits the mandibular division of the trigeminal nerve (V3), along with the lesser petrosal nerve and the accessory meningeal artery. The foramen rotundum transmits V2, the superior orbital fissure transmits III, IV, V1 and VI, and the stylomastoid foramen transmits the facial nerve.",
    tags: ["anatomy", "osteology"],
    strategy: "Group each trigeminal division with its own foramen rather than memorising them separately.",
    takeaway: "V1 orbital fissure, V2 rotundum, V3 ovale.",
  }),
  pq({
    category: "Physiology",
    topic: "Renal clearance and transport",
    subtopic: "Clearance markers",
    difficulty: "moderate",
    stem: "A researcher wants to measure effective renal plasma flow in a healthy volunteer. Which clearance marker is most appropriate?",
    options: [
      ["Inulin", "Inulin is freely filtered and not reabsorbed or secreted, so its clearance measures GFR."],
      ["Glucose", "Glucose is almost completely reabsorbed, so its clearance is near zero at normal plasma levels."],
      ["Para-aminohippuric acid (PAH)", "PAH is filtered and avidly secreted, so its clearance approximates effective renal plasma flow."],
      ["Creatinine", "Creatinine clearance estimates GFR and is slightly higher than true GFR because of tubular secretion."],
    ],
    correct: 2,
    rationale: "Clearance equals the volume of plasma cleared of a substance per minute. PAH is filtered and nearly completely secreted in a single pass, so its clearance approximates effective renal plasma flow; the extraction ratio is high enough that renal vein PAH is nearly zero. Inulin is the reference marker for GFR because it is filtered and neither secreted nor reabsorbed.",
    tags: ["physiology", "renal", "clearance"],
    strategy: "Match the marker to the process: filtration only = GFR, filtration plus secretion = plasma flow.",
    takeaway: "Inulin measures GFR; PAH measures effective renal plasma flow.",
  }),
  pq({
    category: "Physiology",
    topic: "Renal clearance and transport",
    subtopic: "ADH action",
    difficulty: "easy",
    stem: "Antidiuretic hormone increases water reabsorption by inserting aquaporin-2 channels into the apical membrane of cells in which nephron segment?",
    options: [
      ["Proximal convoluted tubule", "Water reabsorption here is constitutive and follows sodium, largely through aquaporin-1."],
      ["Thick ascending limb of the loop of Henle", "This segment is water-impermeable and dilutes the tubular fluid."],
      ["Distal convoluted tubule", "The distal tubule is the site of thiazide-sensitive sodium chloride reabsorption, not ADH-dependent water channels."],
      ["Collecting duct principal cells", "ADH binds V2 receptors on principal cells and inserts aquaporin-2 channels."],
    ],
    correct: 3,
    rationale: "ADH binds V2 receptors on collecting duct principal cells, raising intracellular cAMP and promoting insertion of aquaporin-2 channels into the apical membrane. Water then moves down the medullary osmotic gradient, which is generated by the loop of Henle. Loss of ADH action causes diabetes insipidus with dilute polyuria.",
    tags: ["physiology", "renal", "endocrine"],
    strategy: "Remember that the collecting duct is the fine-tuning segment for water under hormonal control.",
    takeaway: "ADH = V2 receptor = aquaporin-2 in collecting duct principal cells.",
  }),
  pq({
    category: "Biochemistry and Molecular Biology",
    topic: "Lipid metabolism",
    subtopic: "Cholesterol synthesis",
    difficulty: "easy",
    stem: "Which enzyme catalyses the rate-limiting step of cholesterol synthesis and is the molecular target of statins?",
    options: [
      ["HMG-CoA synthase", "It forms HMG-CoA but is not the committed, rate-limiting step."],
      ["HMG-CoA reductase", "It converts HMG-CoA to mevalonate and is inhibited by statins."],
      ["Mevalonate kinase", "It phosphorylates mevalonate downstream of the rate-limiting step."],
      ["Squalene epoxidase", "It acts later in the pathway, after squalene is formed."],
    ],
    correct: 1,
    rationale: "HMG-CoA reductase converts HMG-CoA to mevalonate, the committed step of cholesterol synthesis. Statins are structural analogues of HMG-CoA and competitively inhibit the enzyme, decreasing hepatic cholesterol and up-regulating LDL receptors. The same pathway produces isoprenoids used in protein prenylation, which partly explains pleiotropic statin effects.",
    tags: ["biochemistry", "lipids", "pharmacology"],
    strategy: "Locate the committed step: the first reaction unique to cholesterol synthesis after HMG-CoA.",
    takeaway: "HMG-CoA reductase is the statin target and the rate-limiting enzyme.",
  }),
  pq({
    category: "Biochemistry and Molecular Biology",
    topic: "Metabolism",
    subtopic: "Starvation physiology",
    difficulty: "moderate",
    stem: "A healthy adult has fasted for 3 days. Which fuel now supplies most of the brain's energy?",
    options: [
      ["Free fatty acids released from adipose tissue", "Free fatty acids are bound to albumin and do not cross the blood-brain barrier appreciably."],
      ["Glucose derived from liver glycogen", "Liver glycogen is largely depleted within about 24 hours of fasting."],
      ["Ketone bodies produced by the liver", "Hepatic ketogenesis from fatty acids supplies most brain fuel after several days of fasting."],
      ["Lactate produced by skeletal muscle", "Lactate is a minor fuel under these conditions and is not the dominant sustained source."],
    ],
    correct: 2,
    rationale: "After glycogen stores fall, lipolysis releases free fatty acids that the liver converts to beta-hydroxybutyrate and acetoacetate. Ketone bodies cross the blood-brain barrier and, after several days, supply roughly two-thirds of the brain's energy. This protein-sparing adaptation reduces gluconeogenic demand from muscle.",
    tags: ["biochemistry", "metabolism", "nutrition"],
    strategy: "Follow the timeline: glycogen first, then gluconeogenesis, then ketones for the brain.",
    takeaway: "Prolonged fasting shifts brain fuel from glucose to ketone bodies.",
  }),
  pq({
    category: "Pathology",
    topic: "Cell injury and adaptation",
    subtopic: "Apoptosis versus necrosis",
    difficulty: "moderate",
    stem: "Which combination of features best distinguishes apoptosis from necrosis?",
    options: [
      ["Cell swelling, membrane rupture and an inflammatory infiltrate", "These are features of necrosis, not apoptosis."],
      ["Intact plasma membrane, caspase activation and no inflammatory response", "Apoptosis is energy-dependent, caspase-mediated and does not spill cellular contents."],
      ["Random DNA fragmentation with nuclear debris in surrounding tissue", "Random fragmentation and debris are typical of necrotic cell death."],
      ["Ischaemic injury with abundant neutrophils in the affected tissue", "Neutrophilic inflammation accompanies coagulative necrosis after infarction."],
    ],
    correct: 1,
    rationale: "Apoptosis is programmed cell death: the cell shrinks, chromatin condenses, the membrane remains intact, caspases execute the programme and the cell is cleared by phagocytosis without inflammation. Necrosis follows severe injury, with swelling, membrane rupture, enzyme release and an inflammatory response. The distinction matters because necrosis drives inflammation and often worse clinical outcomes.",
    tags: ["pathology", "cell injury"],
    strategy: "Look for membrane integrity and inflammation; those two features separate the two processes.",
    takeaway: "Apoptosis: intact membrane, caspases, no inflammation. Necrosis: swelling, rupture, inflammation.",
  }),
  pq({
    category: "Pathology",
    topic: "Neoplasia and cancer biology",
    subtopic: "Proto-oncogenes",
    difficulty: "easy",
    stem: "Which gene is a proto-oncogene whose activating mutation drives cell proliferation?",
    options: [
      ["TP53", "TP53 is a tumour suppressor with loss-of-function mutations."],
      ["RB1", "RB1 is a tumour suppressor controlling the G1/S checkpoint."],
      ["RAS", "Activating RAS mutations lock the protein in a GTP-bound, proliferative state."],
      ["APC", "APC is a tumour suppressor in the Wnt pathway."],
    ],
    correct: 2,
    rationale: "Proto-oncogenes promote growth, and a gain-of-function mutation converts them into oncogenes. RAS is mutated in a large share of pancreatic and colorectal cancers and keeps RAS signalling active by impairing GTP hydrolysis. TP53, RB1 and APC are tumour suppressors, where the cancer-causing event is loss of function.",
    tags: ["pathology", "genetics", "oncology"],
    strategy: "Separate gain-of-function drivers (oncogenes) from loss-of-function brakes (tumour suppressors).",
    takeaway: "RAS is an oncogene; TP53, RB1 and APC are tumour suppressors.",
  }),
  pq({
    category: "Pharmacology",
    topic: "Pharmacogenetics",
    subtopic: "Prodrug activation",
    difficulty: "moderate",
    stem: "A patient with CYP2C19 loss-of-function alleles receives clopidogrel after coronary stenting. What is the most likely consequence?",
    options: [
      ["Increased formation of the active metabolite and a higher bleeding risk", "Loss-of-function alleles reduce, not increase, activation."],
      ["Reduced formation of the active metabolite and a higher risk of stent thrombosis", "Clopidogrel is a prodrug requiring CYP2C19 activation."],
      ["No effect, because clopidogrel is eliminated unchanged by the kidney", "Clopidogrel requires hepatic activation and is not eliminated unchanged."],
      ["Reduced intestinal absorption that can be overcome by a higher dose", "The problem is activation, not absorption."],
    ],
    correct: 1,
    rationale: "Clopidogrel is a prodrug converted by CYP2C19 to its active thiol metabolite, which irreversibly blocks the platelet P2Y12 receptor. Poor metabolisers form less active metabolite and have higher rates of stent thrombosis after percutaneous coronary intervention; prasugrel or ticagrelor do not depend on CYP2C19 activation. Clopidogrel response also varies with drug interactions, such as omeprazole.",
    tags: ["pharmacology", "pharmacogenetics", "cardiology"],
    strategy: "Ask whether the drug is a prodrug; if so, reduced metabolism means reduced effect, not toxicity.",
    takeaway: "CYP2C19 poor metabolisers activate less clopidogrel and face stent thrombosis.",
  }),
  pq({
    category: "Pharmacology",
    topic: "Pharmacokinetics",
    subtopic: "Half-life and steady state",
    difficulty: "moderate",
    stem: "A drug follows first-order elimination with a half-life of 6 hours. Approximately how long does it take to reach steady state during a continuous infusion?",
    options: [
      ["6 hours", "One half-life reaches about 50% of the steady-state concentration."],
      ["18 hours", "Three half-lives reach about 87% of steady state."],
      ["30 hours", "About 5 half-lives are needed to reach approximately 97% of steady state."],
      ["60 hours", "This is roughly 10 half-lives, far beyond what is practical or required."],
    ],
    correct: 2,
    rationale: "With first-order kinetics, concentrations approach steady state exponentially: about 50% after one half-life, 75% after two, 87.5% after three and roughly 97% after five. For this drug, 5 x 6 hours = 30 hours. Half-life does not determine the final concentration, which depends on the dosing rate and clearance.",
    tags: ["pharmacology", "pharmacokinetics"],
    strategy: "Multiply the half-life by 4-5 for steady state and by 5 for near-complete elimination.",
    takeaway: "Steady state takes about 4-5 half-lives.",
  }),
];

const pqNote = note("preclinical-qbank");
const PQ_M: SeedMaterial[] = [
  pqNote(
    "Gross Anatomy",
    "Cranial nerves and neck anatomy",
    "Cranial Nerves: Function, Lesion Patterns and Exam Traps",
    "A compact map from nerve to function, foramen and classic lesion.",
    8,
    `
# Cranial Nerves: Function, Lesion Patterns and Exam Traps

## The twelve nerves
| CN | Name | Main function | Test |
|---|---|---|---|
| I | Olfactory | Smell | Identify odours (not routinely tested) |
| II | Optic | Vision | Acuity, fields, fundoscopy |
| III | Oculomotor | Eye movement, pupil constriction, eyelid elevation | Pursuit, light reflex |
| IV | Trochlear | Superior oblique | Down and in gaze |
| V | Trigeminal | Facial sensation, muscles of mastication | Pinprick, jaw clench |
| VI | Abducens | Lateral rectus | Lateral gaze |
| VII | Facial | Facial expression, taste anterior tongue, lacrimal and salivary glands | Raise eyebrows, smile |
| VIII | Vestibulocochlear | Hearing and balance | Whisper, Rinne and Weber |
| IX | Glossopharyngeal | Taste posterior tongue, stylopharyngeus, carotid body | Gag reflex |
| X | Vagus | Palate and vocal cords, parasympathetic thoracic and abdominal viscera | Say "ah", gag |
| XI | Accessory | Sternocleidomastoid and trapezius | Shoulder shrug |
| XII | Hypoglossal | Tongue | Protrude tongue |

## Foramina to remember
- **Foramen ovale:** mandibular nerve (V3).
- **Foramen rotundum:** maxillary nerve (V2).
- **Superior orbital fissure:** III, IV, V1 and VI.
- **Foramen spinosum:** middle meningeal artery.
- **Stylomastoid foramen:** facial nerve (VII).
- **Jugular foramen:** IX, X and XI.
- **Internal acoustic meatus:** VII and VIII.

## Classic lesions
- **CN III palsy:** ptosis, a "down and out" eye and a dilated pupil. Parasympathetic fibres run on the outside of the nerve, so they are compressed first by an aneurysm or herniation.
- **CN VI palsy:** horizontal diplopia, worse on gaze toward the affected side. It can be a false localising sign in raised intracranial pressure.
- **CN VII lower motor neuron lesion (Bell palsy):** the whole ipsilateral face, including the forehead. An upper motor neuron lesion spares the forehead because of bilateral cortical input.
- **CN X / recurrent laryngeal nerve:** hoarseness after thyroid surgery. Bilateral injury causes stridor and airway obstruction.
- **CN XII:** the tongue deviates toward the side of the lesion.

## Localisation shortcuts
- III and IV are midbrain; VI, VII and VIII are pons; IX, X and XII are medulla.
- A cranial nerve palsy with contralateral weakness suggests a brainstem lesion rather than a peripheral nerve problem.
- The recurrent laryngeal nerve lies in the tracheo-oesophageal groove, close to the inferior thyroid artery.

> **High-yield:** V3 through ovale, V2 through rotundum, VII through the stylomastoid foramen, and the recurrent laryngeal nerve beside the inferior thyroid artery.
`,
    "guide",
  ),
  pqNote(
    "Physiology",
    "Renal clearance and transport",
    "Renal Clearance Made Simple",
    "Clearance markers, filtered load, transport maximum and the hormones that control water and sodium.",
    6,
    `
# Renal Clearance Made Simple

## The clearance equation
Cx = (Ux x V) / Px, where Ux is the urine concentration, V is urine flow and Px is the plasma concentration. Clearance is the volume of plasma cleared of a substance per unit time (mL/min).

## The two reference markers
- **Inulin:** freely filtered, neither secreted nor reabsorbed, so its clearance equals GFR (about 125 mL/min).
- **PAH:** filtered and almost completely secreted in one pass, so its clearance approximates effective renal plasma flow (about 600 mL/min).
- **Creatinine:** filtered with a small amount of secretion, so creatinine clearance slightly overestimates GFR and is an adequate clinical surrogate.

## Filtered load, reabsorption and secretion
- Filtered load = GFR x Px.
- If excretion is **less** than the filtered load, the tubule reabsorbed the substance (glucose, amino acids, sodium).
- If excretion is **more** than the filtered load, the tubule secreted it (PAH, hydrogen ion, potassium).
- Fractional excretion of sodium (FeNa) below 1% suggests prerenal physiology; above 2% suggests tubular injury.

## Transport maximum
Glucose is reabsorbed by a saturable carrier. Once that carrier is saturated (the transport maximum, Tm), glucose spills into the urine. The plasma glucose at which this begins is the renal threshold, about 180 mg/dL. Glucose clearance is zero below the threshold.

## Water handling
- **ADH** binds V2 receptors on collecting duct principal cells and inserts aquaporin-2 channels.
- The **thin descending limb** is permeable to water; the **thick ascending limb** is water-impermeable and reabsorbs sodium, potassium and chloride through NKCC2, building the medullary gradient.
- **Furosemide** blocks NKCC2; **thiazides** block NCC in the distal convoluted tubule; **spironolactone** blocks aldosterone.

## Exam traps
- Clearance is not the same as excretion rate.
- A low urine sodium with a low FeNa suggests prerenal physiology, not tubular damage.
- Glucose clearance is zero until the threshold is exceeded.
- Sodium reabsorption is greatest in the proximal tubule, but fine-tuning happens distally.

> **High-yield:** Inulin for GFR, PAH for renal plasma flow, creatinine as the bedside surrogate, and FeNa for the prerenal versus intrinsic distinction.
`,
  ),
];

const pqFc = fc("preclinical-qbank");
const PQ_F: SeedFlashcard[] = [
  pqFc("Gross Anatomy", "Skull foramina", "What passes through the foramen ovale?", "The mandibular nerve (V3), plus the lesser petrosal nerve and the accessory meningeal artery."),
  pqFc("Gross Anatomy", "Cranial nerves and neck anatomy", "Which nerve is at risk during ligation of the inferior thyroid artery?", "The recurrent laryngeal nerve, which runs in the tracheo-oesophageal groove."),
  pqFc("Physiology", "Renal clearance and transport", "Which clearance marker measures GFR and which measures renal plasma flow?", "Inulin measures GFR; PAH measures effective renal plasma flow."),
  pqFc("Biochemistry and Molecular Biology", "Lipid metabolism", "What is the rate-limiting enzyme of cholesterol synthesis?", "HMG-CoA reductase, the enzyme inhibited by statins."),
  pqFc("Pathology", "Cell injury and adaptation", "What distinguishes apoptosis from necrosis?", "Apoptosis has an intact membrane, caspase activation and no inflammation; necrosis has swelling, membrane rupture and inflammation."),
  pqFc("Pathology", "Neoplasia and cancer biology", "Which proto-oncogene is commonly mutated in pancreatic and colorectal cancer?", "KRAS, which remains locked in its active GTP-bound state."),
  pqFc("Pharmacology", "Pharmacogenetics", "Why does CYP2C19 poor metaboliser status matter for clopidogrel?", "Clopidogrel is a prodrug that needs CYP2C19 activation, so poor metabolisers form less active metabolite and have more stent thrombosis."),
  pqFc("Pharmacology", "Pharmacokinetics", "How many half-lives are needed to reach steady state?", "About 4-5 half-lives, reaching roughly 94-97% of the steady-state concentration."),
];

/* ================================================================== */
/* 3. CLINICAL QBANK                                                   */
/* ================================================================== */
const cq = mk("clinical-qbank");
const CQ_Q: SeedQuestion[] = [
  cq({
    category: "Internal Medicine: Gastroenterology and Hepatology",
    topic: "Spontaneous bacterial peritonitis",
    subtopic: "Ascitic fluid interpretation",
    difficulty: "moderate",
    stem: "A 56-year-old man with alcohol-related cirrhosis and ascites has fever, diffuse abdominal discomfort and mild confusion. Diagnostic paracentesis shows 620 polymorphonuclear cells per microlitre; Gram stain and culture are pending. What is the most appropriate management?",
    options: [
      ["Repeat the paracentesis and await culture results before treating", "Waiting for culture delays treatment of a time-sensitive infection with a high mortality."],
      ["Increase spironolactone and furosemide to reduce the ascites", "Diuretics do not treat infection and may worsen renal function."],
      ["Start intravenous ceftriaxone and give intravenous albumin", "Empirical antibiotics plus albumin reduce mortality and hepatorenal syndrome."],
      ["Start lactulose and rifaximin and observe", "This treats hepatic encephalopathy but not the underlying infection."],
    ],
    correct: 2,
    rationale: "An ascitic fluid polymorphonuclear count of 250 cells/microlitre or more diagnoses spontaneous bacterial peritonitis, regardless of culture result. Empirical third-generation cephalosporin should start immediately, and albumin (1.5 g/kg on day 1 and 1 g/kg on day 3) reduces the incidence of hepatorenal syndrome and mortality. Secondary peritonitis and other causes of ascites should be considered if multiple organisms grow.",
    tags: ["cirrhosis", "infection", "ascites"],
    strategy: "A polymorphonuclear count of 250 or more is the trigger; treat first and let cultures follow.",
    takeaway: "SBP: ascitic PMN 250 or more, start ceftriaxone plus albumin.",
  }),
  cq({
    category: "Internal Medicine: Endocrinology",
    topic: "Diabetic ketoacidosis",
    subtopic: "Order of resuscitation",
    difficulty: "difficult",
    stem: "A 24-year-old with type 1 diabetes has diabetic ketoacidosis. Glucose is 470 mg/dL, pH is 7.12, bicarbonate is 8 mEq/L and potassium is 3.1 mEq/L. Which order should the nurse question?",
    options: [
      ["Infuse 0.9% sodium chloride at 1 L/hour for the first hour", "Isotonic fluid is appropriate initial therapy in DKA."],
      ["Start a continuous regular insulin infusion now", "Insulin drives potassium intracellularly, so potassium below 3.3 mEq/L must be replaced first."],
      ["Check the blood glucose hourly while on the infusion", "Hourly glucose monitoring is standard during an insulin infusion."],
      ["Add 5% dextrose when the glucose falls below 250 mg/dL", "Adding dextrose while continuing insulin prevents hypoglycaemia as ketones clear."],
    ],
    correct: 1,
    rationale: "Insulin shifts potassium into cells and can cause life-threatening hypokalaemia, so replacement is required first when potassium is below about 3.3 mEq/L. The sequence in DKA is volume resuscitation, potassium repletion when needed, then insulin, with dextrose added as glucose falls. The anion gap, not the glucose alone, determines when the insulin infusion can be stopped.",
    tags: ["diabetes", "electrolytes", "patient safety"],
    strategy: "Check potassium before starting insulin in any hyperglycaemic emergency.",
    takeaway: "DKA: fluids, then potassium if below 3.3, then insulin, then dextrose.",
  }),
  cq({
    category: "Surgery",
    topic: "Acute appendicitis",
    subtopic: "Definitive management",
    difficulty: "easy",
    stem: "A 22-year-old man has 18 hours of periumbilical pain that migrated to the right lower quadrant, anorexia and a temperature of 38.1 C. There is guarding and rebound tenderness at McBurney point. What is the most appropriate next step?",
    options: [
      ["Surgical consultation for appendectomy", "Early appendectomy is the definitive treatment for uncomplicated appendicitis."],
      ["Discharge with a laxative and clear liquids", "Laxatives risk perforation and do not treat appendicitis."],
      ["Arrange a computed tomography scan in 24 hours", "Delaying source control increases the risk of perforation."],
      ["Start oral antibiotics and reassess in 48 hours", "Oral antibiotics are inadequate, and observation risks perforation."],
    ],
    correct: 0,
    rationale: "The migration of pain, anorexia, low-grade fever and localised peritoneal signs are classic for acute appendicitis. Surgical consultation for laparoscopic appendectomy is the definitive step; imaging is used when the diagnosis is uncertain, particularly in women of childbearing age. Intravenous fluids, analgesia, antiemetics and preoperative antibiotics are given while arrangements are made.",
    tags: ["appendicitis", "acute abdomen", "surgery"],
    strategy: "Peritonitis plus a classic history means source control, not outpatient observation.",
    takeaway: "Acute appendicitis: early appendectomy, with imaging only when the diagnosis is unclear.",
  }),
  cq({
    category: "Trauma and Surgical Emergencies",
    topic: "Tension pneumothorax",
    subtopic: "Primary survey",
    difficulty: "moderate",
    stem: "A 30-year-old man is brought in after a high-speed collision. He is agitated, with a blood pressure of 82/48 mm Hg, a heart rate of 130/min, absent breath sounds on the right and the trachea deviated to the left. What is the immediate action?",
    options: [
      ["Obtain an upright chest radiograph", "Imaging delays decompression of a rapidly fatal condition."],
      ["Perform pericardiocentesis", "The findings localise to the pleural space, not the pericardium."],
      ["Intubate and observe the blood pressure", "Positive pressure without decompression can worsen intrathoracic pressure and arrest the patient."],
      ["Perform needle decompression of the right chest", "Decompression is the immediate, life-saving treatment for tension pneumothorax."],
    ],
    correct: 3,
    rationale: "Hypotension, unilateral absent breath sounds, tracheal deviation away from the affected side and severe respiratory distress after trauma indicate tension pneumothorax. Treatment is immediate needle decompression, followed by tube thoracostomy, without waiting for imaging. Positive-pressure ventilation before decompression can rapidly precipitate cardiac arrest.",
    tags: ["trauma", "pneumothorax", "emergency"],
    strategy: "In the primary survey, treat the clinical diagnosis; do not order imaging for a tension pneumothorax.",
    takeaway: "Tension pneumothorax: needle decompression first, chest tube second.",
  }),
  cq({
    category: "Pediatrics",
    topic: "Epiglottitis",
    subtopic: "Airway emergency",
    difficulty: "moderate",
    stem: "A 3-year-old has a temperature of 39 C, drooling, a muffled voice and a tripod posture. He has no cough and appears toxic. What is the most appropriate action?",
    options: [
      ["Inspect the throat with a tongue blade", "Instrumentation can precipitate complete airway obstruction."],
      ["Prepare for emergent airway management and avoid examining the throat", "The presentation suggests epiglottitis, and the airway must be secured in a controlled setting."],
      ["Obtain a lateral neck radiograph before any intervention", "Imaging must not delay airway control in a child with impending obstruction."],
      ["Prescribe oral amoxicillin and discharge with follow-up", "This is a life-threatening airway emergency, not an outpatient illness."],
    ],
    correct: 1,
    rationale: "Drooling, a muffled voice, tripod positioning, high fever and the absence of a barking cough point to epiglottitis, now most often caused by Haemophilus influenzae type b or other organisms. The child should be kept calm and upright, and the airway secured by the most experienced clinician with surgical backup available. Throat inspection and imaging can trigger obstruction and should be deferred.",
    tags: ["airway", "pediatrics", "emergency"],
    strategy: "Drooling plus tripod posture equals a cannot-miss airway emergency; do not look in the throat.",
    takeaway: "Suspected epiglottitis: keep calm, do not instrument the throat, secure the airway.",
  }),
  cq({
    category: "Pediatrics",
    topic: "Pyloric stenosis",
    subtopic: "Laboratory pattern",
    difficulty: "moderate",
    stem: "A 6-week-old boy has projectile, non-bilious vomiting after feeds and is hungry afterwards. A peristaltic wave is visible across the upper abdomen. Which laboratory pattern is most likely?",
    options: [
      ["Hypochloraemic, hypokalaemic metabolic alkalosis", "Repeated loss of gastric acid depletes chloride and potassium and generates alkalosis."],
      ["Hyperchloraemic metabolic acidosis", "This pattern is typical of diarrhoea or renal tubular acidosis, not gastric outlet obstruction."],
      ["Hyperkalaemia with metabolic acidosis", "Potassium is lost in the vomitus, so hypokalaemia is expected."],
      ["Normal electrolytes with respiratory alkalosis", "The primary problem is metabolic, not respiratory."],
    ],
    correct: 0,
    rationale: "Hypertrophic pyloric stenosis causes gastric outlet obstruction with repeated vomiting of hydrochloric acid, producing a hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria as the kidney conserves sodium. Ultrasound confirms the diagnosis and pyloromyotomy is definitive. Electrolytes and volume must be corrected before anaesthesia because alkalosis increases postoperative apnoea risk.",
    tags: ["pyloric stenosis", "electrolytes", "pediatrics"],
    strategy: "Vomiting gastric acid raises bicarbonate and lowers chloride and potassium.",
    takeaway: "Pyloric stenosis: hypochloraemic hypokalaemic metabolic alkalosis; correct before surgery.",
  }),
  cq({
    category: "Obstetrics",
    topic: "Postpartum hemorrhage",
    subtopic: "Uterine atony",
    difficulty: "easy",
    stem: "Thirty minutes after a vaginal delivery, a woman has heavy vaginal bleeding. The uterus is boggy and palpable at the umbilicus. What is the first action?",
    options: [
      ["Prepare the patient for immediate hysterectomy", "Surgery is reserved for bleeding that does not respond to uterotonics and other measures."],
      ["Give methylergonovine before any uterine massage", "Bimanual massage and oxytocin are the initial steps; methylergonovine is added after and is contraindicated in hypertension."],
      ["Perform fundal massage and administer oxytocin", "Atony is the commonest cause of postpartum haemorrhage, and massage plus oxytocin is first-line."],
      ["Obtain a pelvic ultrasound to locate the bleeding source", "Imaging delays the immediate clinical steps for atony."],
    ],
    correct: 2,
    rationale: "Uterine atony accounts for most postpartum haemorrhage and is managed with uterine massage, oxytocin and simultaneous volume resuscitation while the cause is assessed. If bleeding continues, additional uterotonics, tranexamic acid, balloon tamponade, uterine artery embolisation or surgery are escalated. Retained placenta, genital tract trauma and coagulopathy are the other major causes.",
    tags: ["obstetrics", "hemorrhage", "emergency"],
    strategy: "Boggy uterus after delivery = atony; massage and oxytocin come before procedures.",
    takeaway: "Postpartum haemorrhage: massage the fundus, give oxytocin, resuscitate in parallel.",
  }),
  cq({
    category: "Obstetrics",
    topic: "Preeclampsia with severe features",
    subtopic: "Timing of delivery",
    difficulty: "difficult",
    stem: "A 33-week primigravida has a blood pressure of 168/112 mm Hg, a severe headache, platelets of 92,000/microlitre and an AST of 120 U/L. What is the most appropriate management?",
    options: [
      ["Outpatient bed rest with blood pressure checks twice weekly", "Severe features require admission and active management, not outpatient care."],
      ["Plan delivery at 39 weeks if blood pressure remains controlled", "Preeclampsia with severe features at 33 weeks requires stabilisation and delivery, not expectant management to term."],
      ["Start methyldopa and discharge the next day", "Methyldopa is not first-line for severe hypertension, and discharge is unsafe."],
      ["Admit, give magnesium sulfate and intravenous labetalol, and plan delivery", "Stabilise the mother, prevent seizures and deliver; corticosteroids are given for fetal lung maturity."],
    ],
    correct: 3,
    rationale: "Severe-range hypertension with headache, thrombocytopenia and elevated liver enzymes defines preeclampsia with severe features. Management is admission, magnesium sulfate for seizure prophylaxis, intravenous antihypertensives for severe-range pressures, antenatal corticosteroids at 33 weeks and delivery after maternal stabilisation. Delivery is the definitive treatment and should not be delayed to term.",
    tags: ["preeclampsia", "obstetrics", "hypertension"],
    strategy: "Severe features at or before 34 weeks: stabilise, give steroids, then deliver.",
    takeaway: "Preeclampsia with severe features: magnesium, antihypertensives, steroids, delivery.",
  }),
  cq({
    category: "Psychiatry",
    topic: "Serotonin syndrome",
    subtopic: "Toxidrome recognition",
    difficulty: "moderate",
    stem: "A 26-year-old started sertraline 2 weeks ago and took sumatriptan for a migraine yesterday. He is now agitated and diaphoretic, with a temperature of 38.6 C, a heart rate of 124/min, tremor, hyperreflexia and ankle clonus. What is the most likely diagnosis?",
    options: [
      ["Neuroleptic malignant syndrome", "NMS causes lead-pipe rigidity, bradyreflexia and a slower onset after dopamine antagonists."],
      ["Serotonin syndrome", "Rapid onset of agitation, autonomic instability, hyperreflexia and clonus after serotonergic drugs is characteristic."],
      ["Anticholinergic toxicity", "Anticholinergic toxicity causes dry skin, mydriasis, urinary retention and decreased bowel sounds."],
      ["Alcohol withdrawal", "Withdrawal causes tremor and autonomic hyperactivity but not clonus in this drug context."],
    ],
    correct: 1,
    rationale: "Serotonin syndrome results from excess serotonergic activity, often after combining an SSRI with a triptan, MAO inhibitor, tramadol, linezolid or another serotonergic drug. Features include agitation, diaphoresis, hyperthermia, tremor, hyperreflexia and clonus, with onset usually within hours. Treatment is stopping the offending agents, supportive care and benzodiazepines; cyproheptadine is used in moderate to severe cases.",
    tags: ["psychiatry", "toxicity", "pharmacology"],
    strategy: "Clonus and hyperreflexia point to serotonin syndrome; rigidity and bradyreflexia point to NMS.",
    takeaway: "Serotonin syndrome: rapid onset, clonus, hyperreflexia, hyperthermia. Stop the drugs.",
  }),
  cq({
    category: "Psychiatry",
    topic: "Alcohol withdrawal",
    subtopic: "Delirium tremens",
    difficulty: "moderate",
    stem: "A 48-year-old man with heavy alcohol use is admitted 48 hours after his last drink. He is disoriented, tachycardic at 128/min, febrile at 38.9 C and describing visual hallucinations. What is the first-line treatment?",
    options: [
      ["Intravenous benzodiazepines with thiamine", "Benzodiazepines treat withdrawal and prevent seizures; thiamine prevents Wernicke encephalopathy."],
      ["Intramuscular haloperidol alone", "Antipsychotics do not treat withdrawal and lower the seizure threshold."],
      ["Oral naltrexone", "Naltrexone reduces cravings in maintenance treatment, not acute withdrawal."],
      ["Physical restraints without medication", "Restraints increase agitation and injury risk and do not treat the underlying withdrawal."],
    ],
    correct: 0,
    rationale: "Delirium tremens typically appears 48-96 hours after the last drink and is a medical emergency with autonomic instability, hallucinations and confusion. Benzodiazepines are first-line, titrated to symptoms with a tool such as CIWA-Ar, and thiamine is given before glucose to prevent Wernicke encephalopathy. Electrolytes, fluids and temperature should be monitored closely.",
    tags: ["alcohol withdrawal", "emergency", "psychiatry"],
    strategy: "Withdrawal = benzodiazepines; add thiamine before any glucose.",
    takeaway: "Delirium tremens: benzodiazepines, thiamine, supportive care.",
  }),
];

const cqNote = note("clinical-qbank");
const CQ_M: SeedMaterial[] = [
  cqNote(
    "Internal Medicine: Cardiology",
    "Acute coronary syndromes",
    "Acute Coronary Syndromes: ECG, Troponin and Reperfusion",
    "A practical sequence for STEMI and NSTEMI, the contraindications that matter and the complications by day.",
    7,
    `
# Acute Coronary Syndromes

## Definitions
- **STEMI:** ST elevation in contiguous leads, or a new left bundle branch block with ischaemic symptoms.
- **NSTEMI:** ischaemic symptoms with a rise and fall in troponin but without ST elevation.
- **Unstable angina:** ischaemic symptoms without troponin release.

## First ten minutes
- 12-lead ECG within 10 minutes of arrival, continuous monitoring, intravenous access.
- **Aspirin 162-325 mg chewed** unless contraindicated.
- Oxygen only if hypoxaemic (saturation below about 90%); routine oxygen in normoxaemic patients is not beneficial.
- Nitroglycerin for ongoing pain if there is no right ventricular infarction, severe aortic stenosis or recent phosphodiesterase-5 inhibitor use.
- Morphine sparingly for refractory pain.

## STEMI reperfusion
- **Primary PCI** is preferred when it can be delivered within 90 minutes of first medical contact (120 minutes if transferring directly to a PCI centre).
- **Fibrinolysis** within 30 minutes if PCI is unavailable and there is no contraindication, followed by transfer for angiography.
- Absolute contraindications to fibrinolysis include prior intracranial haemorrhage, known cerebral vascular lesion, recent ischaemic stroke, active bleeding, suspected aortic dissection and severe uncontrolled hypertension.

## NSTEMI and unstable angina
- Risk stratify with a validated score (GRACE or TIMI).
- Aspirin plus a P2Y12 inhibitor and anticoagulation.
- Early invasive strategy for high-risk features: ongoing pain, dynamic ST changes, heart failure, arrhythmia or a large troponin rise.

## Complications by timing
| Time | Complication |
|---|---|
| Minutes to hours | Ventricular fibrillation, sudden death |
| First 24-48 hours | Cardiogenic shock, acute mitral regurgitation from papillary muscle rupture |
| Day 3-5 | Ventricular septal rupture, free wall rupture, pericarditis |
| Weeks | Dressler syndrome, ventricular aneurysm, heart failure |

## Secondary prevention
Dual antiplatelet therapy, high-intensity statin, beta blocker, ACE inhibitor or ARB, an aldosterone antagonist when ejection fraction is low, and cardiac rehabilitation.

> **High-yield / exam traps:** Do not give fibrinolytics before excluding aortic dissection. Nitroglycerin is dangerous in right ventricular infarction and after recent sildenafil. A new murmur with shock after an inferior MI suggests papillary muscle rupture.
`,
    "guide",
  ),
  cqNote(
    "Surgery",
    "Acute abdomen",
    "The Acute Abdomen: A Systematic Approach",
    "Localise the pain, screen for surgical emergencies and choose the right first investigation.",
    7,
    `
# The Acute Abdomen

## First steps
Airway, breathing and circulation; vital signs; intravenous access; analgesia (which does not mask surgical signs); nothing by mouth; pregnancy test in anyone of childbearing age; focused laboratory tests and an ECG.

## Localise the pain
| Region | Common diagnoses |
|---|---|
| Right upper quadrant | Biliary colic, cholecystitis, hepatitis, perforated ulcer |
| Epigastrium | Pancreatitis, gastritis, perforated ulcer, myocardial ischaemia |
| Left upper quadrant | Splenic injury, pancreatitis, gastric pathology |
| Right lower quadrant | Appendicitis, terminal ileitis, ovarian pathology, ectopic pregnancy |
| Left lower quadrant | Diverticulitis, colitis, ovarian pathology |
| Periumbilical | Early appendicitis, small bowel obstruction |
| Diffuse | Perforation, mesenteric ischaemia, pancreatitis, ketoacidosis |

## Red flags for surgical emergency
- Rigid, board-like abdomen or rebound tenderness.
- Free air under the diaphragm on an upright chest radiograph.
- Pain out of proportion to examination, especially in atrial fibrillation or vascular disease, suggests **mesenteric ischaemia**.
- A pulsatile abdominal mass with hypotension suggests a leaking abdominal aortic aneurysm.
- Positive pregnancy test with abdominal pain requires exclusion of an ectopic pregnancy.

## Choose the first test
- **Ultrasound:** first-line for right upper quadrant pain and for pelvic pain, including suspected ectopic pregnancy and ovarian torsion.
- **CT with contrast:** best for undifferentiated abdominal pain, appendicitis in adults, diverticulitis, obstruction and ischaemia.
- **Erect chest radiograph:** free air after perforation.
- **Lipase:** pancreatitis when three times the upper limit of normal or higher.

## Special populations
- **Older adults:** fewer signs, higher mortality; a normal examination does not exclude catastrophe.
- **Pregnancy:** the uterus displaces organs, so appendicitis pain may be higher and less localised.
- **Immunosuppressed:** may lack fever and leucocytosis.

## Management principles
Resuscitate first, treat the cause, and involve surgery early for perforation, ischaemia, obstruction with compromise, uncontrolled bleeding or peritonitis. Antibiotics and analgesia do not replace source control.

> **High-yield / exam traps:** Pain out of proportion with a relatively soft abdomen is mesenteric ischaemia until proven otherwise. Do not attribute abdominal pain to gastroenteritis before excluding ectopic pregnancy, ketoacidosis and myocardial infarction.
`,
  ),
];

const cqFc = fc("clinical-qbank");
const CQ_F: SeedFlashcard[] = [
  cqFc("Internal Medicine: Gastroenterology and Hepatology", "Spontaneous bacterial peritonitis", "What ascitic fluid cell count diagnoses spontaneous bacterial peritonitis?", "A polymorphonuclear count of 250 cells/microlitre or more, regardless of culture result."),
  cqFc("Internal Medicine: Endocrinology", "Diabetic ketoacidosis", "What potassium level must be corrected before starting insulin in DKA?", "Below about 3.3 mEq/L; replace potassium first."),
  cqFc("Surgery", "Acute appendicitis", "What is the definitive treatment for uncomplicated acute appendicitis?", "Early laparoscopic appendectomy, with intravenous fluids and preoperative antibiotics."),
  cqFc("Trauma and Surgical Emergencies", "Tension pneumothorax", "What is the immediate treatment for tension pneumothorax?", "Needle decompression, followed by tube thoracostomy; never wait for a chest radiograph."),
  cqFc("Pediatrics", "Epiglottitis", "What should be avoided when epiglottitis is suspected?", "Examining the throat with a tongue blade or forcing the child to lie down, which can cause complete airway obstruction."),
  cqFc("Pediatrics", "Pyloric stenosis", "Which electrolyte pattern is expected in pyloric stenosis?", "Hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria."),
  cqFc("Obstetrics", "Postpartum hemorrhage", "What is the first-line management of uterine atony?", "Fundal massage plus oxytocin, with simultaneous volume resuscitation."),
  cqFc("Psychiatry", "Serotonin syndrome", "Which features distinguish serotonin syndrome from neuroleptic malignant syndrome?", "Serotonin syndrome has rapid onset, hyperreflexia and clonus; NMS has slow onset, lead-pipe rigidity and bradyreflexia."),
];

/* ================================================================== */
/* 4. UMPJE                                                            */
/* ================================================================== */
const uq = mk("umpje");
const UQ_Q: SeedQuestion[] = [
  uq({
    category: "Uniform Federal Foundations",
    topic: "New drug approval (FDCA)",
    difficulty: "easy",
    stem: "Under the federal Food, Drug and Cosmetic Act, which authorisation must a manufacturer obtain before marketing a new prescription drug in interstate commerce?",
    options: [
      ["A DEA registration for the manufacturing site", "DEA registration covers controlled substances, not general marketing approval."],
      ["A state pharmacy permit from each state", "State licensure regulates practice and distribution, not federal marketing approval."],
      ["An approved new drug application (or an abbreviated new drug application for a generic)", "The FDCA requires an approved NDA or ANDA before marketing."],
      ["An Orange Book therapeutic equivalence rating", "The rating is assigned after approval and describes substitutability, not approval itself."],
    ],
    correct: 2,
    rationale: "Since the 1962 amendments, a new drug must have an approved new drug application showing safety and substantial evidence of effectiveness before it can be marketed. Generic products use the abbreviated pathway, relying on the reference product's safety and efficacy plus bioequivalence data. State licensure and DEA registration are separate requirements for entities that handle drugs or controlled substances.",
    tags: ["FDCA", "drug approval"],
    strategy: "Separate marketing approval (FDA) from site registration (DEA) and practice licensure (state board).",
    takeaway: "No marketing without an approved NDA or ANDA.",
  }),
  uq({
    category: "Dispensing and Prescription Processing",
    topic: "Prescription labelling",
    difficulty: "moderate",
    stem: "Which element is required on the federal label of a prescription drug dispensed to an outpatient?",
    options: [
      ["The name and address of the dispensing pharmacy", "Federal labelling rules require the dispenser's identity along with the prescription number and date."],
      ["The patient's diagnosis or indication", "A diagnosis is not a required label element and may raise privacy concerns."],
      ["The prescriber's National Provider Identifier", "An NPI is not a required outpatient label element, although the prescriber's name is."],
      ["The manufacturer's wholesale acquisition cost", "Price information is not part of the required prescription label."],
    ],
    correct: 0,
    rationale: "Federal requirements for a dispensed prescription label include the pharmacy name and address, prescription serial number, date of dispensing, patient name, directions for use, prescriber name, and drug name, strength and quantity. States may add elements such as the generic name, expiration date or cautionary statements. A diagnosis and pricing information are not federally required.",
    tags: ["labelling", "dispensing"],
    strategy: "Learn the federal core label set, then treat state add-ons as extra rather than interchangeable.",
    takeaway: "Federal label core: pharmacy, Rx number, date, patient, directions, prescriber, drug details.",
  }),
  uq({
    category: "Controlled Substance Compliance",
    topic: "Emergency Schedule II orders",
    difficulty: "moderate",
    stem: "A prescriber telephones an emergency oral order for a Schedule II opioid. The pharmacist dispenses a limited quantity. Under federal law, what must the prescriber do next?",
    options: [
      ["Nothing further if the quantity did not exceed a 5-day supply", "An oral emergency order for a Schedule II drug always requires written follow-up."],
      ["Deliver a written or electronic prescription within 7 days", "Federal law requires the follow-up prescription within 7 days of the emergency order."],
      ["Authorise one refill within 30 days", "Schedule II prescriptions cannot be refilled."],
      ["Submit a DEA Form 222 to the pharmacy", "Form 222 is for ordering Schedule II substances, not for documenting an emergency prescription."],
    ],
    correct: 1,
    rationale: "Federal regulations permit an oral emergency order for a Schedule II controlled substance only when the pharmacist cannot obtain a written prescription promptly. The quantity is limited to the emergency period, and the prescriber must deliver a written or electronic prescription within 7 days. If it does not arrive, the pharmacist must notify the DEA.",
    tags: ["controlled substances", "prescriptions"],
    strategy: "Emergency oral CII = limited quantity plus a 7-day written or electronic follow-up.",
    takeaway: "CII emergency oral order: dispense for the emergency, follow-up within 7 days.",
  }),
  uq({
    category: "Controlled Substance Compliance",
    topic: "Pseudoephedrine sales limits",
    difficulty: "easy",
    stem: "Under the federal Combat Methamphetamine Epidemic Act, what is the maximum amount of pseudoephedrine that may be sold to one purchaser in a single day?",
    options: [
      ["1.5 grams", "This is below the federal daily limit."],
      ["9 grams", "This is the 30-day limit, not the daily limit."],
      ["7.5 grams", "This figure applies to a different sales channel or rule, not the retail daily limit."],
      ["3.6 grams", "Federal law limits retail sales to 3.6 g per purchaser per day."],
    ],
    correct: 3,
    rationale: "The Combat Methamphetamine Epidemic Act limits retail sales of pseudoephedrine, ephedrine and phenylpropanolamine to 3.6 g per purchaser per day and 9 g per purchaser in any 30-day period. Products must be kept behind the counter or in a locked cabinet, and purchasers must present photo identification and sign a written or electronic logbook. Mail-order sales have separate limits.",
    tags: ["CMEA", "pseudoephedrine"],
    strategy: "Remember the pair: 3.6 g per day, 9 g per 30 days.",
    takeaway: "Pseudoephedrine: 3.6 g/day and 9 g/30 days, with ID and a logbook.",
  }),
  uq({
    category: "Dispensing and Prescription Processing",
    topic: "Prescription transfers",
    difficulty: "moderate",
    stem: "A patient wants to move a refillable Schedule IV prescription from one retail pharmacy to another. Which statement is correct under federal rules?",
    options: [
      ["The prescription may be transferred unlimited times", "Federal rules limit refill transfers to one."],
      ["Schedule II prescriptions may also be transferred for refilling", "Schedule II prescriptions cannot be refilled, so there is no refill to transfer."],
      ["The prescription may be transferred once, and both pharmacies must document the transfer", "One transfer is permitted for refill purposes, with a complete record on both sides."],
      ["The prescriber must authorise every transfer in writing", "The prescriber's permission is not required for a one-time refill transfer."],
    ],
    correct: 2,
    rationale: "Federal regulations permit a prescription for a Schedule III, IV or V controlled substance to be transferred once between retail pharmacies for refilling, with documentation of the pharmacist, dates, prescription number and refills remaining. The transferring pharmacy records the transfer and the receiving pharmacy retains the information. State law may impose additional requirements and, in some states, more restrictive rules.",
    tags: ["controlled substances", "transfers"],
    strategy: "One transfer for refills; CII has no refills to transfer.",
    takeaway: "CIII-V refills: transfer once, document on both sides.",
  }),
  uq({
    category: "Dispensing and Prescription Processing",
    topic: "OBRA-90 counselling",
    difficulty: "moderate",
    stem: "A pharmacist dispenses a new prescription for a Medicaid beneficiary. Which action is required by the federal OBRA-90 minimum standards?",
    options: [
      ["Perform a prospective drug use review and offer to counsel the patient", "OBRA-90 requires prospective DUR and an offer to counsel as a condition of Medicaid payment."],
      ["Provide a 90-day supply for every maintenance medication", "Supply length is a plan and state decision, not an OBRA-90 requirement."],
      ["Complete a DEA Form 222 for the transaction", "Form 222 is used only for ordering Schedule II substances."],
      ["Counsel only if the patient asks a question", "The requirement is to offer counselling, not to wait for a request."],
    ],
    correct: 0,
    rationale: "OBRA-90 requires pharmacies serving Medicaid beneficiaries to review the patient's record, screen for problems such as interactions, duplication and dosing errors, and offer counselling. The offer and its acceptance or refusal must be documented. Many states extend the same standards to all patients, and their rules should be checked.",
    tags: ["OBRA-90", "counselling"],
    strategy: "OBRA-90 = prospective DUR plus offer to counsel, with documentation.",
    takeaway: "Offer to counsel and document it; do not wait for the patient to ask.",
  }),
  uq({
    category: "Compounding Standards",
    topic: "503A versus 503B",
    difficulty: "moderate",
    stem: "Which statement best describes a 503B outsourcing facility under federal law?",
    options: [
      ["It compounds only for identified patients and is licensed solely by the state board", "That describes a traditional 503A pharmacy."],
      ["It is registered with the FDA, follows current good manufacturing practice and may compound without patient-specific prescriptions", "503B facilities operate under FDA registration and cGMP, with restrictions on copies and essentially copies."],
      ["It is exempt from USP standards and from FDA inspection", "503B facilities are subject to cGMP and FDA oversight."],
      ["It may distribute only within its own state", "An outsourcing facility may distribute nationally, subject to federal and applicable state requirements."],
    ],
    correct: 1,
    rationale: "Section 503A exempts patient-specific compounding by licensed pharmacies from certain FDCA requirements. Section 503B outsourcing facilities register with the FDA, report their compounded products, comply with cGMP and can compound without a patient-specific prescription, but they cannot compound drugs that are essentially copies of commercially available products unless a shortage applies or a clinical difference is documented.",
    tags: ["compounding", "503B"],
    strategy: "503A = patient-specific, state oversight. 503B = FDA-registered, cGMP, no patient-specific requirement.",
    takeaway: "503B: FDA registration, cGMP, restricted copying of commercial products.",
  }),
  uq({
    category: "Compounding Standards",
    topic: "USP <795> beyond-use dates",
    difficulty: "difficult",
    stem: "A pharmacy prepares a non-sterile compounded ointment that contains no water. Assuming no stability data support a longer period, what is the default maximum beyond-use date under USP <795>?",
    options: [
      ["14 days", "This is the default for water-containing oral preparations stored refrigerated."],
      ["30 days", "This is the default for water-containing topical or mucosal preparations."],
      ["90 days", "No default category uses 90 days."],
      ["180 days", "The default for non-aqueous non-sterile preparations is 180 days."],
    ],
    correct: 3,
    rationale: "USP <795> assigns default beyond-use dates by water content: 180 days for non-aqueous dosage forms, 14 days refrigerated for water-containing oral preparations and 30 days for water-containing topical or mucosal preparations. These defaults apply unless a stability study or the master formulation record supports a different date. Water activity, preservation and storage conditions all matter.",
    tags: ["compounding", "USP 795", "beyond-use date"],
    strategy: "Sort by water content: none 180 days, oral aqueous 14 days refrigerated, topical aqueous 30 days.",
    takeaway: "USP <795> defaults: 180 days non-aqueous, 14 days aqueous oral refrigerated, 30 days aqueous topical.",
  }),
  uq({
    category: "Controlled Substance Compliance",
    topic: "Controlled substance inventory",
    difficulty: "easy",
    stem: "How often must a DEA-registered pharmacy take a controlled substance inventory?",
    options: [
      ["Every six months", "Federal rules require a biennial inventory, not a semiannual one."],
      ["Monthly for Schedule II and annually for other schedules", "There is one biennial requirement for all schedules, although state laws may differ."],
      ["Every two years, with an exact count for Schedule II", "Biennial inventory is required; Schedule II counts must be exact."],
      ["Only when ownership changes", "A change of ownership triggers a new inventory, but it is not the only requirement."],
    ],
    correct: 2,
    rationale: "Registrants must take a complete and accurate inventory of all controlled substances every two years, or upon becoming registered or changing ownership. Schedule II counts must be exact. Schedule III-V counts may be estimated unless the container holds more than 1000 units, in which case an exact count is required. Records of theft or significant loss are handled separately.",
    tags: ["controlled substances", "inventory"],
    strategy: "Biennial = every 2 years; exact counts for CII.",
    takeaway: "Biennial controlled substance inventory: exact for CII, estimated for CIII-V unless over 1000 units.",
  }),
  uq({
    category: "Uniform Federal Foundations",
    topic: "FDA recall classes",
    difficulty: "easy",
    stem: "An FDA Class I recall is issued when a product defect creates which situation?",
    options: [
      ["A reasonable probability of serious adverse health consequences or death", "Class I is the most serious category and covers dangerous or defective products."],
      ["Temporary or medically reversible harm with a remote chance of serious harm", "This describes a Class II recall."],
      ["A violation unlikely to cause any adverse health consequence", "This describes a Class III recall."],
      ["A labelling change requested by the manufacturer without a safety concern", "That is a labelling revision or withdrawal, not a Class I recall."],
    ],
    correct: 0,
    rationale: "Class I recalls involve a reasonable probability that use of the product will cause serious adverse health consequences or death, such as contamination, mislabelling of a potent drug or a defective device. Class II recalls cover temporary or reversible harm or a remote risk of serious harm, and Class III recalls are unlikely to cause harm. Recalls may be initiated by the manufacturer or requested by the FDA.",
    tags: ["FDA", "recalls"],
    strategy: "Class I is the only category that explicitly threatens serious harm or death.",
    takeaway: "Class I: serious harm or death; Class II: reversible or remote risk; Class III: unlikely harm.",
  }),
];

const uqNote = note("umpje");
const UQ_M: SeedMaterial[] = [
  uqNote(
    "Uniform Federal Foundations",
    "Prescription labelling",
    "Federal Prescription Labelling and Dispensing Requirements",
    "What federal law requires on a prescription label, how labelling differs from packaging, and the traps examiners use.",
    6,
    `
# Federal Prescription Labelling

Prescription drugs are "legend" drugs: they may be dispensed only on the order of a licensed practitioner. Federal law controls the content of the label, while states add requirements.

## The federal core label
- Name and address of the dispensing pharmacy.
- Prescription serial number.
- Date of dispensing (or date of filling).
- Patient name.
- Directions for use.
- Prescriber name.
- Drug name, strength and quantity dispensed.

States commonly add the generic name, the expiration date, the prescriber's DEA number for controlled substances, cautionary statements and pharmacy telephone number. When a state requirement is stricter, the stricter rule applies.

## Labelling versus packaging
- **Labelling** includes the label itself plus any written, printed or graphic material that accompanies the drug, such as package inserts and Medication Guides.
- **Packaging** is the container and closure, including child-resistant closures under the Poison Prevention Packaging Act.
- A **Medication Guide** is required for certain drugs with serious risks (for example, some antidepressants, isotretinoin and anticoagulants); it is part of labelling.

## Refills, transfers and records
- A prescription may be refilled only as authorised by the prescriber, and never beyond its stated expiration.
- Federal controlled substance refill limits override the prescriber's authorisation.
- Records must be readily retrievable and kept for at least two years under federal controlled substance rules; state record-retention periods may be longer.

## The traps
- A diagnosis is not a required label element.
- The patient's address is not required on the federal label, although some states require it.
- A prescription is not invalid merely because it was transmitted electronically; electronic prescribing has its own authentication rules.
- Do not confuse the dispensing label with the manufacturer's package insert.

> **High-yield:** Learn the seven federal label elements and treat state additions as separate. When federal and state rules conflict, the stricter requirement controls.
`,
  ),
  uqNote(
    "Compounding Standards",
    "503A versus 503B",
    "USP <795>, <797> and <800>: What the Exam Tests",
    "The three compounding standards, the differences between 503A and 503B, and the beyond-use dates worth memorising.",
    8,
    `
# Compounding Standards

## Two legal pathways
- **503A pharmacy:** compounds for an identified patient on a valid prescription, is licensed by the state board and is exempt from certain FDCA requirements.
- **503B outsourcing facility:** registers with the FDA, complies with cGMP, reports its products and may compound without patient-specific prescriptions. It cannot compound drugs that are essentially copies of commercially available products unless a shortage exists or a clinical difference is documented.

Neither pathway permits compounding a drug that has been withdrawn from the market for safety reasons.

## USP <795>: non-sterile compounding
Covers preparation of ointments, creams, capsules, suspensions and other non-sterile products. Key elements include trained personnel, a designated compounding area, a master formulation record and a compounding record for each preparation.

Default beyond-use dates (unless stability data support longer):
| Preparation | Default BUD |
|---|---|
| Non-aqueous | 180 days |
| Water-containing oral | 14 days, refrigerated |
| Water-containing topical or mucosal | 30 days |

## USP <797>: sterile compounding
Covers sterile preparations, including intravenous admixtures, and classifies them by risk (Category 1, 2 or 3 in the current standard) with corresponding beyond-use dates, environmental monitoring, garbing and cleaning requirements. Compounding occurs in an ISO Class 5 environment within a classified buffer area. Sterile compounding requires specific training, competency assessment and, in many states, a separate licence.

## USP <800>: hazardous drugs
Covers handling of hazardous drugs (for example, many chemotherapy agents) across the whole workflow: receipt, storage, compounding, dispensing, administration and disposal. Requirements include a risk assessment, containment strategies such as a closed system transfer device, personal protective equipment, a negative-pressure room for compounding and spill kits.

## Numbers worth remembering
- Non-aqueous non-sterile BUD: 180 days.
- Water-containing oral BUD: 14 days refrigerated.
- Water-containing topical BUD: 30 days.
- Hazardous drug list: maintained by NIOSH.

> **High-yield / exam traps:** <795> is non-sterile, <797> is sterile and <800> is hazardous. 503B requires FDA registration and cGMP; 503A does not compound without a patient-specific prescription.
`,
    "guide",
  ),
];

const uqFc = fc("umpje");
const UQ_F: SeedFlashcard[] = [
  uqFc("Uniform Federal Foundations", "New drug approval (FDCA)", "What must a manufacturer have before marketing a new prescription drug?", "An approved new drug application; generics use an abbreviated new drug application with bioequivalence data."),
  uqFc("Dispensing and Prescription Processing", "Prescription labelling", "Name the federal core elements of an outpatient prescription label.", "Pharmacy name and address, prescription number, date, patient name, directions, prescriber name, and drug name, strength and quantity."),
  uqFc("Controlled Substance Compliance", "Emergency Schedule II orders", "What follow-up is required after an emergency oral Schedule II order?", "A written or electronic prescription must reach the pharmacy within 7 days."),
  uqFc("Controlled Substance Compliance", "Pseudoephedrine sales limits", "What are the federal pseudoephedrine sales limits?", "3.6 g per purchaser per day and 9 g per purchaser in 30 days, with photo ID and a logbook."),
  uqFc("Dispensing and Prescription Processing", "Prescription transfers", "How many times may a Schedule III-V prescription be transferred for refills?", "Once, with documentation by both pharmacies."),
  uqFc("Compounding Standards", "503A versus 503B", "What distinguishes a 503B outsourcing facility?", "FDA registration, cGMP compliance and the ability to compound without patient-specific prescriptions."),
  uqFc("Compounding Standards", "USP <795> beyond-use dates", "What are the default USP <795> beyond-use dates?", "180 days for non-aqueous preparations, 14 days refrigerated for water-containing oral preparations and 30 days for water-containing topical preparations."),
  uqFc("Uniform Federal Foundations", "FDA recall classes", "What is a Class I recall?", "A recall for a product with a reasonable probability of serious adverse health consequences or death."),
];

/* ================================================================== */
/* 5. MPJE (federal law, with state-variation caveats)                 */
/* ================================================================== */
const mq = mk("mpje");
const MQ_Q: SeedQuestion[] = [
  mq({
    category: "Federal Law: Controlled Substances Act",
    topic: "DEA registration",
    difficulty: "easy",
    stem: "How long is a DEA registration for a retail pharmacy valid before it must be renewed?",
    options: [
      ["One year", "Annual renewal is not the federal rule for a pharmacy registration."],
      ["Two years", "This matches the controlled substance record-retention period, not the registration term."],
      ["Three years", "A DEA registration is valid for three years from the date it is issued."],
      ["Five years", "This is longer than the federal registration cycle."],
    ],
    correct: 2,
    rationale: "DEA registrations for practitioners and pharmacies are valid for three years, and renewal must be completed before expiration to avoid dispensing interruptions. Registration is site- and activity-specific, so a change of address or ownership generally requires a new registration. State licensure runs on a separate cycle and must also be current.",
    tags: ["DEA", "registration"],
    strategy: "Keep the DEA timeline separate from the two-year records rule and the three-year registration term.",
    takeaway: "DEA registration: valid three years, renewed by site and activity.",
  }),
  mq({
    category: "Federal Law: HIPAA and Privacy",
    topic: "Breach notification",
    difficulty: "moderate",
    stem: "A covered pharmacy discovers that a laptop containing unsecured protected health information was stolen. When must affected individuals be notified?",
    options: [
      ["Without unreasonable delay and no later than 60 days after discovery", "The HIPAA breach notification rule sets a 60-day outer limit from discovery."],
      ["Within 24 hours of discovery", "This is faster than the rule requires, although prompt notice is encouraged."],
      ["Within 90 days of discovery", "This exceeds the 60-day limit."],
      ["Only if 500 or more individuals are affected", "The 500-person threshold triggers media notice, not the duty to notify individuals."],
    ],
    correct: 0,
    rationale: "Covered entities must notify affected individuals without unreasonable delay and no later than 60 days after discovering a breach of unsecured protected health information. Breaches involving 500 or more residents of a state also require notice to prominent media and to the Secretary of Health and Human Services without unreasonable delay. The pharmacy should also document its risk assessment and any mitigation.",
    tags: ["HIPAA", "privacy", "breach"],
    strategy: "60 days is the outer limit for individual notice; 500 or more triggers media notice as well.",
    takeaway: "HIPAA breach: notify individuals within 60 days of discovery.",
  }),
  mq({
    category: "Federal Law: Food, Drug and Cosmetic Act",
    topic: "Generic substitution and the Orange Book",
    difficulty: "moderate",
    stem: "Two drug products carry an AB therapeutic equivalence rating in the FDA Orange Book. What does this mean for dispensing?",
    options: [
      ["They are pharmaceutically equivalent but not bioequivalent", "An AB rating requires bioequivalence as well as pharmaceutical equivalence."],
      ["They are considered therapeutically equivalent and may be substituted when state law permits", "The AB rating supports substitution, but state substitution law controls the practice."],
      ["They may be substituted only with the prescriber's written permission in every state", "Many states permit substitution without prior prescriber approval, subject to notification rules."],
      ["The rating applies only to biologics and biosimilars", "The Orange Book covers small-molecule drugs; biosimilars have a separate pathway."],
    ],
    correct: 1,
    rationale: "An AB rating means the products are pharmaceutically equivalent and bioequivalent, so they are expected to have the same therapeutic effect. State law governs whether and how a pharmacist may substitute, including patient consent and prescriber notification requirements. Products rated B are not considered therapeutically equivalent and should not be substituted.",
    tags: ["Orange Book", "substitution"],
    strategy: "Separate the FDA rating (is it equivalent?) from state law (may I substitute?).",
    takeaway: "AB = therapeutically equivalent; substitution still depends on state law.",
  }),
  mq({
    category: "Federal Law: PPPA, Recalls and REMS",
    topic: "REMS and safe use elements",
    difficulty: "moderate",
    stem: "Which is an example of an element to assure safe use (ETASU) in a risk evaluation and mitigation strategy?",
    options: [
      ["Dispensing the drug in a child-resistant container", "Child-resistant packaging is governed by the Poison Prevention Packaging Act, not by REMS."],
      ["Including a Medication Guide in the package", "A Medication Guide may be required, but it is not itself an ETASU."],
      ["Requiring prescriber certification and patient enrolment in a registry", "ETASU can require training, certification, restricted dispensing sites and registries, as with iPLEDGE."],
      ["Listing the drug in the Orange Book", "Orange Book listing follows approval and is unrelated to REMS."],
    ],
    correct: 2,
    rationale: "REMS may include a Medication Guide, a communication plan and, when necessary, elements to assure safe use. ETASU can restrict who may prescribe or dispense, require specific training or certification, require documentation of safe-use conditions, and enrol patients in registries, as seen with isotretinoin under iPLEDGE. Not every REMS includes ETASU.",
    tags: ["REMS", "drug safety"],
    strategy: "ETASU restricts and documents safe use; packaging and guides alone are not ETASU.",
    takeaway: "ETASU: certification, restricted distribution, registries and documented safe-use conditions.",
  }),
  mq({
    category: "Federal Law: Controlled Substances Act",
    topic: "Ordering Schedule II substances",
    difficulty: "moderate",
    stem: "A pharmacy wants two pharmacists to be able to order Schedule II controlled substances. What is the appropriate mechanism?",
    options: [
      ["Execute a power of attorney for each authorised person to sign DEA Form 222 orders", "A power of attorney lets named individuals order Schedule I and II substances for the registrant."],
      ["Obtain a separate DEA registration for each pharmacist", "Individual pharmacists do not need their own registration to order for the registered pharmacy."],
      ["Use a state pharmacy permit number on each order", "State permits do not authorise federal controlled substance ordering."],
      ["Ask the wholesaler to keep a signed letter on file", "A wholesaler letter is not the federal authorisation mechanism."],
    ],
    correct: 0,
    rationale: "A DEA Form 222 power of attorney authorises named individuals to execute Schedule I and II orders on behalf of the registrant. The registrant retains copies of the power of attorney and revokes it in writing when authority ends. Electronic ordering through CSOS uses digital certificates with a similar role-based structure.",
    tags: ["DEA forms", "controlled substances"],
    strategy: "Ordering authority for CII runs through a power of attorney or CSOS certificate.",
    takeaway: "CII ordering: power of attorney for Form 222, or CSOS digital certificates.",
  }),
  mq({
    category: "Compounding (USP 795, 797, 800)",
    topic: "Essentially a copy",
    difficulty: "difficult",
    stem: "A 503A pharmacy compounds a widely available commercial tablet into a liquid for a patient. Under what circumstance is this permitted?",
    options: [
      ["Whenever the patient pays cash for the preparation", "Payment method does not create an exemption from the copy rule."],
      ["Whenever the compounded preparation is cheaper than the commercial product", "Cost is not a recognised exception."],
      ["When there is a documented drug shortage, or the prescriber documents a clinical difference for the patient", "Federal law allows these two exceptions to the essentially-a-copy restriction."],
      ["Only if the pharmacy is registered as a 503B outsourcing facility", "503B facilities also face restrictions on essentially a copy products."],
    ],
    correct: 2,
    rationale: "A 503A pharmacy may not regularly compound a drug that is essentially a copy of a commercially available product. The exceptions are a documented shortage of the commercial product or a documented clinical difference for the identified patient, such as an allergy to an excipient. The determination must be documented and supported by the prescription.",
    tags: ["compounding", "FDCA"],
    strategy: "Essentially a copy: shortage or documented clinical difference, nothing else.",
    takeaway: "No routine copying of commercial products without a shortage or a documented clinical difference.",
  }),
  mq({
    category: "Pharmacy Practice and Dispensing",
    topic: "Partial fills",
    difficulty: "moderate",
    stem: "A patient asks the pharmacist to partially fill a Schedule II prescription and to fill the remainder later. Under federal law, by when must the remainder be dispensed?",
    options: [
      ["Within 72 hours of the partial fill", "72 hours is the limit for the remainder after an emergency oral CII order."],
      ["Within 30 days of the date the prescription was written", "A patient- or prescriber-requested partial fill must be completed within 30 days."],
      ["Within 6 months of the date written", "Six months is the federal limit for CIII-V refills, not CII partial fills."],
      ["At any time before the prescription expires under state law", "Federal rules set the 30-day limit for this partial fill."],
    ],
    correct: 1,
    rationale: "Since the 2023 DEA rule, a pharmacist may partially fill a Schedule II prescription at the request of the patient or prescriber, with the remainder dispensed within 30 days of the date the prescription was written; after that the prescription is void for the remainder. A partial fill after an emergency oral order must be completed within 72 hours. State law may impose shorter limits.",
    tags: ["Schedule II", "partial fill"],
    strategy: "Two different clocks: 30 days for patient-requested partial fills, 72 hours for emergency oral orders.",
    takeaway: "CII partial fill: remainder within 30 days (72 hours for emergency oral orders).",
  }),
  mq({
    category: "Federal Law: OBRA-90 and Patient Counseling",
    topic: "Offer to counsel",
    difficulty: "easy",
    stem: "The federal OBRA-90 offer-to-counsel requirement applies as a condition of payment to which group of patients?",
    options: [
      ["All patients receiving a prescription", "Federal OBRA-90 sets a Medicaid minimum; states may extend it more broadly."],
      ["Medicare Part D beneficiaries only", "Part D has its own medication therapy management and counselling expectations."],
      ["Veterans receiving care through the VA", "The VA has separate pharmacy counselling requirements."],
      ["Medicaid beneficiaries", "OBRA-90 was enacted as a Medicaid quality requirement."],
    ],
    correct: 3,
    rationale: "OBRA-90 established prospective drug use review and an offer to counsel as conditions for Medicaid reimbursement. Most states have extended comparable requirements to all prescriptions, so pharmacists should follow the stricter state rule. The offer and the patient's acceptance or refusal should be documented.",
    tags: ["OBRA-90", "counselling", "Medicaid"],
    strategy: "Remember that OBRA-90 was a Medicaid law; state practice acts often go further.",
    takeaway: "OBRA-90 = Medicaid minimum for DUR and offer to counsel.",
  }),
];

const mqNote = note("mpje");
const MQ_M: SeedMaterial[] = [
  mqNote(
    "Federal Law: Controlled Substances Act",
    "DEA registration",
    "Controlled Substances: A Federal Compliance Checklist",
    "Registration, records, order forms, prescription rules and the reporting deadlines that carry federal penalties.",
    8,
    `
# Controlled Substances: A Federal Compliance Checklist

## Registration and authority
- A DEA registration is site- and activity-specific and is valid for **three years**.
- Ordering Schedule I and II substances requires **DEA Form 222** or the electronic **CSOS** system; a power of attorney authorises named individuals to sign.
- Schedule III-V substances may be ordered on invoices, which must be retained.

## Records and inventory
- Take a **biennial inventory** of all controlled substances; Schedule II counts must be exact.
- Keep records **readily retrievable** for at least **two years**.
- Report theft or significant loss to the DEA field office in writing within **one business day** of discovery, then file **DEA Form 106**.
- Destroy controlled substances using **DEA Form 41** or a reverse distributor, with witnesses as required.

## Prescription requirements
| Schedule | Refills | Key rules |
|---|---|---|
| II | None | Written or electronic; emergency oral orders need a written or electronic follow-up within 7 days |
| III and IV | Up to 5 within 6 months | May be transferred once for refills, with documentation |
| V | As authorised by the prescriber and state law | Some products may be sold without a prescription under state rules |

Other federal requirements include the prescriber's DEA number, the patient's name and address, the drug, strength, dosage form, quantity, directions and the date. The pharmacist has a **corresponding responsibility** to resolve red flags before dispensing.

## Partial fills
- Patient- or prescriber-requested partial fill of a CII prescription: remainder within **30 days** of the date written.
- Partial fill after an emergency oral CII order: remainder within **72 hours**.

## State variation
States may be stricter than federal law on refills, quantity limits, days supply, prescription monitoring, security forms and reporting. When federal and state rules differ, the stricter requirement controls, and the pharmacist must know the law of the state where the patient is served.

> **High-yield / exam traps:** Form 222 orders, Form 106 reports loss, Form 41 destroys and Form 224 applies for registration. A CII prescription has no refills even if the prescriber writes "refill PRN".
`,
    "guide",
  ),
];

const mqFc = fc("mpje");
const MQ_F: SeedFlashcard[] = [
  mqFc("Federal Law: Controlled Substances Act", "DEA registration", "How long is a DEA registration valid?", "Three years."),
  mqFc("Federal Law: HIPAA and Privacy", "Breach notification", "Within what period must individuals be notified of a HIPAA breach?", "Without unreasonable delay and no later than 60 days after discovery."),
  mqFc("Federal Law: Food, Drug and Cosmetic Act", "Generic substitution and the Orange Book", "What does an AB rating in the Orange Book mean?", "The products are pharmaceutically equivalent and bioequivalent, so they are therapeutically equivalent, subject to state substitution law."),
  mqFc("Federal Law: PPPA, Recalls and REMS", "REMS and safe use elements", "What is an ETASU?", "An element to assure safe use, such as prescriber certification, restricted dispensing or patient registry enrolment."),
  mqFc("Pharmacy Practice and Dispensing", "Partial fills", "When must the remainder of a patient-requested Schedule II partial fill be dispensed?", "Within 30 days of the date the prescription was written."),
  mqFc("Federal Law: OBRA-90 and Patient Counseling", "Offer to counsel", "Which patients are covered by the federal OBRA-90 counselling requirement?", "Medicaid beneficiaries; states may extend the requirement to all patients."),
];

/* ================================================================== */
/* 6. CPJE (California pharmacy law)                                   */
/* ================================================================== */
const cq2 = mk("cpje");
const CQ2_Q: SeedQuestion[] = [
  cq2({
    category: "Community Pharmacy Practice",
    topic: "CURES reporting",
    difficulty: "moderate",
    stem: "Which statement about the California Controlled Substance Utilization Review and Evaluation System (CURES) is correct?",
    options: [
      ["Only prescribers must report dispensing data to CURES", "Dispensers, not prescribers, submit dispensing records."],
      ["Pharmacies must report each dispensing of a Schedule II, III or IV controlled substance to CURES", "California requires dispensers to report controlled substance dispensing to the CURES database."],
      ["CURES reporting is voluntary for pharmacies", "Reporting is mandatory, and failure to report can lead to discipline."],
      ["CURES covers only Schedule II substances", "The database covers Schedule II through IV and is used to identify patterns of misuse."],
    ],
    correct: 1,
    rationale: "California law requires dispensers to report specified controlled substance dispensing to CURES, and prescribers and pharmacists consult the database as required. Reporting timelines and technical requirements are set by the Department of Justice and should be verified against current guidance. CURES is a clinical tool for identifying risky patterns, not a substitute for professional judgement.",
    tags: ["CURES", "California", "controlled substances"],
    strategy: "Dispensers report; prescribers and pharmacists query.",
    takeaway: "CURES: the dispensing pharmacy reports Schedule II-IV fills.",
  }),
  cq2({
    category: "Community Pharmacy Practice",
    topic: "Prescription label requirements",
    difficulty: "moderate",
    stem: "A California pharmacy dispenses a generic equivalent of a brand-name prescription. Which element must appear on the prescription label under California law?",
    options: [
      ["The generic name of the drug dispensed", "California requires the generic name on the label when a generic is dispensed."],
      ["The brand name of the drug only", "Dispensing the generic while labelling only the brand would defeat the disclosure requirement."],
      ["The patient's diagnosis", "Diagnosis is not a required label element and raises confidentiality concerns."],
      ["The pharmacy's acquisition cost", "Cost is not a required label element."],
    ],
    correct: 0,
    rationale: "California requires the prescription label to identify the drug dispensed, including the generic name when a generic equivalent is supplied, along with the pharmacy name and address, prescription number, date, patient name, directions, prescriber and quantity. Additional patient information must be provided in a language the patient understands. Federal law sets a floor; California adds requirements.",
    tags: ["labelling", "California"],
    strategy: "Think disclosure: patients must know the actual drug they received.",
    takeaway: "California labels must show the generic name when a generic is dispensed.",
  }),
  cq2({
    category: "Community Pharmacy Practice",
    topic: "Pharmacist furnishing authority",
    difficulty: "moderate",
    stem: "A 27-year-old woman asks a California pharmacist for hormonal contraception without a prescription. Which action is most consistent with California law?",
    options: [
      ["Refuse, because hormonal contraception always requires a prescriber", "California authorises pharmacists to furnish self-administered hormonal contraception under specified conditions."],
      ["Furnish the contraceptive without any screening or documentation", "A self-screening tool, counselling and documentation are required."],
      ["Require a full pelvic examination before furnishing", "A pelvic examination is not required for this service."],
      ["Use a self-screening questionnaire, measure blood pressure when indicated, counsel the patient and furnish under the protocol", "This follows the pharmacist furnishing framework, including screening, counselling and documentation."],
    ],
    correct: 3,
    rationale: "California allows trained pharmacists to furnish self-administered hormonal contraception after a self-screening risk assessment, blood pressure measurement when indicated, and counselling about correct use, adverse effects and the need for preventive care. Documentation and, with consent, communication with the patient's primary care provider are expected. Emergency contraception is separately available without a prescription.",
    tags: ["furnishing", "contraception", "California"],
    strategy: "Furnishing authority always comes with screening, counselling and documentation.",
    takeaway: "California pharmacists may furnish hormonal contraception using a self-screening tool and protocol.",
  }),
  cq2({
    category: "Federal and California Controlled Substances",
    topic: "Security prescription forms",
    difficulty: "moderate",
    stem: "A prescriber handwrites a Schedule II prescription for a patient in California. Which requirement applies to the prescription form?",
    options: [
      ["A standard prescription pad with the prescriber's signature is sufficient", "California requires tamper-resistant security forms for handwritten Schedule II prescriptions."],
      ["The prescription must be written on a DEA Form 222", "Form 222 is an ordering document, not a prescription."],
      ["The prescription must be on a California security prescription form with a preprinted serial number", "Security prescription forms are required for Schedule II prescriptions in California."],
      ["The prescription must be notarised by the prescriber", "Notarisation is not a requirement for a controlled substance prescription."],
    ],
    correct: 2,
    rationale: "California requires Schedule II prescriptions to be written on a tamper-resistant security prescription form obtained from an approved printer, or transmitted electronically in compliance with state and federal rules. The form carries a preprinted serial number and prescriber information and must include all required prescription elements. Schedule II prescriptions cannot be refilled.",
    tags: ["Schedule II", "California", "prescription forms"],
    strategy: "For California CII: security form or compliant electronic prescription, never an ordinary pad.",
    takeaway: "California CII paper prescriptions require a serialised security prescription form.",
  }),
  cq2({
    category: "Compounding and Sterile Preparations",
    topic: "Sterile compounding licensure",
    difficulty: "moderate",
    stem: "A community pharmacy wants to begin preparing sterile intravenous admixtures. What must the pharmacy obtain from the California Board of Pharmacy?",
    options: [
      ["A sterile compounding pharmacy licence", "California requires a separate sterile compounding licence and compliance with USP <797>."],
      ["Only a DEA registration", "DEA registration is unrelated to sterile compounding authority."],
      ["A 503B outsourcing facility registration", "503B registration is a federal category for outsourcing facilities, not a state licence for a community pharmacy."],
      ["No additional authorisation beyond its community pharmacy licence", "Sterile compounding requires a specific licence in California."],
    ],
    correct: 0,
    rationale: "California requires a sterile compounding pharmacy licence for pharmacies that prepare sterile products, in addition to the community pharmacy licence. The pharmacy must meet facility, environmental monitoring, personnel training and garbing requirements under USP <797> and state regulations. Compounding records, beyond-use dating and quality assurance must be maintained.",
    tags: ["compounding", "licensure", "California"],
    strategy: "Sterile compounding is a separate licence category, not an add-on to a community pharmacy permit.",
    takeaway: "Sterile compounding in California requires a specific Board of Pharmacy licence.",
  }),
  cq2({
    category: "Licensure, Personnel and Operations",
    topic: "Pharmacy technician scope",
    difficulty: "easy",
    stem: "Which task may a licensed California pharmacy technician perform?",
    options: [
      ["Provide oral counselling to a patient starting a new inhaler", "Counselling is a pharmacist responsibility."],
      ["Prepare and label a prescription for pharmacist verification", "Technicians may perform non-discretionary preparation and labelling under supervision."],
      ["Perform the final check of a dispensed prescription", "Final verification of the completed prescription is a pharmacist duty."],
      ["Furnish naloxone without a prescription", "Furnishing under protocol is a pharmacist authority."],
    ],
    correct: 1,
    rationale: "California technicians perform non-discretionary, supervised tasks such as data entry, preparation, labelling and inventory work. They cannot counsel patients, make clinical judgements or perform the final verification of a prescription, which remains with the pharmacist. The pharmacist-in-charge is responsible for supervision and for ensuring technicians are licensed and trained.",
    tags: ["technicians", "scope of practice", "California"],
    strategy: "Technicians prepare; pharmacists verify, counsel and decide.",
    takeaway: "Technicians may prepare and label, but not counsel or perform the final check.",
  }),
  cq2({
    category: "Federal and California Controlled Substances",
    topic: "Theft and loss reporting",
    difficulty: "moderate",
    stem: "A California pharmacy discovers that a significant quantity of oxycodone is missing and suspects employee theft. Which notification is required?",
    options: [
      ["No external notification is required if the loss is documented internally", "Significant losses must be reported to regulators."],
      ["Only the wholesaler needs to be told", "The wholesaler is not the enforcement authority."],
      ["Only the prescribers whose prescriptions are involved", "Prescriber notification does not satisfy regulatory reporting duties."],
      ["Notify the DEA and the California Board of Pharmacy", "Federal and state reporting duties both apply to a significant controlled substance loss."],
    ],
    correct: 3,
    rationale: "Federal regulations require written notice to the DEA field office within one business day of discovering a theft or significant loss, followed by DEA Form 106. California law separately requires reporting to the Board of Pharmacy, and local law enforcement may also be involved. The pharmacy should secure the remaining stock, review records and document its investigation.",
    tags: ["diversion", "reporting", "California"],
    strategy: "A significant loss triggers both federal and state reporting, not just an internal review.",
    takeaway: "Controlled substance theft: DEA (one business day, then Form 106) and the California Board.",
  }),
  cq2({
    category: "Patient Profile and Medication Safety",
    topic: "Medication error reporting",
    difficulty: "easy",
    stem: "A pharmacist discovers that a patient received the wrong strength of a medication but suffered no apparent harm. What is the most appropriate response?",
    options: [
      ["Assess the patient, notify the prescriber, document the event and report it through the quality assurance programme", "Patient assessment and disclosure come first, followed by documentation and quality reporting."],
      ["Do not tell anyone because no harm occurred", "Near misses and no-harm errors still require review and system improvement."],
      ["Record the event only in a personal notebook", "The event must be documented in the pharmacy's records and quality system."],
      ["Report the event to the DEA", "The DEA regulates controlled substances, not medication errors generally."],
    ],
    correct: 0,
    rationale: "When a dispensing error reaches a patient, the pharmacist assesses for harm, contacts the prescriber, informs the patient and documents the event. California's quality assurance framework is intended to support confidential, non-punitive review of medication errors so that system causes can be corrected. Error reports supplement, but do not replace, the patient's medical record.",
    tags: ["medication safety", "quality assurance", "California"],
    strategy: "Patient first, then disclosure and documentation, then system learning.",
    takeaway: "Dispensing error: assess, notify, disclose, document and report for quality review.",
  }),
];

const cq2Note = note("cpje");
const CQ2_M: SeedMaterial[] = [
  cq2Note(
    "Community Pharmacy Practice",
    "Prescription label requirements",
    "California Dispensing and Controlled Substance Essentials",
    "The state-specific rules that differ from federal law: CURES, security forms, furnishing authority, technician scope and error reporting.",
    7,
    `
# California Dispensing and Controlled Substance Essentials

California regulates pharmacy through the Business and Professions Code and the Board of Pharmacy regulations. Federal law sets a floor; California often adds requirements.

## Prescriptions and labels
- A prescription must contain the prescriber's name, address and telephone number, the patient's name and address, the drug name, strength, quantity and directions, the date and the prescriber's signature.
- The label must identify the pharmacy, prescription number, date, patient, directions, prescriber, drug and quantity, and the **generic name** when a generic is dispensed.
- Patient information must be provided in a language the patient understands.
- **Schedule II paper prescriptions** must be on a tamper-resistant California security prescription form with a preprinted serial number, or transmitted electronically in compliance with state and federal rules. Schedule II prescriptions cannot be refilled.

## CURES
- Dispensers must report specified controlled substance dispensing (Schedule II through IV) to CURES.
- Prescribers and pharmacists query CURES as required to identify risky patterns, and documentation of the query should be retained.
- Reporting timelines are set by the Department of Justice; verify the current requirement before relying on a specific number.

## Furnishing authority
California pharmacists may furnish certain products and services under approved protocols, including self-administered hormonal contraception, naloxone, nicotine replacement and travel medications. Each protocol specifies the required screening, counselling, documentation and referral. Emergency contraception is available without a prescription.

## Personnel
- Technicians must be licensed and work under pharmacist supervision.
- Technicians may perform non-discretionary tasks such as preparation and labelling; they may not counsel, exercise clinical judgement or perform the final verification.
- The pharmacist-in-charge is responsible for compliance, security and recordkeeping.

## Safety and reporting
- A significant loss or theft of controlled substances must be reported to the DEA and the California Board of Pharmacy.
- Medication errors that reach a patient require assessment, prescriber notification, documentation and quality assurance review. California's quality assurance programme is designed for confidential, non-punitive analysis of system failures.

> **High-yield / exam traps:** California requires the generic name on the label, security prescription forms for Schedule II, a separate sterile compounding licence and CURES reporting by dispensers. Federal rules still apply, and the stricter requirement controls.
`,
  ),
];

const cq2Fc = fc("cpje");
const CQ2_F: SeedFlashcard[] = [
  cq2Fc("Community Pharmacy Practice", "CURES reporting", "Who reports to CURES, and for which schedules?", "Dispensing pharmacies report Schedule II, III and IV controlled substance dispensing."),
  cq2Fc("Community Pharmacy Practice", "Prescription label requirements", "What must a California label show when a generic is dispensed?", "The generic name of the drug, along with the other required label elements."),
  cq2Fc("Community Pharmacy Practice", "Pharmacist furnishing authority", "What is required before a California pharmacist furnishes hormonal contraception?", "A self-screening risk assessment, blood pressure when indicated, counselling and documentation under the protocol."),
  cq2Fc("Federal and California Controlled Substances", "Security prescription forms", "What form is required for a handwritten California Schedule II prescription?", "A tamper-resistant California security prescription form with a preprinted serial number."),
  cq2Fc("Compounding and Sterile Preparations", "Sterile compounding licensure", "What licence does a California pharmacy need to prepare sterile admixtures?", "A sterile compounding pharmacy licence, in addition to its community pharmacy licence."),
  cq2Fc("Licensure, Personnel and Operations", "Pharmacy technician scope", "Which prescription task must a pharmacist perform rather than a technician?", "The final verification of the dispensed prescription, along with counselling and clinical judgement."),
];

/* ================================================================== */
/* 7. COMLEX LEVEL 2                                                   */
/* ================================================================== */
const xq = mk("comlex-level-2");
const XQ_Q: SeedQuestion[] = [
  xq({
    category: "Osteopathic Principles, Practice and Manipulation",
    topic: "Somatic dysfunction (TART criteria)",
    difficulty: "easy",
    stem: "Which set of findings defines somatic dysfunction on a structural examination?",
    options: [
      ["Fever, erythema, warmth and swelling", "These are signs of inflammation or infection, not the somatic dysfunction criteria."],
      ["Pain alone with normal motion and tissue texture", "Pain without asymmetry or restriction does not establish somatic dysfunction."],
      ["Tissue texture change, asymmetry, restriction of motion and tenderness", "These four findings are the TART criteria."],
      ["Muscle atrophy, fasciculation and absent reflexes", "These suggest a neurologic or neuromuscular disorder."],
    ],
    correct: 2,
    rationale: "Somatic dysfunction is impaired or altered function of related components of the somatic system, diagnosed by tissue texture change, asymmetry, restriction of motion and tenderness (TART). It may be acute, with boggy and warm tissue, or chronic, with ropy and cool tissue. Documentation should name the region, the motion restriction and the direction of ease.",
    tags: ["OMT", "somatic dysfunction"],
    strategy: "TART is the diagnostic standard; inflammation and neurologic deficits are different frameworks.",
    takeaway: "Somatic dysfunction = TART: tissue texture, asymmetry, restriction, tenderness.",
  }),
  xq({
    category: "OMM: Diagnosis and Regional Examination",
    topic: "Fryette's principles",
    difficulty: "moderate",
    stem: "A single thoracic vertebra is found to sidebend and rotate to the same side. Which principle describes this motion?",
    options: [
      ["Fryette type II (non-neutral) mechanics", "Type II describes a single segment with sidebending and rotation to the same side."],
      ["Fryette type I (neutral) mechanics", "Type I describes a group of vertebrae with sidebending and rotation to opposite sides."],
      ["Fryette type III mechanics", "Type III is a description of a dysfunction, not a Fryette principle of coupled motion."],
      ["Respiratory-cranial mechanics", "This refers to the primary respiratory mechanism, not spinal coupling."],
    ],
    correct: 0,
    rationale: "Fryette's first principle describes neutral (type I) mechanics, in which a group of vertebrae sidebends and rotates to opposite sides. The second principle describes non-neutral (type II) mechanics at a single segment, where sidebending and rotation occur to the same side. Type II dysfunction is common in the cervical and upper thoracic spine after trauma.",
    tags: ["OMT", "spinal mechanics"],
    strategy: "One segment, same side = type II; a group, opposite sides = type I.",
    takeaway: "Type I: group, opposite. Type II: single segment, same side.",
  }),
  xq({
    category: "OMM: Indirect Techniques",
    topic: "Counterstrain",
    difficulty: "moderate",
    stem: "Which statement best describes counterstrain technique?",
    options: [
      ["A high-velocity, low-amplitude thrust through a restrictive barrier", "This describes HVLA, a direct technique."],
      ["An isometric contraction against a physician counterforce", "This describes muscle energy technique."],
      ["Repetitive passive motion through a restricted range", "This describes articulatory technique."],
      ["Positioning the segment toward the position of ease over a tender point, then holding briefly", "Counterstrain is an indirect technique using a position of ease and a tender point."],
    ],
    correct: 3,
    rationale: "Counterstrain is an indirect technique: the physician finds an anterior or posterior tender point, places the region in a position of ease that reduces the tenderness, and holds it for about 90 seconds before a slow return. It is useful for acute, painful somatic dysfunction and for patients who cannot tolerate direct techniques. Reassessment of the tender point guides treatment.",
    tags: ["OMT", "counterstrain"],
    strategy: "Indirect techniques move away from the barrier; counterstrain uses a tender point and a position of ease.",
    takeaway: "Counterstrain: indirect, position of ease, tender point, about 90 seconds.",
  }),
  xq({
    category: "Osteopathic Principles, Practice and Manipulation",
    topic: "OMT contraindications",
    difficulty: "moderate",
    stem: "Which finding is an absolute contraindication to high-velocity, low-amplitude manipulation of the cervical spine?",
    options: [
      ["Mild paraspinal muscle spasm", "Spasm is a common indication for treatment, not a contraindication."],
      ["Atlantoaxial instability or a recent cervical fracture", "Instability and fracture carry a risk of catastrophic neurologic injury with thrust techniques."],
      ["Chronic mechanical neck pain", "Chronic mechanical pain is a common indication for OMT."],
      ["A history of tension-type headache", "Tension headache is often treated with OMT and is not a contraindication."],
    ],
    correct: 1,
    rationale: "Absolute contraindications to HVLA in the cervical region include atlantoaxial instability, recent fracture or dislocation, severe osteoporosis, vertebral artery insufficiency and known malignancy or infection of the spine. Relative contraindications include anticoagulation, significant disc herniation and acute inflammatory arthritis. Alternative indirect techniques may still be appropriate.",
    tags: ["OMT", "safety", "contraindications"],
    strategy: "Ask whether a thrust could worsen a structural or vascular lesion; if yes, do not use HVLA.",
    takeaway: "No cervical HVLA with instability, fracture, severe osteoporosis or vertebrobasilar insufficiency.",
  }),
  xq({
    category: "OMM: Direct Techniques",
    topic: "Rib dysfunction",
    difficulty: "difficult",
    stem: "A patient has a tender point at the anterior angle of the fourth rib. The rib is elevated and moves poorly with exhalation. Which diagnosis best fits these findings?",
    options: [
      ["Exhalation dysfunction of the rib", "An exhalation dysfunction holds the rib low and restricts inhalation."],
      ["Inhalation dysfunction of the rib", "The rib is held in inhalation, elevated and restricted in exhalation."],
      ["First-rib inhalation dysfunction only", "The findings localise to the fourth rib, not the first rib."],
      ["Costochondritis of the fourth rib", "Costochondritis causes local tenderness but not a consistent rib motion pattern."],
    ],
    correct: 1,
    rationale: "In an inhalation dysfunction, the rib is held in a position of inhalation, sits elevated, and is restricted in exhalation; the tender point is typically at the anterior rib angle. Treatment is directed toward exhalation, often with muscle energy or rib raising. Exhalation dysfunction is the mirror image: the rib is held low and restricted in inhalation.",
    tags: ["OMT", "rib mechanics"],
    strategy: "The direction the rib is stuck is the direction of the dysfunction; it cannot move the opposite way.",
    takeaway: "Inhalation dysfunction: rib elevated, restricted exhalation.",
  }),
  xq({
    category: "Family Medicine and Preventive Medicine",
    topic: "Otitis externa",
    difficulty: "easy",
    stem: "A 4-year-old has itching and pain in the right ear that worsens when the tragus is pressed. The canal is oedematous with scant discharge, and the tympanic membrane is normal. What is the most appropriate initial treatment?",
    options: [
      ["Topical fluoroquinolone drops with dexamethasone", "Topical antibiotic with a steroid is first-line for uncomplicated otitis externa."],
      ["Oral high-dose amoxicillin", "Oral antibiotics are unnecessary for uncomplicated otitis externa."],
      ["Oral amoxicillin-clavulanate and ENT referral", "Escalation is reserved for severe or refractory cases, especially in diabetics or the immunocompromised."],
      ["Observation without treatment", "Analgesia and topical therapy are needed to relieve symptoms and speed resolution."],
    ],
    correct: 0,
    rationale: "Otitis externa is diagnosed by canal tenderness, especially with tragal pressure or manipulation of the pinna, and is usually bacterial. Topical fluoroquinolone or aminoglycoside drops with a corticosteroid are first-line, along with analgesia and keeping the canal dry. Oral antibiotics are reserved for severe disease, extension beyond the canal, or high-risk patients such as diabetics with suspected malignant otitis externa.",
    tags: ["otitis externa", "primary care", "antibiotics"],
    strategy: "Tragal tenderness localises to the canal; treat topically unless there is extension or high risk.",
    takeaway: "Uncomplicated otitis externa: topical antibiotic plus steroid and analgesia.",
  }),
  xq({
    category: "Orthopedics and Sports Medicine",
    topic: "Rotator cuff tendinopathy",
    difficulty: "moderate",
    stem: "A 52-year-old has lateral shoulder pain that worsens with overhead activity and at night when lying on the affected side. There is a painful arc between 60 and 120 degrees and a positive Neer sign, with full passive range of motion. What is the most likely diagnosis?",
    options: [
      ["Adhesive capsulitis", "Adhesive capsulitis causes global loss of passive motion, especially external rotation."],
      ["Glenohumeral osteoarthritis", "Osteoarthritis causes crepitus and restricted motion, often with radiographic change."],
      ["Subacromial impingement with rotator cuff tendinopathy", "Painful arc, night pain and a positive impingement sign with preserved passive motion fit this diagnosis."],
      ["Cervical radiculopathy", "Radicular pain follows a dermatomal pattern and is often accompanied by neck pain and neurologic findings."],
    ],
    correct: 2,
    rationale: "Subacromial impingement and rotator cuff tendinopathy produce lateral shoulder pain, a painful arc with overhead motion, night pain when lying on the affected side and positive impingement tests. Initial management is activity modification, analgesia and a structured physical therapy programme, with imaging reserved for weakness, trauma or failure to improve. A complete tear may cause pronounced weakness.",
    tags: ["shoulder", "musculoskeletal", "primary care"],
    strategy: "Preserved passive motion with a painful arc favours tendinopathy over capsular restriction.",
    takeaway: "Painful arc with full passive motion = impingement or rotator cuff tendinopathy.",
  }),
  xq({
    category: "Osteopathic Principles, Practice and Manipulation",
    topic: "OMT in the hospitalized patient",
    difficulty: "moderate",
    stem: "Which hospitalized patient should have osteopathic manipulative treatment deferred until stabilised?",
    options: [
      ["A patient with chronic low back pain who is ambulating", "Chronic stable pain is appropriate for OMT."],
      ["A patient with pneumonia who is haemodynamically stable and improving on antibiotics", "Stable pneumonia is a common setting for adjunctive OMT such as rib raising."],
      ["A postpartum patient with pelvic girdle pain", "Postpartum pelvic pain is a recognised indication for OMT."],
      ["A patient with new fever, hypotension and suspected sepsis who is awaiting resuscitation", "OMT must not delay resuscitation or investigations in an unstable patient."],
    ],
    correct: 3,
    rationale: "OMT is an adjunct, never a substitute for emergency assessment and resuscitation. It should be deferred in unstable patients, those with undiagnosed acute pathology, and anyone who cannot safely tolerate positioning. Once the patient is stabilised, OMT can support comfort, respiratory mechanics and musculoskeletal recovery alongside conventional care.",
    tags: ["OMT", "safety", "hospital medicine"],
    strategy: "If the patient needs resuscitation or urgent diagnostics, OMT waits.",
    takeaway: "No OMT in an unstable patient before resuscitation and diagnosis.",
  }),
];

const xqNote = note("comlex-level-2");
const XQ_M: SeedMaterial[] = [
  xqNote(
    "Osteopathic Principles, Practice and Manipulation",
    "Somatic dysfunction (TART criteria)",
    "Somatic Dysfunction and OMT Selection",
    "From TART findings to technique choice, with the contraindications that appear most often on exams.",
    8,
    `
# Somatic Dysfunction and OMT Selection

## Diagnosis first
Somatic dysfunction is diagnosed with **TART**:
- **T**issue texture change (boggy and warm when acute; ropy and cool when chronic)
- **A**symmetry
- **R**estriction of motion
- **T**enderness

Document the region, the segment or segments involved, the direction of the restrictive barrier and whether the dysfunction is acute or chronic. A structural examination should screen before it scans: look at posture and gait, then examine region by region.

## Fryette's principles
- **Type I (neutral):** a group of vertebrae sidebends and rotates to opposite sides; often a longer, smoother curve.
- **Type II (non-neutral):** a single segment sidebends and rotates to the same side; often acute and painful after trauma.
- **Type III:** a description of a segment that is restricted in all directions, not one of Fryette's coupling principles.

## Direct versus indirect
| Technique | Approach | Examples |
|---|---|---|
| Direct | Engage the restrictive barrier | HVLA, muscle energy, articulatory, direct myofascial release |
| Indirect | Move toward the position of ease | Counterstrain, facilitated positional release, balanced ligamentous tension |

**Muscle energy** uses a patient isometric contraction against a physician counterforce and is useful when a gentle technique is needed. **HVLA** uses a rapid, low-amplitude thrust after positioning at the barrier. **Counterstrain** uses a tender point and a position of ease held for about 90 seconds.

## Choosing a technique
- Acute, painful dysfunction: indirect techniques are often better tolerated.
- Chronic restriction with good bone quality: direct techniques are appropriate.
- Pregnancy: consider indirect techniques, positioning and pelvic techniques; avoid prone positioning later in pregnancy.
- Hospitalised patients: rib raising, lymphatic pumps, soft tissue and muscle energy can support respiratory care and comfort when the patient is stable.

## Contraindications
Absolute contraindications to HVLA include instability, recent fracture or dislocation, severe osteoporosis, vertebral artery insufficiency, and spinal infection or malignancy. Anticoagulation and significant disc disease are relative contraindications. Defer OMT entirely in an unstable patient until resuscitation and diagnosis are complete.

> **High-yield:** TART diagnoses; Fryette I is group and opposite, Fryette II is single and same side; direct engages the barrier, indirect moves away from it.
`,
    "guide",
  ),
];

const xqFc = fc("comlex-level-2");
const XQ_F: SeedFlashcard[] = [
  xqFc("Osteopathic Principles, Practice and Manipulation", "Somatic dysfunction (TART criteria)", "What does TART stand for?", "Tissue texture change, asymmetry, restriction of motion and tenderness."),
  xqFc("OMM: Diagnosis and Regional Examination", "Fryette's principles", "Describe Fryette type I mechanics.", "A group of vertebrae in neutral mechanics sidebends and rotates to opposite sides."),
  xqFc("OMM: Diagnosis and Regional Examination", "Fryette's principles", "Describe Fryette type II mechanics.", "A single segment in non-neutral mechanics sidebends and rotates to the same side."),
  xqFc("OMM: Indirect Techniques", "Counterstrain", "How is counterstrain performed?", "The region is positioned toward the position of ease over a tender point and held for about 90 seconds."),
  xqFc("Osteopathic Principles, Practice and Manipulation", "OMT contraindications", "Name absolute contraindications to cervical HVLA.", "Atlantoaxial instability, recent fracture or dislocation, severe osteoporosis, vertebrobasilar insufficiency and spinal infection or malignancy."),
  xqFc("OMM: Direct Techniques", "Rib dysfunction", "What defines an inhalation rib dysfunction?", "The rib is held elevated and is restricted in exhalation, with tenderness near the anterior rib angle."),
];

/* ================================================================== */
/* 8. UKMLA APPLIED KNOWLEDGE TEST                                     */
/* ================================================================== */
const kq = mk("ukmla");
const KQ_Q: SeedQuestion[] = [
  kq({
    category: "Acute and Emergency Medicine",
    topic: "Sepsis recognition and the sepsis six",
    difficulty: "moderate",
    stem: "A 68-year-old presents with fever, confusion and a systolic blood pressure of 88 mm Hg. Sepsis is suspected. Which action belongs to the UK Sepsis Six bundle to be completed within one hour?",
    options: [
      ["Start a dopamine infusion", "Dopamine is not part of the sepsis bundle and is rarely used as a first-line vasopressor."],
      ["Order an urgent magnetic resonance scan of the brain", "Imaging does not treat sepsis and may delay antibiotics."],
      ["Obtain blood cultures and give intravenous antibiotics", "Cultures and early antibiotics are core sepsis six elements."],
      ["Give oral paracetamol and reassess in four hours", "This delays recognition and treatment of a time-critical condition."],
    ],
    correct: 2,
    rationale: "The UK Sepsis Six comprises oxygen if required, blood cultures, intravenous antibiotics, intravenous fluid resuscitation, measurement of lactate and measurement of urine output, all within one hour. Blood cultures should be taken before antibiotics when this does not delay treatment. Escalation to a senior clinician and critical care outreach should occur in parallel.",
    tags: ["sepsis", "emergency", "UK practice"],
    strategy: "Group the bundle: oxygen, cultures, antibiotics, fluids, lactate, urine output.",
    takeaway: "Sepsis Six within one hour: cultures and antibiotics are central.",
  }),
  kq({
    category: "Clinical Pharmacology and Prescribing",
    topic: "Paracetamol overdose",
    difficulty: "moderate",
    stem: "A 22-year-old presents 6 hours after taking 25 g of paracetamol. She has no vomiting and is clinically well. What is the most appropriate management?",
    options: [
      ["Check a timed serum paracetamol level and start acetylcysteine if the level is on or above the treatment line", "Acetylcysteine is indicated by the timed level and is most effective within 8 hours."],
      ["Give activated charcoal and discharge if the level is normal", "Charcoal is most useful within 1 hour, and this patient is well beyond that window."],
      ["Wait for the liver enzymes to rise before starting treatment", "Liver enzymes may be normal early, and waiting allows hepatic injury to progress."],
      ["Give naloxone and observe for 24 hours", "Naloxone reverses opioids, not paracetamol."],
    ],
    correct: 0,
    rationale: "Paracetamol overdose is risk-assessed with a timed serum level plotted on the treatment nomogram, taking the time of ingestion and any staggered ingestion into account. Acetylcysteine should be started promptly when the level is on or above the treatment line, ideally within 8 hours of ingestion. Liver function, renal function, coagulation and glucose are monitored, and a liver unit is contacted early in severe cases.",
    tags: ["paracetamol", "toxicology", "prescribing"],
    strategy: "Timed level plus nomogram decides treatment; do not wait for liver enzymes.",
    takeaway: "Paracetamol overdose: timed level, acetylcysteine within 8 hours when indicated.",
  }),
  kq({
    category: "Acute and Emergency Medicine",
    topic: "Anaphylaxis",
    difficulty: "easy",
    stem: "An adult develops stridor, widespread urticaria and hypotension minutes after a bee sting. What is the first-line treatment?",
    options: [
      ["Intravenous chlorphenamine", "Antihistamines are adjuncts and do not reverse airway obstruction or shock."],
      ["Intramuscular adrenaline 500 micrograms of 1:1000", "IM adrenaline into the anterolateral thigh is the immediate life-saving treatment."],
      ["Nebulised salbutamol", "Salbutamol may help bronchospasm but does not treat angioedema or hypotension."],
      ["Oral prednisolone", "Steroids have a delayed onset and are not first-line in anaphylaxis."],
    ],
    correct: 1,
    rationale: "Anaphylaxis is treated immediately with intramuscular adrenaline 500 micrograms (0.5 mL of 1:1000) into the anterolateral thigh, repeated after 5 minutes if there is no improvement. Airway, breathing and circulation are supported, oxygen and intravenous fluids are given, and the patient is referred to hospital. Antihistamines and steroids are adjuncts only.",
    tags: ["anaphylaxis", "adrenaline", "emergency"],
    strategy: "Adrenaline IM is the only first-line drug; everything else is adjunctive.",
    takeaway: "Anaphylaxis: IM adrenaline 500 micrograms, repeat at 5 minutes.",
  }),
  kq({
    category: "Cardiovascular",
    topic: "Atrial fibrillation",
    difficulty: "moderate",
    stem: "A 72-year-old with newly diagnosed non-valvular atrial fibrillation has a CHA2DS2-VASc score of 3 and no bleeding risk factors. What is the recommended long-term anticoagulation?",
    options: [
      ["Aspirin 75 mg daily", "Aspirin is inferior to anticoagulation for stroke prevention in AF and is not recommended."],
      ["Clopidogrel 75 mg daily", "Clopidogrel is used after stenting or in aspirin allergy, not for AF stroke prevention."],
      ["No anticoagulation because the score is below 4", "A score of 2 or more in men and 3 or more in women generally warrants anticoagulation."],
      ["A direct oral anticoagulant such as apixaban", "NICE recommends a DOAC first-line for non-valvular AF unless a mechanical valve or moderate-severe mitral stenosis is present."],
    ],
    correct: 3,
    rationale: "For non-valvular atrial fibrillation, NICE recommends a direct oral anticoagulant as first-line when anticoagulation is indicated, with warfarin reserved for mechanical valves and moderate-to-severe mitral stenosis. The decision should weigh stroke risk against bleeding risk and patient preference. Rate or rhythm control is a separate decision.",
    tags: ["atrial fibrillation", "anticoagulation", "NICE"],
    strategy: "DOAC first-line for non-valvular AF; warfarin for mechanical valves.",
    takeaway: "AF with a raised CHA2DS2-VASc score: offer a DOAC.",
  }),
  kq({
    category: "Respiratory",
    topic: "Pulmonary embolism",
    difficulty: "moderate",
    stem: "A 45-year-old woman has pleuritic chest pain and dyspnoea two weeks after a long-haul flight. She is haemodynamically stable, and her two-level Wells score for pulmonary embolism is 5. What is the most appropriate next investigation?",
    options: [
      ["Computed tomography pulmonary angiography", "With a Wells score above 4, NICE recommends immediate CTPA rather than D-dimer."],
      ["D-dimer testing", "D-dimer is used when the Wells score is 4 or less, not when PE is likely."],
      ["Ventilation-perfusion scanning only", "V/Q scanning is reserved for situations where CTPA is unsuitable."],
      ["Transthoracic echocardiography", "Echocardiography may show right heart strain but does not diagnose PE in a stable patient."],
    ],
    correct: 0,
    rationale: "In a haemodynamically stable patient with a Wells score above 4, pulmonary embolism is likely and CTPA should be performed without prior D-dimer testing. A D-dimer is useful only when the score is 4 or less, and a negative result can exclude PE in that group. Anticoagulation is started while waiting for imaging if the clinical suspicion is high and bleeding risk is acceptable.",
    tags: ["pulmonary embolism", "imaging", "NICE"],
    strategy: "Wells above 4: go straight to CTPA. Wells 4 or less: D-dimer first.",
    takeaway: "Likely PE (Wells >4) = immediate CTPA.",
  }),
  kq({
    category: "Child Health",
    topic: "Fever in the under-fives",
    difficulty: "moderate",
    stem: "A 2-year-old has a temperature of 38.5 C, is lethargic, has mottled skin and a capillary refill time of 4 seconds. Using the NICE traffic-light system, what is the most appropriate action?",
    options: [
      ["Reassure the parents and advise fluids at home", "These are red features that require urgent assessment, not reassurance."],
      ["Arrange a routine appointment with the GP within 48 hours", "Routine review is unsafe with red features of serious illness."],
      ["Arrange emergency referral to paediatric services", "Lethargy, mottling and delayed capillary refill are red features requiring emergency assessment."],
      ["Prescribe oral antibiotics and review the next day", "Antibiotics may be needed, but the child first needs emergency assessment and investigation."],
    ],
    correct: 2,
    rationale: "The NICE traffic-light system classifies fever in children under 5 using colour, activity, respiratory, circulatory, hydration and other features. Lethargy, mottling and a capillary refill time of 3 seconds or more are red features, indicating a high risk of serious illness and the need for emergency referral. Assessment includes observations, urine testing and consideration of sepsis, meningitis and pneumonia.",
    tags: ["fever", "paediatrics", "NICE"],
    strategy: "Red features mean emergency referral, amber means urgent assessment, green means home care with safety netting.",
    takeaway: "Mottling, lethargy and delayed capillary refill are red features in the febrile child.",
  }),
  kq({
    category: "Mental Health",
    topic: "Depression",
    difficulty: "moderate",
    stem: "A 34-year-old has moderate-to-severe depression with functional impairment and no psychotic symptoms. According to NICE guidance, which is the most appropriate first-line treatment?",
    options: [
      ["An antipsychotic alone", "Antipsychotics are not first-line for uncomplicated depression."],
      ["An SSRI combined with a high-intensity psychological intervention", "For more severe depression, NICE recommends combining an antidepressant with high-intensity psychological therapy."],
      ["A benzodiazepine for 6 weeks", "Benzodiazepines are not a treatment for depression and carry dependence risk."],
      ["Electroconvulsive therapy as first-line treatment", "ECT is reserved for severe, life-threatening or treatment-resistant illness."],
    ],
    correct: 1,
    rationale: "NICE recommends a stepped-care approach. For less severe depression, a range of psychological and pharmacological options is offered; for more severe depression, an antidepressant combined with a high-intensity psychological intervention is preferred. Antidepressants should be reviewed for response and suicidal risk, especially in younger people starting treatment.",
    tags: ["depression", "NICE", "mental health"],
    strategy: "Match treatment intensity to severity: moderate-to-severe usually means combination therapy.",
    takeaway: "More severe depression: SSRI plus high-intensity psychological therapy.",
  }),
  kq({
    category: "Professional and Ethical Practice",
    topic: "Mental Capacity Act",
    difficulty: "moderate",
    stem: "An older adult with delirium refuses intravenous antibiotics for a suspected chest infection. He cannot retain the information or weigh the consequences. Under the Mental Capacity Act 2005, what is the correct approach?",
    options: [
      ["Accept the refusal because any refusal by an adult is binding", "A refusal is binding only if the patient has capacity for that decision."],
      ["Ask the next of kin to consent to treatment on his behalf", "The Act does not give next of kin the power to consent for an adult."],
      ["Assess capacity in relation to this decision and, if it is lacking, act in his best interests", "Capacity is decision-specific; if absent, treatment is given in the patient's best interests."],
      ["Treat him under section 5 of the Act after a single assessment by any staff member", "Section 5 provides protection for acts done in best interests, but a proper capacity assessment and best-interests decision are still required."],
    ],
    correct: 2,
    rationale: "The Mental Capacity Act applies a two-stage test: does the patient have an impairment or disturbance of mind or brain, and does that mean they cannot understand, retain, weigh or communicate the decision? Capacity is decision-specific and time-specific. If it is lacking, the decision is made in the patient's best interests after considering the person's wishes, beliefs and values and, where appropriate, consulting those close to them.",
    tags: ["capacity", "ethics", "law"],
    strategy: "Capacity assessment comes before best-interests decision-making; relatives do not consent for adults.",
    takeaway: "MCA 2005: assess capacity for the specific decision, then act in best interests.",
  }),
];

const kqNote = note("ukmla");
const KQ_M: SeedMaterial[] = [
  kqNote(
    "Acute and Emergency Medicine",
    "Sepsis recognition and the sepsis six",
    "Sepsis, NEWS2 and the Sepsis Six",
    "How the UK recognises deterioration early and what must happen in the first hour of suspected sepsis.",
    6,
    `
# Sepsis and the Deteriorating Patient

## Recognition
**Sepsis** is life-threatening organ dysfunction caused by a dysregulated host response to infection. A patient can be septic without a high temperature, particularly if older, immunosuppressed or on beta blockers.

**NEWS2** aggregates respiratory rate, oxygen saturation, supplemental oxygen, temperature, systolic blood pressure, pulse and level of consciousness.
- A total score of 5 or more is a key trigger for urgent review.
- A single parameter of 3 is also concerning.
- A score of 7 or more indicates a medical emergency.

## Source and features
Think of the likely source: chest, urine, abdomen, skin and soft tissue, line or meninges. Red flags include mottled or ashen skin, non-blanching rash, lactate of 2 mmol/L or more, urine output below 0.5 mL/kg/hour, new confusion and systolic blood pressure below 90 mm Hg.

## The Sepsis Six (within one hour)
1. Give high-flow oxygen if required, targeting 94-98% (88-92% in COPD if indicated).
2. Take blood cultures, ideally before antibiotics.
3. Give intravenous broad-spectrum antibiotics.
4. Give intravenous fluid resuscitation.
5. Measure serum lactate.
6. Measure urine output and start a fluid balance chart.

Escalate to a senior clinician and critical care outreach in parallel using SBAR. Senior review decides on source control, vasopressors and the level of care.

## Common exam traps
- Do not delay antibiotics to obtain cultures if cultures are difficult.
- A normal temperature does not exclude sepsis.
- A normal lactate does not exclude sepsis, and a raised lactate is not always sepsis.
- Fluid resuscitation is a bolus, not a slow maintenance infusion.

> **High-yield:** Sepsis Six = oxygen, cultures, antibiotics, fluids, lactate, urine output, all within one hour. NEWS2 of 5 or more triggers urgent review and 7 or more is an emergency.
`,
  ),
];

const kqFc = fc("ukmla");
const KQ_F: SeedFlashcard[] = [
  kqFc("Acute and Emergency Medicine", "Sepsis recognition and the sepsis six", "List the six elements of the UK Sepsis Six.", "Oxygen if needed, blood cultures, IV antibiotics, IV fluids, serum lactate and urine output measurement."),
  kqFc("Acute and Emergency Medicine", "Anaphylaxis", "What is the first-line treatment of anaphylaxis in an adult?", "Intramuscular adrenaline 500 micrograms of 1:1000 into the anterolateral thigh, repeated after 5 minutes if needed."),
  kqFc("Clinical Pharmacology and Prescribing", "Paracetamol overdose", "When is acetylcysteine indicated after a paracetamol overdose?", "When the timed serum level is on or above the nomogram treatment line, ideally starting within 8 hours."),
  kqFc("Cardiovascular", "Atrial fibrillation", "Which anticoagulant is first-line for non-valvular atrial fibrillation in the UK?", "A direct oral anticoagulant; warfarin is reserved for mechanical valves and moderate-severe mitral stenosis."),
  kqFc("Respiratory", "Pulmonary embolism", "What is the next investigation when the two-level Wells score is above 4?", "Immediate CT pulmonary angiography, without D-dimer testing."),
  kqFc("Child Health", "Fever in the under-fives", "What action do red features in the NICE fever traffic light require?", "Emergency referral to paediatric services for assessment."),
];

/* ================================================================== */
/* 9. PLAB 1                                                           */
/* ================================================================== */
const lq = mk("plab");
const LQ_Q: SeedQuestion[] = [
  lq({
    category: "Cardiology",
    topic: "ST-elevation myocardial infarction",
    difficulty: "easy",
    stem: "A 58-year-old man has 2 hours of crushing central chest pain and ST elevation in leads II, III and aVF. What is the most appropriate immediate management?",
    options: [
      ["Sublingual glyceryl trinitrate alone and observe", "Nitrates relieve pain but do not restore coronary flow."],
      ["Aspirin 300 mg chewed and immediate referral for primary percutaneous coronary intervention", "Aspirin plus timely primary PCI is the standard of care for STEMI."],
      ["Oral anticoagulation and discharge for outpatient follow-up", "This is an acute emergency requiring reperfusion, not outpatient management."],
      ["Intravenous antibiotics and a chest radiograph", "There is no evidence of infection, and this delays reperfusion."],
    ],
    correct: 1,
    rationale: "STEMI is treated with urgent reperfusion. Primary PCI is preferred when it can be delivered within 90-120 minutes; otherwise, fibrinolysis is considered if there are no contraindications. Aspirin 300 mg is given as early as possible, with a P2Y12 inhibitor and anticoagulation per the local protocol. Oxygen is given only if hypoxaemic.",
    tags: ["STEMI", "reperfusion", "emergency"],
    strategy: "Aspirin then reperfusion; the clock starts at first medical contact.",
    takeaway: "STEMI: aspirin 300 mg plus primary PCI.",
  }),
  lq({
    category: "Neurology",
    topic: "Acute ischaemic stroke",
    difficulty: "moderate",
    stem: "A 65-year-old has sudden right-sided weakness and expressive dysphasia that began 2 hours ago. Non-contrast CT excludes haemorrhage and there are no contraindications. What is the most appropriate treatment?",
    options: [
      ["Aspirin 300 mg immediately by mouth", "Aspirin is given after 24 hours if thrombolysis is used, not before it."],
      ["Oral anticoagulation with warfarin", "Warfarin is not used acutely and would increase haemorrhagic risk."],
      ["Intravenous corticosteroids", "Steroids are used for cerebral oedema from tumours or abscesses, not ischaemic stroke."],
      ["Intravenous alteplase", "Thrombolysis is indicated within 4.5 hours of onset after haemorrhage is excluded."],
    ],
    correct: 3,
    rationale: "Intravenous thrombolysis with alteplase is indicated for selected patients within 4.5 hours of ischaemic stroke onset once intracranial haemorrhage is excluded, and mechanical thrombectomy is considered for large-vessel occlusion. Blood pressure, glucose and swallowing must be assessed, and antiplatelet therapy is usually started 24 hours after thrombolysis. Stroke units improve outcomes.",
    tags: ["stroke", "thrombolysis", "emergency"],
    strategy: "Time window plus excluded haemorrhage equals thrombolysis; aspirin waits 24 hours afterwards.",
    takeaway: "Ischaemic stroke within 4.5 hours: consider IV thrombolysis.",
  }),
  lq({
    category: "Endocrinology and Diabetes",
    topic: "Diabetic ketoacidosis",
    difficulty: "moderate",
    stem: "A 19-year-old with type 1 diabetes has diabetic ketoacidosis, a glucose of 30 mmol/L, a blood pressure of 95/60 mm Hg and a potassium of 5.4 mmol/L. What is the first step in management?",
    options: [
      ["Give intravenous 0.9% sodium chloride", "Volume resuscitation with isotonic saline is the first priority in DKA."],
      ["Give an intravenous insulin bolus before any fluids", "Insulin before fluids worsens hypotension and does not correct the dehydration."],
      ["Give intravenous sodium bicarbonate", "Bicarbonate is reserved for severe acidosis and is not routine."],
      ["Give intramuscular glucagon", "Glucagon raises glucose and is used for hypoglycaemia, not DKA."],
    ],
    correct: 0,
    rationale: "DKA management begins with isotonic fluid resuscitation, followed by a fixed-rate insulin infusion, potassium replacement guided by serial levels and treatment of the precipitant. Insulin is started after fluids and after potassium is confirmed to be adequate; total body potassium is depleted even when the serum level is normal or high. Glucose, ketones, potassium and the anion gap guide ongoing care.",
    tags: ["DKA", "fluids", "electrolytes"],
    strategy: "ABCs and fluids first in DKA; insulin comes after volume and potassium assessment.",
    takeaway: "DKA: fluids first, then insulin, replace potassium, treat the trigger.",
  }),
  lq({
    category: "Obstetrics",
    topic: "Ectopic pregnancy",
    difficulty: "moderate",
    stem: "A 28-year-old has 6 weeks of amenorrhoea, lower abdominal pain, a positive pregnancy test, a blood pressure of 90/55 mm Hg and free fluid on ultrasound. What is the most appropriate management?",
    options: [
      ["Single-dose intramuscular methotrexate", "Methotrexate is for stable, small, unruptured ectopic pregnancies without fetal cardiac activity."],
      ["Expectant management with serial human chorionic gonadotrophin levels", "Haemodynamic instability and free fluid suggest rupture and require surgery."],
      ["Anti-D immunoglobulin and outpatient review", "Anti-D does not treat the ectopic pregnancy or the bleeding."],
      ["Urgent surgical management, usually laparoscopy or laparotomy", "Ruptured ectopic pregnancy with instability is a surgical emergency."],
    ],
    correct: 3,
    rationale: "A positive pregnancy test, pelvic pain, haemodynamic instability and free fluid indicate a ruptured ectopic pregnancy, which requires urgent surgery and blood product resuscitation. Methotrexate is reserved for stable patients with a small, unruptured ectopic pregnancy and no fetal cardiac activity. Anti-D is given to Rh-negative women where appropriate but does not treat the condition.",
    tags: ["ectopic pregnancy", "obstetrics", "emergency"],
    strategy: "Unstable ectopic = surgery; stable and small = methotrexate may be considered.",
    takeaway: "Ruptured ectopic pregnancy is a surgical emergency.",
  }),
  lq({
    category: "Paediatrics and Neonatology",
    topic: "Child safeguarding",
    difficulty: "moderate",
    stem: "A 9-month-old is brought with a spiral fracture of the femur and bruises of different ages on the trunk and ears. The parents give inconsistent explanations. What is the most appropriate immediate action?",
    options: [
      ["Admit the child, involve the paediatric safeguarding team and document the findings", "Safeguarding the child and documenting objectively are the immediate priorities."],
      ["Discharge with analgesia and arrange a follow-up in a week", "Discharge would leave a potentially abused infant at risk."],
      ["Accept the parents' explanation if it sounds plausible", "Inconsistent explanations and injury patterns raise safeguarding concerns regardless of plausibility."],
      ["Report to the police without any clinical assessment", "The child still needs medical assessment and safeguarding processes; the police are involved through those processes."],
    ],
    correct: 0,
    rationale: "Femoral fractures in non-ambulatory infants, bruises in protected sites and inconsistent histories are red flags for physical abuse. The child should be admitted for assessment, a skeletal survey and safeguarding review, with objective documentation of injuries and quotations from carers. Local safeguarding procedures guide referral to children's social care and the police.",
    tags: ["safeguarding", "paediatrics", "ethics"],
    strategy: "Protect the child first, then document and refer through safeguarding pathways.",
    takeaway: "Suspected non-accidental injury: admit, assess, document and refer.",
  }),
  lq({
    category: "Ethics, Law and Communication",
    topic: "Consent in young people",
    difficulty: "moderate",
    stem: "A 15-year-old asks for contraceptive advice and treatment and does not want her parents informed. She understands the options and the risks. Under UK law, what is the most appropriate response?",
    options: [
      ["Refuse treatment until a parent gives consent", "Parental consent is not always required if the young person is Gillick competent."],
      ["Provide confidential advice and treatment if she is assessed as Gillick competent", "Gillick competence allows a young person to consent to their own treatment."],
      ["Inform her parents regardless of her wishes", "Confidentiality can be maintained when competence is established, unless there is a safeguarding concern."],
      ["Apply to the court for an order before providing advice", "Court involvement is not required for a competent young person."],
    ],
    correct: 1,
    rationale: "A young person under 16 may consent to treatment if they have sufficient understanding and intelligence to comprehend the proposed treatment, known as Gillick competence. Confidentiality should be respected, although the clinician should encourage the young person to involve a parent. Safeguarding concerns, such as coercion or abuse, override confidentiality.",
    tags: ["consent", "Gillick", "confidentiality"],
    strategy: "Competence, not chronological age alone, determines consent in under-16s.",
    takeaway: "Gillick competence permits confidential treatment of a capable under-16.",
  }),
  lq({
    category: "General Surgery and Trauma",
    topic: "Postoperative fever",
    difficulty: "moderate",
    stem: "A 62-year-old is day 5 after an anterior resection. He has a temperature of 38.8 C, a heart rate of 118/min and increasing abdominal pain. What is the most likely diagnosis?",
    options: [
      ["Atelectasis", "Atelectasis typically causes fever in the first 24-48 hours and is rarely the cause by day 5."],
      ["Urinary tract infection", "A urinary source is possible but does not explain increasing abdominal pain after colorectal surgery."],
      ["Deep vein thrombosis", "DVT can cause tachycardia and low-grade fever but not localised abdominal pain."],
      ["Anastomotic leak with intra-abdominal collection", "Tachycardia, fever and abdominal pain around day 5 after colorectal surgery suggest a leak."],
    ],
    correct: 3,
    rationale: "Anastomotic leak typically presents around days 5-7 with tachycardia, fever, abdominal pain, rising inflammatory markers and sometimes peritonitis. CT with contrast identifies a collection or free fluid, and management includes antibiotics, drainage and sometimes reoperation. A normal early CT does not exclude a leak if the clinical picture is concerning.",
    tags: ["postoperative", "anastomotic leak", "surgery"],
    strategy: "Use the postoperative clock but let the localising signs override it.",
    takeaway: "Day 5 after colorectal surgery with tachycardia and abdominal pain: suspect an anastomotic leak.",
  }),
  lq({
    category: "Anaesthesia and Intensive Care",
    topic: "Hyperkalaemia",
    difficulty: "moderate",
    stem: "A patient has a potassium of 7.2 mmol/L and an ECG showing a widened QRS complex. What is the first drug to give?",
    options: [
      ["Intravenous calcium gluconate", "Calcium stabilises the myocardium immediately, before potassium is shifted or removed."],
      ["Intravenous insulin with dextrose", "Insulin shifts potassium into cells but does not protect the myocardium immediately."],
      ["Nebulised salbutamol", "Salbutamol shifts potassium but has a slower onset than calcium."],
      ["Oral sodium zirconium cyclosilicate", "Potassium binders act over hours and have no role in an emergency with ECG changes."],
    ],
    correct: 0,
    rationale: "Hyperkalaemia with ECG changes is a cardiac emergency. Intravenous calcium gluconate or calcium chloride stabilises the myocardium within minutes, while insulin with dextrose and nebulised salbutamol shift potassium into cells. Definitive removal follows with fluids, diuretics, binders or dialysis, and the cause is treated. Continuous cardiac monitoring is essential.",
    tags: ["hyperkalaemia", "emergency", "ECG"],
    strategy: "Calcium protects the heart, insulin shifts potassium, dialysis removes it.",
    takeaway: "Hyperkalaemia with ECG changes: calcium first.",
  }),
];

const lqNote = note("plab");
const LQ_M: SeedMaterial[] = [
  lqNote(
    "Emergency Medicine and Acute Care",
    "Advanced life support algorithms",
    "The First Ten Minutes: A Structured Approach to Acute Emergencies",
    "ABCDE assessment plus the immediate drug and dose for the emergencies PLAB tests most often.",
    7,
    `
# The First Ten Minutes

## ABCDE
- **Airway:** assess patency, voice, stridor, secretions. Use airway adjuncts and call for anaesthetic help early.
- **Breathing:** rate, saturations, chest expansion, breath sounds, percussion.
- **Circulation:** pulse, blood pressure, capillary refill, warmth, urine output, bleeding.
- **Disability:** GCS or ACVPU, pupils, glucose, focal neurology.
- **Exposure:** temperature, rash, wounds, abdomen, back.

Treat each problem as it is found. Reassess after every intervention and call for senior help early.

## Emergencies and immediate treatment
| Emergency | Immediate action |
|---|---|
| Anaphylaxis | IM adrenaline 500 micrograms (0.5 mL of 1:1000), repeat at 5 minutes |
| Tension pneumothorax | Needle decompression, then chest drain |
| STEMI | Aspirin 300 mg, primary PCI |
| Acute stroke within 4.5 hours | IV thrombolysis after excluding haemorrhage |
| DKA | Isotonic fluids, then fixed-rate insulin, potassium replacement |
| Hyperkalaemia with ECG changes | IV calcium gluconate, then insulin-dextrose |
| Status epilepticus | IV lorazepam, repeat once, then phenytoin or levetiracetam |
| Sepsis | Sepsis Six within one hour |
| Opioid overdose | Naloxone, titrated to respiratory rate |
| Hypoglycaemia in an unconscious patient | IV glucose or IM glucagon |

## Communication
Use SBAR (Situation, Background, Assessment, Recommendation) when escalating. Document the time of onset, the treatment given and the response.

## Exam traps
- Do not give a beta blocker in cocaine-related chest pain until other measures are in place.
- Do not give nitrates in right ventricular infarction or after recent sildenafil.
- Do not delay antibiotics for cultures in septic shock.
- Do not give aspirin before imaging in suspected stroke.

> **High-yield:** ABCDE first, then the specific antidote or reperfusion. State the drug, dose and route in your answer.
`,
  ),
];

const lqFc = fc("plab");
const LQ_F: SeedFlashcard[] = [
  lqFc("Cardiology", "ST-elevation myocardial infarction", "What is the immediate treatment of STEMI?", "Aspirin 300 mg chewed plus primary PCI within 90-120 minutes, or fibrinolysis if PCI is unavailable and there are no contraindications."),
  lqFc("Neurology", "Acute ischaemic stroke", "Within what time window is IV thrombolysis considered for ischaemic stroke?", "Within 4.5 hours of symptom onset, after intracranial haemorrhage is excluded."),
  lqFc("Endocrinology and Diabetes", "Diabetic ketoacidosis", "What is the first step in DKA management?", "Isotonic fluid resuscitation with 0.9% sodium chloride."),
  lqFc("Obstetrics", "Ectopic pregnancy", "Which ectopic pregnancies may be treated with methotrexate?", "Stable, small, unruptured ectopic pregnancies with no fetal cardiac activity and reliable follow-up."),
  lqFc("Paediatrics and Neonatology", "Child safeguarding", "What should you do when non-accidental injury is suspected?", "Admit the child, involve the safeguarding team, document objectively and follow local safeguarding procedures."),
  lqFc("Anaesthesia and Intensive Care", "Hyperkalaemia", "What is the first treatment for hyperkalaemia with ECG changes?", "Intravenous calcium gluconate to stabilise the myocardium, followed by potassium-shifting and removing measures."),
];

/* Aggregate exports consumed by lib/seed/run.ts ---------------------- */
export const STARTER_QUESTIONS_EXPANSION: SeedQuestion[] = [
  ...NS_Q,
  ...PQ_Q,
  ...CQ_Q,
  ...UQ_Q,
  ...MQ_Q,
  ...CQ2_Q,
  ...XQ_Q,
  ...KQ_Q,
  ...LQ_Q,
];
export const STARTER_MATERIALS_EXPANSION: SeedMaterial[] = [
  ...NS_M,
  ...PQ_M,
  ...CQ_M,
  ...UQ_M,
  ...MQ_M,
  ...CQ2_M,
  ...XQ_M,
  ...KQ_M,
  ...LQ_M,
];
export const STARTER_FLASHCARDS_EXPANSION: SeedFlashcard[] = [
  ...NS_F,
  ...PQ_F,
  ...CQ_F,
  ...UQ_F,
  ...MQ_F,
  ...CQ2_F,
  ...XQ_F,
  ...KQ_F,
  ...LQ_F,
];
