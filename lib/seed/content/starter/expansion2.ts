/**
 * Second starter expansion: ABIM, ABFM and the academic / professional modules that still
 * had fewer than ten seeded items. Original writing only; every item is a single-best-answer
 * question with a full explanation.
 */
import type { SeedQuestion } from "@/lib/questions/types";
import type { SeedMaterial, SeedFlashcard } from "../materials";

type Diff = "easy" | "moderate" | "difficult";
type O = [string, string];
const IDS = ["a", "b", "c", "d", "e"];

function mk(exam: string) {
  return (category: string, topic: string, difficulty: Diff, stem: string, options: O[], correct: number, rationale: string, strategy: string, takeaway: string, tags: string[] = []): SeedQuestion => ({
    exam,
    category,
    topic,
    type: "mcq",
    difficulty,
    stem,
    content: { options: options.map(([text], i) => ({ id: IDS[i], text })) },
    answer: { correct: IDS[correct] },
    rationale,
    optionExplanations: Object.fromEntries(options.map(([, e], i) => [IDS[i], e])),
    extras: { whyCorrect: options[correct][1], strategy, keyTakeaway: takeaway },
    tags,
  });
}

const note = (exam: string) => (category: string, topic: string, title: string, summary: string, body: string): SeedMaterial => ({
  exam, category, topic, kind: "notes", title, summary, body: body.trim() + "\n", durationMinutes: 7,
});
const card = (exam: string) => (category: string, topic: string, front: string, back: string): SeedFlashcard => ({ exam, category, topic, front, back });

/* ---------------- ABIM ---------------- */
const abim = mk("abim");
const ABIM_Q: SeedQuestion[] = [
  abim("Endocrinology", "Diabetic ketoacidosis", "moderate",
    "A 24-year-old with type 1 diabetes is admitted with vomiting, abdominal pain and glucose 486 mg/dL. Venous pH is 7.12, bicarbonate 9 mEq/L and potassium 5.1 mEq/L. What is the most appropriate first step?",
    [["Begin an isotonic saline infusion", "Volume depletion is the immediate life threat in DKA; isotonic crystalloid restores perfusion before insulin and potassium protocols."], ["Give intravenous sodium bicarbonate", "Bicarbonate is reserved for severe acidemia and is not routine; it can worsen potassium shifts."], ["Start a fixed-rate insulin infusion immediately", "Insulin can be started after fluids; giving it before volume resuscitation worsens hypotension and potassium shifts."], ["Give intravenous potassium before any other therapy", "Potassium is already 5.1 mEq/L; replacement is guided by serial potassium and urine output."]],
    0,
    "DKA management starts with isotonic fluid resuscitation, then a fixed-rate insulin infusion, potassium replacement when potassium is below 5.3 mEq/L and careful monitoring of glucose, potassium, phosphate and acid–base status. Bicarbonate is not routine.",
    "Put airway/volume first in every endocrine emergency, then the hormone-specific drug.",
    "DKA: fluids first, then insulin; check potassium before replacing.", ["DKA", "endocrinology"]),
  abim("Hematology", "Heparin-induced thrombocytopenia", "moderate",
    "A patient who received unfractionated heparin for 6 days has a platelet count that fell from 240,000 to 70,000/µL and new right-leg pain. What is the best next step?",
    [["Stop heparin and start argatroban", "HIT is immune-mediated and prothrombotic; all heparin must stop and a non-heparin anticoagulant such as argatroban is started."], ["Continue heparin and monitor platelets", "Continuing heparin can cause life-threatening thrombosis."], ["Transfuse platelets to keep the count above 100,000/µL", "Platelet transfusion is generally avoided because it can fuel thrombosis."], ["Start warfarin alone immediately", "Warfarin alone can cause venous limb gangrene in acute HIT; it is started later after platelet recovery."]],
    0,
    "A greater than 50% platelet fall after 5–10 days of heparin suggests HIT. Stop all heparin, start a non-heparin anticoagulant and confirm with an anti-PF4 antibody assay. Warfarin is overlapped only after platelet recovery.",
    "Think HIT whenever platelets fall after day 5 of heparin, even without bleeding.",
    "HIT is a clotting disorder: stop heparin, start argatroban or fondaparinux.", ["HIT", "anticoagulation"]),
  abim("Pulmonology", "COPD exacerbation", "easy",
    "A 68-year-old with severe COPD is breathless with an oxygen saturation of 84%. Which oxygen target is most appropriate?",
    [["88–92%", "In chronic hypercapnic COPD, a target of 88–92% preserves oxygenation while avoiding excessive oxygen-induced hypercapnia."], ["95–100%", "High inspired oxygen can worsen carbon dioxide retention in some COPD patients."], ["80–85%", "This is below the usual target and risks tissue hypoxia."], ["100% until the saturation is normal", "Normalisation is unnecessary and can be harmful in chronic CO2 retainers."]],
    0,
    "Use controlled oxygen to a target saturation of 88–92% in patients at risk of hypercapnic respiratory failure, then add non-invasive ventilation if acidosis persists.",
    "Remember the COPD target is lower than the usual 94–98% target.",
    "COPD oxygen target: 88–92%.", ["COPD", "oxygen"]),
  abim("Gastroenterology", "Cirrhosis with ascites", "difficult",
    "A 55-year-old with alcohol-related cirrhosis has tense ascites despite a low-sodium diet. What is the preferred initial diuretic regimen?",
    [["Spironolactone plus furosemide", "Combined aldosterone antagonism and loop diuresis is the standard initial regimen; the ratio is usually 100 mg spironolactone to 40 mg furosemide."], ["Furosemide alone", "Loop diuretic alone is less effective because secondary hyperaldosteronism drives sodium retention."], ["Hydrochlorothiazide alone", "Thiazides are not first-line for cirrhotic ascites and can worsen hyponatremia."], ["Mannitol infusion", "Mannitol is not used for chronic ascites management."]],
    0,
    "Sodium restriction plus spironolactone and furosemide is first-line. Monitor weight, renal function, sodium and potassium; large-volume paracentesis is used for refractory or tense ascites.",
    "Ascites = aldosterone excess. Block it with spironolactone and add a loop diuretic.",
    "First-line ascites therapy: spironolactone + furosemide.", ["cirrhosis", "ascites"]),
];

/* ---------------- ABFM ---------------- */
const abfm = mk("abfm");
const ABFM_Q: SeedQuestion[] = [
  abfm("Pediatrics", "Acute otitis media", "easy",
    "A 2-year-old has a bulging, erythematous tympanic membrane, fever and ear pain. There is no allergy. What is the first-line antibiotic?",
    [["High-dose amoxicillin", "Amoxicillin covers the common pathogens (Streptococcus pneumoniae, Haemophilus influenzae, Moraxella) and is first-line for uncomplicated AOM."], ["Azithromycin", "Macrolides have high pneumococcal resistance and are reserved for penicillin allergy."], ["Ciprofloxacin ear drops", "Topical quinolones are used for otorrhea with a perforation, not first-line intact AOM."], ["Trimethoprim–sulfamethoxazole", "TMP-SMX has limited pneumococcal coverage and is not first-line."]],
    0,
    "High-dose amoxicillin is first-line. Consider amoxicillin–clavulanate for recent antibiotics, purulent conjunctivitis or treatment failure. Analgesia is essential.",
    "For uncomplicated AOM with no allergy, choose amoxicillin.",
    "AOM first-line: high-dose amoxicillin plus analgesia.", ["otitis media", "pediatrics"]),
  abfm("Obstetrics", "Hypertension in pregnancy", "moderate",
    "A 32-week pregnant patient has a blood pressure of 168/112 mmHg and a headache. Which antihypertensive is preferred for acute control?",
    [["Labetalol", "Labetalol is a preferred agent for severe hypertension in pregnancy; hydralazine and nifedipine are alternatives."], ["Lisinopril", "ACE inhibitors are contraindicated in pregnancy due to fetal renal and other toxicity."], ["Atenolol", "Atenolol is associated with growth restriction and is avoided."], ["Sodium nitroprusside", "Nitroprusside is reserved for extreme refractory cases because of cyanide risk."]],
    0,
    "Severe hypertension in pregnancy requires urgent treatment to prevent stroke; labetalol, hydralazine or nifedipine are used. Magnesium sulfate is for seizure prophylaxis in preeclampsia, not for blood pressure alone.",
    "Know pregnancy-safe antihypertensives: labetalol, hydralazine, nifedipine.",
    "Acute severe hypertension in pregnancy: labetalol first-line.", ["preeclampsia", "pregnancy"]),
  abfm("Preventive care", "Colorectal cancer screening", "easy",
    "A 45-year-old with average risk and no symptoms asks when colorectal cancer screening should begin. What should the clinician recommend?",
    [["Begin screening now at age 45", "Guidelines now recommend starting average-risk screening at 45, using colonoscopy or a stool-based test."], ["Wait until age 50", "The previous age-50 threshold has been lowered to 45 for average-risk adults."], ["Screen only if there is a family history", "Average-risk adults still need screening; family history modifies the start age and method."], ["Use CT colonography every year", "CT colonography is repeated every 5 years, not annually, and colonoscopy remains the reference standard."]],
    0,
    "Average-risk colorectal cancer screening starts at 45. Options include colonoscopy every 10 years, annual FIT, stool DNA every 1–3 years, CT colonography every 5 years or flexible sigmoidoscopy.",
    "Updated prevention thresholds are commonly tested: colorectal screening begins at 45.",
    "Average-risk CRC screening starts at 45.", ["screening", "colorectal"]),
  abfm("Rheumatology", "Acute gout", "moderate",
    "A 58-year-old with hypertension and CKD stage 3 has an acutely swollen, red first metatarsophalangeal joint. Which treatment is safest for the flare?",
    [["Intra-articular corticosteroid", "Intra-articular corticosteroid gives rapid local relief with less systemic NSAID or colchicine risk in CKD."], ["High-dose ibuprofen", "NSAIDs can precipitate kidney injury in CKD and raise blood pressure."], ["Allopurinol alone during the flare", "Urate-lowering therapy does not treat the acute flare and can mobilise urate; it is not used alone for acute pain."], ["Aspirin 650 mg every 4 hours", "Aspirin has complex urate effects and GI bleeding risk; it is not the treatment of choice."]],
    0,
    "Acute gout options include NSAIDs, colchicine or corticosteroids. In CKD, intra-articular steroid avoids systemic NSAID/colchicine toxicity. Urate-lowering therapy is titrated later with prophylaxis.",
    "Match the flare treatment to renal function: intra-articular steroid is safest in CKD.",
    "Acute gout in CKD: local corticosteroid, avoid NSAIDs.", ["gout", "CKD"]),
];

/* ---------------- MCAT ---------------- */
const mcat = mk("mcat");
const MCAT_Q: SeedQuestion[] = [
  mcat("Biological and Biochemical Foundations", "Enzyme kinetics", "moderate",
    "An enzyme has a high Km for substrate X and a low Km for substrate Y. What does this imply?",
    [["The enzyme has a higher affinity for Y than for X", "Km is inversely related to substrate affinity; a lower Km indicates tighter binding/higher affinity."], ["The enzyme has a higher Vmax for X", "Km is independent of Vmax and does not determine maximal velocity."], ["X is a competitive inhibitor of the enzyme", "A substrate's Km does not make it an inhibitor."], ["The enzyme is saturated at a lower concentration of X", "A high Km means a higher substrate concentration is needed to reach half-saturation."]],
    0,
    "Km is the substrate concentration at half Vmax. A low Km reflects high affinity; a high Km reflects low affinity. Vmax and Km are separate kinetic parameters.",
    "Km is about affinity, not speed: low Km = tight binding.",
    "Lower Km means higher substrate affinity.", ["enzyme kinetics", "km"]),
  mcat("Chemical and Physical Foundations", "Thermodynamics", "easy",
    "A reaction has a positive ΔH and a positive ΔS. Under what condition is it spontaneous?",
    [["At high temperature", "ΔG = ΔH − TΔS. When both terms are positive, a sufficiently high T makes TΔS exceed ΔH and ΔG negative."], ["At low temperature", "Low temperature makes the positive ΔH dominate, so ΔG is positive."], ["At all temperatures", "The signs oppose each other, so spontaneity depends on temperature."], ["Never", "The entropy term can overcome enthalpy at high temperature."]],
    0,
    "Use ΔG = ΔH − TΔS. A positive ΔH opposes spontaneity while a positive ΔS favours it, so high temperature can make the reaction spontaneous.",
    "When ΔH and ΔS have the same sign, temperature decides.",
    "Positive ΔH and ΔS: spontaneous only at high T.", ["thermodynamics", "gibbs"]),
  mcat("Critical Analysis and Reasoning Skills", "Argument structure", "moderate",
    "A passage argues that urban tree planting improves mental health because residents of greener neighbourhoods report lower stress. Which statement most weakens the argument?",
    [["Residents who choose greener neighbourhoods may already have lower stress and higher incomes", "Self-selection and income are confounders that could explain both the greener neighbourhood and lower stress."], ["Trees reduce summer temperatures", "This supports a plausible mechanism and does not weaken the causal claim."], ["Some cities have more trees than others", "This is irrelevant to the individual-level inference."], ["Stress surveys are widely used", "The validity of surveys is not directly challenged by their popularity."]],
    0,
    "The argument infers causation from a correlation. A confounder such as self-selection or socioeconomic status offers an alternative explanation for lower stress.",
    "Identify the causal leap and find the alternative explanation.",
    "Correlation is weakened by a confounder.", ["CARS", "reasoning"]),
  mcat("Psychological, Social, and Biological Foundations", "Learning", "easy",
    "A child receives a sticker every time they raise their hand in class. This is an example of:",
    [["Positive reinforcement", "Adding a rewarding stimulus after a behaviour increases the likelihood of that behaviour."], ["Negative reinforcement", "Negative reinforcement removes an aversive stimulus; no removal is described here."], ["Positive punishment", "Punishment decreases behaviour, whereas the sticker increases hand-raising."], ["Extinction", "Extinction is the removal of reinforcement, not the delivery of a reward."]],
    0,
    "Operant conditioning: positive means adding a stimulus; reinforcement means increasing the behaviour. The sticker is added and hand-raising increases.",
    "Positive/negative refers to adding/removing; reinforcement/punishment refers to increasing/decreasing behaviour.",
    "Sticker after behaviour = positive reinforcement.", ["psychology", "conditioning"]),
];

/* ---------------- SAT ---------------- */
const sat = mk("sat");
const SAT_Q: SeedQuestion[] = [
  sat("Reading and Writing", "Standard English conventions", "easy",
    "Choose the option that best completes the sentence: 'The team of nurses _____ already completed the morning rounds.'",
    [["has", "The subject is 'team', a singular collective noun; the prepositional phrase 'of nurses' does not change the verb."], ["have", "The plural noun 'nurses' is inside a prepositional phrase, so it does not control the verb."], ["were", "The sentence needs a singular present-perfect auxiliary, not a plural past form."], ["are", "The action is completed, and the subject is singular."]],
    0,
    "Subject–verb agreement is controlled by the head noun of the subject. The head noun is 'team' (singular), so 'has' is correct.",
    "Cross out prepositional phrases to find the true subject.",
    "The head noun, not the nearest noun, controls agreement.", ["grammar", "agreement"]),
  sat("Math", "Linear equations", "easy",
    "If 3x + 7 = 22, what is the value of 6x?",
    [["30", "Subtract 7: 3x = 15, so x = 5 and 6x = 30."], ["15", "This is 3x, not 6x."], ["10", "This is 2x, not 6x."], ["45", "Check the arithmetic: 3x = 15, x = 5."]],
    0,
    "Solve for x: 3x = 15, x = 5, then 6x = 30. Alternatively, 6x is twice 3x, so 2 × 15 = 30.",
    "You can scale without finding x: 6x = 2(3x).",
    "Solve the equation, then scale carefully.", ["algebra", "linear"]),
  sat("Reading and Writing", "Main idea", "moderate",
    "A passage describes how a city replaced parking spaces with small parks and found that nearby shops reported more foot traffic. Which choice best states the main idea?",
    [["Small urban green spaces can support local business activity", "The passage links park conversion to increased foot traffic near shops, which is the central claim."], ["Parking spaces are always bad for cities", "The passage describes one intervention, not a universal rule."], ["Shops should fund all city parks", "Funding is not discussed."], ["Foot traffic is impossible to measure", "The passage reports a measurement of foot traffic."]],
    0,
    "The main idea should capture the relationship the passage develops: converting parking to small parks was associated with more foot traffic for nearby shops.",
    "Choose the answer that covers the whole passage, not one detail.",
    "Main idea = the claim the details support.", ["reading", "main idea"]),
  sat("Math", "Percentages", "moderate",
    "A jacket priced at $80 is discounted by 25%, then an additional 10% is taken off the sale price. What is the final price?",
    [["$54", "After 25% off: $60. Then 10% off $60 is $6, leaving $54."], ["$52", "Adding the discounts to 35% of $80 gives $52, which is incorrect because the second discount applies to $60."], ["$56", "This would be a 30% total discount, not successive 25% and 10% discounts."], ["$60", "This is the price after only the first discount."]],
    0,
    "Successive percent discounts multiply: 80 × 0.75 × 0.90 = 54. Do not add the percentages.",
    "Apply each discount to the new price, not the original price.",
    "Successive discounts multiply, they do not add.", ["percent", "arithmetic"]),
];

/* ---------------- ACT ---------------- */
const act = mk("act");
const ACT_Q: SeedQuestion[] = [
  act("English", "Punctuation", "easy",
    "Which sentence is punctuated correctly?",
    [["The nurse checked the IV site, and she documented the finding.", "Two independent clauses joined by a coordinating conjunction need a comma before the conjunction."], ["The nurse checked the IV site and documented the finding.", "This is also grammatical, but the question asks for the correctly punctuated two-clause version; the option with the comma and conjunction is correct."], ["The nurse checked the IV site, she documented the finding.", "A comma splice joins two independent clauses without a conjunction."], ["The nurse checked the IV site; and she documented the finding.", "A semicolon is not used before a coordinating conjunction in this pattern."]],
    0,
    "When two independent clauses are joined by a coordinating conjunction (and, but, or, so), place a comma before the conjunction. A semicolon alone or a comma alone is incorrect.",
    "Check for two complete sentences and a coordinating conjunction.",
    "Independent clause + comma + conjunction + independent clause.", ["punctuation", "comma"]),
  act("Math", "Averages", "easy",
    "The scores on five quizzes are 80, 85, 90, 75 and 95. What is the mean score?",
    [["85", "The sum is 425; 425 ÷ 5 = 85."], ["90", "This is the median, not the mean."], ["80", "This is the lowest score, not the average."], ["87.5", "This would require a sum of 437.5."]],
    0,
    "Mean = sum ÷ count = (80 + 85 + 90 + 75 + 95) ÷ 5 = 425 ÷ 5 = 85.",
    "Add first, then divide by the number of values.",
    "Mean = total ÷ number of values.", ["average", "arithmetic"]),
  act("Reading", "Inference", "moderate",
    "A passage says a researcher's early results were 'promising but preliminary'. What does this most nearly mean?",
    [["The results are encouraging but not yet conclusive", "'Promising' signals encouragement; 'preliminary' signals that the work is early and not final."], ["The results are proven and widely accepted", "Preliminary results are not yet proven."], ["The results are disappointing and should be ignored", "Promising is positive, not disappointing."], ["The results apply only to one patient", "The passage does not specify a single patient."]],
    0,
    "The phrase combines cautious optimism with a warning that more evidence is needed.",
    "Use both adjectives: promising (positive) and preliminary (not final).",
    "Promising but preliminary = encouraging, not yet proven.", ["inference", "reading"]),
  act("Science", "Data interpretation", "moderate",
    "A graph shows plant growth increasing with light intensity until it plateaus. What is the best interpretation?",
    [["Another factor becomes limiting at high light intensity", "A plateau indicates that light is no longer the limiting factor; something else (CO2, water, nutrients) limits growth."], ["Light intensity no longer affects the plant at any level", "Light still affects growth at lower intensities; only the response flattens."], ["The plant is dying at high light intensity", "A plateau is not a decline or death."], ["Growth is independent of light", "The initial rise shows dependence on light."]],
    0,
    "The initial slope shows light-limited growth; the plateau shows a different limiting factor. This is a standard limiting-factor interpretation.",
    "A plateau means the x-axis variable stopped being limiting.",
    "Plateau = another factor is now limiting.", ["graph", "limiting factor"]),
];

/* ---------------- GRE ---------------- */
const gre = mk("gre");
const GRE_Q: SeedQuestion[] = [
  gre("Verbal Reasoning", "Text completion", "moderate",
    "The committee's report was surprisingly _____: it praised the proposal in public but quietly recommended rejecting it.",
    [["equivocal", "Equivocal means ambiguous or open to two interpretations, matching the contradictory public and private positions."], ["candid", "Candid means frank and direct, the opposite of the behaviour described."], ["vehement", "Vehement means forceful; the report is described as quietly contradictory."], ["meticulous", "Meticulous means careful about detail, not two-faced."]],
    0,
    "The colon explains the blank: public praise plus private rejection is ambiguous or two-faced. 'Equivocal' captures the ambiguity.",
    "Let the colon define the blank with the evidence after it.",
    "Equivocal = deliberately ambiguous.", ["GRE", "vocabulary"]),
  gre("Quantitative Reasoning", "Ratios", "easy",
    "If the ratio of nurses to patients is 1:6 and there are 42 patients, how many nurses are needed?",
    [["7", "1 nurse per 6 patients: 42 ÷ 6 = 7."], ["6", "This would cover only 36 patients."], ["8", "This exceeds the ratio requirement."], ["252", "This multiplies instead of divides."]],
    0,
    "Set up 1/6 = x/42 and solve x = 7.",
    "Scale the ratio to the actual patient count.",
    "Ratio problems: keep the units aligned.", ["ratio", "quant"]),
  gre("Verbal Reasoning", "Reading comprehension", "difficult",
    "An author notes that a policy reduced emergency visits but increased clinic waiting times. Which conclusion is best supported?",
    [["The policy had trade-offs across access measures", "The evidence shows a benefit on one measure and a cost on another, which is a trade-off."], ["The policy failed completely", "Emergency visits fell, so it did not fail completely."], ["Waiting times are unrelated to access", "Waiting time is a dimension of access."], ["The policy should be reversed immediately", "The passage does not make a policy recommendation."]],
    0,
    "The passage presents mixed outcomes. The safest inference is a trade-off, not a total success or failure.",
    "Avoid extreme conclusions; choose the one the evidence directly supports.",
    "Mixed outcomes = trade-offs.", ["GRE", "inference"]),
  gre("Quantitative Reasoning", "Percent change", "moderate",
    "A price rises from $40 to $50. What is the percent increase?",
    [["25%", "Increase = 10; 10/40 = 0.25 = 25%."], ["20%", "20% would be an $8 increase."], ["10%", "This is the dollar increase, not the percent."], ["125%", "This is the new price as a percent of the old price, not the increase."]],
    0,
    "Percent change = (new − old) / old × 100 = 10/40 × 100 = 25%.",
    "Always divide the change by the original value.",
    "Percent increase uses the original value as the denominator.", ["percent", "quant"]),
];

/* ---------------- GMAT ---------------- */
const gmat = mk("gmat");
const GMAT_Q: SeedQuestion[] = [
  gmat("Quantitative Reasoning", "Work rates", "moderate",
    "Machine A completes a job in 6 hours and machine B in 3 hours. Working together, how long will they take?",
    [["2 hours", "Combined rate = 1/6 + 1/3 = 1/2 job per hour, so the job takes 2 hours."], ["4.5 hours", "This averages the times instead of adding rates."], ["1.5 hours", "This would require a combined rate of 2/3 per hour."], ["9 hours", "This adds the times, which is incorrect for combined work."]],
    0,
    "Add rates, not times: 1/6 + 1/3 = 1/2. The reciprocal is 2 hours.",
    "Work-rate problems: add the rates, then invert.",
    "Combined work: 1/t = 1/a + 1/b.", ["work rate", "quant"]),
  gmat("Verbal Reasoning", "Critical reasoning", "moderate",
    "A company found that employees who used the new standing desks reported less back pain. Which finding would most weaken the conclusion that standing desks caused the improvement?",
    [["Employees who chose standing desks were already more physically active", "Self-selection means activity, not the desk, may explain the difference."], ["Standing desks cost more than traditional desks", "Cost is irrelevant to the causal claim."], ["Some employees preferred sitting", "Preference does not explain the pain difference."], ["The company also installed brighter lights", "This could be a confounder only if linked to pain; the activity difference is a clearer alternative explanation."]],
    0,
    "The argument compares volunteers, so baseline differences such as activity level can confound the result. A randomised trial would address this.",
    "Look for a difference between the groups besides the intervention.",
    "Self-selection weakens causal conclusions.", ["critical reasoning", "GMAT"]),
  gmat("Data Insights", "Data sufficiency", "moderate",
    "Is integer n even? (1) n² is even. (2) n is divisible by 3. Which statement is sufficient?",
    [["Statement (1) alone is sufficient", "If n² is even, n must be even; an odd integer squared is odd."], ["Statement (2) alone is sufficient", "Divisible by 3 allows odd or even values (3, 6, 9)."], ["Both statements together are sufficient", "Statement (1) already settles it."], ["Neither statement is sufficient", "Statement (1) is sufficient."]],
    0,
    "An even square requires an even base, so (1) is sufficient. Divisibility by 3 does not determine parity, so (2) is not.",
    "Test odd/even parity with a few values.",
    "Even square ⇒ even integer.", ["data sufficiency", "parity"]),
  gmat("Data Insights", "Chart interpretation", "easy",
    "A chart shows quarterly revenue of 20, 30, 25 and 45. What was the average quarterly revenue?",
    [["30", "Sum = 120; 120 ÷ 4 = 30."], ["25", "This is the third quarter, not the average."], ["35", "This overstates the average."], ["120", "This is the total, not the average."]],
    0,
    "Average = (20 + 30 + 25 + 45) / 4 = 120 / 4 = 30.",
    "Add all quarters and divide by four.",
    "Average = total ÷ number of periods.", ["average", "chart"]),
];

/* ---------------- AP ---------------- */
const ap = mk("ap-exams");
const AP_Q: SeedQuestion[] = [
  ap("AP Biology", "Cell division", "easy",
    "During which phase of mitosis do sister chromatids separate and move to opposite poles?",
    [["Anaphase", "Sister chromatids are pulled apart by spindle fibres during anaphase."], ["Prophase", "Chromosomes condense and the spindle forms in prophase."], ["Metaphase", "Chromosomes align at the metaphase plate."], ["Telophase", "Nuclear envelopes re-form after chromatids have separated."]],
    0,
    "Anaphase is defined by chromatid separation; telophase follows with nuclear reformation and cytokinesis.",
    "Remember PMAT: prophase, metaphase, anaphase, telophase.",
    "Anaphase = apart.", ["mitosis", "AP Biology"]),
  ap("AP Chemistry", "Gas laws", "moderate",
    "A gas occupies 2.0 L at 1.0 atm. At constant temperature, what volume will it occupy at 2.0 atm?",
    [["1.0 L", "Boyle's law: P1V1 = P2V2, so V2 = (1.0 × 2.0)/2.0 = 1.0 L."], ["2.0 L", "Volume must fall when pressure doubles at constant temperature."], ["4.0 L", "This would be the result of halving the pressure."], ["0.5 L", "This would require a pressure of 4 atm."]],
    0,
    "Boyle's law applies at constant temperature: pressure and volume are inversely proportional.",
    "P1V1 = P2V2 when T and n are constant.",
    "Double pressure, halve volume (Boyle).", ["gas law", "AP Chemistry"]),
  ap("AP Calculus AB", "Derivatives", "moderate",
    "What is the derivative of f(x) = 3x² + 2x − 5?",
    [["6x + 2", "Power rule: d/dx(3x²) = 6x, d/dx(2x) = 2, constant derivative is 0."], ["3x + 2", "The derivative of 3x² is 6x, not 3x."], ["6x² + 2x", "This incorrectly raises powers instead of lowering them."], ["6x − 5", "The derivative of the constant is zero, and 2x differentiates to 2."]],
    0,
    "Apply the power rule term by term: 6x + 2 + 0.",
    "Differentiate each term separately.",
    "Power rule: d/dx(axⁿ) = anxⁿ⁻¹.", ["derivative", "AP Calculus"]),
  ap("AP Psychology", "Classical conditioning", "easy",
    "A dog salivates when it hears a bell that has been paired with food. The bell is the:",
    [["Conditioned stimulus", "After pairing, the neutral bell becomes a conditioned stimulus that elicits the conditioned response."], ["Unconditioned stimulus", "Food is the unconditioned stimulus."], ["Unconditioned response", "Salivation to food is the unconditioned response."], ["Negative reinforcer", "Negative reinforcement removes an aversive stimulus to increase behaviour."]],
    0,
    "Pavlov's paradigm: food (US) → salivation (UR); bell paired with food becomes the CS, and salivation to the bell is the CR.",
    "US is naturally rewarding; CS is learned.",
    "Bell = conditioned stimulus.", ["conditioning", "AP Psychology"]),
];

/* ---------------- CPA ---------------- */
const cpa = mk("cpa");
const CPA_Q: SeedQuestion[] = [
  cpa("Auditing and Attestation (AUD)", "Audit evidence", "moderate",
    "Which source of evidence is generally most reliable for an auditor?",
    [["Direct observation of inventory counting by the auditor", "Evidence obtained directly by the auditor through observation and physical examination is more reliable than client-generated evidence."], ["A management representation letter", "Management representations are less reliable because they come from the client."], ["An internal memo prepared by the controller", "Internal documents are less reliable than external or auditor-obtained evidence."], ["A draft schedule prepared by the client", "A client-prepared draft is less persuasive than direct auditor evidence."]],
    0,
    "Audit evidence reliability increases when obtained from independent external sources or directly by the auditor, and when documentary evidence is original rather than a copy.",
    "Rank evidence by independence and directness.",
    "Auditor-obtained evidence is strong; client representations are weak.", ["audit evidence", "CPA"]),
  cpa("Financial Accounting and Reporting (FAR)", "Revenue recognition", "moderate",
    "A company delivers goods in December and invoices the customer in January. Under accrual accounting, when should revenue be recognised?",
    [["December, when control of the goods transferred", "Revenue is recognised when the performance obligation is satisfied, which is when control transfers."], ["January, when the invoice is issued", "Invoicing does not determine recognition under accrual accounting."], ["When cash is collected", "Cash basis is not GAAP accrual accounting."], ["Evenly over the next year", "Straight-line recognition is not appropriate for a single delivery."]],
    0,
    "Under ASC 606, recognise revenue when the performance obligation is satisfied and control passes to the customer, not when cash is received or invoiced.",
    "Follow control transfer, not cash or invoicing.",
    "Revenue follows performance, not payment.", ["revenue", "FAR"]),
  cpa("Taxation and Regulation (REG)", "Tax basis", "difficult",
    "A taxpayer contributes property with a fair market value of $80,000 and an adjusted basis of $50,000 to a partnership in exchange for a 25% interest. What is the taxpayer's initial outside basis?",
    [["$50,000", "In a §721 contribution, gain is generally not recognised, and the partner's initial basis equals the contributed property's adjusted basis."], ["$80,000", "Fair market value would trigger gain, which §721 generally defers."], ["$30,000", "This is the built-in gain, not basis."], ["$100,000", "This is not supported by the contribution."]],
    0,
    "Section 721 generally provides non-recognition, so the partner takes a carryover basis of $50,000 (subject to liability and other adjustments).",
    "Partnership contribution basis is carryover, not fair market value.",
    "§721 contribution: carryover basis.", ["partnership", "REG"]),
  cpa("Discipline", "Economics", "easy",
    "Which of the following best describes the law of demand?",
    [["As price rises, quantity demanded falls, all else equal", "Demand is inversely related to price, holding other factors constant."], ["As price rises, quantity supplied falls", "That would describe supply, not demand."], ["As income rises, quantity demanded always rises", "This is true only for normal goods, not all goods."], ["Demand is unrelated to price", "The law of demand states a relationship."]],
    0,
    "The law of demand describes an inverse relationship between price and quantity demanded, ceteris paribus.",
    "Demand curves slope downward; supply curves slope upward.",
    "Price up, quantity demanded down (all else equal).", ["economics", "demand"]),
];

/* ---------------- CFA ---------------- */
const cfa = mk("cfa");
const CFA_Q: SeedQuestion[] = [
  cfa("Ethics", "Standards of practice", "moderate",
    "A portfolio manager receives a gift from a broker after directing trades to that broker. Under the CFA Institute Code and Standards, what should the manager do?",
    [["Disclose the gift to the employer and determine whether employer policy permits it", "Gifts that may create a conflict must be disclosed and handled under employer policy; independent judgment and loyalty are central."], ["Accept the gift because it is not cash", "Non-cash gifts can still create conflicts and violate policy."], ["Keep the gift private to avoid conflicts", "Nondisclosure is itself a violation."], ["Donate the gift without disclosure", "Donation does not remove the conflict; disclosure and policy compliance are required."]],
    0,
    "The Standards require disclosure of conflicts and compliance with employer policies. Gifts from brokers can compromise independence.",
    "Ethics items: disclose, get permission, protect clients.",
    "Gifts can be conflicts; disclose and follow policy.", ["ethics", "CFA"]),
  cfa("Quantitative Methods", "Time value of money", "easy",
    "You invest $1,000 at 5% compounded annually for 2 years. What is the future value?",
    [["$1,102.50", "FV = 1,000 × 1.05² = 1,102.50."], ["$1,100.00", "This is simple interest, not compounding."], ["$1,105.00", "This is two years of simple interest on the original principal."], ["$1,050.00", "This is the value after one year."]],
    0,
    "FV = PV(1 + r)^n = 1,000 × 1.05² = 1,102.50. Compounding adds interest on interest in year two.",
    "Use the compound formula, not simple interest.",
    "FV = PV(1+r)^n.", ["time value", "CFA"]),
  cfa("Economics", "Elasticity", "moderate",
    "If the price elasticity of demand for a product is 0.4, demand is:",
    [["Inelastic", "An absolute elasticity below 1 means quantity changes proportionally less than price."], ["Elastic", "Elastic demand has an absolute elasticity above 1."], ["Unit elastic", "Unit elastic equals 1."], ["Perfectly elastic", "Perfectly elastic is infinite."]],
    0,
    "|E| < 1 is inelastic; |E| > 1 is elastic; |E| = 1 is unit elastic. Inelastic demand means revenue rises when price rises.",
    "Use the absolute value of elasticity.",
    "0.4 is inelastic.", ["elasticity", "economics"]),
  cfa("Financial Reporting", "Financial analysis", "moderate",
    "A company's current ratio is 2.0 and its quick ratio is 0.8. What does this most likely indicate?",
    [["A large portion of current assets is inventory", "The gap between the current and quick ratios is mainly inventory, which is excluded from the quick ratio."], ["The company has no current liabilities", "Both ratios require current liabilities."], ["The company is insolvent", "Ratios alone do not prove insolvency."], ["Inventory is zero", "If inventory were zero, the ratios would be equal."]],
    0,
    "Quick ratio removes inventory (and sometimes prepaids) from current assets. A big drop from 2.0 to 0.8 points to inventory-heavy current assets.",
    "Compare current and quick ratios to isolate inventory dependence.",
    "Current vs quick gap ≈ inventory weight.", ["liquidity", "CFA"]),
];

/* ---------------- CMA ---------------- */
const cma = mk("cma");
const CMA_Q: SeedQuestion[] = [
  cma("Management Accounting", "Cost-volume-profit", "moderate",
    "Fixed costs are $60,000, the unit selling price is $20 and variable cost is $8 per unit. What is the break-even point in units?",
    [["5,000 units", "Contribution margin = $12; 60,000 ÷ 12 = 5,000 units."], ["3,000 units", "This divides fixed costs by the selling price, ignoring variable cost."], ["7,500 units", "This uses a contribution margin of $8."], ["10,000 units", "This uses a contribution margin of $6."]],
    0,
    "Break-even units = fixed costs ÷ contribution margin per unit = 60,000 ÷ (20 − 8) = 5,000.",
    "Always compute contribution margin before break-even.",
    "BEP units = FC ÷ (price − variable cost).", ["break-even", "CMA"]),
  cma("Performance Management", "Variances", "difficult",
    "Actual material cost is $52,000 for 10,000 units. The standard allows 2 kg per unit at $2.50/kg. What is the total material variance?",
    [["$2,000 unfavourable", "Standard cost = 10,000 × 2 × 2.50 = $50,000; actual $52,000, so the variance is $2,000 unfavourable."], ["$2,000 favourable", "Actual exceeds standard, so it is unfavourable."], ["$5,000 unfavourable", "This uses the wrong standard quantity."], ["$0", "Actual and standard are not equal."]],
    0,
    "Total material variance = actual cost − standard cost allowed = 52,000 − 50,000 = 2,000 unfavourable.",
    "Compute the flexible standard cost first, then compare with actual.",
    "Actual > standard = unfavourable.", ["variance", "CMA"]),
  cma("Planning and Budgeting", "Budgeting", "easy",
    "Which budget is usually prepared first in a master budget?",
    [["Sales budget", "The sales forecast drives production, purchases, expenses and cash budgets."], ["Cash budget", "The cash budget is prepared after operating budgets."], ["Production budget", "Production depends on expected sales and inventory policy."], ["Capital budget", "Capital budgeting is a separate long-term process."]],
    0,
    "The sales budget is the starting point because expected sales determine production and most other operating budgets.",
    "Sales drive everything in the master budget.",
    "Master budget starts with sales.", ["budget", "CMA"]),
  cma("Ethics", "Professional ethics", "easy",
    "A management accountant is asked to record a questionable journal entry to meet a bonus target. What is the most appropriate response?",
    [["Refuse and escalate the concern through the appropriate channel", "Integrity and credibility require refusing to misstate records and reporting the pressure."], ["Record the entry because a manager requested it", "Following an improper instruction violates ethical standards."], ["Record it and disclose it only if audited", "Concealment is not acceptable."], ["Resign without reporting the issue", "Resignation does not address the misstatement or protect stakeholders."]],
    0,
    "Ethical standards require integrity, objectivity and credibility. The accountant should refuse the entry and escalate through governance or whistleblowing channels.",
    "Ethics questions: refuse, document, escalate.",
    "Never misstate financial records.", ["ethics", "CMA"]),
];

/* ---------------- LSAT ---------------- */
const lsat = mk("lsat");
const LSAT_Q: SeedQuestion[] = [
  lsat("Logical Reasoning", "Sufficient assumption", "difficult",
    "All nurses who complete the leadership course are promoted. Maria was promoted. Which conclusion follows logically?",
    [["Nothing certain follows about whether Maria completed the course", "The premise says course → promotion, not promotion → course; affirming the consequent is invalid."], ["Maria completed the leadership course", "This reverses the conditional and is a logical fallacy."], ["Maria did not complete the course", "The premises do not rule out completion."], ["All promoted nurses completed the course", "That is not stated and does not follow."]],
    0,
    "Course completion is sufficient for promotion, not necessary. Promotion can occur through other routes, so no conclusion about Maria's course follows.",
    "Do not reverse a sufficient condition.",
    "Course → promotion does not mean promotion → course.", ["sufficient condition", "LSAT"]),
  lsat("Logical Reasoning", "Flaw", "moderate",
    "A study finds coffee drinkers live longer. The author concludes that coffee causes longevity. Which flaw is most likely?",
    [["Confusing correlation with causation", "The evidence is observational, so a third factor or reverse causation could explain the association."], ["Circular reasoning", "The conclusion is not simply a restatement of the premise."], ["Ad hominem", "No personal attack is made."], ["False dilemma", "Only two options are not presented."]],
    0,
    "Observational associations do not establish causation without controlling for confounders and temporality.",
    "Identify the inferential gap between association and cause.",
    "Correlation does not prove causation.", ["causation", "LSAT"]),
  lsat("Reading Comprehension", "Main point", "moderate",
    "A passage argues that a museum's decision to return artefacts was legally sound but ethically incomplete. Which is the main point?",
    [["The return was lawful but did not fully satisfy ethical obligations", "The passage's contrast between legal soundness and ethical incompleteness is the central claim."], ["The museum broke the law", "The passage says the opposite."], ["All artefacts should remain in museums", "Not supported."], ["Ethics and law are identical", "The passage distinguishes them."]],
    0,
    "The main point is the author's overall judgment: legal compliance plus ethical shortfall.",
    "Find the author's overall stance, not a supporting detail.",
    "Legal ≠ ethical; main point captures the gap.", ["main point", "LSAT"]),
  lsat("Logical Reasoning", "Inference", "moderate",
    "If the library closes early, the study group meets online. The study group did not meet online. What follows?",
    [["The library did not close early", "By modus tollens: close early → online; not online → not close early."], ["The library closed early", "That would contradict the absence of an online meeting."], ["The study group cancelled", "The premises do not mention cancellation."], ["The study group met in person", "It may not have met at all."]],
    0,
    "The contrapositive of 'If close early, then online' is 'If not online, then not close early'.",
    "Use modus tollens: deny the consequent, deny the antecedent.",
    "Contrapositive is logically equivalent.", ["logic", "LSAT"]),
];

/* ---------------- MBE ---------------- */
const mbe = mk("mbe");
const MBE_Q: SeedQuestion[] = [
  mbe("Contracts", "Offer and acceptance", "moderate",
    "A homeowner emails a contractor: 'I will pay $10,000 to remodel my kitchen. Let me know by Friday.' The contractor replies Thursday: 'I accept, but I need $12,000.' What is the result?",
    [["The contractor made a counteroffer; no contract was formed", "A purported acceptance that changes a material term operates as a rejection and counteroffer."], ["A contract formed at $10,000", "The change in price is material and prevents formation on the original terms."], ["A contract formed at $12,000", "The homeowner has not accepted the higher price."], ["The homeowner's email was an invitation to negotiate, not an offer", "The email was sufficiently definite and addressed to the contractor, so it was an offer."]],
    0,
    "Under common law, acceptance must be a mirror image of the offer. A material change (price) is a counteroffer, not an acceptance.",
    "Look for the mirror-image rule and material changes.",
    "Changed price = counteroffer.", ["contracts", "MBE"]),
  mbe("Torts", "Negligence", "easy",
    "A store leaves a spill on the floor for hours without cleaning it. A customer slips and is injured. Which element is most clearly at issue?",
    [["Breach of the duty of care", "The store owed a duty to invitees and the failure to clean within a reasonable time is the breach."], ["Causation in fact", "Causation is likely but the question asks what the facts most clearly establish."], ["Intent", "Negligence does not require intent."], ["Defamation", "No reputational harm is described."]],
    0,
    "Premises liability for invitees requires reasonable care. A long-standing spill supports breach; the injury supports damages and causation.",
    "Identify the element the facts most directly prove.",
    "Spill + no cleaning = breach of duty.", ["negligence", "MBE"]),
  mbe("Evidence", "Hearsay", "moderate",
    "At trial, a witness testifies that the victim said, 'The defendant hit me,' immediately after being attacked. The statement is offered to prove the defendant hit the victim. Is it admissible?",
    [["Yes, as an excited utterance", "A statement made under the stress of a startling event, before the declarant had time to reflect, is admissible as an exception to hearsay."], ["No, it is hearsay with no exception", "The excited-utterance exception applies."], ["Yes, as a prior consistent statement", "The declarant may not be testifying; the excited utterance is the better basis."], ["No, because it is opinion testimony", "It is a factual statement about the attack."]],
    0,
    "Excited utterance requires a startling event and a statement made while under the stress or excitement, before reflective thought.",
    "Hearsay exceptions: match the statement to the event's timing and stress.",
    "Excited utterance = spontaneous statement after a shocking event.", ["hearsay", "evidence"]),
  mbe("Constitutional Law", "State action", "difficult",
    "A private university expels a student without a hearing after a disciplinary finding. The student sues, claiming a due-process violation. What is the likely result?",
    [["The claim fails because there is no state action", "Due process constrains government actors; a purely private university's actions generally do not trigger the Fourteenth Amendment."], ["The claim succeeds because education is a fundamental right", "Education is not a fundamental right under the federal Constitution, and the state-action problem is decisive."], ["The claim succeeds because the university receives tuition", "Tuition payments alone do not create state action."], ["The claim fails because students have no procedural rights", "Students may have contractual or statutory rights, but the federal due-process claim fails for lack of state action."]],
    0,
    "The Fourteenth Amendment requires state action. Private conduct is not covered unless there is a sufficiently close nexus with the state (e.g., public funding is not enough by itself).",
    "Check state action before reaching the merits of a constitutional claim.",
    "Private university + no state action = no due-process claim.", ["state action", "MBE"]),
];

/* ---------------- Materials and cards ---------------- */
const materialData: [string, string, string, string, string, string][] = [
  ["abim", "Endocrinology", "Diabetic ketoacidosis", "DKA: The First Hour", "Fluids, insulin and potassium in the right order; the traps that cost points.", `## DKA in one page
**Diagnosis:** hyperglycaemia, ketonaemia/ketonuria, metabolic acidosis (pH < 7.3, bicarbonate < 18).

**First hour**
1. Airway, breathing, circulation; IV access.
2. Isotonic crystalloid (0.9% saline) 1–1.5 L; adjust for heart failure, CKD and age.
3. Check potassium. If K⁺ < 5.3 mEq/L, add potassium to fluids (usually 20–40 mEq/L); if K⁺ < 3.3, replace before insulin.
4. Start a fixed-rate insulin infusion (0.1 units/kg/h) after fluids and potassium are addressed.
5. Add dextrose when glucose falls below 200–250 mg/dL; continue insulin until ketones clear and the anion gap closes.

**Monitor:** glucose hourly, potassium every 2–4 hours, venous blood gas, phosphate, urine output, neurological status.

**Traps**
- Bicarbonate is not routine; consider only for severe acidemia (pH < 6.9) or life-threatening hyperkalaemia.
- Cerebral oedema is a concern in children and young adults; avoid overly rapid fluid or osmotic shifts.
- Do not stop insulin when glucose normalises; the ketoacidosis is not yet resolved.

> **Exam tip:** fluids first, then insulin, then dextrose; potassium before insulin if low.`],
  ["abfm", "Preventive care", "Screening", "US Preventive Care: The Updates Candidates Miss", "Screening ages and the common “too early / too late” traps.", `## Frequently tested screening thresholds
| Screening | Start | Repeat |
|---|---|---|
| Colorectal cancer | 45 (average risk) | Colonoscopy 10 y, FIT 1 y or stool DNA 1–3 y |
| Cervical cancer | 21 (or 25 per some guidelines) | Cytology every 3 y; co-testing every 5 y |
| Breast cancer | 40–50 (shared decision) | Mammogram every 1–2 y |
| Lung cancer | 50, 20 pack-years, current or quit < 15 y | Annual low-dose CT |
| AAA | Men 65–75 who ever smoked | One-time ultrasound |
| Osteoporosis | 65 women; younger with risk | DXA every 2 y |

## High-yield nuances
- A family history of colorectal cancer before age 60 changes the start age and often the interval.
- Screening is for asymptomatic, average-risk people; diagnostic evaluation is different.
- Do not screen for prostate cancer without shared decision-making.
- HbA1c screening for type 2 diabetes begins at 35 in many guidelines or earlier with risk factors.

> **Exam tip:** know the age thresholds and the one-time tests.`],
  ["mcat", "Biological and Biochemical Foundations", "Enzyme kinetics", "Enzyme Kinetics Without the Panic", "Km, Vmax, inhibition and the graphs that distinguish them.", `## Michaelis–Menten
\(v = V_{max}[S]/(K_m + [S])\)

- **Km** is the substrate concentration at half of Vmax. Low Km = high affinity.
- **Vmax** reflects enzyme concentration and catalytic rate, not affinity.
- A **Lineweaver–Burk** plot is 1/v vs 1/[S]: y-intercept = 1/Vmax, x-intercept = −1/Km.

## Inhibition
- **Competitive:** inhibitor binds the active site; Km increases, Vmax unchanged.
- **Noncompetitive (pure):** binds elsewhere; Vmax decreases, Km unchanged on classic plots.
- **Uncompetitive:** binds the ES complex; both Vmax and Km decrease.
- **Mixed:** both change in different proportions.

## Regulation
Allosteric activators/inhibitors shift the curve; covalent modification (phosphorylation) changes activity; zymogen activation is irreversible proteolysis.

> **Exam tip:** sketch the curve and ask “did the plateau change, or the half-saturation point?”`],
  ["sat", "Math", "Problem solving", "SAT Math: The Fastest Correct Path", "Linear, percent and ratio strategies that save time.", `## Core strategies
1. **Backsolve** from the answer choices when the algebra is messy.
2. **Plug in numbers** for percent or ratio problems; pick 100 for a starting price.
3. **Translate carefully:** “of” means multiply, “per” means divide, “more than” means add.
4. **Check units** — a question may ask for minutes while the rate is per hour.
5. **Use the structure:** 6x is twice 3x; no need to solve for x.

## High-yield formulas
- Percent change = (new − old)/old × 100.
- Successive discounts multiply: 0.75 × 0.90, not 0.65.
- Slope = rise/run; parallel slopes equal; perpendicular slopes negative reciprocals.
- Circle: area πr², circumference 2πr.
- Pythagorean triples: 3-4-5, 5-12-13, 8-15-17.

> **Exam tip:** the fastest path is often not the most algebraic one.`],
  ["gre", "Quantitative Reasoning", "Ratios and percent", "GRE Quant: Ratios, Rates and Percent", "Set-ups that avoid the common ratio and percent errors.", `## Ratios
- Write the ratio with labels: nurses:patients = 1:6.
- Scale by the same multiplier: if 6 patients per nurse × 7, then 7 nurses per 42 patients.
- Part-to-whole: a 3:2 ratio has 5 total parts; each part is total ÷ 5.

## Rates
- Combined work: add rates, not times. 1/t = 1/a + 1/b.
- Average speed for equal distances is the harmonic mean: 2v₁v₂/(v₁ + v₂), not the arithmetic mean.

## Percent
- Percent change uses the original value as the denominator.
- Successive changes multiply: +20% then −20% gives 0.96 of the original.
- “Percent of” means multiply; “percentage points” means subtract the percentages.

## Quantitative comparison
Simplify both quantities before comparing; avoid calculating when the relationship is structural.

> **Exam tip:** label the units and the whole before doing arithmetic.`],
  ["gmat", "Quantitative Reasoning", "Work rates", "GMAT Quant: Rates and Data Sufficiency", "The rate formulas and a reliable sufficiency routine.", `## Work rate
- Rate = work/time.
- Combined rate = sum of individual rates.
- If A takes a hours and B takes b hours, together they take \(ab/(a+b)\) hours.
- For “A is twice as fast as B”, rate ratio is 2:1; time ratio is 1:2.

## Data sufficiency routine
1. Read the question and note exactly what is asked (value, yes/no).
2. Evaluate statement (1) alone; write down the possible values.
3. Evaluate statement (2) alone; do not carry over (1).
4. Only combine if each alone is insufficient.
5. Never assume integers unless stated.

## Traps
- Divisibility by 3 does not determine parity.
- A square root in the answer choices may hide a negative solution.
- Sufficiency asks “can you answer?”, not “what is the answer?”.

> **Exam tip:** on yes/no questions, a definite “no” is sufficient.`],
  ["ap-exams", "AP Biology", "Cell division", "AP Biology: Mitosis and Meiosis", "PMAT, checkpoints and the differences examiners test.", `## Mitosis
Prophase → metaphase → anaphase → telophase. Chromosomes condense, align, separate and re-form nuclei. Cytokinesis divides the cytoplasm.

## Meiosis
Two divisions: homologous chromosomes separate in meiosis I; sister chromatids separate in meiosis II. Crossing over in prophase I and independent assortment generate variation.

## Checkpoints
- G1/S: size, nutrients, DNA damage.
- G2/M: DNA replication completed, damage repaired.
- Spindle checkpoint: all chromosomes attached before anaphase.

## Cancer connection
Loss of checkpoint control (e.g., p53, Rb) permits uncontrolled division.

## Compare
| | Mitosis | Meiosis |
|---|---|---|
| Divisions | 1 | 2 |
| Daughter cells | 2 diploid | 4 haploid |
| Variation | No | Yes |

> **Exam tip:** anaphase = apart; meiosis I separates homologues, meiosis II separates chromatids.`],
  ["cpa", "Auditing and Attestation (AUD)", "Audit evidence", "CPA AUD: Evidence and Assertions", "How reliability, assertions and procedures are tested.", `## Evidence reliability hierarchy
1. Auditor's direct observation and physical examination.
2. External evidence (bank confirmations, invoices from third parties).
3. Internal evidence with effective controls.
4. Client representations and oral explanations (weakest).

## Assertions
- **Existence/occurrence:** does it exist / did it happen?
- **Completeness:** is everything recorded?
- **Valuation/allocation:** is the amount correct?
- **Rights and obligations:** does the entity own/owe it?
- **Presentation and disclosure:** is it classified and disclosed properly?

## Procedures
Inspection, observation, confirmation, recalculation, re-performance, analytical procedures and inquiry. Inquiry alone is never sufficient.

## Audit risk
AR = IR × CR × DR. More substantive work lowers detection risk.

> **Exam tip:** match the procedure to the assertion before choosing an answer.`],
  ["cfa", "Ethics", "Standards of practice", "CFA Ethics: The Seven Standards in Practice", "A quick map of the Code and Standards and the common violations.", `## The seven standards
1. **Professionalism:** integrity, objectivity, competence, diligence, no misconduct.
2. **Integrity of capital markets:** material non-public information, market manipulation.
3. **Duties to clients:** loyalty, prudence, fair dealing, suitability, confidentiality.
4. **Duties to employers:** loyalty, whistleblowing, removal of CFA designation.
5. **Investment analysis:** diligence, reasonable basis, communication, records.
6. **Conflicts of interest:** disclosure, priority of client interests, referral fees.
7. **Responsibilities as a CFA member:** conduct, integrity of the designation.

## Recurring scenarios
- Gifts from brokers → disclose and follow employer policy.
- Outside board position → notify employer and obtain consent.
- Performance presentation → fair, accurate and complete.
- Soft dollars → client benefit and disclosure.

> **Exam tip:** when torn, ask: “Is it disclosed, is it permitted, and is the client first?”`],
  ["lsat", "Logical Reasoning", "Conditional logic", "LSAT Logic: Sufficient, Necessary and Contrapositive", "The conditional tools that solve a large share of LR questions.", `## The core
A sufficient condition guarantees the outcome: **A → B**.
A necessary condition is required: **B is necessary for A**, also A → B.
Do not reverse or negate the terms; instead take the contrapositive: **not B → not A**.

## Invalid moves
- Affirming the consequent: A → B; B; therefore A. Invalid.
- Denying the antecedent: A → B; not A; therefore not B. Invalid.

## Valid moves
- Modus ponens: A → B; A; therefore B.
- Modus tollens: A → B; not B; therefore not A.

## Flaw and assumption questions
Find the gap between evidence and conclusion. The correct assumption is usually the one that, if false, destroys the argument.

> **Exam tip:** translate the argument into symbols before evaluating the answer choices.`],
  ["act", "English", "Punctuation", "ACT English: Punctuation and Rhetoric", "The comma, semicolon and agreement rules the English section tests most.", `## Four rules that recur
1. **Comma + coordinating conjunction** joins two independent clauses.
2. **Semicolon** joins two independent clauses without a conjunction.
3. **Subject–verb agreement** follows the head noun, not the nearest noun.
4. **Modifiers** should sit next to the word they describe.

## Rhetorical questions
- Does the sentence need the information at all? If not, delete it.
- Is the transition logical (however, therefore, for example)?
- Is the tone consistent with the passage?

## Timing
The English section rewards fast recognition. Read the sentence around the underlined portion, predict the fix, then check the choices.

> **Exam tip:** if two choices are grammatically correct, the shorter and clearer one usually wins.`],
  ["cma", "Management Accounting", "Cost-volume-profit", "CMA: CVP, Variances and Budgets", "The formulas and decision rules for the management-accounting section.", `## CVP
- Contribution margin = price − variable cost per unit.
- Break-even units = fixed costs ÷ contribution margin per unit.
- Target profit units = (fixed costs + target profit) ÷ contribution margin per unit.
- Margin of safety = actual sales − break-even sales.

## Variances
- Total material variance = actual cost − standard cost allowed.
- Price variance = (actual price − standard price) × actual quantity.
- Quantity variance = (actual quantity − standard quantity) × standard price.
- Unfavourable means actual cost exceeds standard (for cost items).

## Budgets
The sales budget comes first; production, purchases, labour and overhead follow; the cash budget comes after the operating budgets.

## Ethics
Refuse to misstate records, document the request and escalate through governance.

> **Exam tip:** compute the flexible standard cost before comparing with actual.`],
  ["mbe", "Torts", "Negligence", "MBE Torts: Negligence in Four Elements", "Duty, breach, causation, damages — and the defences that follow.", `## Elements
1. **Duty:** reasonably foreseeable plaintiff; special relationships and premises duties (invitee, licensee, trespasser).
2. **Breach:** failure to act as a reasonable person; custom and risk-utility evidence.
3. **Causation:** actual cause (but-for) and proximate cause (foreseeability).
4. **Damages:** physical harm or economic loss recognised by law.

## Defences
- **Contributory negligence:** complete bar in a few jurisdictions.
- **Comparative negligence:** reduces recovery.
- **Assumption of risk:** voluntary and knowing exposure.
- **Statute of limitations.**

## Special rules
- Res ipsa loquitur allows an inference of negligence when the instrumentality was in the defendant's exclusive control and the event would not ordinarily occur without negligence.
- Negligence per se uses a statute designed to protect the class and prevent the type of harm.

> **Exam tip:** walk the four elements in order; the answer usually targets one.`],
];

const fcPairs: [string, string, string, string][] = [
  ["abim", "Endocrinology", "DKA first step", "Isotonic fluid resuscitation, then insulin; potassium before insulin if low."],
  ["abim", "Hematology", "HIT management", "Stop all heparin and start a non-heparin anticoagulant such as argatroban."],
  ["abim", "Pulmonology", "COPD oxygen target", "88–92% to avoid worsening hypercapnia."],
  ["abim", "Gastroenterology", "First-line ascites diuretics", "Spironolactone plus furosemide."],
  ["abfm", "Pediatrics", "AOM first-line", "High-dose amoxicillin plus analgesia."],
  ["abfm", "Obstetrics", "Severe hypertension in pregnancy", "Labetalol, hydralazine or nifedipine; avoid ACE inhibitors."],
  ["abfm", "Preventive care", "Colorectal screening start", "Age 45 for average-risk adults."],
  ["abfm", "Rheumatology", "Acute gout in CKD", "Intra-articular corticosteroid; avoid systemic NSAIDs."],
  ["mcat", "Enzyme kinetics", "Meaning of Km", "Substrate concentration at half Vmax; low Km means high affinity."],
  ["mcat", "Thermodynamics", "ΔG equation", "ΔG = ΔH − TΔS; positive ΔH and ΔS means spontaneous at high T."],
  ["mcat", "Learning", "Positive reinforcement", "Add a rewarding stimulus to increase a behaviour."],
  ["mcat", "CARS", "Weakening a causal claim", "Find a confounder or an alternative explanation for the correlation."],
  ["sat", "Grammar", "Subject–verb agreement", "Find the head noun and ignore prepositional phrases."],
  ["sat", "Math", "Successive discounts", "Multiply the factors; do not add the percentages."],
  ["gre", "Quant", "Percent increase", "Divide the change by the original value."],
  ["gre", "Verbal", "Equivocal", "Ambiguous or open to two interpretations."],
  ["gmat", "Work rate", "Combined work formula", "1/t = 1/a + 1/b; add rates, not times."],
  ["gmat", "Data sufficiency", "When is a statement sufficient?", "When it alone gives a definite answer to the question."],
  ["ap-exams", "AP Biology", "Anaphase", "Sister chromatids separate and move to opposite poles."],
  ["ap-exams", "AP Chemistry", "Boyle's law", "P1V1 = P2V2 at constant temperature."],
  ["ap-exams", "AP Calculus", "Power rule", "d/dx(axⁿ) = anxⁿ⁻¹."],
  ["ap-exams", "AP Psychology", "Conditioned stimulus", "A previously neutral stimulus that elicits a conditioned response after pairing."],
  ["cpa", "AUD", "Most reliable evidence", "Auditor's direct observation and external evidence."],
  ["cpa", "FAR", "Revenue recognition", "Recognise when the performance obligation is satisfied and control transfers."],
  ["cpa", "REG", "Partnership contribution basis", "Carryover basis of contributed property under §721."],
  ["cfa", "Ethics", "Gift from a broker", "Disclose it and follow employer policy; protect independence."],
  ["cfa", "Quant", "Future value", "FV = PV(1 + r)^n."],
  ["cfa", "Economics", "Inelastic demand", "Absolute elasticity below 1; price and revenue move together."],
  ["cma", "CVP", "Break-even units", "Fixed costs ÷ contribution margin per unit."],
  ["cma", "Variances", "Unfavourable variance", "Actual cost exceeds the standard cost allowed."],
  ["lsat", "Logic", "Contrapositive", "A → B becomes not B → not A."],
  ["lsat", "Flaw", "Correlation to causation", "An association alone does not establish a causal relationship."],
  ["mbe", "Contracts", "Mirror-image rule", "A material change in an acceptance is a counteroffer."],
  ["mbe", "Torts", "Negligence elements", "Duty, breach, causation and damages."],
  ["mbe", "Evidence", "Excited utterance", "A spontaneous statement made under the stress of a startling event."],
  ["mbe", "Con law", "State action", "The Fourteenth Amendment generally requires government action."],
  ["act", "English", "Comma splice", "Two independent clauses need a conjunction, a semicolon or a period, not a comma alone."],
  ["act", "Math", "Mean", "Sum the values and divide by the number of values."],
  ["act", "Reading", "Inference", "Use both qualifiers in the passage; do not choose an extreme conclusion."],
  ["act", "Science", "Limiting factor", "A plateau on a graph means the x-axis variable is no longer limiting."],
  ["cma", "CVP", "Contribution margin", "Price minus variable cost per unit."],
  ["cma", "Variance", "Favourable variance", "Actual cost is below the standard cost allowed."],
  ["cma", "Budgeting", "First budget", "The sales budget drives the rest of the master budget."],
  ["cma", "Ethics", "Improper journal entry", "Refuse, document and escalate through the appropriate channel."],
];

const qByExam = (exam: string, list: SeedQuestion[]) => list.filter((q) => q.exam === exam);

export const STARTER_QUESTIONS_EXPANSION_2: SeedQuestion[] = [
  ...ABIM_Q, ...ABFM_Q, ...MCAT_Q, ...SAT_Q, ...ACT_Q, ...GRE_Q, ...GMAT_Q, ...AP_Q, ...CPA_Q, ...CFA_Q, ...CMA_Q, ...LSAT_Q, ...MBE_Q,
];

export const STARTER_MATERIALS_EXPANSION_2: SeedMaterial[] = materialData.map(([exam, category, topic, title, summary, body]) =>
  note(exam)(category, topic, title, summary, body),
);

export const STARTER_FLASHCARDS_EXPANSION_2: SeedFlashcard[] = fcPairs.map(([exam, category, front, back]) =>
  card(exam)(category, category, front, back),
);

// Keep the helper used by every exam above; the import is intentionally explicit for readability.
void qByExam;
