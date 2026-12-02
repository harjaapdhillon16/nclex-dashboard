/**
 * One-off, idempotent enrichment pass: attach the original medical figure that
 * matches a question's clinical topic. Only fills `image_url` where it is still
 * NULL, so an administrator's chosen image is never overwritten.
 *
 * Run with: node --env-file=.env.local --import tsx lib/seed/attach-images.ts
 */
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";

type Rule = { url: string; label: string; keywords: string[]; stemOnly?: boolean };

const RULES: Rule[] = [
  { url: "/figures/clinical-cleft-lip.svg", label: "Cleft lip", keywords: ["cleft lip"] },
  { url: "/figures/clinical-cleft-palate.svg", label: "Cleft palate", keywords: ["cleft palate", "palatal cleft"] },
  { url: "/figures/clinical-psoriasis-plaque.svg", label: "Psoriasis", keywords: ["psoriasis", "psoriatic"] },
  { url: "/figures/clinical-eczema.svg", label: "Eczema", keywords: ["eczema", "atopic dermatitis"] },
  { url: "/figures/clinical-melanoma-abcde.svg", label: "Melanoma", keywords: ["melanoma", "abcde"] },
  { url: "/figures/clinical-herpes-zoster.svg", label: "Herpes zoster", keywords: ["herpes zoster", "shingles", "varicella-zoster"] },
  { url: "/figures/clinical-diabetic-foot-ulcer.svg", label: "Diabetic foot ulcer", keywords: ["diabetic foot", "foot ulcer", "neuropathic ulcer"] },

  { url: "/figures/ecg-atrial-fibrillation.svg", label: "ECG: AF", keywords: ["atrial fibrillation"] },
  { url: "/figures/ecg-atrial-flutter.svg", label: "ECG: flutter", keywords: ["atrial flutter"] },
  { url: "/figures/ecg-ventricular-tachycardia.svg", label: "ECG: VT", keywords: ["ventricular tachycardia"] },
  { url: "/figures/ecg-ventricular-fibrillation.svg", label: "ECG: VF", keywords: ["ventricular fibrillation"] },
  { url: "/figures/ecg-torsades.svg", label: "ECG: torsades", keywords: ["torsades"] },
  { url: "/figures/ecg-asystole.svg", label: "ECG: asystole", keywords: ["asystole"] },
  { url: "/figures/ecg-sinus-bradycardia.svg", label: "ECG: bradycardia", keywords: ["sinus bradycardia"] },
  { url: "/figures/ecg-sinus-tachycardia.svg", label: "ECG: tachycardia", keywords: ["sinus tachycardia"] },
  { url: "/figures/ecg-svt.svg", label: "ECG: SVT", keywords: ["supraventricular tachycardia", "svt"] },
  { url: "/figures/ecg-first-degree-block.svg", label: "ECG: first-degree block", keywords: ["first-degree av block", "first degree av block"] },
  { url: "/figures/ecg-mobitz-1.svg", label: "ECG: Mobitz I", keywords: ["wenckebach", "mobitz i"] },
  { url: "/figures/ecg-mobitz-2.svg", label: "ECG: Mobitz II", keywords: ["mobitz ii"] },
  { url: "/figures/ecg-third-degree-block.svg", label: "ECG: complete block", keywords: ["third-degree av block", "third degree av block", "complete heart block"] },
  { url: "/figures/ecg-pvc.svg", label: "ECG: PVC", keywords: ["premature ventricular contraction", "pvc"] },
  { url: "/figures/ecg-stemi.svg", label: "ECG: STEMI", keywords: ["stemi", "st elevation", "st-segment elevation"] },
  { url: "/figures/ecg-st-depression.svg", label: "ECG: ST depression", keywords: ["st depression", "st-segment depression"] },
  { url: "/figures/ecg-hyperkalemia.svg", label: "ECG: hyperkalaemia", keywords: ["hyperkalemia", "hyperkalaemia"] },
  { url: "/figures/ecg-hypokalemia.svg", label: "ECG: hypokalaemia", keywords: ["hypokalemia", "hypokalaemia"] },
  { url: "/figures/ecg-paced.svg", label: "ECG: paced", keywords: ["pacemaker rhythm", "paced rhythm", "ventricular pacing"] },
  { url: "/figures/ecg-waveform-labelled.svg", label: "ECG: waveform", keywords: ["ecg interpretation", "ecg strip", "electrocardiogram", "ecg waveform", "ecg"] },

  { url: "/figures/fhr-late-decel.svg", label: "FHR: late deceleration", keywords: ["late deceleration"] },
  { url: "/figures/fhr-variable-decel.svg", label: "FHR: variable deceleration", keywords: ["variable deceleration"] },
  { url: "/figures/fhr-early-decel.svg", label: "FHR: early deceleration", keywords: ["early deceleration"] },
  { url: "/figures/fhr-prolonged-decel.svg", label: "FHR: prolonged deceleration", keywords: ["prolonged deceleration"] },
  { url: "/figures/fhr-minimal-variability.svg", label: "FHR: minimal variability", keywords: ["minimal variability", "absent variability"] },
  { url: "/figures/fhr-reassuring.svg", label: "FHR: reassuring", keywords: ["reassuring fetal heart", "category i tracing"] },

  { url: "/figures/xray-chest-pneumonia.svg", label: "X-ray: pneumonia", keywords: ["chest x-ray", "chest xray", "chest radiograph", "air bronchogram", "lobar pneumonia"] },
  { url: "/figures/xray-chest-pneumothorax.svg", label: "X-ray: pneumothorax", keywords: ["tension pneumothorax", "pneumothorax"] },
  { url: "/figures/xray-bone-fracture.svg", label: "X-ray: fracture", keywords: ["distal radius fracture", "colles fracture", "wrist fracture"] },
  { url: "/figures/ct-head-hemorrhage.svg", label: "CT: haemorrhage", keywords: ["intracerebral hemorrhage", "intracerebral haemorrhage", "hemorrhagic stroke", "haemorrhagic stroke", "subarachnoid hemorrhage", "subarachnoid haemorrhage", "epidural hematoma", "subdural hematoma"] },
  { url: "/figures/ct-head-ischemic-stroke.svg", label: "CT: ischaemic stroke", keywords: ["ischemic stroke", "ischaemic stroke", "thrombolysis", "thrombectomy"] },


  { url: "/figures/diagram-pressure-injury-stages.svg", label: "Pressure injury staging", keywords: ["pressure injury", "pressure ulcer", "bedsore", "decubitus"] },
  { url: "/figures/diagram-burn-depth.svg", label: "Burn depth", keywords: ["burn depth", "burn injury", "full-thickness burn", "partial-thickness burn", "second-degree burn", "third-degree burn"] },
  { url: "/figures/diagram-chest-drainage.svg", label: "Chest drainage", keywords: ["chest tube", "chest drain", "water seal"] },
  { url: "/figures/diagram-conduction-system.svg", label: "Conduction system", keywords: ["sa node", "av node", "conduction system", "purkinje"] },
  { url: "/figures/eeg-absence-seizure.svg", label: "EEG: absence", keywords: ["absence seizure", "eeg"] },
  { url: "/figures/fhr-early-decel.svg", label: "FHR: early deceleration", keywords: ["early deceleration"] },
  { url: "/figures/fhr-prolonged-decel.svg", label: "FHR: prolonged deceleration", keywords: ["prolonged deceleration"] },
  { url: "/figures/fhr-reassuring.svg", label: "FHR: reassuring", keywords: ["reassuring fetal heart", "category i tracing"] },
  { stemOnly: true, url: "/figures/anatomy-heart-chambers.svg", label: "Heart anatomy", keywords: ["heart chambers", "mitral valve", "tricuspid valve", "left ventricle", "right ventricle", "heart anatomy"] },
  { stemOnly: true, url: "/figures/anatomy-lung-lobes.svg", label: "Lung anatomy", keywords: ["lung lobes", "lobectomy", "right lower lobe", "left lower lobe"] },
  { stemOnly: true, url: "/figures/anatomy-nephron.svg", label: "Nephron", keywords: ["nephron"] },
  { stemOnly: true, url: "/figures/anatomy-brain-lobes.svg", label: "Brain anatomy", keywords: ["frontal lobe", "parietal lobe", "temporal lobe", "occipital lobe", "cerebellum"] },
  { stemOnly: true, url: "/figures/anatomy-gi-tract.svg", label: "GI anatomy", keywords: ["gastrointestinal tract", "small intestine", "large intestine"] },
  { stemOnly: true, url: "/figures/anatomy-skin-layers.svg", label: "Skin anatomy", keywords: ["epidermis", "dermis", "skin layers", "subcutaneous tissue"] },
  { stemOnly: true, url: "/figures/anatomy-thyroid.svg", label: "Thyroid anatomy", keywords: ["thyroidectomy", "thyroid storm", "thyroid gland", "hypothyroidism", "hyperthyroidism"] },
];

export async function attachImages() {
  let total = 0;
  for (const rule of RULES) {
    // Attach only when the question stem itself names the finding or modality.
    // Word boundaries prevent false hits such as "stemi" inside "systemic".
    const clauses = rule.keywords.map((k) => {
      const safe = k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return sql`lower(q.stem) ~ ${`\\y${safe}\\y`}`;
    });
    const result = await db.execute(sql`
      UPDATE questions q SET image_url = ${rule.url},
        image_urls = array_append(coalesce(q.image_urls, '{}'::text[]), ${rule.url}),
        updated_at = now()
      WHERE q.image_url IS NULL
        AND q.status = 'published'
        AND (${sql.join(clauses, sql` OR `)})
    `);
    const n = Number((result as { rowCount?: number }).rowCount ?? 0);
    if (n > 0) console.log(`${rule.label}: +${n} (${rule.url})`);
    total += n;
  }
  const [{ n }] = (await db.execute(sql`SELECT count(*)::int AS n FROM questions WHERE image_url IS NOT NULL`)).rows as [{ n: number }];
  console.log(`Image enrichment: attached ${total} new figures; ${n} questions now have an image.`);
  return total;
}

// Allow direct execution: node --env-file=.env.local --import tsx lib/seed/attach-images.ts
if (process.argv[1]?.includes("attach-images")) {
  attachImages()
    .then(() => process.exit(0))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
