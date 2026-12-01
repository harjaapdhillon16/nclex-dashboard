import type { Brief } from "../index";

export const BRIEFS_13: Record<string, Brief> = {
  // ---------------------------------------------------------------- M14 Dosage
  "M14-A-008": {
    summary: "Weight conversion changes pounds, kilograms, grams and ounces so that weight-based doses are calculated from kilograms. Converting before calculating prevents a common 2.2-fold dosing error.",
    key: [
      "1 kg = 2.2 lb; 1 lb = 16 oz; 1 kg = 1000 g",
      "Pounds to kilograms: divide by 2.2. Kilograms to pounds: multiply by 2.2",
      "Worked example: 154 lb / 2.2 = 70 kg",
      "Infant example: 7 lb 8 oz = 7.5 lb; 7.5 / 2.2 = 3.41 kg (round per policy, usually to 1-2 decimals)",
      "Always use the actual measured weight, in kilograms, for dosing",
    ],
    assess: [
      "Order written in mg/kg or mcg/kg/min while the chart lists weight in pounds",
      "Pediatric, neonatal or high-alert drug orders where weight drives the dose",
      "Family-reported weight that differs from the measured admission weight",
    ],
    care: [
      "Weigh the patient on the same calibrated scale and record kilograms in the chart",
      "Convert pounds to kilograms before any weight-based calculation, then recheck the result",
      "Check that the answer is reasonable: kilograms should be about half the pound value",
      "Use a second nurse to verify weight-based doses for high-alert drugs and children",
      "Do not round the weight early; round only the final dose per policy",
    ],
    teach: [
      "Teach parents to report an accurate current weight for children's medicine doses",
      "Explain that home scales and pounds vs kilograms settings can differ from clinic readings",
    ],
    redFlags: [
      "Dose looks about 2 times too high or too low -> recalculate and verify the weight units",
      "Weight in the chart is not recent for a child or critically ill patient -> reweigh before dosing",
    ],
    priority: "Convert pounds to kilograms (divide by 2.2) before any weight-based dose, and confirm the answer is reasonable.",
  },

  "M14-A-009": {
    summary: "Temperature conversion moves between Celsius and Fahrenheit. The NCLEX may ask for a converted value or a decision about whether a temperature needs action.",
    key: [
      "Celsius to Fahrenheit: F = (C x 1.8) + 32",
      "Fahrenheit to Celsius: C = (F - 32) / 1.8",
      "Worked example: 38.5 C x 1.8 = 69.3; 69.3 + 32 = 101.3 F",
      "Worked example: 102.2 F - 32 = 70.2; 70.2 / 1.8 = 39.0 C",
      "Reference points: 37 C = 98.6 F (typical normal); 38 C = 100.4 F (fever threshold)",
    ],
    assess: [
      "Question gives a temperature in one scale and the threshold in the other",
      "Fever, hypothermia or heat illness scenario with a thermometer in a different unit",
      "Infant fever readings that require immediate provider notification",
    ],
    care: [
      "Do the subtraction or addition inside the parentheses first (order of operations)",
      "Check reasonableness: a fever in C should convert to a value above 100.4 F",
      "Use the same route and device for repeat temperatures so trends are comparable",
      "Report fever per policy and reassess after antipyretics or cooling measures",
      "Round to one decimal place unless instructed otherwise",
    ],
    teach: [
      "Teach families which scale their home thermometer uses and when to call for fever",
      "Teach to avoid aspirin for fever in children and to use the dose by weight for antipyretics",
    ],
    redFlags: [
      "Infant under 3 months with temperature 38 C (100.4 F) or higher -> notify the provider immediately",
      "Temperature above 40 C (104 F) or heat stroke signs -> start cooling and call for emergency help",
    ],
    priority: "Memorize F = (C x 1.8) + 32 and C = (F - 32) / 1.8, and do the parentheses first.",
  },

  "M14-A-010": {
    summary: "Oral dosage calculation determines how many tablets or milliliters to give from the ordered dose and the available strength. It is the foundation formula for most NCLEX math items.",
    key: [
      "Formula: Desired dose / Dose on hand x Quantity (tablet or mL) = amount to give",
      "Worked example: order 250 mg, have 125 mg per tablet; 250 / 125 x 1 = 2 tablets",
      "Liquid example: order 400 mg, have 200 mg per 5 mL; 400 / 200 x 5 = 10 mL",
      "Convert to the same unit first (1 g = 1000 mg; 1 mg = 1000 mcg) before calculating",
      "Do not crush or split extended-release, enteric-coated or other unsplittable forms",
    ],
    assess: [
      "Order unit (mg, g, mcg) differs from the label unit on the package",
      "Patient cannot swallow tablets or has a feeding tube, so a liquid form is needed",
      "Calculated amount is an impractical number such as 7.5 tablets of an unscored tablet",
    ],
    care: [
      "Verify the order, patient identity, drug, dose, route and time (rights of medication administration)",
      "Convert units, then set up the formula and cancel units to confirm the answer is in tablets or mL",
      "Use the oral syringe or calibrated cup for liquids; measure at eye level at the meniscus",
      "Recheck with another nurse when the calculated amount is unusual or the drug is high alert",
      "Round liquid doses per policy (commonly to the nearest tenth) and tablets only if scored",
    ],
    teach: [
      "Teach patients to use the supplied measuring device, not a kitchen spoon",
      "Teach not to crush or chew long-acting medication unless the label allows it",
    ],
    redFlags: [
      "Calculated dose is more than 2-3 tablets or an unusual volume -> recheck the math and the order",
      "Patient questions the pill's appearance or dose -> stop and verify before giving",
    ],
    priority: "Convert units first, then use Desired / Have x Quantity and verify that the answer is reasonable.",
  },

  "M14-A-011": {
    summary: "Injectable dosage calculation finds the volume of liquid medication to draw up from the concentration on the vial. Volume limits by route make a reasonableness check essential.",
    key: [
      "Formula: Desired dose / Dose on hand x Quantity (mL) = volume to inject",
      "Worked example: order morphine 6 mg, have 10 mg per 1 mL; 6 / 10 x 1 = 0.6 mL",
      "Second example: order 75 mg, have 100 mg per 2 mL; 75 / 100 x 2 = 1.5 mL",
      "Typical limits: subcutaneous up to 1 mL; adult deltoid IM about 1 mL; vastus lateralis or ventrogluteal up to 3 mL",
      "Measure with the smallest syringe that fits: tuberculin syringe for under 1 mL, to the hundredth",
    ],
    assess: [
      "Vial concentration expressed as mg/mL, units/mL or mcg/mL",
      "Volume exceeds the maximum for the injection site",
      "Pediatric or opioid dose where small errors are dangerous",
    ],
    care: [
      "Check the vial label, concentration and expiration against the order before drawing up",
      "Calculate the volume, confirm it is reasonable, and split large IM volumes into two sites if needed",
      "Have a second nurse verify high-alert injectables such as opioids, heparin and insulin",
      "Use aseptic technique and safety-engineered needles; dispose in a sharps container",
      "Document the site, time and volume given and monitor for the drug effect",
    ],
    teach: [
      "Teach self-injection technique, site rotation and sharps disposal for home injectables",
      "Teach the expected effect and when to report adverse effects after the dose",
    ],
    redFlags: [
      "Calculated volume exceeds the site limit -> recheck the math and the concentration before injecting",
      "Dose differs from usual or the vial strength is not the one you expected -> stop and verify",
    ],
    priority: "Always verify the vial concentration and confirm the calculated volume is reasonable for the route and site.",
  },

  "M14-A-012": {
    summary: "IV flow rate in mL/hour is what an electronic pump is programmed to deliver. Most NCLEX pump questions are simple volume-over-time calculations.",
    key: [
      "Formula: Total volume (mL) / Time (hours) = mL/hour",
      "Worked example: 1000 mL over 8 hours = 1000 / 8 = 125 mL/hour",
      "Minutes to hours: 30 minutes = 0.5 hour; 90 minutes = 1.5 hours",
      "Piggyback example: 100 mL over 30 minutes = 100 / 0.5 = 200 mL/hour",
      "Always program both rate (mL/hr) and volume to be infused (VTBI) on the pump",
    ],
    assess: [
      "Order gives total volume and duration instead of a rate",
      "Infusion is behind or ahead of schedule at the time of checking",
      "Pump alarms, infiltration signs or fluid overload signs",
    ],
    care: [
      "Verify the order, solution, additive and rate against the bag label at the bedside",
      "Calculate mL/hour, set the pump and check the line, site and patient response each hour",
      "Do not speed up a behind-schedule infusion to catch up; recalculate and ask the provider",
      "Monitor intake and output, lung sounds and weight for patients receiving large volumes",
      "Use a second nurse independent double check for high-alert infusions",
    ],
    teach: [
      "Teach patients not to adjust the pump and to call for alarms or pain at the IV site",
      "Teach to report swelling, coolness, shortness of breath or a sudden headache during infusions",
    ],
    redFlags: [
      "Infiltration signs (swelling, coolness, pain) -> stop the infusion and restart the IV elsewhere",
      "Crackles, dyspnea or jugular distention during fluids -> slow the rate and notify the provider",
    ],
    priority: "For pumps, divide total volume by hours (convert minutes to hours) and confirm the rate with the order.",
  },

  "M14-A-013": {
    summary: "IV drip rate in drops per minute is used for gravity infusions and manual regulation. The drop factor on the tubing package determines the calculation.",
    key: [
      "Formula: Volume (mL) x Drop factor (gtt/mL) / Time (minutes) = gtt/min",
      "Worked example: 1000 mL over 8 hours, 15 gtt/mL; 1000 x 15 / 480 = 31.25 = 31 gtt/min",
      "Macrodrip sets are commonly 10, 15 or 20 gtt/mL; microdrip is 60 gtt/mL",
      "With microdrip tubing, gtt/min equals mL/hour",
      "Round drops to a whole number because you cannot count part of a drop",
    ],
    assess: [
      "Tubing package drop factor is stated in the question or on the label",
      "Time given in hours must be converted to minutes (hours x 60)",
      "Small-volume or pediatric infusions requiring microdrip tubing",
    ],
    care: [
      "Check the tubing package for the drop factor; do not assume 15",
      "Convert time to minutes, calculate gtt/min and count drops in the drip chamber for a full minute",
      "Recheck the rate regularly, since position changes and tubing kinks affect gravity flow",
      "Inspect the IV site and compare the volume infused to what is expected each hour",
      "Use an electronic pump for high-alert or critical medications when available",
    ],
    teach: [
      "Teach patients to avoid raising or lowering the IV bag or pulling on the tubing",
      "Teach them to report leaking, pain, or redness at the IV site",
    ],
    redFlags: [
      "Free-flow of solution -> clamp the tubing at once and assess the patient",
      "Rate far off schedule or site infiltrated -> stop, assess and correct per policy",
    ],
    priority: "Use volume x drop factor / minutes, and read the drop factor from the tubing package.",
  },

  "M14-A-014": {
    summary: "Infusion pump calculations cover mL/hour programming and continuous drug infusions dosed per minute or per kilogram. Titrated drips require unit conversion and a concentration check.",
    key: [
      "Concentration (mg/mL) = drug amount in bag / bag volume",
      "Worked example: dopamine 400 mg in 250 mL = 1.6 mg/mL",
      "Dose 5 mcg/kg/min at 80 kg = 400 mcg/min x 60 = 24,000 mcg/hour = 24 mg/hour",
      "Rate = 24 mg/hour / 1.6 mg/mL = 15 mL/hour",
      "Smart pumps use a drug library with dose limits; still verify the calculation independently",
    ],
    assess: [
      "Order written in mcg/kg/min, mg/min or units/hour instead of mL/hour",
      "Pre-mixed bag concentration differs from the one the order assumes",
      "Titration orders based on blood pressure, heart rate or glucose",
    ],
    care: [
      "Verify the drug, concentration, dose and rate against the order with a second nurse for high-alert drips",
      "Convert dose units step by step (kg, minutes to hours, mcg to mg) and write each step",
      "Program the pump through the drug library, check the limits and the line label",
      "Titrate only within the ordered parameters and record each change and response",
      "Use a dedicated line and never bolus tubing; trace tubing from bag to patient",
    ],
    teach: [
      "Explain to the patient and family why they must not touch the pump settings",
      "Teach them to report chest pain, dizziness, headache or pain at the IV site",
    ],
    redFlags: [
      "Pump alarm for air in line or occlusion -> stop, assess the patient and correct the cause",
      "Hypotension, tachycardia or arrhythmia during a vasoactive drip -> pause per protocol and call the provider",
    ],
    priority: "Confirm the bag concentration first, then convert the ordered dose to mL/hour and double-check high-alert drips.",
  },

  "M14-A-015": {
    summary: "Weight-based dosage calculation multiplies the ordered dose per kilogram by the patient's weight. It is the core method for pediatric and many critical-care medications.",
    key: [
      "Formula: Dose (mg/kg) x Weight (kg) = total dose; divide by drug concentration for volume",
      "Worked example: order 10 mg/kg/dose for a child weighing 22 kg; 10 x 22 = 220 mg per dose",
      "Convert weight first if given in pounds: 44 lb / 2.2 = 20 kg",
      "Daily dose divided into doses: 30 mg/kg/day x 20 kg = 600 mg/day; divided every 8 hours = 200 mg per dose",
      "Compare the calculated dose to the safe range for the drug before giving it",
    ],
    assess: [
      "Weight in pounds or grams that needs conversion",
      "Order stated per day versus per dose",
      "Pediatric patient, older adult, or renal or hepatic impairment affecting the dose",
    ],
    care: [
      "Obtain an actual weight in kilograms and verify the order is in mg/kg per dose or per day",
      "Calculate the dose, check against the drug reference safe range, and then calculate volume to give",
      "Have a second nurse verify pediatric and high-alert drugs",
      "Question any dose that exceeds the usual adult maximum for a child",
      "Document the weight, dose, calculation and patient response",
    ],
    teach: [
      "Teach parents to use the dosing device and the weight-based dose prescribed",
      "Teach not to use leftover medication from another child or adult",
    ],
    redFlags: [
      "Calculated dose is outside the safe range -> hold and clarify with the provider",
      "Decimal point error produces a 10-fold overdose -> recheck with a second nurse before giving",
    ],
    priority: "Use the weight in kilograms, determine whether the order is per dose or per day, and verify the dose is in the safe range.",
  },

  "M14-A-017": {
    summary: "Heparin calculations convert units/hour and weight-based protocols to mL/hour. Heparin is a high-alert drug, so independent double checks and aPTT monitoring are critical.",
    key: [
      "Concentration example: heparin 25,000 units in 250 mL = 100 units/mL",
      "Rate example: order 1,200 units/hour / 100 units/mL = 12 mL/hour",
      "Weight-based bolus: 80 units/kg x 75 kg = 6,000 units; with a 5,000 units/mL vial, 6,000 / 5,000 = 1.2 mL",
      "Weight-based infusion: 18 units/kg/hour x 75 kg = 1,350 units/hour; 1,350 / 100 = 13.5 mL/hour",
      "Dose is adjusted by aPTT or anti-Xa level according to the facility protocol",
    ],
    assess: [
      "Bleeding signs: bruising, hematuria, melena, gum bleeding, falling hemoglobin",
      "Platelet count dropping (possible heparin-induced thrombocytopenia)",
      "New back pain, neurologic changes or hypotension suggesting hidden hemorrhage",
    ],
    care: [
      "Verify the concentration, rate and patient weight with an independent second nurse before starting",
      "Check aPTT per protocol (commonly about every 6 hours until therapeutic) and adjust only per protocol",
      "Use a dedicated pump and clearly label the heparin line to avoid flush and bolus mix-ups",
      "Assess for bleeding every shift, apply pressure to sites and avoid IM injections",
      "Keep protamine sulfate available as the antidote",
    ],
    labs: [
      "aPTT typical control 25-35 seconds; therapeutic heparin goal is about 1.5-2.5 times control (often 60-80 seconds), per protocol",
      "Anti-Xa (typical therapeutic range 0.3-0.7 units/mL) is used by some protocols",
      "Platelets 150,000-400,000/mm3 (typical adult range); a drop of 50% or more suggests HIT",
    ],
    meds: [
      "Heparin is a high-alert anticoagulant; always use two-nurse verification of dose and pump settings",
      "Protamine sulfate reverses heparin; stop the infusion and call the provider for major bleeding",
      "Stop heparin and notify the provider if platelets fall significantly",
    ],
    teach: [
      "Teach bleeding precautions: soft toothbrush, electric razor and prompt reporting of any bleeding",
      "Explain why frequent blood tests are needed while on a heparin infusion",
    ],
    redFlags: [
      "Active bleeding or aPTT above target -> stop infusion per protocol and notify the provider",
      "Sudden headache, vision change or confusion -> suspect intracranial bleed; call a rapid response",
    ],
    priority: "Double-check heparin concentration and rate with another nurse, and monitor aPTT and bleeding closely.",
  },

  "M14-A-018": {
    summary: "Insulin calculations cover drawing up units accurately, mixing insulins, and IV insulin infusions. Insulin is high alert, and errors in units cause severe hypoglycemia.",
    key: [
      "U-100 insulin contains 100 units per mL; use only insulin syringes for insulin",
      "Worked example: 12 units of U-100 insulin = 12 / 100 x 1 = 0.12 mL, which is the 12-unit mark on an insulin syringe",
      "Insulin infusion: 100 units regular insulin in 100 mL saline = 1 unit/mL; order 6 units/hour = 6 mL/hour",
      "Mixing NPH and regular: draw up clear (regular) before cloudy (NPH); remember clear to cloudy",
      "Only regular insulin (or specific rapid-acting insulins per policy) may be given intravenously",
    ],
    assess: [
      "Blood glucose before meals and at bedtime, and before sliding-scale doses",
      "Hypoglycemia: shakiness, sweating, confusion, tachycardia",
      "Hyperglycemia signs and potassium changes during IV insulin therapy",
    ],
    care: [
      "Check glucose, then verify the type of insulin, dose and timing with the meal tray",
      "Have a second nurse verify insulin doses and IV infusion settings per policy",
      "Rotate injection sites and do not massage rapid-acting or regular insulin sites",
      "Give rapid-acting insulin within 15 minutes of a meal and regular about 30 minutes before",
      "Treat low glucose with 15 g fast-acting carbohydrate and recheck in 15 minutes",
    ],
    labs: [
      "Blood glucose 70-99 mg/dL fasting (typical adult range); below 70 mg/dL is hypoglycemia",
      "Potassium 3.5-5.0 mEq/L (typical adult range); IV insulin shifts potassium into cells, so monitor for hypokalemia",
    ],
    meds: [
      "Insulin is a high-alert drug; write out units and never use the abbreviation U",
      "Never give NPH or mixed insulin intravenously",
      "Glargine and detemir should not be mixed with other insulins in one syringe",
    ],
    teach: [
      "Teach the insulin type, onset, peak, injection technique and site rotation",
      "Teach recognition and treatment of hypoglycemia and to always carry a fast-acting carbohydrate",
      "Teach not to skip meals after injecting rapid-acting or regular insulin",
    ],
    redFlags: [
      "Glucose below 70 mg/dL with symptoms -> give 15 g fast carbohydrate; if unresponsive give glucagon or IV dextrose",
      "Potassium below 3.3 mEq/L during an insulin infusion -> hold insulin and notify the provider",
    ],
    priority: "Verify insulin type and units with a second nurse, and draw up clear before cloudy.",
  },

  "M14-A-019": {
    summary: "Reconstitution is adding the correct diluent to a powdered drug to make a solution of known concentration. The label, not memory, tells how much diluent to use and how long the solution stays stable.",
    key: [
      "Concentration after mixing = total drug in vial / final volume in mL",
      "Worked example: 1 g (1000 mg) vial, label says add 9.6 mL for a final volume of 10 mL = 100 mg/mL",
      "Dose to give: order 400 mg / 100 mg per mL = 4 mL",
      "Use only the diluent the label specifies (sterile water, normal saline, bacteriostatic water)",
      "Label the vial with the concentration, date, time, expiration and your initials",
    ],
    assess: [
      "Package insert gives several dilution options producing different concentrations",
      "Powder is not fully dissolved or the solution is cloudy or discolored",
      "Expiration time after mixing is short, such as 24 hours refrigerated",
    ],
    care: [
      "Read the label carefully and choose the correct diluent and volume for the ordered route",
      "Use aseptic technique, inject diluent, gently swirl (do not shake) until fully dissolved",
      "Calculate the ordered dose from the resulting concentration and recheck it with a second nurse for high-alert drugs",
      "Store and discard according to the stability instructions and manufacturer",
      "Do not use bacteriostatic diluents for neonates unless specifically allowed",
    ],
    teach: [
      "For home infusions, teach hand hygiene, aseptic mixing and the storage time of prepared doses",
      "Teach to discard solutions that are cloudy, discolored or past their expiration",
    ],
    redFlags: [
      "Particles, precipitate or color change after mixing -> do not use; discard and obtain a new vial",
      "Wrong diluent used or concentration unclear -> discard and remix per the label",
    ],
    priority: "Follow the label for diluent type and volume, then use the resulting concentration to calculate the dose.",
  },

  "M14-A-020": {
    summary: "Dilution calculations prepare a weaker solution from a stronger stock solution, as with nutritional formulas, cleaning solutions and drug concentrates. The amount of solute stays the same; only the amount of liquid changes.",
    key: [
      "Formula: C1 x V1 = C2 x V2 (stock strength x stock volume = desired strength x desired volume)",
      "Worked example: make 100 mL of 0.5% solution from 10% stock; V1 = (0.5 x 100) / 10 = 5 mL stock",
      "Add diluent to reach the final volume: 100 - 5 = 95 mL diluent",
      "Half-strength feeding: 240 mL total = 120 mL formula + 120 mL water",
      "Ratio 1:4 means 1 part solute to 4 parts total solution; verify whether the label means total or diluent",
    ],
    assess: [
      "Order says half-strength, quarter-strength or a specific percentage",
      "Available stock concentration differs from the one the order assumes",
      "Patient with feeding intolerance or a need for a gradually increased feeding strength",
    ],
    care: [
      "Identify stock strength, final strength and final volume, then calculate the volume of stock needed",
      "Add stock to the container first and then bring to the final volume with the diluent",
      "Label the container with strength, date, time and initials",
      "Have a second nurse verify the calculation for high-alert or pediatric dilutions",
      "Use only the diluent specified by the pharmacy or manufacturer",
    ],
    teach: [
      "Teach caregivers the exact measuring method for diluted feedings and discard times",
      "Teach not to change feeding strength without provider instruction",
    ],
    redFlags: [
      "Final solution much stronger than ordered because of a miscalculation -> do not use; remix with verification",
      "Patient develops vomiting, diarrhea or distention with a diluted feed -> hold the feeding and notify the provider",
    ],
    priority: "Use C1 x V1 = C2 x V2, then add the diluent to reach the final volume and label the container.",
  },

  "M14-A-021": {
    summary: "Safe dosage range calculation compares the prescribed dose with the minimum and maximum safe dose for the patient's weight. The nurse must confirm safety before giving the drug.",
    key: [
      "Minimum safe dose = low end (mg/kg) x weight; maximum safe dose = high end (mg/kg) x weight",
      "Worked example: child 18 kg, safe range 10-15 mg/kg/day; minimum 180 mg/day, maximum 270 mg/day",
      "Order 80 mg every 8 hours = 240 mg/day, which is within 180-270 mg/day",
      "Per-dose check when divided into 3 doses: 60 mg to 90 mg per dose; 80 mg is within the range",
      "If outside the range, do not give; contact the prescriber for clarification",
    ],
    assess: [
      "Order stated per dose, per day, or per kilogram and whether the range is per day or per dose",
      "Patient factors that change safe dosing: age, weight, renal or hepatic function",
      "Maximum absolute dose limits for drugs like acetaminophen in children and adults",
    ],
    care: [
      "Convert weight to kilograms and calculate both the minimum and maximum safe doses",
      "Compare the ordered daily dose with the range, using the same time frame (per day or per dose)",
      "Hold the dose and notify the provider if it is below or above the safe range",
      "Use a current drug reference or pharmacist to confirm ranges",
      "Document the verification and the provider communication",
    ],
    teach: [
      "Teach caregivers the maximum daily doses and the dangers of combining products with the same ingredient",
      "Teach to use the weight-based dosing chart supplied with children's medicines",
    ],
    redFlags: [
      "Ordered dose above the maximum safe dose -> hold and call the prescriber before giving",
      "Ordered dose is below the therapeutic range -> contact prescriber because the patient may be under-treated",
    ],
    priority: "Calculate both the low and high safe doses, compare with the order, and do not give a dose outside the range.",
  },

  "M14-A-022": {
    summary: "Intake and output calculations total all fluids in and out to evaluate fluid balance. Conversion of household units to milliliters is the main calculation.",
    key: [
      "1 oz = 30 mL; 1 cup = 8 oz = 240 mL; 1 teaspoon = 5 mL; 1 tablespoon = 15 mL",
      "Intake includes oral fluids, IV fluids, tube feedings, flushes and irrigant retained",
      "Output includes urine, emesis, stool (liquid), drains, NG suction and wound drainage",
      "Worked example: intake 240 + 120 + 500 IV = 860 mL; output 400 urine + 100 emesis = 500 mL; balance +360 mL",
      "Minimum adult urine output is about 0.5 mL/kg/hour (a 70 kg adult needs at least 35 mL/hour)",
    ],
    assess: [
      "Fluid overload: weight gain, edema, crackles, jugular vein distention",
      "Dehydration: dry membranes, low urine output, dark urine, hypotension",
      "Patients with heart failure, kidney disease, burns or fluid restriction",
    ],
    care: [
      "Convert all measures to mL, record them as they occur and total by shift and 24 hours",
      "Measure with a calibrated container and include flushes and IV medication volumes",
      "Count ice chips as about half of their volume in water, and follow facility policy",
      "Compare balance with daily weight; 1 kg of weight change equals about 1 liter of fluid",
      "Report urine output below 30 mL/hour or below 0.5 mL/kg/hour",
    ],
    teach: [
      "Teach patients and family how to record fluid intake for fluid restriction or home monitoring",
      "Teach to weigh at the same time each day using the same scale",
    ],
    redFlags: [
      "Urine output below 0.5 mL/kg/hour for several hours -> notify the provider; assess for kidney injury or dehydration",
      "Rapid weight gain with dyspnea -> raise head of bed, assess lungs and call the provider",
    ],
    priority: "Convert everything to mL, total intake and output accurately, and report low urine output promptly.",
  },

  "M14-A-024": {
    summary: "Gravity infusion calculations determine the drops per minute needed to infuse a set volume over a set time without a pump. The drop factor of the tubing is essential.",
    key: [
      "Formula: Volume (mL) x Drop factor (gtt/mL) / Time (minutes) = gtt/min",
      "Worked example: 250 mL over 2 hours with 10 gtt/mL tubing; 250 x 10 / 120 = 20.83, rounded to 21 gtt/min",
      "Shortcut with 15 gtt/mL tubing: mL/hour divided by 4 = gtt/min; with 60 gtt/mL tubing: gtt/min = mL/hour",
      "Count drops for a full minute (or count for 15 seconds and multiply by 4) to confirm",
      "The rate must be rechecked often because gravity flow changes with height and position",
    ],
    assess: [
      "Roller clamp setting, bag height and tubing kinks that alter the flow",
      "Rate faster or slower than calculated when you count the drip chamber",
      "IV site infiltration or phlebitis causing flow change",
    ],
    care: [
      "Hang the bag about 3 feet above the patient's heart and set the roller clamp by counting drops",
      "Check the rate at least hourly and after any patient movement or position change",
      "Do not speed up a late infusion to make up the time; consult the provider",
      "Use a controller or pump when precise delivery is needed, as with children or high-alert drugs",
      "Monitor the IV site and the patient for fluid overload",
    ],
    teach: [
      "Teach patients not to adjust the clamp or change bag height",
      "Teach to call if the drip chamber is empty or the site hurts",
    ],
    redFlags: [
      "Infusing much faster than ordered -> clamp the tubing, assess for overload and notify the provider",
      "Infusion stopped with a painful, swollen site -> stop and restart the IV in another site",
    ],
    priority: "Count drops against the calculated gtt/min using the tubing drop factor, and recheck the rate often.",
  },

  // ---------------------------------------------------------------- M15 Professional, Ethical, Legal
  "M15-A-001": {
    summary: "The Code of Ethics for Nurses is the profession's statement of values and duties, guiding practice when laws and policies are silent. The NCLEX tests it through advocacy, dignity and accountability scenarios.",
    key: [
      "Primary commitment is to the patient, whether an individual, family, group or community",
      "The nurse promotes, advocates for and protects patient rights, health and safety",
      "The nurse holds responsibility and accountability for individual nursing practice",
      "The nurse maintains competence, takes care of self and preserves integrity",
      "Respect for human dignity applies to every patient regardless of status, beliefs or diagnosis",
    ],
    assess: [
      "Scenario in which a patient's rights or safety conflict with a policy, family wish or co-worker behavior",
      "Colleague practicing unsafely or impaired",
      "Pressure to document inaccurately or to practice outside scope",
    ],
    care: [
      "Advocate for the patient first and use the chain of command for unsafe or unethical situations",
      "Treat all patients with dignity and without discrimination",
      "Maintain confidentiality and honest, accurate documentation",
      "Practice within your scope and seek help for tasks beyond your competence",
      "Report unsafe practice or errors through the proper channel",
    ],
    teach: [
      "Explain to patients that the nurse acts as their advocate and protects their privacy",
      "Teach patients how to reach the patient advocate or ethics resource",
    ],
    redFlags: [
      "Witnessed patient abuse or neglect -> protect the patient and report immediately through the chain of command",
      "Impaired colleague -> report per policy; do not cover up or confront alone",
    ],
    priority: "Patient safety and advocacy come first; use the chain of command when a situation is unsafe or unethical.",
  },

  "M15-A-002": {
    summary: "Patient rights are the protections patients have regarding care, information, privacy and decision-making. The nurse upholds them and advocates when they are threatened.",
    key: [
      "Rights include respectful care, privacy, confidentiality, informed consent and refusal of treatment",
      "Patients can access their medical records and receive information in understandable language",
      "Patients may create advance directives and have them honored",
      "Patients have the right to participate in care planning and to receive pain management",
      "Patients have the right to be free from restraints, seclusion and abuse unless clinically justified",
    ],
    assess: [
      "Patient not told about risks, benefits or alternatives before a procedure",
      "Patient is denied privacy, an interpreter or a say in their plan of care",
      "Restraint use without a valid order or less restrictive alternatives tried",
    ],
    care: [
      "Provide information in the patient's language using a qualified interpreter when needed",
      "Protect privacy during care and keep information confidential",
      "Ensure informed consent is obtained by the provider before the procedure and witness the signature",
      "Honor valid advance directives and the patient's choices",
      "Explain the complaint or grievance process and notify the patient advocate when requested",
    ],
    teach: [
      "Give patients a copy of the patient rights statement and explain it simply",
      "Teach patients how to ask questions, request records and file a concern",
    ],
    redFlags: [
      "Patient says they did not consent to a procedure -> stop and notify the provider and charge nurse",
      "Patient rights violation by staff -> report through the chain of command",
    ],
    priority: "Protect the patient's right to informed decisions and privacy, and advocate when rights are violated.",
  },

  "M15-A-005": {
    summary: "A competent adult has the legal and ethical right to refuse treatment, even if the refusal may cause harm. The nurse ensures the decision is informed, explores reasons, and documents.",
    key: [
      "Competent adults may refuse any treatment; informed refusal requires understanding the risks",
      "Refusal does not mean abandonment; continue all other appropriate care",
      "Patients may leave against medical advice (AMA) but cannot be held without legal authority",
      "Nurses do not coerce or threaten, and do not give the treatment against the patient's will",
      "Capacity and age matter: minors and patients lacking capacity use a surrogate or legal process",
    ],
    assess: [
      "Reason for refusal: fear, pain, cost, religious belief or misunderstanding",
      "Patient's orientation, understanding and capacity to decide",
      "Patient preparing to leave AMA or declining medications, procedures or blood products",
    ],
    care: [
      "Listen, explore the reasons, and provide accurate information about benefits and risks",
      "Notify the provider so a discussion about the refusal can occur",
      "Provide an AMA form if the patient chooses to leave, and document the discussion",
      "Continue other care and respect the decision without judgment",
      "Document the refusal, the information given, the provider notification and the patient's words",
    ],
    teach: [
      "Teach the patient the possible consequences of refusing and alternatives that exist",
      "Teach warning signs to watch for after leaving and when to return",
    ],
    redFlags: [
      "Confused or impaired patient attempting to leave -> do not release; notify the provider and follow capacity assessment policy",
      "Patient leaves AMA -> document, notify the provider, and give discharge instructions and follow-up information",
    ],
    priority: "Respect the competent patient's informed refusal, notify the provider, document, and continue other care.",
  },

  "M15-A-006": {
    summary: "Confidentiality is the duty to protect patient information from unauthorized disclosure under HIPAA and professional ethics. Information is shared only with those who need to know for care.",
    key: [
      "HIPAA protects identifiable health information; share the minimum necessary to those with a treatment need",
      "Patient permission is required to share information with family, friends or the media",
      "Exceptions: mandatory reporting laws, certain communicable diseases, court orders and public safety threats",
      "Never discuss patients in public areas or post any identifiable information on social media",
      "Electronic records must be accessed only for your assigned patients and you must log out",
    ],
    assess: [
      "Phone caller or visitor requesting information about a patient",
      "Hallway conversation, unattended computer screen or posted patient photo",
      "Request from a family member who is not the designated contact",
    ],
    care: [
      "Verify identity and authorization before sharing information, and follow facility policy",
      "Direct questions from callers to the patient's designated contact or the provider as policy dictates",
      "Log off, close screens and secure paper records and printouts",
      "Share information with the interprofessional team only as needed for care",
      "Report a suspected breach to the privacy officer according to policy",
    ],
    teach: [
      "Teach patients who can see their information and how to name who may receive updates",
      "Teach students and colleagues to avoid identifiable patient information in text messages and social media",
    ],
    redFlags: [
      "Accidentally disclosed information -> report to your supervisor and the privacy officer promptly",
      "Snooping in a record of a patient not assigned to you -> a violation; do not do it and report if you witness it",
    ],
    priority: "Share patient information only with authorized people who need it for care, and never with unauthorized callers or on social media.",
  },

  "M15-A-009": {
    summary: "End-of-life decisions involve the patient's wishes about life-sustaining treatment, comfort care and advance directives. The nurse supports autonomy, comfort and dignity.",
    key: [
      "Advance directives include a living will and a durable power of attorney for health care (health care proxy)",
      "The Patient Self-Determination Act requires that patients are informed of their right to make advance directives",
      "Palliative care focuses on comfort at any stage; hospice is for patients with a prognosis of about 6 months or less",
      "Patients may refuse or withdraw life-sustaining treatment; withdrawal is ethically equivalent to withholding",
      "Nurses do not take part in euthanasia or assisted suicide; they can give comfort care, including adequate pain relief",
    ],
    assess: [
      "Whether the patient has an advance directive and who the designated decision maker is",
      "Pain, dyspnea, anxiety and spiritual or emotional distress",
      "Family conflict or confusion about the patient's wishes",
    ],
    care: [
      "Review the chart for advance directives and make sure they are available and followed",
      "Provide comfort measures first: pain control, positioning, mouth care and emotional support",
      "Support the patient's decisions and arrange family meetings or the ethics committee when needed",
      "Refer to hospice, palliative care and chaplain services",
      "Document goals of care and the code status clearly",
    ],
    teach: [
      "Teach patients about advance directives and encourage them to name a health care proxy",
      "Teach family what to expect during dying and that comfort care continues",
    ],
    redFlags: [
      "Family requests care that contradicts the patient's written wishes -> follow the patient's directive and involve the provider and ethics",
      "Uncontrolled pain or dyspnea at end of life -> treat promptly and notify the provider",
    ],
    priority: "Honor the patient's own wishes and advance directive while keeping comfort and dignity as priorities.",
  },

  "M15-A-010": {
    summary: "A DNR (do not resuscitate) order means no CPR or advanced cardiac life support if the heart or breathing stops. It does not mean do not treat, and all other care continues.",
    key: [
      "A DNR must be a written provider order based on the patient's or surrogate's informed decision",
      "DNR applies to cardiopulmonary arrest only; antibiotics, fluids, pain control and other care continue",
      "Orders must be reviewed periodically and can be revoked by the patient at any time",
      "Portable orders (POLST or out-of-hospital DNR) transfer the patient's wishes across settings",
      "In an emergency with no valid DNR order, begin resuscitation",
    ],
    assess: [
      "Presence of a valid, current DNR order in the chart and an identifying armband per policy",
      "Whether the patient or surrogate understands the meaning of DNR",
      "Changes in condition or goals that might need the order reviewed",
    ],
    care: [
      "Verify the DNR order and code status before an emergency occurs and communicate it during handoff",
      "Continue all other ordered treatments and comfort care",
      "Clarify the order if conflicting, vague or if the patient is going to surgery (required reconsideration)",
      "Support family and notify the provider if the patient or family wishes to change the order",
      "Document the order and conversations in the record",
    ],
    teach: [
      "Explain to patient and family that DNR does not limit other treatments",
      "Teach about carrying the out-of-hospital form and where to keep it at home",
    ],
    redFlags: [
      "No written DNR order but the family says the patient would not want CPR -> start CPR and call the provider and ethics",
      "Patient with a DNR is in pain or distress -> treat comfort needs; DNR does not limit symptom care",
    ],
    priority: "Without a valid written DNR order, begin CPR; with one, honor it and continue all other care.",
  },

  "M15-A-012": {
    summary: "Organ donation consent is obtained by trained personnel from the donor's registered wish or the legal next of kin. The nurse supports the process but does not request consent.",
    key: [
      "Consent comes from the donor's registry or donor card, or from legal next of kin",
      "A trained representative of the organ procurement organization (OPO) requests consent, not the bedside nurse",
      "Notify the OPO of all imminent deaths per hospital policy and federal rules",
      "Care of the potential donor must be separate from the transplant team; the declaring provider is independent",
      "Death is declared by neurologic or circulatory criteria before donation proceeds",
    ],
    assess: [
      "Patient has a registered donor designation or a donor symbol on a license",
      "Family understanding of brain death and readiness to discuss donation",
      "Hemodynamic and respiratory status of a donor being supported",
    ],
    care: [
      "Notify the OPO per policy and let the specialist discuss donation with the family",
      "Support the family with clear, compassionate communication about death and donation",
      "Maintain ventilator, fluids, oxygenation and temperature to preserve organ function",
      "Respect cultural and religious views and arrange spiritual care",
      "Document the consent, time and people involved",
    ],
    teach: [
      "Teach the public that donation is voluntary and that care will not be affected by donor status",
      "Explain to families that donation does not delay funeral arrangements",
    ],
    redFlags: [
      "Staff pressuring the family to donate -> stop; consent must be voluntary and handled by the OPO",
      "Hemodynamic instability in a potential donor -> notify the provider and OPO and manage per protocol",
    ],
    priority: "Notify the organ procurement organization and let trained staff request consent; the nurse does not.",
  },

  "M15-A-015": {
    summary: "Professional accountability means nurses answer for their own actions and judgments under the Nurse Practice Act, scope of practice and standards of care. The nurse is responsible even when following an order.",
    key: [
      "The Nurse Practice Act defines scope of practice and licensure; the state board of nursing enforces it",
      "Negligence needs duty, breach, causation and harm; malpractice is professional negligence",
      "The nurse must question unclear or unsafe orders; following orders is not a defense",
      "Delegation never removes the nurse's accountability for the outcome",
      "Competence includes continuing education and acknowledging limits",
    ],
    assess: [
      "Order that seems inappropriate, incomplete or unsafe for the patient",
      "Staff asked to perform tasks outside their license or training",
      "Medication or practice error that has occurred or nearly occurred",
    ],
    care: [
      "Clarify questionable orders with the provider before acting; use chain of command if unresolved",
      "Practice within your scope and the standard of care and follow facility policies",
      "Report errors and near misses, assess the patient, and complete an incident report",
      "Document accurately, objectively and promptly",
      "Refuse assignments you are not competent to perform and explain the reason",
    ],
    teach: [
      "Study advice: choose answers that protect the patient and keep the nurse within scope and policy",
      "Study advice: incident reports are not documented in the medical record",
    ],
    redFlags: [
      "Unsafe staffing or assignment -> voice concerns using the chain of command and document",
      "Medication error -> assess the patient, notify the provider and supervisor, and file an incident report",
    ],
    priority: "Be accountable for your own actions: question unsafe orders, practice within scope, and report errors honestly.",
  },

  "M15-A-017": {
    summary: "Mandatory reporting laws require nurses to report certain conditions to specific authorities, regardless of patient consent. Reporting in good faith is legally protected.",
    key: [
      "Mandated reports commonly include child abuse, elder or dependent adult abuse, and some domestic violence injuries",
      "Also reportable in many states: certain communicable diseases, gunshot wounds and stab wounds, and some deaths",
      "Nurses are mandated reporters; a reasonable suspicion is enough, and proof is not required",
      "Good-faith reporters are generally protected from liability; failure to report may bring penalties",
      "Laws vary by state, so follow facility policy and the state law",
    ],
    assess: [
      "Injury pattern, history or behavior that does not fit the explanation given",
      "Diagnosis of a notifiable communicable disease such as tuberculosis or certain STIs",
      "Disclosure of abuse or neglect by the patient or a witness",
    ],
    care: [
      "Ensure the patient's immediate safety and provide medical treatment",
      "Report to the appropriate agency (child protective services, adult protective services, public health) per policy",
      "Notify the provider and the charge nurse or social worker as required",
      "Document objective findings and direct quotes without speculation",
      "Do not promise the patient confidentiality that the law does not permit",
    ],
    teach: [
      "Explain to patients, in age-appropriate terms, that reports are made to help keep them safe",
      "Teach colleagues that mandated reporting duty belongs to the nurse and cannot be delegated away",
    ],
    redFlags: [
      "Patient in immediate danger -> call security or police and ensure safety",
      "Colleague tells you not to report -> report anyway; the duty is personal and legal",
    ],
    priority: "Report reasonable suspicion of abuse or reportable conditions to the proper agency; do not wait for proof.",
  },

  "M15-A-018": {
    summary: "Nurses are mandated reporters of suspected child abuse and neglect. The report is based on reasonable suspicion and is made to child protective services.",
    key: [
      "Report any reasonable suspicion of physical, sexual, emotional abuse or neglect to child protective services",
      "The nurse does not investigate, confront the family or prove abuse",
      "Types include physical injury, sexual abuse, emotional abuse and neglect of basic needs",
      "Reporters are protected for good-faith reports; failure to report can be penalized",
      "Report even if the supervisor or provider disagrees; the duty is personal",
    ],
    assess: [
      "Injury inconsistent with the history or the child's developmental stage",
      "Patterned bruises, burns in glove or stocking pattern, multiple fractures at different healing stages",
      "Bruising on a non-mobile infant, delay in seeking care, changing stories, fearful or withdrawn child",
    ],
    care: [
      "Treat injuries and keep the child safe; consider admission if safe discharge cannot be assured",
      "Interview the child gently and in private using open-ended questions, without leading",
      "Notify the provider, social worker and CPS per policy and complete the written report",
      "Document objective findings, photographs per policy, and the child's exact words in quotes",
      "Remain nonjudgmental and professional with the caregivers",
    ],
    teach: [
      "Explain to caregivers that you are required by law to report concerns to protect the child",
      "Provide parents with resources for parenting support, anger management or crisis help",
    ],
    redFlags: [
      "Infant with irritability, vomiting, bulging fontanelle or retinal hemorrhage -> suspect abusive head trauma; emergency care and report",
      "Caregiver tries to remove the child before evaluation -> notify security and the provider; do not release into unsafe conditions",
    ],
    priority: "Protect the child and report suspected abuse to CPS based on reasonable suspicion; do not confront or investigate.",
  },

  "M15-A-019": {
    summary: "Nurses must report suspected abuse, neglect or exploitation of older and dependent adults, typically to adult protective services. Reporting laws vary by state, and the nurse follows facility policy.",
    key: [
      "Forms include physical, emotional, sexual abuse, neglect, financial exploitation and self-neglect",
      "Report suspicion to adult protective services (APS) or the state agency per law and policy",
      "Competent adults may decline services, but mandated reports are still required in many states",
      "Common risk factors: caregiver stress, dependency, dementia and social isolation",
      "Long-term care abuse may also be reported to the state survey agency or ombudsman",
    ],
    assess: [
      "Unexplained bruises, fractures, pressure injuries, burns or restraint marks",
      "Malnutrition, dehydration, poor hygiene, untreated medical conditions",
      "Caregiver who will not leave the patient alone, answers for the patient, or delays care; sudden financial changes",
    ],
    care: [
      "Provide treatment and ensure the older adult's immediate safety",
      "Interview the patient privately and assess capacity and willingness to accept help",
      "Report to APS, notify the provider and social worker and document objectively",
      "Document findings with photographs per policy and direct quotes",
      "Arrange a safe discharge plan and community resources",
    ],
    teach: [
      "Teach older adults and caregivers about warning signs and available support, respite and legal services",
      "Teach caregivers stress management and where to get help",
    ],
    redFlags: [
      "Older adult in immediate danger or with severe injury -> emergency care, notify security or police and report",
      "Patient with intact capacity refuses help -> still follow reporting law and respect autonomy in the plan",
    ],
    priority: "Ensure safety and report suspected elder abuse or neglect to the proper agency per law.",
  },

  "M15-A-020": {
    summary: "Cultural competence is the ability to give respectful, effective care that fits a patient's beliefs, values, language and practices. The nurse assesses and adapts instead of stereotyping.",
    key: [
      "Assess each patient as an individual; culture influences but does not define a person",
      "Use qualified medical interpreters; avoid using family members or children as interpreters",
      "Understand beliefs about illness, diet, modesty, pain expression, family roles and decision-making",
      "Self-awareness of the nurse's own biases and values is part of competence",
      "Accommodate cultural practices unless they are clearly harmful, and negotiate when they are",
    ],
    assess: [
      "Preferred language, health literacy and need for an interpreter",
      "Health beliefs, traditional remedies, dietary restrictions and religious practices",
      "Preferences about who makes decisions and who may touch or examine the patient",
    ],
    care: [
      "Ask open-ended questions about the patient's beliefs and preferences",
      "Use a qualified interpreter and translated materials at the patient's reading level",
      "Adapt diet, scheduling and care routines when possible",
      "Ask about the use of herbal or traditional remedies and check for drug interactions",
      "Include the family as the patient wishes and respect modesty and gender preferences",
    ],
    teach: [
      "Use teach-back and culturally appropriate examples to confirm understanding",
      "Teach the care team about the patient's practices so everyone is respectful",
    ],
    redFlags: [
      "Practice that is harmful to the patient -> explain respectfully, offer alternatives and involve the provider",
      "Using a child as an interpreter for medical information -> stop and arrange a qualified interpreter",
    ],
    priority: "Assess the individual patient's beliefs and needs, and use a qualified interpreter rather than assuming.",
  },

  "M15-A-021": {
    summary: "Diversity and inclusion in nursing means providing equitable, respectful care to patients of all backgrounds, identities and abilities. The nurse recognizes bias and removes barriers to care.",
    key: [
      "Equitable care applies to all regardless of race, ethnicity, gender identity, sexual orientation, religion, disability or socioeconomic status",
      "Implicit bias can affect assessment and treatment; self-reflection reduces it",
      "Use a patient's chosen name and pronouns and inclusive, nonjudgmental language",
      "Reasonable accommodations are needed for disabilities, such as sign language interpreters",
      "Health disparities result from structural barriers and are addressed by advocacy and access",
    ],
    assess: [
      "Barriers to care such as language, transportation, cost, health literacy, disability",
      "Patient's identity, support system and what name and pronouns they use",
      "Signs of discrimination or bias from staff or in the care environment",
    ],
    care: [
      "Ask patients how they want to be addressed and document their preferences",
      "Provide interpreters, accessible materials and accessible rooms",
      "Challenge discriminatory comments and advocate for equitable care",
      "Include significant others as designated by the patient",
      "Use evidence-based care without making assumptions based on stereotypes",
    ],
    teach: [
      "Teach in plain language and in the patient's preferred format",
      "Share community resources and support groups that fit the patient's needs",
    ],
    redFlags: [
      "Patient denied care or treated disrespectfully because of identity -> intervene and report per policy",
      "Refusing to provide care based on personal bias -> unacceptable; the nurse must provide safe care or ensure a safe transfer",
    ],
    priority: "Provide respectful, equitable care to every patient and advocate against bias and barriers.",
  },

  "M15-A-022": {
    summary: "Spiritual care addresses a patient's beliefs, meaning, hope and religious practices, especially during illness and dying. The nurse assesses needs and supports without imposing personal beliefs.",
    key: [
      "Spirituality includes religion but also meaning, purpose, connection and hope",
      "Assess with a brief tool such as FICA (faith, importance, community, address in care)",
      "Respect rituals, prayer, diet and objects; religious beliefs may affect blood products, medications and procedures",
      "Refer to the chaplain or the patient's own faith leader when requested",
      "The nurse does not impose, debate or proselytize personal beliefs",
    ],
    assess: [
      "Statements about guilt, loss of hope, anger at God or seeking meaning",
      "Religious practices that affect care, such as fasting, dress, prayer times, refusal of blood",
      "Signs of spiritual distress: crying, withdrawal, sleeplessness, questioning beliefs",
    ],
    care: [
      "Ask permission and listen without judgment, and use presence and therapeutic communication",
      "Arrange quiet time, space for prayer or a visit from a chaplain or spiritual leader",
      "Adjust care routines and diet when possible to honor practices",
      "Discuss refusals such as blood transfusion with the provider and ensure informed refusal is documented",
      "Document spiritual needs and the plan",
    ],
    teach: [
      "Let patients know that spiritual support is available and how to request it",
      "Teach family about the services available in the facility",
    ],
    redFlags: [
      "Patient expresses hopelessness or suicidal ideation -> do not leave alone; notify the provider and follow safety protocol",
      "Patient in crisis requests last rites or a faith leader -> contact the chaplain promptly",
    ],
    priority: "Assess spiritual needs, support the patient's own beliefs, and never impose your own.",
  },

  "M15-A-023": {
    summary: "Autonomy is the principle that competent patients have the right to make their own health decisions. The nurse ensures patients have the information and freedom needed to decide.",
    key: [
      "Autonomy means self-determination; the patient decides even when the decision differs from the team's advice",
      "Informed consent requires disclosure, understanding, capacity and voluntariness",
      "The provider obtains informed consent; the nurse verifies understanding, witnesses the signature and advocates",
      "Patients lacking capacity are represented by a legal surrogate or a health care proxy",
      "Adult capacity is presumed; age or diagnosis alone do not remove it",
    ],
    assess: [
      "Patient's understanding of the diagnosis, treatment and alternatives",
      "Signs of coercion by family or staff",
      "Orientation and ability to explain the decision in their own words",
    ],
    care: [
      "Provide information in understandable language and allow time for questions",
      "Notify the provider if the patient has questions or does not understand before procedure consent",
      "Respect the choice to refuse or consent without pressure",
      "Involve the surrogate decision maker when the patient lacks capacity",
      "Document the discussion and the decision",
    ],
    teach: [
      "Use teach-back to confirm that the patient understands the risks and benefits",
      "Teach about advance directives so wishes are known in advance",
    ],
    redFlags: [
      "Patient signed a consent form while sedated or confused -> consent may be invalid; notify the provider",
      "Family pressuring a competent patient -> protect the patient's voice and involve the provider or ethics",
    ],
    priority: "The competent patient decides; the nurse ensures the decision is informed and voluntary.",
  },

  "M15-A-024": {
    summary: "Beneficence is the ethical duty to act for the patient's good by promoting well-being and preventing harm. It guides care decisions alongside autonomy and nonmaleficence.",
    key: [
      "Beneficence means doing good: actively promoting the patient's health and welfare",
      "Examples: pain relief, health teaching, advocacy and preventive care",
      "Beneficence can conflict with autonomy when a patient refuses a beneficial treatment",
      "Paternalism, overriding patient wishes for their good, is generally not acceptable for a competent adult",
      "Benefits must be weighed against risks and burdens",
    ],
    assess: [
      "Situation in which a treatment helps but the patient refuses it",
      "Patient unmet needs for comfort, safety or information",
      "Cases where an action helps one patient but risks another",
    ],
    care: [
      "Provide evidence-based interventions that benefit the patient",
      "Give information and options, then respect the patient's decision",
      "Advocate for needed services, referrals and pain management",
      "Weigh benefits and risks with the team and patient",
      "Document the rationale for care decisions",
    ],
    teach: [
      "Study advice: when beneficence conflicts with a competent patient's refusal, autonomy usually wins",
      "Study advice: match the stem to the principle; helping or promoting good equals beneficence",
    ],
    redFlags: [
      "Care that benefits staff or the facility but not the patient -> challenge it and advocate",
      "Withholding needed treatment without justification -> escalate to the provider or ethics committee",
    ],
    priority: "Beneficence is acting for the patient's good, but a competent patient's informed refusal is still respected.",
  },

  "M15-A-025": {
    summary: "Nonmaleficence is the duty to avoid causing harm. It underlies safe practice, error prevention and decisions to stop treatments whose burdens outweigh benefits.",
    key: [
      "Nonmaleficence means do no harm, including preventing foreseeable harm",
      "Examples: medication safety checks, fall prevention, avoiding unnecessary procedures",
      "Harm includes physical, psychological and emotional injury",
      "The principle supports reporting unsafe practice and errors",
      "Doing no harm can conflict with beneficence when a treatment has both benefit and risk",
    ],
    assess: [
      "Care situations with potential for injury: medication administration, restraints, transfers",
      "Unsafe staffing, equipment or procedures",
      "Treatments with burdens that outweigh benefits for the patient",
    ],
    care: [
      "Follow safety standards, rights of medication administration and infection control",
      "Question unsafe orders and report hazards and errors",
      "Use the least restrictive measures and monitor for adverse effects",
      "Practice within competence and ask for help when needed",
      "Reassess regularly whether interventions are still beneficial",
    ],
    teach: [
      "Study advice: stems about avoiding harm, preventing injury or stopping a risky action signal nonmaleficence",
      "Study advice: do not confuse nonmaleficence (avoid harm) with beneficence (do good)",
    ],
    redFlags: [
      "Observed unsafe practice -> stop the action if possible, protect the patient and report",
      "Medication error -> assess the patient, notify the provider and complete an incident report",
    ],
    priority: "First, do no harm: prevent injury and speak up about anything unsafe.",
  },

  "M15-A-026": {
    summary: "Justice is the principle of fairness in distributing care, resources and burdens. It guides allocation of staff time, scarce resources and equal treatment of all patients.",
    key: [
      "Justice means fair, equitable and nondiscriminatory treatment and distribution of resources",
      "Distributive justice concerns fair allocation, such as triage, organ allocation and staff assignment",
      "Resources are allocated by need and clinical criteria, not social status, wealth or personal bias",
      "Patients in similar situations should be treated similarly",
      "Justice supports advocacy for access to care for vulnerable populations",
    ],
    assess: [
      "Competing needs for limited resources such as ICU beds, ventilators or nursing time",
      "Evidence of unequal treatment based on insurance, race or other factors",
      "Barriers that limit access for certain patient groups",
    ],
    care: [
      "Provide the same standard of care to all patients",
      "Use objective criteria such as acuity for triage and assignment decisions",
      "Advocate for access to interpreters, financial counseling and community resources",
      "Report discriminatory practice through the chain of command",
      "Document care decisions and the criteria used",
    ],
    teach: [
      "Study advice: stems about fairness, equal access or resource allocation signal justice",
      "Study advice: choose answers based on need and clinical criteria, not on status or popularity",
    ],
    redFlags: [
      "Patient receives lesser care because of identity or payer -> report and advocate immediately",
      "Resource shortage forcing a choice -> follow the facility's allocation policy and involve ethics",
    ],
    priority: "Justice means fair and equal treatment; allocate resources by clinical need, not by status.",
  },

  "M15-A-027": {
    summary: "Veracity is the duty to tell the truth and not deceive patients. It is the foundation of trust and informed consent.",
    key: [
      "Veracity means honesty in communication, documentation and disclosure",
      "Patients are entitled to accurate information about diagnosis, treatment and errors",
      "Nurses do not lie, withhold information to avoid discomfort or use deception to gain compliance",
      "Placebos without the patient's knowledge are generally considered unethical",
      "Disclosure of medical errors to the patient is done by the provider per policy; the nurse documents and reports",
    ],
    assess: [
      "Family asks you to hide a diagnosis from the patient",
      "Patient asks a direct question about prognosis or an error",
      "Pressure to alter or falsify a record",
    ],
    care: [
      "Answer questions honestly within your role and refer questions about diagnosis or prognosis to the provider",
      "Explain that the patient has a right to know even if the family wishes otherwise",
      "Document accurately; never alter or backdate records",
      "Report errors honestly and complete incident reports",
      "Use sensitive, clear and compassionate language when giving difficult information",
    ],
    teach: [
      "Study advice: stems involving honesty, truth-telling or disclosure signal veracity",
      "Study advice: the best answer is honest and kind, not deceptive and not blunt without support",
    ],
    redFlags: [
      "Request to falsify a chart -> refuse and report through the chain of command",
      "Family asks to keep a diagnosis from a competent patient -> do not agree; notify the provider and honor the patient's right",
    ],
    priority: "Be truthful with the patient, and refer prognosis and diagnosis questions to the provider; never falsify records.",
  },

  "M15-A-028": {
    summary: "Fidelity is the duty to be faithful to commitments, promises and professional obligations. It builds the trust that makes the nurse-patient relationship work.",
    key: [
      "Fidelity means keeping promises, loyalty and following through on commitments",
      "The nurse should not make promises that cannot be kept, such as promising total confidentiality or a cure",
      "Fidelity includes maintaining confidentiality and staying with the patient's best interests",
      "Fidelity to the patient can conflict with duties to employer, colleague or family",
      "Abandonment of patients violates fidelity and professional duty",
    ],
    assess: [
      "Patient asks you to promise to keep a secret that may involve harm or reportable abuse",
      "Pressure to place employer or colleague loyalty above patient safety",
      "A commitment made to a patient, such as a call back or follow-up, that is at risk of being missed",
    ],
    care: [
      "Follow through on what you tell the patient you will do, such as returning with pain medication",
      "Do not promise confidentiality that the law does not allow",
      "Stay professional and loyal to the patient's interests and safety",
      "Hand off care completely and accurately; do not leave an assignment without proper report",
      "Communicate delays honestly and update the patient",
    ],
    teach: [
      "Study advice: stems about keeping promises or loyalty signal fidelity",
      "Study advice: avoid answers that promise something outside the nurse's control",
    ],
    redFlags: [
      "Patient discloses abuse or intent to harm and asks for secrecy -> explain limits of confidentiality and report as required",
      "Leaving the unit without a hand-off report -> abandonment risk; always give report and be relieved",
    ],
    priority: "Keep commitments to patients, but never promise secrecy that the law or safety does not allow.",
  },

  "M15-A-029": {
    summary: "An ethical dilemma occurs when two or more ethical principles or values conflict and each choice has costs. The nurse uses a structured approach and the available resources.",
    key: [
      "A dilemma involves conflict among principles such as autonomy, beneficence, nonmaleficence and justice",
      "Gather facts, identify the principles in conflict, consider options and choose the action that best protects the patient",
      "Use resources: policies, the chain of command, the ethics committee and the Code of Ethics",
      "The nurse should not impose personal values or abandon the patient",
      "Document the decision-making process and the outcome",
    ],
    assess: [
      "Family disagrees with the patient's wishes about life-sustaining care",
      "Patient's refusal conflicts with a team recommendation",
      "Limited resources forcing a difficult choice among patients",
    ],
    care: [
      "Clarify the facts and each party's values and wishes",
      "Review the patient's advance directive and legal requirements",
      "Consult the ethics committee or the chain of command when unresolved",
      "Continue to provide care and support patient and family during the process",
      "Document the discussions, consults and decisions",
    ],
    teach: [
      "Study advice: choose answers that gather information and use the ethics team before dramatic action",
      "Study advice: patient wishes and a valid advance directive outweigh family preferences",
    ],
    redFlags: [
      "Staff member acting alone to override a patient's wishes -> stop and escalate to ethics or administration",
      "Nurse asked to violate personal conscience on a legal procedure -> follow policy for conscientious objection; ensure the patient's care continues",
    ],
    priority: "Gather facts, apply ethical principles, use the ethics committee, and keep the patient's wishes central.",
  },

  "M15-A-030": {
    summary: "Professional boundaries define the line between a therapeutic nurse-patient relationship and a personal one. Violations harm patients and can end a nursing career.",
    key: [
      "The relationship exists for the patient's benefit and must remain professional",
      "Boundary crossings are brief, isolated lapses; violations exploit the patient and are serious",
      "Sexual or romantic relationships with current patients are never acceptable",
      "Do not accept expensive gifts, give out personal contact details or friend patients on social media",
      "The nurse is always responsible for maintaining boundaries, even if the patient initiates the contact",
    ],
    assess: [
      "Nurse spending extra time with one patient, sharing personal problems or keeping secrets",
      "Patient giving gifts, flirting or asking for personal contact information",
      "Favoritism or special treatment, or discussion of the nurse's own life during care",
    ],
    care: [
      "Keep conversation focused on the patient and politely decline gifts of value (small token gifts may be allowed by policy)",
      "Do not give personal phone numbers or accept social media requests",
      "Set limits kindly and consistently and keep care consistent for all patients",
      "Discuss boundary concerns with a supervisor and seek reassignment if the relationship becomes problematic",
      "Report suspected boundary violations by colleagues per policy",
    ],
    teach: [
      "Study advice: choose answers that redirect to the patient's needs and follow policy",
      "Study advice: never choose answers that involve meeting a patient socially or keeping a secret from the team",
    ],
    redFlags: [
      "Patient makes sexual advances -> set a clear limit, document and notify the supervisor",
      "Colleague showing signs of overinvolvement or exploitation -> report according to policy",
    ],
    priority: "Keep the relationship therapeutic, decline personal involvement, and report boundary concerns early.",
  },

  // ---------------------------------------------------------------- M16 Clinical Judgment and NCLEX Question Categories
  "M16-A-001": {
    summary: "Assessment questions test gathering, validating and interpreting data about the patient. The first step of the nursing process comes before action in most exam scenarios.",
    key: [
      "Assessment includes subjective data (what the patient says) and objective data (what you measure or observe)",
      "Collect and validate data before diagnosing, planning or intervening, unless the patient is unstable",
      "Primary sources (patient) are better than secondary sources (family, chart) when the patient can speak",
      "Focused assessment targets the problem; comprehensive assessment covers all systems",
      "Use ABCs and Maslow to decide what to assess first",
    ],
    assess: [
      "Stem asks 'what should the nurse assess first', 'which finding requires follow-up' or 'what additional data'",
      "Answer choices mix assessments with interventions",
      "Patient presents with new or changing symptoms without clear cause",
    ],
    care: [
      "Look at the stem for stability: if unstable, act first; if stable, assess before acting",
      "Choose the assessment that gives the most direct information about the problem",
      "Look for words like first, initial or best, and prefer data collection over implementation when unsure",
      "Eliminate options that make assumptions or skip validation",
      "Pick answers that verify the data using direct observation or measurement",
    ],
    teach: [
      "Trap: choosing an intervention when the situation calls for more data",
      "Trap: assessing something unrelated to the problem",
      "Trap: relying on family or chart when the patient can answer",
    ],
    redFlags: [
      "Skipping assessment in a stable patient and jumping to a treatment costs points",
      "Assessing a low-priority system while a life-threatening cue is present costs points",
    ],
    priority: "When the patient is stable, assess and validate data before you intervene.",
  },

  "M16-A-002": {
    summary: "Nursing diagnosis questions ask the nurse to identify a patient problem or risk from assessment data. The diagnosis directs goals and interventions.",
    key: [
      "A nursing diagnosis describes a human response to a health problem, unlike a medical diagnosis",
      "Formats: problem-focused (problem, related to, as evidenced by), risk, health promotion",
      "Prioritize physiologic and life-threatening diagnoses (airway, breathing, circulation) before psychosocial ones",
      "The nurse treats the human response and can independently address nursing diagnoses",
      "The best diagnosis is supported by the cues in the stem",
    ],
    assess: [
      "Stem lists data and asks 'which nursing diagnosis has priority' or 'which is most appropriate'",
      "Options mix medical diagnoses with nursing diagnoses",
      "Several diagnoses are possible but only one is supported by the data",
    ],
    care: [
      "Cluster the cues and decide the problem they point to",
      "Rule out medical diagnoses; choose the human response the nurse can treat",
      "Choose actual problems with supporting data before risk diagnoses",
      "Apply airway, breathing, circulation and safety before comfort and learning needs",
      "Check that the diagnosis has defining characteristics present in the stem",
    ],
    teach: [
      "Trap: selecting a medical diagnosis such as 'pneumonia' as a nursing diagnosis",
      "Trap: choosing a risk diagnosis when an actual problem exists",
      "Trap: picking a diagnosis not supported by the listed data",
    ],
    redFlags: [
      "Ignoring a life-threatening physiologic problem for a psychosocial one costs points",
      "Choosing a diagnosis with no supporting cues costs points",
    ],
    priority: "Choose the actual, physiologic problem that the cues support before risk or psychosocial diagnoses.",
  },

  "M16-A-003": {
    summary: "Planning questions test setting priorities, goals and expected outcomes, and choosing interventions to meet them. Good goals are measurable and patient-centered.",
    key: [
      "Goals and outcomes are patient-centered, specific, measurable and time-bound",
      "Priorities: airway, breathing, circulation; then safety; then other physiologic needs; then psychosocial",
      "The plan is developed with the patient and team and based on assessment data",
      "Short-term goals support long-term goals and discharge planning",
      "An outcome describes what the patient will do or show, not what the nurse will do",
    ],
    assess: [
      "Stem asks which outcome is appropriate, which goal is best or what to include in the plan",
      "Choices include nurse actions disguised as patient outcomes",
      "Questions on setting priorities among multiple patients or needs",
    ],
    care: [
      "Look for the option with a patient behavior, a measure and a time frame",
      "Eliminate goals that describe nurse actions or are vague, such as 'will understand'",
      "Choose realistic goals that fit the patient's condition and values",
      "Prioritize using ABCs, Maslow and acuity",
      "Involve the patient and family in the plan when possible",
    ],
    teach: [
      "Trap: choosing an outcome that describes what the nurse will do",
      "Trap: choosing a vague outcome without a measure",
      "Trap: setting a goal that is unrealistic for the patient",
    ],
    redFlags: [
      "Selecting an unmeasurable or nurse-focused goal costs points",
      "Putting a comfort need before an airway or circulation need costs points",
    ],
    priority: "Pick the measurable, patient-focused goal and set priorities with ABCs first.",
  },

  "M16-A-004": {
    summary: "Implementation questions ask what the nurse should do to carry out the plan of care. After assessing, the best action is specific, safe, within scope and within the patient's plan.",
    key: [
      "Implementation includes direct care, teaching, delegation, coordination and documentation",
      "Interventions must be safe, evidence-based, within scope and consistent with orders and the plan",
      "Independent actions can be done without an order; dependent actions require a provider order",
      "Check for contraindications and patient readiness before acting",
      "Documentation follows the action, never before",
    ],
    assess: [
      "Stem asks 'which action should the nurse take' after data are provided",
      "Options differ in safety, order and level of invasiveness",
      "Scenario shows a change that requires immediate intervention",
    ],
    care: [
      "If the patient is unstable, intervene first (for example, apply oxygen, position) and then notify the provider",
      "Prefer the least invasive effective action first, such as repositioning before medication",
      "Choose the action that directly addresses the problem and is within nursing scope",
      "Eliminate actions that wait, delay or ignore the cue",
      "Choose direct nursing care over delegation when the patient is unstable",
    ],
    teach: [
      "Trap: calling the provider before performing a quick nursing intervention for an unstable patient",
      "Trap: choosing an action that requires an order when the nurse has not received one",
      "Trap: delaying a needed action to document or gather more data in an emergency",
    ],
    redFlags: [
      "Doing a dependent intervention without an order costs points",
      "Waiting to reassess when immediate action is needed costs points",
    ],
    priority: "Choose the safe, in-scope action that directly addresses the problem, performing urgent actions first.",
  },

  "M16-A-005": {
    summary: "Evaluation questions test whether the plan worked by comparing the patient's response with expected outcomes. The result decides whether to continue, revise or end the plan.",
    key: [
      "Evaluation compares actual patient findings with the goals set in planning",
      "If the outcome is met, continue or discontinue; if not, reassess and revise the plan",
      "Effective teaching is shown by patient return demonstration or teach-back, not by 'I understand'",
      "Evaluation is ongoing, not only at the end of care",
      "Documentation includes the response to interventions",
    ],
    assess: [
      "Stem asks which finding shows the intervention was effective or the teaching was understood",
      "Answers contrast improved findings with unchanged or worse findings",
      "Patient statement or action after teaching or medication is provided",
    ],
    care: [
      "Look for the option that shows objective improvement tied to the goal",
      "Choose behaviors and demonstrations over verbal statements of understanding when possible",
      "If a finding shows the goal was not met, the correct next step is to reassess and modify the plan",
      "Reassess at the time the intervention should have taken effect",
      "Check that the outcome and the intervention link directly",
    ],
    teach: [
      "Trap: accepting 'I understand' as proof of learning",
      "Trap: choosing an option unrelated to the original goal",
      "Trap: continuing an ineffective plan unchanged",
    ],
    redFlags: [
      "Failing to revise a plan that is not working costs points",
      "Evaluating with the wrong measurement or timing costs points",
    ],
    priority: "Compare the patient's response to the goal; if not met, reassess and revise the plan.",
  },

  "M16-A-006": {
    summary: "Priority questions ask which patient, problem or action should come first. Use a consistent framework to rank life threats ahead of everything else.",
    key: [
      "Frameworks: ABCs (airway, breathing, circulation), Maslow's hierarchy and acute over chronic",
      "Unstable or new, sudden-onset problems take priority over stable or chronic ones",
      "Safety and physiologic needs come before psychosocial and teaching needs",
      "Expected findings are lower priority than unexpected or worsening findings",
      "For ties, choose the patient who may deteriorate quickly or has potential for harm",
    ],
    assess: [
      "Stem uses words such as priority, first, most important or immediately",
      "Several patients or actions are listed with different levels of acuity",
      "One option contains an airway, breathing or circulation cue",
    ],
    care: [
      "Identify the urgent physiologic problem in each option",
      "Apply ABCs: airway, breathing, circulation (with exceptions such as CPR order of C-A-B in cardiac arrest)",
      "Rank acute, unstable or unexpected over chronic, stable or expected",
      "Consider the least invasive action that addresses the problem",
      "Select the action that prevents the greatest harm or deterioration",
    ],
    teach: [
      "Trap: choosing the most familiar or interesting task over the most urgent",
      "Trap: placing psychosocial needs ahead of physiologic ones",
      "Trap: choosing a patient who is critical but expected, when another is newly unstable",
    ],
    redFlags: [
      "Picking a stable patient or routine task over an unstable patient costs points",
      "Leaving an airway or bleeding cue until later costs points",
    ],
    priority: "Rank by ABCs and acuity: unstable, new and life-threatening first.",
  },

  "M16-A-007": {
    summary: "First action questions ask what the nurse does immediately in a situation. The right answer is often an assessment or a quick safety action before calling or documenting.",
    key: [
      "First means the single step that comes before all others in the nursing process",
      "If the patient is stable, assess first; if unstable, intervene first",
      "Stop the harm: for example, stop an infusion causing a reaction before calling the provider",
      "Reassess, confirm and verify before changing the plan",
      "Notification and documentation usually follow the immediate patient-protecting action",
    ],
    assess: [
      "Stem includes 'first', 'initial' or 'immediate' response",
      "Scenario of a reaction, fall, change in vital signs or abnormal lab",
      "Options include both calling the provider and a direct nursing action",
    ],
    care: [
      "Decide whether the patient is stable: yes means assess; no means act",
      "Choose actions that protect airway, breathing and safety first",
      "For adverse reactions, stop the cause, assess and support, then notify the provider",
      "Verify abnormal readings or alarms at the bedside before acting on them",
      "Eliminate options that delay care or skip steps",
    ],
    teach: [
      "Trap: calling the provider before assessing the patient",
      "Trap: documenting before doing",
      "Trap: starting a later-step intervention when assessment has not been done",
    ],
    redFlags: [
      "Choosing a late-step action as the first action costs points",
      "Failing to stop a harmful infusion or exposure immediately costs points",
    ],
    priority: "For first-action questions, assess if the patient is stable and intervene directly if the patient is unstable.",
  },

  "M16-A-008": {
    summary: "Best response questions ask for the most appropriate nurse statement or action, often involving communication and teaching. The right choice is therapeutic, accurate, patient-centered and safe.",
    key: [
      "Therapeutic communication uses open-ended questions, reflection, clarification and silence",
      "Non-therapeutic responses include reassurance, advice, defensiveness, 'why' questions and changing the subject",
      "Address the patient's feeling or concern first, before giving information",
      "The best answer is honest, within the nurse's role and respects the patient's autonomy",
      "Choose responses that encourage the patient to express feelings and take part in care",
    ],
    assess: [
      "Stem includes 'best response', 'most appropriate statement' or 'which response is therapeutic'",
      "Patient expresses fear, anger, grief or confusion",
      "Options include false reassurance, a closed question and an open-ended acknowledgment",
    ],
    care: [
      "Eliminate responses that give false reassurance, advice, judgment or ask 'why'",
      "Choose the answer that acknowledges the feeling and invites more discussion",
      "If a factual question is asked, give accurate information within scope",
      "Prefer a response that addresses the patient directly over one that refers the question away without need",
      "Use the same patient-centered approach for family members",
    ],
    teach: [
      "Trap: picking a comforting statement such as 'Don't worry' because it sounds kind",
      "Trap: giving advice before exploring the patient's feelings",
      "Trap: answering a closed question when an open-ended one is possible",
    ],
    redFlags: [
      "Choosing blocking or judgmental language costs points",
      "Providing detailed information before acknowledging the patient's emotion costs points",
    ],
    priority: "Choose the response that acknowledges feelings and invites the patient to say more.",
  },

  "M16-A-009": {
    summary: "Delegation questions test which tasks a nurse can hand to a licensed practical nurse or unlicensed assistive personnel. The nurse stays accountable for the outcome.",
    key: [
      "The RN cannot delegate assessment, evaluation, teaching, care planning or clinical judgment",
      "Tasks suited to UAP: vital signs on stable patients, hygiene, ambulation, feeding, I&O, positioning",
      "Tasks suited to LPN/LVN: stable patients with predictable outcomes, medications by most routes, dressing changes, reinforcing teaching",
      "Five rights of delegation: task, circumstance, person, direction and communication, supervision and evaluation",
      "The nurse is accountable for the delegated task and must supervise and follow up",
    ],
    assess: [
      "Stem lists tasks and staff roles and asks which task can be delegated",
      "Patient is stable and predictable versus unstable or new",
      "Task involves assessment, teaching, IV pushes or an invasive procedure",
    ],
    care: [
      "Ask whether the task requires nursing judgment; if yes, keep it",
      "Delegate routine, standard, unchanging tasks to stable patients",
      "Give clear directions, expected outcomes, what to report and a time frame",
      "Follow up and evaluate the outcome of the delegated task",
      "Confirm the person's scope of practice and competence before delegating",
    ],
    teach: [
      "Trap: delegating a task to an unstable patient's caregiver because the task seems simple",
      "Trap: forgetting that RN accountability remains after delegating",
      "Trap: delegating teaching, initial assessment or care plan development",
    ],
    redFlags: [
      "Delegating assessment, evaluation, or the first teaching to UAP costs points",
      "Delegating a task to someone outside their scope or training costs points",
    ],
    priority: "Delegate only stable, routine tasks within the person's scope; never delegate assessment, teaching, evaluation or judgment.",
  },

  "M16-A-010": {
    summary: "Assignment questions test matching patients to staff by skills, scope and safety. The charge nurse assigns tasks; the RN keeps the most complex or unstable patients.",
    key: [
      "Assignment is the allocation of patients or tasks based on the staff member's job description and competence",
      "Assign the most unstable, complex or new patients to the RN",
      "Assign stable patients with predictable outcomes to LPN/LVN",
      "Assign routine tasks and stable patients' basic care to UAP under supervision",
      "Avoid placing an infection-risk patient with an immunosuppressed patient on the same staff member's assignment",
    ],
    assess: [
      "Stem asks which patient to assign to which nurse or to float staff",
      "Options differ in acuity, stability, infection risk and required skills",
      "Staff member has a specific limitation such as being pregnant (radiation) or float with no unit competence",
    ],
    care: [
      "Match the staff member's license and competence to the patient's needs",
      "Keep teaching, initial assessment, and unstable patients with the RN",
      "Do not assign staff caring for infectious patients to immunocompromised patients",
      "Keep the continuity of care by keeping the same nurse with a patient when possible",
      "Consider workload, geography and stability",
    ],
    teach: [
      "Trap: assigning a new post-op or unstable patient to an LPN or UAP",
      "Trap: choosing based on convenience rather than competence and safety",
      "Trap: placing a staff member who cares for a patient with an infection on a neutropenic patient",
    ],
    redFlags: [
      "Assigning an unstable patient to a lower-level staff member costs points",
      "Cross-contamination assignment risk such as a patient with C. difficile and an immunosuppressed patient costs points",
    ],
    priority: "Match patients to staff by scope and stability: unstable or complex patients stay with the RN.",
  },

  "M16-A-011": {
    summary: "Patient safety questions focus on preventing injury, errors and harm from the environment, equipment and care processes. They are among the most common NCLEX themes.",
    key: [
      "Use two patient identifiers before medication, blood and procedures",
      "Fall prevention: assess risk, keep call light and items in reach, bed low, nonskid footwear",
      "Restraints are a last resort: least restrictive method, a provider order, and frequent monitoring",
      "Report and learn from errors and near misses through incident reporting without blame",
      "Use safe handling, equipment checks and clear communication such as SBAR and read-back of orders",
    ],
    assess: [
      "Patients at risk for falls: older adults, sedated, confused, post-op, new mobility device",
      "Environmental hazards: wet floor, cluttered rooms, malfunctioning equipment",
      "Process risks: look-alike drugs, abbreviations, missing identification bands",
    ],
    care: [
      "Verify identity with name and date of birth before any intervention",
      "Implement fall precautions and bed or chair alarms for at-risk patients",
      "Use restraint alternatives first; if restraints are needed, check circulation and release per policy",
      "Report hazards and errors, and follow safety protocols for equipment",
      "Use read-back for verbal and telephone orders",
    ],
    teach: [
      "Teach patients to call before getting up and to use the call light",
      "Teach home safety such as removing throw rugs and using night lights",
    ],
    redFlags: [
      "Patient found on the floor -> do not move; assess for injury, then notify the provider and file a report",
      "Wrong-patient or wrong-drug error -> assess the patient and notify the provider immediately",
    ],
    priority: "Verify two identifiers, prevent falls and use the least restrictive safety measures; report any hazard or error.",
  },

  "M16-A-012": {
    summary: "Infection control questions test standard and transmission-based precautions, hand hygiene and protective measures. Matching the precaution to the organism's route of spread is the key skill.",
    key: [
      "Standard precautions apply to all patients; hand hygiene is the single most important measure",
      "Airborne (N95, negative-pressure room): TB, measles, varicella",
      "Droplet (surgical mask, private room): influenza, pertussis, meningococcal meningitis",
      "Contact (gown and gloves): MRSA, VRE, C. difficile (soap and water for hands), scabies",
      "Protective (reverse) isolation protects immunocompromised patients; visitors and staff with infections are restricted",
    ],
    assess: [
      "Diagnosis or symptoms pointing to a specific transmission route",
      "Patient with a rash, productive cough, diarrhea or neutropenia",
      "Breach of sterile or clean technique or contaminated equipment",
    ],
    care: [
      "Perform hand hygiene before and after patient contact, and use soap and water for C. difficile and visibly soiled hands",
      "Apply the correct personal protective equipment: don mask, gown, gloves; remove gloves first, then gown and hand hygiene",
      "Place the patient in the correct room type and limit transport with a mask on the patient",
      "Dedicate equipment for isolation patients and disinfect shared equipment",
      "Dispose of sharps in a puncture-proof container and do not recap needles",
    ],
    teach: [
      "Teach patients and visitors hand hygiene, cough etiquette and why precautions are used",
      "Teach family about visitor restrictions and proper use of PPE",
    ],
    redFlags: [
      "Needlestick injury -> wash the site, report, and begin post-exposure follow-up per policy",
      "Unprotected exposure to an airborne disease -> notify infection control and occupational health",
    ],
    priority: "Match the precaution to the transmission route, and perform hand hygiene before and after every patient contact.",
  },

  "M16-A-013": {
    summary: "Medication administration questions test the rights of medication, safety checks, routes and monitoring. They reward careful verification and recognition of adverse effects.",
    key: [
      "Rights: patient, drug, dose, route, time, documentation, reason and response (plus right to refuse)",
      "Verify allergies and identify the patient with two identifiers before giving any medication",
      "Check the medication label three times: when removing, before preparing and before returning or discarding",
      "High-alert drugs (insulin, heparin, opioids, chemotherapy, concentrated electrolytes) require an independent double check",
      "Hold and clarify the drug if the order is unclear, the patient has a contraindication or a critical lab or vital sign is abnormal",
    ],
    assess: [
      "Allergies, current medications, laboratory values and vital signs pertinent to the drug",
      "Patient's ability to swallow, level of consciousness and understanding",
      "Adverse effects, therapeutic effect and signs of toxicity after administration",
    ],
    care: [
      "Verify the order against the medication administration record and the drug label",
      "Assess baseline data (for example, apical pulse before digoxin or blood pressure before antihypertensives)",
      "Administer using the correct route and technique and stay with the patient until the medication is taken",
      "Document immediately after giving the medication, never before",
      "Evaluate response and report adverse effects",
    ],
    meds: [
      "Know the antidotes: naloxone for opioids, protamine for heparin, vitamin K for warfarin, flumazenil for benzodiazepines",
      "Hold the dose and notify the provider when a parameter is outside the safe limit",
    ],
    teach: [
      "Teach the drug name, purpose, dose, schedule, adverse effects and what to report",
      "Teach not to stop certain drugs suddenly and to avoid interacting foods and over-the-counter products",
    ],
    redFlags: [
      "Signs of anaphylaxis (wheezing, hives, hypotension) -> stop the drug, call for help, give epinephrine per order",
      "Medication error -> assess the patient, notify the provider and file an incident report",
    ],
    priority: "Verify the rights and check allergies and parameters before every dose; hold and clarify anything uncertain.",
  },

  "M16-A-014": {
    summary: "Patient education questions test how the nurse assesses readiness, teaches and evaluates learning. Effective teaching is tailored to the learner and confirmed with teach-back.",
    key: [
      "Assess readiness, literacy, language, culture and barriers before teaching",
      "Teach at the patient's level, with short sessions, plain language and one key idea at a time",
      "Use teach-back or return demonstration to evaluate learning",
      "Include family or caregivers when appropriate and give written materials at about a 6th-grade level",
      "Teaching the patient is the RN's responsibility and cannot be delegated",
    ],
    assess: [
      "Patient in pain, anxious or acutely ill is not ready to learn",
      "Low health literacy, hearing or vision impairment, language differences",
      "Patient statement showing misunderstanding after teaching",
    ],
    care: [
      "Pick a time when the patient is comfortable and ready",
      "Use simple words, visuals, demonstration and practice",
      "Ask the patient to explain or demonstrate the skill back to you",
      "Reinforce key points and provide written instructions and contact information",
      "Document what was taught and the patient's response",
    ],
    teach: [
      "Trap: lecturing without checking understanding",
      "Trap: teaching a patient who is in pain, anxious or in crisis",
      "Trap: accepting 'I understand' instead of a demonstration",
    ],
    redFlags: [
      "Patient cannot demonstrate a skill needed for safe discharge -> reteach and delay discharge if needed",
      "Teaching content is incorrect or confusing -> correct promptly to prevent harm",
    ],
    priority: "Assess readiness first, then teach simply and confirm learning with teach-back or return demonstration.",
  },

  "M16-A-015": {
    summary: "Complication recognition questions test noticing early signs that a patient is deteriorating or developing a known complication. Early detection and prompt action prevent harm.",
    key: [
      "Know the common post-procedure and disease complications: hemorrhage, infection, shock, DVT/PE, respiratory depression",
      "Trends matter: falling blood pressure with rising pulse and respiratory rate signals shock",
      "Early signs are subtle; changes in level of consciousness and urine output are early warnings",
      "Act on the complication and then notify the provider using SBAR",
      "Reassess after intervention to confirm the patient responds",
    ],
    assess: [
      "New confusion, restlessness, tachycardia, hypotension, tachypnea or decreased urine output",
      "Post-op patient with bleeding, fever, redness, drainage or calf pain",
      "Patient on high-risk drugs or devices showing new symptoms",
    ],
    care: [
      "Recognize the cluster of cues and name the likely complication",
      "Perform immediate stabilizing actions such as oxygen, positioning, pressure or stopping the offending agent",
      "Notify the provider with a concise SBAR report",
      "Prepare for orders such as labs, imaging, fluids or transfer",
      "Monitor closely and document the response",
    ],
    teach: [
      "Teach patients and families the early warning signs for their condition to report promptly",
      "Teach post-discharge warning signs and when to call or go to the emergency department",
    ],
    redFlags: [
      "Sudden dyspnea and chest pain after surgery -> suspect PE; give oxygen, raise the head of bed and call a rapid response",
      "Hypotension, tachycardia and cool, clammy skin -> suspect shock; lay flat as appropriate, give oxygen and notify the provider",
    ],
    priority: "Recognize the pattern early, take the immediate stabilizing action, and then notify the provider.",
  },

  "M16-A-016": {
    summary: "Expected versus unexpected findings questions test knowing normal and abnormal results for a condition or stage of care. The nurse must report unexpected findings and may reinforce expected ones.",
    key: [
      "An expected finding fits the condition, treatment or stage of recovery; an unexpected finding does not",
      "Examples: mild pain at a surgical site is expected; rigid abdomen or fever with purulent drainage is unexpected",
      "Unexpected findings need follow-up and usually provider notification",
      "Some drugs and conditions produce expected effects that may look alarming but are normal",
      "Know normal developmental and physiologic findings, such as lochia in the postpartum period",
    ],
    assess: [
      "Stem asks which finding requires follow-up or which finding is unexpected",
      "Answer lists contain several normal findings and one outlier",
      "Time frame in the stem (for example, 'day 1 after surgery') affects what is expected",
    ],
    care: [
      "Check what condition, time or treatment the stem describes before judging the finding",
      "Pick the finding that is abnormal for that condition or time frame",
      "Act on or report the unexpected finding; reassure and reinforce teaching for the expected ones",
      "Compare to baseline and trends rather than a single value",
      "Verify the finding by reassessing when appropriate",
    ],
    teach: [
      "Trap: choosing a dramatic-sounding finding that is expected for the condition",
      "Trap: ignoring the time frame in the stem",
      "Trap: forgetting that a normal value for one population is abnormal for another, such as pediatric vital signs",
    ],
    redFlags: [
      "Missing an unexpected finding that signals deterioration costs points",
      "Over-reporting an expected finding wastes priority and costs points",
    ],
    priority: "Judge each finding against the condition, treatment and time frame, and act on the unexpected one.",
  },

  "M16-A-017": {
    summary: "Critical lab value questions test recognition of results that need immediate action and provider notification. Memorizing key ranges lets you act quickly.",
    key: [
      "Potassium: 3.5-5.0 mEq/L; below 3.0 or above 6.0 is critical (arrhythmia risk)",
      "Sodium: 135-145 mEq/L; below 120 or above 160 is critical",
      "Glucose: 70-99 mg/dL fasting; below 50 or above 400 is critical",
      "Hemoglobin: about 12-16 g/dL female, 13.5-17.5 g/dL male; below 7 is critical",
      "Platelets 150,000-400,000/mm3; below 50,000 raises bleeding risk and below 20,000 is critical",
      "INR 0.8-1.1 normal; warfarin goal 2-3; above 4-5 is critical bleeding risk",
    ],
    assess: [
      "New confusion, weakness, arrhythmias or bleeding that correlate with the abnormal value",
      "Patient on drugs that affect the lab, such as diuretics, digoxin, insulin, warfarin or heparin",
      "Trend of results rather than one isolated value",
    ],
    care: [
      "Verify the result, check the patient immediately and compare to baseline",
      "Notify the provider promptly using SBAR with the value, symptoms and trend",
      "Anticipate orders: repeat labs, ECG monitoring, medication adjustments or antidotes",
      "Hold the related medication if appropriate and clarify with the provider",
      "Document the result, notification time, orders and patient response",
    ],
    labs: [
      "Calcium 8.5-10.5 mg/dL (typical adult range); below 6.5 or above 13 is critical",
      "Magnesium 1.3-2.1 mEq/L (typical adult range); toxicity risk above 4",
      "Troponin should be undetectable or very low; a rise suggests myocardial injury",
      "pH 7.35-7.45; below 7.2 or above 7.6 is critical",
      "aPTT 25-35 seconds normal; therapeutic heparin is 1.5-2.5 times control",
    ],
    teach: [
      "Study advice: learn critical values by organ system in groups, such as electrolytes, blood gases and coagulation",
      "Study advice: ranges differ by lab, so rely on the reference range in the stem",
    ],
    redFlags: [
      "Potassium above 6.0 with ECG changes -> emergency treatment per order and continuous monitoring",
      "Critical result left unreported -> report immediately; delayed notification harms the patient",
    ],
    priority: "Assess the patient and report critical values immediately with SBAR; do not wait for the next scheduled round.",
  },

  "M16-A-018": {
    summary: "Clinical judgment is the observed outcome of critical thinking: noticing, interpreting and responding to patient data. It underlies all NCLEX items and organizes the NGN model.",
    key: [
      "Clinical judgment uses the layers recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, evaluate outcomes",
      "It integrates knowledge, experience and patient-specific data",
      "Good judgment depends on context: the same finding can mean different things in different patients",
      "It needs both pattern recognition and deliberate reasoning when the case is complex",
      "The NCLEX tests judgment by asking what matters most for this patient now",
    ],
    assess: [
      "Case presents multiple data points with some irrelevant ones",
      "Choices are all reasonable actions, but only one fits this patient's priorities",
      "Patient condition changes through an unfolding scenario",
    ],
    care: [
      "Identify the relevant cues and ignore distractors",
      "Link cues to the most likely problem and rank the possibilities",
      "Choose the action that addresses the highest priority safely",
      "Act, then reassess to see whether the outcome was met",
      "Question your first impression when new data conflict with it",
    ],
    teach: [
      "Trap: relying on memorized rules and ignoring patient-specific context",
      "Trap: anchoring on the first diagnosis you think of",
      "Trap: failing to reassess after the intervention",
    ],
    redFlags: [
      "Missing a key cue because of a distraction costs points",
      "Acting without linking the action to a prioritized problem costs points",
    ],
    priority: "Notice the relevant cues, rank the problems, act on the highest priority and then evaluate the result.",
  },

  "M16-A-019": {
    summary: "Clinical decision-making questions ask the nurse to choose among options using data, evidence, priorities and safety. A systematic approach beats guessing.",
    key: [
      "Decisions follow the nursing process and use data, evidence-based practice and patient preferences",
      "Use priority frameworks: ABCs, Maslow, safety, acuity and the least invasive effective option",
      "Consider risks and benefits of each option, including what happens if no action is taken",
      "Know when to act independently, when to collaborate and when to escalate",
      "Include the patient in decisions when appropriate",
    ],
    assess: [
      "Multiple answers appear correct and one is best",
      "Stem includes data that conflict or are incomplete",
      "Scenario involves an uncertain or changing condition",
    ],
    care: [
      "Read the stem and question carefully, then identify what is being asked",
      "Eliminate options that are unsafe, unrelated, outside scope or incomplete",
      "Compare the remaining options by priority and by how directly they address the problem",
      "Choose the option that is both safe and effective for this patient now",
      "Review your choice for consistency with the data given",
    ],
    teach: [
      "Trap: choosing based on what you would do in real life rather than what the stem and standards say",
      "Trap: adding assumptions that are not in the stem",
      "Trap: picking the option with the most words or the most advanced intervention",
    ],
    redFlags: [
      "Ignoring data in the stem and answering from habit costs points",
      "Choosing an action that is correct but not the best priority costs points",
    ],
    priority: "Use only the data in the stem, eliminate unsafe options, and pick the safest, highest-priority action.",
  },

  "M16-A-020": {
    summary: "Discharge planning questions test preparing the patient and caregivers to safely manage care after leaving the hospital. Planning starts at admission and includes teaching, resources and follow-up.",
    key: [
      "Discharge planning begins at admission and is interprofessional",
      "Assess home environment, caregivers, equipment, medications, transportation and finances",
      "Teach medication schedule, signs of complications, activity limits, diet and follow-up appointments",
      "Use teach-back to confirm understanding before the patient leaves",
      "Arrange referrals: home health, rehabilitation, durable equipment, community services",
    ],
    assess: [
      "Patient's functional ability, cognition and support system",
      "Barriers: health literacy, language, cost, transportation, stairs at home",
      "Patient and caregiver readiness to perform required skills",
    ],
    care: [
      "Reconcile the medication list and give clear written instructions",
      "Teach and watch return demonstration of skills such as wound care or injections",
      "Review warning signs and who to call, and confirm follow-up appointments",
      "Arrange equipment and referrals before the patient leaves",
      "Document the teaching and the patient's understanding and discharge condition",
    ],
    teach: [
      "Teach the purpose, dose and adverse effects of each medication and which to avoid",
      "Teach when to call the provider or return to the emergency department",
      "Teach activity, diet, wound, and device care in simple steps",
    ],
    redFlags: [
      "Patient cannot perform required care and has no support -> delay discharge and notify the provider and case manager",
      "Medication list incomplete or conflicting -> clarify before discharge",
    ],
    priority: "Confirm with teach-back that the patient and caregiver can safely manage care at home before discharge.",
  },

  "M16-A-021": {
    summary: "Emergency management questions test fast, correct responses to life-threatening events such as cardiac arrest, choking, hemorrhage, anaphylaxis and disasters. Priorities follow ABCs and the local emergency plan.",
    key: [
      "Cardiac arrest: call for help, start high-quality compressions (100-120/min, at least 2 inches, allow full recoil), early defibrillation",
      "Airway obstruction: abdominal thrusts for responsive adults and children; back blows and chest thrusts for infants",
      "Anaphylaxis: epinephrine IM promptly, oxygen, fluids, and call for help",
      "Hemorrhage: direct pressure, elevate, and prepare for fluids and blood",
      "Disaster triage: treat those who can be saved with the most urgent needs first (START or similar), per the facility plan",
    ],
    assess: [
      "Unresponsiveness, absent breathing or pulse, severe bleeding or airway compromise",
      "Sudden severe allergic reaction signs: stridor, wheezing, hypotension, swelling",
      "Disaster scene or multiple casualties with differing acuity",
    ],
    care: [
      "Ensure scene safety, check responsiveness and call for help or the code team",
      "Start the appropriate life support action immediately and use the AED as soon as available",
      "Assign roles, give oxygen, secure IV access and follow protocol drugs and orders",
      "Communicate with SBAR, record times and events and keep the family informed",
      "Reassess continuously and prepare for transfer",
    ],
    meds: [
      "Epinephrine is first-line for anaphylaxis and cardiac arrest per protocol",
      "Naloxone reverses opioid overdose; follow with monitoring because it can wear off",
    ],
    teach: [
      "Teach family CPR and use of epinephrine auto-injectors where indicated",
      "Teach to call emergency services early and to keep emergency plans and contact numbers visible",
    ],
    redFlags: [
      "Unresponsive with no normal breathing -> start CPR and call for help",
      "Worsening stridor or swelling of the lips and tongue -> give IM epinephrine and prepare for airway support",
    ],
    priority: "In an emergency, secure scene safety, call for help and start life-saving actions in ABC order right away.",
  },

  "M16-A-022": {
    summary: "Risk identification questions ask the nurse to recognize patients and situations with high potential for harm. Early recognition guides precautions and preventive care.",
    key: [
      "Common risks: falls, pressure injury, aspiration, infection, bleeding, suicide, medication errors, VTE",
      "Use standard tools such as Morse Fall Scale, Braden Scale and suicide screening",
      "Risk rises with age extremes, sedation, mobility limits, devices, poor nutrition and cognitive impairment",
      "Identify the highest-risk patient or situation and take preventive action",
      "Prevention is usually a higher priority than treatment of a stable problem",
    ],
    assess: [
      "Newly confused, sedated, weak or post-operative patients with mobility limits",
      "Patients with invasive lines, urinary catheters, immobility, malnutrition or incontinence",
      "Environmental or process hazards in the stem",
    ],
    care: [
      "Screen with the facility's tools and re-screen when condition changes",
      "Implement the matching precautions: falls, aspiration, pressure injury, suicide, bleeding or infection",
      "Reposition at least every 2 hours, keep skin clean and dry, and keep beds low",
      "Remove unnecessary lines and catheters as soon as appropriate",
      "Communicate risks during handoff and update the plan of care",
    ],
    teach: [
      "Teach patients and family risk-reduction steps such as calling for help before getting up",
      "Teach recognition of early warning signs and how to report them",
    ],
    redFlags: [
      "Patient with suicidal statements -> do not leave alone, remove hazards and notify the provider",
      "Patient with new aspiration risk (dysphagia) -> hold oral intake and request a swallow evaluation",
    ],
    priority: "Identify the highest-risk patient and apply preventive measures before harm occurs.",
  },

  "M16-A-023": {
    summary: "Nursing interventions questions ask which action best addresses the patient's problem. The correct action is specific, safe, within scope and directly tied to the identified need.",
    key: [
      "Independent interventions (positioning, teaching, hygiene) need no order; dependent ones need an order",
      "Direct care and the least invasive effective option usually come first",
      "Choose the action that targets the cause or the highest-priority problem",
      "Comfort and psychosocial interventions are important but follow urgent physiologic needs",
      "Evaluate the response after each intervention",
    ],
    assess: [
      "Stem pairs a problem with several possible actions",
      "Options include delegation, calls to the provider, direct care and documentation",
      "Patient condition suggests either urgent or routine action",
    ],
    care: [
      "Define the problem, then match each option to it",
      "Eliminate options that do not address the problem or are unsafe or out of scope",
      "Choose nurse-led actions over a call to the provider when the nurse can act independently",
      "Choose the most specific option over a general one",
      "Reassess to confirm the intervention worked",
    ],
    teach: [
      "Trap: choosing a call to the provider when a nursing action is expected first",
      "Trap: picking a general intervention such as 'monitor' when a specific action is needed",
      "Trap: choosing a medication when a nonpharmacologic action is the first step",
    ],
    redFlags: [
      "Intervening without a needed assessment first costs points",
      "Selecting an action that is unsafe for the patient's condition costs points",
    ],
    priority: "Pick the specific, safe, in-scope action that directly treats the highest-priority problem.",
  },

  // ---------------------------------------------------------------- M17 NGN Question Formats
  "M17-A-001": {
    summary: "Multiple choice questions present one stem and four options with one best answer. They remain a core item type and test every client-need category.",
    key: [
      "Select the single best answer; all options may seem plausible, so find the one that fits the stem best",
      "Read the last sentence (the question) first and then the stem for supporting data",
      "Key words such as first, best, priority, immediately and most likely change the answer",
      "Questions are scored right or wrong with no partial credit",
      "Most are application, analysis or prioritization level, not recall",
    ],
    assess: [
      "One stem followed by four options labeled A through D",
      "Wording such as 'which statement', 'what should the nurse do' or 'which finding'",
      "Stems with distractor data that are not needed to answer",
    ],
    care: [
      "Identify the topic and what is being asked before reading the options",
      "Predict the answer before looking at the options",
      "Eliminate options that are unsafe, incorrect, out of scope or not responsive",
      "Compare the remaining options using ABCs, safety and the nursing process",
      "Choose and move on; the exam does not allow returning to a question",
    ],
    teach: [
      "Trap: changing a sound answer because of unfamiliar words",
      "Trap: choosing an option because it contains absolute words like always or never",
      "Trap: answering from personal experience instead of standards",
    ],
    redFlags: [
      "Misreading the stem (for example, missing 'except' or 'further teaching needed') costs points",
      "Spending too long on one item and rushing later items costs points",
    ],
    priority: "Identify what is being asked, eliminate unsafe or irrelevant options, and choose the best of the rest.",
  },

  "M17-A-002": {
    summary: "Multiple response items ask the candidate to select more than one correct answer from a list. Each option is judged on its own merit.",
    key: [
      "More than one option is correct; the item states how many to select or says select all that apply",
      "Treat each option as a true or false statement about the stem",
      "NGN scoring can give partial credit for some correct choices, so selecting right options helps",
      "Options often group into correct findings, correct actions and distractors",
      "Wrong selections may subtract credit, so do not pick options you know are wrong",
    ],
    assess: [
      "Check boxes appear instead of radio buttons",
      "Stem says 'select all that apply' or 'select the 3 findings'",
      "Six or more options with several plausible choices",
    ],
    care: [
      "Read the question and note how many to select",
      "Evaluate each option separately against the stem and decide true or false",
      "Do not look for a pattern in the count of correct answers",
      "Select only options you can justify with the stem data or a standard of care",
      "Review your selections once before submitting",
    ],
    teach: [
      "Trap: comparing options to each other instead of to the stem",
      "Trap: selecting everything because many options look reasonable",
      "Trap: not following the instruction to select a specific number of answers",
    ],
    redFlags: [
      "Choosing too many or too few options when a number is given costs points",
      "Treating the item like a multiple choice item and picking only one costs points",
    ],
    priority: "Judge each option separately as true or false for this patient, and select only those you can justify.",
  },

  "M17-A-003": {
    summary: "Select All That Apply (SATA) is the classic multiple-response format with no stated number of correct options. Each option must be evaluated independently.",
    key: [
      "Any number of options may be correct, including all or none of the listed items except at least one is required",
      "Each option stands alone; ask 'is this true or appropriate for this patient?'",
      "On the NCLEX, SATA items can be scored with partial credit (plus-minus or 0/1 rationale depends on item)",
      "Content areas include signs and symptoms, teaching points, interventions and delegation",
      "Look for a theme: options often follow what is expected for the condition",
    ],
    assess: [
      "Instruction line reads 'select all that apply'",
      "Five to eight options in a list with check boxes",
      "Stem about a condition, drug, procedure or teaching topic",
    ],
    care: [
      "Rephrase the stem as a statement to test each option against",
      "Mark each option as yes or no based on knowledge and the stem data",
      "Do not eliminate an option only because other options seem to be similar",
      "Be careful with options containing absolutes or unsafe actions; these are usually wrong",
      "Check the final selection against the stem before submitting",
    ],
    teach: [
      "Trap: forcing a pattern, such as selecting exactly three",
      "Trap: skipping an option because you are unsure instead of reasoning it out",
      "Trap: confusing expected findings with complications",
    ],
    redFlags: [
      "Selecting an unsafe action costs more than missing a correct one in some scoring models",
      "Not reading every option costs points",
    ],
    priority: "Treat every option as its own true-or-false decision; do not count or pattern-match.",
  },

  "M17-A-004": {
    summary: "Extended multiple response (also called multiple response with more options) presents a longer list and requires choosing several correct answers. It tests deeper recall and judgment with penalties for wrong selections.",
    key: [
      "The list is longer (often 6 to 10 options) and one or more answers may be needed",
      "The stem may state the number to select",
      "Partial credit may be awarded for correct selections minus wrong ones",
      "Longer lists contain more distractors, so a systematic approach matters",
      "Used in NGN to test recognizing cues, selecting actions and identifying findings",
    ],
    assess: [
      "More than six options with check boxes",
      "Stem such as 'select 4 actions the nurse should take'",
      "Items embedded in case studies with a patient record",
    ],
    care: [
      "Note the required number of selections first",
      "Go through each option, mark likely correct, likely wrong and unsure",
      "Resolve the unsure options by returning to the stem's patient data",
      "Select exactly the required number if a number is stated",
      "Reread the stem before submitting to ensure the choices answer the question asked",
    ],
    teach: [
      "Trap: running out of time on long lists; practice pacing",
      "Trap: choosing similar options that mean the same thing without noticing only one is correct",
      "Trap: ignoring the patient record tabs that provide the needed data",
    ],
    redFlags: [
      "Selecting more or fewer than the stated number costs points",
      "Ignoring data in the chart tabs costs points",
    ],
    priority: "Note how many to select, evaluate each option against the patient data, and choose only the supported ones.",
  },

  "M17-A-005": {
    summary: "Matrix or grid questions present rows of items and columns of choices, and the candidate marks the cell(s) that fit. They test classifying several items at once.",
    key: [
      "A table has rows (findings, actions or conditions) and columns (categories such as anticipated, not anticipated)",
      "Each row is usually scored separately, with partial credit for correct rows",
      "Format can be single-select per row (one column) or multiple-select per row",
      "Common uses: indicating which interventions are appropriate, not appropriate or contraindicated",
      "Each row requires a decision; none can be left blank",
    ],
    assess: [
      "Grid with radio buttons or check boxes arranged in rows and columns",
      "Column headings such as 'indicated', 'contraindicated' and 'non-essential'",
      "Row list of findings or orders to classify",
    ],
    care: [
      "Read the column headings and the instructions about one or many selections per row",
      "Handle each row on its own and apply knowledge of the patient condition",
      "Use the chart data to make decisions for each row, not general rules only",
      "Answer rows you know first to build confidence, then the harder ones",
      "Check that every row has a response before submitting",
    ],
    teach: [
      "Trap: leaving a row unanswered or misreading a column heading",
      "Trap: picking the same column for every row out of fatigue",
      "Trap: using a rule that does not fit this patient's data",
    ],
    redFlags: [
      "Misreading headings such as 'effective' and 'ineffective' costs points",
      "Skipping the chart data and choosing by habit costs points",
    ],
    priority: "Read the column headings carefully and make one reasoned decision per row using the patient's data.",
  },

  "M17-A-006": {
    summary: "Extended drag and drop questions ask the candidate to move several items from a list into answer boxes or categories. They are used for selecting actions, findings or causes without cueing.",
    key: [
      "Items are dragged from a source list into one or more target boxes",
      "Options can outnumber targets, and some may be distractors",
      "Targets can be categories (for example, priority actions) or ordered slots",
      "Scored with partial credit based on correct placements",
      "Used to test recognition of cues, actions and rationales without multiple choice prompting",
    ],
    assess: [
      "Source list on one side and empty target boxes on the other",
      "Prompt such as 'place the 3 priority actions in the box' or 'drag the findings that indicate...'",
      "Embedded in case studies tied to the Clinical Judgment Model",
    ],
    care: [
      "Read the stem and count the number of target slots",
      "Identify the items clearly correct and place them first",
      "Remove clear distractors, then choose among the rest using the patient data",
      "Check whether order matters in the target area",
      "Review placements before submitting; items can usually be moved again",
    ],
    teach: [
      "Trap: dragging items to the wrong box when categories look alike",
      "Trap: filling all slots when the stem allows leaving extras unused",
      "Trap: forgetting that the chart tabs hold the data you need",
    ],
    redFlags: [
      "Placing an item in the wrong category costs points",
      "Ignoring ordering instructions when sequence matters costs points",
    ],
    priority: "Count the slots, place the sure items first, and verify each placement against the patient data.",
  },

  "M17-A-007": {
    summary: "Cloze questions present a sentence with a blank to fill from options, testing the ability to complete a clinical statement. They check cause-effect and relationship knowledge.",
    key: [
      "A sentence has one or more blanks, each with its own drop-down list or choices",
      "The completed sentence must be clinically accurate and logical",
      "Often used to link a condition, a cause and an action such as 'The client is at risk for ___ as evidenced by ___'",
      "Partial credit may be given per blank",
      "Evaluates reasoning rather than simple recall",
    ],
    assess: [
      "Sentence with embedded blanks and a drop-down arrow",
      "Statement structure such as 'the nurse should ___ because ___'",
      "Linked blanks where the first choice affects the second",
    ],
    care: [
      "Read the entire sentence before choosing any option",
      "Fill the blank you are most sure about first, then fit the second blank to it",
      "Check that both blanks make a logical, accurate statement together",
      "Use the patient's data in the case to select values",
      "Read the completed sentence aloud mentally to check it",
    ],
    teach: [
      "Trap: choosing each blank independently and creating a contradiction",
      "Trap: picking the first plausible option without reading all options",
      "Trap: ignoring the case data that determine the correct condition",
    ],
    redFlags: [
      "Completed sentence that is illogical signals an error to fix",
      "Skipping a blank costs points",
    ],
    priority: "Read the whole sentence first and make sure the completed statement is clinically consistent.",
  },

  "M17-A-008": {
    summary: "Drop-down questions embed one or more menus in a sentence or table so the candidate picks the best choice for each. They test fine distinctions between similar options.",
    key: [
      "Each drop-down presents a list of options from which to select a single best answer",
      "Menus can appear in sentences (cloze style) or in tables",
      "Used for choosing a condition, an action, a lab, or a response",
      "Often built around the clinical judgment steps in a case study",
      "Scored with partial credit by menu in many NGN item types",
    ],
    assess: [
      "Highlighted text with a down arrow within a sentence or table cell",
      "Choices that are similar in wording but differ in a key detail",
      "Paired menus where the second depends on the first selection",
    ],
    care: [
      "Read all menu options before selecting",
      "Use patient data from the chart to decide each menu",
      "Check the pairs of answers for consistency",
      "Pick the most specific and safe option for the patient",
      "Confirm that no menu is left on the default 'select'",
    ],
    teach: [
      "Trap: leaving a menu on the default option",
      "Trap: choosing the first option that seems right without comparing the rest",
      "Trap: not using patient data to distinguish similar choices",
    ],
    redFlags: [
      "Unanswered menus score zero for that part",
      "Choosing an option inconsistent with the other menu signals misreading",
    ],
    priority: "Compare every menu option against the chart data and make sure no drop-down is left unanswered.",
  },

  "M17-A-009": {
    summary: "Bow-tie questions use a central condition with actions on one side and monitoring parameters on the other, mirroring the shape of a bow tie. They test the full clinical judgment chain.",
    key: [
      "Center: the condition the patient is most likely experiencing",
      "Left: actions the nurse should take (usually two) to address the condition",
      "Right: parameters the nurse should monitor (usually two) to evaluate response",
      "Each element is chosen from a provided list, with distractors in each list",
      "Partial credit is given; selections link together logically",
    ],
    assess: [
      "Graphic with a center box and left and right boxes joined together",
      "Case study with a chart and a cue list leading to a diagnosis",
      "Prompts such as 'condition most likely experiencing', 'actions to take' and 'parameters to monitor'",
    ],
    care: [
      "Start with the center: identify the most likely condition from the cues",
      "Choose actions that treat that condition and are safe and prioritized",
      "Choose monitoring parameters that show whether the actions worked or the condition is worsening",
      "Make sure actions and parameters match the chosen condition",
      "Change the center selection if the sides do not fit well",
    ],
    teach: [
      "Trap: picking actions or parameters without first confirming the condition",
      "Trap: selecting monitoring items that are generic rather than tied to the condition",
      "Trap: choosing an action for a different but related condition",
    ],
    redFlags: [
      "Wrong central condition makes the side selections wrong too",
      "Selecting parameters that do not measure the response costs points",
    ],
    priority: "Decide the central condition first, then pick actions and monitoring items that logically follow from it.",
  },

  "M17-A-010": {
    summary: "Highlighting questions ask the candidate to click or select words, phrases or cells in a text passage or table that answer the question. They test noticing the relevant cues.",
    key: [
      "The candidate highlights parts of a passage, such as nursing notes, that meet the stem's criteria",
      "Typically used for recognizing cues: which findings indicate improvement, worsening or a need for action",
      "Scored with partial credit for correct highlighted items minus incorrect ones",
      "Highlight only what the stem asks, such as findings requiring follow-up",
      "Tests cue recognition, the first step in the Clinical Judgment Model",
    ],
    assess: [
      "A paragraph or table with words that can be selected",
      "Instruction such as 'highlight the findings that require immediate follow-up'",
      "A short clinical note with a mix of normal and abnormal data",
    ],
    care: [
      "Read the instruction and the full passage before highlighting",
      "Pick only the findings matching the question, not every abnormal item",
      "Highlight complete phrases, such as 'BP 88/52', not single words where possible",
      "Use clinical knowledge to separate relevant cues from background data",
      "Check how many selections the stem allows before submitting",
    ],
    teach: [
      "Trap: highlighting everything abnormal, even if not relevant to the question",
      "Trap: highlighting normal findings by mistake",
      "Trap: missing a cue hidden in a later part of the note",
    ],
    redFlags: [
      "Over-highlighting reduces the score",
      "Missing the key cue loses the main credit",
    ],
    priority: "Highlight only the cues that answer the exact question asked, not every abnormal finding.",
  },

  "M17-A-011": {
    summary: "Trend questions give data over time, such as vital signs, labs or assessments, and ask the candidate to interpret the pattern. They test recognition of worsening or improving status.",
    key: [
      "Data are shown across several time points in a table or chart",
      "The trend (direction and rate of change) matters more than any one value",
      "Examples: falling blood pressure with rising heart rate, rising creatinine or declining oxygen saturation",
      "Questions ask for the condition suggested, the priority action or what to monitor",
      "Trends often become visible in the chart tabs, such as flow sheets and lab results",
    ],
    assess: [
      "Flow sheet with times and results for vital signs, I&O, labs or pain scores",
      "Prompt such as 'which trend indicates' or 'based on the data over time, the nurse should'",
      "Worsening cluster of findings across time points",
    ],
    care: [
      "Read each time point in order and note the direction of each parameter",
      "Group related parameters to identify the clinical pattern",
      "Compare the trend to expected values and to the patient's baseline",
      "Choose the condition or action that fits the combined trend",
      "Act on a worsening trend even if the latest value alone is not yet critical",
    ],
    teach: [
      "Trap: judging only the latest value and missing a downward or upward trend",
      "Trap: not reading the time stamps in order",
      "Trap: ignoring a parameter that moves in the opposite direction from the others",
    ],
    redFlags: [
      "Missing a worsening trend delays treatment and costs points",
      "Responding to one outlier instead of the overall pattern costs points",
    ],
    priority: "Read the data in time order and act on the trend, not just the latest value.",
  },

  "M17-A-012": {
    summary: "NGN case study questions present one patient scenario with a chart that unfolds through six linked questions, each aligned to a step of the Clinical Judgment Model. They measure complete clinical reasoning.",
    key: [
      "One patient scenario with tabs such as history, nurses' notes, vital signs, labs and orders",
      "Six questions follow the model: recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, evaluate outcomes",
      "Questions use varied formats such as matrix, drag and drop, bow-tie and highlight",
      "New data appear as the case unfolds; answers to earlier questions do not change the later data",
      "Scored with partial credit within each question",
    ],
    assess: [
      "A tabbed chart with data at the start and updates as you move through the questions",
      "Each question has a header showing the step it assesses",
      "Case about a common condition with a change in status",
    ],
    care: [
      "Read all chart tabs carefully for the first question and keep key data in mind",
      "Identify what each question step needs, such as cues, a hypothesis or an action",
      "Use only the data given, and the new data for the later steps",
      "Treat each question independently; a missed one does not prevent success on the next",
      "Pace yourself so you can give each of the six questions full attention",
    ],
    teach: [
      "Trap: skimming the chart and missing the key cues",
      "Trap: assuming facts not in the chart",
      "Trap: spending too much time on a single question of the six",
    ],
    redFlags: [
      "Missing updated data in later tabs leads to wrong answers",
      "Choosing actions from the earlier data when new data change the priority costs points",
    ],
    priority: "Use the chart data for each step, treat every question independently, and pace across all six.",
  },

  "M17-A-013": {
    summary: "Clinical judgment questions are NGN items that directly assess one or more steps of the Clinical Judgment Model. They require interpreting patient data to decide, not just recalling facts.",
    key: [
      "Each item targets a specific layer: recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action or evaluate outcomes",
      "Items may be stand-alone or part of a case study",
      "Formats vary, including highlight, drag and drop, matrix, bow-tie, drop-down and multiple response",
      "Partial credit is common",
      "Correct answers depend on patient-specific data and standard practice",
    ],
    assess: [
      "Stem includes a patient scenario with data and a prompt tied to a thinking step",
      "Prompts such as 'which findings are most concerning' or 'which action is the priority'",
      "Item layout that uses tables, lists or text passages",
    ],
    care: [
      "Identify which step of the model the question assesses",
      "Gather the relevant data and rule out distractors",
      "Use priority frameworks and standards of care to decide",
      "Verify your selection fits the specific patient",
      "Move on and avoid second-guessing without new evidence",
    ],
    teach: [
      "Trap: answering the action step when the question asks for analysis",
      "Trap: relying on general rules without checking the specific data",
      "Trap: choosing an answer correct for another patient",
    ],
    redFlags: [
      "Misidentifying the step being tested leads to the wrong type of answer",
      "Ignoring patient-specific data costs points",
    ],
    priority: "Name the thinking step being tested, then answer with this patient's data.",
  },

  "M17-A-014": {
    summary: "Ordered response questions ask the candidate to place steps or actions in the correct sequence by dragging them into order. They test knowledge of procedures and priority sequencing.",
    key: [
      "All listed steps are used and must be arranged from first to last",
      "Sequences follow standards such as the nursing process, ABCs, sterile technique or a procedure's steps",
      "Scored as correct when the sequence matches the expected order, with possible partial credit",
      "Often tests priority actions in an emergency or procedure steps such as inserting a catheter",
      "The stem states which end of the list is first",
    ],
    assess: [
      "Prompt such as 'place the following actions in the order the nurse should perform them'",
      "List of five to eight items to arrange",
      "Procedure, emergency or priority scenario",
    ],
    care: [
      "Identify the first and last steps, which are easiest to place",
      "Use ABCs, safety and standard procedure order to arrange the middle steps",
      "Think about what must be done before the next step becomes possible",
      "Check the sequence for logic, such as assess before intervene and hand hygiene before gloves",
      "Reread the final order from top to bottom before submitting",
    ],
    teach: [
      "Trap: ordering by what seems most important instead of what must happen first",
      "Trap: forgetting hand hygiene, identification and verification at the beginning",
      "Trap: documenting before performing the action",
    ],
    redFlags: [
      "Putting an invasive step before verification and safety checks costs points",
      "Reversing the order of airway, breathing and circulation costs points",
    ],
    priority: "Place the safest, most logical first step on top and build the sequence from standard procedure order.",
  },

  "M17-A-015": {
    summary: "Prioritization questions ask which patient, action or finding should come first, using frameworks such as ABCs and acuity. They appear in all formats, including ordered response and multiple choice.",
    key: [
      "Use ABCs, Maslow, acuity and stability to rank",
      "Unstable, new or life-threatening problems come before stable or chronic ones",
      "Physiologic needs come before psychological ones unless safety is at risk",
      "Expected findings are lower priority than unexpected findings",
      "When all are physiologic, consider which will cause harm fastest",
    ],
    assess: [
      "Stem keywords: priority, first, immediate, most urgent, which patient to see first",
      "List of patients or actions with mixed acuity",
      "One option includes an airway, breathing or circulation cue",
    ],
    care: [
      "Rate each option for acuity and risk of rapid decline",
      "Apply ABCs to break ties",
      "Select the unstable, unexpected or newly changed option",
      "Decide whether the nurse can delegate lower-priority items",
      "Re-verify the choice in light of the stem's specific data",
    ],
    teach: [
      "Trap: seeing the patient with the most severe diagnosis as the highest priority when that patient is stable",
      "Trap: placing pain or anxiety before airway problems",
      "Trap: picking the task you can complete fastest",
    ],
    redFlags: [
      "Ranking a stable patient above an unstable one costs points",
      "Ignoring a subtle early sign of deterioration costs points",
    ],
    priority: "Rank by ABCs and stability: unstable and unexpected comes before stable and expected.",
  },

  "M17-A-016": {
    summary: "Delegation questions in NGN formats ask which tasks or patients go to which staff, sometimes in matrix or drag-and-drop form. They test scope of practice and RN accountability.",
    key: [
      "The RN cannot delegate assessment, teaching, evaluation or clinical judgment",
      "UAP perform routine tasks for stable patients: hygiene, vital signs, feeding, ambulation",
      "LPN/LVN perform focused care for stable patients and many medications, under RN direction",
      "The RN stays accountable and supervises and follows up",
      "Each row in a matrix often asks to classify a task as RN, LPN/LVN or UAP",
    ],
    assess: [
      "Table listing tasks and columns for staff roles",
      "Drag-and-drop items to be assigned to a person or role",
      "Patients with different stability levels listed alongside staff",
    ],
    care: [
      "For each task ask: does it need assessment, judgment or teaching? If yes, it stays with the RN",
      "Match stable, routine tasks to UAP or LPN/LVN depending on scope",
      "Check the stability of the patient before delegating",
      "Use the five rights of delegation to verify the decision",
      "Remember that unstable patients and new admissions stay with the RN",
    ],
    teach: [
      "Trap: delegating because a task looks simple even though it needs judgment",
      "Trap: forgetting that scope differs by state and facility",
      "Trap: assigning a task on an unstable patient to UAP",
    ],
    redFlags: [
      "Delegating assessment or teaching costs points",
      "Delegating an invasive or complex procedure to UAP costs points",
    ],
    priority: "Keep assessment, teaching, evaluation and unstable patients with the RN; delegate only stable, routine tasks.",
  },

  "M17-A-017": {
    summary: "Calculation questions ask the candidate to type a numeric answer after performing a dosage or math calculation. They test accuracy, unit conversion and following rounding instructions.",
    key: [
      "The answer is entered as a number in a box; the unit is usually shown beside the box",
      "Read the rounding instruction (for example, nearest tenth) and round only at the end",
      "Use an on-screen calculator; double-check by estimating the answer first",
      "Common calculations: oral doses, IV rates in mL/hour, drip rates, weight-based doses, intake and output",
      "Worked example: order 500 mg, have 250 mg per tablet; 500 / 250 x 1 = 2 tablets",
    ],
    assess: [
      "A blank box with a unit such as mL/hour or tablets",
      "Stem containing a drug order, concentration, weight and time",
      "Rounding instruction in the stem",
    ],
    care: [
      "Identify what is asked and the unit of the answer",
      "Convert units first, set up the formula, and write the steps",
      "Use the calculator carefully, then check that the answer is reasonable",
      "Round only the final answer per the instruction",
      "Enter only the number without extra symbols, with a leading zero for values under 1",
    ],
    teach: [
      "Trap: rounding early and causing a final answer error",
      "Trap: forgetting to convert pounds to kilograms or minutes to hours",
      "Trap: entering the wrong unit or extra text in the answer box",
    ],
    redFlags: [
      "A dose that looks very large or very small signals a calculation error",
      "Ignoring the rounding instruction produces an incorrect answer",
    ],
    priority: "Convert units, calculate, round only at the end per the instruction, and check that the answer is reasonable.",
  },

  "M17-A-018": {
    summary: "Audio and visual items use sounds, images or video, such as heart or lung sounds, ECG strips, wounds or procedure illustrations, to assess recognition. They test interpretation of real-world cues.",
    key: [
      "Audio items require headphones provided at the test center and may include heart, lung or bowel sounds",
      "Visual items include images of wounds, rashes, devices, ECG rhythm strips or diagrams",
      "Used in multiple choice, multiple response, hot spot and other formats",
      "Hot spot items ask the candidate to click on an area of an image",
      "Tests ability to recognize clinical cues without verbal description",
    ],
    assess: [
      "An icon to play audio or an image displayed with the stem",
      "Prompts such as 'identify the sound', 'click the area' or 'which rhythm is shown'",
      "Questions that need no extra text beyond the media",
    ],
    care: [
      "Play audio as many times as the screen allows and listen for the key features",
      "For images, scan systematically and note color, shape, location and any devices",
      "For hot spots, click the exact location the stem asks about",
      "Match what you see or hear with the patient description to choose the response",
      "Practice with sample sounds and ECG strips before the exam",
    ],
    teach: [
      "Trap: not testing headphones or volume before the item starts",
      "Trap: not looking at the whole image before choosing",
      "Trap: confusing similar sounds, such as wheezes and crackles, without the context",
    ],
    redFlags: [
      "Misidentifying a lethal rhythm such as ventricular fibrillation as stable costs points",
      "Clicking outside the target area on a hot spot item gives no credit",
    ],
    priority: "Study common sounds, images and ECG rhythms, and match the media to the patient context.",
  },

  // ---------------------------------------------------------------- M18 NGN Clinical Judgment Model
  "M18-A-001": {
    summary: "Recognize cues is the first step of the Clinical Judgment Model: noticing which patient data are relevant and important. Questions test picking out significant findings from a larger set.",
    key: [
      "Recognize cues means identifying relevant findings from the history, assessment, labs and environment",
      "The question asks 'what matters here?' not 'what does it mean?'",
      "Relevant cues are abnormal, changed from baseline or related to the patient's condition",
      "Irrelevant data and normal findings are distractors",
      "Formats include highlight, matrix, multiple response and drag and drop",
    ],
    assess: [
      "Prompt such as 'which findings are of immediate concern' or 'select the assessment findings relevant to'",
      "Chart tabs with a mix of normal and abnormal data",
      "Stem about a patient with a known condition or a new symptom",
    ],
    care: [
      "Review the history, vital signs, labs and nurses' notes systematically",
      "Compare each finding to normal values and the patient's baseline",
      "Select only findings related to the stem's condition or concern",
      "Do not interpret yet; just choose the relevant data",
      "Check for subtle cues such as changes in level of consciousness",
    ],
    teach: [
      "Trap: selecting every abnormal value regardless of relevance",
      "Trap: choosing normal findings because they appear in the same chart",
      "Trap: missing a cue in a different tab such as the medication list or lab results",
    ],
    redFlags: [
      "Missing a key cue causes errors in all later steps",
      "Choosing irrelevant findings loses points because wrong selections can subtract",
    ],
    priority: "Pick only the findings that are abnormal, changed and relevant to this patient's problem.",
  },

  "M18-A-002": {
    summary: "Analyze cues is the second step: linking the relevant findings to the patient's condition and judging what they mean. Items ask how the cues relate to the diagnosis or risk.",
    key: [
      "Analyze cues means interpreting the significance of cues and connecting them to the clinical picture",
      "Group findings into clusters that suggest a condition or complication",
      "Compare data with expected findings for the diagnosis, treatment and time frame",
      "Decide which findings support, contradict or are unrelated to a possible problem",
      "Formats include matrix grids (supports, does not support) and drop-down links",
    ],
    assess: [
      "Prompt such as 'which findings are consistent with' or 'indicate whether each finding is expected or unexpected'",
      "Matrix with potential conditions or interventions along one axis and findings on the other",
      "Chart data that point toward more than one possible problem",
    ],
    care: [
      "Review each cue and ask what it means for this patient",
      "Link cues that form a pattern, such as hypotension, tachycardia and low urine output",
      "Use knowledge of pathophysiology to decide how each finding fits",
      "Consider the patient's history, medications and baseline",
      "Mark findings that do not fit and avoid forcing them into a pattern",
    ],
    teach: [
      "Trap: treating each cue separately and missing the pattern",
      "Trap: forcing every finding to fit a single diagnosis",
      "Trap: ignoring the effect of medications or history on findings",
    ],
    redFlags: [
      "Misinterpreting a worsening cluster as an expected finding delays treatment",
      "Linking cues to the wrong body system costs points",
    ],
    priority: "Link the relevant cues into a pattern and decide what they mean for this specific patient.",
  },

  "M18-A-003": {
    summary: "Prioritize hypotheses is the third step: ranking the possible explanations or problems from most to least likely or urgent. Items ask what the patient most likely has or what should be addressed first.",
    key: [
      "Prioritize hypotheses means ordering the possible problems by likelihood and urgency",
      "Consider the severity, the risk of harm and the strength of the supporting data",
      "Use ABCs and life-threatening conditions first, then others",
      "The top hypothesis is supported by the most cues and carries the greatest risk",
      "Formats include bow-tie centers, drop-downs and ordered response",
    ],
    assess: [
      "Prompt such as 'which condition is the client most likely experiencing' or 'which problem is the priority'",
      "Chart where several conditions could explain the cues",
      "Items where a rare but dangerous condition competes with a common mild one",
    ],
    care: [
      "List the possible conditions that fit the cues",
      "Weigh how well each is supported by the data and how serious it is",
      "Rank life-threatening and time-sensitive problems higher",
      "Choose the hypothesis best supported by the whole picture",
      "Be ready to revise if new data contradict the top choice",
    ],
    teach: [
      "Trap: picking the most common condition when the data fit a more urgent one",
      "Trap: ignoring a contradicting cue",
      "Trap: choosing a hypothesis because it is familiar",
    ],
    redFlags: [
      "Ranking a minor problem above a life-threatening one costs points",
      "Choosing a hypothesis unsupported by the chart costs points",
    ],
    priority: "Rank hypotheses by how well the data support them and how dangerous they are; the urgent and best-supported comes first.",
  },

  "M18-A-004": {
    summary: "Generate solutions is the fourth step: identifying expected outcomes and the actions that would address the prioritized problem. Items ask which interventions are appropriate, contraindicated or unnecessary.",
    key: [
      "Generate solutions means setting goals and choosing possible interventions that fit the problem",
      "Interventions are evaluated as indicated, contraindicated or non-essential",
      "Consider safety, evidence, scope, the patient's condition and orders",
      "Include both immediate actions and monitoring and teaching",
      "Formats include matrix, extended multiple response and bow-tie left side",
    ],
    assess: [
      "Prompt such as 'which interventions should the nurse anticipate' or 'which orders are appropriate'",
      "Table with interventions and columns such as indicated and contraindicated",
      "List of provider orders with some that conflict with the patient's condition",
    ],
    care: [
      "Restate the problem and the goal in your own words",
      "Evaluate each option for safety and fit with the problem",
      "Mark options harmful for this patient as contraindicated, even if they are common",
      "Choose interventions that address the cause and prevent complications",
      "Select only what is supported by the chart and standards of care",
    ],
    teach: [
      "Trap: choosing an intervention that is generally good but unsafe for this patient",
      "Trap: selecting interventions for the wrong problem",
      "Trap: picking too many options without checking the patient data",
    ],
    redFlags: [
      "Selecting a contraindicated intervention costs the most points",
      "Missing an essential action to prevent harm costs points",
    ],
    priority: "Choose interventions that fit the prioritized problem and screen out any that are unsafe for this patient.",
  },

  "M18-A-005": {
    summary: "Take action is the fifth step: selecting and carrying out the intervention or sequence of interventions with the highest priority. Items ask what the nurse does first or next.",
    key: [
      "Take action means implementing the chosen solutions in the correct priority and sequence",
      "Use ABCs, safety and stability to decide the first action",
      "Actions can include direct care, notifying the provider, delegating, teaching or documenting",
      "Immediate stabilizing action usually comes before notification and documentation",
      "Formats include drag and drop, ordered response, multiple choice and drop-down",
    ],
    assess: [
      "Prompt such as 'which actions should the nurse take' or 'place the actions in priority order'",
      "Scenario with a change in condition requiring an immediate response",
      "Lists mixing urgent actions with lower-priority ones",
    ],
    care: [
      "Identify the most urgent action that prevents harm",
      "Order actions: stabilize, assess, treat, notify, document",
      "Choose actions within the nurse's scope and the provider's orders",
      "Include safety steps such as identification, hand hygiene or stopping a harmful infusion",
      "Verify that the chosen actions address the prioritized problem",
    ],
    teach: [
      "Trap: calling the provider before performing a quick stabilizing action",
      "Trap: documenting before acting",
      "Trap: choosing an action for a lower-priority problem",
    ],
    redFlags: [
      "Delaying a life-saving action costs points",
      "Performing a dependent action without an order costs points",
    ],
    priority: "Do the most urgent, safe, in-scope action first: stabilize, then notify and document.",
  },

  "M18-A-006": {
    summary: "Evaluate outcomes is the sixth step: comparing the patient's response to the expected outcomes after actions. Items ask whether the plan worked or what to do next.",
    key: [
      "Evaluate outcomes means comparing new data with the goals and expected findings",
      "Findings may show improved, unchanged or worsened status",
      "If the outcome is met, continue or de-escalate; if not, reassess and revise the plan",
      "Choose objective data tied to the original problem, such as vital signs, lab results or demonstrated skills",
      "Formats include matrix (improved, no change, declined), drop-down and multiple choice",
    ],
    assess: [
      "Prompt such as 'which findings indicate that the interventions were effective'",
      "New chart data after the intervention, such as repeat vital signs or labs",
      "Table asking whether each parameter has improved, stayed the same or worsened",
    ],
    care: [
      "Review the original problem and the stated goal",
      "Compare each new finding with the earlier data and the expected outcome",
      "Decide whether each parameter improved, remained unchanged or worsened",
      "If outcomes are not met, choose the answer that calls for reassessment and plan modification or notification",
      "Check for new problems or unintended effects of the actions",
    ],
    teach: [
      "Trap: calling the plan effective when the key parameter did not improve",
      "Trap: using the patient's statement alone instead of objective data",
      "Trap: forgetting to check for adverse effects of the intervention",
    ],
    redFlags: [
      "Missing a declining trend after treatment delays escalation and costs points",
      "Continuing an unchanged plan when the goal is not met costs points",
    ],
    priority: "Compare the new findings with the goal; if the outcome is not met, reassess and revise the plan.",
  },
};
