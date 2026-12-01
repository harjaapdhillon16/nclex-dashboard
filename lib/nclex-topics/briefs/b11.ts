import type { Brief } from "../index";

export const BRIEFS_11: Record<string, Brief> = {
  "M08-A-037": {
    summary: "Triage is sorting patients by urgency of need so the sickest, most salvageable patients are treated first. The NCLEX tests priority setting using ABCs and acuity rather than arrival order.",
    key: [
      "Prioritize by life threat: airway, breathing, circulation, then disability and exposure.",
      "Emergent (red): immediate life threat such as airway obstruction, shock, or active seizure.",
      "Urgent (yellow): serious but stable for a short time, such as an open fracture without hemorrhage.",
      "Non-urgent (green): minor injuries or stable chronic complaints that can wait.",
      "Triage is dynamic: reassess patients repeatedly because conditions change.",
      "Unstable or new-onset findings outrank stable chronic or expected findings."
    ],
    assess: [
      "Airway patency, work of breathing, and oxygen saturation first",
      "Circulation: pulse, blood pressure, capillary refill, skin color, active bleeding",
      "Level of consciousness and sudden change in mental status",
      "Pain level and onset of symptoms (acute vs chronic)",
      "Vital sign trends and risk factors such as age, pregnancy, or anticoagulant use"
    ],
    care: [
      "Treat life threats first: open airway, control bleeding, support breathing and circulation.",
      "Assign an acuity level using the facility triage tool (for example ESI 1-5).",
      "Send emergent patients directly to a treatment bed; do not make them wait for registration.",
      "Reassess waiting patients at set intervals and upgrade acuity for any deterioration.",
      "Document the triage category, time, and findings clearly.",
      "Keep unstable patients ahead of stable ones regardless of arrival time."
    ],
    teach: [
      "Explain to waiting patients that order of care is based on severity, not arrival time.",
      "Instruct waiting patients to report any worsening symptoms immediately.",
      "Provide clear estimates of wait time and keep families informed."
    ],
    redFlags: [
      "Airway compromise, stridor, or unresponsiveness -> immediate emergency intervention",
      "Chest pain with diaphoresis or ST changes -> ECG within 10 minutes and notify provider",
      "Signs of shock (hypotension, tachycardia, cool clammy skin) -> start IV access and fluids per order",
      "Waiting patient develops new confusion or worsening pain -> re-triage immediately"
    ],
    priority: "Treat the patient with the greatest immediate life threat (airway, breathing, circulation) first, not the first to arrive."
  },
  "M08-A-038": {
    summary: "Mass casualty management is the coordinated response to an event that overwhelms normal resources. The nurse must apply disaster triage and the incident command system to do the greatest good for the greatest number.",
    key: [
      "Goal is the greatest good for the greatest number of survivors.",
      "Incident Command System (ICS) provides a clear chain of command and defined roles.",
      "Disaster triage tags: red (immediate), yellow (delayed), green (minor), black (deceased or expectant).",
      "START triage sorts adults using respirations, perfusion, and mental status.",
      "Hospital disaster plans are activated by the facility; nurses follow the assigned role.",
      "Decontamination must occur before treatment in chemical, biological, or radiation incidents."
    ],
    assess: [
      "Respiratory rate, radial pulse or capillary refill, and ability to follow commands in each victim",
      "Mechanism of injury and number of victims arriving",
      "Presence of contamination (chemical, biological, radiological) requiring isolation",
      "Resource availability: beds, staff, blood, ventilators, supplies"
    ],
    care: [
      "Report to the command center and take the assigned role; do not self-deploy.",
      "Triage quickly: red tags are treated first, black tags are not resuscitated when resources are limited.",
      "Use personal protective equipment and decontaminate victims when exposure is suspected.",
      "Move green-tag walking wounded to a separate area and reassess them regularly.",
      "Discharge or transfer stable inpatients to open capacity if directed.",
      "Maintain accurate patient tracking and documentation for every victim."
    ],
    teach: [
      "Provide clear, calm information and instructions to victims and families.",
      "Teach staff the roles and communication chain before drills.",
      "Teach community members to follow evacuation and shelter instructions."
    ],
    redFlags: [
      "Unknown powder or chemical exposure -> isolate and decontaminate before entering treatment area",
      "Victim in the delayed category deteriorates -> re-tag as immediate",
      "Staff or resource shortage -> report to incident command promptly",
      "Rumors or unclear instructions -> clarify through the chain of command"
    ],
    priority: "Follow the incident command structure and triage so that salvageable victims with life threats are treated first."
  },
  "M08-A-039": {
    summary: "Patient assignment is matching each patient to the right caregiver based on their scope of practice, competence, and patient acuity. The NCLEX tests what the RN can delegate and what must stay with the RN.",
    key: [
      "RN keeps assessment, planning, evaluation, teaching, and care of unstable or complex patients.",
      "LPN/LVN may care for stable patients with predictable outcomes and give most oral and IV-push-excluded medications per state rules.",
      "UAP/NA may perform routine tasks: hygiene, ambulation, vital signs, I&O on stable patients.",
      "Match assignments to skills, patient needs, and continuity of care.",
      "The delegator remains accountable for the outcome of delegated tasks.",
      "Do not assign a nurse to both infectious patients and immunocompromised patients."
    ],
    assess: [
      "Patient acuity, stability, and complexity of care needs",
      "Staff competence, experience, license, and current workload",
      "Infection status of each patient and potential cross-contamination",
      "Nurse floated from another unit and orientation needs"
    ],
    care: [
      "Assign unstable patients and those needing assessment or teaching to the RN.",
      "Give stable chronic patients with predictable care to LPN/LVN or UAP as appropriate.",
      "Keep staff who care for infectious patients from caring for high-risk or immunocompromised patients.",
      "Provide clear instructions: task, time frame, expected outcome, and when to report back.",
      "Supervise and follow up on delegated tasks; evaluate the outcome.",
      "Avoid assigning a nurse who has been exposed to a patient with a communicable disease to pregnant or at-risk patients when possible."
    ],
    teach: [
      "Explain delegation expectations and reporting parameters to UAP.",
      "Clarify who to call for questions or changes in condition.",
      "Orient float staff to unit routines and emergency equipment."
    ],
    redFlags: [
      "UAP reports a patient change in condition -> RN assesses the patient promptly",
      "Task requires assessment or clinical judgment -> do not delegate it",
      "Staff member lacks competence for a skill -> reassign and provide training",
      "Unsafe staffing -> escalate to the charge nurse or nurse manager"
    ],
    priority: "Assign unstable patients and tasks requiring assessment or judgment to the RN, and delegate only routine tasks for stable patients."
  },
  "M08-A-040": {
    summary: "Interprofessional collaboration is teamwork among health professionals to meet patient goals. It improves safety and outcomes, and the NCLEX tests communication, referral, and role knowledge.",
    key: [
      "Team members include RN, provider, pharmacist, physical and occupational therapists, dietitian, social worker, and case manager.",
      "SBAR (Situation, Background, Assessment, Recommendation) structures clear communication.",
      "Shared decision making puts the patient and family at the center of the team.",
      "Handoff communication must be complete, accurate, and include pending issues.",
      "Each discipline contributes its own scope; the nurse coordinates and advocates.",
      "Respectful conflict resolution preserves team function and patient safety."
    ],
    assess: [
      "Patient needs that call for referral: nutrition, mobility, discharge planning, spiritual care",
      "Gaps or conflicts in communication among team members",
      "Patient and family goals and preferences",
      "Barriers such as language, health literacy, or lack of resources"
    ],
    care: [
      "Use SBAR when calling a provider and state the specific request.",
      "Request referrals to the dietitian, social worker, therapists, or case manager as needs arise.",
      "Participate in interdisciplinary rounds and share patient goals.",
      "Give a complete handoff report including recent changes and pending tests.",
      "Advocate for the patient when team recommendations conflict with the patient's wishes.",
      "Follow the chain of command if concerns about safety are not resolved."
    ],
    teach: [
      "Explain each team member's role to the patient and family.",
      "Encourage the patient to ask questions and share goals with the team.",
      "Teach new staff how to use standardized communication tools."
    ],
    redFlags: [
      "Provider does not respond to a critical change -> escalate through the chain of command",
      "Unsafe order or error observed -> clarify before acting and report per policy",
      "Incomplete handoff -> clarify immediately before assuming care",
      "Patient safety concern ignored -> file an incident report and notify the manager"
    ],
    priority: "Communicate clearly with SBAR and use the chain of command whenever patient safety is at risk."
  },
  "M09-A-001": {
    summary: "Primary healthcare is essential, community-based care that is accessible, affordable, and focused on prevention and health promotion. It is the first level of contact between people and the health system.",
    key: [
      "Emphasizes accessibility, community participation, intersectoral cooperation, and appropriate technology.",
      "Focuses on prevention and health promotion as well as basic treatment.",
      "Delivered at the first point of contact: clinics, schools, community centers, health departments.",
      "Addresses social determinants of health such as income, housing, education, and food.",
      "Aims for equity so that vulnerable populations receive care."
    ],
    assess: [
      "Community resources, access barriers, and underserved groups",
      "Social determinants affecting health: poverty, housing, transport, education",
      "Health literacy and cultural beliefs of the population",
      "Utilization of preventive services such as immunizations and screening"
    ],
    care: [
      "Provide care that is culturally sensitive and accessible to the community.",
      "Promote preventive services: immunizations, screenings, and health education.",
      "Collaborate with community partners and other sectors to address root causes.",
      "Involve community members in planning and evaluating services.",
      "Refer to secondary or tertiary care when needs exceed the primary level."
    ],
    teach: [
      "Teach healthy behaviors such as nutrition, physical activity, and tobacco avoidance.",
      "Explain how and when to access the health system and use local resources.",
      "Teach self-care skills so families can manage common conditions."
    ],
    redFlags: [
      "Patient with severe or worsening symptoms in a clinic -> refer for emergency care",
      "Outbreak signs in the community -> report to the local health department",
      "Patient unable to access needed care -> connect with social services"
    ],
    priority: "Primary healthcare focuses on accessible, community-based prevention and health promotion for everyone."
  },
  "M09-A-002": {
    summary: "Primary prevention stops disease or injury before it occurs. It targets healthy people and is a heavily tested concept in community health.",
    key: [
      "Occurs before disease develops; goal is to prevent onset.",
      "Includes immunizations, health education, seat belts, helmets, handwashing, and nutrition counseling.",
      "Health promotion (general) and specific protection (targeted) are both primary prevention.",
      "Fluoridation of water and sunscreen use are classic examples.",
      "Environmental and policy changes (smoke-free laws) are also primary prevention."
    ],
    assess: [
      "Immunization status and risk factors for disease or injury",
      "Lifestyle behaviors such as smoking, diet, activity, and alcohol use",
      "Home, school, and workplace hazards",
      "Knowledge gaps about prevention"
    ],
    care: [
      "Administer immunizations according to the recommended schedule.",
      "Provide health education on nutrition, exercise, safe sex, and injury prevention.",
      "Promote use of seat belts, helmets, car seats, and smoke detectors.",
      "Encourage smoking cessation and moderate alcohol use.",
      "Advocate for policies that reduce hazards in the community."
    ],
    teach: [
      "Teach handwashing and safe food handling.",
      "Teach safe sleep for infants and childproofing the home.",
      "Teach the importance of recommended vaccines and well-visit schedules."
    ],
    redFlags: [
      "Patient has symptoms of disease -> this is no longer primary prevention; evaluate and screen",
      "Unvaccinated person exposed to a vaccine-preventable disease -> notify provider for post-exposure options",
      "Identified hazard in the home or workplace -> report and correct promptly"
    ],
    priority: "Primary prevention acts before disease occurs, such as vaccines, education, and safety measures."
  },
  "M09-A-003": {
    summary: "Secondary prevention detects disease early through screening so that treatment can start before complications develop. It targets people who may already have the disease without symptoms.",
    key: [
      "Early detection and prompt treatment of disease that is already present.",
      "Examples: mammography, Pap test, colonoscopy, blood pressure and glucose screening, TB skin testing.",
      "Aims to limit severity and prevent progression or spread.",
      "Screening tests identify risk; diagnostic tests confirm disease.",
      "Contact tracing and treatment of identified cases is secondary prevention."
    ],
    assess: [
      "Age, family history, and risk factors that determine screening intervals",
      "Previous screening dates and results",
      "Barriers to screening: cost, fear, access, cultural beliefs",
      "Early symptoms that may have been overlooked"
    ],
    care: [
      "Offer screenings per current guidelines for the patient's age and risk.",
      "Arrange follow-up testing and referral for abnormal results.",
      "Perform health assessments to find early signs of illness.",
      "Reduce barriers by providing mobile or low-cost screening.",
      "Ensure treatment is started promptly after a positive finding."
    ],
    teach: [
      "Teach monthly breast and testicular self-awareness and when to report changes.",
      "Explain screening schedules and why they matter even without symptoms.",
      "Teach that a positive screening is not a diagnosis and requires follow-up."
    ],
    redFlags: [
      "Abnormal screening result -> ensure prompt diagnostic follow-up",
      "Patient lost to follow-up after a positive test -> contact and reschedule",
      "New lump, blood in stool, or unexplained weight loss -> refer for evaluation promptly"
    ],
    priority: "Secondary prevention is screening and early diagnosis to catch disease before symptoms or complications."
  },
  "M09-A-004": {
    summary: "Tertiary prevention limits disability and promotes rehabilitation after a disease or injury is established. It aims to restore the highest possible level of function.",
    key: [
      "Applied after disease or injury has occurred and is established.",
      "Includes rehabilitation, physical therapy, cardiac rehab, and support groups.",
      "Goal is to prevent complications, reduce disability, and maximize function.",
      "Chronic disease management (diabetes foot care, stroke rehab) is tertiary prevention.",
      "Focuses on quality of life and adaptation to chronic illness."
    ],
    assess: [
      "Functional status and remaining abilities",
      "Adherence to the treatment plan and self-management skills",
      "Complication risks specific to the condition",
      "Caregiver support and home resources"
    ],
    care: [
      "Refer to rehabilitation services such as physical, occupational, and speech therapy.",
      "Teach self-management of the chronic condition.",
      "Monitor for and prevent complications (pressure injuries, contractures, infections).",
      "Connect patient and family to support groups and community resources.",
      "Set realistic goals with the patient to maximize independence."
    ],
    teach: [
      "Teach adaptive techniques and use of assistive devices.",
      "Teach medication adherence and warning signs of complications.",
      "Encourage participation in rehab and support groups."
    ],
    redFlags: [
      "Signs of complication (wound infection, new weakness, skin breakdown) -> notify provider promptly",
      "Patient nonadherent due to cost or access -> refer to social work",
      "Caregiver exhaustion -> arrange respite and support services"
    ],
    priority: "Tertiary prevention is rehabilitation and complication prevention after disease is established."
  },
  "M09-A-005": {
    summary: "Epidemiology is the study of how disease and health conditions are distributed and what determines them in populations. Nurses use it to track outbreaks and plan prevention.",
    key: [
      "Studies distribution (who, where, when) and determinants (why) of disease.",
      "Epidemiologic triangle: agent, host, and environment.",
      "Chain of infection: agent, reservoir, portal of exit, transmission, portal of entry, susceptible host.",
      "Endemic: usual level in an area; epidemic: above expected; pandemic: worldwide spread.",
      "Descriptive studies describe patterns; analytic studies test causes."
    ],
    assess: [
      "Case clustering by time, place, and person",
      "Exposure history, travel, and contacts",
      "Risk factors in the host and environment",
      "Reporting requirements for notifiable diseases"
    ],
    care: [
      "Report reportable diseases to the local or state health department.",
      "Interview cases and trace contacts to find the source.",
      "Break the chain of infection with hygiene, isolation, and vaccination.",
      "Use data to identify high-risk groups and target interventions.",
      "Collaborate with public health to monitor and evaluate outcomes."
    ],
    teach: [
      "Teach hand hygiene, food safety, and vaccination.",
      "Explain why isolation or quarantine may be needed.",
      "Inform the community about outbreak status and precautions."
    ],
    redFlags: [
      "Cluster of similar illness in a short time -> notify infection control and public health",
      "Unusual disease pattern or suspected bioterrorism -> report immediately",
      "Exposed contact develops symptoms -> isolate and evaluate"
    ],
    priority: "Break the chain of infection at its weakest link and report notifiable diseases to public health."
  },
  "M09-A-006": {
    summary: "Incidence is the number of new cases in a period; prevalence is the total number of existing cases at a point in time. The NCLEX tests the distinction and basic calculations.",
    key: [
      "Incidence = new cases during a time period / population at risk.",
      "Prevalence = all existing cases (new plus old) / total population at a given time.",
      "Incidence measures risk of getting disease; prevalence measures the burden of disease.",
      "Chronic diseases with long survival have high prevalence even if incidence is low.",
      "Example: 20 new cases among 1,000 at-risk people in a year = incidence of 20 per 1,000 (2%).",
      "Mortality rate is deaths per population; morbidity is rate of illness."
    ],
    assess: [
      "Number of new vs existing cases in the stated period",
      "Size of the population at risk",
      "Time frame stated in the question (period vs point in time)"
    ],
    care: [
      "Identify whether the question asks about new cases (incidence) or all cases (prevalence).",
      "Use data to plan resources for screening and treatment.",
      "Monitor trends to detect outbreaks and evaluate programs.",
      "Report accurate data to public health agencies."
    ],
    teach: [
      "Explain to communities what rising incidence means for risk.",
      "Teach prevention measures that reduce incidence.",
      "Educate peers on using rates rather than raw numbers to compare groups."
    ],
    redFlags: [
      "Sudden rise in incidence -> possible outbreak; notify infection control and public health",
      "Rate calculated with the wrong denominator -> recheck data before reporting"
    ],
    priority: "Incidence counts new cases over time; prevalence counts all existing cases at one time."
  },
  "M09-A-007": {
    summary: "Disease surveillance is the ongoing systematic collection, analysis, and sharing of health data to detect and control disease. Nurses support it through accurate reporting.",
    key: [
      "Continuous monitoring of disease occurrence to guide public health action.",
      "Passive surveillance relies on providers reporting; active surveillance seeks out cases.",
      "Notifiable diseases must be reported to the health department (varies by state).",
      "Data are used to detect outbreaks, track trends, and evaluate interventions.",
      "Sentinel surveillance uses selected sites to monitor key conditions."
    ],
    assess: [
      "Reportable condition criteria and reporting deadlines",
      "Unusual increase in cases or symptoms in the facility or community",
      "Laboratory confirmation and exposure history",
      "Contact information for case follow-up"
    ],
    care: [
      "Report reportable diseases promptly to the health department.",
      "Document cases accurately, including onset, exposures, and treatment.",
      "Assist with contact tracing and notification.",
      "Follow isolation and infection control measures until cleared.",
      "Share summary data with the team to guide prevention efforts."
    ],
    teach: [
      "Explain to patients why reporting is required and that confidentiality is protected.",
      "Teach contacts about symptoms to watch for and when to seek care.",
      "Teach prevention to reduce spread."
    ],
    redFlags: [
      "Suspected outbreak or unusual cluster -> notify infection control and public health at once",
      "Delay in reporting a notifiable disease -> report immediately; delays harm the community",
      "Possible bioterrorism agent -> follow emergency reporting and isolation procedures"
    ],
    priority: "Report notifiable diseases promptly and accurately so public health can act early."
  },
  "M09-A-008": {
    summary: "Communicable disease control uses strategies to prevent the spread of infectious illness in the community. Nurses apply the chain of infection, isolation, and vaccination.",
    key: [
      "Break the chain: eliminate the agent or reservoir, block transmission, protect the host.",
      "Standard precautions apply to all patients; add transmission-based precautions as needed.",
      "Airborne: N95 and negative-pressure room (TB, measles, varicella); droplet: surgical mask (influenza, pertussis, meningococcal).",
      "Contact precautions: gown and gloves (MRSA, C. difficile uses soap and water hand hygiene).",
      "Quarantine separates exposed people; isolation separates infected people.",
      "Herd immunity protects those who cannot be vaccinated."
    ],
    assess: [
      "Symptoms, onset, and exposure history",
      "Immunization status and travel history",
      "Mode of transmission of the suspected organism",
      "Contacts who may be exposed or at high risk"
    ],
    care: [
      "Use the correct precautions for the suspected route of transmission.",
      "Perform hand hygiene before and after every patient contact.",
      "Place patients in appropriate rooms and limit visitors per policy.",
      "Report reportable diseases and assist with contact tracing.",
      "Administer vaccines or prophylaxis to exposed contacts as ordered.",
      "Educate on respiratory etiquette and staying home when ill."
    ],
    teach: [
      "Teach handwashing for at least 20 seconds with soap and water.",
      "Teach cough etiquette and safe disposal of tissues.",
      "Teach the importance of completing the full course of antibiotics."
    ],
    redFlags: [
      "Patient with fever and rash or productive cough of unknown cause -> isolate per likely route until evaluated",
      "Exposed immunocompromised or pregnant contact -> notify provider for prophylaxis",
      "Cluster of similar illness -> notify infection control immediately"
    ],
    priority: "Identify the mode of transmission and apply the matching precautions to break the chain of infection."
  },
  "M09-A-009": {
    summary: "Immunization programs deliver vaccines on a recommended schedule to build individual and community immunity. The nurse must know schedules, contraindications, and reporting.",
    key: [
      "Programs follow the CDC recommended schedule for children, adolescents, and adults.",
      "Herd immunity requires high community coverage to protect the unvaccinated.",
      "Vaccine Information Statements (VIS) must be given before vaccination.",
      "Adverse events are reported to VAERS; vaccines must be documented by lot number and site.",
      "Live attenuated vaccines (MMR, varicella) are contraindicated in pregnancy and severe immunocompromise.",
      "Vaccines must be stored within the manufacturer's temperature range (cold chain)."
    ],
    assess: [
      "Immunization history and records",
      "Contraindications: severe allergic reaction to a prior dose or component, moderate to severe acute illness",
      "Pregnancy, immunosuppression, or recent blood product administration",
      "Parent or patient concerns and beliefs about vaccines"
    ],
    care: [
      "Review history and screen for contraindications and precautions before each dose.",
      "Provide the VIS and obtain consent according to policy.",
      "Give the vaccine by the correct route and site with the proper needle length.",
      "Observe the patient for at least 15 minutes after vaccination for allergic reaction.",
      "Document vaccine, lot number, site, date, and report adverse events.",
      "Have epinephrine available for anaphylaxis."
    ],
    teach: [
      "Explain mild expected effects: soreness, low-grade fever, fussiness.",
      "Teach when to return for the next dose and keep a personal record.",
      "Address myths about vaccine safety with accurate information."
    ],
    redFlags: [
      "Hives, wheezing, or swelling after vaccine -> give epinephrine and call emergency services",
      "High fever or seizure after vaccination -> notify provider immediately",
      "Vaccine stored outside recommended temperature -> do not administer; report"
    ],
    priority: "Screen for contraindications, give the VIS, and keep the patient for observation to watch for anaphylaxis."
  },
  "M09-A-010": {
    summary: "Vaccination exposes the body to a weakened, killed, or partial antigen to stimulate protective immunity. The NCLEX tests types, safe administration, and contraindications.",
    key: [
      "Active immunity comes from vaccines or infection; passive immunity from antibodies (immune globulin, maternal).",
      "Live attenuated: MMR, varicella, intranasal influenza, rotavirus; avoid in pregnancy and severe immunosuppression.",
      "Inactivated, toxoid, and mRNA vaccines cannot cause the disease they prevent.",
      "Common contraindication: severe allergic reaction to a previous dose or vaccine component.",
      "Mild illness with low-grade fever is generally not a reason to delay vaccination.",
      "Pregnant women should receive recommended Tdap and influenza (inactivated) vaccines."
    ],
    assess: [
      "Previous vaccine reactions and allergies",
      "Pregnancy status and immune status",
      "Current illness and fever level",
      "Date of the last vaccine and timing relative to blood products"
    ],
    care: [
      "Verify the right vaccine, dose, route, site, and patient.",
      "Use intramuscular route for most vaccines (deltoid for adults, anterolateral thigh for infants).",
      "Give subcutaneously for MMR and varicella as per product guidance.",
      "Observe for 15 minutes and keep epinephrine available.",
      "Document and provide an updated immunization record."
    ],
    teach: [
      "Explain expected local soreness and mild fever and how to treat with an antipyretic as directed.",
      "Teach about avoiding pregnancy for the recommended period after live vaccines.",
      "Encourage keeping the immunization record up to date."
    ],
    redFlags: [
      "Anaphylaxis signs (hives, stridor, hypotension) -> epinephrine IM and call emergency response",
      "Fever above 40 C (104 F) or inconsolable crying more than 3 hours -> notify provider",
      "Severely immunocompromised patient due for a live vaccine -> hold and contact provider"
    ],
    priority: "Always screen for prior severe allergy and immunosuppression, and keep epinephrine ready for anaphylaxis."
  },
  "M09-A-011": {
    summary: "Health promotion encourages behaviors and environments that improve well-being and prevent disease. It is a core nursing role in the community and in every setting.",
    key: [
      "Focuses on increasing wellness, not only avoiding illness.",
      "Healthy People goals guide national priorities for prevention.",
      "Pender's Health Promotion Model emphasizes individual characteristics and behavior-specific beliefs.",
      "Stages of change: precontemplation, contemplation, preparation, action, maintenance.",
      "Motivational interviewing supports patients in choosing change themselves.",
      "Addresses nutrition, activity, sleep, stress, tobacco, alcohol, and safety."
    ],
    assess: [
      "Current health behaviors and readiness to change",
      "Risk factors and family history",
      "Support system, resources, and barriers",
      "Patient's own health goals and values"
    ],
    care: [
      "Assess readiness to change and match interventions to the stage.",
      "Set realistic goals together with the patient.",
      "Provide resources such as exercise programs and cessation support.",
      "Use positive reinforcement and follow up on progress.",
      "Refer to community programs and nutritionists as needed."
    ],
    teach: [
      "Teach benefits of regular physical activity and balanced nutrition.",
      "Teach stress management and sleep hygiene.",
      "Teach safe practices: seat belts, sun protection, safe sex."
    ],
    redFlags: [
      "Patient expresses hopelessness or self-harm -> assess safety and notify provider",
      "New alarming symptoms during activity (chest pain, dyspnea) -> stop and seek evaluation",
      "Evidence of abuse or neglect -> report per mandatory reporting laws"
    ],
    priority: "Match health promotion teaching to the patient's readiness to change and set goals together."
  },
  "M09-A-012": {
    summary: "Health education is the planned teaching of individuals and groups to help them make informed health decisions. Nurses must assess readiness and use effective methods.",
    key: [
      "Teaching process: assess, diagnose learning need, plan, implement, evaluate.",
      "Assess readiness, literacy level, language, culture, and barriers first.",
      "Use plain language and teach-back to confirm understanding.",
      "Domains of learning: cognitive (knowing), affective (feeling), psychomotor (doing).",
      "Teach in small steps, starting with what the patient most needs to know.",
      "Adult learners prefer relevant, problem-centered teaching."
    ],
    assess: [
      "Patient's readiness, motivation, and current knowledge",
      "Reading level, language, vision, hearing, and cognitive status",
      "Cultural or religious beliefs that affect learning",
      "Pain, anxiety, or fatigue that interfere with learning"
    ],
    care: [
      "Assess readiness and remove barriers before teaching.",
      "Use interpreters and translated materials when needed.",
      "Use demonstration and return demonstration for psychomotor skills.",
      "Confirm understanding with teach-back and ask the patient to explain in their own words.",
      "Document teaching, patient response, and any need for reinforcement."
    ],
    teach: [
      "Provide written materials at about a 5th to 6th grade reading level.",
      "Reinforce key points and provide follow-up contact information.",
      "Include family or caregivers when appropriate with the patient's permission."
    ],
    redFlags: [
      "Patient cannot repeat the key safety steps -> reteach with simpler methods",
      "Patient is in pain or anxious -> manage before teaching",
      "Signs of low health literacy such as hiding that they cannot read -> use pictures and teach-back"
    ],
    priority: "Assess readiness first, then teach and confirm understanding with teach-back or return demonstration."
  },
  "M09-A-013": {
    summary: "Maternal and child health programs aim to improve health outcomes for pregnant women, infants, and children. Nurses deliver prenatal care, newborn screening, immunizations, and education.",
    key: [
      "Prenatal care reduces maternal and infant morbidity and mortality.",
      "Newborn screening detects metabolic and genetic conditions early (for example PKU, hypothyroidism).",
      "Well-child visits track growth, development, and immunizations.",
      "WIC program provides nutrition support to eligible pregnant women, infants, and children.",
      "Breastfeeding promotion is recommended exclusively for about 6 months.",
      "Safe sleep (back to sleep, firm surface, no loose bedding) reduces SIDS."
    ],
    assess: [
      "Prenatal care access and risk factors (age, chronic disease, substance use)",
      "Infant growth, feeding, and developmental milestones",
      "Home safety and caregiver support",
      "Immunization status and screening completion"
    ],
    care: [
      "Refer pregnant women to early and regular prenatal care.",
      "Ensure newborn screening and hearing screening are completed.",
      "Administer immunizations per schedule and document.",
      "Connect families with WIC, home visiting, and parenting programs.",
      "Screen for postpartum depression and intimate partner violence."
    ],
    teach: [
      "Teach prenatal nutrition, folic acid, and avoidance of alcohol and tobacco.",
      "Teach safe sleep, car seat use, and breastfeeding techniques.",
      "Teach warning signs of illness in infants and when to call the provider."
    ],
    redFlags: [
      "Pregnant woman with severe headache, vision changes, or vaginal bleeding -> emergency evaluation",
      "Infant with fever under 3 months or poor feeding -> urgent provider evaluation",
      "Signs of child abuse or neglect -> report per mandatory reporting laws"
    ],
    priority: "Early prenatal care, screenings, immunizations, and safe sleep are the key maternal and child health priorities."
  },
  "M09-A-014": {
    summary: "Family planning helps people decide whether and when to have children through contraception and education. The nurse provides unbiased, client-centered counseling.",
    key: [
      "Methods include hormonal (pill, patch, ring, injection, implant), IUD, barrier, sterilization, and fertility awareness.",
      "Condoms are the only method that also protect against most STIs.",
      "Long-acting reversible contraception (IUD, implant) has the lowest failure rate among reversible methods.",
      "Estrogen-containing methods are contraindicated with history of clots, stroke, or smoking over age 35.",
      "Emergency contraception works best when taken as soon as possible after unprotected sex.",
      "Counseling respects the patient's values, culture, and autonomy."
    ],
    assess: [
      "Reproductive goals, health history, and medications",
      "Risk factors for clots, hypertension, smoking, and migraine with aura",
      "Knowledge of methods and STI risk",
      "Partner involvement and personal or cultural preferences"
    ],
    care: [
      "Provide nonjudgmental, complete information on all options.",
      "Help the patient choose a method that matches health status and lifestyle.",
      "Teach correct use and what to do if a dose is missed.",
      "Screen for STIs and recommend condoms in addition for protection.",
      "Arrange follow-up for side effects and satisfaction."
    ],
    teach: [
      "Teach to take oral contraceptives at the same time daily and use backup if doses are missed.",
      "Teach warning signs of hormonal methods using ACHES: abdominal pain, chest pain, headache, eye changes, severe leg pain.",
      "Teach IUD string checks and when to return for removal."
    ],
    redFlags: [
      "Severe leg pain, chest pain, or shortness of breath on hormones -> emergency evaluation for clot",
      "Missed period with IUD or positive pregnancy test -> notify provider for ectopic risk",
      "Severe lower abdominal pain or fever with IUD -> evaluate for infection or perforation"
    ],
    priority: "Give nonjudgmental counseling on all methods and teach correct use, including that only condoms protect against STIs."
  },
  "M09-A-015": {
    summary: "School health nursing promotes student health, manages chronic conditions, and supports learning. The school nurse acts as a link among students, families, teachers, and the community.",
    key: [
      "Roles: screening, immunization compliance, chronic disease management, emergency care, and health education.",
      "Common screenings: vision, hearing, scoliosis, and growth.",
      "Individualized health plans and emergency action plans guide care for asthma, diabetes, seizures, and allergies.",
      "Confidentiality of student health information follows FERPA and HIPAA policies.",
      "School nurses report suspected abuse and communicable disease outbreaks."
    ],
    assess: [
      "Vision, hearing, growth, and scoliosis screening results",
      "Immunization status of students",
      "Chronic conditions and medication needs at school",
      "Signs of bullying, abuse, neglect, or substance use"
    ],
    care: [
      "Perform screenings and refer abnormal results to the family and provider.",
      "Maintain emergency medications such as epinephrine and inhalers and follow action plans.",
      "Administer medications per provider orders and parental consent.",
      "Exclude students with contagious illness per policy and report outbreaks.",
      "Collaborate with teachers and families on health plans."
    ],
    teach: [
      "Teach handwashing, nutrition, and safe behavior to students.",
      "Teach staff to recognize emergencies such as anaphylaxis and seizures.",
      "Teach about bullying, substance use, and healthy relationships at developmental level."
    ],
    redFlags: [
      "Student with anaphylaxis -> give epinephrine auto-injector and call emergency services",
      "Signs of abuse or neglect -> make a mandatory report immediately",
      "Student with suicidal statements -> do not leave alone and notify parents and mental health staff"
    ],
    priority: "Follow emergency action plans and report suspected abuse or communicable disease outbreaks right away."
  },
  "M09-A-016": {
    summary: "Occupational health nursing protects workers from job-related illness and injury and promotes workplace wellness. It focuses on hazard recognition and prevention.",
    key: [
      "OSHA sets and enforces workplace safety standards.",
      "Hierarchy of controls: eliminate hazard, substitute, engineering controls, administrative controls, then PPE.",
      "Common hazards: chemical, biological, physical (noise, radiation), ergonomic, and psychosocial.",
      "Workers' compensation covers job-related injury and illness.",
      "Safety Data Sheets (SDS) must be available for hazardous chemicals.",
      "Bloodborne pathogen standard requires hepatitis B vaccine to be offered to at-risk workers."
    ],
    assess: [
      "Exposure to hazards: noise, chemicals, repetitive motion, infectious agents",
      "Work-related symptoms that improve away from work",
      "Safety practices and use of PPE",
      "Injury and illness patterns among workers"
    ],
    care: [
      "Perform pre-placement and periodic health surveillance such as audiometry and respiratory testing.",
      "Provide first aid and treat work injuries; document and report per OSHA rules.",
      "Recommend engineering and administrative controls before relying on PPE alone.",
      "Offer vaccinations such as hepatitis B and influenza.",
      "Provide post-exposure management for needlestick injuries."
    ],
    teach: [
      "Teach correct use of PPE and proper lifting and ergonomics.",
      "Teach hazard communication and how to read SDS.",
      "Teach stress management and wellness programs."
    ],
    redFlags: [
      "Needlestick or splash exposure -> wash area, report immediately, and begin post-exposure follow-up",
      "Chemical exposure to eyes or skin -> flush with water for at least 15 minutes and seek care",
      "Cluster of similar illness among workers -> investigate and report the hazard"
    ],
    priority: "Eliminate or control hazards at the source first; PPE is the last line of protection."
  },
  "M09-A-017": {
    summary: "Environmental health examines how air, water, food, housing, and waste affect health. Nurses identify hazards, teach prevention, and advocate for safer communities.",
    key: [
      "Key areas: air quality, water safety, sanitation, food safety, vector control, and hazardous waste.",
      "Lead exposure from old paint and pipes harms children's neurodevelopment.",
      "Carbon monoxide is odorless; detectors are required for fuel-burning appliances.",
      "Climate and heat events increase risk for older adults and chronically ill people.",
      "Vulnerable groups (children, elderly, low-income) have higher exposure and risk.",
      "Safe water and sanitation prevent diarrheal and infectious disease."
    ],
    assess: [
      "Home and community hazards: lead paint, mold, pests, unsafe water",
      "Exposure history and symptoms related to location",
      "Access to clean water, heating, and cooling",
      "Occupation or hobbies with chemical exposure"
    ],
    care: [
      "Identify hazards and refer to appropriate environmental or housing agencies.",
      "Screen children at risk for lead and refer elevated results.",
      "Report outbreaks linked to water or food to the health department.",
      "Promote safe food handling, waste disposal, and pest control.",
      "Advocate for policies that reduce pollution and unsafe housing."
    ],
    teach: [
      "Teach install and testing of carbon monoxide and smoke detectors.",
      "Teach safe handling and storage of household chemicals.",
      "Teach heat safety and hydration during heat waves."
    ],
    redFlags: [
      "Headache, dizziness, and nausea in several household members -> suspect carbon monoxide; evacuate and call emergency services",
      "Child with elevated blood lead level -> notify provider and health department",
      "Contaminated water source suspected -> advise not to drink and report"
    ],
    priority: "Identify and remove environmental hazards, especially for vulnerable groups like children and older adults."
  },
  "M09-A-018": {
    summary: "Community assessment is the systematic collection and analysis of data to identify a community's health needs and strengths. It is the first step of the nursing process at the population level.",
    key: [
      "Components: people, location, social system (education, government, health, economy, communication, transportation).",
      "Data sources: windshield survey, census data, vital statistics, key informant interviews, and focus groups.",
      "Primary data are collected directly; secondary data come from existing records.",
      "Assess strengths and assets as well as needs.",
      "Findings lead to community diagnoses, planning, intervention, and evaluation."
    ],
    assess: [
      "Demographics, population size, age, and income",
      "Health status data: morbidity, mortality, and leading causes of death",
      "Resources such as clinics, schools, transportation, and housing",
      "Community perceptions, beliefs, and priorities"
    ],
    care: [
      "Collect data using windshield surveys, interviews, and existing databases.",
      "Analyze data to identify priority health problems.",
      "Involve community leaders and members in setting priorities.",
      "Develop a community diagnosis and a plan with measurable objectives.",
      "Evaluate outcomes and adjust the plan."
    ],
    teach: [
      "Share assessment findings with community stakeholders in understandable language.",
      "Teach community groups how to use data to advocate for services.",
      "Teach volunteers how to take part in health programs."
    ],
    redFlags: [
      "Data show a sudden rise in disease or injury -> notify public health",
      "Marginalized groups missing from the assessment -> seek their input to avoid bias",
      "Unsafe conditions found during windshield survey -> report to the proper authority"
    ],
    priority: "Start with a comprehensive community assessment, including the community's own input, before planning interventions."
  },
  "M09-A-019": {
    summary: "Home healthcare delivers skilled nursing and therapy to patients in their homes. The home health nurse assesses the home environment, teaches self-care, and coordinates services.",
    key: [
      "Patients must meet criteria: homebound status and need for skilled care for payer coverage.",
      "Plan of care is ordered by a provider and reviewed periodically.",
      "Nurse is a guest in the home; patient and family remain in control.",
      "Safety of both patient and nurse is assessed, including home hazards and infection control.",
      "Care coordination involves therapists, aides, social workers, and equipment suppliers.",
      "Documentation supports reimbursement and continuity."
    ],
    assess: [
      "Patient condition, wounds, medication management, and understanding of regimen",
      "Home safety: fall hazards, lighting, equipment function, smoke detectors",
      "Caregiver ability and strain",
      "Nutrition, hydration, and access to food and transportation"
    ],
    care: [
      "Perform a thorough assessment at each visit and compare with the plan of care.",
      "Perform skilled tasks such as wound care, injections, and IV therapy with safe technique.",
      "Teach patient and caregiver to manage care and use equipment correctly.",
      "Reconcile medications and set up systems like pill organizers.",
      "Coordinate referrals and report changes to the provider.",
      "Practice personal safety and infection control in the home."
    ],
    teach: [
      "Teach warning signs and when to call the nurse or provider.",
      "Teach medication schedule and safe storage.",
      "Teach safe disposal of sharps and medical waste."
    ],
    redFlags: [
      "Patient has acute change (chest pain, confusion, severe dyspnea) -> call emergency services",
      "Unsafe home or suspected abuse or neglect -> report and arrange protective services",
      "Nurse feels personally unsafe -> leave and notify the agency"
    ],
    priority: "Assess the home and caregiver ability, teach self-care, and report changes in condition promptly."
  },
  "M09-A-020": {
    summary: "Hospice care provides comfort-focused, interdisciplinary care for patients with a terminal illness and a prognosis of about 6 months or less. The goal is quality of life, not cure.",
    key: [
      "Eligibility: terminal diagnosis with prognosis of 6 months or less if disease follows its usual course.",
      "Patient chooses comfort care and forgoes curative treatment.",
      "Care team includes nurse, physician, social worker, chaplain, aide, and volunteers.",
      "Care is provided in the home, facility, or inpatient hospice unit.",
      "Family support and bereavement follow-up continue after death.",
      "Patient wishes and advance directives guide the plan."
    ],
    assess: [
      "Pain, dyspnea, nausea, anxiety, and other symptoms",
      "Patient and family goals, spiritual and cultural needs",
      "Signs of approaching death: decreased intake, mottling, changes in breathing",
      "Caregiver coping and need for respite"
    ],
    care: [
      "Manage pain proactively with scheduled opioids and bowel regimen.",
      "Treat dyspnea, nausea, and anxiety with appropriate medication and nonpharmacologic comfort measures.",
      "Provide mouth care, skin care, and positioning for comfort.",
      "Support the family with presence, information, and respite.",
      "Respect advance directives, DNR orders, and cultural or spiritual rituals."
    ],
    meds: [
      "Opioids (morphine) for pain and dyspnea: titrate to comfort and give a bowel regimen; do not withhold for fear of respiratory depression.",
      "Anticholinergics (glycopyrrolate, scopolamine) can reduce terminal secretions.",
      "Anxiolytics and antiemetics as ordered for symptom relief."
    ],
    teach: [
      "Explain expected signs of dying so families are not alarmed.",
      "Teach caregivers how to give comfort medications and when to call hospice.",
      "Explain that comfort care continues and that patient will not be abandoned."
    ],
    redFlags: [
      "Uncontrolled pain or distress -> contact hospice team for urgent medication adjustment",
      "Family unsure what to do at time of death -> call the hospice nurse rather than emergency services if DNR in place",
      "Caregiver exhaustion -> arrange respite care"
    ],
    priority: "Treat symptoms aggressively to keep the dying patient comfortable and honor the patient's wishes."
  },
  "M09-A-021": {
    summary: "Palliative care relieves suffering and improves quality of life for patients with serious illness at any stage. Unlike hospice, it can be given alongside curative treatment.",
    key: [
      "Appropriate from diagnosis of a serious illness, not only at end of life.",
      "Can be provided with curative or life-prolonging treatment.",
      "Addresses physical, emotional, social, and spiritual needs.",
      "Uses an interdisciplinary team and focuses on patient goals.",
      "Hospice is palliative care for the last months of life; palliative care is broader.",
      "Good communication about goals of care is central."
    ],
    assess: [
      "Symptom burden: pain, fatigue, nausea, dyspnea, anxiety, depression",
      "Patient understanding of illness and goals of care",
      "Spiritual distress and family dynamics",
      "Functional decline and caregiver needs"
    ],
    care: [
      "Assess and treat symptoms using validated pain and symptom scales.",
      "Facilitate goals-of-care discussions and ensure advance directives are documented.",
      "Use opioids and adjuvant medications safely for pain control.",
      "Provide emotional and spiritual support or refer to chaplain and social work.",
      "Coordinate care across settings and support caregivers."
    ],
    meds: [
      "Opioids for moderate to severe pain: start with a bowel regimen to prevent constipation.",
      "Monitor sedation and respiratory rate when starting or increasing opioids.",
      "Antiemetics and anxiolytics as ordered; reassess effectiveness."
    ],
    teach: [
      "Explain that palliative care is not giving up and can start early.",
      "Teach symptom management and when to call the team.",
      "Encourage completing advance directives and naming a health care proxy."
    ],
    redFlags: [
      "Uncontrolled pain or severe dyspnea -> notify the provider for prompt adjustment",
      "Patient expresses wish to die or hopelessness -> assess for depression and safety",
      "Family conflict about care goals -> arrange a care conference"
    ],
    priority: "Palliative care treats symptoms and supports quality of life at any stage and can run alongside curative care."
  },
  "M09-A-022": {
    summary: "Disaster preparedness is planning, training, and drills so the community and facility can respond effectively. Nurses take part in planning, triage, and recovery.",
    key: [
      "Phases: mitigation, preparedness, response, recovery.",
      "Types: natural, technological, and human-caused (including terrorism).",
      "Levels of prevention apply: primary (planning, drills), secondary (triage, treatment), tertiary (recovery, rehabilitation).",
      "Incident Command System provides a structure for coordination.",
      "Nurses should know the facility disaster plan, their role, and evacuation routes.",
      "Vulnerable groups (older adults, disabled, children) need special plans."
    ],
    assess: [
      "Community hazards and vulnerable populations",
      "Resources: shelters, supplies, communication, and staff",
      "Readiness of facility plans and staff training",
      "Personal and family preparedness"
    ],
    care: [
      "Participate in drills and keep skills such as triage and decontamination current.",
      "Know and follow the incident command chain and assigned role.",
      "Maintain emergency supplies and medications, and test communication systems.",
      "Plan evacuation for those who need help such as non-ambulatory patients.",
      "Support recovery: mental health, rehabilitation, and surveillance for illness."
    ],
    teach: [
      "Teach families to prepare an emergency kit and a family communication plan.",
      "Teach community members evacuation routes and shelter locations.",
      "Teach basic first aid and CPR."
    ],
    redFlags: [
      "Disaster declared -> report as assigned and follow command structure",
      "Evacuation required -> move those closest to danger first and account for all patients",
      "Survivors with acute stress reaction -> provide psychological first aid and monitor"
    ],
    priority: "Know the disaster plan and your role, and practice through drills before an event happens."
  },
  "M09-A-023": {
    summary: "Public health emergencies include outbreaks, pandemics, bioterrorism, and chemical or radiation events. Nurses help detect, report, protect, and treat during these events.",
    key: [
      "Emergencies require rapid detection, reporting, isolation, and mass prophylaxis or vaccination.",
      "Category A bioterrorism agents include anthrax, smallpox, plague, botulism, tularemia, and viral hemorrhagic fevers.",
      "Quarantine separates exposed healthy people; isolation separates the sick.",
      "Strategic National Stockpile supplies medications and equipment in emergencies.",
      "Risk communication must be timely, clear, and honest.",
      "Standard precautions plus the correct transmission-based precautions apply."
    ],
    assess: [
      "Unusual clusters of illness or unexplained deaths",
      "Exposure history and onset timeline",
      "Symptoms suggestive of agents (fever with rash, respiratory failure, neurologic signs)",
      "Capacity and resources of the facility"
    ],
    care: [
      "Notify infection control and the health department immediately on suspicion.",
      "Apply isolation and PPE appropriate for the agent.",
      "Decontaminate patients exposed to chemical or radiological agents before treatment.",
      "Administer prophylaxis or vaccines per public health directives.",
      "Support contact tracing, documentation, and public communication."
    ],
    teach: [
      "Teach the public about symptoms, precautions, and where to seek care.",
      "Explain quarantine or isolation purpose and duration.",
      "Teach hand hygiene and respiratory etiquette."
    ],
    redFlags: [
      "Cluster of patients with similar severe symptoms -> alert infection control and public health at once",
      "Vesicular rash progression suggesting smallpox -> airborne and contact isolation and notify authorities",
      "Unknown substance exposure -> decontaminate before treatment to protect staff"
    ],
    priority: "Recognize unusual illness clusters, isolate appropriately, and report immediately to public health."
  },
  "M09-A-024": {
    summary: "Tuberculosis control focuses on finding and treating cases, preventing spread, and supporting adherence to long therapy. It is an airborne disease and a frequent NCLEX topic.",
    key: [
      "Spread by airborne droplet nuclei from active pulmonary TB; latent TB is not contagious.",
      "Airborne precautions: negative-pressure room and N95 respirator for staff; surgical mask on patient during transport.",
      "Directly observed therapy (DOT) improves adherence and is used to prevent resistance.",
      "Multi-drug regimen for active TB lasts at least 6 months; latent TB treated with fewer drugs.",
      "Positive skin test indicates exposure, not active disease; chest x-ray and sputum confirm.",
      "Reportable disease: notify health department and trace contacts."
    ],
    assess: [
      "Cough more than 3 weeks, hemoptysis, night sweats, weight loss, fever, fatigue",
      "Exposure history, homelessness, HIV, or immunosuppression",
      "Skin test induration size and interferon-gamma release assay results",
      "Adherence barriers: cost, side effects, housing"
    ],
    care: [
      "Place suspected active TB patients in an airborne isolation room immediately.",
      "Collect early morning sputum samples for acid-fast bacilli (AFB) smear and culture.",
      "Administer medications and monitor for adverse effects, especially hepatotoxicity.",
      "Report to the health department and assist with contact investigation.",
      "Promote DOT and connect the patient to supportive services."
    ],
    labs: [
      "Mantoux skin test read at 48 to 72 hours: induration of 5 mm or more is positive in high-risk people (HIV, close contact); 10 mm or more in many others; 15 mm in low risk.",
      "Sputum AFB smear and culture confirm active TB; collect early morning specimens.",
      "Liver function tests monitored during therapy (AST, ALT)."
    ],
    meds: [
      "Isoniazid: hepatotoxicity and peripheral neuropathy; give pyridoxine (vitamin B6); avoid alcohol.",
      "Rifampin: turns urine, sweat, and tears orange; reduces effectiveness of oral contraceptives.",
      "Pyrazinamide and ethambutol: monitor uric acid; ethambutol can cause optic neuritis so report vision changes."
    ],
    teach: [
      "Teach to complete the full course even when feeling better to prevent resistance.",
      "Teach to cover mouth when coughing and dispose of tissues properly.",
      "Teach to avoid alcohol and report jaundice, dark urine, or vision changes."
    ],
    redFlags: [
      "Hemoptysis or severe dyspnea -> notify provider and prepare for emergency care",
      "Jaundice, dark urine, or severe nausea on therapy -> hold medications and report for liver injury",
      "Missed doses or nonadherence -> contact health department for DOT to prevent drug resistance"
    ],
    priority: "Use airborne precautions and ensure the full multi-drug regimen is completed, ideally with directly observed therapy."
  },
  "M09-A-025": {
    summary: "HIV prevention reduces transmission through education, testing, safer behaviors, and medications. Nurses counsel without judgment and promote testing and treatment.",
    key: [
      "HIV spreads through blood, semen, vaginal fluids, and breast milk, and from mother to child.",
      "Not spread by casual contact, sharing dishes, or hugging.",
      "Condoms, PrEP (pre-exposure prophylaxis), and PEP (post-exposure prophylaxis within 72 hours) are prevention tools.",
      "Treatment as prevention: sustained undetectable viral load means HIV is not sexually transmitted.",
      "Needle exchange programs reduce transmission among people who inject drugs.",
      "Pregnant women with HIV take antiretrovirals to prevent perinatal transmission."
    ],
    assess: [
      "Risk behaviors: unprotected sex, shared needles, multiple partners",
      "Testing history and last test date",
      "Knowledge of prevention methods and barriers",
      "Occupational exposure events"
    ],
    care: [
      "Offer routine, voluntary HIV testing with consent and confidentiality.",
      "Provide counseling on safer sex, condom use, and not sharing needles.",
      "Refer eligible high-risk patients for PrEP.",
      "Start PEP as soon as possible, within 72 hours, after a significant exposure.",
      "Link newly diagnosed patients to care and partner notification services."
    ],
    labs: [
      "HIV antigen/antibody test is the usual initial screen; confirmatory testing follows a positive.",
      "CD4 count typical adult range about 500 to 1,500 cells/mm3; below 200 defines AIDS.",
      "Viral load measures HIV RNA; goal is undetectable on treatment."
    ],
    meds: [
      "PrEP and antiretrovirals require strict adherence; missed doses risk resistance.",
      "Monitor kidney function and bone density with some PrEP regimens.",
      "PEP must start within 72 hours and is taken for 28 days."
    ],
    teach: [
      "Teach correct condom use every time and avoiding sharing needles.",
      "Teach importance of adherence to prevention and treatment medicines.",
      "Teach the meaning of undetectable viral load and the need for continued monitoring."
    ],
    redFlags: [
      "Needlestick or high-risk exposure -> wash, report immediately, and start PEP within 72 hours",
      "Acute fever, rash, and sore throat after exposure -> test for acute HIV infection",
      "Patient with new HIV diagnosis expressing hopelessness -> assess safety and provide support"
    ],
    priority: "Offer confidential testing and counseling, and start PEP within 72 hours of a significant exposure."
  },
  "M09-A-026": {
    summary: "STI prevention reduces the spread of infections such as chlamydia, gonorrhea, syphilis, and HPV through education, screening, and treatment. Nurses counsel without judgment and report disease as required.",
    key: [
      "Condoms reduce risk but do not eliminate all STI transmission.",
      "Many STIs are asymptomatic, so screening is essential.",
      "Treat partners to prevent reinfection; expedited partner therapy may be used.",
      "HPV vaccine prevents cervical and other cancers; recommended in early adolescence.",
      "Chlamydia, gonorrhea, and syphilis are reportable.",
      "Untreated STIs can cause pelvic inflammatory disease, infertility, and neonatal infection."
    ],
    assess: [
      "Sexual history, number of partners, condom use, and prior STIs",
      "Symptoms: discharge, dysuria, genital lesions, pelvic pain",
      "Pregnancy status",
      "Screening and vaccination history"
    ],
    care: [
      "Take a nonjudgmental sexual history and offer screening based on risk and age.",
      "Treat per provider orders and ensure partners are treated.",
      "Report reportable infections to the health department.",
      "Counsel to abstain from sex until treatment is complete.",
      "Recommend HPV and hepatitis B vaccination."
    ],
    labs: [
      "Nucleic acid amplification test (NAAT) for chlamydia and gonorrhea on urine or swab.",
      "Syphilis screening uses RPR or VDRL followed by confirmatory treponemal test.",
      "Annual chlamydia and gonorrhea screening is recommended for sexually active women under 25."
    ],
    meds: [
      "Complete the full prescribed antibiotic course; recheck for treatment failure when indicated.",
      "Ceftriaxone for gonorrhea and doxycycline for chlamydia are common current regimens.",
      "Penicillin G is the treatment for syphilis; ask about penicillin allergy."
    ],
    teach: [
      "Teach consistent and correct condom use and limiting partners.",
      "Teach that partners must be evaluated and treated.",
      "Teach to avoid sex until treatment is completed and symptoms resolve."
    ],
    redFlags: [
      "Severe pelvic pain, fever, and vaginal discharge -> suspect pelvic inflammatory disease; urgent evaluation",
      "Pregnant woman with positive syphilis test -> treat promptly to prevent congenital syphilis",
      "Swollen painful testicle -> urgent evaluation to rule out torsion or epididymitis"
    ],
    priority: "Screen at-risk patients, treat partners, and counsel on condoms, because many STIs have no symptoms."
  },
  "M09-A-027": {
    summary: "Screening programs detect disease in people without symptoms so treatment can begin earlier. Nurses promote guideline-based screening and ensure follow-up of abnormal results.",
    key: [
      "Screening is secondary prevention; it identifies risk, while diagnostic tests confirm disease.",
      "Guidelines depend on age, sex, and risk factors (US Preventive Services Task Force and ACS).",
      "Common screenings: mammography, Pap/HPV, colorectal, blood pressure, lipids, glucose, lung cancer CT for high-risk smokers.",
      "A good screening test is sensitive, specific, safe, and affordable.",
      "Newborn screening includes PKU, hypothyroidism, and hearing."
    ],
    assess: [
      "Age, sex, family history, and risk behaviors",
      "Screening history and overdue tests",
      "Barriers: cost, fear, lack of access, cultural beliefs",
      "Understanding of screening purpose"
    ],
    care: [
      "Determine which screenings are due and offer them per current guidelines.",
      "Reduce barriers by arranging low-cost or mobile screening options.",
      "Ensure abnormal results receive prompt diagnostic follow-up.",
      "Document results and send reminders for repeat screening.",
      "Provide emotional support while waiting for results."
    ],
    labs: [
      "Fasting blood glucose normal below 100 mg/dL; 100 to 125 is impaired; 126 or more is diabetes range on repeat (typical adult values).",
      "Blood pressure normal below 120/80 mmHg; 130/80 or more is hypertension range (adult).",
      "Total cholesterol desirable below 200 mg/dL; LDL optimal below 100 mg/dL (typical adult ranges)."
    ],
    teach: [
      "Teach that a normal screen is reassuring but follow the recommended schedule.",
      "Teach that an abnormal screen needs further testing, not a diagnosis.",
      "Teach monthly self-exams awareness and when to report changes."
    ],
    redFlags: [
      "Abnormal screening result with no follow-up -> contact patient and arrange diagnostics",
      "New symptoms between screenings (lump, bleeding, unexplained weight loss) -> prompt evaluation",
      "Patient avoiding screening due to fear -> address concerns and offer support"
    ],
    priority: "Offer guideline-based screening and make sure every abnormal result gets timely follow-up."
  },
  "M09-A-028": {
    summary: "Health literacy is a person's ability to find, understand, and use health information. Low literacy is common and linked with poor outcomes, so nurses must teach in plain language.",
    key: [
      "Affects medication use, following instructions, and navigating the system.",
      "Low literacy occurs in all groups, including educated people under stress.",
      "Patients often hide poor literacy; clues include missed forms, not reading labels, or saying they forgot their glasses.",
      "Use plain language, short sentences, and avoid medical jargon.",
      "Teach-back is the key method to confirm understanding.",
      "Written materials should be at about a 5th to 6th grade reading level."
    ],
    assess: [
      "Patient's ability to read and explain instructions in own words",
      "Clues: asks others to fill forms, inconsistent medication use",
      "Language, vision, hearing, and cognitive status",
      "Cultural background and prior health experiences"
    ],
    care: [
      "Use plain language and limit teaching to two or three key points at a time.",
      "Use pictures, models, and demonstration along with words.",
      "Ask open-ended questions and use teach-back to check understanding.",
      "Provide interpreters and translated materials for limited English proficiency.",
      "Create a shame-free environment and invite questions."
    ],
    teach: [
      "Avoid asking Do you understand? since patients often say yes; ask them to explain.",
      "Give large-print, simple written instructions with pictures.",
      "Review medication labels and schedules step by step."
    ],
    redFlags: [
      "Patient cannot explain how to take a high-risk medication -> reteach and involve caregiver",
      "Patient signs consent without understanding -> clarify and notify provider",
      "Family member used as interpreter for sensitive topics -> use a qualified medical interpreter"
    ],
    priority: "Use plain language and teach-back to confirm that the patient can explain the instructions."
  },
  "M09-A-029": {
    summary: "Community nutrition promotes healthy eating and food security at the population level. Nurses connect people with food programs and teach practical dietary guidance.",
    key: [
      "Food insecurity increases risk for obesity, diabetes, and malnutrition.",
      "Programs: WIC (pregnant women, infants, children), SNAP, school meal programs, and meals for older adults.",
      "Dietary Guidelines for Americans promote fruits, vegetables, whole grains, lean protein, and limited sodium and added sugar.",
      "Exclusive breastfeeding is recommended for about the first 6 months.",
      "Cultural food practices must be respected when planning dietary advice."
    ],
    assess: [
      "Food access, income, and food insecurity",
      "Dietary patterns, weight trends, and growth in children",
      "Cultural and religious food practices",
      "Cooking skills, storage, and transportation to food sources"
    ],
    care: [
      "Screen for food insecurity and refer to WIC, SNAP, or food pantries.",
      "Provide culturally appropriate nutrition counseling.",
      "Promote breastfeeding support and healthy school meals.",
      "Partner with community groups for gardens, markets, and cooking classes.",
      "Monitor growth and nutrition status of high-risk groups."
    ],
    teach: [
      "Teach label reading, portion sizes, and low-cost healthy choices.",
      "Teach safe food storage and preparation to prevent foodborne illness.",
      "Teach infant feeding, iron-rich foods, and avoiding honey before 12 months."
    ],
    redFlags: [
      "Child failing to thrive or showing signs of malnutrition -> refer promptly and assess for neglect",
      "Older adult with unintentional weight loss -> evaluate for illness, depression, or food access",
      "Family unable to afford food -> connect to emergency assistance"
    ],
    priority: "Screen for food insecurity and link people with food assistance programs while giving culturally appropriate guidance."
  },
  "M09-A-030": {
    summary: "Population health focuses on improving health outcomes for whole groups by addressing determinants of health and health equity. Nurses use data to target prevention and reduce disparities.",
    key: [
      "Targets groups defined by place, condition, or risk rather than single patients.",
      "Social determinants of health: income, education, housing, environment, access to care.",
      "Health disparities are differences in outcomes among groups and call for equity-focused action.",
      "Interventions include policy, community programs, and system changes.",
      "The aggregate (group) is the client in community health nursing.",
      "Outcomes are measured by rates and trends such as incidence, mortality, and vaccination coverage."
    ],
    assess: [
      "Population data: demographics, disease burden, and risk behaviors",
      "Social determinants and barriers to care",
      "Disparities between groups",
      "Existing programs and gaps in services"
    ],
    care: [
      "Use data to identify high-risk groups and prioritize needs.",
      "Plan interventions at individual, community, and policy levels.",
      "Collaborate with community organizations and government partners.",
      "Advocate for resources and policy that improve equity.",
      "Evaluate programs using measurable outcomes and adjust."
    ],
    teach: [
      "Teach community groups about risk factors and available services.",
      "Provide culturally tailored information to underserved populations.",
      "Teach community leaders how to use data in planning."
    ],
    redFlags: [
      "Rising rates in a vulnerable group -> alert public health and target resources",
      "Program not reaching those in need -> reassess barriers and adapt",
      "Evidence of discrimination in service delivery -> report and advocate for change"
    ],
    priority: "Use population data and social determinants to target interventions that reduce disparities in the whole group."
  },
  "M10-A-001": {
    summary: "Basic nutrition covers the six classes of nutrients that support growth, energy, and body function. The NCLEX tests nutrient roles, sources, and the basics of balanced intake.",
    key: [
      "Six nutrient classes: carbohydrates, proteins, fats, vitamins, minerals, and water.",
      "Energy per gram: carbohydrate 4 kcal, protein 4 kcal, fat 9 kcal, alcohol 7 kcal.",
      "MyPlate guides balanced intake: fruits, vegetables, grains, protein, and dairy.",
      "Macronutrients are needed in large amounts; micronutrients in small amounts.",
      "Nutrient needs change with age, pregnancy, illness, and activity."
    ],
    assess: [
      "Diet history, 24-hour recall, and food preferences or restrictions",
      "Weight, height, BMI, and weight change",
      "Physical signs: hair, skin, nails, mucous membranes, muscle mass",
      "Labs such as albumin, prealbumin, and hemoglobin"
    ],
    care: [
      "Perform a nutritional screen on admission and reassess as condition changes.",
      "Encourage balanced meals that meet the patient's needs and preferences.",
      "Collaborate with the dietitian for high-risk patients.",
      "Provide assistance with feeding and oral care as needed.",
      "Monitor intake, weight, and lab values over time."
    ],
    labs: [
      "Albumin 3.5-5.0 g/dL (typical adult range); low in chronic malnutrition or inflammation.",
      "Prealbumin 15-36 mg/dL (typical adult range); reflects recent nutritional status (short half-life).",
      "Hemoglobin about 12-16 g/dL women, 14-18 g/dL men (typical adult range); low may signal iron or B12 deficiency."
    ],
    teach: [
      "Teach a balanced diet with a variety of foods from all groups.",
      "Teach to limit sodium, added sugars, and saturated fat.",
      "Teach reading nutrition labels and healthy portion sizes."
    ],
    redFlags: [
      "Rapid unintended weight loss -> evaluate for illness and notify provider",
      "Signs of severe malnutrition (edema, muscle wasting, poor wound healing) -> dietitian and provider referral",
      "Patient unable to swallow safely -> hold oral intake and request swallow evaluation"
    ],
    priority: "Screen nutritional status early and give a balanced diet matched to the patient's needs."
  },
  "M10-A-002": {
    summary: "Carbohydrates are the body's main energy source, supplying 4 kcal per gram. The NCLEX tests types, sources, and diet management in diabetes.",
    key: [
      "Simple sugars (glucose, fructose, lactose) vs complex carbohydrates (starch, fiber).",
      "Recommended about 45 to 65 percent of daily calories from carbohydrates.",
      "Glucose is the primary fuel for the brain and red blood cells.",
      "Fiber is a nondigestible carbohydrate that aids bowel function and lowers cholesterol.",
      "Whole grains, fruits, vegetables, and legumes are preferred sources.",
      "In diabetes, total carbohydrate amount and timing matter."
    ],
    assess: [
      "Typical carbohydrate intake and portion sizes",
      "Blood glucose pattern and A1C in diabetes",
      "Signs of excessive intake: weight gain, elevated triglycerides",
      "Signs of lactose intolerance: bloating and diarrhea after dairy"
    ],
    care: [
      "Encourage complex carbohydrates and fiber over refined sugars.",
      "Coordinate carbohydrate counting with insulin timing in diabetes.",
      "Provide fast-acting carbohydrate (15 g) for hypoglycemia, then recheck in 15 minutes.",
      "Monitor blood glucose in patients on parenteral nutrition or tube feeds.",
      "Collaborate with the dietitian for individualized plans."
    ],
    labs: [
      "Fasting blood glucose 70-99 mg/dL (typical adult range); below 70 is hypoglycemia.",
      "Hemoglobin A1C below 5.7 percent normal; 6.5 percent or more suggests diabetes."
    ],
    teach: [
      "Teach to choose whole grains and limit sugary drinks and sweets.",
      "Teach reading labels for total carbohydrate and fiber.",
      "Teach people with diabetes to treat low blood sugar with 15 g fast carbohydrate (4 oz juice)."
    ],
    redFlags: [
      "Blood glucose below 70 mg/dL with symptoms -> give 15 g fast-acting carbohydrate and recheck",
      "Unresponsive patient with hypoglycemia -> give IV dextrose or IM glucagon and call for help",
      "Persistently high glucose with fruity breath and confusion -> suspect DKA; notify provider"
    ],
    priority: "Prefer complex carbohydrates with fiber, and treat hypoglycemia promptly with 15 g of fast-acting carbohydrate."
  },
  "M10-A-003": {
    summary: "Proteins supply amino acids for tissue growth, repair, enzymes, and immune function at 4 kcal per gram. The NCLEX tests protein sources, needs in illness, and restrictions in kidney or liver disease.",
    key: [
      "Complete proteins (meat, fish, eggs, dairy, soy) contain all essential amino acids.",
      "Incomplete proteins (most plants) can be combined to supply all essential amino acids.",
      "Recommended about 10 to 35 percent of daily calories; adult RDA about 0.8 g/kg/day.",
      "Needs increase with burns, wounds, infection, pregnancy, and growth.",
      "Positive nitrogen balance occurs in growth and healing; negative in starvation and severe illness.",
      "Restricted in some kidney disease and in hepatic encephalopathy per provider."
    ],
    assess: [
      "Dietary protein intake and food preferences",
      "Signs of deficiency: edema, muscle wasting, poor wound healing, thin hair",
      "Albumin and prealbumin levels",
      "Kidney and liver function when restrictions may be needed"
    ],
    care: [
      "Increase high-quality protein for wound healing, burns, and pressure injuries.",
      "Offer protein supplements or small frequent meals when appetite is poor.",
      "Restrict protein as ordered in advanced kidney disease and hepatic encephalopathy.",
      "Monitor albumin, prealbumin, BUN, and creatinine.",
      "Refer to dietitian for individualized goals."
    ],
    labs: [
      "Albumin 3.5-5.0 g/dL (typical adult range); low in malnutrition, liver disease, nephrotic syndrome.",
      "Prealbumin 15-36 mg/dL (typical adult range); sensitive to recent nutrition.",
      "BUN 10-20 mg/dL (typical adult range); rises with high protein intake or kidney impairment."
    ],
    teach: [
      "Teach to include lean meats, fish, eggs, dairy, legumes, and nuts.",
      "Teach vegetarians to combine plant proteins to get all essential amino acids.",
      "Teach patients on protein restriction to follow limits strictly."
    ],
    redFlags: [
      "Increasing confusion in a patient with cirrhosis after high protein meal -> suspect hepatic encephalopathy; notify provider",
      "Generalized edema with very low albumin -> notify provider",
      "Non-healing wound with poor intake -> request dietitian consult"
    ],
    priority: "Increase protein for healing, but restrict it as ordered in kidney failure and hepatic encephalopathy."
  },
  "M10-A-004": {
    summary: "Fats (lipids) are the most concentrated energy source at 9 kcal per gram and carry fat-soluble vitamins. The NCLEX tests healthy fat types and fat restriction in heart, gallbladder, and pancreatic disease.",
    key: [
      "Unsaturated fats (olive oil, nuts, fish) are heart-healthy; saturated and trans fats raise LDL.",
      "Recommended about 20 to 35 percent of daily calories from fat; saturated fat under 10 percent.",
      "Essential fatty acids (omega-3 and omega-6) must come from diet.",
      "Fats carry vitamins A, D, E, and K and provide insulation and organ protection.",
      "Trans fats should be avoided.",
      "Fat malabsorption causes steatorrhea and fat-soluble vitamin deficiency."
    ],
    assess: [
      "Dietary intake of saturated and trans fats",
      "Lipid panel and weight",
      "Steatorrhea (greasy, foul stools) or right upper quadrant pain after fatty meals",
      "Signs of fat-soluble vitamin deficiency: night blindness, easy bruising"
    ],
    care: [
      "Encourage replacing saturated fats with unsaturated fats.",
      "Provide low-fat diet in gallbladder disease, pancreatitis, and malabsorption as ordered.",
      "Monitor lipid values and weight.",
      "Give pancreatic enzymes with meals when prescribed.",
      "Collaborate with dietitian on heart-healthy diet plans."
    ],
    labs: [
      "Total cholesterol desirable below 200 mg/dL (typical adult range).",
      "LDL optimal below 100 mg/dL; HDL above 40 mg/dL men and above 50 mg/dL women is desirable.",
      "Triglycerides below 150 mg/dL (typical adult range)."
    ],
    teach: [
      "Teach to bake, broil, or grill instead of frying.",
      "Teach to read labels for saturated and trans fat.",
      "Teach to eat fatty fish, nuts, and olive oil in moderation."
    ],
    redFlags: [
      "Severe epigastric pain radiating to back after fatty meal -> suspect pancreatitis or gallbladder disease; notify provider",
      "Chest pain in a patient with high cholesterol -> treat as possible acute coronary syndrome",
      "Fatty stools with weight loss -> evaluate for malabsorption"
    ],
    priority: "Replace saturated and trans fats with unsaturated fats, and restrict fat as ordered in gallbladder and pancreatic disease."
  },
  "M10-A-005": {
    summary: "Vitamins are organic micronutrients needed in small amounts for metabolism and cell function. The NCLEX tests deficiency signs, sources, and toxicity, especially fat-soluble vitamins.",
    key: [
      "Fat-soluble vitamins (A, D, E, K) are stored and can reach toxic levels.",
      "Water-soluble vitamins (B-complex, C) are excreted in urine, with lower toxicity risk.",
      "Vitamin K supports clotting; vitamin D supports calcium absorption and bone health.",
      "Folic acid before and during early pregnancy prevents neural tube defects.",
      "Vitamin B12 deficiency causes pernicious anemia and neurologic damage; needs injections without intrinsic factor.",
      "Vitamin C aids collagen formation and iron absorption."
    ],
    assess: [
      "Diet history, alcohol use, malabsorption, and restricted diets (vegan)",
      "Vitamin A deficiency: night blindness; D: bone pain and rickets; K: bleeding",
      "B12/folate deficiency: fatigue, glossitis, paresthesias; C deficiency: scurvy with bleeding gums",
      "Signs of toxicity with supplements"
    ],
    care: [
      "Encourage food sources before supplements unless prescribed.",
      "Give B12 injections for pernicious anemia as ordered.",
      "Monitor INR in patients on warfarin who change vitamin K intake.",
      "Supplement folic acid for women planning pregnancy.",
      "Review supplement use for interactions and toxicity risk."
    ],
    labs: [
      "Vitamin B12 about 200-900 pg/mL (typical adult range); low in pernicious anemia and strict vegan diet.",
      "25-hydroxy vitamin D about 30-100 ng/mL (typical adult range); low contributes to osteoporosis.",
      "INR 0.8-1.2 untreated; therapeutic 2.0-3.0 for most warfarin patients (target set by provider)."
    ],
    meds: [
      "Warfarin patients should keep vitamin K intake consistent, not eliminate it.",
      "Phytonadione (vitamin K) reverses warfarin; monitor INR.",
      "Avoid megadoses of fat-soluble vitamins due to toxicity."
    ],
    teach: [
      "Teach food sources: green leafy vegetables (K), citrus (C), fortified dairy (D), meats (B12).",
      "Teach not to exceed recommended doses of vitamin supplements.",
      "Teach pregnant women to take folic acid as prescribed."
    ],
    redFlags: [
      "Unexplained bruising or bleeding on warfarin -> check INR and notify provider",
      "Numbness and tingling with weakness and glossitis -> evaluate for B12 deficiency",
      "Vitamin D or A toxicity symptoms (nausea, confusion, hypercalcemia) -> stop supplements and notify provider"
    ],
    priority: "Remember that fat-soluble vitamins can be toxic and that warfarin patients need steady vitamin K intake."
  },
  "M10-A-006": {
    summary: "Minerals are inorganic micronutrients needed for bones, fluid balance, nerve function, and enzymes. The NCLEX tests calcium, potassium, sodium, iron, and magnesium sources and imbalances.",
    key: [
      "Major minerals: calcium, phosphorus, magnesium, sodium, potassium, chloride.",
      "Trace minerals: iron, zinc, iodine, selenium, fluoride.",
      "Calcium and vitamin D are needed together for bone health.",
      "Iron deficiency causes microcytic anemia; take iron with vitamin C and away from milk.",
      "Iodine deficiency causes goiter; sodium excess raises blood pressure.",
      "Potassium-rich foods include bananas, oranges, potatoes, and tomatoes."
    ],
    assess: [
      "Dietary intake and use of supplements and diuretics",
      "Signs of imbalance: muscle cramps, weakness, arrhythmias, tetany",
      "Fatigue and pallor suggesting iron deficiency",
      "Kidney function affecting potassium and phosphorus"
    ],
    care: [
      "Monitor electrolyte levels and report abnormal values.",
      "Give iron supplements with vitamin C and monitor for constipation.",
      "Encourage calcium and vitamin D intake for bone health.",
      "Provide potassium-rich foods to patients on loop diuretics; restrict them in kidney failure.",
      "Dilute and administer IV potassium slowly; never give IV push."
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); below 3.5 raises arrhythmia risk; above 5.0 risks peaked T waves and arrest.",
      "Sodium 135-145 mEq/L (typical adult range).",
      "Calcium 8.6-10.2 mg/dL (typical adult range); magnesium 1.5-2.5 mg/dL; phosphorus 2.5-4.5 mg/dL."
    ],
    meds: [
      "Oral iron causes dark stools and constipation; liquid iron stains teeth, so use a straw.",
      "IV potassium chloride is a high-alert drug: must be diluted and given by infusion pump, never IV push.",
      "Monitor magnesium sulfate for loss of deep tendon reflexes and respiratory depression; antidote calcium gluconate."
    ],
    teach: [
      "Teach to take iron on an empty stomach with vitamin C if tolerated.",
      "Teach dietary calcium sources: dairy, fortified foods, and leafy greens.",
      "Teach limiting sodium and using iodized salt appropriately."
    ],
    redFlags: [
      "Potassium above 6.0 mEq/L or ECG changes -> notify provider immediately and prepare treatment",
      "Muscle twitching, positive Chvostek sign, or tetany -> suspect low calcium; notify provider",
      "Ventricular arrhythmia with low potassium or magnesium -> notify provider urgently"
    ],
    priority: "Know normal electrolyte ranges and never give IV potassium by push."
  },
  "M10-A-007": {
    summary: "Water balance is the regulation of fluid intake and output to keep body fluids stable. Dehydration and fluid overload are both common NCLEX priorities.",
    key: [
      "Adults need about 2 to 3 liters of fluid daily from drinks and food.",
      "Intake equals output; the kidneys, ADH, and aldosterone regulate balance.",
      "Isotonic, hypotonic, and hypertonic fluid shifts affect cells differently.",
      "Older adults and infants are most vulnerable to dehydration.",
      "Daily weight is the best indicator of fluid status: 1 kg equals about 1 liter of fluid.",
      "Urine output should be at least 30 mL/hour (about 0.5 mL/kg/hr) in adults."
    ],
    assess: [
      "Daily weights, intake and output, and vital signs",
      "Dehydration: dry mucosa, poor skin turgor, tachycardia, concentrated urine, thirst",
      "Overload: edema, crackles, jugular venous distension, weight gain, bounding pulse",
      "Serum sodium, urine specific gravity, BUN and creatinine"
    ],
    care: [
      "Weigh daily at the same time, same scale, same clothing.",
      "Record accurate intake and output.",
      "Encourage oral fluids for dehydration; give IV fluids as ordered.",
      "Restrict fluids and sodium in fluid overload per orders and monitor lung sounds.",
      "Monitor urine output and report below 30 mL/hour."
    ],
    labs: [
      "Sodium 135-145 mEq/L (typical adult range); high in dehydration, low in overload or SIADH.",
      "Urine specific gravity 1.005-1.030 (typical range); high in dehydration, low in overload or diabetes insipidus.",
      "BUN 10-20 mg/dL and creatinine 0.6-1.2 mg/dL (typical adult range); BUN rises with dehydration."
    ],
    teach: [
      "Teach to drink fluids regularly and increase intake during heat, exercise, and illness.",
      "Teach patients on fluid restriction to measure all fluids and use ice chips or hard candy for thirst.",
      "Teach to report rapid weight gain of 2 to 3 lb in 24 hours or 5 lb in a week."
    ],
    redFlags: [
      "Urine output below 30 mL/hour -> notify provider",
      "Crackles, dyspnea, and weight gain -> suspect fluid overload; raise head of bed and notify provider",
      "Confusion, hypotension, and tachycardia in dehydration -> start fluids per order and notify provider"
    ],
    priority: "Daily weight and intake and output are the most reliable measures of fluid balance."
  },
  "M10-A-008": {
    summary: "Calorie requirements are the energy needed to maintain body functions and activity. Nurses estimate needs and adjust for illness, age, and weight goals.",
    key: [
      "Energy values: carbohydrate 4 kcal/g, protein 4 kcal/g, fat 9 kcal/g, alcohol 7 kcal/g.",
      "Example: a meal with 50 g carbohydrate, 20 g protein, and 10 g fat = (50x4)+(20x4)+(10x9) = 200+80+90 = 370 kcal.",
      "Total energy needs = basal metabolic rate plus activity plus thermic effect of food.",
      "Illness, burns, fever, wound healing, and pregnancy increase calorie needs.",
      "About 3,500 kcal equals roughly 1 lb (0.45 kg) of body fat.",
      "Older adults generally need fewer calories but the same nutrients."
    ],
    assess: [
      "Weight, BMI, activity level, and recent weight change",
      "Illness factors: fever, infection, burns, surgery",
      "Dietary intake and appetite",
      "Signs of undernutrition or overnutrition"
    ],
    care: [
      "Calculate or request a calorie estimate from the dietitian for ill patients.",
      "Provide small frequent high-calorie meals or supplements for increased needs.",
      "Reduce calories and encourage activity for weight loss plans.",
      "Weigh the patient regularly and track calorie counts.",
      "Adjust enteral or parenteral nutrition to meet goals."
    ],
    teach: [
      "Teach how to read calories on labels and portion sizes.",
      "Teach a safe weight loss rate of about 1 to 2 lb per week.",
      "Teach to balance calorie intake with physical activity."
    ],
    redFlags: [
      "Unintended weight loss over 5 percent in a month -> notify provider and dietitian",
      "Refeeding of severely malnourished patient -> monitor phosphorus, potassium, and magnesium for refeeding syndrome",
      "Rapid weight gain with edema -> assess for fluid retention, not just calories"
    ],
    priority: "Match calorie intake to individual needs and remember 4-4-9 kcal per gram for carbohydrate, protein, and fat."
  },
  "M10-A-009": {
    summary: "Body mass index (BMI) estimates body fat from height and weight to screen for underweight, overweight, and obesity. The NCLEX may ask for the calculation and category.",
    key: [
      "Metric formula: BMI = weight (kg) / height (m) squared.",
      "Worked example: 70 kg and 1.75 m: 1.75 x 1.75 = 3.0625; 70 / 3.0625 = 22.9 (normal).",
      "US formula: BMI = 703 x weight (lb) / height (in) squared; 180 lb and 70 in: 703 x 180 = 126,540; 70 x 70 = 4,900; 126,540 / 4,900 = 25.8 (overweight).",
      "Categories (adults): below 18.5 underweight; 18.5-24.9 normal; 25-29.9 overweight; 30 or more obese.",
      "BMI does not distinguish muscle from fat and may misclassify athletes and older adults.",
      "Waist circumference adds information about abdominal fat risk."
    ],
    assess: [
      "Accurate height and weight measured without shoes",
      "Waist circumference and body composition",
      "Weight change over time and comorbidities (diabetes, hypertension)",
      "Muscle mass, edema, or ascites that can distort weight"
    ],
    care: [
      "Measure height and weight accurately and calculate BMI correctly.",
      "Convert units carefully: kg = lb / 2.2; m = cm / 100.",
      "Interpret BMI with clinical findings, not alone.",
      "Refer to dietitian for BMI outside normal range with risk factors.",
      "Set realistic, gradual weight goals with the patient."
    ],
    teach: [
      "Teach that BMI is a screening tool, not a diagnosis.",
      "Teach healthy eating and regular physical activity for weight management.",
      "Teach about risks linked to high BMI: diabetes, hypertension, heart disease."
    ],
    redFlags: [
      "BMI below 16 or rapid weight loss -> assess for malnutrition or eating disorder and notify provider",
      "Obesity with sleep apnea or chest pain -> evaluate and refer",
      "Calculation error from mixing units -> recheck before documenting"
    ],
    priority: "Use BMI = kg / m squared and confirm unit conversions before calculating."
  },
  "M10-A-010": {
    summary: "Therapeutic diets are modified diets ordered to treat disease, prepare for tests, or manage symptoms. Nurses must match the diet to the diagnosis and teach the patient.",
    key: [
      "Modifications may change texture, nutrient content, calories, or timing.",
      "Common diets: clear liquid, full liquid, soft, low-sodium, renal, diabetic, cardiac, gluten-free, low-residue, high-fiber.",
      "Diet orders require a provider order; the dietitian individualizes the plan.",
      "Always check allergies, cultural preferences, and swallowing safety.",
      "Diet adherence is influenced by taste, culture, cost, and understanding.",
      "NPO means nothing by mouth, including ice chips unless specified."
    ],
    assess: [
      "Diagnosis and the reason for the diet",
      "Food preferences, allergies, culture, and religion",
      "Chewing and swallowing ability",
      "Lab values related to the condition"
    ],
    care: [
      "Verify the diet order before serving trays and check for correct tray.",
      "Assist patient with meals and monitor intake.",
      "Consult dietitian for complex needs and adjust for preferences.",
      "Monitor lab values and weight related to the diet.",
      "Advance diet as tolerated and as ordered after surgery or illness."
    ],
    teach: [
      "Teach the purpose of the diet and foods to include and avoid.",
      "Teach reading labels and using substitutions that fit the diet.",
      "Provide written materials and involve family who prepare meals."
    ],
    redFlags: [
      "Wrong diet tray delivered (such as regular food to a renal or dysphagia patient) -> remove it and correct immediately",
      "Choking or coughing with meals -> stop feeding and request swallow evaluation",
      "Patient not eating due to diet restrictions -> notify dietitian for alternatives"
    ],
    priority: "Verify the diet order matches the patient's condition and safety needs before serving or teaching."
  },
  "M10-A-011": {
    summary: "A clear liquid diet includes only fluids that are transparent at room temperature and leave minimal residue. It provides hydration and is used short term before procedures or after GI surgery.",
    key: [
      "Allowed: water, clear broth, tea, black coffee, apple juice, gelatin, popsicles without pulp or milk.",
      "Not allowed: milk, orange juice with pulp, cream soups, and red or purple dyes before colonoscopy.",
      "Nutritionally inadequate; should not be used for more than a few days.",
      "Used for bowel preparation, acute GI illness, and early post-operative advancement.",
      "Provides fluids and some electrolytes but very few calories or protein."
    ],
    assess: [
      "Bowel sounds, nausea, vomiting, and abdominal distension",
      "Hydration status and electrolytes",
      "Tolerance of oral fluids",
      "Blood glucose in diabetic patients"
    ],
    care: [
      "Verify order and offer only clear fluids as allowed.",
      "Monitor intake, output, and tolerance of each advancement.",
      "Advance to full liquids or soft diet as ordered when tolerated.",
      "Monitor glucose in diabetics since intake is limited.",
      "Check electrolytes and notify provider if the diet continues for several days."
    ],
    teach: [
      "Teach which fluids are clear and which are not.",
      "Teach to avoid red or purple liquids before colonoscopy.",
      "Explain this diet is temporary and why."
    ],
    redFlags: [
      "Persistent vomiting or abdominal distension -> hold intake and notify provider",
      "Signs of dehydration or electrolyte imbalance -> notify provider for IV fluids",
      "Hypoglycemia in a diabetic on clear liquids -> treat and adjust medication per provider"
    ],
    priority: "Clear liquids are see-through at room temperature, short term only, and not nutritionally complete."
  },
  "M10-A-012": {
    summary: "A full liquid diet includes all clear liquids plus foods that are liquid or liquefy at body temperature. It is a transition between clear liquids and soft foods.",
    key: [
      "Allowed: milk, cream soups, strained soups, ice cream, pudding, custard, yogurt, juices, and nutritional shakes.",
      "Provides more calories and protein than a clear liquid diet but may still lack fiber and some nutrients.",
      "Used after GI surgery, for chewing or swallowing difficulty, and during recovery.",
      "Avoid in lactose intolerance unless lactose-free products are given.",
      "High in sugar and fat, so monitor glucose in diabetics."
    ],
    assess: [
      "Swallowing ability and gag reflex",
      "Bowel function and tolerance of milk products",
      "Allergies and lactose intolerance",
      "Blood glucose and weight"
    ],
    care: [
      "Offer a variety of full liquids at frequent intervals.",
      "Add protein supplements as ordered to increase nutrition.",
      "Check for lactose intolerance symptoms: bloating and diarrhea.",
      "Monitor glucose in diabetics and weight over time.",
      "Advance to soft diet as tolerated and ordered."
    ],
    teach: [
      "Teach which foods are acceptable full liquids.",
      "Teach to sip slowly and sit upright for swallowing safety.",
      "Explain that it is a temporary diet and the plan to advance."
    ],
    redFlags: [
      "Coughing or choking with thin liquids -> stop and request swallow evaluation",
      "Diarrhea or cramping after milk -> suspect lactose intolerance; notify provider",
      "Hyperglycemia in a diabetic on high-sugar liquids -> notify provider"
    ],
    priority: "Full liquids add milk-based and strained foods to clear liquids, but are still temporary and often low in fiber."
  },
  "M10-A-013": {
    summary: "A soft diet includes foods that are easy to chew and digest, with low fiber and mild seasoning. It is used after surgery, for dental problems, and during recovery.",
    key: [
      "Foods are soft, tender, and moist: cooked vegetables, ground or tender meats, eggs, pasta, bananas, cottage cheese.",
      "Avoid raw vegetables, nuts, seeds, tough meat, fried foods, and spicy foods.",
      "Bridge between liquid and regular diets.",
      "Used for chewing difficulty, dental surgery, sore mouth, and GI conditions.",
      "May be mechanical soft (chopped or ground) for those with chewing problems."
    ],
    assess: [
      "Dentition, mouth sores, and chewing ability",
      "Swallowing safety and risk of aspiration",
      "Nausea, appetite, and tolerance of advancement",
      "Nutritional intake and weight"
    ],
    care: [
      "Verify the diet order and provide soft textured foods.",
      "Sit the patient upright during meals and observe for swallowing problems.",
      "Provide mouth care before and after meals.",
      "Monitor intake and advance to regular diet as tolerated.",
      "Consult dietitian if intake is poor."
    ],
    teach: [
      "Teach foods to choose and avoid.",
      "Teach to cook foods until tender and use moist cooking methods.",
      "Teach to eat slowly in small bites."
    ],
    redFlags: [
      "Choking or coughing during meals -> stop and request swallow evaluation",
      "Persistent poor intake and weight loss -> notify dietitian and provider",
      "Worsening abdominal pain or vomiting after advancing diet -> hold and notify provider"
    ],
    priority: "Soft diets focus on easy-to-chew, mild foods, and swallowing safety should be checked first."
  },
  "M10-A-014": {
    summary: "A regular (general) diet has no restrictions and meets nutritional needs of healthy people. It is used for patients without a condition requiring modification.",
    key: [
      "No dietary restrictions in food type or texture.",
      "Based on balanced nutrition from all food groups.",
      "Fits patients who can chew, swallow, and digest normally.",
      "Still consider allergies, preferences, and cultural or religious practices.",
      "Aims to meet recommended calories and nutrients."
    ],
    assess: [
      "Appetite, intake, and ability to eat independently",
      "Allergies, intolerances, and food preferences",
      "Cultural and religious dietary practices",
      "Swallowing safety and dentition"
    ],
    care: [
      "Verify the diet order and check allergies before serving.",
      "Assist with set-up and feeding as needed.",
      "Respect cultural and religious preferences.",
      "Monitor intake and report poor appetite.",
      "Reassess if condition changes and a modified diet is needed."
    ],
    teach: [
      "Teach balanced meals using the MyPlate approach.",
      "Teach to include fruits, vegetables, whole grains, and lean protein.",
      "Teach to limit salt, added sugar, and saturated fat."
    ],
    redFlags: [
      "Food allergy reaction (hives, wheeze, swelling) -> treat as anaphylaxis with epinephrine and call for help",
      "Difficulty swallowing or coughing at meals -> stop and request swallow evaluation",
      "Sudden loss of appetite with weight loss -> notify provider"
    ],
    priority: "Even on a regular diet, check allergies and swallowing safety before serving."
  },
  "M10-A-015": {
    summary: "A low-sodium diet limits sodium to reduce fluid retention and blood pressure. It is a key diet for heart failure, hypertension, kidney disease, and cirrhosis.",
    key: [
      "Typical limit is 2,000 to 2,300 mg sodium daily; stricter limits may be ordered.",
      "Avoid processed foods, canned soups, cured meats, pickles, snack foods, and fast food.",
      "Salt substitutes often contain potassium and are unsafe in kidney disease or with potassium-sparing drugs.",
      "Use herbs, spices, lemon, and vinegar for flavor.",
      "Hidden sodium appears in antacids, medications, and some IV fluids."
    ],
    assess: [
      "Weight, edema, blood pressure, and lung sounds",
      "Dietary sodium intake and label reading ability",
      "Serum sodium and potassium",
      "Medication use such as diuretics and ACE inhibitors"
    ],
    care: [
      "Weigh daily and monitor blood pressure and edema.",
      "Review menu choices and remove high-sodium foods.",
      "Refer to a dietitian for meal planning and label reading.",
      "Monitor electrolytes especially with diuretics.",
      "Reinforce adherence and address cultural food patterns."
    ],
    labs: [
      "Sodium 135-145 mEq/L (typical adult range); diet restriction may be paired with fluid restriction in hyponatremia.",
      "Potassium 3.5-5.0 mEq/L (typical adult range); check before advising salt substitutes."
    ],
    teach: [
      "Teach to read labels and choose foods with under 140 mg sodium per serving (low sodium).",
      "Teach to avoid salt substitutes with potassium unless approved.",
      "Teach to cook from scratch and use herbs and spices instead of salt."
    ],
    redFlags: [
      "Weight gain of 2 to 3 lb in a day or 5 lb in a week in heart failure -> notify provider",
      "Increasing dyspnea, crackles, or edema -> report promptly",
      "Salt substitute use in patient with kidney disease -> stop and notify provider"
    ],
    priority: "Limit processed and salty foods, and warn patients that salt substitutes contain potassium."
  },
  "M10-A-016": {
    summary: "A low-fat diet restricts total and saturated fat to reduce strain on the gallbladder, pancreas, and liver and to lower cardiovascular risk. It is used in cholecystitis, pancreatitis, and malabsorption.",
    key: [
      "Limits fatty meats, fried foods, whole dairy, butter, cream, and rich desserts.",
      "Choose lean meats, skinless poultry, fish, low-fat dairy, fruits, vegetables, and whole grains.",
      "Used in gallbladder disease, chronic pancreatitis, steatorrhea, and for lowering cholesterol.",
      "Fat is a trigger for gallbladder contraction and pain.",
      "Fat-soluble vitamin deficiency may develop with prolonged fat malabsorption."
    ],
    assess: [
      "Pain after meals, nausea, and bloating",
      "Stool characteristics (fatty, foul-smelling)",
      "Weight, nutritional status, and lipid levels",
      "Fat-soluble vitamin deficiency signs"
    ],
    care: [
      "Provide low-fat meals and monitor tolerance.",
      "Give pancreatic enzymes with meals when prescribed.",
      "Monitor weight, intake, and stool pattern.",
      "Consult dietitian for balanced meal planning.",
      "Supplement fat-soluble vitamins if ordered."
    ],
    teach: [
      "Teach to bake, broil, steam, or grill instead of frying.",
      "Teach to read labels for fat content and trim visible fat.",
      "Teach to eat small frequent meals to reduce discomfort."
    ],
    redFlags: [
      "Severe upper abdominal pain radiating to the back -> notify provider; possible pancreatitis",
      "Jaundice with right upper quadrant pain and fever -> urgent evaluation for biliary obstruction",
      "Significant unintended weight loss -> notify provider and dietitian"
    ],
    priority: "Avoid fried and fatty foods, and teach cooking methods that reduce fat."
  },
  "M10-A-017": {
    summary: "A high-protein diet increases protein intake to support healing, growth, and recovery from illness. It is used for burns, wounds, surgery, infection, and malnutrition.",
    key: [
      "Needs rise in burns, pressure injuries, surgery, cancer, and infection.",
      "Sources: lean meats, fish, eggs, dairy, legumes, nuts, and protein supplements.",
      "Adequate calories (carbohydrate and fat) are needed so protein is used for healing, not energy.",
      "Restricted in advanced kidney disease and hepatic encephalopathy.",
      "Supports positive nitrogen balance."
    ],
    assess: [
      "Albumin and prealbumin levels",
      "Wound healing and muscle mass",
      "Kidney and liver function before increasing protein",
      "Appetite and intake"
    ],
    care: [
      "Offer protein at every meal and snack, and supplements between meals.",
      "Ensure adequate fluids and calories with increased protein.",
      "Monitor wound healing, labs, and weight.",
      "Check kidney and liver status before raising protein.",
      "Consult dietitian for target goals."
    ],
    labs: [
      "Albumin 3.5-5.0 g/dL (typical adult range); low indicates poor chronic nutrition.",
      "Prealbumin 15-36 mg/dL (typical adult range); tracks recent nutritional intake.",
      "BUN 10-20 mg/dL; elevated with high protein intake or reduced kidney function."
    ],
    teach: [
      "Teach to include protein foods with every meal.",
      "Teach to choose lean sources and add eggs, milk powder, or nut butters.",
      "Teach to drink enough fluids while on a high-protein diet."
    ],
    redFlags: [
      "Increasing confusion in a patient with liver disease -> hold protein loading and notify provider",
      "Rising BUN or creatinine -> notify provider as protein may need adjustment",
      "Wound not healing despite diet -> request dietitian and provider evaluation"
    ],
    priority: "Increase protein to promote healing, but check kidney and liver function first."
  },
  "M10-A-018": {
    summary: "A renal diet limits protein, sodium, potassium, phosphorus, and fluid as kidney function declines. It reduces waste buildup and electrolyte complications in kidney disease.",
    key: [
      "Restrictions depend on stage and dialysis status; protein is often restricted before dialysis and increased on dialysis.",
      "Limit potassium (bananas, oranges, potatoes, tomatoes), phosphorus (dairy, nuts, cola), and sodium.",
      "Fluid restriction may be based on urine output.",
      "Calories must stay adequate (carbohydrate and fat) to prevent protein breakdown.",
      "Phosphate binders are taken with meals."
    ],
    assess: [
      "Daily weight, edema, blood pressure, and urine output",
      "Potassium, phosphorus, calcium, BUN, and creatinine",
      "ECG changes with hyperkalemia",
      "Dietary adherence and understanding"
    ],
    care: [
      "Weigh daily and measure intake and output.",
      "Provide diet per the dietitian plan and verify restrictions on trays.",
      "Give phosphate binders with meals as ordered.",
      "Monitor labs and cardiac rhythm for hyperkalemia.",
      "Manage thirst with ice chips, sugar-free candy, and oral care."
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); above 5.5 needs action and above 6.5 risks lethal arrhythmia.",
      "Phosphorus 2.5-4.5 mg/dL (typical adult range); elevated in kidney failure.",
      "Creatinine 0.6-1.2 mg/dL and BUN 10-20 mg/dL (typical adult range); rise as kidney function falls."
    ],
    meds: [
      "Phosphate binders (calcium acetate, sevelamer) must be given with meals to bind dietary phosphorus.",
      "Avoid potassium supplements and salt substitutes containing potassium.",
      "Avoid magnesium-containing antacids and NSAIDs unless approved."
    ],
    teach: [
      "Teach to avoid high-potassium foods and salt substitutes.",
      "Teach to limit fluids as prescribed and track all intake.",
      "Teach to avoid dark colas and processed foods high in phosphorus additives."
    ],
    redFlags: [
      "Peaked T waves, weakness, or bradycardia -> suspect hyperkalemia; notify provider immediately",
      "Rapid weight gain, dyspnea, and edema -> fluid overload; notify provider",
      "Confusion, nausea, and decreased urine output -> report for worsening uremia"
    ],
    priority: "Restrict potassium, phosphorus, sodium, and fluids as ordered, and watch for hyperkalemia."
  },
  "M10-A-019": {
    summary: "A diabetic diet helps control blood glucose through consistent carbohydrate intake, balanced meals, and weight management. It is individualized, not a fixed calorie diet.",
    key: [
      "Focus on consistent carbohydrate amounts and timing matched to medication.",
      "Prefer complex carbohydrates, fiber, lean protein, and unsaturated fats.",
      "Carbohydrate counting or plate method may be used.",
      "Limit sugary drinks; artificial sweeteners are acceptable in moderation.",
      "Do not skip meals when taking insulin or secretagogues, since this risks hypoglycemia.",
      "Exercise lowers glucose; adjust intake or medication as directed."
    ],
    assess: [
      "Blood glucose pattern and A1C",
      "Meal timing and carbohydrate intake",
      "Signs of hypo- and hyperglycemia",
      "Weight, lipids, and kidney function"
    ],
    care: [
      "Coordinate meal timing with insulin or oral agents.",
      "Verify the tray matches the diet order and the patient eats before or after insulin as timed.",
      "Check glucose per order and treat low glucose with 15 g fast carbohydrate.",
      "Refer to a diabetes educator and dietitian.",
      "Monitor feet and overall nutrition status."
    ],
    labs: [
      "Fasting glucose 70-99 mg/dL (typical adult range); target is often 80-130 mg/dL before meals for diabetics.",
      "Hemoglobin A1C goal below 7 percent for many adults with diabetes (individualized).",
      "Hypoglycemia is below 70 mg/dL."
    ],
    meds: [
      "Rapid-acting insulin must be given with meals; hold and notify provider if the patient will not eat.",
      "Sulfonylureas can cause hypoglycemia if meals are skipped.",
      "Hypoglycemia treatment: 15 g fast carbohydrate, recheck in 15 minutes, repeat if still low."
    ],
    teach: [
      "Teach consistent meal timing and carbohydrate counting.",
      "Teach to carry fast-acting sugar for low glucose episodes.",
      "Teach to read labels and choose high-fiber foods."
    ],
    redFlags: [
      "Glucose below 70 with sweating and confusion -> give 15 g fast carbohydrate and recheck",
      "Glucose very high with fruity breath, vomiting, and drowsiness -> suspect DKA; notify provider",
      "Patient refuses a meal after insulin dose -> notify provider and monitor for hypoglycemia"
    ],
    priority: "Match consistent carbohydrate intake and meal timing to the patient's diabetes medications."
  },
  "M10-A-020": {
    summary: "A cardiac diet limits sodium, saturated fat, trans fat, and cholesterol to lower blood pressure and lipids. It is used in heart disease, hypertension, and after myocardial infarction.",
    key: [
      "Limit sodium to about 1,500-2,300 mg daily as ordered.",
      "Limit saturated fat (under 6 to 10 percent of calories), trans fat, and cholesterol.",
      "Emphasize fruits, vegetables, whole grains, fish, legumes, nuts, and low-fat dairy (DASH and Mediterranean patterns).",
      "Omega-3 fatty acids from fish support heart health.",
      "Limit alcohol and added sugars."
    ],
    assess: [
      "Blood pressure, weight, and lipid levels",
      "Dietary habits, sodium and fat intake",
      "Symptoms of heart failure: edema, dyspnea, weight gain",
      "Medication use such as statins, diuretics, and warfarin"
    ],
    care: [
      "Provide heart-healthy meals and verify the diet order.",
      "Monitor weight daily and blood pressure.",
      "Refer to dietitian for meal planning and cultural adaptations.",
      "Monitor lipid panel and glucose as ordered.",
      "Reinforce adherence and exercise as approved."
    ],
    labs: [
      "Total cholesterol below 200 mg/dL desirable (typical adult range).",
      "LDL below 100 mg/dL optimal; HDL above 40 mg/dL men and above 50 mg/dL women; triglycerides below 150 mg/dL.",
      "Potassium 3.5-5.0 mEq/L (typical adult range); monitor on diuretics."
    ],
    meds: [
      "Statins lower LDL; report unexplained muscle pain (possible rhabdomyolysis) and avoid grapefruit juice with some statins.",
      "Warfarin patients keep vitamin K intake consistent.",
      "Diuretics can lower potassium; encourage potassium-rich foods unless restricted."
    ],
    teach: [
      "Teach to choose lean proteins, fish, and plant foods.",
      "Teach to cook without added salt and fat.",
      "Teach to read labels for sodium and saturated and trans fat."
    ],
    redFlags: [
      "Chest pain not relieved by rest or nitroglycerin -> call emergency services",
      "Weight gain with swelling and shortness of breath -> notify provider",
      "Muscle pain with dark urine on a statin -> notify provider immediately"
    ],
    priority: "Limit sodium, saturated and trans fats, and cholesterol, and emphasize fruits, vegetables, whole grains, and fish."
  },
  "M10-A-021": {
    summary: "A low-potassium diet limits potassium-rich foods to prevent hyperkalemia in kidney disease or when taking potassium-sparing medications. High potassium can cause fatal arrhythmias.",
    key: [
      "Typical limit is about 2,000 mg daily when ordered.",
      "High-potassium foods: bananas, oranges, potatoes, tomatoes, spinach, avocado, dried fruit, and salt substitutes.",
      "Lower-potassium choices: apples, berries, cabbage, green beans, rice, and white bread.",
      "Leaching vegetables (soaking and boiling) reduces potassium content.",
      "Salt substitutes (potassium chloride) must be avoided."
    ],
    assess: [
      "Serum potassium and kidney function",
      "ECG changes: peaked T waves, widened QRS",
      "Muscle weakness, paresthesias, and bradycardia",
      "Medications that raise potassium: ACE inhibitors, ARBs, spironolactone"
    ],
    care: [
      "Verify the diet order and remove high-potassium foods from trays.",
      "Monitor potassium levels and cardiac rhythm.",
      "Collaborate with dietitian to plan meals and fluid limits.",
      "Administer potassium binders or other treatments as ordered.",
      "Review medications that increase potassium with the provider."
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range).",
      "Above 5.0 is hyperkalemia; above 6.0 to 6.5 or with ECG changes is a medical emergency.",
      "Creatinine 0.6-1.2 mg/dL (typical adult range); rises when kidney function declines."
    ],
    meds: [
      "Sodium polystyrene sulfonate or patiromer bind potassium in the gut; monitor for constipation.",
      "Emergency hyperkalemia: IV calcium gluconate protects the heart; insulin with dextrose shifts potassium into cells.",
      "Avoid potassium supplements and potassium-sparing diuretics unless ordered."
    ],
    teach: [
      "Teach to avoid salt substitutes and high-potassium foods.",
      "Teach to read labels for potassium additives.",
      "Teach to report muscle weakness, palpitations, or slow pulse."
    ],
    redFlags: [
      "Peaked T waves or bradycardia with high potassium -> notify provider immediately and prepare for emergency treatment",
      "Muscle weakness and palpitations -> check potassium and notify provider",
      "Cardiac arrest risk with potassium above 6.5 -> follow emergency protocol"
    ],
    priority: "Avoid high-potassium foods and salt substitutes, and treat hyperkalemia with ECG changes as an emergency."
  },
  "M10-A-022": {
    summary: "A low-phosphorus diet limits phosphorus to prevent hyperphosphatemia and mineral bone disease in kidney failure. It is often paired with phosphate binders taken with meals.",
    key: [
      "High-phosphorus foods: dairy, nuts, beans, whole grains, organ meats, colas, and processed foods with phosphate additives.",
      "High phosphorus lowers calcium and can cause itching, bone pain, and vascular calcification.",
      "Phosphate binders taken with meals reduce absorption.",
      "Restrict dairy and dark colas; read labels for words containing PHOS.",
      "Often used with a renal diet."
    ],
    assess: [
      "Serum phosphorus, calcium, and parathyroid hormone",
      "Itching, bone or joint pain, and muscle cramps",
      "Kidney function and dialysis status",
      "Dietary adherence and binder use"
    ],
    care: [
      "Verify the diet order and avoid high-phosphorus foods on trays.",
      "Give phosphate binders with meals, not between.",
      "Monitor phosphorus and calcium levels.",
      "Refer to dietitian for meal planning.",
      "Assess for symptoms of low calcium: tingling and cramps."
    ],
    labs: [
      "Phosphorus 2.5-4.5 mg/dL (typical adult range); elevated in kidney failure.",
      "Calcium 8.6-10.2 mg/dL (typical adult range); falls when phosphorus rises.",
      "Calcium and phosphorus have an inverse relationship."
    ],
    meds: [
      "Calcium carbonate or sevelamer binders must be taken with meals to bind phosphorus.",
      "Monitor calcium to avoid hypercalcemia with calcium-based binders.",
      "Vitamin D analogs may be ordered; monitor calcium and phosphorus."
    ],
    teach: [
      "Teach to avoid dairy excess, dark colas, nuts, and processed foods.",
      "Teach to take binders with the first bites of meals.",
      "Teach to report itching, bone pain, and muscle cramps."
    ],
    redFlags: [
      "Tingling, tetany, or positive Chvostek sign -> suspect low calcium; notify provider",
      "Severe itching and bone pain -> report for elevated phosphorus",
      "Binders taken without food -> reteach timing"
    ],
    priority: "Phosphate binders must be taken with meals, and phosphorus and calcium move in opposite directions."
  },
  "M10-A-023": {
    summary: "A gluten-free diet removes wheat, barley, and rye and is the only treatment for celiac disease. Gluten triggers immune damage to the small intestine in celiac disease.",
    key: [
      "Avoid wheat, barley, rye, and often cross-contaminated oats, plus products made from them.",
      "Safe grains: rice, corn, quinoa, millet, and certified gluten-free oats.",
      "Hidden gluten appears in sauces, soups, soy sauce, beer, processed meats, and some medications.",
      "Lifelong strict adherence is required in celiac disease.",
      "Untreated celiac disease leads to malabsorption, anemia, osteoporosis, and lymphoma risk."
    ],
    assess: [
      "Chronic diarrhea, steatorrhea, bloating, weight loss, and failure to thrive in children",
      "Iron deficiency anemia, fatigue, and itchy blistering rash (dermatitis herpetiformis)",
      "Tissue transglutaminase antibodies and biopsy results",
      "Vitamin and mineral deficiencies"
    ],
    care: [
      "Ensure trays and snacks contain no gluten and prevent cross-contact.",
      "Refer to a dietitian experienced in gluten-free diets.",
      "Monitor weight, growth in children, and nutritional labs.",
      "Supplement iron, calcium, vitamin D, and B vitamins as ordered.",
      "Provide support and resources for lifelong adherence."
    ],
    labs: [
      "Tissue transglutaminase IgA antibody is the usual screening test; the patient must be eating gluten at testing.",
      "Small intestine biopsy confirms diagnosis.",
      "Hemoglobin about 12-16 g/dL women, 14-18 g/dL men (typical adult range); low in iron deficiency."
    ],
    teach: [
      "Teach to read every label for wheat, barley, rye, and malt.",
      "Teach to avoid cross-contact with shared toasters and cutting boards.",
      "Teach that adherence must be lifelong, even with no symptoms."
    ],
    redFlags: [
      "Severe diarrhea with dehydration -> notify provider and provide fluids",
      "Child with poor growth or abdominal distension -> prompt evaluation",
      "Ongoing symptoms despite diet -> evaluate for hidden gluten exposure or complications"
    ],
    priority: "Eliminate wheat, barley, and rye for life and teach label reading to avoid hidden gluten."
  },
  "M10-A-024": {
    summary: "A low-residue diet limits fiber and foods that increase stool bulk to rest the bowel. It is used during acute diverticulitis, inflammatory bowel flares, and before or after bowel surgery.",
    key: [
      "Limits whole grains, raw fruits and vegetables, nuts, seeds, beans, and skins.",
      "Allowed: white bread, refined cereals, white rice, pasta, tender meats, eggs, and cooked vegetables without skins.",
      "Reduces stool volume and frequency.",
      "Milk may be limited if it increases stool output.",
      "Meant for short-term use; not nutritionally complete long term."
    ],
    assess: [
      "Abdominal pain, diarrhea, and stool frequency",
      "Bowel sounds and distension",
      "Hydration status",
      "Tolerance of foods and weight"
    ],
    care: [
      "Verify order and provide low-fiber, easily digested foods.",
      "Monitor stool pattern and abdominal symptoms.",
      "Encourage fluids to prevent dehydration.",
      "Advance to a regular or high-fiber diet as ordered after symptoms resolve.",
      "Consult dietitian for balanced options."
    ],
    teach: [
      "Teach to avoid nuts, seeds, raw produce, and whole grains while on the diet.",
      "Teach that the diet is temporary and fiber will be reintroduced gradually.",
      "Teach to report worsening pain, fever, or bleeding."
    ],
    redFlags: [
      "Severe abdominal pain, fever, and rigid abdomen -> suspect perforation or peritonitis; notify provider",
      "Bloody diarrhea -> notify provider",
      "Signs of dehydration -> encourage fluids and notify provider"
    ],
    priority: "Low-residue means low fiber and short term, used to rest the bowel during flares."
  },
  "M10-A-025": {
    summary: "A high-fiber diet increases bulk to promote bowel regularity and lower cholesterol and glucose. It is used for constipation, diverticulosis, and heart disease prevention.",
    key: [
      "Recommended about 25 g/day for women and 38 g/day for men.",
      "Sources: whole grains, fruits with skin, vegetables, legumes, nuts, and seeds.",
      "Soluble fiber lowers cholesterol and glucose; insoluble fiber adds stool bulk.",
      "Increase fiber gradually and increase fluids to prevent gas and constipation.",
      "Avoid high-fiber diet during acute diverticulitis or bowel obstruction."
    ],
    assess: [
      "Bowel pattern, constipation, bloating, and abdominal pain",
      "Current fiber and fluid intake",
      "Signs of obstruction: severe pain, vomiting, no stool or flatus",
      "Medications that cause constipation"
    ],
    care: [
      "Add fiber gradually over several days to weeks.",
      "Encourage at least 2 liters of fluid daily unless restricted.",
      "Promote physical activity to support bowel function.",
      "Monitor stool pattern and tolerance.",
      "Hold fiber and notify provider if bowel obstruction is suspected."
    ],
    teach: [
      "Teach to choose whole grain breads, fruits, vegetables, and beans.",
      "Teach to increase water with fiber to avoid worsening constipation.",
      "Teach to read labels for fiber content."
    ],
    redFlags: [
      "Severe abdominal pain, vomiting, and no stool or gas -> suspect obstruction; withhold intake and notify provider",
      "Blood in stool or black tarry stool -> notify provider",
      "Sudden change in bowel habit lasting weeks -> refer for evaluation"
    ],
    priority: "Increase fiber slowly with plenty of fluid, and avoid it in obstruction or acute diverticulitis."
  },
  "M10-A-030": {
    summary: "Eating disorders are psychiatric illnesses with disturbed eating behavior and body image, notably anorexia nervosa, bulimia nervosa, and binge-eating disorder. Medical stability and nutritional rehabilitation are the nursing priorities.",
    key: [
      "Anorexia nervosa: severe food restriction, intense fear of weight gain, distorted body image, low weight.",
      "Bulimia nervosa: binge eating followed by purging, usually normal weight.",
      "Binge-eating disorder: recurrent binges without purging, often obesity.",
      "Complications include arrhythmia, electrolyte imbalance, and amenorrhea; refeeding syndrome is a risk.",
      "Treatment combines medical stabilization, nutritional rehabilitation, and psychotherapy (family-based for adolescents).",
      "Suicide risk is elevated."
    ],
    assess: [
      "Weight, BMI, vital signs, orthostatic changes, and bradycardia",
      "Electrolytes, especially potassium, and ECG",
      "Signs of purging: dental erosion, parotid swelling, Russell sign (knuckle calluses)",
      "Lanugo, amenorrhea, cold intolerance, and depression or suicidal thoughts"
    ],
    care: [
      "Stabilize vital signs and correct electrolyte and fluid imbalances first.",
      "Monitor for refeeding syndrome (low phosphorus, potassium, magnesium) when restarting nutrition.",
      "Use a structured meal plan, supervise meals, and observe for an hour after to prevent purging.",
      "Weigh the patient in a gown at the same time, after voiding, and back to the scale.",
      "Set clear limits and avoid power struggles; encourage expression of feelings.",
      "Assess suicide risk and maintain safety."
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); low from purging, risks arrhythmia.",
      "Phosphorus 2.5-4.5 mg/dL (typical adult range); drops during refeeding.",
      "Magnesium 1.5-2.5 mg/dL and sodium 135-145 mEq/L (typical adult range); monitor with purging."
    ],
    meds: [
      "SSRIs (fluoxetine) may be used for bulimia; bupropion is contraindicated because of seizure risk.",
      "Monitor potassium and ECG with purging behaviors or diuretic and laxative misuse.",
      "Antipsychotics may be used for severe anorexia per provider."
    ],
    teach: [
      "Teach family about the illness, nutritional rehabilitation, and importance of ongoing therapy.",
      "Teach healthy coping skills and body image awareness.",
      "Teach warning signs of relapse and where to find support groups."
    ],
    redFlags: [
      "Bradycardia, hypotension, or ECG changes -> notify provider immediately for medical instability",
      "Low potassium with arrhythmia -> urgent treatment and cardiac monitoring",
      "Suicidal statements -> initiate safety precautions and notify provider"
    ],
    priority: "Stabilize medical status and electrolytes first, monitor for refeeding syndrome, and ensure safety."
  },
  "M10-A-031": {
    summary: "A dysphagia diet modifies food and liquid texture to allow safe swallowing and prevent aspiration. It is ordered after a swallow evaluation, often in stroke, neurologic disease, and older adults.",
    key: [
      "Speech-language pathologist evaluates swallowing and recommends the diet level.",
      "Texture levels range from pureed to mechanical soft to regular; liquids may be thickened.",
      "Thickened liquids (nectar, honey, or pudding consistency) slow flow and reduce aspiration risk.",
      "Avoid mixed consistencies, sticky foods, dry crumbly foods, and thin liquids if prohibited.",
      "Patients must be alert and upright during meals.",
      "Do not use straws if not allowed by the evaluation."
    ],
    assess: [
      "Coughing, choking, wet or gurgly voice, or drooling during meals",
      "Gag reflex, level of consciousness, and facial droop",
      "Pocketing food in cheeks and prolonged meal times",
      "Fever or recurrent pneumonia suggesting aspiration"
    ],
    care: [
      "Keep NPO until a swallow evaluation clears the patient after stroke.",
      "Sit upright at 90 degrees for meals and for 30 to 60 minutes afterward.",
      "Serve the ordered texture and thickened liquids exactly as prescribed.",
      "Feed small bites slowly, check mouth for pocketed food, and provide oral care.",
      "Have suction available and stop feeding if coughing or choking occurs."
    ],
    teach: [
      "Teach chin tuck and slow small bites as taught by the speech therapist.",
      "Teach caregivers to prepare correct food textures and thickened liquids.",
      "Teach to eat only when alert and to report coughing with meals."
    ],
    redFlags: [
      "Choking with airway obstruction -> perform abdominal thrusts and call emergency response",
      "New fever, wet cough, or crackles after meals -> suspect aspiration pneumonia; notify provider",
      "Patient not alert at meal time -> hold feeding and reassess"
    ],
    priority: "Keep the patient upright and give only the texture and liquid consistency cleared by the swallow evaluation."
  },
  "M10-A-032": {
    summary: "Aspiration prevention reduces the risk of food, fluid, or secretions entering the airway. It is a priority in stroke, decreased consciousness, tube feeding, and older adults.",
    key: [
      "Aspiration can cause pneumonia, airway obstruction, and death.",
      "Risk factors: impaired swallowing, decreased consciousness, tube feeding, sedation, and GERD.",
      "Upright positioning during and after feeding is the key preventive measure.",
      "Verify feeding tube placement and residual or tolerance per policy before each feeding.",
      "Thickened liquids and texture modifications reduce risk when ordered.",
      "Oral care reduces bacteria that cause pneumonia if aspiration occurs."
    ],
    assess: [
      "Swallowing ability, gag, and level of consciousness",
      "Coughing, wet voice, or choking with intake",
      "Tube feeding tolerance, distension, and vomiting",
      "Lung sounds and temperature changes"
    ],
    care: [
      "Elevate the head of the bed at least 30 to 45 degrees for tube feedings and keep it up for 1 hour after intermittent feedings.",
      "Sit upright 90 degrees for oral meals and feed slowly in small amounts.",
      "Verify feeding tube placement per policy and check tolerance before each feeding.",
      "Keep suction at bedside and stop feeding if the patient coughs or vomits.",
      "Perform frequent oral care and hold feeds with decreased level of consciousness.",
      "Request a swallow evaluation before oral intake after stroke or intubation."
    ],
    teach: [
      "Teach family about proper positioning and slow feeding.",
      "Teach not to feed a drowsy patient.",
      "Teach to report coughing or choking with meals right away."
    ],
    redFlags: [
      "Sudden coughing, respiratory distress, or cyanosis during feeding -> stop feeding, suction, and call for help",
      "Fever, crackles, or new oxygen need after meals -> notify provider for aspiration pneumonia",
      "Vomiting during tube feeding -> stop feed, position on side, suction, and notify provider"
    ],
    priority: "Keep the patient upright and stop feeding at the first sign of coughing or choking."
  },
  "M11-A-001": {
    summary: "Normal aging is a gradual, expected decline in body function and not a disease. The NCLEX tests the difference between normal aging and signs of illness.",
    key: [
      "Aging brings gradual physiological, cognitive, and psychosocial changes.",
      "Erikson stage for older adults: integrity versus despair.",
      "Confusion, depression, and incontinence are not normal aging and need evaluation.",
      "Older adults often present atypically with illness (confusion, fall, weakness instead of fever or pain).",
      "Individuals age differently; functional ability matters more than age.",
      "Respect, dignity, and independence guide care."
    ],
    assess: [
      "Functional status, cognition, mood, and sensory abilities",
      "Atypical presentations of infection or myocardial infarction",
      "Social support, living situation, and financial stress",
      "Medication use and nutrition"
    ],
    care: [
      "Allow extra time and communicate clearly, addressing the patient by preferred name.",
      "Promote independence and maintain safe, familiar surroundings.",
      "Investigate sudden change in mental status as an acute problem such as infection or medication effect.",
      "Encourage physical activity, nutrition, and social engagement.",
      "Support life review and reminiscence to promote integrity."
    ],
    teach: [
      "Teach that regular exercise, vaccination, and screening remain important.",
      "Teach fall prevention and safe medication use.",
      "Teach family that new confusion should be reported, not assumed to be aging."
    ],
    redFlags: [
      "Sudden confusion in an older adult -> assess for infection, hypoxia, dehydration, or medication effect and notify provider",
      "Unexplained weight loss or withdrawal -> evaluate for depression or illness",
      "Signs of abuse or neglect -> report per mandatory reporting laws"
    ],
    priority: "Treat new confusion or functional decline as a sign of illness, not normal aging."
  },
  "M11-A-002": {
    summary: "Age-related physiological changes affect every body system and influence assessment findings, drug response, and safety. Nurses must adapt care to these expected changes.",
    key: [
      "Cardiovascular: stiffer vessels, higher systolic pressure, reduced cardiac reserve.",
      "Respiratory: decreased lung elasticity and cough reflex, higher aspiration and pneumonia risk.",
      "Renal: reduced GFR, so drugs are cleared more slowly; hepatic metabolism also slows.",
      "Skin: thinner, drier, less elastic with slower healing and higher pressure injury risk.",
      "Sensory: presbyopia, presbycusis, decreased taste and smell, and slower reaction time.",
      "Body temperature regulation and thirst sensation decline, increasing dehydration and hypothermia risk."
    ],
    assess: [
      "Baseline vital signs and orthostatic blood pressure",
      "Skin integrity, hydration, and mobility",
      "Vision, hearing, swallowing, and cognition",
      "Medication list and kidney function"
    ],
    care: [
      "Start drugs low and go slow; monitor for toxicity and adverse effects.",
      "Prevent skin breakdown with repositioning and moisture care.",
      "Keep patients warm and monitor hydration closely.",
      "Rise slowly: change positions gradually to prevent orthostatic hypotension.",
      "Use good lighting, large print, and clear speech to support sensory changes."
    ],
    labs: [
      "Creatinine clearance or eGFR estimates kidney function; typical adult eGFR is 90 or above and normally declines with age.",
      "Serum creatinine 0.6-1.2 mg/dL (typical adult range) can appear normal despite reduced GFR due to low muscle mass."
    ],
    teach: [
      "Teach to dress warmly, drink fluids regularly, and use sun protection.",
      "Teach fall prevention and home safety.",
      "Teach to report new symptoms instead of assuming they are due to age."
    ],
    redFlags: [
      "Dizziness or fall on standing -> check orthostatic vitals and notify provider",
      "Confusion with fever or dehydration -> evaluate promptly",
      "Drug toxicity signs (confusion, slow heart rate) -> hold drug and notify provider"
    ],
    priority: "Reduced kidney and liver function means older adults are at higher risk for drug toxicity, so dose cautiously."
  },
  "M11-A-007": {
    summary: "Falls are a leading cause of injury and death in older adults. Fall prevention, risk assessment, and post-fall response are heavily tested.",
    key: [
      "Risk factors: previous fall, weak gait and balance, poor vision, polypharmacy, orthostatic hypotension, cognitive impairment, and environmental hazards.",
      "Sedatives, opioids, antihypertensives, and psychotropic drugs raise fall risk.",
      "Use validated tools such as the Morse Fall Scale to identify risk.",
      "Restraints increase injury and should be a last resort.",
      "Bed or chair alarms alert staff but do not replace supervision."
    ],
    assess: [
      "Fall history, gait, balance, and muscle strength",
      "Medications, orthostatic blood pressure, and vision",
      "Cognition, toileting needs, and footwear",
      "Home and ward environment hazards"
    ],
    care: [
      "Keep call light and personal items within reach and the bed in low position with brakes on.",
      "Provide regular toileting rounds and assist with ambulation.",
      "Ensure good lighting, non-skid footwear, and clutter-free paths.",
      "After a fall, assess injuries and neurologic status before moving the patient, then notify the provider and document.",
      "Review medications with the provider and pharmacist to reduce fall-risk drugs.",
      "Refer to physical therapy for gait and strength training."
    ],
    teach: [
      "Teach to rise slowly and use assistive devices correctly.",
      "Teach to remove throw rugs, add grab bars, and improve lighting at home.",
      "Teach to wear well-fitting non-skid shoes and keep vision checked."
    ],
    redFlags: [
      "Fall with head strike, especially on anticoagulants -> neurologic checks and urgent provider notification",
      "Hip pain, shortened rotated leg after fall -> suspect hip fracture; keep still and notify provider",
      "Repeated unexplained falls -> evaluate for underlying illness or medication cause"
    ],
    priority: "After a fall, assess for injury before moving the patient, then notify the provider and complete an incident report."
  },
  "M11-A-009": {
    summary: "Polypharmacy is the use of many medications, usually five or more, which increases adverse effects, interactions, and nonadherence in older adults. Medication review and deprescribing are key nursing roles.",
    key: [
      "Older adults have slower kidney and liver clearance, so drugs accumulate.",
      "Beers Criteria lists potentially inappropriate medications for older adults.",
      "Prescribing cascade: a side effect is treated with another drug instead of recognizing the cause.",
      "Over-the-counter drugs, herbals, and supplements count and must be reviewed.",
      "Medication reconciliation at every transition of care prevents errors.",
      "Common culprits: anticholinergics, benzodiazepines, sedatives, and NSAIDs."
    ],
    assess: [
      "Complete list of prescriptions, OTC drugs, herbals, and supplements",
      "New confusion, falls, constipation, or dizziness suggesting adverse effects",
      "Ability to manage, afford, and understand medications",
      "Kidney and liver function"
    ],
    care: [
      "Perform medication reconciliation and report duplicates or interacting drugs.",
      "Ask the provider or pharmacist to review and consider stopping unnecessary drugs.",
      "Use pill organizers, simple schedules, and written lists.",
      "Monitor for adverse effects whenever a drug is started or changed.",
      "Involve caregivers and use one pharmacy where possible."
    ],
    teach: [
      "Teach to bring all medications and supplements to every visit.",
      "Teach not to stop or start drugs without consulting the provider.",
      "Teach to keep an up-to-date medication list in the wallet."
    ],
    redFlags: [
      "New confusion or fall after a medication change -> hold suspected drug if appropriate and notify provider",
      "Serious interaction identified (warfarin with NSAID or antibiotic) -> notify provider and pharmacist",
      "Patient taking duplicate drugs -> clarify immediately"
    ],
    priority: "Review every medication regularly and report any drug that may cause confusion, falls, or toxicity."
  },
  "M11-A-011": {
    summary: "Urinary incontinence is involuntary loss of urine and is not a normal part of aging. Nurses identify the type, treat reversible causes, and protect skin and dignity.",
    key: [
      "Stress: leakage with cough, sneeze, or lifting due to weak pelvic floor.",
      "Urge: sudden strong urge with leakage from an overactive bladder.",
      "Overflow: bladder cannot empty (BPH, neurogenic) causing dribbling.",
      "Functional: cannot reach toilet because of mobility or cognitive issues.",
      "Reversible causes (DIPPS): delirium, infection, pharmaceuticals, psychological, stool impaction.",
      "Treatment starts with behavioral measures before medication or surgery."
    ],
    assess: [
      "Type, frequency, triggers, and volume of leakage using a bladder diary",
      "Medications such as diuretics, sedatives, and anticholinergics",
      "Signs of UTI, constipation, and mobility limitations",
      "Postvoid residual and skin condition"
    ],
    care: [
      "Offer timed toileting or prompted voiding every 2 to 3 hours.",
      "Teach Kegel pelvic floor exercises for stress incontinence.",
      "Treat UTI and constipation and review medications.",
      "Provide skin care and barrier cream; keep skin clean and dry.",
      "Avoid indwelling catheters unless clearly indicated; keep path to toilet clear.",
      "Limit caffeine and evening fluids."
    ],
    meds: [
      "Anticholinergics (oxybutynin) for urge incontinence: monitor for dry mouth, constipation, and confusion in older adults.",
      "Beta-3 agonists (mirabegron) are an alternative; monitor blood pressure.",
      "Avoid drugs that worsen incontinence such as diuretics given late in the day."
    ],
    teach: [
      "Teach Kegel exercises: contract pelvic muscles for about 10 seconds, 10 to 15 times, 3 times daily.",
      "Teach bladder training and avoiding bladder irritants such as caffeine and alcohol.",
      "Teach perineal hygiene and skin protection."
    ],
    redFlags: [
      "Sudden new incontinence with confusion or fever -> suspect UTI or other acute illness; notify provider",
      "Unable to void with distended bladder -> notify provider for catheterization",
      "Incontinence with new leg weakness or back pain -> urgent neurologic evaluation"
    ],
    priority: "Identify the type and treat reversible causes with behavioral measures before catheters or drugs."
  },
  "M11-A-012": {
    summary: "Bowel incontinence is involuntary loss of stool, often from constipation with impaction, diarrhea, neurologic disease, or sphincter weakness. It affects dignity and skin and is not a normal part of aging.",
    key: [
      "Common cause in older adults is fecal impaction with overflow liquid stool.",
      "Other causes: diarrhea, medications, neurologic disease, rectal sphincter damage, and immobility.",
      "Treat the underlying cause first.",
      "Bowel training with a regular schedule can restore predictability.",
      "Skin breakdown risk is high with stool contact."
    ],
    assess: [
      "Frequency, consistency, and pattern of stool leakage",
      "Rectal exam for impaction as ordered or per scope",
      "Diet, fluid intake, medications, and mobility",
      "Perineal skin integrity"
    ],
    care: [
      "Check for and treat impaction per orders.",
      "Establish a regular toileting schedule after meals to use the gastrocolic reflex.",
      "Increase fiber and fluids unless contraindicated.",
      "Clean skin promptly with gentle cleanser and apply barrier cream.",
      "Maintain dignity and privacy and offer incontinence products as a backup, not a first step."
    ],
    meds: [
      "Bulk-forming agents (psyllium) need adequate fluid.",
      "Antidiarrheals (loperamide) only after infection such as C. difficile is ruled out.",
      "Review medications that cause diarrhea or constipation."
    ],
    teach: [
      "Teach a daily bowel routine, adequate fiber, fluids, and activity.",
      "Teach pelvic floor exercises as directed.",
      "Teach skin care and when to report bleeding or sudden change."
    ],
    redFlags: [
      "Sudden loss of bowel control with back pain or leg weakness -> urgent evaluation for spinal cord compression",
      "Black or bloody stools -> notify provider",
      "Persistent diarrhea with dehydration -> notify provider and check for infection"
    ],
    priority: "Rule out impaction and treat the cause first, then use a scheduled toileting routine."
  },
  "M11-A-016": {
    summary: "Immobility is reduced ability to move and causes complications in nearly every body system. Nurses prevent complications through positioning, activity, and early mobilization.",
    key: [
      "Complications: pressure injury, DVT and PE, pneumonia, constipation, contractures, muscle atrophy, orthostatic hypotension, and depression.",
      "Reposition at least every 2 hours; chair-bound patients shift weight every 15 minutes.",
      "Early mobility and range of motion reduce complications.",
      "Older adults lose muscle strength quickly with bed rest.",
      "Shearing and friction raise pressure injury risk."
    ],
    assess: [
      "Skin over bony prominences and Braden scale score",
      "Calf pain, swelling, or warmth suggesting DVT",
      "Lung sounds, bowel function, and urine output",
      "Joint range of motion and muscle strength"
    ],
    care: [
      "Reposition every 2 hours and use pressure-redistributing surfaces.",
      "Perform active or passive range-of-motion exercises and encourage ambulation as ordered.",
      "Use sequential compression devices and anticoagulants as ordered.",
      "Encourage deep breathing, coughing, and incentive spirometry.",
      "Provide fluids, fiber, and a bowel routine to prevent constipation.",
      "Maintain good body alignment and use footboards or splints to prevent contractures."
    ],
    meds: [
      "Anticoagulant prophylaxis (enoxaparin, heparin): monitor for bleeding and platelet count.",
      "Stool softeners with opioids to prevent constipation."
    ],
    teach: [
      "Teach family to assist with positioning and range-of-motion exercises.",
      "Teach to report calf pain, redness, or swelling.",
      "Teach the importance of daily activity as tolerated."
    ],
    redFlags: [
      "Sudden shortness of breath and chest pain -> suspect pulmonary embolism; call rapid response and give oxygen",
      "Unilateral calf swelling and pain -> suspect DVT; do not massage, notify provider",
      "Non-blanchable red skin -> relieve pressure and notify provider"
    ],
    priority: "Reposition at least every 2 hours and mobilize early to prevent pressure injuries, clots, and pneumonia."
  },
  "M11-A-018": {
    summary: "Depression in older adults is common, often underrecognized, and may present with physical complaints, confusion, or withdrawal rather than sadness. Suicide risk is high, particularly among older men.",
    key: [
      "Not a normal part of aging.",
      "Atypical presentation: fatigue, poor appetite, weight loss, insomnia, somatic pain, and cognitive complaints.",
      "Can mimic or coexist with dementia (pseudodementia).",
      "Geriatric Depression Scale (GDS) is a common screening tool.",
      "Risk factors: loss, chronic illness, isolation, pain, and some medications.",
      "Treat with psychotherapy, antidepressants, and ECT for severe or resistant cases."
    ],
    assess: [
      "Mood, interest, sleep, appetite, energy, and concentration",
      "Suicidal thoughts, plan, and access to means",
      "Medications that can cause depression and substance use",
      "Social isolation, grief, and cognitive function"
    ],
    care: [
      "Screen with a validated tool and ask directly about suicidal thoughts.",
      "Maintain safety and remove means if risk is present.",
      "Encourage activity, social contact, and a regular routine.",
      "Administer antidepressants as ordered and monitor response and side effects.",
      "Use active listening and avoid false reassurance."
    ],
    meds: [
      "SSRIs (sertraline) first line: monitor for hyponatremia, falls, GI bleeding, and serotonin syndrome.",
      "Effects take 4 to 6 weeks; do not stop abruptly.",
      "Avoid tricyclic antidepressants in older adults because of anticholinergic effects and cardiac risk."
    ],
    teach: [
      "Teach that depression is treatable and not a weakness or normal aging.",
      "Teach to continue medications even after feeling better and to report side effects.",
      "Teach family warning signs of worsening or suicide risk."
    ],
    redFlags: [
      "Statements of wanting to die or giving away belongings -> do not leave alone, ensure safety, notify provider",
      "Sudden calm after prolonged depression -> assess for suicide plan",
      "Hyponatremia symptoms (confusion, seizures) on an SSRI -> notify provider"
    ],
    priority: "Ask directly about suicidal thoughts and keep the patient safe, since older adults have a high risk of completed suicide."
  },
  "M11-A-019": {
    summary: "Sleep disorders in older adults include insomnia, sleep apnea, restless legs, and sleep-wake changes. Poor sleep increases falls, confusion, and depression.",
    key: [
      "Normal aging: lighter sleep, more awakenings, earlier bedtime, and less deep sleep.",
      "Insomnia is common and often related to pain, medications, depression, caffeine, or nocturia.",
      "Sleep apnea causes snoring, daytime sleepiness, and cardiovascular strain.",
      "Sedative-hypnotics and benzodiazepines raise fall and confusion risk and should be avoided.",
      "Nonpharmacologic sleep hygiene is first line.",
      "Sundowning may occur in dementia."
    ],
    assess: [
      "Sleep pattern, latency, awakenings, and daytime sleepiness",
      "Caffeine, alcohol, medication, and nighttime pain or urinary frequency",
      "Snoring, witnessed apneas, and restless legs",
      "Mood and cognitive status"
    ],
    care: [
      "Promote a regular sleep schedule, dark quiet room, and comfortable temperature.",
      "Limit caffeine, alcohol, and fluids in the evening.",
      "Encourage daytime activity and exposure to light; limit long daytime naps.",
      "Manage pain and treat nighttime symptoms.",
      "Review medications that disturb sleep and avoid sedatives when possible."
    ],
    meds: [
      "Avoid benzodiazepines and sedative-hypnotics (zolpidem) in older adults: high fall and confusion risk.",
      "Diphenhydramine is not appropriate for sleep in older adults because of anticholinergic effects.",
      "Melatonin may be used as directed by provider."
    ],
    teach: [
      "Teach sleep hygiene: consistent bedtime, no screens, and avoid heavy meals before bed.",
      "Teach to avoid alcohol and caffeine late in the day.",
      "Teach to report loud snoring with pauses in breathing."
    ],
    redFlags: [
      "Snoring with pauses in breathing and daytime sleepiness -> evaluate for sleep apnea",
      "New confusion after starting a sleep medication -> hold and notify provider",
      "Sleep loss with depressed mood or suicidal thoughts -> assess safety"
    ],
    priority: "Use sleep hygiene first and avoid sedative-hypnotics in older adults because of fall and confusion risk."
  },
  "M11-A-020": {
    summary: "Sensory impairment of vision, hearing, taste, smell, and touch is common with aging and affects safety, communication, and independence. Nurses adapt the environment and communication to the deficit.",
    key: [
      "Vision: presbyopia, cataracts, glaucoma, macular degeneration, and diabetic retinopathy.",
      "Hearing: presbycusis, high-frequency loss first; cerumen impaction is a reversible cause.",
      "Decreased taste and smell reduce appetite and danger awareness (gas, spoiled food).",
      "Reduced touch and pain sensation raise injury and burn risk.",
      "Sensory loss can cause isolation, confusion, and falls."
    ],
    assess: [
      "Vision and hearing screening and use of aids",
      "Difficulty reading, glare, falls, and social withdrawal",
      "Ear canal for cerumen and eye redness or pain",
      "Safety hazards in the home and nutrition changes"
    ],
    care: [
      "Ensure glasses and hearing aids are clean, working, and in use.",
      "For hearing loss: face the patient, speak slowly in a low pitch, reduce background noise, and do not shout.",
      "For vision loss: orient to surroundings, provide good lighting without glare, and use contrasting colors and large print.",
      "Announce yourself on entering and describe actions for visually impaired patients.",
      "Check for cerumen impaction and refer for removal as indicated.",
      "Promote safety: remove clutter and use night lights."
    ],
    teach: [
      "Teach regular eye and hearing exams.",
      "Teach to use bright, glare-free lighting and magnifiers.",
      "Teach to check food temperature and water heater settings due to reduced sensation."
    ],
    redFlags: [
      "Sudden vision loss or curtain over vision -> emergency evaluation for retinal detachment or stroke",
      "Sudden hearing loss -> urgent provider evaluation",
      "Severe eye pain with halos and nausea -> suspect acute angle-closure glaucoma; urgent care"
    ],
    priority: "Adapt communication and the environment to the sensory deficit and protect the patient from injury."
  },
  "M11-A-024": {
    summary: "Advance care planning is the process of recording a person's wishes for future health care. The nurse supports documentation of directives and respects patient choices.",
    key: [
      "Advance directives include living will and durable power of attorney for health care (health care proxy).",
      "Do-not-resuscitate (DNR) and POLST orders must be written by a provider.",
      "Patient Self-Determination Act requires facilities to ask about advance directives on admission.",
      "Competent patients may change or revoke directives at any time.",
      "The health care proxy decides only when the patient lacks capacity.",
      "Informed consent and patient autonomy are the ethical basis."
    ],
    assess: [
      "Whether the patient has an advance directive and what it says",
      "Decision-making capacity and understanding of illness",
      "Patient values, cultural beliefs, and goals of care",
      "Family awareness and any conflict"
    ],
    care: [
      "Ask about advance directives on admission and place copies in the chart.",
      "Encourage the patient to name a health care proxy and discuss wishes with family.",
      "Refer to social work, chaplain, or ethics team for complex questions.",
      "Follow the directive and DNR orders; clarify unclear orders with the provider.",
      "Document discussions and update when the patient's condition or wishes change."
    ],
    teach: [
      "Teach that directives can be changed at any time.",
      "Teach to give copies to the proxy, provider, and family.",
      "Teach that choosing comfort care does not mean abandoning care."
    ],
    redFlags: [
      "Family requests treatment contrary to the patient's directive -> follow the patient's wishes and involve ethics or provider",
      "No DNR order but patient arrests -> start resuscitation per policy",
      "Unclear capacity -> notify provider for capacity evaluation"
    ],
    priority: "Honor the patient's documented wishes and make sure advance directives are in the chart."
  },
  "M11-A-025": {
    summary: "Functional assessment measures a person's ability to perform daily activities and is the best predictor of independence and care needs in older adults. Standard tools guide planning and referral.",
    key: [
      "Activities of daily living (ADLs): bathing, dressing, toileting, transferring, continence, feeding.",
      "Instrumental ADLs (IADLs): managing money, medications, shopping, cooking, transportation, phone use.",
      "Katz Index assesses ADLs; Lawton scale assesses IADLs.",
      "Timed Up and Go test screens gait and fall risk; longer than 12 seconds suggests risk.",
      "Decline in function may be the first sign of acute illness.",
      "Cognitive screening (MMSE, MoCA) complements functional assessment."
    ],
    assess: [
      "Ability to perform each ADL and IADL independently",
      "Gait, balance, strength, and use of assistive devices",
      "Cognition, mood, and sensory status",
      "Home environment, caregiver support, and safety"
    ],
    care: [
      "Use standardized tools and observe the patient performing tasks when possible.",
      "Encourage independence and allow the patient to do what they can.",
      "Refer to physical or occupational therapy and home care as needed.",
      "Provide adaptive equipment and home modifications.",
      "Reassess after illness, hospitalization, or medication change."
    ],
    teach: [
      "Teach use of assistive devices and energy conservation.",
      "Teach family how to help without taking over tasks.",
      "Teach home safety changes such as grab bars and lighting."
    ],
    redFlags: [
      "Sudden decline in function -> assess for acute illness or medication effect and notify provider",
      "Unsafe living situation or inability to manage medications -> arrange services",
      "Signs of neglect or self-neglect -> report to protective services"
    ],
    priority: "Assess ADLs and IADLs to determine independence level and detect sudden functional decline as a sign of illness."
  },
  "M12-A-001": {
    summary: "Basic life support (BLS) is the immediate care of cardiac or respiratory arrest using CPR, AED use, and relief of choking. Starting high-quality compressions quickly saves lives.",
    key: [
      "Check responsiveness, call for help or activate emergency response, and get an AED.",
      "Check for breathing and a pulse for no more than 10 seconds.",
      "Adult compressions: 100 to 120/min, at least 2 inches (5 cm) deep, allow full chest recoil.",
      "Compression-to-ventilation ratio is 30:2 with one rescuer; minimize interruptions.",
      "Use the AED as soon as available and follow its prompts.",
      "Chain of survival: early recognition, CPR, defibrillation, advanced care, and post-arrest care."
    ],
    assess: [
      "Unresponsiveness and absent or abnormal breathing (gasping)",
      "Carotid pulse (adults) within 10 seconds",
      "Scene safety",
      "Shockable rhythm on AED analysis"
    ],
    care: [
      "Call for help and begin compressions immediately if no pulse or no normal breathing.",
      "Place the patient supine on a firm surface and compress the lower half of the sternum.",
      "Give breaths each over 1 second with visible chest rise; avoid excessive ventilation.",
      "Attach AED and shock as advised; resume compressions right away after the shock.",
      "Rotate compressors every 2 minutes to prevent fatigue.",
      "Use the head tilt-chin lift, or jaw thrust if spinal injury is suspected."
    ],
    teach: [
      "Teach family and community members hands-only CPR.",
      "Teach AED location and use.",
      "Teach to call emergency services first when alone with an adult collapse."
    ],
    redFlags: [
      "No pulse or no normal breathing -> start CPR and use AED immediately",
      "Shockable rhythm advised -> clear the patient, deliver shock, resume compressions",
      "Pulse returns -> monitor airway, breathing, and circulation and prepare for post-arrest care"
    ],
    priority: "Start high-quality chest compressions immediately: push hard and fast at 100 to 120/min and minimize interruptions."
  },
  "M12-A-002": {
    summary: "Cardiopulmonary resuscitation (CPR) combines chest compressions and rescue breaths to maintain circulation and oxygenation during cardiac arrest. Quality and timing of compressions determine survival.",
    key: [
      "Adult: compress 2 inches (5 cm) or more, 100 to 120/min, ratio 30:2.",
      "Child: about one-third the chest depth (about 2 inches); 30:2 single rescuer, 15:2 with two rescuers.",
      "Infant: about 1.5 inches (4 cm); use two fingers for one rescuer or two thumbs encircling technique for two rescuers; 15:2 with two rescuers.",
      "Minimize pauses to under 10 seconds; avoid hyperventilation.",
      "With an advanced airway, give one breath every 6 seconds continuously with compressions.",
      "Pulse check is for no more than 10 seconds; resume CPR if no pulse."
    ],
    assess: [
      "Responsiveness, breathing, and pulse (carotid in adults, brachial in infants)",
      "Quality of compressions: depth, rate, and recoil",
      "Rhythm on monitor or AED",
      "End-tidal CO2 if available to assess CPR quality"
    ],
    care: [
      "Place the patient on a hard surface or backboard and start compressions.",
      "Allow complete recoil and avoid leaning on the chest.",
      "Switch compressors every 2 minutes.",
      "Use bag-valve-mask with oxygen when trained; give enough volume for visible chest rise.",
      "Defibrillate shockable rhythms (ventricular fibrillation, pulseless ventricular tachycardia) as soon as possible.",
      "Document times and interventions."
    ],
    teach: [
      "Teach hands-only CPR for untrained bystanders.",
      "Teach family of high-risk patients about calling emergency services.",
      "Teach CPR certification and renewal for staff."
    ],
    redFlags: [
      "Unresponsive with no pulse -> begin compressions and call code",
      "Rib fracture during CPR -> continue compressions; do not stop",
      "Return of spontaneous circulation -> assess ABCs, obtain ECG, and prepare for ICU care"
    ],
    priority: "Compress hard and fast with full recoil and minimal interruptions; do not delay for pulse checks beyond 10 seconds."
  },
  "M12-A-003": {
    summary: "Advanced cardiovascular life support (ACLS) adds rhythm recognition, defibrillation, IV medications, and airway management to BLS. Nurses must recognize shockable and non-shockable rhythms and support the code team.",
    key: [
      "Shockable rhythms: ventricular fibrillation and pulseless ventricular tachycardia; deliver defibrillation immediately.",
      "Non-shockable: asystole and pulseless electrical activity; give CPR and epinephrine and look for reversible causes.",
      "Epinephrine 1 mg IV/IO every 3 to 5 minutes in cardiac arrest.",
      "Amiodarone or lidocaine for refractory VF/pulseless VT.",
      "Reversible causes (Hs and Ts): hypovolemia, hypoxia, hydrogen ion (acidosis), hypo/hyperkalemia, hypothermia; tension pneumothorax, tamponade, toxins, thrombosis.",
      "Switch compressors every 2 minutes and check rhythm each cycle."
    ],
    assess: [
      "Cardiac rhythm and pulse at each 2-minute check",
      "Airway, ventilation, and oxygenation",
      "IV or IO access and drug timing",
      "Possible reversible cause from history and labs"
    ],
    care: [
      "Start CPR, attach monitor or defibrillator, and identify rhythm.",
      "Defibrillate shockable rhythms, then resume CPR immediately for 2 minutes.",
      "Establish IV or IO access and give epinephrine and antiarrhythmics as ordered.",
      "Maintain airway and ventilate at one breath every 6 seconds with an advanced airway.",
      "Search for and treat reversible causes.",
      "Record events and times on the code sheet; assist with post-arrest care."
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); abnormal values can cause arrest rhythms.",
      "Arterial blood gas pH 7.35-7.45 (typical range); acidosis is a reversible cause.",
      "Glucose 70-99 mg/dL fasting; check for hypoglycemia in arrest."
    ],
    meds: [
      "Epinephrine 1 mg every 3 to 5 minutes in arrest.",
      "Amiodarone 300 mg first dose, 150 mg second dose for refractory VF/pulseless VT.",
      "Atropine for symptomatic bradycardia; adenosine for stable SVT; synchronized cardioversion for unstable tachycardia with pulse."
    ],
    teach: [
      "Teach family what is happening in simple terms and provide support.",
      "Teach staff the importance of closed-loop communication in codes.",
      "Teach patients at risk about lifestyle and device therapy to prevent arrest."
    ],
    redFlags: [
      "Pulseless VT or VF -> defibrillate immediately and continue CPR",
      "Asystole or PEA -> CPR, epinephrine, and search for reversible causes",
      "Return of spontaneous circulation -> monitor, support ventilation, obtain ECG, and prepare for targeted temperature management or ICU"
    ],
    priority: "Defibrillate VF or pulseless VT immediately; for asystole or PEA give high-quality CPR and epinephrine and treat reversible causes."
  },
  "M12-A-004": {
    summary: "Pediatric advanced life support (PALS) is the systematic approach to critically ill children. Most pediatric arrests are caused by respiratory failure or shock, so early recognition is critical.",
    key: [
      "Pediatric arrest usually results from hypoxia, not primary cardiac disease.",
      "Pediatric Assessment Triangle: appearance, work of breathing, and circulation to skin.",
      "Bradycardia with poor perfusion in a child is an emergency: start CPR if heart rate is below 60/min despite oxygenation.",
      "Compression-ventilation ratio: 15:2 with two rescuers, 30:2 with one rescuer.",
      "Epinephrine is the primary drug in pediatric arrest (0.01 mg/kg IV/IO).",
      "Defibrillation dose starts at 2 J/kg for shockable rhythms; use weight-based dosing and length-based tape."
    ],
    assess: [
      "Airway, breathing effort, color, and oxygen saturation",
      "Heart rate, capillary refill, pulses, and blood pressure for age",
      "Level of consciousness (AVPU)",
      "Signs of respiratory distress: grunting, retractions, nasal flaring, head bobbing"
    ],
    care: [
      "Open airway and give oxygen; support ventilation with bag-valve-mask.",
      "Start compressions for pulse below 60/min with poor perfusion or no pulse.",
      "Obtain IV or intraosseous access quickly and give weight-based drugs.",
      "Give fluid bolus 10 to 20 mL/kg isotonic crystalloid for hypovolemic shock; reassess after each bolus.",
      "Use a length-based tape or chart for correct dosing.",
      "Provide support to parents and keep them informed."
    ],
    meds: [
      "Epinephrine 0.01 mg/kg (0.1 mL/kg of 0.1 mg/mL) IV/IO every 3 to 5 minutes.",
      "Double-check weight-based doses with another nurse to prevent overdose.",
      "Amiodarone or lidocaine for refractory VF/pulseless VT per PALS."
    ],
    teach: [
      "Teach parents infant and child CPR and choking relief.",
      "Teach prevention: car seats, water safety, safe sleep, and medication storage.",
      "Teach parents when to seek emergency care for breathing difficulty or lethargy."
    ],
    redFlags: [
      "Grunting, retractions, or cyanosis -> give oxygen and prepare to support ventilation",
      "Heart rate below 60/min with poor perfusion -> begin chest compressions",
      "Lethargy, weak pulses, and delayed capillary refill -> treat as shock and call for help"
    ],
    priority: "Treat respiratory failure and shock early in children, because oxygenation and ventilation are the first priorities."
  },
  "M12-A-006": {
    summary: "Respiratory arrest is cessation of breathing with a pulse still present. It can progress to cardiac arrest within minutes without ventilation.",
    key: [
      "Causes: opioid overdose, airway obstruction, drowning, asthma, COPD, stroke, neuromuscular disease.",
      "Patient is unresponsive with absent or ineffective breathing but has a pulse.",
      "Rescue breathing: adult 1 breath every 6 seconds (10 per minute); child or infant 1 breath every 2 to 3 seconds (20 to 30 per minute).",
      "Check pulse every 2 minutes; start CPR if pulse is absent.",
      "Naloxone reverses opioid-induced respiratory depression.",
      "Hypoxia causes bradycardia and then arrest."
    ],
    assess: [
      "Responsiveness, chest movement, and breath sounds",
      "Pulse, oxygen saturation, and skin color",
      "Pupil size and signs of overdose (pinpoint pupils)",
      "History of cause such as choking, drug use, or asthma"
    ],
    care: [
      "Call for help and open the airway with head tilt-chin lift or jaw thrust.",
      "Give rescue breaths with bag-valve-mask and 100 percent oxygen.",
      "Suction secretions and remove obstruction if seen.",
      "Prepare for intubation and mechanical ventilation.",
      "Give naloxone for suspected opioid overdose as ordered.",
      "Monitor pulse and begin CPR if pulse is lost."
    ],
    meds: [
      "Naloxone (IV, IM, intranasal) reverses opioids; watch for return of respiratory depression since naloxone wears off sooner than many opioids.",
      "Bronchodilators and epinephrine for severe asthma or anaphylaxis per orders.",
      "Avoid sedatives that worsen respiratory depression."
    ],
    teach: [
      "Teach family naloxone use for patients at risk of opioid overdose.",
      "Teach to avoid mixing opioids with alcohol and sedatives.",
      "Teach about choking prevention and early recognition of breathing problems."
    ],
    redFlags: [
      "Respiratory rate below 8 or absent with unresponsiveness -> begin ventilation and call rapid response",
      "Cyanosis and falling oxygen saturation -> give 100 percent oxygen and secure airway",
      "Loss of pulse -> start chest compressions"
    ],
    priority: "Open the airway and provide ventilation right away; breathing without a pulse needs CPR."
  },
  "M12-A-007": {
    summary: "Shock is inadequate tissue perfusion causing cellular hypoxia and organ failure. Early recognition and treatment of the type of shock is critical.",
    key: [
      "Types: hypovolemic, cardiogenic, distributive (septic, anaphylactic, neurogenic), and obstructive.",
      "Stages: compensatory (tachycardia, normal BP), progressive (falling BP, oliguria), refractory (organ failure).",
      "Early signs: restlessness, tachycardia, tachypnea, cool clammy skin, low urine output.",
      "Hypotension is a late sign.",
      "Treat the cause: fluids for hypovolemia, vasopressors and inotropes for cardiogenic or septic, epinephrine for anaphylaxis.",
      "Neurogenic shock gives hypotension with bradycardia and warm dry skin."
    ],
    assess: [
      "Heart rate, blood pressure, mean arterial pressure (goal at least 65 mmHg), respiratory rate",
      "Level of consciousness and skin temperature and color",
      "Urine output (goal at least 0.5 mL/kg/hr) and capillary refill",
      "Lactate, hemoglobin, and electrolytes"
    ],
    care: [
      "Maintain airway and give oxygen; place two large-bore IVs.",
      "Give isotonic fluids for hypovolemic or septic shock as ordered.",
      "Control external bleeding and prepare for blood products in hemorrhage.",
      "Administer vasopressors via central line when ordered and monitor titration.",
      "Position supine, legs elevated if appropriate, and keep warm.",
      "Monitor vitals, urine output, and lactate frequently."
    ],
    labs: [
      "Lactate 0.5-2.2 mmol/L (typical adult range); above 2 suggests hypoperfusion and above 4 is severe.",
      "Hemoglobin about 12-16 g/dL women and 14-18 g/dL men (typical adult range); low in hemorrhage.",
      "Urine output at least 30 mL/hour; falling output suggests worsening perfusion."
    ],
    meds: [
      "Norepinephrine is a first-line vasopressor in septic shock; monitor BP closely and watch IV site for extravasation.",
      "Epinephrine IM for anaphylaxis (adult 0.3 to 0.5 mg of 1 mg/mL).",
      "Dobutamine for cardiogenic shock with low output; monitor for arrhythmias."
    ],
    teach: [
      "Explain procedures and condition to patient and family.",
      "Teach prevention: allergen avoidance, infection control, and hydration.",
      "Teach patients with anaphylaxis history to carry epinephrine auto-injector."
    ],
    redFlags: [
      "Systolic BP below 90 or MAP below 65 with altered mental status -> activate rapid response",
      "Urine output below 30 mL/hour -> report immediately",
      "Anaphylaxis with airway swelling -> give IM epinephrine and call emergency response"
    ],
    priority: "Recognize shock early by tachycardia, restlessness, and poor perfusion, then treat the cause and restore perfusion."
  },
  "M12-A-008": {
    summary: "Sepsis is life-threatening organ dysfunction caused by a dysregulated response to infection. Early recognition and a one-hour bundle of treatment lower mortality.",
    key: [
      "Septic shock: sepsis with persistent hypotension needing vasopressors and lactate above 2 mmol/L despite fluids.",
      "Hour-1 bundle: measure lactate, obtain blood cultures before antibiotics, give broad-spectrum antibiotics, start 30 mL/kg crystalloid for hypotension or lactate of 4 or more, apply vasopressors if needed.",
      "Screening tools include SIRS criteria, qSOFA, and facility sepsis alerts.",
      "Older adults and immunocompromised patients may lack fever.",
      "Source control (drain abscess, remove infected line) is essential.",
      "Early signs: fever or hypothermia, tachycardia, tachypnea, altered mental status."
    ],
    assess: [
      "Temperature, heart rate over 90, respiratory rate over 20, blood pressure, and mental status",
      "Source of infection: wound, urine, lungs, line, abdomen",
      "Skin: warm and flushed early, cool and mottled late",
      "Urine output and lactate"
    ],
    care: [
      "Obtain blood cultures before starting antibiotics, without delaying antibiotics more than 45 minutes.",
      "Give broad-spectrum antibiotics within 1 hour of recognition.",
      "Give IV crystalloid 30 mL/kg for hypotension or lactate 4 or more.",
      "Monitor vital signs, urine output, and mental status closely; maintain MAP at least 65 mmHg.",
      "Give oxygen and prepare for vasopressors and ICU transfer.",
      "Identify and help control the source of infection."
    ],
    labs: [
      "Lactate 0.5-2.2 mmol/L (typical adult range); above 2 mmol/L suggests hypoperfusion; 4 or more is severe.",
      "WBC 4,500-11,000/mm3 (typical adult range); elevated or very low in sepsis; bands indicate left shift.",
      "Procalcitonin, creatinine, bilirubin, and platelets assess infection and organ dysfunction."
    ],
    meds: [
      "Broad-spectrum antibiotics must start within 1 hour; check allergies first.",
      "Norepinephrine is the first-line vasopressor if hypotension persists after fluids.",
      "Monitor kidney function with nephrotoxic antibiotics (vancomycin, aminoglycosides) and check drug levels."
    ],
    teach: [
      "Teach patients and family signs of infection and to seek care early.",
      "Teach wound care, hand hygiene, and completing antibiotics.",
      "Teach preventive vaccines and managing chronic disease."
    ],
    redFlags: [
      "Fever with tachycardia, hypotension, and confusion -> activate rapid response and start sepsis bundle",
      "Lactate 4 or more or persistent hypotension -> fluid resuscitation and vasopressors; ICU care",
      "Decreasing urine output or mottled skin -> escalate immediately"
    ],
    priority: "Get cultures, then give antibiotics within one hour and start fluids for suspected sepsis."
  },
  "M12-A-010": {
    summary: "Emergency triage assigns priority in the emergency department based on severity of illness, using a standardized scale such as the Emergency Severity Index (ESI). It ensures the sickest patients are seen first.",
    key: [
      "ESI levels 1 to 5: 1 requires immediate life-saving intervention; 5 is least urgent.",
      "Level 1 examples: cardiac arrest, severe respiratory distress, unresponsive patient.",
      "Level 2 high-risk: chest pain, stroke symptoms, severe pain, confusion, suspected sepsis.",
      "Levels 3 to 5 are determined by the number of resources predicted (labs, imaging, IV fluids, procedures).",
      "Triage is dynamic; reassess waiting patients for changes.",
      "Airway, breathing, and circulation problems always take priority."
    ],
    assess: [
      "Airway, breathing, circulation, and level of consciousness",
      "Vital signs, pain, and chief complaint",
      "High-risk situations: pregnancy, anticoagulants, immunosuppression, extremes of age",
      "Mechanism of injury and time of onset"
    ],
    care: [
      "Perform a rapid assessment and assign an ESI level.",
      "Send ESI 1 and 2 patients to treatment immediately.",
      "Start time-critical protocols: stroke alert, STEMI, sepsis, trauma activation.",
      "Reassess waiting patients and upgrade as needed.",
      "Communicate wait times and document triage findings."
    ],
    teach: [
      "Explain that patients are seen by severity, not arrival.",
      "Instruct waiting patients to report worsening symptoms right away.",
      "Teach about when to use emergency vs primary care."
    ],
    redFlags: [
      "Chest pain with diaphoresis -> ECG within 10 minutes and notify provider",
      "Stroke symptoms (facial droop, slurred speech, weakness) -> activate stroke alert and note last known well time",
      "Altered mental status or signs of shock -> immediate treatment bed"
    ],
    priority: "Rapidly identify life threats by ABCs and mental status and treat them first regardless of arrival order."
  },
  "M12-A-011": {
    summary: "Mass casualty triage sorts large numbers of victims quickly to save the most lives with limited resources. It uses a color-coded system such as START for adults.",
    key: [
      "Red (immediate): life-threatening but salvageable (airway compromise, severe bleeding, shock).",
      "Yellow (delayed): serious but can wait (stable fractures, burns without airway involvement).",
      "Green (minor): walking wounded with minor injuries.",
      "Black (deceased or expectant): no breathing after airway repositioning or injuries not survivable with available resources.",
      "START uses respirations (over 30/min = red), perfusion (capillary refill over 2 seconds or no radial pulse = red), and mental status (cannot follow commands = red).",
      "Spend under 60 seconds per patient; control bleeding and open airways only."
    ],
    assess: [
      "Ability to walk (walking wounded = green)",
      "Breathing: present, absent, or over 30/min",
      "Perfusion: radial pulse or capillary refill",
      "Mental status: follows simple commands"
    ],
    care: [
      "Call to move walking patients to a designated area first, then assess the rest.",
      "Reposition the airway of nonbreathing patients once; if still not breathing tag black.",
      "Tag red for respirations over 30, poor perfusion, or inability to follow commands.",
      "Control life-threatening bleeding and move on; do not start prolonged treatment during triage.",
      "Retriage periodically as conditions change.",
      "Document with tags and report to incident command."
    ],
    teach: [
      "Teach staff the triage categories and tagging system through drills.",
      "Explain to the public and families that care is prioritized by need.",
      "Teach volunteers basic roles in a disaster response."
    ],
    redFlags: [
      "Breathing over 30/min, no radial pulse, or cannot follow commands -> tag red",
      "Yellow patient deteriorates -> retriage as red",
      "Possible chemical or radiation exposure -> decontaminate before treatment"
    ],
    priority: "In mass casualty triage, treat salvageable red patients first and do the greatest good for the greatest number."
  },
  "M12-A-012": {
    summary: "Trauma assessment is a systematic evaluation of injured patients using a primary survey for life threats followed by a secondary survey. Life-threatening problems are treated as they are found.",
    key: [
      "Primary survey ABCDE: airway with cervical spine protection, breathing, circulation with hemorrhage control, disability (neuro), exposure with temperature control.",
      "Control of massive hemorrhage is addressed first in current practice before airway when bleeding is life-threatening.",
      "Maintain spinal motion restriction until spine injury is ruled out.",
      "Secondary survey is a head-to-toe exam and history (AMPLE: allergies, medications, past history, last meal, events).",
      "Use a jaw thrust, not head tilt, if cervical injury is suspected.",
      "FAST exam detects free fluid in the abdomen and around the heart."
    ],
    assess: [
      "Airway patency, work of breathing, breath sounds, and tracheal position",
      "Pulse, blood pressure, skin color, bleeding, and capillary refill",
      "Glasgow Coma Scale and pupil response",
      "Full exposure to find all injuries; log roll with spinal precautions"
    ],
    care: [
      "Control bleeding with direct pressure or tourniquet and open the airway with jaw thrust.",
      "Give oxygen, start two large-bore IVs, and give fluids or blood as ordered.",
      "Apply cervical collar and maintain spinal precautions.",
      "Keep the patient warm to prevent hypothermia, acidosis, and coagulopathy.",
      "Obtain imaging, labs, and prepare for surgery if needed.",
      "Document findings, times, and mechanism of injury."
    ],
    labs: [
      "Hemoglobin and hematocrit (typical Hgb 12-16 g/dL women, 14-18 g/dL men); may be normal early in acute bleeding.",
      "Type and crossmatch for transfusion; lactate 0.5-2.2 mmol/L (typical range) rises with shock.",
      "Blood alcohol and toxicology screens as ordered."
    ],
    teach: [
      "Teach prevention: seat belts, helmets, and avoiding drinking and driving.",
      "Teach family what to expect and provide updates.",
      "Teach post-injury wound care, activity limits, and follow-up."
    ],
    redFlags: [
      "Airway obstruction or stridor -> open airway and prepare for intubation",
      "Hypotension and tachycardia -> suspect hemorrhage; control bleeding and give blood products",
      "Falling GCS or unequal pupils -> notify provider immediately for intracranial injury"
    ],
    priority: "Follow ABCDE and control life-threatening bleeding while protecting the cervical spine."
  },
  "M12-A-013": {
    summary: "Head injury ranges from concussion to severe traumatic brain injury and can cause increased intracranial pressure. Frequent neurologic checks and prevention of secondary injury are the priorities.",
    key: [
      "Primary injury occurs at impact; secondary injury comes from hypoxia, hypotension, and swelling.",
      "Glasgow Coma Scale ranges 3 to 15; 8 or less indicates severe injury and need for airway protection.",
      "Normal ICP is about 5 to 15 mmHg; cerebral perfusion pressure should be 60 to 70 mmHg or more.",
      "Signs of basilar skull fracture: Battle sign, raccoon eyes, clear fluid (CSF) from nose or ears.",
      "Epidural hematoma: brief loss of consciousness then lucid interval, then rapid decline (arterial).",
      "Cushing triad (late): hypertension with widening pulse pressure, bradycardia, irregular respirations."
    ],
    assess: [
      "Level of consciousness, GCS, pupil size and reaction, and motor response",
      "Headache, vomiting, seizures, and behavior changes",
      "Vital signs trend and signs of increased ICP",
      "Clear drainage from nose or ears and mechanism of injury"
    ],
    care: [
      "Maintain airway, oxygenation, and cervical spine precautions.",
      "Elevate head of bed 30 degrees with head midline to promote venous drainage.",
      "Perform neurologic checks as ordered and report any decline immediately.",
      "Avoid hypoxia, hypotension, hyperthermia, and straining; cluster care and minimize stimulation.",
      "Do not suction the nose or insert nasal tubes with suspected basilar skull fracture; do not block CSF drainage.",
      "Provide seizure precautions."
    ],
    meds: [
      "Osmotic diuretics (mannitol): monitor serum osmolality, urine output, and electrolytes.",
      "Anticonvulsants (levetiracetam, phenytoin) for seizure prophylaxis as ordered.",
      "Avoid sedatives and opioids that mask neurologic changes unless ordered and monitored."
    ],
    teach: [
      "Teach family to report worsening headache, vomiting, drowsiness, or confusion.",
      "Teach concussion recovery with rest, gradual return to activity, and no contact sports until cleared.",
      "Teach helmet and seat belt use."
    ],
    redFlags: [
      "Declining level of consciousness or unequal pupils -> notify provider immediately",
      "Cushing triad -> signs of impending herniation; call rapid response",
      "Clear fluid from nose or ear -> do not pack; cover loosely and notify provider"
    ],
    priority: "Monitor neurologic status frequently and report any decline in level of consciousness immediately."
  },
  "M12-A-015": {
    summary: "Burns cause tissue damage from heat, chemicals, electricity, or radiation. Priorities are airway, fluid resuscitation, pain control, and infection prevention.",
    key: [
      "Depth: superficial (first degree), partial thickness (second), full thickness (third, painless, leathery).",
      "Rule of nines estimates total body surface area (TBSA) burned; Lund-Browder is more accurate for children.",
      "Inhalation injury signs (singed nasal hairs, hoarseness, soot) require early airway management.",
      "Parkland formula: 4 mL x kg x %TBSA of lactated Ringer in first 24 hours; half in the first 8 hours from time of burn.",
      "Example: 70 kg, 40 percent TBSA = 4 x 70 x 40 = 11,200 mL; give 5,600 mL in first 8 hours and 5,600 mL over next 16 hours.",
      "Phases: emergent (resuscitation), acute, and rehabilitation."
    ],
    assess: [
      "Airway: hoarseness, stridor, soot in mouth, carbonaceous sputum",
      "Burn depth and size; circumferential burns that may impair circulation",
      "Urine output goal 0.5 mL/kg/hr (30 to 50 mL/hr in adults)",
      "Pain, temperature, and signs of infection or compartment syndrome"
    ],
    care: [
      "Stop the burning process, remove clothing and jewelry, and cover with clean dry sheet.",
      "Give 100 percent oxygen; intubate early with inhalation injury before swelling closes the airway.",
      "Start large-bore IVs and give lactated Ringer per Parkland formula; titrate to urine output.",
      "Provide opioid analgesia IV and keep the patient warm.",
      "Apply topical antimicrobial and sterile dressings as ordered; use strict aseptic technique.",
      "Provide high-calorie, high-protein nutrition and monitor for infection."
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); rises early from cell destruction.",
      "Carboxyhemoglobin above 10 percent suggests carbon monoxide poisoning; pulse oximetry may be falsely normal.",
      "Hematocrit rises with fluid loss; monitor sodium, glucose, and albumin."
    ],
    meds: [
      "Silver sulfadiazine: avoid with sulfa allergy; monitor WBC.",
      "Opioid analgesics IV for pain, titrated carefully; tetanus prophylaxis as needed.",
      "100 percent oxygen for carbon monoxide poisoning."
    ],
    teach: [
      "Teach wound care, signs of infection, and pressure garment use.",
      "Teach about nutrition, range-of-motion exercises, and scar management.",
      "Teach fire safety and scald prevention."
    ],
    redFlags: [
      "Hoarseness, stridor, or soot around nose or mouth -> airway emergency; call for intubation",
      "Urine output below 0.5 mL/kg/hr -> increase fluids per protocol and notify provider",
      "Circumferential burn with loss of distal pulses -> suspect compartment syndrome; notify provider for escharotomy"
    ],
    priority: "Secure the airway first in suspected inhalation injury, then begin fluid resuscitation using the Parkland formula."
  },
  "M12-A-016": {
    summary: "Poisoning is harm from ingestion, inhalation, injection, or skin contact with a toxic substance. Care involves stabilizing airway, breathing, and circulation, then identifying the poison and giving the specific antidote.",
    key: [
      "Call Poison Control (1-800-222-1222 in the US) for guidance.",
      "Do not induce vomiting; do not give anything by mouth unless directed.",
      "Activated charcoal may be given within 1 to 2 hours for some ingestions if airway is protected; not for caustics, alcohols, or metals like lithium and iron.",
      "Key antidotes: acetaminophen (acetylcysteine), opioids (naloxone), warfarin (vitamin K), iron (deferoxamine), organophosphates (atropine and pralidoxime).",
      "Keep the container or substance for identification."
    ],
    assess: [
      "Substance, amount, time, and route of exposure",
      "Airway, breathing, circulation, and level of consciousness",
      "Toxidrome clues: pupils, heart rate, temperature, skin, and mental status",
      "Burns around the mouth with caustic ingestion"
    ],
    care: [
      "Support airway, breathing, and circulation and give oxygen.",
      "Contact Poison Control and follow instructions.",
      "Remove contaminated clothing and irrigate skin or eyes with water for exposures.",
      "Administer antidote or charcoal as ordered after the airway is secure.",
      "Monitor vital signs, ECG, and level of consciousness.",
      "Assess for intentional ingestion and ensure psychiatric evaluation and safety."
    ],
    labs: [
      "Acetaminophen level at 4 hours after ingestion plotted on nomogram; liver enzymes AST and ALT monitored.",
      "Serum drug levels, ABG, electrolytes, and ECG as indicated.",
      "Toxicology screens as ordered."
    ],
    meds: [
      "Acetylcysteine for acetaminophen toxicity; most effective if started within 8 hours.",
      "Activated charcoal: ensure airway protection to avoid aspiration.",
      "Antidotes must match the poison; verify with Poison Control."
    ],
    teach: [
      "Teach to store medications and chemicals locked and in original containers.",
      "Teach families to call Poison Control right away and not to induce vomiting.",
      "Teach to post the Poison Control number near phones."
    ],
    redFlags: [
      "Decreased level of consciousness or respiratory depression -> secure airway and call for help",
      "Corrosive ingestion with drooling or stridor -> airway emergency; keep NPO, do not induce vomiting",
      "Intentional ingestion -> maintain one-to-one observation and safety"
    ],
    priority: "Stabilize airway, breathing, and circulation first, then contact Poison Control and give the specific antidote."
  },
  "M12-A-017": {
    summary: "Drug overdose is toxic effect from excessive drug dose, accidental or intentional. Recognizing the toxidrome and giving the specific reversal agent quickly can save lives.",
    key: [
      "Opioid overdose: respiratory depression, pinpoint pupils, decreased consciousness; antidote naloxone.",
      "Acetaminophen overdose can be silent early then cause liver failure; antidote acetylcysteine.",
      "Benzodiazepine overdose: sedation and respiratory depression; flumazenil is used cautiously because it can cause seizures.",
      "Stimulants (cocaine, amphetamines): agitation, hypertension, tachycardia, hyperthermia, seizures.",
      "Salicylate overdose: tinnitus, hyperventilation, fever, metabolic acidosis; treat with sodium bicarbonate.",
      "Always consider co-ingestions and intentional overdose."
    ],
    assess: [
      "Substance, dose, time, and route; check for pill bottles",
      "Respiratory rate, oxygen saturation, level of consciousness, and pupils",
      "Vital signs, temperature, and ECG",
      "Suicidal thoughts and mental health history"
    ],
    care: [
      "Maintain airway and ventilation; use bag-valve-mask if respirations are inadequate.",
      "Give naloxone for suspected opioid overdose and repeat as needed.",
      "Monitor continuously because naloxone may wear off before the opioid.",
      "Obtain acetaminophen and salicylate levels, ECG, and toxicology as ordered.",
      "Administer activated charcoal if ordered and the airway is protected.",
      "Ensure safety and psychiatric evaluation for intentional overdose."
    ],
    labs: [
      "Acetaminophen level 4 hours post ingestion on nomogram; AST and ALT to monitor liver injury.",
      "Salicylate level and ABG; metabolic acidosis with respiratory alkalosis is typical.",
      "Glucose, electrolytes, and creatinine."
    ],
    meds: [
      "Naloxone: opioid antidote; monitor for recurrent respiratory depression and precipitated withdrawal.",
      "Acetylcysteine for acetaminophen; flumazenil for benzodiazepines only with caution due to seizure risk.",
      "Sodium bicarbonate for salicylate toxicity as ordered."
    ],
    teach: [
      "Teach family naloxone use and overdose recognition.",
      "Teach safe medication storage and avoiding drug combinations.",
      "Provide resources for substance use treatment and crisis lines."
    ],
    redFlags: [
      "Respiratory rate below 8 or unresponsive -> ventilate and give naloxone",
      "Seizures or arrhythmia -> call rapid response and treat per protocol",
      "Intentional overdose -> start suicide precautions and notify provider"
    ],
    priority: "Support airway and breathing and give the specific antidote, such as naloxone for opioids, while watching for return of symptoms."
  },
  "M12-A-018": {
    summary: "Snake bites can cause local tissue damage, bleeding disorders, and neurotoxicity depending on the species. Rapid transport, immobilization, and antivenom are key.",
    key: [
      "Pit viper bites (rattlesnake, copperhead, cottonmouth) cause pain, swelling, and bleeding problems.",
      "Coral snake venom is neurotoxic with delayed onset and little local pain.",
      "Keep the patient calm and the bitten extremity immobilized at about heart level.",
      "Do not apply ice, tourniquet, cut or suck the wound; do not give alcohol.",
      "Antivenom is given for significant envenomation; test for allergy per protocol.",
      "Mark the edge of swelling with time and measure circumference regularly."
    ],
    assess: [
      "Time of bite, snake description, and location of the bite",
      "Fang marks, swelling progression, pain, and bruising",
      "Coagulation abnormalities: bleeding gums, hematuria",
      "Neurologic signs: ptosis, weakness, difficulty breathing"
    ],
    care: [
      "Move away from the snake, keep the patient still and calm, and call emergency services.",
      "Remove rings and tight clothing before swelling develops.",
      "Immobilize the limb at or slightly below heart level and mark swelling edge with time.",
      "Establish IV access and monitor vitals; give analgesia (avoid NSAIDs due to bleeding).",
      "Give antivenom as ordered and watch for anaphylaxis and serum sickness.",
      "Update tetanus immunization."
    ],
    labs: [
      "Platelets 150,000-400,000/mm3 (typical adult range); falls with envenomation.",
      "PT/INR and fibrinogen to detect coagulopathy; INR 0.8-1.2 normal.",
      "Creatine kinase and renal function for muscle and kidney injury."
    ],
    meds: [
      "Antivenom (crotalidae polyvalent immune fab): monitor for allergic reaction and recurrent coagulopathy.",
      "Avoid NSAIDs and aspirin due to bleeding risk.",
      "Tetanus booster if not up to date."
    ],
    teach: [
      "Teach to avoid handling snakes and to wear boots outdoors.",
      "Teach not to use ice, tourniquets, or suction and to seek emergency care immediately.",
      "Teach watching for delayed bleeding or serum sickness after antivenom."
    ],
    redFlags: [
      "Rapid swelling, bleeding, or low platelets -> prepare for antivenom and notify provider",
      "Difficulty breathing or drooping eyelids -> neurotoxic envenomation; support airway",
      "Hives, wheezing, or hypotension during antivenom -> stop infusion and treat anaphylaxis"
    ],
    priority: "Keep the patient calm with the limb immobilized and get to emergency care for antivenom; do not use ice, tourniquets, or suction."
  },
  "M12-A-019": {
    summary: "Heat stroke is a life-threatening hyperthermia emergency with core temperature above 40 C (104 F) and central nervous system dysfunction. Rapid cooling is the priority.",
    key: [
      "Exertional or classic (older adults, chronic illness, no air conditioning).",
      "Core temperature above 40 C (104 F) with confusion, seizures, or coma.",
      "Skin may be hot and dry or sweaty in exertional cases.",
      "Heat exhaustion (heavy sweating, weakness, normal mentation) can progress to heat stroke.",
      "Complications: rhabdomyolysis, kidney failure, DIC, and multi-organ failure.",
      "Do not give antipyretics; they are ineffective for heat stroke."
    ],
    assess: [
      "Core (rectal) temperature",
      "Mental status, seizures, and neurologic changes",
      "Heart rate, blood pressure, and respiratory rate",
      "Skin, urine color (dark urine suggests rhabdomyolysis), and urine output"
    ],
    care: [
      "Move to a cool environment and remove clothing.",
      "Cool rapidly: cold water immersion if possible, or ice packs to neck, axillae, and groin with fans and cool mist.",
      "Give IV isotonic fluids as ordered and monitor urine output.",
      "Stop active cooling at about 38.5 to 39 C (101 to 102 F) to prevent overshoot hypothermia.",
      "Monitor core temperature, ECG, and labs; treat seizures.",
      "Maintain airway and give oxygen."
    ],
    labs: [
      "Creatine kinase elevated in rhabdomyolysis (normal about 30-200 U/L typical adult range).",
      "Creatinine 0.6-1.2 mg/dL and potassium 3.5-5.0 mEq/L (typical adult ranges); monitor for kidney injury and hyperkalemia.",
      "Sodium, liver enzymes, and coagulation studies."
    ],
    teach: [
      "Teach to hydrate before, during, and after heat exposure and avoid peak heat.",
      "Teach to wear light, loose clothing and take breaks in shade.",
      "Teach never to leave children or pets in parked cars and to check on older adults during heat waves."
    ],
    redFlags: [
      "Temperature above 40 C with confusion or seizure -> start immediate cooling and call emergency services",
      "Dark urine or falling urine output -> suspect rhabdomyolysis and kidney injury; notify provider",
      "Hypotension or arrhythmia -> give fluids and monitor ECG"
    ],
    priority: "Cool the patient as rapidly as possible, because delay in lowering core temperature increases mortality."
  },
  "M12-A-020": {
    summary: "Hypothermia is a core body temperature below 35 C (95 F). Handle the patient gently, rewarm appropriately, and monitor the heart because severe hypothermia causes arrhythmias.",
    key: [
      "Mild 32-35 C (90-95 F): shivering, tachycardia. Moderate 28-32 C: shivering stops, confusion, bradycardia. Severe below 28 C: unresponsive, arrhythmias.",
      "Older adults, infants, alcohol users, and outdoor exposure are at higher risk.",
      "Rough handling can trigger ventricular fibrillation in severe hypothermia.",
      "Passive external rewarming for mild; active external (warm blankets, forced warm air) and active internal (warm IV fluids, warmed oxygen) for moderate to severe.",
      "Rewarm the trunk first, not the extremities, to avoid rewarming shock (afterdrop).",
      "Continue CPR until the patient is warm; the patient is not dead until warm and dead."
    ],
    assess: [
      "Core temperature (rectal or esophageal) using low-reading thermometer",
      "Level of consciousness, heart rate, rhythm, and respiratory rate",
      "Skin color and temperature, and signs of frostbite",
      "Glucose and electrolytes"
    ],
    care: [
      "Handle gently, remove wet clothing, and insulate with blankets.",
      "Apply heat to the trunk, such as heated blankets and forced warm air.",
      "Give warm IV fluids (about 40 to 42 C) and warmed humidified oxygen as ordered.",
      "Monitor ECG continuously for bradycardia and ventricular arrhythmias.",
      "Check pulse for up to 60 seconds in severe hypothermia before starting CPR.",
      "Avoid vigorous rubbing and avoid direct heat on skin that could cause burns."
    ],
    labs: [
      "Glucose 70-99 mg/dL fasting (typical range); hypoglycemia is common.",
      "Potassium 3.5-5.0 mEq/L (typical adult range) and ABG; correct abnormalities with caution.",
      "Core temperature below 35 C (95 F) defines hypothermia."
    ],
    teach: [
      "Teach to dress in layers and keep dry in cold weather.",
      "Teach to avoid alcohol in the cold and to recognize early signs like shivering and confusion.",
      "Teach heating safety for older adults and infants at home."
    ],
    redFlags: [
      "Ventricular fibrillation or severe bradycardia -> follow ACLS and continue rewarming",
      "No shivering with confusion -> moderate to severe hypothermia; active rewarming and call emergency",
      "Rewarming shock (hypotension as peripheral vessels dilate) -> rewarm the trunk first and monitor"
    ],
    priority: "Handle gently, rewarm the core first, and continue resuscitation until the patient is warm."
  },
  "M12-A-021": {
    summary: "Drowning is respiratory impairment from submersion or immersion in liquid. Immediate ventilation and oxygenation are the priority because hypoxia is the main cause of death.",
    key: [
      "Hypoxia is the main injury; start with rescue breaths before compressions in drowning victims (A-B-C approach).",
      "Rescue breathing may begin in the water if the rescuer is trained and it is safe.",
      "Do not attempt abdominal thrusts to remove water.",
      "Suspect cervical spine injury after diving or trauma.",
      "Cold water may extend survival; continue resuscitation.",
      "All drowning victims, even if recovered, need medical evaluation due to risk of delayed lung injury."
    ],
    assess: [
      "Responsiveness, breathing, and pulse",
      "Oxygen saturation, lung sounds, and cough",
      "Temperature and signs of hypothermia",
      "Mechanism: diving, alcohol use, seizure, boating, and duration of submersion"
    ],
    care: [
      "Call for help and remove the patient from water safely.",
      "Give 2 rescue breaths first, then start CPR if no pulse; use AED when available.",
      "Give 100 percent oxygen and prepare for intubation and ventilation if needed.",
      "Protect cervical spine when trauma is suspected.",
      "Remove wet clothing and rewarm; monitor temperature.",
      "Admit for observation and monitor for pulmonary complications."
    ],
    teach: [
      "Teach water safety: constant supervision of children, fencing pools, and life jackets.",
      "Teach CPR to family members and caregivers.",
      "Teach to avoid alcohol around water and not to swim alone."
    ],
    redFlags: [
      "No breathing or pulse -> start rescue breaths and CPR immediately",
      "Persistent cough, dyspnea, or low saturation after rescue -> hospital evaluation for pulmonary edema",
      "Hypothermia with arrhythmia -> follow ACLS and active rewarming"
    ],
    priority: "Provide ventilation and oxygen immediately since drowning arrest is caused by hypoxia."
  },
  "M12-A-022": {
    summary: "Near drowning is survival after a submersion event with respiratory impairment. Patients can deteriorate hours later from aspiration injury, so observation is required.",
    key: [
      "Even awake and breathing survivors can develop delayed pulmonary edema, ARDS, or pneumonia.",
      "Observe for at least several hours and often admit per protocol.",
      "Aspiration of fresh or salt water damages surfactant and alveoli.",
      "Check for hypothermia and cervical spine injury.",
      "Monitor oxygen saturation and keep it at or above 94 percent."
    ],
    assess: [
      "Respiratory rate, effort, oxygen saturation, and lung sounds (crackles, wheezes)",
      "Level of consciousness and neurologic status",
      "Temperature and heart rhythm",
      "Cough, pink frothy sputum, and chest pain"
    ],
    care: [
      "Give oxygen and consider CPAP or mechanical ventilation as ordered.",
      "Monitor continuously with pulse oximetry and cardiac monitor.",
      "Obtain chest x-ray and ABG as ordered.",
      "Rewarm if hypothermic and maintain cervical spine precautions if indicated.",
      "Position with head of bed elevated for comfort and ventilation.",
      "Provide emotional support to patient and family."
    ],
    labs: [
      "Arterial blood gas: PaO2 80-100 mmHg and pH 7.35-7.45 (typical adult ranges); low PaO2 indicates hypoxemia.",
      "Oxygen saturation 95-100 percent typical; keep at 94 percent or higher.",
      "Electrolytes and creatinine to assess injury."
    ],
    teach: [
      "Teach family that symptoms can appear hours later and to return if breathing worsens.",
      "Teach water safety and supervision.",
      "Teach CPR to caregivers."
    ],
    redFlags: [
      "Increasing dyspnea, cough, or falling oxygen saturation -> notify provider and prepare for ventilatory support",
      "Pink frothy sputum -> suspect pulmonary edema; give oxygen and call for help",
      "Decreased level of consciousness -> check airway, oxygenation, and glucose"
    ],
    priority: "Monitor closely for delayed respiratory deterioration even if the patient looks well initially."
  },
  "M12-A-023": {
    summary: "Electrical injuries range from minor burns to cardiac arrest and deep tissue destruction. Scene safety and cardiac monitoring are priorities because visible skin damage underestimates internal injury.",
    key: [
      "Ensure the power source is off before touching the victim to avoid a second victim.",
      "Entry and exit wounds suggest deeper tissue damage along the current path.",
      "Cardiac arrhythmias and arrest (ventricular fibrillation, asystole) can occur; start CPR and defibrillate.",
      "Muscle injury can cause rhabdomyolysis, myoglobinuria, and acute kidney injury.",
      "Alternating current causes tetanic muscle contraction that may prevent letting go.",
      "Lightning strikes cause cardiac and respiratory arrest; treat the apparently dead first in multiple victims."
    ],
    assess: [
      "Scene safety, airway, breathing, and circulation",
      "ECG for arrhythmias and cardiac monitoring",
      "Entry and exit wounds, fractures, and neurologic deficits",
      "Urine color (dark red or brown) and output"
    ],
    care: [
      "Turn off the power source; do not touch the victim until it is safe.",
      "Start CPR and use AED if there is no pulse.",
      "Apply continuous cardiac monitoring and obtain a 12-lead ECG.",
      "Give IV fluids to maintain urine output and flush myoglobin as ordered (often goal 100 mL/hr or more in adults).",
      "Assess for spinal and fracture injury after fall or muscle contraction and provide wound care.",
      "Give tetanus prophylaxis as indicated."
    ],
    labs: [
      "Creatine kinase elevated in muscle damage (typical adult range about 30-200 U/L).",
      "Potassium 3.5-5.0 mEq/L (typical adult range); high from cell destruction.",
      "Creatinine 0.6-1.2 mg/dL and urine myoglobin; ECG and troponin as ordered."
    ],
    teach: [
      "Teach electrical safety: avoid wet contact, use ground-fault circuit interrupters, and cover outlets for children.",
      "Teach to avoid power lines and to call 911 for downed lines.",
      "Teach to report delayed symptoms such as palpitations, numbness, or vision changes."
    ],
    redFlags: [
      "Pulseless victim -> begin CPR and defibrillate",
      "Dark red or brown urine -> suspect myoglobinuria; increase fluids and notify provider",
      "Arrhythmia on monitor -> notify provider and treat per ACLS"
    ],
    priority: "Make sure the scene is safe, then assess and monitor the heart because internal injury exceeds visible burns."
  },
  "M12-A-024": {
    summary: "Chest trauma includes rib fractures, pneumothorax, hemothorax, flail chest, cardiac tamponade, and pulmonary contusion. Several are immediately life-threatening and require rapid recognition.",
    key: [
      "Tension pneumothorax: tracheal deviation away from affected side, absent breath sounds, distended neck veins, hypotension; needs immediate needle decompression.",
      "Open pneumothorax (sucking chest wound): cover with a dressing taped on three sides.",
      "Flail chest: paradoxical chest wall movement; treat with oxygen, analgesia, and ventilation support.",
      "Cardiac tamponade: Beck triad (hypotension, muffled heart sounds, distended neck veins); needs pericardiocentesis.",
      "Hemothorax: dullness to percussion, decreased breath sounds; chest tube drains blood.",
      "Rib fractures cause pain and shallow breathing, leading to atelectasis and pneumonia."
    ],
    assess: [
      "Respiratory rate, work of breathing, oxygen saturation, and chest wall movement",
      "Breath sounds, tracheal position, and neck veins",
      "Blood pressure, heart sounds, and pulse",
      "Subcutaneous emphysema and bruising"
    ],
    care: [
      "Maintain airway and give high-flow oxygen; prepare for intubation if needed.",
      "Seal an open chest wound with an occlusive dressing taped on three sides.",
      "Prepare for needle decompression or chest tube insertion as ordered.",
      "Place a chest tube to water-seal drainage with suction as ordered; keep system below chest level and upright.",
      "Provide effective pain relief to allow deep breathing and coughing.",
      "Monitor chest tube drainage and report more than 200 mL/hr or sudden change."
    ],
    meds: [
      "Opioids or regional blocks for rib fracture pain; monitor respiratory status.",
      "Monitor for respiratory depression and splinting that leads to atelectasis.",
      "Blood products for hemothorax with hemodynamic instability."
    ],
    teach: [
      "Teach deep breathing, coughing, and splinting the chest when coughing.",
      "Teach to report increasing shortness of breath or fever.",
      "Teach chest tube care and that the system must stay below chest level."
    ],
    redFlags: [
      "Tracheal deviation, absent breath sounds, and hypotension -> tension pneumothorax; immediate decompression",
      "Muffled heart sounds with distended neck veins and hypotension -> cardiac tamponade; call for emergency intervention",
      "Chest tube drainage over 200 mL/hr or sudden cessation with distress -> notify provider immediately"
    ],
    priority: "Recognize tension pneumothorax and tamponade immediately, as both need rapid decompression to prevent death."
  },
  "M12-A-025": {
    summary: "Abdominal trauma can cause hidden bleeding from solid organs such as the spleen and liver, or contamination from hollow organ rupture. Frequent reassessment is essential because signs can develop late.",
    key: [
      "Blunt trauma commonly injures spleen and liver; penetrating trauma injures hollow organs and vessels.",
      "Signs of internal bleeding: hypotension, tachycardia, distension, rigidity, and referred pain.",
      "Kehr sign (left shoulder pain) suggests splenic injury; Cullen and Grey Turner signs suggest retroperitoneal bleeding.",
      "Do not remove an impaled object; stabilize it in place.",
      "For evisceration, cover organs with sterile saline-moistened dressing; do not push them back in.",
      "FAST exam, CT, and diagnostic peritoneal lavage help diagnose; unstable patients go to surgery."
    ],
    assess: [
      "Vital signs and signs of hypovolemic shock",
      "Abdominal pain, distension, rigidity, guarding, and rebound tenderness",
      "Bruising: seat belt sign, flank ecchymosis",
      "Bowel sounds, blood in urine, and mechanism of injury"
    ],
    care: [
      "Maintain airway and give oxygen; start two large-bore IVs and give fluids or blood as ordered.",
      "Keep the patient NPO and prepare for surgery.",
      "Stabilize impaled objects with bulky dressings and do not remove them.",
      "Cover eviscerated bowel with moist sterile saline dressing.",
      "Place a nasogastric tube and urinary catheter as ordered (check for contraindications such as blood at urethral meatus before catheterizing).",
      "Monitor vital signs, girth, and hematocrit frequently."
    ],
    labs: [
      "Hemoglobin and hematocrit (typical Hgb 12-16 g/dL women, 14-18 g/dL men); may not drop until after fluid resuscitation.",
      "Type and crossmatch; amylase 30-110 U/L and lipase 0-160 U/L (typical adult ranges) rise with pancreatic injury.",
      "AST and ALT rise with liver injury; urinalysis shows hematuria with renal or bladder injury."
    ],
    teach: [
      "Teach seat belt use and safe driving.",
      "Teach after splenectomy: vaccinations and prompt reporting of fever due to infection risk.",
      "Teach to report increasing abdominal pain, fever, or bleeding after discharge."
    ],
    redFlags: [
      "Hypotension, tachycardia, and distended rigid abdomen -> hemorrhage; activate trauma team and prepare for surgery",
      "Impaled object -> do not remove; stabilize and notify provider",
      "Blood at urethral meatus -> do not insert urinary catheter; notify provider"
    ],
    priority: "Suspect hidden internal bleeding, treat shock, keep NPO, and never remove an impaled object."
  },
};
