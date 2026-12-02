/**
 * Image-anchored NCLEX-RN items. Each question genuinely needs the attached figure
 * (a clinical finding, ECG, radiograph, anatomy or procedure) rather than using an
 * image as decoration. Original writing for QREXq.
 */
import type { QuestionExtras, SeedQuestion } from "@/lib/questions/types";

const IDS = ["a", "b", "c", "d"];
const E = "nclex-rn";

type O = [string, string];
function q(opts: {
  category: string;
  subject: string;
  system: string;
  topic: string;
  difficulty: "easy" | "moderate" | "difficult";
  stem: string;
  options: O[];
  correct: number;
  rationale: string;
  imageUrl: string;
  tags: string[];
  takeaway: string;
}): SeedQuestion {
  const extras: QuestionExtras = {
    whyCorrect: opts.options[opts.correct][1],
    keyTakeaway: opts.takeaway,
    strategy: "Read the visual first, then match the finding to the safest nursing action.",
  };
  return {
    exam: E,
    category: opts.category,
    subject: opts.subject,
    system: opts.system,
    topic: opts.topic,
    type: "mcq",
    difficulty: opts.difficulty,
    stem: opts.stem,
    imageUrl: opts.imageUrl,
    imageUrls: [opts.imageUrl],
    content: { options: opts.options.map(([text], i) => ({ id: IDS[i], text })) },
    answer: { correct: IDS[opts.correct] },
    rationale: opts.rationale,
    optionExplanations: Object.fromEntries(opts.options.map(([, e], i) => [IDS[i], e])),
    extras,
    tags: opts.tags,
  };
}

export const IMAGE_QUESTIONS: SeedQuestion[] = [
  q({
    category: "Health Promotion and Maintenance",
    subject: "Pediatrics",
    system: "Integumentary",
    topic: "Cleft lip",
    difficulty: "easy",
    stem: "The image shows a newborn with a complete unilateral cleft lip. Which feeding instruction should the nurse give the parents?",
    options: [
      ["Use a soft, wide-based bottle and feed the infant upright", "A wide-based nipple helps the infant seal around the cleft; upright positioning reduces nasal regurgitation and aspiration."],
      ["Lay the infant flat and use a long, narrow nipple", "Flat positioning increases the risk of milk entering the nose and being aspirated."],
      ["Feed only with a spoon until surgical repair", "Spoon feeding is not the routine method and can increase aspiration risk in a newborn."],
      ["Withhold oral feeds until the lip is repaired", "Infants need nutrition before repair; feeding support is the priority."],
    ],
    correct: 0,
    rationale:
      "Cleft lip impairs the infant's ability to form a seal. Feed upright with a soft, wide-based nipple, pace the feed and burp frequently. Assess weight and intake, and refer early to a feeding specialist. Surgical repair usually occurs around 3–6 months.",
    imageUrl: "/figures/clinical-cleft-lip.svg",
    tags: ["cleft lip", "newborn", "feeding", "pediatrics"],
    takeaway: "Cleft lip: upright feeding, wide-based nipple, feeding support before repair.",
  }),
  q({
    category: "Reduction of Risk Potential",
    subject: "Pediatrics",
    system: "Respiratory",
    topic: "Cleft palate repair",
    difficulty: "moderate",
    stem: "The image shows a midline cleft palate. A toddler has just returned from palatal repair. Which postoperative instruction is most important?",
    options: [
      ["Avoid straws and hard utensils that could disrupt the suture line", "Suction and hard objects can tear the fresh repair; the child needs soft foods and careful oral care."],
      ["Encourage vigorous coughing every hour", "Vigorous coughing increases tension on the repair and is not routine."],
      ["Place the child prone to drain secretions", "Prone positioning after palatal repair can compromise the airway and pressure the repair."],
      ["Use a regular sippy cup with a hard spout immediately", "Hard spouts can traumatise the suture line; follow the surgeon's specific feeding plan."],
    ],
    correct: 0,
    rationale:
      "After cleft palate repair, protect the suture line: avoid straws, hard foods and utensils, follow the surgeon's soft-diet and feeding plan, and use elbow restraints if ordered. Monitor for bleeding, airway compromise and dehydration.",
    imageUrl: "/figures/clinical-cleft-palate.svg",
    tags: ["cleft palate", "postoperative", "pediatrics", "airway"],
    takeaway: "Palate repair: protect the suture line; no straws or hard objects.",
  }),
  q({
    category: "Basic Care and Comfort",
    subject: "Adult Health",
    system: "Integumentary",
    topic: "Psoriasis",
    difficulty: "moderate",
    stem: "The image shows well-demarcated salmon plaques with silvery scale on the elbows. Which statement by the client indicates correct understanding of psoriasis care?",
    options: [
      ["I will use moisturiser daily and avoid scratching the plaques", "Emollients and avoiding trauma reduce scaling and the Koebner response; scratching can worsen plaques and cause infection."],
      ["I should stop all topical steroids as soon as the scale disappears", "Steroids should be tapered or used as prescribed; abrupt stopping can cause a flare."],
      ["Psoriasis is contagious, so I should avoid hugging my family", "Psoriasis is immune-mediated and not contagious."],
      ["Sun exposure will always cure the plaques", "Phototherapy can help, but uncontrolled sun exposure can burn skin and is not a cure."],
    ],
    correct: 0,
    rationale:
      "Psoriasis is a chronic immune-mediated condition. Care includes emollients, prescribed topical therapy, avoiding skin trauma, and screening for psoriatic arthritis and metabolic syndrome. It is not contagious.",
    imageUrl: "/figures/clinical-psoriasis-plaque.svg",
    tags: ["psoriasis", "skin", "patient education"],
    takeaway: "Psoriasis: moisturise, avoid trauma, use prescribed topicals, not contagious.",
  }),
  q({
    category: "Reduction of Risk Potential",
    subject: "Adult Health",
    system: "Integumentary",
    topic: "Melanoma screening",
    difficulty: "moderate",
    stem: "The image shows a pigmented lesion with the ABCDE features labelled. Which finding should prompt the nurse to arrange urgent dermatology review?",
    options: [
      ["A lesion that is evolving in size, shape and colour", "Evolution is the most important warning sign for melanoma and warrants urgent assessment."],
      ["A uniformly brown freckle that has been unchanged for years", "A stable, uniform macule is less concerning than an evolving lesion."],
      ["A symmetrical lesion smaller than 3 mm", "Symmetry and small size are less concerning, although any new lesion should be assessed."],
      ["A lesion that blanches completely with pressure", "Blanching suggests a vascular lesion; melanoma typically does not blanch."],
    ],
    correct: 0,
    rationale:
      "Use ABCDE: asymmetry, border irregularity, colour variation, diameter greater than 6 mm and evolution. Any evolving lesion needs prompt assessment and biopsy; do not reassure without examination.",
    imageUrl: "/figures/clinical-melanoma-abcde.svg",
    tags: ["melanoma", "skin cancer", "screening"],
    takeaway: "Evolving pigmented lesion = urgent dermatology assessment.",
  }),
  q({
    category: "Safety and Infection Control",
    subject: "Adult Health",
    system: "Integumentary",
    topic: "Herpes zoster",
    difficulty: "easy",
    stem: "The image shows grouped vesicles in a single thoracic dermatome. Which precaution is correct until the lesions crust?",
    options: [
      ["Contact precautions and covering the lesions", "Zoster spreads by contact with vesicle fluid; covering lesions and contact precautions prevent transmission."],
      ["Airborne precautions with an N95 for all staff", "Airborne precautions are used for varicella in some settings, but localised zoster is managed with contact precautions plus standard precautions."],
      ["No precautions once the rash appears", "The patient is contagious until lesions crust."],
      ["Droplet precautions only", "Droplet precautions do not address contact with vesicle fluid."],
    ],
    correct: 0,
    rationale:
      "Localised herpes zoster requires contact precautions until lesions crust, with lesions covered. Avoid exposure of pregnant, immunocompromised and non-immune people. Start antivirals early and assess for ocular or ear involvement.",
    imageUrl: "/figures/clinical-herpes-zoster.svg",
    tags: ["herpes zoster", "contact precautions", "infection control"],
    takeaway: "Zoster: contact precautions until crusted; cover the lesions.",
  }),
  q({
    category: "Physiological Adaptation",
    subject: "Adult Health",
    system: "Integumentary",
    topic: "Diabetic foot ulcer",
    difficulty: "moderate",
    stem: "The image shows a punched-out ulcer over a metatarsal head with surrounding callus. Which action is the priority to promote healing?",
    options: [
      ["Offload pressure from the ulcer", "Pressure relief is essential; without offloading, the ulcer cannot heal even with good dressings."],
      ["Soak the foot in hot water twice daily", "Hot soaks can macerate tissue and burn insensate skin."],
      ["Walk barefoot at home to let air reach the ulcer", "Barefoot walking increases trauma and infection risk in neuropathy."],
      ["Apply a tight elastic bandage to the whole foot", "Tight bandaging can impair perfusion; compression is not routine for a neuropathic ulcer."],
    ],
    correct: 0,
    rationale:
      "Diabetic foot ulcers need pressure offloading, debridement and appropriate dressings, infection assessment, perfusion checks and glucose control. Daily foot inspection and protective footwear prevent recurrence.",
    imageUrl: "/figures/clinical-diabetic-foot-ulcer.svg",
    tags: ["diabetic foot", "offloading", "wound care"],
    takeaway: "Diabetic foot ulcer: offload first, then debride, dress and treat infection.",
  }),
  q({
    category: "Basic Care and Comfort",
    subject: "Fundamentals",
    system: "Integumentary",
    topic: "Pressure injury staging",
    difficulty: "moderate",
    stem: "The image shows the four pressure-injury stages. A client has a full-thickness wound with visible subcutaneous fat but no exposed muscle, tendon or bone. Which stage is this?",
    options: [
      ["Stage 3", "Stage 3 is full-thickness loss with visible fat; muscle, tendon and bone are not exposed."],
      ["Stage 1", "Stage 1 is intact skin with non-blanchable erythema."],
      ["Stage 2", "Stage 2 is partial-thickness loss with a shallow open wound or blister."],
      ["Stage 4", "Stage 4 exposes muscle, tendon, cartilage or bone."],
    ],
    correct: 0,
    rationale:
      "Stage 3 pressure injuries are full-thickness and expose subcutaneous fat. Stage 4 extends to muscle, tendon, cartilage or bone. Stage 2 is partial-thickness, and stage 1 is intact skin with non-blanchable redness.",
    imageUrl: "/figures/diagram-pressure-injury-stages.svg",
    tags: ["pressure injury", "staging", "skin"],
    takeaway: "Fat visible = stage 3; muscle/bone visible = stage 4.",
  }),
  q({
    category: "Physiological Adaptation",
    subject: "Adult Health",
    system: "Integumentary",
    topic: "Burn depth",
    difficulty: "moderate",
    stem: "The image compares superficial, partial-thickness and full-thickness burns. A client has a leathery, white, painless burn that does not blanch. Which depth is most likely?",
    options: [
      ["Full-thickness (third-degree) burn", "Full-thickness burns destroy the dermis and skin appendages, appearing leathery and often painless because nerve endings are destroyed."],
      ["Superficial (first-degree) burn", "Superficial burns are red, painful and blanch."],
      ["Partial-thickness (second-degree) burn", "Partial-thickness burns are painful and blister; they still have sensation."],
      ["A superficial abrasion", "An abrasion involves the epidermis and is painful, not leathery."],
    ],
    correct: 0,
    rationale:
      "Full-thickness burns are white or charred, leathery and often insensate. They may require grafting and carry major fluid, infection and airway risks. Assess airway, burn size, circulation and tetanus status.",
    imageUrl: "/figures/diagram-burn-depth.svg",
    tags: ["burn", "depth", "skin"],
    takeaway: "Leathery and painless = full-thickness burn.",
  }),
  q({
    category: "Reduction of Risk Potential",
    subject: "Adult Health",
    system: "Respiratory",
    topic: "Chest X-ray interpretation",
    difficulty: "moderate",
    stem: "The image shows a right lower-zone opacity with air bronchograms. A client has fever, productive cough and right basilar crackles. Which finding is most consistent with the image?",
    options: [
      ["Right lower lobe pneumonia", "Airspace opacity with air bronchograms in a febrile client with crackles is the classic pattern of lobar pneumonia."],
      ["Tension pneumothorax", "Pneumothorax causes a radiolucent area with absent lung markings, not an opacity with air bronchograms."],
      ["Pulmonary embolism without infarction", "Pulmonary embolism often has a normal chest radiograph or non-specific findings."],
      ["Pleural effusion alone", "Effusion blunts the costophrenic angle and is usually homogeneous, without air bronchograms."],
    ],
    correct: 0,
    rationale:
      "Consolidation with air bronchograms is characteristic of pneumonia. Correlate with the clinical picture, obtain cultures when appropriate, start antibiotics promptly, and monitor oxygenation and sepsis.",
    imageUrl: "/figures/xray-chest-pneumonia.svg",
    tags: ["x-ray", "pneumonia", "respiratory"],
    takeaway: "Opacity + air bronchograms + fever/crackles = pneumonia.",
  }),
  q({
    category: "Physiological Adaptation",
    subject: "Adult Health",
    system: "Respiratory",
    topic: "Tension pneumothorax",
    difficulty: "difficult",
    stem: "The image shows absent lung markings and mediastinal shift after a client suddenly develops severe dyspnoea and hypotension. What is the priority action?",
    options: [
      ["Prepare for immediate needle decompression", "Tension pneumothorax is a clinical emergency; decompression must not wait for imaging or chest-tube setup."],
      ["Order a repeat chest X-ray first", "Imaging delays life-saving decompression in an unstable patient."],
      ["Give a nebulised bronchodilator", "Bronchodilators do not treat pleural air and may delay decompression."],
      ["Place the client flat and observe", "Flat positioning can worsen respiratory compromise; the patient needs urgent decompression."],
    ],
    correct: 0,
    rationale:
      "Tension pneumothorax causes obstructive shock and respiratory failure. Give high-flow oxygen and prepare for immediate needle decompression, followed by a chest tube. Do not wait for a chest X-ray in an unstable client.",
    imageUrl: "/figures/xray-chest-pneumothorax.svg",
    tags: ["pneumothorax", "emergency", "x-ray"],
    takeaway: "Tension pneumothorax: decompress first, image later.",
  }),
  q({
    category: "Physiological Adaptation",
    subject: "Adult Health",
    system: "Neurological",
    topic: "Intracerebral haemorrhage",
    difficulty: "difficult",
    stem: "The image shows a hyperdense collection in the basal ganglia on a non-contrast CT head. Which action is the priority?",
    options: [
      ["Assess airway, level of consciousness, pupils and blood pressure", "Airway and neurological assessment come first, followed by blood-pressure control, reversal of anticoagulation and neurosurgical review."],
      ["Give aspirin immediately", "Aspirin can worsen bleeding and is contraindicated in acute intracerebral haemorrhage."],
      ["Start thrombolysis", "Thrombolysis is contraindicated in haemorrhagic stroke."],
      ["Give a bolus of normal saline and discharge", "This is an acute neurological emergency requiring admission and monitoring."],
    ],
    correct: 0,
    rationale:
      "Acute intracerebral haemorrhage is a neurological emergency. Prioritise airway and neuro observations, blood-pressure control per protocol, reversal of anticoagulants and urgent neurosurgical review. Avoid antiplatelets and thrombolysis.",
    imageUrl: "/figures/ct-head-hemorrhage.svg",
    tags: ["ct", "haemorrhage", "stroke", "emergency"],
    takeaway: "Haemorrhagic stroke: airway/neuro first, reverse anticoagulation, no thrombolysis.",
  }),
  q({
    category: "Physiological Adaptation",
    subject: "Adult Health",
    system: "Cardiovascular",
    topic: "Heart anatomy",
    difficulty: "easy",
    stem: "The image labels the heart chambers and valves. A client has left-sided heart failure. Which chamber is primarily failing?",
    options: [
      ["Left ventricle", "Left ventricular failure causes pulmonary congestion and reduced systemic output."],
      ["Right atrium", "Right atrial failure would primarily cause systemic venous congestion."],
      ["Left atrium", "The left atrium receives oxygenated blood from the lungs; it is not the primary pump to the body."],
      ["Right ventricle", "Right ventricular failure causes systemic congestion, not pulmonary oedema."],
    ],
    correct: 0,
    rationale:
      "The left ventricle pumps against systemic pressure. When it fails, blood backs up into the left atrium and pulmonary circulation, causing dyspnoea, orthopnoea and pulmonary oedema. Right heart failure causes peripheral oedema and jugular venous distension.",
    imageUrl: "/figures/anatomy-heart-chambers.svg",
    tags: ["heart failure", "anatomy", "left ventricle"],
    takeaway: "Left ventricle fails → pulmonary congestion; right ventricle fails → systemic congestion.",
  }),
  q({
    category: "Reduction of Risk Potential",
    subject: "Adult Health",
    system: "Endocrine",
    topic: "Thyroid surgery",
    difficulty: "moderate",
    stem: "The image shows the thyroid gland with the parathyroid glands on its posterior surface. Which complication should the nurse monitor for after total thyroidectomy?",
    options: [
      ["Hypocalcaemia from parathyroid injury", "The parathyroids sit on the posterior thyroid; injury can cause hypocalcaemia with perioral tingling, cramps or tetany."],
      ["Hypercalcaemia from parathyroid stimulation", "Parathyroid injury reduces PTH and causes hypocalcaemia, not hypercalcaemia."],
      ["Hyperthyroidism immediately after surgery", "Removing the thyroid reduces thyroid hormone; thyroid storm is a preoperative or intraoperative risk."],
      ["Diabetes insipidus", "Diabetes insipidus is related to pituitary/ADH problems, not thyroidectomy."],
    ],
    correct: 0,
    rationale:
      "After thyroidectomy, monitor for bleeding, airway compromise, hypocalcaemia and recurrent laryngeal nerve injury. Hypocalcaemia causes perioral numbness, cramps, Chvostek and Trousseau signs; report it and prepare calcium replacement.",
    imageUrl: "/figures/anatomy-thyroid.svg",
    tags: ["thyroidectomy", "hypocalcaemia", "anatomy"],
    takeaway: "Thyroidectomy: watch the airway and calcium (parathyroids are posterior).",
  }),
];
