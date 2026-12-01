import type { Brief } from "../index";

export const BRIEFS_09: Record<string, Brief> = {
  "M05-E-023": {
    summary: "Newborn screening is a set of state-mandated blood, hearing and heart tests that detect treatable congenital conditions before symptoms appear. Early detection prevents intellectual disability and death.",
    key: [
      "Heel-stick blood spot is collected at 24-48 hours of age, after the newborn has had protein feeding for at least 24 hours",
      "Panels vary by state but include PKU, congenital hypothyroidism, galactosemia, cystic fibrosis, sickle cell disease and MSUD",
      "Critical congenital heart disease (CCHD) screen is pulse oximetry on the right hand and one foot at 24 hours or later",
      "Universal hearing screen (otoacoustic emissions or ABR) is done before discharge, ideally by 1 month of age",
      "A sample taken before 24 hours may need to be repeated, especially for PKU"
    ],
    assess: [
      "Newborn discharged before 24 hours of age needs a documented repeat screen plan",
      "Preterm, transfused or NPO/TPN infants can have false results and need repeat testing",
      "Pulse oximetry < 90% or a >3% difference between hand and foot is a failed CCHD screen",
      "Family history of metabolic disease, deafness or sickle cell disease raises concern"
    ],
    care: [
      "Warm the heel, puncture the lateral heel, fill every circle on the filter card completely and let it air dry",
      "Label and send the card to the state lab promptly; do not stack wet cards",
      "Document the collection time, feeding status and any transfusion or antibiotic exposure",
      "Provide comfort measures such as swaddling, skin-to-skin contact or sucrose during the heel stick",
      "Notify the provider immediately of any abnormal or unsatisfactory result and arrange follow-up testing",
      "Educate parents about how and when they will receive results"
    ],
    teach: [
      "Explain that screening tests detect disease early, but a positive screen is not a diagnosis",
      "Parents must follow up promptly if told the repeat test is needed",
      "Keep the pediatrician appointment and bring any hearing screening results",
      "Continue breast milk or formula feeding to support accurate testing"
    ],
    redFlags: [
      "Failed CCHD screen -> notify provider and prepare for echocardiogram",
      "Poor feeding, vomiting, lethargy or jaundice in a screened infant -> suspect metabolic disease and report at once",
      "Missed or lost screening card -> repeat the screen before discharge or per policy"
    ],
    priority: "Collect the heel-stick sample at 24-48 hours after feeding begins, and make sure every abnormal result is followed up quickly."
  },
  "M05-E-024": {
    summary: "Phenylketonuria (PKU) is an autosomal recessive deficiency of phenylalanine hydroxylase that causes phenylalanine to build up and damage the brain. Early dietary control prevents intellectual disability.",
    key: [
      "Autosomal recessive disorder; the enzyme phenylalanine hydroxylase is deficient so phenylalanine cannot convert to tyrosine",
      "Screen with a heel stick after 24 hours of protein feeding; sample before 24 hours may give a false negative",
      "Treatment is a lifelong low-phenylalanine diet with special phenylalanine-free formula",
      "Tyrosine becomes an essential amino acid and may need supplementation",
      "Maternal PKU: women with PKU must control phenylalanine before and during pregnancy to protect the fetus"
    ],
    assess: [
      "Untreated: musty or mousy body odor, fair skin and light hair, eczema",
      "Vomiting, irritability, seizures, microcephaly and developmental delay if untreated",
      "Serum phenylalanine level above treatment goal"
    ],
    labs: [
      "Normal blood phenylalanine < 2 mg/dL (typical adult range)",
      "Treatment goal is usually 2-6 mg/dL; higher values need diet adjustment and provider notification",
      "Repeat the screen if drawn before 24 hours of age or after TPN"
    ],
    care: [
      "Ensure the screening blood is drawn after protein feeding has started, then confirm any positive result quickly",
      "Start the phenylalanine-restricted diet as prescribed by the provider and dietitian",
      "Avoid high-protein foods: meat, fish, eggs, dairy, nuts, legumes",
      "Avoid aspartame (artificial sweetener) because it contains phenylalanine",
      "Monitor growth, development and periodic blood phenylalanine levels",
      "Refer families to a metabolic specialist and dietitian"
    ],
    teach: [
      "The diet is lifelong; stopping it can cause neurologic damage",
      "Read labels and avoid products containing aspartame (diet sodas, sugar-free gum)",
      "Special medical formula is the main protein source; low-protein fruits, vegetables and special foods are allowed",
      "Women with PKU should plan pregnancies and follow the diet strictly before conception"
    ],
    redFlags: [
      "Seizures, severe vomiting or lethargy -> notify the provider immediately",
      "Persistently elevated phenylalanine levels -> report and review diet adherence",
      "Developmental delay or behavior change -> refer for evaluation"
    ],
    priority: "Restrict dietary phenylalanine for life, including aspartame, and keep blood phenylalanine in the target range."
  },
  "M05-E-025": {
    summary: "Newborn congenital disorders are structural or functional abnormalities present at birth, such as hip dysplasia, clubfoot, cleft lip and palate, and neural tube defects. The nurse recognizes them early and protects airway, nutrition and bonding.",
    key: [
      "Developmental dysplasia of the hip: Ortolani and Barlow tests, extra gluteal folds; treat with a Pavlik harness",
      "Cleft lip/palate: feeding and airway are the priorities; use special nipples and upright feeding; surgical repair later",
      "Esophageal atresia/TE fistula: the 3 Cs are coughing, choking, cyanosis with feeds; keep NPO",
      "Neural tube defects (spina bifida): cover the sac with a sterile moist saline dressing; use latex-free supplies",
      "Clubfoot is treated with serial casting; imperforate anus and hypospadias need surgical repair (do not circumcise hypospadias)"
    ],
    assess: [
      "Asymmetric thigh folds, limited hip abduction or a clunk with hip testing",
      "Excessive drooling, frothing and respiratory distress with the first feeding",
      "Visible gap in lip or palate; poor suck and nasal regurgitation",
      "No meconium passage in 24-48 hours, or absent anal opening",
      "Visible spinal sac or dimple with a tuft of hair"
    ],
    care: [
      "Maintain airway first: position upright or side-lying and suction as needed",
      "Keep the infant NPO and notify the provider immediately with suspected TE fistula",
      "Protect the neural tube sac with a moist sterile dressing; position prone or side-lying and prevent skin breakdown",
      "Use a Pavlik harness as prescribed; check skin and teach correct application",
      "Provide emotional support and promote bonding with the parents",
      "Latex precautions for neural tube defects"
    ],
    teach: [
      "Feeding techniques for cleft lip/palate: burp frequently and use special bottles",
      "Pavlik harness stays on 23-24 hours a day; skin care under straps; avoid powders and lotions",
      "Folic acid before and during pregnancy helps prevent neural tube defects",
      "Surgery timing and follow-up with specialists"
    ],
    redFlags: [
      "Choking, cyanosis or coughing with feeding -> stop feeding and call for help",
      "Ruptured or leaking spinal sac -> cover with sterile saline dressing and notify the provider",
      "Bilious vomiting or abdominal distention -> suspect obstruction and report urgently"
    ],
    priority: "Protect the airway and keep the infant NPO if choking or cyanosis occurs with feeding, then notify the provider."
  },
  "M06-A-001": {
    summary: "Polycystic ovary syndrome (PCOS) is a common endocrine disorder with anovulation, hyperandrogenism and often insulin resistance. It increases the risk of infertility, type 2 diabetes and endometrial cancer.",
    key: [
      "Diagnosis needs two of three: irregular or absent ovulation, signs of high androgens, polycystic ovaries on ultrasound",
      "Insulin resistance and obesity are common and drive androgen excess",
      "Chronic anovulation with unopposed estrogen raises the risk of endometrial hyperplasia and cancer",
      "Higher risk of type 2 diabetes, hypertension, dyslipidemia and sleep apnea",
      "Weight loss of 5-10% can restore ovulation in overweight women"
    ],
    assess: [
      "Oligomenorrhea or amenorrhea",
      "Hirsutism, acne, male-pattern hair thinning",
      "Obesity, acanthosis nigricans (dark velvety skin patches)",
      "Difficulty conceiving"
    ],
    labs: [
      "Elevated total or free testosterone (typical adult range varies; elevated indicates hyperandrogenism)",
      "Fasting glucose 70-99 mg/dL (typical adult range); 100-125 is prediabetes",
      "Rule out pregnancy, thyroid disease and hyperprolactinemia"
    ],
    meds: [
      "Combined oral contraceptives regulate cycles and reduce androgens; check for contraindications such as smoking or clot history",
      "Metformin improves insulin resistance; monitor GI effects and hold with contrast or renal impairment",
      "Clomiphene or letrozole induce ovulation; warn about multiple births",
      "Spironolactone reduces hirsutism; avoid pregnancy while taking it"
    ],
    care: [
      "Promote weight loss through diet and exercise",
      "Screen for diabetes, hypertension and lipids",
      "Administer prescribed medications and teach adherence",
      "Provide emotional support for body image and fertility concerns",
      "Encourage cycle regulation to protect the endometrium"
    ],
    teach: [
      "Report fewer than four periods a year; unopposed estrogen raises uterine cancer risk",
      "Lifestyle changes improve symptoms and fertility",
      "Hair removal options and medications take months to work",
      "Use contraception while taking spironolactone or if pregnancy is not desired"
    ],
    redFlags: [
      "Prolonged heavy bleeding after months of amenorrhea -> notify the provider",
      "Symptoms of hyperglycemia -> check glucose and report",
      "Depression or anxiety -> screen and refer"
    ],
    priority: "Lifestyle weight loss plus cycle regulation reduces long-term risks, so teach every PCOS patient about diabetes and endometrial cancer risk."
  },
  "M06-A-002": {
    summary: "Endometriosis is endometrial-like tissue growing outside the uterus, causing pelvic pain, painful periods and infertility. Definitive diagnosis is by laparoscopy.",
    key: [
      "Ectopic endometrial tissue responds to hormones, bleeds cyclically and causes inflammation and adhesions",
      "Common sites: ovaries (endometriomas), fallopian tubes, pelvic peritoneum, cul-de-sac",
      "Symptoms may not match disease severity",
      "Laparoscopy confirms the diagnosis; treatment is pain control, hormonal suppression or surgery",
      "A leading cause of infertility"
    ],
    assess: [
      "Severe dysmenorrhea that starts before menses and lasts through it",
      "Dyspareunia, pain with defecation or urination during menses",
      "Chronic pelvic pain, heavy bleeding",
      "Difficulty conceiving"
    ],
    care: [
      "Assess pain using a standard scale and track its relation to menstrual cycles",
      "Administer NSAIDs early in the pain cycle and offer heat therapy",
      "Give hormonal therapy as prescribed and teach about side effects",
      "Prepare and support the patient before and after laparoscopy",
      "Provide fertility counseling and emotional support"
    ],
    meds: [
      "NSAIDs reduce prostaglandin pain; take with food and watch for GI bleeding and renal effects",
      "Combined hormonal contraceptives or progestins suppress ovulation and lesions",
      "GnRH agonists (leuprolide) cause menopause-like effects; monitor bone loss and hot flashes",
      "Treatment usually has to be continued long-term as symptoms recur"
    ],
    teach: [
      "Pain may recur after treatment stops",
      "Heat, exercise and stress reduction can help",
      "Discuss fertility goals early; pregnancy may improve symptoms for some women",
      "Report new severe pain or fever"
    ],
    redFlags: [
      "Sudden severe abdominal pain with fever or faintness -> suspect ruptured endometrioma and call the provider",
      "Heavy bleeding with dizziness -> assess vital signs and notify the provider",
      "Post-laparoscopy fever or worsening pain -> report immediately"
    ],
    priority: "Control cyclic pelvic pain with NSAIDs and hormonal suppression, and address fertility concerns early."
  },
  "M06-A-003": {
    summary: "Uterine fibroids (leiomyomas) are benign smooth-muscle tumors of the uterus that are common in reproductive-age women. They can cause heavy bleeding, pelvic pressure and anemia.",
    key: [
      "Benign and estrogen-dependent; they often shrink after menopause",
      "Types: submucosal, intramural, subserosal; submucosal ones cause the heaviest bleeding",
      "Risk is higher in Black women, those with obesity and with nulliparity",
      "Treatment ranges from watchful waiting to medications, uterine artery embolization, myomectomy or hysterectomy",
      "Myomectomy preserves fertility; hysterectomy is definitive"
    ],
    assess: [
      "Heavy or prolonged menstrual bleeding (menorrhagia)",
      "Pelvic pressure, urinary frequency, constipation",
      "Enlarged irregular uterus on exam",
      "Fatigue and pallor from anemia"
    ],
    labs: [
      "Hemoglobin about 12-16 g/dL in adult women (typical adult range); low value indicates blood-loss anemia",
      "Ferritin low indicates iron deficiency",
      "Pelvic ultrasound confirms the diagnosis"
    ],
    care: [
      "Monitor bleeding by counting pads and watch for signs of anemia",
      "Administer iron supplements as prescribed; teach about dark stools and constipation",
      "Prepare the patient for surgery or procedures and provide postoperative care",
      "Offer emotional support regarding fertility and body image"
    ],
    teach: [
      "Fibroids are not cancer and rarely become cancerous",
      "Track menstrual bleeding and report soaking a pad every hour",
      "Iron-rich foods and vitamin C improve iron absorption",
      "Discuss fertility goals before choosing treatment"
    ],
    redFlags: [
      "Soaking a pad per hour or passing large clots -> emergency evaluation for hemorrhage",
      "Sudden severe pelvic pain with a pedunculated fibroid -> suspect torsion",
      "Dizziness or syncope -> assess vital signs and notify the provider"
    ],
    priority: "Monitor bleeding and anemia; teach that heavy bleeding with dizziness needs urgent evaluation."
  },
  "M06-A-004": {
    summary: "Uterine prolapse is descent of the uterus into or through the vagina due to weak pelvic floor support. Nurses teach pelvic floor exercises and support conservative or surgical management.",
    key: [
      "Risk factors: vaginal births, aging, menopause (low estrogen), obesity, chronic cough and straining",
      "Graded as first-degree (in vagina), second-degree (at introitus) or third-degree (procidentia, outside the vagina)",
      "Conservative treatment: Kegel exercises, pessary, estrogen cream",
      "Surgery: hysterectomy or uterine suspension",
      "Associated with cystocele, rectocele and urinary issues"
    ],
    assess: [
      "Pelvic pressure, heaviness or a dragging sensation",
      "Visible or palpable bulge at the vaginal opening",
      "Urinary incontinence or retention, constipation",
      "Low back pain, worse after standing"
    ],
    care: [
      "Teach Kegel exercises: contract the pelvic floor for 10 seconds, repeat in sets, several times daily",
      "Teach pessary care: remove and clean per plan, report discharge or odor",
      "Assess skin for ulceration of a prolapsed cervix",
      "Provide postoperative care: urinary catheter, avoid straining, stool softeners",
      "Encourage weight loss and treating chronic cough or constipation"
    ],
    teach: [
      "Avoid heavy lifting and straining",
      "Use stool softeners and high fiber diet",
      "Pessaries need periodic cleaning and exams",
      "After surgery avoid lifting and intercourse for the period recommended by the surgeon"
    ],
    redFlags: [
      "Inability to urinate -> notify the provider for catheterization",
      "Foul discharge, bleeding or ulceration of the cervix -> report",
      "Fever after surgery -> report immediately"
    ],
    priority: "Teach pelvic floor (Kegel) exercises and prevent straining to limit progression of prolapse."
  },
  "M06-A-005": {
    summary: "Pelvic organ prolapse is the herniation of pelvic organs (bladder, rectum, small bowel, uterus) into the vaginal canal because of weak pelvic floor muscles and fascia. It affects bladder, bowel and sexual function.",
    key: [
      "Cystocele: bladder bulges into the anterior vaginal wall; stress incontinence",
      "Rectocele: rectum bulges into the posterior vaginal wall; constipation and splinting",
      "Enterocele: small bowel bulges into the vagina",
      "Risk factors: childbirth, menopause, obesity, chronic straining",
      "Management: pelvic floor therapy, pessary, estrogen cream, surgical repair (colporrhaphy)"
    ],
    assess: [
      "Vaginal fullness, pressure or visible bulge",
      "Urinary frequency, urgency, incontinence or incomplete emptying",
      "Constipation, need to press on the vagina to defecate",
      "Discomfort with intercourse"
    ],
    care: [
      "Teach Kegel exercises and bladder training",
      "Assess for urinary retention and monitor for UTI",
      "After repair, maintain the catheter and avoid straining; give stool softeners",
      "Prevent constipation with fluids and fiber",
      "Provide emotional support for body image concerns"
    ],
    teach: [
      "Avoid lifting more than the surgeon allows, usually for 6 weeks",
      "Do not insert anything vaginally until cleared",
      "Treat chronic cough and maintain a healthy weight",
      "Report urinary symptoms early"
    ],
    redFlags: [
      "Unable to void or severe lower abdominal pain -> urinary retention; notify the provider",
      "Bleeding or purulent discharge after surgery -> report",
      "Fever, flank pain -> possible infection"
    ],
    priority: "Strengthen the pelvic floor and avoid straining; after repair, protect the surgical site from pressure."
  },
  "M06-A-006": {
    summary: "Ovarian cysts are fluid-filled sacs on the ovary; most are functional and resolve on their own. Torsion or rupture causes sudden severe pain and is an emergency.",
    key: [
      "Functional cysts (follicular, corpus luteum) usually resolve in 1-3 menstrual cycles",
      "Complications: rupture, hemorrhage and ovarian torsion",
      "Ultrasound is the main diagnostic tool",
      "Persistent, large or complex cysts need further evaluation",
      "Hormonal contraceptives do not shrink existing functional cysts but prevent new ones"
    ],
    assess: [
      "Often asymptomatic or dull pelvic ache",
      "Sudden severe unilateral lower abdominal pain, nausea and vomiting suggests torsion or rupture",
      "Bloating, feeling of fullness, irregular periods",
      "Pain with intercourse"
    ],
    care: [
      "Administer analgesics and use a pain scale",
      "Monitor vital signs and bleeding for suspected rupture",
      "Prepare the patient for ultrasound and possible laparoscopy",
      "Keep NPO if torsion is suspected",
      "Provide reassurance and explain follow-up ultrasound"
    ],
    teach: [
      "Most functional cysts resolve without treatment",
      "Report sudden severe pain at once",
      "Keep follow-up imaging appointments",
      "Avoid strenuous activity if advised"
    ],
    redFlags: [
      "Sudden severe unilateral pain with vomiting -> ovarian torsion; emergency surgery to save the ovary",
      "Fever, tachycardia and hypotension -> ruptured cyst with hemorrhage; notify provider",
      "Rapidly growing mass or ascites -> evaluate for malignancy"
    ],
    priority: "Sudden severe unilateral pelvic pain with nausea or vomiting is torsion until proven otherwise; keep the patient NPO and call the provider."
  },
  "M06-A-010": {
    summary: "Vaginal cancer is a rare gynecologic malignancy, usually squamous cell carcinoma linked to HPV. Early detection depends on screening and prompt evaluation of abnormal bleeding.",
    key: [
      "Risk factors: HPV infection, age over 60, smoking, prior cervical dysplasia and in-utero DES exposure (clear cell adenocarcinoma)",
      "Squamous cell is the most common type",
      "Diagnosed by colposcopy and biopsy",
      "Treatment: radiation (internal and external), surgery or chemotherapy based on stage",
      "HPV vaccination is the main prevention"
    ],
    assess: [
      "Painless abnormal vaginal bleeding, especially postmenopausal or after intercourse",
      "Watery or blood-tinged discharge",
      "Pain with intercourse, pelvic pain, urinary symptoms in advanced disease",
      "Often asymptomatic early"
    ],
    care: [
      "Prepare the patient for pelvic exam, colposcopy and biopsy",
      "Provide radiation therapy care: skin care, hydration and monitoring for cystitis and proctitis",
      "With internal radiation, follow radiation safety: time, distance and shielding",
      "Teach vaginal dilator use to prevent stenosis as prescribed",
      "Offer psychosocial and sexual health support"
    ],
    teach: [
      "Get HPV vaccination and regular screening as advised",
      "Report any abnormal bleeding promptly",
      "Do not smoke",
      "Use dilators and lubricants after radiation to preserve vaginal function"
    ],
    redFlags: [
      "Heavy vaginal bleeding -> assess vital signs and notify the provider",
      "Fever and foul discharge during treatment -> possible infection",
      "Severe diarrhea or urinary symptoms during radiation -> report"
    ],
    priority: "Evaluate any painless abnormal vaginal bleeding promptly and promote HPV vaccination."
  },
  "M06-A-011": {
    summary: "Vulvar cancer is a rare cancer of the external female genitalia, usually squamous cell, associated with HPV or chronic inflammatory conditions such as lichen sclerosus. Persistent itching or lesions need biopsy.",
    key: [
      "Risk factors: HPV, smoking, lichen sclerosus, immunosuppression and older age",
      "Biopsy of any suspicious vulvar lesion is required",
      "Treatment is surgery: wide local excision or vulvectomy with possible groin lymph node dissection",
      "Complications include wound infection, lymphedema and sexual dysfunction",
      "HPV vaccination lowers risk"
    ],
    assess: [
      "Persistent vulvar itching or burning",
      "Raised, ulcerated, white or red lesion or lump",
      "Bleeding or discharge not related to menses",
      "Enlarged groin lymph nodes"
    ],
    care: [
      "Provide wound care for the vulvar incision using aseptic technique",
      "Keep the area clean and dry; use sitz baths or hair dryer on cool setting as ordered",
      "Maintain the urinary catheter and monitor drains",
      "Elevate legs and use compression for lymphedema as prescribed",
      "Assess for infection and promote early ambulation to prevent DVT"
    ],
    teach: [
      "Do not ignore itching or sores that do not heal",
      "Report signs of wound infection, such as redness, drainage or fever",
      "Wear loose cotton clothing",
      "Counseling can help with body image and sexuality"
    ],
    redFlags: [
      "Wound dehiscence or purulent drainage -> notify the surgeon",
      "Calf pain or leg swelling -> suspect DVT",
      "Fever after surgery -> report immediately"
    ],
    priority: "Biopsy any persistent vulvar lesion, and after surgery prioritize wound care, infection prevention and lymphedema control."
  },
  "M06-A-013": {
    summary: "Benign breast disorders include fibroadenomas, fibrocystic changes, intraductal papillomas and mastitis. Nurses help patients tell normal changes from findings needing evaluation.",
    key: [
      "Fibroadenoma: firm, round, painless, freely mobile lump, common in young women",
      "Intraductal papilloma: causes bloody or clear nipple discharge from one duct",
      "Mastitis: breast infection in lactation with pain, redness, warmth and fever",
      "Any new persistent mass still requires clinical evaluation, imaging or biopsy",
      "Benign lumps are usually mobile, smooth and tender; malignant ones are hard, fixed, irregular and painless"
    ],
    assess: [
      "Location, size, mobility and tenderness of lumps",
      "Relation of symptoms to menstrual cycle",
      "Nipple discharge: character and unilateral or bilateral",
      "Fever and erythema in mastitis"
    ],
    care: [
      "Perform and document a clinical breast exam; prepare for mammogram, ultrasound or biopsy",
      "For mastitis: continue breastfeeding or pumping, apply warm compresses before feeds and cold after, give prescribed antibiotics",
      "Encourage supportive bra and analgesics for tenderness",
      "Provide reassurance and teach breast self-awareness"
    ],
    teach: [
      "Know the usual look and feel of your breasts and report any change",
      "Get screening mammograms per current guidelines",
      "Complete the full antibiotic course for mastitis",
      "Report new lumps, bloody discharge, skin dimpling or nipple retraction"
    ],
    redFlags: [
      "Hard, fixed, painless mass or skin dimpling -> urgent evaluation for cancer",
      "Spontaneous bloody nipple discharge -> report",
      "Mastitis with high fever or a fluctuant area -> possible abscess"
    ],
    priority: "Evaluate any new breast lump; benign features do not replace imaging or biopsy when a mass persists."
  },
  "M06-A-014": {
    summary: "Fibrocystic breast changes are common benign cyclic breast tenderness and lumpiness related to hormonal fluctuation. They are not cancer but can make exams harder, so persistent lumps still need evaluation.",
    key: [
      "Symptoms worsen before menses and ease afterward",
      "Lumps are mobile, rubbery and may fluctuate in size with the cycle",
      "Most common in women ages 30-50 and usually resolve after menopause",
      "Does not itself require special treatment; supportive measures are used",
      "Persistent or changing lumps need imaging or biopsy"
    ],
    assess: [
      "Bilateral breast tenderness, swelling and lumpiness, especially in the upper outer quadrant",
      "Cyclic pattern linked to the menstrual cycle",
      "Nipple discharge that is clear, yellow or green",
      "Smooth, mobile cysts"
    ],
    care: [
      "Perform clinical breast exam and document findings",
      "Teach monthly breast self-awareness after menses when breasts are least tender",
      "Recommend a well-fitting supportive bra",
      "Offer analgesics such as acetaminophen or NSAIDs",
      "Arrange imaging or aspiration for dominant or persistent lumps"
    ],
    teach: [
      "Condition is benign and does not increase cancer risk much unless atypia is found",
      "Examine breasts at the same time each cycle",
      "Heat or cold packs and supportive bras help",
      "Report any new, hard or fixed lump"
    ],
    redFlags: [
      "New dominant lump that does not change with the cycle -> evaluate for cancer",
      "Bloody nipple discharge -> report",
      "Skin dimpling or nipple retraction -> urgent evaluation"
    ],
    priority: "Reassure that cyclic tenderness is benign, but any new or persistent lump must still be evaluated."
  },
  "M06-A-016": {
    summary: "Pelvic inflammatory disease (PID) is infection of the upper female genital tract, usually from chlamydia or gonorrhea. Untreated PID leads to infertility, ectopic pregnancy and chronic pelvic pain.",
    key: [
      "Ascending infection involving uterus, fallopian tubes and ovaries",
      "Causes: Chlamydia trachomatis, Neisseria gonorrhoeae, and others",
      "Risk factors: multiple partners, unprotected sex, prior STI, IUD insertion",
      "Treat early with broad-spectrum antibiotics; treat sexual partners",
      "Complications: tubo-ovarian abscess, infertility, ectopic pregnancy, chronic pelvic pain"
    ],
    assess: [
      "Lower abdominal pain, fever and purulent cervical discharge",
      "Cervical motion tenderness (chandelier sign), adnexal tenderness",
      "Painful intercourse, abnormal bleeding",
      "Nausea, vomiting and high fever suggest severe disease"
    ],
    care: [
      "Obtain cervical cultures or NAAT before starting antibiotics",
      "Give antibiotics as prescribed (for example IM ceftriaxone plus doxycycline with metronidazole)",
      "Position in semi-Fowler's to promote drainage and limit spread",
      "Administer analgesics and antipyretics; monitor temperature",
      "Report to the health department as required and ensure partner treatment"
    ],
    teach: [
      "Complete all antibiotics even when feeling better",
      "Abstain from sex until the patient and partners are treated",
      "Use condoms consistently",
      "Untreated PID can cause infertility; follow up in 48-72 hours"
    ],
    redFlags: [
      "Rigid abdomen, high fever or hypotension -> ruptured tubo-ovarian abscess; emergency",
      "No improvement in 72 hours -> notify provider",
      "Sudden severe pain with a missed period -> suspect ectopic pregnancy"
    ],
    priority: "Start antibiotics early, treat partners and teach prevention to reduce infertility risk."
  },
  "M06-A-017": {
    summary: "Vaginitis is inflammation of the vagina caused by infection (bacterial vaginosis, candidiasis, trichomoniasis) or irritation and atrophy. Matching the discharge and pH to the cause guides treatment.",
    key: [
      "Common types: bacterial vaginosis, vulvovaginal candidiasis, trichomoniasis, atrophic vaginitis",
      "Normal vaginal pH is 3.8-4.5; BV and trichomoniasis raise it above 4.5",
      "Wet mount and KOH prep identify clue cells, trichomonads or pseudohyphae",
      "Trichomoniasis is an STI; partners must be treated",
      "Atrophic vaginitis after menopause responds to vaginal estrogen"
    ],
    assess: [
      "Characteristics of discharge: color, odor, consistency",
      "Itching, burning, dysuria or dyspareunia",
      "Vaginal pH and microscopy results",
      "History of antibiotic use, diabetes, douching or new products"
    ],
    care: [
      "Collect specimens correctly before treatment",
      "Administer prescribed antifungal, metronidazole or other medication",
      "Teach perineal hygiene: wipe front to back, cotton underwear",
      "Avoid douching, scented soaps and tight clothing",
      "Counsel partners for treatment when an STI is involved"
    ],
    teach: [
      "Complete the full course of medication",
      "No alcohol during and after metronidazole as directed",
      "Abstain from intercourse or use condoms until treatment is complete",
      "Return if symptoms persist"
    ],
    redFlags: [
      "Fever or pelvic pain with discharge -> suspect PID",
      "Recurrent infections -> evaluate for diabetes or other causes",
      "Pregnancy with symptoms -> notify provider before treatment"
    ],
    priority: "Identify the cause (pH, microscopy) and treat appropriately; partners need treatment for trichomoniasis."
  },
  "M06-A-018": {
    summary: "Bacterial vaginosis (BV) is an overgrowth of anaerobic bacteria that replaces normal lactobacilli, causing a fishy-smelling discharge. It is the most common cause of vaginal discharge and is treated with metronidazole or clindamycin.",
    key: [
      "Imbalance of vaginal flora, not strictly an STI",
      "Diagnosed by Amsel criteria: thin gray-white discharge, pH > 4.5, positive whiff test and clue cells",
      "Risk factors: douching, new or multiple partners, IUD",
      "Associated with preterm birth and PID",
      "Treatment: oral or vaginal metronidazole or clindamycin"
    ],
    assess: [
      "Thin gray-white homogeneous discharge",
      "Fishy odor, especially after intercourse",
      "Little itching or inflammation",
      "Clue cells on wet mount"
    ],
    labs: [
      "Vaginal pH > 4.5 (normal 3.8-4.5, typical adult range)",
      "Positive whiff test (fishy odor with KOH)",
      "Clue cells on saline wet mount"
    ],
    meds: [
      "Metronidazole: avoid alcohol during therapy and for at least 24 hours after (disulfiram-like reaction)",
      "Clindamycin cream can weaken latex condoms and diaphragms",
      "Metallic taste and nausea are common side effects"
    ],
    care: [
      "Collect vaginal swab and measure pH",
      "Give medications as prescribed and reinforce adherence",
      "Teach to avoid douching",
      "Notify provider if pregnant with symptoms"
    ],
    teach: [
      "Finish the full course even if symptoms stop",
      "No alcohol with metronidazole",
      "Avoid douches and scented products",
      "Recurrence is common; return if symptoms come back"
    ],
    redFlags: [
      "Pregnant patient with BV -> notify the provider for treatment",
      "Fever or pelvic pain -> evaluate for PID",
      "Severe rash or hypersensitivity to medication -> stop and call provider"
    ],
    priority: "Teach no alcohol with metronidazole and no douching; BV signs are fishy odor, pH above 4.5 and clue cells."
  },
  "M06-A-019": {
    summary: "Vulvovaginal candidiasis is a yeast infection, usually Candida albicans, causing itching and thick white discharge. It is treated with topical azoles or single-dose oral fluconazole.",
    key: [
      "Risk factors: recent antibiotics, diabetes, pregnancy, immunosuppression, corticosteroids, tight synthetic clothing",
      "Vaginal pH is normal (4.5 or below)",
      "KOH prep shows budding yeast and pseudohyphae",
      "Not classified as an STI but can be passed to partners rarely",
      "Recurrent infection (4 or more per year) needs evaluation for diabetes"
    ],
    assess: [
      "Intense vulvovaginal itching and burning",
      "Thick, white, curd-like (cottage cheese) discharge without strong odor",
      "Vulvar erythema, swelling, dysuria and dyspareunia",
      "History of risk factors"
    ],
    meds: [
      "Fluconazole single oral dose is common; check for liver disease and drug interactions; avoid in pregnancy",
      "Topical azoles (miconazole, clotrimazole) are first line in pregnancy; creams can weaken latex condoms",
      "Nystatin is an alternative antifungal"
    ],
    care: [
      "Collect specimen and verify normal pH",
      "Administer antifungal as prescribed",
      "Teach perineal hygiene and cotton underwear",
      "Assess glucose control in diabetic patients",
      "Provide comfort measures for itching"
    ],
    teach: [
      "Wear breathable cotton underwear and avoid tight clothing",
      "Do not douche; avoid scented products",
      "Complete the medication even when itching improves",
      "Report recurrent infections"
    ],
    redFlags: [
      "Recurrent infections -> evaluate for diabetes or HIV",
      "No response to treatment -> reassess diagnosis",
      "Pregnancy -> use only provider-approved topical therapy"
    ],
    priority: "Recognize the thick white curd-like discharge with itching and normal pH; antifungals treat it and antibiotics can cause it."
  },
  "M06-A-021": {
    summary: "Menopause is the permanent end of menstruation, confirmed after 12 consecutive months without a period, at an average age of about 51. Declining estrogen causes vasomotor symptoms and raises bone and cardiovascular risk.",
    key: [
      "Caused by loss of ovarian follicular function with falling estrogen and rising FSH",
      "Surgical menopause follows bilateral oophorectomy and is more abrupt",
      "Risks after menopause: osteoporosis, cardiovascular disease and urogenital atrophy",
      "Hormone therapy relieves symptoms but has risks (clots, stroke, breast cancer); use the lowest effective dose for the shortest time",
      "Women with a uterus using estrogen also need a progestin"
    ],
    assess: [
      "Hot flashes, night sweats, sleep disturbance",
      "Vaginal dryness, dyspareunia, urinary urgency",
      "Mood changes, fatigue, memory complaints",
      "Menstrual history: 12 months without menses"
    ],
    labs: [
      "FSH elevated, often above 30-40 mIU/mL (typical adult range varies)",
      "Estradiol low",
      "DEXA T-score -2.5 or lower indicates osteoporosis"
    ],
    care: [
      "Assess symptoms and cardiovascular and bone risk",
      "Teach lifestyle measures: layered clothing, avoiding triggers, exercise",
      "Recommend water-based vaginal lubricants and vaginal estrogen for local symptoms",
      "Encourage calcium and vitamin D, weight-bearing exercise",
      "Promote screening: mammograms, bone density and cholesterol"
    ],
    meds: [
      "Estrogen therapy: contraindicated with history of breast cancer, clots, stroke or unexplained bleeding",
      "Report calf pain, chest pain, severe headache or visual changes while on hormones",
      "Bisphosphonates for bone loss: take upright with full glass of water on an empty stomach"
    ],
    teach: [
      "Any vaginal bleeding after menopause must be evaluated",
      "Keep calcium 1000-1200 mg/day (diet plus supplement) and vitamin D as advised",
      "Do not smoke; limit alcohol and caffeine",
      "Safe sex practices are still needed"
    ],
    redFlags: [
      "Postmenopausal bleeding -> report to the provider for evaluation of endometrial cancer",
      "Chest pain, leg swelling or sudden dyspnea on hormones -> emergency",
      "Severe depression -> assess for suicide risk and refer"
    ],
    priority: "Any bleeding after menopause is abnormal until proven otherwise; weigh hormone therapy risks and benefits individually."
  },
  "M06-A-022": {
    summary: "Perimenopause is the transition before menopause, with fluctuating hormones, irregular cycles and early menopausal symptoms lasting several years. Pregnancy is still possible, so contraception is needed.",
    key: [
      "Begins usually in the 40s and ends 12 months after the final menstrual period",
      "Ovulation becomes irregular; cycles lengthen or shorten and flow varies",
      "Estrogen levels fluctuate widely, so symptoms can be intense",
      "Contraception is still needed until menopause is confirmed",
      "Abnormal bleeding should be evaluated, not assumed to be perimenopause"
    ],
    assess: [
      "Irregular periods, heavier or lighter flow",
      "Hot flashes, night sweats, sleep problems",
      "Mood changes, irritability, breast tenderness",
      "Vaginal dryness"
    ],
    care: [
      "Obtain a menstrual and symptom history and rule out pregnancy",
      "Teach tracking of cycles and symptoms",
      "Discuss contraception, lifestyle and symptom relief",
      "Promote screening: Pap, mammography, lipid and bone health as indicated",
      "Offer emotional support and counseling"
    ],
    teach: [
      "Continue contraception until 12 months without a period (or as advised by the provider)",
      "Regular exercise, healthy diet, adequate calcium and vitamin D",
      "Avoid smoking and limit alcohol",
      "Report bleeding between periods, after sex or very heavy bleeding"
    ],
    redFlags: [
      "Very heavy bleeding or soaking a pad hourly -> urgent evaluation",
      "Bleeding between periods or after intercourse -> evaluate for pathology",
      "Severe mood changes or suicidal thoughts -> escalate immediately"
    ],
    priority: "Pregnancy is still possible in perimenopause, and abnormal bleeding needs evaluation."
  },
  "M06-A-023": {
    summary: "Menstrual disorders include abnormal amount, timing or pain of menses, such as amenorrhea, dysmenorrhea, menorrhagia and premenstrual syndrome. The nurse takes a careful menstrual history and rules out pregnancy first.",
    key: [
      "Normal cycle: 21-35 days, duration up to 7 days, blood loss under about 80 mL",
      "Amenorrhea: absence of menses; oligomenorrhea: infrequent; menorrhagia: heavy; metrorrhagia: between periods",
      "Dysmenorrhea: painful menses; primary (no pelvic disease) or secondary (for example endometriosis)",
      "PMS/PMDD: cyclic physical and mood symptoms in the luteal phase",
      "Always rule out pregnancy, thyroid disease and structural causes"
    ],
    assess: [
      "Date of last menstrual period, cycle length, pad or tampon count",
      "Pain severity and timing",
      "Associated symptoms: fatigue, hair changes, weight change, galactorrhea",
      "Sexual activity and contraceptive use"
    ],
    care: [
      "Obtain a pregnancy test first when indicated",
      "Teach menstrual calendar use",
      "Administer NSAIDs for pain and iron for blood loss as prescribed",
      "Support lifestyle changes: exercise, stress reduction, regular meals",
      "Prepare for diagnostic tests such as ultrasound and labs"
    ],
    teach: [
      "Track cycles, flow and symptoms",
      "Heat and exercise relieve cramps",
      "Report heavy bleeding, severe pain or missed periods",
      "Eat iron-rich foods when flow is heavy"
    ],
    redFlags: [
      "Soaking a pad every hour with dizziness -> emergency evaluation",
      "Severe pelvic pain with missed period -> rule out ectopic pregnancy",
      "Depression with suicidal thoughts in PMDD -> immediate referral"
    ],
    priority: "Rule out pregnancy first, then evaluate cause based on cycle pattern and bleeding volume."
  },
  "M06-A-024": {
    summary: "Amenorrhea is the absence of menstruation: primary (no menses by age 15) or secondary (no menses for 3 months in a woman with prior regular cycles, or 6 months if irregular). Pregnancy is the most common cause.",
    key: [
      "Primary: no menarche by age 15, or by 3 years after breast development begins",
      "Secondary: pregnancy, PCOS, hypothalamic causes, hyperprolactinemia, thyroid disease and premature ovarian insufficiency",
      "Hypothalamic amenorrhea occurs with low body weight, excessive exercise, stress or eating disorders",
      "Female athlete triad: low energy availability, amenorrhea and low bone density",
      "Long-term estrogen deficiency increases osteoporosis risk"
    ],
    assess: [
      "Menstrual and pregnancy history",
      "Weight changes, exercise level, stress and eating habits",
      "Galactorrhea, hirsutism, acne, headaches or visual changes",
      "Height, BMI and secondary sex characteristics"
    ],
    labs: [
      "Urine or serum hCG first",
      "TSH 0.4-4.0 mIU/L (typical adult range)",
      "Prolactin typically < 25 ng/mL (typical adult range); elevated suggests pituitary cause",
      "FSH high suggests ovarian failure"
    ],
    care: [
      "Rule out pregnancy and prepare for lab work and ultrasound",
      "Assess nutrition and screen for eating disorders",
      "Teach about calcium, vitamin D and weight-bearing exercise",
      "Refer to the provider or dietitian for treatment of underlying cause",
      "Provide emotional support regarding fertility concerns"
    ],
    teach: [
      "Restoring healthy weight and reducing excessive exercise can restore periods",
      "Bone health is at risk with prolonged amenorrhea",
      "Report visual changes or severe headache",
      "Contraception may still be needed since ovulation can return"
    ],
    redFlags: [
      "Positive pregnancy test -> notify provider and begin prenatal care",
      "Visual field loss or severe headache -> possible pituitary tumor; urgent",
      "Severe weight loss or purging -> eating disorder; refer immediately"
    ],
    priority: "Check for pregnancy first; then look for treatable causes such as low weight, thyroid or prolactin problems."
  },
  "M06-A-025": {
    summary: "Dysmenorrhea is painful menstruation. Primary dysmenorrhea is caused by prostaglandins in the absence of disease; secondary dysmenorrhea is due to a pelvic condition such as endometriosis.",
    key: [
      "Primary: begins within 1-2 years of menarche, cramping lower abdominal pain starting with or just before menses",
      "Prostaglandins cause uterine contractions and pain",
      "Secondary: later onset, linked to endometriosis, fibroids or PID, and may last through the cycle",
      "NSAIDs are first-line; combined hormonal contraceptives are second-line",
      "Heat, exercise and rest also help"
    ],
    assess: [
      "Cramping suprapubic pain radiating to the back or thighs",
      "Nausea, vomiting, diarrhea, headache, fatigue",
      "Timing of pain relative to menses",
      "Pelvic exam normal in primary form"
    ],
    care: [
      "Administer NSAIDs at the first sign of pain or menses and continue for 2-3 days",
      "Apply heat to the lower abdomen",
      "Encourage regular exercise and relaxation techniques",
      "Evaluate for secondary causes if symptoms are severe or change",
      "Assess pain with a standardized scale"
    ],
    meds: [
      "NSAIDs (ibuprofen, naproxen): take with food; avoid with peptic ulcer, renal disease or aspirin allergy",
      "Hormonal contraceptives suppress ovulation and reduce prostaglandins"
    ],
    teach: [
      "Start NSAIDs early for best effect",
      "Use heating pads and gentle exercise",
      "Report pain that does not respond or worsens",
      "Track the pattern of pain"
    ],
    redFlags: [
      "Severe pain with fever and discharge -> suspect PID",
      "New severe pain after age 25 -> evaluate for secondary cause",
      "Bleeding with dizziness or GI bleeding signs from NSAIDs -> notify provider"
    ],
    priority: "Start NSAIDs at the onset of menses or pain; new or severe pain needs evaluation for a secondary cause."
  },
  "M06-A-026": {
    summary: "Menorrhagia is excessive or prolonged menstrual bleeding (more than about 80 mL or longer than 7 days) that can cause iron-deficiency anemia. Common causes include fibroids, polyps, hormonal imbalance and bleeding disorders.",
    key: [
      "Regular cycles with heavy or long flow",
      "Causes: fibroids, adenomyosis, polyps, anovulation, coagulopathy, IUD, thyroid disease",
      "Anemia is the main complication",
      "Treatment: tranexamic acid, NSAIDs, hormonal therapy (levonorgestrel IUD), endometrial ablation or hysterectomy",
      "Rule out pregnancy and malignancy"
    ],
    assess: [
      "Soaking a pad or tampon every 1-2 hours, passing large clots",
      "Fatigue, pallor, dizziness, shortness of breath",
      "Cycle length and duration",
      "Bruising or other bleeding history"
    ],
    labs: [
      "Hemoglobin about 12-16 g/dL (typical adult range); low indicates anemia",
      "Ferritin low = iron deficiency",
      "Pregnancy test, TSH, coagulation studies as indicated"
    ],
    care: [
      "Quantify blood loss with pad counts and assess vital signs",
      "Give iron as prescribed with vitamin C; teach about dark stools and constipation",
      "Prepare the patient for ultrasound, endometrial biopsy or procedures",
      "Avoid aspirin that can increase bleeding unless prescribed",
      "Encourage rest and fluids during heavy flow"
    ],
    teach: [
      "Keep a bleeding diary",
      "Iron supplements work best on an empty stomach but can cause GI upset",
      "Report soaking a pad hourly or dizziness",
      "Explain treatment options including procedures"
    ],
    redFlags: [
      "Hypotension, tachycardia or syncope -> hemorrhage; emergency care",
      "Soaking a pad hourly for more than 2 hours -> go to the emergency department",
      "Signs of severe anemia -> notify provider for possible transfusion"
    ],
    priority: "Quantify blood loss, treat or prevent anemia and escalate rapidly for hemodynamic instability."
  },
  "M06-A-027": {
    summary: "Metrorrhagia is irregular uterine bleeding between menstrual periods. It requires evaluation for pregnancy complications, polyps, infection, hormonal causes and malignancy.",
    key: [
      "Intermenstrual bleeding unrelated to the regular cycle",
      "Causes: hormonal contraceptives (breakthrough bleeding), polyps, cervical lesions, infection, fibroids and cancer",
      "Postmenopausal bleeding is always abnormal",
      "Always rule out pregnancy and ectopic pregnancy",
      "Evaluation includes speculum exam, ultrasound and biopsy as needed"
    ],
    assess: [
      "Amount, timing and pattern of bleeding",
      "Association with intercourse, exercise or medications",
      "Pain, discharge, fever or missed periods",
      "Contraceptive and menstrual history"
    ],
    care: [
      "Obtain a pregnancy test and vital signs",
      "Measure bleeding by pad count",
      "Prepare for pelvic exam, ultrasound, Pap or biopsy",
      "Review medications that may cause bleeding",
      "Provide emotional support while awaiting results"
    ],
    teach: [
      "Keep a bleeding diary",
      "Report heavy bleeding, pain or fever",
      "Breakthrough bleeding on hormones often improves in a few months",
      "Keep follow-up appointments for abnormal findings"
    ],
    redFlags: [
      "Heavy bleeding with dizziness or low blood pressure -> emergency",
      "Bleeding with severe abdominal pain and missed period -> ectopic pregnancy risk",
      "Postmenopausal bleeding -> evaluate for endometrial cancer"
    ],
    priority: "Rule out pregnancy and malignancy; bleeding between periods is never assumed normal."
  },
  "M06-A-028": {
    summary: "Abnormal uterine bleeding (AUB) is any bleeding that differs in frequency, regularity, duration or volume from normal. The PALM-COEIN system classifies structural and nonstructural causes.",
    key: [
      "PALM: polyp, adenomyosis, leiomyoma, malignancy/hyperplasia; COEIN: coagulopathy, ovulatory dysfunction, endometrial, iatrogenic, not classified",
      "Most common nonstructural cause is anovulation",
      "Endometrial biopsy is indicated for women 45 and older or with risk factors such as obesity or persistent bleeding",
      "Acute heavy bleeding can be life threatening",
      "Treatment depends on cause: hormones, tranexamic acid, procedures, surgery"
    ],
    assess: [
      "Pattern: heavy, prolonged, frequent, irregular or between cycles",
      "Vital signs and orthostatic changes",
      "Signs of anemia: pallor, fatigue, tachycardia",
      "Pregnancy status and medication history (anticoagulants, hormones)"
    ],
    labs: [
      "Pregnancy test first",
      "CBC: hemoglobin about 12-16 g/dL (typical adult range)",
      "Ferritin, TSH, coagulation studies as indicated",
      "Transvaginal ultrasound and endometrial biopsy as indicated"
    ],
    care: [
      "Assess hemodynamic stability and bleeding volume",
      "Start IV access and fluids for heavy bleeding as ordered",
      "Administer hormonal therapy, tranexamic acid or iron as prescribed",
      "Prepare for D&C, hysteroscopy or biopsy",
      "Teach to keep a bleeding calendar"
    ],
    teach: [
      "Report soaking a pad hourly or passing large clots",
      "Take iron and hormones exactly as prescribed",
      "Any bleeding after menopause needs prompt evaluation",
      "Follow up after tests"
    ],
    redFlags: [
      "Tachycardia, hypotension, dizziness -> hemorrhage; call the provider and start fluids",
      "Bleeding with severe pain and positive hCG -> ectopic pregnancy",
      "Postmenopausal bleeding -> evaluate for cancer"
    ],
    priority: "Stabilize hemodynamics first, rule out pregnancy, then identify the structural or hormonal cause."
  },
  "M06-A-029": {
    summary: "Infertility is the inability to conceive after 12 months of regular unprotected intercourse (6 months if the woman is 35 or older). Causes can involve the woman, the man or both, so both partners are evaluated.",
    key: [
      "Roughly a third each from female factors, male factors and combined or unexplained causes",
      "Female causes: ovulation disorders (PCOS), tubal damage, endometriosis, uterine abnormalities, age",
      "Male causes: low sperm count or motility, varicocele, infection, heat exposure",
      "Evaluation: semen analysis, ovulation tracking and hysterosalpingogram",
      "Treatments: ovulation induction, IUI, IVF"
    ],
    assess: [
      "Duration of attempts, cycle regularity, sexual history",
      "History of STIs, PID, surgery, endometriosis",
      "Male history: testicular injury, mumps, medications, hot tubs, substance use",
      "Emotional stress, grief or relationship strain"
    ],
    care: [
      "Provide nonjudgmental support to both partners",
      "Prepare for tests: semen analysis (abstain 2-5 days), HSG and hormone labs",
      "Teach ovulation tracking and timing of intercourse",
      "Educate about medication effects and multiple pregnancy risk",
      "Refer for counseling and support groups"
    ],
    meds: [
      "Clomiphene or letrozole induce ovulation; monitor for multiple pregnancy and ovarian hyperstimulation",
      "Gonadotropins require ultrasound monitoring; report severe abdominal pain, rapid weight gain or dyspnea (OHSS)"
    ],
    teach: [
      "Healthy weight, no smoking, limited alcohol and caffeine improve fertility",
      "Take folic acid before conception",
      "Intercourse every 1-2 days around ovulation",
      "Emotional stress is common; counseling can help"
    ],
    redFlags: [
      "Rapid weight gain, severe abdominal swelling and dyspnea on fertility drugs -> ovarian hyperstimulation syndrome; call the provider",
      "Severe pelvic pain after retrieval -> report immediately",
      "Depression or hopelessness -> screen for suicide risk and refer"
    ],
    priority: "Evaluate both partners and provide emotional support; teach warning signs of ovarian hyperstimulation."
  },
  "M06-A-030": {
    summary: "Female sexual dysfunction includes disorders of desire, arousal, orgasm and sexual pain. Causes are often multifactorial: medical, medication, hormonal, psychological and relational.",
    key: [
      "Categories: hypoactive desire, arousal disorder, orgasmic disorder, genito-pelvic pain/penetration disorder",
      "Common contributors: menopause, depression, SSRIs, antihypertensives, chronic illness, trauma, relationship problems",
      "Use a nonjudgmental, open-ended approach and ensure privacy",
      "Treatment depends on cause: lubricants, vaginal estrogen, counseling, medication changes",
      "Sexual health is part of holistic nursing assessment"
    ],
    assess: [
      "Concerns about low desire, difficulty with arousal or orgasm, or pain",
      "Onset, duration and situational factors",
      "Medication list, medical conditions and substance use",
      "History of abuse, depression or anxiety"
    ],
    care: [
      "Create a private, nonjudgmental environment and use open-ended questions",
      "Screen for depression, abuse and relationship concerns",
      "Review medications that may contribute and notify the provider",
      "Teach about lubricants, positions, pelvic floor therapy and communication",
      "Refer to a sex therapist or specialist as needed"
    ],
    teach: [
      "Water-based lubricants reduce pain during intercourse",
      "Open communication with the partner improves outcomes",
      "Do not stop prescribed medications without talking to the provider",
      "Counseling is effective for many causes"
    ],
    redFlags: [
      "Disclosure of abuse or sexual assault -> follow reporting and safety protocol",
      "Depression with suicidal thoughts -> immediate evaluation",
      "Sudden new pain or bleeding with intercourse -> notify provider"
    ],
    priority: "Ask about sexual health openly and nonjudgmentally; many causes are treatable."
  },
  "M06-A-031": {
    summary: "Contraception includes methods that prevent pregnancy, ranging from barrier and hormonal options to long-acting reversible contraception (LARC) and sterilization. Only condoms also protect against STIs.",
    key: [
      "Most effective: implant, IUDs and sterilization; next are injections, pills, patch and ring; then condoms, diaphragm and fertility awareness",
      "Combined hormonal methods contain estrogen and have clot-related risks",
      "Progestin-only methods suit women who cannot use estrogen, such as breastfeeding women",
      "Male or female condoms are the only methods that reduce STI transmission",
      "Method choice depends on health, preference, side effects and ability to use consistently"
    ],
    assess: [
      "Medical history: clots, migraine with aura, hypertension, smoking, liver disease",
      "Sexual history and STI risk",
      "Pregnancy intentions and breastfeeding status",
      "Allergies (latex) and ability to use the method correctly"
    ],
    care: [
      "Provide unbiased counseling on all options",
      "Rule out pregnancy before starting",
      "Review contraindications and side effects of the chosen method",
      "Demonstrate correct use, including condom use",
      "Document and schedule follow-up"
    ],
    teach: [
      "Use condoms in addition to other methods for STI protection",
      "Know the warning signs of the chosen method",
      "Have a backup plan if a method fails; emergency contraception is available",
      "Return for injections or replacements on schedule"
    ],
    redFlags: [
      "Severe leg pain, chest pain, dyspnea or severe headache on estrogen -> possible clot or stroke; emergency",
      "Missed period with abdominal pain on method -> rule out ectopic pregnancy",
      "Allergic reaction to latex -> stop use and notify the provider"
    ],
    priority: "Match the method to the patient's health and preferences, and remember that only condoms prevent STIs."
  },
  "M06-A-032": {
    summary: "Oral contraceptives (combined estrogen-progestin or progestin-only pills) prevent ovulation and thicken cervical mucus. The nurse screens for contraindications and teaches missed-dose rules and warning signs.",
    key: [
      "Combined pills suppress ovulation; effectiveness depends on taking one pill at the same time every day",
      "Contraindications to estrogen: history of DVT/PE, stroke, uncontrolled hypertension, migraine with aura, smoking after age 35, breast cancer, liver disease",
      "Some drugs reduce effectiveness: rifampin, certain anticonvulsants, St. John's wort",
      "Does not protect against STIs",
      "Noncontraceptive benefits: regular cycles, less cramping, reduced ovarian cancer risk"
    ],
    assess: [
      "Blood pressure, smoking status and clot history",
      "Migraine history, especially with aura",
      "Current medications and supplements",
      "Pregnancy status"
    ],
    meds: [
      "Warning signs (ACHES): abdominal pain, chest pain, headache severe, eye problems, severe leg pain",
      "Missed one pill: take as soon as remembered; missed two or more: take the latest, use backup for 7 days",
      "Vomiting or severe diarrhea can reduce absorption; use backup"
    ],
    care: [
      "Check blood pressure before starting and periodically",
      "Teach to take the pill at the same time daily and use backup when needed",
      "Review drug interactions and ACHES warning signs",
      "Advise to start on a schedule recommended by the provider (first day or quick start)",
      "Encourage follow-up and annual exams"
    ],
    teach: [
      "Spotting in the first months is common",
      "Use condoms for STI protection",
      "Stop and call right away for ACHES symptoms",
      "Stop smoking; smoking raises clot risk, especially after age 35"
    ],
    redFlags: [
      "Severe calf pain or swelling, chest pain or dyspnea -> possible DVT/PE; call 911",
      "Sudden severe headache or vision loss -> possible stroke",
      "Missed periods after missed pills -> pregnancy test"
    ],
    priority: "Screen for estrogen contraindications, teach ACHES warning signs and missed pill rules."
  },
  "M06-A-033": {
    summary: "Intrauterine devices (IUDs) are long-acting reversible contraceptives placed in the uterus, either copper or levonorgestrel. They are highly effective but carry risks of expulsion, perforation and infection.",
    key: [
      "Copper IUD works up to 10 years and has no hormones; it can also be used as emergency contraception within 5 days",
      "Levonorgestrel IUD lasts 3-8 years depending on the product and reduces menstrual bleeding",
      "Does not protect against STIs",
      "Contraindicated with pregnancy, active pelvic infection, unexplained vaginal bleeding or uterine cavity abnormalities",
      "Most serious early risks: perforation, expulsion and infection"
    ],
    assess: [
      "Pregnancy status and STI screening before insertion",
      "History of PID, uterine abnormalities and bleeding disorders",
      "Allergy to copper or Wilson disease for copper IUD",
      "Postinsertion: string visibility, bleeding and pain"
    ],
    care: [
      "Obtain a pregnancy test and consent before insertion",
      "Monitor for vasovagal reaction, pain and bleeding after insertion",
      "Teach string checks monthly after menses",
      "Arrange a follow-up visit in about 4-6 weeks",
      "Evaluate promptly for suspected expulsion or infection"
    ],
    teach: [
      "Warning signs (PAINS): Period late, Abdominal pain, Infection or discharge, Not feeling the string, String longer or shorter",
      "Copper IUD may cause heavier periods and cramping",
      "Levonorgestrel IUD may cause light or no periods",
      "Use condoms for STI protection"
    ],
    redFlags: [
      "Severe pain, fever or foul discharge -> suspect PID; report",
      "Missed period with pain -> rule out pregnancy or ectopic pregnancy",
      "Strings missing or IUD visible -> use backup contraception and notify provider"
    ],
    priority: "Teach PAINS warning signs and string checks; a missing string or pain with pregnancy needs prompt evaluation."
  },
  "M06-A-034": {
    summary: "Emergency contraception (EC) reduces the chance of pregnancy after unprotected sex or contraceptive failure. It is not an abortion method and does not harm an existing pregnancy.",
    key: [
      "Levonorgestrel 1.5 mg works best within 72 hours but can be used up to 120 hours with reduced effect",
      "Ulipristal can be used up to 120 hours",
      "Copper IUD inserted within 5 days is the most effective EC",
      "Does not protect against STIs and is not for routine contraception",
      "Works mainly by delaying ovulation"
    ],
    assess: [
      "Time since unprotected intercourse or method failure",
      "Pregnancy possibility and last menstrual period",
      "Medications and weight that may reduce effectiveness",
      "Risk of STI or sexual assault"
    ],
    care: [
      "Provide EC as soon as possible without judgment",
      "Teach to take it as directed",
      "Advise that if vomiting occurs within 2 hours of the dose, the dose may need repeating; contact the provider",
      "Offer STI testing, ongoing contraception counseling and trauma-informed care for assault",
      "Arrange follow-up pregnancy test if period is more than 1 week late"
    ],
    teach: [
      "Nausea, headache and irregular bleeding are common",
      "Next period may come earlier or later",
      "Use condoms or backup until the next period",
      "EC does not terminate an established pregnancy"
    ],
    redFlags: [
      "Severe lower abdominal pain after EC -> rule out ectopic pregnancy",
      "Period more than 1 week late -> take a pregnancy test",
      "Sexual assault disclosure -> follow forensic and reporting protocol"
    ],
    priority: "Give EC as early as possible; the sooner it is taken, the better it works."
  },
  "M06-A-035": {
    summary: "Tubal ligation is a permanent surgical sterilization that blocks the fallopian tubes. Informed consent and counseling are essential because reversal is difficult.",
    key: [
      "Considered permanent; failure is rare but pregnancies that occur have a higher ectopic risk",
      "Does not protect against STIs and does not affect hormones or menopause timing",
      "Done by laparoscopy or after childbirth (postpartum)",
      "Informed consent must be signed voluntarily before the procedure and before sedation",
      "Waiting periods may apply for patients using public funding"
    ],
    assess: [
      "Understanding of permanence and alternatives",
      "Pregnancy test before surgery",
      "Allergies, anesthesia risk and medications",
      "Postoperative pain, vital signs and bleeding"
    ],
    care: [
      "Verify that signed informed consent is on the chart before preoperative sedation",
      "Support the patient in making a voluntary decision",
      "After laparoscopy, monitor vital signs, incision sites and pain",
      "Teach about shoulder pain from CO2 gas, which resolves in 1-2 days",
      "Provide instructions for return to activity as advised"
    ],
    teach: [
      "Sterilization is intended to be permanent",
      "Mild cramping and shoulder pain are expected after laparoscopy",
      "Condoms are still needed for STI protection",
      "Report fever, heavy bleeding or severe pain"
    ],
    redFlags: [
      "Fever, wound drainage or increasing pain -> report possible infection",
      "Severe abdominal pain, dizziness or shock signs -> internal bleeding; emergency",
      "Missed period and pain later -> rule out ectopic pregnancy"
    ],
    priority: "Confirm voluntary informed consent before sedation; counsel that sterilization is permanent."
  },
  "M06-A-036": {
    summary: "Hysterectomy is the surgical removal of the uterus, with or without cervix, ovaries and tubes. Postoperative care focuses on bleeding, infection, urinary and clot prevention, and emotional adjustment.",
    key: [
      "Total hysterectomy removes uterus and cervix; subtotal keeps the cervix; TAH-BSO also removes ovaries and tubes",
      "Approaches: abdominal, vaginal, laparoscopic or robotic",
      "Removal of ovaries causes immediate surgical menopause",
      "Patient no longer menstruates or can become pregnant",
      "Major risks: hemorrhage, infection, thromboembolism, injury to bladder or ureter"
    ],
    assess: [
      "Vital signs, vaginal bleeding (pad count) and incision",
      "Urine output and signs of urinary retention or UTI",
      "Calf pain or swelling (DVT) and bowel function",
      "Emotional response, body image and menopausal symptoms"
    ],
    care: [
      "Monitor vaginal bleeding; expect small to moderate drainage that decreases over days",
      "Maintain the indwelling catheter and assess urine output",
      "Apply sequential compression devices and encourage early ambulation to prevent DVT",
      "Provide incentive spirometry, pain control and incision care",
      "Support emotional adjustment and discuss hormone therapy if the ovaries were removed"
    ],
    teach: [
      "Avoid heavy lifting (more than about 10 pounds), intercourse and tampons for about 6 weeks or as the surgeon directs",
      "Walk daily and avoid sitting for long periods",
      "Report heavy bleeding, foul discharge, fever or calf pain",
      "Surgical menopause symptoms may start soon after surgery"
    ],
    redFlags: [
      "Saturating more than one pad per hour -> hemorrhage; notify the surgeon",
      "Calf pain, chest pain or dyspnea -> DVT/PE; emergency",
      "Fever, wound redness or purulent drainage -> infection; report"
    ],
    priority: "Monitor for hemorrhage and prevent venous thromboembolism through early ambulation and compression."
  },
  "M06-A-037": {
    summary: "Dilation and curettage (D&C) is a procedure that widens the cervix and scrapes or suctions the uterine lining, used for diagnosis, abnormal bleeding or pregnancy loss. Nurses monitor bleeding and watch for perforation and infection.",
    key: [
      "Indications: abnormal bleeding, retained tissue after miscarriage, diagnostic sampling",
      "Done under local, regional or general anesthesia, usually outpatient",
      "Risks: uterine perforation, hemorrhage, infection, cervical injury, Asherman syndrome (scarring)",
      "Expect light bleeding and cramping afterward",
      "Specimens must be labeled and sent to pathology"
    ],
    assess: [
      "Vital signs, level of consciousness after anesthesia",
      "Vaginal bleeding amount (pad count) and abdominal pain",
      "Signs of infection: fever, foul discharge",
      "Emotional response, especially after pregnancy loss"
    ],
    care: [
      "Confirm consent and NPO status before the procedure",
      "Monitor vital signs and bleeding frequently after the procedure",
      "Provide pain relief; mild cramping is expected",
      "Ensure patient can void and is stable before discharge",
      "Offer emotional support and grief resources after pregnancy loss"
    ],
    teach: [
      "Light spotting may last a few days; report soaking more than one pad per hour",
      "Nothing in the vagina (tampons, douching, intercourse) for about 2 weeks or as advised",
      "Report fever, foul discharge, severe pain",
      "Rest for the first day and return to normal activity gradually"
    ],
    redFlags: [
      "Saturating a pad per hour -> hemorrhage; notify provider",
      "Fever above 100.4 F (38 C) or foul discharge -> infection",
      "Severe abdominal pain or rigidity -> possible uterine perforation"
    ],
    priority: "Monitor for hemorrhage and signs of perforation or infection after D&C, and give clear discharge instructions."
  },
  "M06-A-038": {
    summary: "Sexually transmitted infections (STIs) include chlamydia, gonorrhea, syphilis, herpes, HPV, trichomoniasis and HIV. Nurses promote prevention, testing, treatment, partner notification and reporting.",
    key: [
      "Chlamydia and gonorrhea are often asymptomatic; untreated, they cause PID and infertility; treat both when co-infection is possible",
      "Syphilis: painless chancre (primary), rash including palms and soles (secondary); treated with IM benzathine penicillin G",
      "Herpes is lifelong with recurrent painful vesicles; antivirals reduce outbreaks",
      "HPV causes genital warts and cervical cancer; vaccine prevents it",
      "Chlamydia, gonorrhea, syphilis and HIV are reportable; partners need testing and treatment"
    ],
    assess: [
      "Sexual history: partners, practices, condom use",
      "Discharge, dysuria, genital lesions, pelvic pain or rash",
      "Often asymptomatic; screen high-risk patients",
      "Pregnancy status and allergies before treatment"
    ],
    meds: [
      "Chlamydia: doxycycline or azithromycin; gonorrhea: IM ceftriaxone; trichomoniasis: metronidazole (no alcohol)",
      "Syphilis: benzathine penicillin G IM; Jarisch-Herxheimer reaction (fever, chills) may occur",
      "Herpes: acyclovir or valacyclovir; hydrate and monitor kidney function"
    ],
    care: [
      "Collect specimens (NAAT, cultures, serology) before treatment",
      "Give treatment as ordered and confirm allergies",
      "Educate on partner notification and abstaining until treatment is complete",
      "Maintain confidentiality; report to the health department as required",
      "Offer HIV testing and vaccines (HPV, hepatitis B)"
    ],
    teach: [
      "Use condoms consistently and limit partners",
      "Complete the full treatment and avoid sex until partners are treated",
      "Get retested as recommended (for example after chlamydia or gonorrhea)",
      "Herpes can spread even without lesions; use suppressive therapy and condoms"
    ],
    redFlags: [
      "Pelvic pain with fever -> PID; urgent evaluation",
      "Pregnant patient with an STI -> notify provider; risk to newborn",
      "Neurologic or vision changes with syphilis -> notify provider immediately"
    ],
    priority: "Treat the patient and partners, maintain confidentiality and report as required; condoms reduce risk."
  },
  "M06-A-040": {
    summary: "Postmenopausal osteoporosis is bone loss caused by falling estrogen, increasing the risk of fragility fractures of the hip, spine and wrist. Prevention, bone density screening and fall prevention are key.",
    key: [
      "Diagnosis by DEXA scan: T-score of -2.5 or lower",
      "Risk factors: menopause, low body weight, smoking, alcohol, steroid use, family history, low calcium and vitamin D",
      "Prevention: calcium, vitamin D, weight-bearing exercise, no smoking",
      "Treatment includes bisphosphonates, denosumab and other agents",
      "Vertebral fractures cause height loss and kyphosis"
    ],
    assess: [
      "Height loss, stooped posture (dowager hump) and back pain",
      "History of fractures and fall risk",
      "Dietary calcium and vitamin D intake, smoking and alcohol use",
      "Medications that cause bone loss, such as long-term corticosteroids"
    ],
    labs: [
      "DEXA T-score: normal above -1.0; osteopenia -1.0 to -2.5; osteoporosis -2.5 or lower",
      "Serum calcium 8.5-10.5 mg/dL (typical adult range)",
      "25-hydroxyvitamin D usually 30 ng/mL or higher is sufficient (typical adult range)"
    ],
    meds: [
      "Alendronate: take on an empty stomach with a full glass of water, stay upright for at least 30 minutes; report chest pain or trouble swallowing",
      "Report jaw pain or thigh pain (rare osteonecrosis or atypical fracture)",
      "Calcium and vitamin D supplements as prescribed"
    ],
    care: [
      "Promote fall prevention: remove rugs, improve lighting, use assistive devices",
      "Encourage weight-bearing exercise such as walking",
      "Teach safe body mechanics and avoid spinal flexion and heavy lifting",
      "Review medications that increase fall risk",
      "Support adherence to bone medications"
    ],
    teach: [
      "Calcium about 1200 mg per day for women over 50 (diet plus supplement) and vitamin D 800-1000 IU as advised",
      "Stop smoking and limit alcohol",
      "Get bone density testing as recommended",
      "Report sudden back pain, which may be a vertebral fracture"
    ],
    redFlags: [
      "Sudden severe back pain after minor strain -> possible vertebral fracture",
      "Hip pain after a fall -> suspect hip fracture; immobilize and call for help",
      "Chest pain or trouble swallowing on bisphosphonates -> stop and call the provider"
    ],
    priority: "Prevent fractures: calcium, vitamin D, weight-bearing exercise, fall prevention and correct bisphosphonate use."
  },
  "M07-A-001": {
    summary: "Pharmacokinetics is what the body does to a drug: absorption, distribution, metabolism and excretion (ADME). Nurses use it to predict onset, duration and risk of toxicity.",
    key: [
      "ADME: absorption, distribution, metabolism (biotransformation), excretion",
      "Bioavailability is the fraction of the drug reaching circulation; IV is 100%",
      "First-pass effect: oral drugs are partly metabolized by the liver before reaching systemic circulation",
      "Liver and kidney function strongly alter drug levels",
      "Older adults and infants have different pharmacokinetics and higher risk of toxicity"
    ],
    assess: [
      "Liver function (AST, ALT) and kidney function (creatinine, eGFR)",
      "Albumin level, age, weight and hydration",
      "Route of administration and food or drug interactions",
      "Signs of drug accumulation or toxicity"
    ],
    care: [
      "Verify organ function before giving drugs cleared by the liver or kidneys",
      "Administer drugs at correct times with respect to food",
      "Monitor serum drug levels for narrow therapeutic index drugs",
      "Question doses that seem high for older adults or those with renal impairment",
      "Report suspected accumulation to the provider"
    ],
    teach: [
      "Take medications with or without food exactly as directed",
      "Do not crush extended-release products",
      "Tell the provider about all supplements and over-the-counter drugs",
      "Report new symptoms after starting a drug"
    ],
    redFlags: [
      "Decreased urine output with renally cleared drug -> hold and notify provider",
      "Signs of toxicity (confusion, bradycardia, nausea) -> hold dose and report",
      "Jaundice or elevated liver enzymes -> notify provider"
    ],
    priority: "Impaired liver or kidney function slows clearance and raises toxicity risk, so question doses and monitor levels."
  },
  "M07-A-002": {
    summary: "Pharmacodynamics is what a drug does to the body: its receptor actions, effects and the dose-response relationship. It explains onset, peak, duration, therapeutic index and drug selectivity.",
    key: [
      "Agonists activate receptors; antagonists block them",
      "Onset, peak and duration describe the time course of drug action",
      "Therapeutic index: ratio between toxic and effective doses; narrow index drugs need close monitoring",
      "Tolerance, dependence and tachyphylaxis change drug response over time",
      "Selectivity: drugs that affect only target receptors have fewer side effects"
    ],
    assess: [
      "Therapeutic response: pain relief, BP change, glucose",
      "Side effects and adverse effects",
      "Timing of onset and peak for patient safety",
      "Changes in response with repeated doses (tolerance)"
    ],
    care: [
      "Assess for the expected effect and side effects after each dose",
      "Know onset and peak so that monitoring and re-dosing are timed correctly",
      "Give narrow therapeutic index drugs with extra caution and obtain levels",
      "Report lack of effect or paradoxical reactions",
      "Document response to medication"
    ],
    teach: [
      "Explain expected effects and when they should start",
      "Do not increase or stop doses without provider guidance",
      "Report effects that are unusual or severe",
      "Avoid alcohol or other drugs that add to effect unless approved"
    ],
    redFlags: [
      "Exaggerated drug response (profound sedation, hypotension) -> hold and notify provider",
      "No therapeutic response -> report and verify administration",
      "Signs of allergic reaction -> stop drug and treat per emergency protocol"
    ],
    priority: "Know the expected response, onset and peak of each drug and monitor patients for both effect and toxicity."
  },
  "M07-A-003": {
    summary: "Absorption is the movement of a drug from the administration site into the bloodstream. Route, formulation, food, pH and blood flow determine how fast and how much drug is absorbed.",
    key: [
      "Fastest: IV (100% bioavailability); then IM, subcutaneous, oral; topical is usually slowest",
      "Sublingual and buccal routes bypass first-pass metabolism",
      "Enteric-coated and extended-release products must not be crushed or chewed",
      "Poor perfusion (shock) slows IM and subcutaneous absorption",
      "Food, antacids and some minerals can reduce or delay oral absorption"
    ],
    assess: [
      "Route ordered and patient's ability to swallow",
      "GI function: vomiting, diarrhea, tube feedings",
      "Circulation at the site, such as edema or shock",
      "Concurrent food, antacids or other drugs affecting absorption"
    ],
    care: [
      "Give drugs with or without food exactly per instructions",
      "Do not crush enteric-coated or extended-release tablets; request alternate formulation",
      "Separate drugs that bind in the gut (for example tetracyclines and fluoroquinolones from antacids, calcium or iron)",
      "Rotate injection sites and check site condition",
      "Use IV route in emergencies for reliable effect"
    ],
    teach: [
      "Take levothyroxine on an empty stomach",
      "Swallow tablets whole unless labeled otherwise",
      "Avoid grapefruit juice with certain drugs",
      "Do not mix medications with food unless told"
    ],
    redFlags: [
      "Vomiting right after a dose -> notify provider about repeating or changing the route",
      "Poor response to IM or subcutaneous drug in a hypotensive patient -> use IV route per order",
      "Severe diarrhea with oral extended-release product -> reassess absorption"
    ],
    priority: "Do not crush extended-release or enteric-coated tablets, and use the IV route when rapid, reliable absorption is needed."
  },
  "M07-A-004": {
    summary: "Distribution is the transport of a drug through the bloodstream to tissues and its binding to plasma proteins. Only unbound (free) drug is active, so low albumin increases drug effect and toxicity.",
    key: [
      "Most drugs bind to albumin; only the free fraction is active",
      "Low albumin (malnutrition, liver disease, burns) means more free drug and higher risk of toxicity",
      "Protein-bound drugs compete: displacement can raise free drug levels (for example warfarin)",
      "Blood-brain barrier and placenta limit or allow drug passage",
      "Heart failure, shock and dehydration alter distribution"
    ],
    assess: [
      "Serum albumin level and nutritional status",
      "Body weight and fat content",
      "Concurrent highly protein-bound drugs",
      "Pregnancy and lactation status"
    ],
    labs: [
      "Serum albumin 3.5-5.0 g/dL (typical adult range); low increases free drug"
    ],
    care: [
      "Check albumin in malnourished or liver disease patients before giving highly protein-bound drugs",
      "Monitor closely for toxicity when two protein-bound drugs are used",
      "Check drug safety in pregnancy and breastfeeding before giving",
      "Adjust doses based on weight and organ function per order",
      "Monitor drug levels as ordered"
    ],
    teach: [
      "Good nutrition helps keep protein levels adequate",
      "Report new medications to all providers",
      "Do not combine drugs without checking",
      "Tell the nurse if pregnant or breastfeeding"
    ],
    redFlags: [
      "Signs of toxicity at normal dose in a patient with low albumin -> hold and call the provider",
      "Bleeding with warfarin plus a displacing drug -> report immediately",
      "Unexpected CNS effects -> assess and notify"
    ],
    priority: "Low albumin raises free drug levels, so anticipate stronger effects and toxicity in malnourished or liver patients."
  },
  "M07-A-005": {
    summary: "Metabolism (biotransformation) is the chemical conversion of drugs, mostly by liver cytochrome P450 enzymes, into inactive or active metabolites. Liver disease and enzyme-altering drugs change drug levels.",
    key: [
      "The liver is the main site; CYP450 enzymes drive most reactions",
      "Enzyme inducers (rifampin, carbamazepine, St. John's wort) lower levels of other drugs",
      "Enzyme inhibitors (grapefruit juice, erythromycin, ketoconazole) raise levels of other drugs",
      "Prodrugs must be metabolized to become active",
      "Infants and older adults metabolize drugs more slowly"
    ],
    assess: [
      "Liver function (AST, ALT, bilirubin) and history of hepatic disease",
      "Age and genetic factors",
      "Concurrent inducers or inhibitors",
      "Alcohol and herbal supplement use"
    ],
    labs: [
      "AST 10-40 U/L and ALT 7-56 U/L (typical adult range); elevations suggest hepatic injury",
      "Total bilirubin 0.1-1.2 mg/dL (typical adult range)"
    ],
    care: [
      "Review liver function before giving hepatically metabolized drugs",
      "Watch for toxicity when an inhibitor is added and loss of effect when an inducer is added",
      "Question doses in hepatic impairment",
      "Monitor drug levels as ordered",
      "Teach to avoid grapefruit with interacting medications"
    ],
    teach: [
      "Avoid grapefruit juice if your drug label warns against it",
      "Limit alcohol; it affects liver metabolism",
      "Tell providers about herbal supplements",
      "Report yellow skin, dark urine or abdominal pain"
    ],
    redFlags: [
      "Jaundice, dark urine or elevated liver enzymes -> hold drug and notify provider",
      "Toxicity signs after starting an inhibitor -> report immediately",
      "Subtherapeutic effect after starting an inducer -> notify provider"
    ],
    priority: "Impaired liver function or interacting drugs change levels; adjust monitoring and question doses accordingly."
  },
  "M07-A-006": {
    summary: "Excretion is the removal of drugs and metabolites from the body, mainly through the kidneys. Reduced renal function causes drug accumulation and toxicity.",
    key: [
      "Kidneys are the main route; others include bile, lungs, sweat and breast milk",
      "Renal impairment prolongs half-life, so doses must be reduced or intervals extended",
      "Older adults have reduced GFR even with normal creatinine",
      "Adequate hydration promotes excretion",
      "Urine pH can affect elimination of some drugs"
    ],
    assess: [
      "Creatinine, BUN and eGFR",
      "Urine output at least 30 mL/hour",
      "Hydration status and age",
      "Use of nephrotoxic drugs together (NSAIDs, aminoglycosides, contrast)"
    ],
    labs: [
      "Creatinine 0.6-1.2 mg/dL (typical adult range)",
      "eGFR 90 mL/min/1.73 m2 or higher is normal (typical adult range); below 60 indicates chronic kidney disease",
      "BUN 7-20 mg/dL (typical adult range)"
    ],
    care: [
      "Check renal function before and during therapy with renally cleared drugs",
      "Hold and notify provider if urine output falls below 30 mL/hour",
      "Maintain hydration unless restricted",
      "Question doses in older adults and renal impairment",
      "Avoid combining nephrotoxic drugs when possible"
    ],
    teach: [
      "Drink fluids as advised",
      "Avoid over-the-counter NSAIDs if you have kidney disease",
      "Report decreased urination or swelling",
      "Tell all providers about kidney problems"
    ],
    redFlags: [
      "Rising creatinine or oliguria -> hold the drug and call the provider",
      "Signs of drug accumulation (sedation, confusion, bradycardia) -> report",
      "Flank pain or hematuria -> notify provider"
    ],
    priority: "Check renal function before giving renally cleared drugs and report low urine output before the next dose."
  },
  "M07-A-007": {
    summary: "Half-life is the time for the serum concentration of a drug to fall by 50%. It determines dosing frequency and how long a drug takes to reach steady state or clear from the body.",
    key: [
      "A drug reaches steady state after about 4-5 half-lives of regular dosing",
      "A drug is mostly eliminated after about 4-5 half-lives",
      "Long half-life drugs are given less often but accumulate in renal or hepatic impairment",
      "Loading doses speed up reaching therapeutic levels",
      "Half-life is prolonged in older adults and organ dysfunction"
    ],
    assess: [
      "Organ function that alters half-life",
      "Dosing schedule and last dose time",
      "Signs of accumulation: sedation, confusion, bradycardia",
      "Serum levels as ordered"
    ],
    care: [
      "Time doses precisely so levels remain therapeutic",
      "Expect a delay of days before steady state for long half-life drugs",
      "Monitor longer for effects and adverse reactions after stopping a long half-life drug",
      "Report toxicity quickly and hold doses as ordered",
      "Draw levels at the right time per protocol"
    ],
    teach: [
      "Take doses at the same time every day",
      "It may take days to see the full effect",
      "Effects can last after stopping a long half-life drug",
      "Do not double up missed doses unless instructed"
    ],
    redFlags: [
      "Accumulation signs in renal or hepatic failure -> hold dose and notify provider",
      "Overdose of a long half-life drug -> prolonged monitoring needed",
      "Missed doses of a short half-life drug may cause breakthrough symptoms -> report"
    ],
    priority: "Steady state takes about 4-5 half-lives, so do not judge a new regimen's full effect or toxicity too early."
  },
  "M07-A-008": {
    summary: "The therapeutic range is the blood concentration of a drug that is effective without causing toxicity. Narrow-range drugs need serum level monitoring and careful nursing assessment.",
    key: [
      "Below the range: ineffective; above the range: toxicity",
      "Narrow therapeutic index drugs: digoxin, lithium, phenytoin, theophylline, warfarin, aminoglycosides, vancomycin",
      "Levels are drawn at specific times, often trough before the next dose",
      "Treat the patient, not the number: correlate with symptoms",
      "Ranges vary by lab and indication"
    ],
    assess: [
      "Symptoms of toxicity or subtherapeutic effect",
      "Time of last dose and time of level draw",
      "Organ function, albumin, interacting drugs",
      "Adherence"
    ],
    labs: [
      "Digoxin 0.5-2.0 ng/mL (typical adult range); heart failure targets often 0.5-0.9",
      "Lithium 0.6-1.2 mEq/L (typical adult range); above 1.5 is toxic",
      "Phenytoin 10-20 mcg/mL (typical adult range)",
      "Theophylline 10-20 mcg/mL (typical adult range)",
      "Therapeutic INR on warfarin usually 2.0-3.0"
    ],
    care: [
      "Draw levels at the correct time (usually just before the next dose)",
      "Hold the dose and notify provider if the level is above range or signs of toxicity appear",
      "Report subtherapeutic levels and check adherence",
      "Monitor related labs (potassium with digoxin, kidney function with lithium)",
      "Document level time and dose time"
    ],
    teach: [
      "Keep lab appointments for drug level checks",
      "Take the medication consistently at the same times",
      "Know the signs of toxicity for the drug",
      "Do not change doses without the provider"
    ],
    redFlags: [
      "Toxic level with symptoms -> hold drug, notify provider, prepare antidote or treatment",
      "Lithium toxicity (coarse tremor, vomiting, confusion) -> hold and notify",
      "Digoxin toxicity (bradycardia, visual changes, nausea) -> hold and notify"
    ],
    priority: "For narrow-range drugs, draw levels at the correct time and hold the dose if toxicity is suspected."
  },
  "M07-A-009": {
    summary: "Peak and trough levels measure the highest and lowest serum concentrations of a drug during a dosing interval. They guide dosing of drugs such as aminoglycosides and vancomycin to maintain efficacy while avoiding toxicity.",
    key: [
      "Trough: lowest level, drawn just before the next dose (within about 30 minutes before)",
      "Peak: highest level, drawn after the dose is absorbed; for IV drugs, about 30 minutes after the infusion ends",
      "Elevated trough means drug is accumulating and toxicity risk",
      "Low peak means possible underdosing",
      "Timing errors give misleading values; record exact draw and dose times"
    ],
    assess: [
      "Time of last and next doses",
      "Renal function and urine output",
      "Signs of toxicity (ototoxicity, nephrotoxicity)",
      "Signs of subtherapeutic effect: persistent fever, worsening infection"
    ],
    labs: [
      "Vancomycin trough typically 10-20 mcg/mL (typical adult range); target depends on indication",
      "Gentamicin peak about 5-10 mcg/mL and trough below 2 mcg/mL (typical adult range, regimen dependent)",
      "Confirm local ranges with the lab"
    ],
    care: [
      "Draw trough before the next dose is given; hold the dose until the result is reviewed if ordered",
      "Draw peak at the specified time after the dose ends and document exact time",
      "Do not draw from the IV line used for infusion",
      "Notify provider of elevated levels and signs of toxicity",
      "Monitor creatinine, urine output and hearing"
    ],
    teach: [
      "Explain why timed blood tests are needed",
      "Report ringing in ears, hearing loss or dizziness",
      "Stay hydrated",
      "Keep follow-up lab appointments"
    ],
    redFlags: [
      "Rising trough or creatinine -> hold dose and notify the provider",
      "New tinnitus or hearing change -> report immediately",
      "Oliguria -> notify the provider before the next dose"
    ],
    priority: "Draw the trough just before the next dose and the peak at the ordered time after the dose, and record exact times."
  },
  "M07-A-010": {
    summary: "The rights of medication administration are a safety framework to prevent errors. The core five or six are right patient, drug, dose, route, time and documentation, with additional rights for reason, response and education.",
    key: [
      "Core rights: patient, drug, dose, route, time, documentation",
      "Extended rights: reason, right to refuse, right assessment, right evaluation, right education",
      "Use two patient identifiers (name and date of birth); never room number",
      "Check the label three times: when removing, before preparing and before giving or returning",
      "Verify allergies and scan barcodes when available"
    ],
    assess: [
      "Allergies and weight when relevant",
      "Baseline vital signs or labs needed before the drug",
      "Patient's ability to swallow and understanding",
      "Response to the medication afterward"
    ],
    care: [
      "Compare the order, MAR and drug label each time",
      "Use two identifiers at the bedside and scan the wristband",
      "Explain the drug and its purpose before giving",
      "Never give a drug you did not prepare yourself",
      "Document immediately after giving, not before, and evaluate response",
      "Question any unclear or unsafe order before giving"
    ],
    teach: [
      "Teach patients the name, purpose and side effects of each medication",
      "Encourage patients to speak up if a pill looks different",
      "Remind patients that they can refuse medications",
      "Give written instructions for discharge medications"
    ],
    redFlags: [
      "Order unclear, illegible or unsafe -> clarify with the prescriber before administering",
      "Patient says the drug looks different -> stop and recheck",
      "Allergy conflict -> hold and notify provider"
    ],
    priority: "Never administer a medication when any right cannot be verified; stop, clarify and then give."
  },
  "M07-A-011": {
    summary: "Medication errors are preventable events that cause or could cause patient harm. The nurse's priorities are patient safety, prompt notification, honest reporting and system-focused prevention.",
    key: [
      "Common errors: wrong dose, wrong drug, wrong patient, omission, wrong time, wrong route",
      "Look-alike/sound-alike names and abbreviations contribute (avoid trailing zeros, use leading zeros)",
      "Report all errors and near misses via the facility incident system",
      "Do not mention the incident report in the medical record; chart facts only",
      "Culture of safety focuses on system fixes rather than blame"
    ],
    assess: [
      "Patient's current condition and vital signs",
      "What drug, dose and time were involved",
      "Possible effects based on the drug",
      "Contributing factors such as interruptions or look-alike names"
    ],
    care: [
      "Assess and stabilize the patient first",
      "Notify the provider immediately and follow orders",
      "Document objective facts of the event and the patient's response in the record",
      "Complete an incident report separately; do not reference it in the chart",
      "Notify the nurse manager and disclose to the patient per policy",
      "Participate in follow-up analysis and prevention"
    ],
    teach: [
      "Report errors and near misses without fear; learning prevents future harm",
      "Avoid interruptions during medication preparation",
      "Use barcode scanning and independent double checks for high-alert drugs",
      "Use approved abbreviations only"
    ],
    redFlags: [
      "Patient deterioration after a wrong drug -> call rapid response",
      "Error involving a high-alert drug such as insulin or heparin -> urgent notification and monitoring",
      "Failure to report -> professional and safety consequences"
    ],
    priority: "After any medication error, assess the patient first, then notify the provider, then document facts and file an incident report."
  },
  "M07-A-012": {
    summary: "An adverse drug reaction (ADR) is an unintended harmful response to a medication at normal doses. Types include side effects, allergic reactions, idiosyncratic reactions and toxicity.",
    key: [
      "Side effect: expected, predictable and usually mild effect",
      "Allergic reaction: immune-mediated; ranges from rash to anaphylaxis",
      "Idiosyncratic reaction: unusual, unpredictable response",
      "Anaphylaxis: airway compromise and hypotension; epinephrine IM is first-line",
      "Report serious ADRs to the provider and the FDA MedWatch program"
    ],
    assess: [
      "Rash, hives, itching, swelling of lips or face",
      "Dyspnea, wheezing, stridor, hypotension",
      "New GI, neurologic or cardiac symptoms after a new drug",
      "Allergy history and onset time"
    ],
    care: [
      "Stop the suspected drug and notify the provider",
      "For anaphylaxis: call for help, give epinephrine IM, maintain airway, oxygen and IV fluids as ordered",
      "Monitor vital signs and oxygen saturation closely",
      "Document the reaction and update allergy information in the record",
      "Report to pharmacy and FDA MedWatch as per policy"
    ],
    teach: [
      "Tell all providers about drug allergies and past reactions",
      "Wear a medical alert bracelet for severe allergies",
      "Know how to use an epinephrine auto-injector if prescribed",
      "Report any new symptoms after starting a medication"
    ],
    redFlags: [
      "Stridor, wheezing, hypotension or facial swelling -> anaphylaxis; call a rapid response and give epinephrine",
      "Skin blistering or mucosal sores -> possible Stevens-Johnson syndrome; stop drug and report",
      "Jaundice or severe abdominal pain -> hepatotoxicity; notify provider"
    ],
    priority: "Stop the drug, maintain the airway and give epinephrine IM for suspected anaphylaxis."
  },
  "M07-A-013": {
    summary: "Drug interactions occur when one drug, food or supplement changes the effect of another. They may increase toxicity, reduce effectiveness or cause unexpected adverse events.",
    key: [
      "Additive, synergistic and antagonistic effects are common types",
      "Examples: warfarin with NSAIDs or aspirin increases bleeding; MAOIs with tyramine foods cause hypertensive crisis",
      "Grapefruit juice inhibits CYP3A4 and raises levels of many drugs",
      "SSRIs plus other serotonergic drugs can cause serotonin syndrome",
      "Diuretics cause hypokalemia, which increases digoxin toxicity"
    ],
    assess: [
      "Full medication list including OTC, herbal and supplements",
      "Diet and alcohol use",
      "Signs of exaggerated or reduced drug effect",
      "Renal and liver function"
    ],
    care: [
      "Review new orders for interactions before giving",
      "Notify the provider or pharmacist of potential interactions",
      "Monitor labs (INR, potassium, drug levels) when interacting drugs are used",
      "Space interacting drugs apart when directed (for example antacids and quinolones)",
      "Update the medication list at every encounter"
    ],
    teach: [
      "Tell every provider and pharmacist about all drugs and supplements",
      "Avoid grapefruit juice if labeled",
      "Do not start new over-the-counter products without checking",
      "Avoid alcohol with sedating or hepatotoxic drugs"
    ],
    redFlags: [
      "Unexplained bleeding on warfarin plus a new drug -> check INR and report",
      "Agitation, fever, tremor, hyperreflexia -> serotonin syndrome; stop drugs and call provider",
      "Severe headache and high BP on an MAOI -> hypertensive crisis; emergency"
    ],
    priority: "Check every new order against the patient's current drugs, foods and supplements before administering."
  },
  "M07-A-014": {
    summary: "A contraindication is a condition or factor that makes a drug unsafe for a patient. Absolute contraindications forbid use; relative ones allow use only with caution and monitoring.",
    key: [
      "Absolute: drug should not be given (for example penicillin in anaphylaxis to penicillin)",
      "Relative: benefits may outweigh risks with careful monitoring",
      "Common contraindications: allergy, pregnancy (ACE inhibitors, warfarin, statins), severe renal or hepatic disease",
      "Age-specific: tetracyclines in young children, aspirin in children with viral illness (Reye syndrome)",
      "Nurses must catch contraindications before administering"
    ],
    assess: [
      "Allergies and previous reactions",
      "Pregnancy and breastfeeding status",
      "Medical conditions such as asthma, heart block or kidney disease",
      "Age, weight and current drugs"
    ],
    care: [
      "Review allergies and history before each new drug",
      "Hold the drug and notify the provider if a contraindication is found",
      "Confirm pregnancy status before teratogenic drugs",
      "Document the reason for holding the drug",
      "Suggest alternatives through the provider"
    ],
    teach: [
      "Tell providers about all allergies, conditions and pregnancy plans",
      "Do not use another person's medicine",
      "Read labels for warnings",
      "Carry a current medication and allergy list"
    ],
    redFlags: [
      "Known allergy to the ordered drug -> do not give; notify provider",
      "Pregnant patient ordered a teratogenic drug -> hold and call the provider",
      "Beta blocker in a patient with severe bradycardia or heart block -> hold and clarify"
    ],
    priority: "When a contraindication is identified, hold the drug and notify the prescriber before giving."
  },
  "M07-A-015": {
    summary: "Drug toxicity is harm from excessive drug concentration, from overdose, accumulation or interaction. Nurses recognize early signs, stop the drug and know the key antidotes.",
    key: [
      "Causes: overdose, impaired excretion, drug interactions, narrow therapeutic index",
      "Know common antidotes: acetylcysteine (acetaminophen), naloxone (opioids), flumazenil (benzodiazepines), protamine (heparin), vitamin K (warfarin), digoxin immune fab (digoxin)",
      "Calcium gluconate reverses magnesium sulfate toxicity",
      "Activated charcoal may be used for recent oral ingestion in alert patients",
      "ABCs come first in any overdose"
    ],
    assess: [
      "Airway, breathing and circulation; level of consciousness",
      "Drug-specific signs: bradycardia and vision changes (digoxin), respiratory depression (opioids), absent reflexes (magnesium)",
      "Time, amount and type of drug taken",
      "Serum drug levels and renal and liver function"
    ],
    care: [
      "Maintain airway, breathing and circulation first",
      "Stop the offending drug and notify the provider",
      "Administer the specific antidote as ordered",
      "Monitor vital signs, ECG, urine output and neurologic status",
      "Contact poison control and document"
    ],
    meds: [
      "Naloxone reverses opioids but has a short duration; monitor for return of respiratory depression",
      "Acetylcysteine is the antidote for acetaminophen overdose",
      "Vitamin K reverses warfarin; protamine reverses heparin"
    ],
    teach: [
      "Store medications securely and away from children",
      "Know the signs of toxicity for your drug",
      "Do not double doses",
      "Keep poison control (1-800-222-1222) number accessible"
    ],
    redFlags: [
      "Respiratory depression or unresponsiveness -> support airway and give naloxone for opioids",
      "Severe bradycardia or arrhythmia -> notify provider and prepare antidote",
      "Seizures -> protect airway and notify provider immediately"
    ],
    priority: "In suspected toxicity, secure the airway first, then give the specific antidote and notify the provider."
  },
  "M07-A-016": {
    summary: "High-alert medications carry a heightened risk of serious harm when used in error. Examples include insulin, heparin, opioids, concentrated potassium chloride, chemotherapy and magnesium sulfate.",
    key: [
      "ISMP lists drugs such as insulin, anticoagulants, opioids, concentrated electrolytes, neuromuscular blockers, chemotherapy",
      "Safeguards: independent double checks, smart pumps, standard concentrations and barcode scanning",
      "Concentrated potassium chloride must never be given IV push",
      "Insulin errors are very common: use only insulin syringes and verify units",
      "Errors are not more frequent but consequences are more severe"
    ],
    assess: [
      "Correct drug, concentration, dose and rate before giving",
      "Baseline labs and vital signs (for example glucose, aPTT, respiratory rate, potassium)",
      "Patient response and early signs of toxicity",
      "Allergies and renal or hepatic function"
    ],
    care: [
      "Perform an independent double check with a second nurse as per policy",
      "Use smart infusion pumps and verify rate and concentration",
      "Verify dose calculations and units; never abbreviate U for units",
      "Monitor frequently for adverse effects",
      "Have reversal agents available (naloxone, protamine, vitamin K)"
    ],
    teach: [
      "Teach patients to confirm the name and dose of their high-alert drugs",
      "Teach bleeding precautions for anticoagulants",
      "Teach hypoglycemia recognition for insulin",
      "Encourage patients to ask questions"
    ],
    redFlags: [
      "Respiratory rate below 12 or sedation with opioids -> hold the dose and notify provider",
      "Bleeding on heparin -> stop infusion and notify provider; protamine available",
      "Insulin dosing error -> check glucose immediately and treat hypoglycemia"
    ],
    priority: "Use an independent double check for every high-alert medication, and never give concentrated potassium by IV push."
  },
  "M07-A-017": {
    summary: "Controlled substances are drugs regulated by the DEA because of potential for abuse and dependence, classified in Schedules I-V. Nurses must follow strict storage, counting, administration and wasting procedures.",
    key: [
      "Schedule I: no accepted medical use; Schedule II: high abuse potential but accepted use (morphine, oxycodone, fentanyl)",
      "Schedules III-V have progressively lower abuse potential",
      "Schedule II prescriptions cannot be refilled",
      "Store in locked storage with access control and count at every shift change",
      "Waste unused portions with a licensed witness and document it"
    ],
    assess: [
      "Pain level and respiratory status before and after giving",
      "Signs of misuse or diversion by patients or staff",
      "Sedation level and vital signs",
      "History of substance use disorder"
    ],
    care: [
      "Sign out and document each dose in the controlled substance record",
      "Count controlled substances at every shift change with another nurse; report any discrepancy immediately",
      "Waste unused drug in the presence of a witness",
      "Assess for respiratory depression and sedation after opioids",
      "Report suspected diversion per facility policy and state board requirements"
    ],
    teach: [
      "Store opioids securely at home and dispose of them properly",
      "Never share prescriptions",
      "Avoid alcohol and sedatives with opioids",
      "Use take-back programs or approved disposal for unused drugs"
    ],
    redFlags: [
      "Count discrepancy -> report at once to supervisor and pharmacy",
      "Suspected colleague diversion or impairment -> report per policy",
      "Respiratory rate under 12 or unarousable patient -> stop opioid, call for help, give naloxone"
    ],
    priority: "Count controlled substances with a witness at each shift change and report any discrepancy immediately."
  },
  "M07-A-018": {
    summary: "Medication calculations ensure safe dosing, an essential NCLEX skill. Master the basic formula, weight-based dosing, IV rates and unit conversions, and always verify safe dose ranges.",
    key: [
      "Basic formula: (Desired dose / Dose on hand) x Quantity = Amount to give. Example: ordered 500 mg, available 250 mg per 5 mL -> (500/250) x 5 = 10 mL",
      "Weight-based: dose = mg/kg x weight in kg. Example: 5 mg/kg x 60 kg = 300 mg. Convert lb to kg by dividing by 2.2 (132 lb / 2.2 = 60 kg)",
      "IV rate (mL/hr) = total volume / time in hours. Example: 1000 mL over 8 hours = 125 mL/hr",
      "Drip rate (gtt/min) = (volume x drop factor) / time in minutes. Example: 1000 mL x 15 gtt/mL / 480 min = 31.25, round to 31 gtt/min",
      "Conversions: 1 g = 1000 mg; 1 mg = 1000 mcg; 1 kg = 2.2 lb; 1 tsp = 5 mL"
    ],
    assess: [
      "Order for dose, route and frequency; patient weight in kg",
      "Available drug strength and the unit on the label",
      "Safe dose range for the patient",
      "Whether the answer makes sense (reasonableness check)"
    ],
    care: [
      "Convert all values to the same unit before calculating",
      "Use a leading zero (0.5 mg) and never a trailing zero (5.0 mg)",
      "Round only at the end; pediatric and high-alert doses often follow specific rounding rules",
      "Ask a second nurse to double check high-alert drug calculations",
      "Question any dose that seems unreasonable before giving"
    ],
    teach: [
      "Always write units next to every number; use dimensional analysis to verify",
      "Practice setting up the problem the same way every time",
      "Check the answer: does the amount to give fit the available form (for example 1-2 tablets)?",
      "Watch for lb versus kg and mg versus mcg traps"
    ],
    redFlags: [
      "Decimal point errors (10-fold overdose) -> recheck with a second nurse",
      "Dose exceeds the safe range -> hold and clarify with the prescriber",
      "Unit confusion (mg vs mcg) -> verify the order and label"
    ],
    priority: "Convert units first, do the calculation, and always ask whether the answer is reasonable before giving."
  },
  "M07-A-019": {
    summary: "IV medication administration delivers drugs directly into the bloodstream for rapid and complete effect, which increases the risk of serious errors and complications. The nurse verifies compatibility, rate and line patency.",
    key: [
      "Methods: IV push, intermittent infusion (piggyback), continuous infusion and PCA",
      "Check IV site for patency and signs of infiltration or phlebitis before every dose",
      "Verify drug compatibility with the solution and other drugs in the line",
      "Push drugs at the labeled rate; too-fast administration can cause cardiovascular collapse",
      "Use smart pumps for infusions and follow aseptic technique"
    ],
    assess: [
      "IV site: redness, swelling, pain, coolness, leaking",
      "Blood return and ease of flushing",
      "Allergies, baseline vital signs and labs",
      "Patient response during and after the infusion"
    ],
    care: [
      "Perform hand hygiene, scrub the needleless connector and flush with saline before and after",
      "Verify the right drug, dilution, rate and compatibility with pharmacy if unsure",
      "Give IV push slowly as per label and monitor the patient",
      "Monitor for infusion reactions, infiltration and extravasation",
      "Stop the infusion immediately if infiltration or a reaction occurs and notify the provider"
    ],
    teach: [
      "Report pain, burning, swelling or redness at the IV site",
      "Report itching, chills, dyspnea or chest tightness during infusions",
      "Do not adjust the IV pump or tubing",
      "Explain the purpose of the medication"
    ],
    redFlags: [
      "Infiltration or extravasation -> stop infusion, leave catheter in to aspirate if per policy and notify provider",
      "Anaphylaxis during infusion -> stop, maintain airway and give epinephrine as ordered",
      "Air in the line or sudden dyspnea and chest pain -> possible air embolism; clamp, position left side, head down and call for help"
    ],
    priority: "Verify IV patency and compatibility before giving, and stop the infusion at the first sign of infiltration or a reaction."
  },
  "M07-B-001": {
    summary: "Antihypertensives lower blood pressure to prevent stroke, heart attack and kidney disease. Major classes include diuretics, ACE inhibitors, ARBs, beta blockers and calcium channel blockers.",
    key: [
      "First-line classes: thiazide diuretics, ACE inhibitors, ARBs and calcium channel blockers",
      "Beta blockers are preferred with heart failure, post-MI or tachyarrhythmias",
      "Hypertension is generally defined as 130/80 mm Hg or higher",
      "Many patients need two or more drugs",
      "Main safety issues: orthostatic hypotension, adherence and abrupt withdrawal effects"
    ],
    assess: [
      "Blood pressure (lying, sitting, standing) and heart rate before each dose",
      "Electrolytes and kidney function",
      "Symptoms of hypotension: dizziness, syncope, fatigue",
      "Pregnancy status for ACE inhibitors and ARBs"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); watch with diuretics, ACE inhibitors and ARBs",
      "Creatinine 0.6-1.2 mg/dL (typical adult range); rising suggests renal injury",
      "Sodium 135-145 mEq/L (typical adult range)"
    ],
    meds: [
      "Hold the dose and notify the provider if systolic BP is below the ordered parameter or HR is below 60 with beta blockers",
      "Do not stop beta blockers or clonidine abruptly (rebound hypertension)",
      "ACE inhibitors and ARBs are contraindicated in pregnancy"
    ],
    care: [
      "Check BP and pulse before giving; hold per parameters",
      "Teach to rise slowly to prevent falls",
      "Monitor electrolytes and kidney function",
      "Encourage lifestyle changes: DASH diet, weight loss, exercise, less sodium",
      "Assess adherence barriers such as cost and side effects"
    ],
    teach: [
      "Take medication every day even if you feel well",
      "Do not stop suddenly",
      "Rise slowly from lying or sitting",
      "Limit sodium and alcohol and do not smoke"
    ],
    redFlags: [
      "BP 180/120 or higher with headache, chest pain, vision change or neurologic signs -> hypertensive emergency; notify immediately",
      "Fainting or severe hypotension -> hold drug, lie patient flat and call provider",
      "Lip or tongue swelling on ACE inhibitor -> angioedema; emergency"
    ],
    priority: "Check BP and heart rate before each dose, hold per parameters, and teach never to stop abruptly."
  },
  "M07-B-002": {
    summary: "ACE inhibitors (-pril drugs such as lisinopril and enalapril) lower blood pressure and protect the heart and kidneys. Key risks are persistent dry cough, hyperkalemia, angioedema and fetal harm.",
    key: [
      "Block conversion of angiotensin I to II, causing vasodilation and less aldosterone",
      "Used for hypertension, heart failure, post-MI and diabetic kidney disease",
      "Dry nonproductive cough is the most common side effect; switch to an ARB if bothersome",
      "Contraindicated in pregnancy and with history of angioedema",
      "Cause hyperkalemia; avoid potassium supplements and salt substitutes"
    ],
    assess: [
      "BP before and after the first dose (first-dose hypotension)",
      "Potassium and creatinine",
      "Dry cough, facial or tongue swelling",
      "Pregnancy status and volume status"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); above 5.0 is hyperkalemia",
      "Creatinine 0.6-1.2 mg/dL (typical adult range); a rise over 30% needs evaluation"
    ],
    meds: [
      "Hold and notify provider for hyperkalemia, hypotension or acute kidney injury",
      "Avoid with potassium-sparing diuretics, potassium supplements and NSAIDs unless monitored",
      "Stop immediately and notify the provider for angioedema"
    ],
    care: [
      "Check BP before giving; first dose may cause marked hypotension",
      "Monitor potassium and kidney function",
      "Teach to rise slowly",
      "Report dry cough and swelling promptly",
      "Confirm patient is not pregnant"
    ],
    teach: [
      "Dry cough is common; report it",
      "Avoid salt substitutes (contain potassium)",
      "Report swelling of face, lips or tongue immediately",
      "Use effective contraception; stop and call if pregnant"
    ],
    redFlags: [
      "Swelling of lips, tongue or throat -> angioedema; airway emergency, call rapid response and give epinephrine",
      "Muscle weakness or arrhythmia -> hyperkalemia; check ECG and potassium",
      "Positive pregnancy test -> stop drug and notify provider"
    ],
    priority: "Monitor for angioedema and hyperkalemia, and avoid in pregnancy."
  },
  "M07-B-003": {
    summary: "Angiotensin II receptor blockers (ARBs, -sartan drugs such as losartan and valsartan) lower blood pressure like ACE inhibitors but rarely cause cough. They carry the same risks of hyperkalemia, kidney injury and fetal harm.",
    key: [
      "Block the angiotensin II receptor to cause vasodilation and decrease aldosterone",
      "Used when patients cannot tolerate ACE inhibitor cough; also for heart failure and diabetic nephropathy",
      "Contraindicated in pregnancy",
      "Angioedema is less common but still possible",
      "Do not combine ACE inhibitors and ARBs routinely"
    ],
    assess: [
      "Blood pressure and orthostatic changes",
      "Potassium and creatinine",
      "Facial or tongue swelling",
      "Pregnancy status"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); monitor for hyperkalemia",
      "Creatinine 0.6-1.2 mg/dL (typical adult range)"
    ],
    meds: [
      "Hold and notify the provider for hypotension, hyperkalemia or rising creatinine",
      "Avoid potassium supplements and salt substitutes",
      "Stop in pregnancy and notify provider"
    ],
    care: [
      "Check blood pressure before each dose",
      "Monitor potassium and kidney function periodically",
      "Teach to rise slowly to prevent orthostatic hypotension",
      "Encourage consistent daily dosing and BP monitoring at home",
      "Confirm contraception use in women of childbearing age"
    ],
    teach: [
      "Take at the same time every day, with or without food",
      "Report swelling of face, lips or tongue",
      "Avoid salt substitutes and potassium supplements unless prescribed",
      "Do not take if pregnant or planning pregnancy"
    ],
    redFlags: [
      "Facial or throat swelling -> angioedema; emergency",
      "Weakness, palpitations, ECG changes -> hyperkalemia",
      "Marked drop in urine output -> acute kidney injury; notify provider"
    ],
    priority: "ARBs are an alternative to ACE inhibitors when cough occurs, but they share the same pregnancy and hyperkalemia warnings."
  },
  "M07-B-004": {
    summary: "Beta blockers (-olol drugs such as metoprolol, atenolol and propranolol) slow heart rate and lower blood pressure and myocardial oxygen demand. They are used for hypertension, angina, heart failure, MI and arrhythmias.",
    key: [
      "Cardioselective (metoprolol, atenolol) mainly affect the heart; nonselective (propranolol) can cause bronchospasm",
      "Do not stop abruptly: rebound tachycardia, hypertension, angina or MI",
      "Can mask signs of hypoglycemia (tachycardia, tremor) in diabetic patients",
      "Contraindicated in severe bradycardia, heart block and acute decompensated heart failure",
      "Use caution in asthma and COPD"
    ],
    assess: [
      "Apical pulse for a full minute and blood pressure before each dose",
      "Breath sounds, especially in asthma or COPD",
      "Signs of heart failure: edema, weight gain, dyspnea",
      "Blood glucose in diabetics"
    ],
    meds: [
      "Hold the dose and notify the provider if heart rate is below 60 beats/min or systolic BP is below ordered parameter (often below 90-100)",
      "Take consistently; taper slowly when discontinuing",
      "Nonselective agents are avoided in asthma"
    ],
    care: [
      "Check pulse and blood pressure before every dose",
      "Monitor for bradycardia, hypotension and fatigue",
      "Teach to rise slowly and report dizziness",
      "Check blood glucose more often in diabetics",
      "Monitor weight and edema for heart failure"
    ],
    teach: [
      "Check your pulse daily and report a pulse below 60",
      "Never stop abruptly",
      "Diabetics should check glucose often because symptoms of low sugar may be masked",
      "Report shortness of breath, swelling or wheezing"
    ],
    redFlags: [
      "HR below 50 with dizziness or hypotension -> hold dose; notify provider",
      "Wheezing or dyspnea in asthma patient -> hold and notify provider",
      "Chest pain after missed doses -> possible rebound angina; emergency"
    ],
    priority: "Check apical pulse and blood pressure before each dose, hold for bradycardia or hypotension, and never stop abruptly."
  },
  "M07-B-005": {
    summary: "Calcium channel blockers (amlodipine, nifedipine, verapamil, diltiazem) relax vascular smooth muscle and, for non-dihydropyridines, slow heart rate. They treat hypertension, angina and some tachyarrhythmias.",
    key: [
      "Dihydropyridines (amlodipine, nifedipine): vasodilation; cause peripheral edema, flushing, headache and reflex tachycardia",
      "Non-dihydropyridines (verapamil, diltiazem): slow HR and AV conduction; cause bradycardia and constipation (verapamil)",
      "Avoid non-dihydropyridines with beta blockers due to heart block risk and in heart failure with reduced EF",
      "Grapefruit juice can raise levels of some CCBs",
      "Gingival hyperplasia can occur"
    ],
    assess: [
      "Heart rate, blood pressure and ECG (PR interval)",
      "Peripheral edema and signs of heart failure",
      "Bowel function",
      "Liver function for some agents"
    ],
    meds: [
      "Hold and notify the provider for HR below 60 (verapamil, diltiazem) or hypotension",
      "Do not crush extended-release forms",
      "IV calcium is an antidote for severe toxicity along with supportive care"
    ],
    care: [
      "Check pulse and BP before every dose",
      "Encourage fluids, fiber and physical activity to prevent constipation",
      "Elevate legs and monitor edema",
      "Teach good oral hygiene for gum overgrowth",
      "Teach to avoid grapefruit juice"
    ],
    teach: [
      "Rise slowly to avoid dizziness",
      "Swallow extended-release tablets whole",
      "Avoid grapefruit juice",
      "Report swelling, slow pulse or fainting"
    ],
    redFlags: [
      "HR under 50, heart block on ECG or syncope -> hold and notify provider",
      "Worsening dyspnea or edema -> possible heart failure",
      "Severe hypotension -> lie flat, call provider"
    ],
    priority: "Check pulse and blood pressure before each dose; non-dihydropyridine CCBs can cause bradycardia and heart block."
  },
  "M07-B-006": {
    summary: "Diuretics increase urine output to remove excess sodium and water, treating hypertension, edema and heart failure. The nurse monitors fluid status, electrolytes and daily weights.",
    key: [
      "Three major classes: loop, thiazide and potassium-sparing",
      "Loop and thiazide diuretics waste potassium; potassium-sparing diuretics retain it",
      "Daily weights are the best measure of fluid loss: 1 kg (2.2 lb) equals about 1 L of fluid",
      "Give in the morning to avoid nocturia",
      "Risks: dehydration, hypotension, electrolyte imbalance and falls"
    ],
    assess: [
      "Daily weight, intake and output",
      "Blood pressure, skin turgor and edema",
      "Potassium, sodium and kidney function",
      "Lung sounds in heart failure"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range)",
      "Sodium 135-145 mEq/L (typical adult range)",
      "BUN 7-20 mg/dL and creatinine 0.6-1.2 mg/dL (typical adult range)"
    ],
    care: [
      "Weigh the patient at the same time daily with the same scale and clothing",
      "Monitor I&O and vital signs",
      "Check electrolytes and report abnormal results",
      "Give early in the day",
      "Implement fall precautions"
    ],
    teach: [
      "Weigh yourself every morning and report gain of 2-3 lb in a day or 5 lb in a week",
      "Eat potassium-rich foods with loop or thiazide drugs unless told otherwise",
      "Rise slowly",
      "Take in the morning"
    ],
    redFlags: [
      "Severe weakness, cramps or arrhythmia -> check potassium",
      "Signs of dehydration or hypotension -> hold and notify provider",
      "Decreased urine output -> assess kidney function and notify provider"
    ],
    priority: "Monitor daily weight, intake and output, and potassium; report hypotension and electrolyte problems."
  },
  "M07-B-007": {
    summary: "Loop diuretics (furosemide, bumetanide, torsemide) are potent drugs that act on the loop of Henle to treat heart failure, pulmonary edema and fluid overload. Key risks are hypokalemia, dehydration and ototoxicity.",
    key: [
      "Strong, fast diuresis: IV onset in about 5 minutes; oral in about 1 hour",
      "Causes hypokalemia, hyponatremia, hypomagnesemia and hypocalcemia",
      "Ototoxicity risk with rapid IV push or high doses; give IV push slowly (furosemide no faster than 20 mg/min)",
      "Use caution with sulfa allergy (cross-reactivity possible)",
      "Hypokalemia increases risk of digoxin toxicity"
    ],
    assess: [
      "Weight, intake and output, edema and lung sounds",
      "Potassium and magnesium levels",
      "Blood pressure and orthostatic changes",
      "Hearing changes"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); below 3.5 is hypokalemia",
      "Magnesium 1.5-2.5 mg/dL (typical adult range)",
      "Sodium 135-145 mEq/L (typical adult range)"
    ],
    meds: [
      "Hold and notify the provider for hypotension, severe dehydration or low potassium",
      "Give IV push slowly to avoid ototoxicity",
      "Potassium supplements are often ordered; monitor levels"
    ],
    care: [
      "Weigh daily and measure I&O",
      "Monitor potassium and report values below 3.5 mEq/L",
      "Give IV push slowly and monitor response",
      "Keep the bathroom nearby and give in the morning",
      "Fall precautions"
    ],
    teach: [
      "Eat potassium-rich foods (bananas, oranges, potatoes) unless restricted",
      "Weigh daily; report quick weight changes",
      "Rise slowly",
      "Report ringing in ears, cramps or palpitations"
    ],
    redFlags: [
      "Muscle weakness, cramps, ECG changes (flat T waves, U waves) -> hypokalemia; notify provider",
      "Tinnitus or hearing loss -> report",
      "Severe hypotension or dehydration -> hold and call"
    ],
    priority: "Monitor potassium and fluid status; give IV furosemide slowly to protect hearing."
  },
  "M07-B-008": {
    summary: "Thiazide diuretics (hydrochlorothiazide, chlorthalidone) treat mild to moderate hypertension and edema by blocking sodium reabsorption in the distal tubule. They cause hypokalemia, hyponatremia, hyperglycemia and hyperuricemia.",
    key: [
      "First-line therapy for hypertension",
      "Raise calcium (useful in osteoporosis and calcium kidney stones)",
      "May raise blood glucose, uric acid (gout) and lipids",
      "Less effective when kidney function is severely reduced (GFR below 30)",
      "Sulfonamide-derived; caution with sulfa allergy"
    ],
    assess: [
      "Blood pressure and orthostatic changes",
      "Potassium, sodium, calcium, glucose and uric acid",
      "Intake and output and weight",
      "Gout history"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); below 3.5 is hypokalemia",
      "Sodium 135-145 mEq/L (typical adult range)",
      "Calcium 8.5-10.5 mg/dL (typical adult range); thiazides raise it",
      "Fasting glucose 70-99 mg/dL (typical adult range)"
    ],
    care: [
      "Monitor potassium and sodium regularly",
      "Check glucose in diabetic patients",
      "Give in the morning",
      "Encourage dietary potassium",
      "Monitor for photosensitivity and skin reactions"
    ],
    teach: [
      "Take in the morning",
      "Use sunscreen and protective clothing",
      "Rise slowly and report dizziness",
      "Report muscle cramps, weakness or gout pain"
    ],
    redFlags: [
      "Severe hyponatremia (confusion, seizures) -> emergency evaluation",
      "Arrhythmia or weakness -> check potassium",
      "Joint pain and swelling -> possible gout flare; notify provider"
    ],
    priority: "Monitor potassium, sodium and glucose; thiazides are first-line for hypertension but cause electrolyte loss."
  },
  "M07-B-009": {
    summary: "Potassium-sparing diuretics (spironolactone, eplerenone, triamterene, amiloride) cause mild diuresis while retaining potassium. The main danger is hyperkalemia, especially with ACE inhibitors, ARBs or kidney disease.",
    key: [
      "Spironolactone and eplerenone block aldosterone; used in heart failure and hyperaldosteronism",
      "Triamterene and amiloride block sodium channels in the distal tubule",
      "Hyperkalemia is the major risk; avoid potassium supplements and salt substitutes",
      "Spironolactone can cause gynecomastia and menstrual irregularities; eplerenone less so",
      "Contraindicated in hyperkalemia and severe renal impairment"
    ],
    assess: [
      "Potassium level and ECG",
      "Kidney function and urine output",
      "Blood pressure and weight",
      "Use of ACE inhibitors, ARBs or NSAIDs"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); above 5.0 is hyperkalemia, above 6.5 is critical",
      "Creatinine 0.6-1.2 mg/dL (typical adult range)"
    ],
    meds: [
      "Hold and notify the provider if potassium is above 5.0 mEq/L or kidney function worsens",
      "Do not give with potassium supplements or salt substitutes",
      "Monitor closely when combined with ACE inhibitors or ARBs"
    ],
    care: [
      "Check potassium before and during therapy",
      "Monitor ECG for peaked T waves and widened QRS",
      "Teach dietary potassium avoidance as directed",
      "Monitor I&O and weight",
      "Teach to report muscle weakness or irregular heartbeat"
    ],
    teach: [
      "Avoid salt substitutes and potassium supplements",
      "Limit high-potassium foods if advised",
      "Report breast enlargement or tenderness (spironolactone)",
      "Keep lab appointments"
    ],
    redFlags: [
      "Peaked T waves, widened QRS, arrhythmia -> hyperkalemia emergency; notify provider",
      "Muscle weakness or paralysis -> check potassium",
      "Oliguria -> hold and call provider"
    ],
    priority: "Check potassium before giving; hyperkalemia is the major risk, so avoid potassium supplements and salt substitutes."
  },
  "M07-B-010": {
    summary: "Antianginal drugs (nitrates, beta blockers, calcium channel blockers, ranolazine) reduce myocardial oxygen demand or increase supply to relieve and prevent angina. Nitroglycerin is the key rescue drug.",
    key: [
      "Nitrates dilate veins and coronary arteries, reducing preload and oxygen demand",
      "Sublingual nitroglycerin: 1 tablet at onset of chest pain; call 911 if not relieved 5 minutes after the first dose; may repeat every 5 minutes up to 3 doses total",
      "Never combine nitrates with phosphodiesterase-5 inhibitors (sildenafil, tadalafil) due to profound hypotension",
      "Tolerance prevented by a nitrate-free interval of 10-14 hours with patches (remove at night)",
      "Headache and hypotension are common side effects"
    ],
    assess: [
      "Chest pain onset, location, quality, severity and relief",
      "Blood pressure and heart rate before and after nitrates",
      "Use of PDE-5 inhibitors in the last 24-48 hours",
      "ECG changes"
    ],
    meds: [
      "Store nitroglycerin tablets in the original dark glass container; replace per label (about every 6 months after opening)",
      "Sit or lie down before taking to avoid dizziness and falls",
      "Hold and notify provider if SBP is below 90 mm Hg"
    ],
    care: [
      "Check BP before giving nitrates",
      "Have the patient sit during sublingual dose",
      "Obtain a 12-lead ECG for chest pain not relieved",
      "Remove transdermal patches as ordered for the nitrate-free interval",
      "Monitor for headache and give analgesic as ordered"
    ],
    teach: [
      "Take nitroglycerin at first sign of chest pain while seated",
      "Call 911 if pain is not relieved 5 minutes after the first tablet",
      "Never use with erectile dysfunction drugs",
      "Tablet should cause tingling under the tongue; keep it in the original bottle"
    ],
    redFlags: [
      "Chest pain unrelieved 5 minutes after the first dose -> call 911; possible MI",
      "Systolic BP below 90 or fainting -> lie flat and notify provider",
      "Recent PDE-5 inhibitor use -> do not give nitrate; notify provider"
    ],
    priority: "Chest pain not relieved 5 minutes after the first nitroglycerin dose means call 911, and never combine with PDE-5 inhibitors."
  },
  "M07-B-011": {
    summary: "Antiarrhythmics restore or maintain normal heart rhythm by altering electrical conduction (Vaughn Williams classes I-IV). Many have narrow safety margins and can themselves cause arrhythmias.",
    key: [
      "Class I sodium channel blockers (lidocaine, procainamide, flecainide); II beta blockers; III potassium channel blockers (amiodarone, sotalol); IV calcium channel blockers (verapamil, diltiazem)",
      "Amiodarone: pulmonary toxicity, thyroid and liver dysfunction, photosensitivity, bradycardia",
      "Adenosine: rapid IV push followed by saline flush for SVT; brief asystole is expected",
      "Lidocaine for ventricular arrhythmias; monitor for CNS toxicity",
      "Continuous ECG monitoring is needed with IV therapy"
    ],
    assess: [
      "Heart rate, rhythm, BP and ECG intervals (QT, PR, QRS)",
      "Electrolytes: potassium and magnesium",
      "Baseline lung, liver and thyroid function for amiodarone",
      "Symptoms: syncope, palpitations, dizziness"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L and magnesium 1.5-2.5 mg/dL (typical adult range); low levels raise arrhythmia risk",
      "TSH, liver enzymes and chest X-ray periodically on amiodarone"
    ],
    meds: [
      "Amiodarone: report cough, dyspnea, vision changes; use sunscreen; monitor HR and BP",
      "Procainamide: monitor for lupus-like symptoms and blood dyscrasias",
      "Hold drug and notify provider for new bradycardia, heart block or prolonged QT"
    ],
    care: [
      "Place on continuous cardiac monitoring during IV administration",
      "Correct electrolyte abnormalities as ordered",
      "Give adenosine by rapid IV push in a proximal vein with saline flush",
      "Teach about adherence and toxicity signs",
      "Have emergency equipment available"
    ],
    teach: [
      "Take exactly as prescribed; never skip doses",
      "Report palpitations, dizziness, fainting or shortness of breath",
      "Use sunscreen with amiodarone",
      "Keep regular follow-up for lab and ECG monitoring"
    ],
    redFlags: [
      "New or worsening arrhythmia, syncope or QT prolongation -> notify provider; prepare for resuscitation",
      "Dyspnea and dry cough on amiodarone -> possible pulmonary toxicity",
      "Severe bradycardia or hypotension -> hold and call provider"
    ],
    priority: "Monitor ECG and electrolytes; antiarrhythmics can cause new arrhythmias, so report rhythm changes immediately."
  },
  "M07-B-012": {
    summary: "Anticoagulants (heparin, enoxaparin, warfarin, DOACs) prevent clot formation and extension. Bleeding is the main risk, so monitoring labs and knowing reversal agents are essential.",
    key: [
      "Heparin: monitored with aPTT (goal usually 1.5-2.5 times control); antidote is protamine sulfate",
      "Warfarin: monitored with INR (goal 2.0-3.0 for most indications); antidote is vitamin K; takes days to work, overlap with heparin",
      "Enoxaparin (LMWH): given subcutaneously; do not expel the air bubble; renal dosing",
      "DOACs (apixaban, rivaroxaban, dabigatran) need little monitoring; dabigatran reversed by idarucizumab, others by andexanet alfa",
      "Heparin-induced thrombocytopenia (HIT): platelets fall by 50% or more; stop heparin"
    ],
    assess: [
      "Bleeding: gums, urine, stool, bruising, nosebleeds",
      "Neurologic changes (intracranial bleed) and falls",
      "Platelet count and renal function",
      "Medication, diet and supplement interactions"
    ],
    labs: [
      "aPTT therapeutic about 60-80 seconds, or 1.5-2.5 times control (typical adult range)",
      "INR 2.0-3.0 therapeutic for most; 2.5-3.5 for some mechanical valves; above 4.5 needs evaluation",
      "Platelets 150,000-400,000/mm3 (typical adult range); drop of 50% suggests HIT"
    ],
    meds: [
      "Heparin: antidote protamine; check aPTT per protocol; high-alert drug with independent double check",
      "Warfarin: consistent vitamin K intake; avoid aspirin, NSAIDs and herbal products unless approved",
      "Hold and notify provider for bleeding or supratherapeutic labs"
    ],
    care: [
      "Check labs before each dose and adjust per provider",
      "Use soft toothbrush, electric razor and avoid IM injections",
      "Apply pressure to puncture sites longer",
      "Monitor for bleeding and neurologic changes",
      "Have the reversal agent available"
    ],
    teach: [
      "Report bleeding, black stools, blood in urine or severe headache",
      "Keep vitamin K intake consistent; do not suddenly change diet",
      "Wear a medical alert bracelet",
      "Never stop or skip doses without provider direction; keep INR appointments"
    ],
    redFlags: [
      "Severe headache, confusion or vision change -> possible intracranial bleed; emergency",
      "Hemorrhage or INR above range with bleeding -> hold, notify provider and give antidote as ordered",
      "Platelets dropping on heparin -> stop heparin and notify provider (HIT)"
    ],
    priority: "Monitor the correct lab (aPTT for heparin, INR for warfarin), watch for bleeding and know the antidote."
  },
  "M07-B-013": {
    summary: "Antiplatelet drugs (aspirin, clopidogrel, ticagrelor, prasugrel) prevent platelet aggregation to reduce risk of MI, stroke and stent thrombosis. Bleeding is the main risk.",
    key: [
      "Aspirin irreversibly inhibits platelets; clopidogrel, ticagrelor and prasugrel block the P2Y12 receptor",
      "Dual antiplatelet therapy is used after coronary stents; do not stop early without the cardiologist's approval",
      "Aspirin should be avoided in children with viral illness (Reye syndrome)",
      "GI bleeding risk; take aspirin with food",
      "No simple lab monitoring; assess for bleeding"
    ],
    assess: [
      "Bleeding signs: black stools, hematuria, bruising, epistaxis",
      "Platelet count and hemoglobin",
      "Concurrent anticoagulant or NSAID use",
      "Allergy to aspirin and GI ulcer history"
    ],
    meds: [
      "Hold per provider before surgery (typically about 5-7 days for clopidogrel) but do not stop on your own after a stent",
      "Report black or bloody stools immediately",
      "Avoid combining with NSAIDs unless prescribed"
    ],
    care: [
      "Assess for bleeding and monitor hemoglobin",
      "Give with food if GI upset occurs",
      "Use bleeding precautions",
      "Verify the dose and drug before giving",
      "Educate about not stopping medication without provider approval"
    ],
    teach: [
      "Do not stop the drug without talking to your cardiologist, especially after a stent",
      "Report black stools, blood in urine or unusual bruising",
      "Tell dentists and surgeons you take these drugs",
      "Avoid other NSAIDs unless approved"
    ],
    redFlags: [
      "Melena, hematemesis or uncontrolled bleeding -> emergency",
      "Severe headache or neurologic change -> possible intracranial hemorrhage",
      "Unusual bruising and low platelets -> notify provider"
    ],
    priority: "Do not stop dual antiplatelet therapy early after a stent without provider approval, and watch for bleeding."
  },
  "M07-B-014": {
    summary: "Thrombolytics (alteplase, tenecteplase) dissolve clots in acute ischemic stroke, MI and massive pulmonary embolism. They are time-critical and carry a high risk of bleeding.",
    key: [
      "Alteplase for ischemic stroke must be started within 3 hours (up to 4.5 hours in selected patients) of symptom onset",
      "CT head must rule out hemorrhage before giving for stroke",
      "Contraindications: active bleeding, recent major surgery or trauma, prior intracranial hemorrhage, uncontrolled severe hypertension",
      "Antidote for bleeding: stop infusion; aminocaproic acid or tranexamic acid may be used",
      "Avoid invasive procedures and IM injections after administration"
    ],
    assess: [
      "Neurologic status with frequent neuro checks",
      "Blood pressure (must be controlled, below 185/110 before and below 180/105 after for stroke)",
      "Signs of bleeding: gums, puncture sites, urine, stool, new headache",
      "Time of symptom onset (last known well)"
    ],
    labs: [
      "Platelets 150,000-400,000/mm3, INR and glucose before administration (typical adult range)",
      "Blood glucose 70-99 mg/dL fasting; hypoglycemia can mimic stroke"
    ],
    care: [
      "Verify last-known-well time and contraindications before giving",
      "Establish two IV lines; avoid arterial punctures and IM injections",
      "Monitor vital signs and neuro checks frequently (often every 15 minutes initially)",
      "Stop the infusion and call the provider for any bleeding, severe headache or neurologic decline",
      "Hold antithrombotics for 24 hours after stroke thrombolysis unless ordered"
    ],
    teach: [
      "Explain why close monitoring is needed",
      "Report headache, bleeding or new weakness immediately",
      "Stay in bed as directed",
      "Family should know the time of symptom onset and report it quickly"
    ],
    redFlags: [
      "Sudden severe headache, vomiting or declining consciousness -> possible intracranial hemorrhage; stop infusion and call for help",
      "Angioedema after alteplase -> airway emergency",
      "Uncontrolled bleeding -> stop infusion and notify provider"
    ],
    priority: "Time is brain: confirm onset time and absence of hemorrhage, and stop the infusion for any bleeding or neurologic decline."
  },
  "M07-B-015": {
    summary: "Lipid-lowering drugs (statins, ezetimibe, fibrates, niacin, bile acid sequestrants, PCSK9 inhibitors) reduce LDL cholesterol and triglycerides to lower cardiovascular risk. Statins are the mainstay.",
    key: [
      "Statins are first-line for LDL reduction and atherosclerotic disease",
      "Ezetimibe blocks cholesterol absorption in the gut",
      "Fibrates lower triglycerides; risk of myopathy with statins",
      "Niacin causes flushing; take with aspirin as directed to reduce it",
      "Bile acid sequestrants cause constipation and bind other drugs: give other medicines 1 hour before or 4 hours after"
    ],
    assess: [
      "Lipid panel and liver enzymes",
      "Muscle pain, weakness, dark urine",
      "Dietary habits and risk factors",
      "Pregnancy status for statins"
    ],
    labs: [
      "Total cholesterol below 200 mg/dL (typical adult range)",
      "LDL below 100 mg/dL (lower targets for high-risk patients)",
      "HDL above 40 mg/dL in men and above 50 mg/dL in women",
      "Triglycerides below 150 mg/dL (typical adult range)"
    ],
    care: [
      "Obtain baseline and follow-up lipid and liver tests",
      "Teach a heart-healthy diet, exercise and smoking cessation",
      "Monitor for muscle pain and report it",
      "Assess adherence",
      "Teach to avoid grapefruit with certain statins"
    ],
    teach: [
      "Take as prescribed; effects on cholesterol take weeks",
      "Report unexplained muscle pain or weakness",
      "Continue diet and exercise changes",
      "Avoid use in pregnancy"
    ],
    redFlags: [
      "Severe muscle pain with dark urine -> possible rhabdomyolysis; stop drug and notify provider",
      "Jaundice or abdominal pain -> notify provider",
      "Allergic reaction -> stop and treat"
    ],
    priority: "Teach to report unexplained muscle pain, since lipid-lowering drugs can cause myopathy and rhabdomyolysis."
  },
  "M07-B-016": {
    summary: "Statins (atorvastatin, simvastatin, rosuvastatin, pravastatin) inhibit HMG-CoA reductase to lower LDL cholesterol and reduce cardiovascular events. Key risks are myopathy, rhabdomyolysis and liver enzyme elevation.",
    key: [
      "Most effective for lowering LDL; also stabilize plaques",
      "Simvastatin and lovastatin are best taken in the evening; others anytime",
      "Contraindicated in pregnancy and active liver disease",
      "Avoid large amounts of grapefruit juice with atorvastatin, simvastatin and lovastatin",
      "Report unexplained muscle pain, weakness or dark urine"
    ],
    assess: [
      "Muscle pain, tenderness or weakness",
      "Liver function tests and lipid panel",
      "Pregnancy status and alcohol use",
      "Interacting drugs (macrolides, azole antifungals, fibrates)"
    ],
    labs: [
      "LDL below 100 mg/dL for most adults (lower for high-risk)",
      "ALT 7-56 U/L and AST 10-40 U/L (typical adult range); report significant elevation",
      "CK elevation indicates muscle injury; markedly high suggests rhabdomyolysis"
    ],
    meds: [
      "Stop and notify provider for severe muscle pain, weakness or dark urine",
      "Monitor liver enzymes as ordered",
      "Avoid in pregnancy and breastfeeding"
    ],
    care: [
      "Obtain baseline lipid and liver tests",
      "Teach to take at the same time daily (evening for short-acting types)",
      "Monitor for muscle pain",
      "Reinforce diet, exercise and smoking cessation",
      "Review drug interactions"
    ],
    teach: [
      "Report muscle pain, weakness or dark urine promptly",
      "Avoid grapefruit juice in large amounts as directed",
      "Do not take if pregnant",
      "Limit alcohol"
    ],
    redFlags: [
      "Severe myalgia, dark (cola-colored) urine, fatigue -> rhabdomyolysis; stop and notify provider",
      "Jaundice or right upper quadrant pain -> liver injury; notify provider",
      "Positive pregnancy test -> stop drug and notify provider"
    ],
    priority: "Teach patients to report muscle pain and dark urine at once, as statins can cause rhabdomyolysis."
  },
  "M07-B-017": {
    summary: "Cardiac glycosides (digoxin) increase the force of contraction and slow conduction through the AV node, used for heart failure and atrial fibrillation. Digoxin has a narrow therapeutic index and high toxicity risk.",
    key: [
      "Positive inotrope and negative chronotrope",
      "Therapeutic level 0.5-2.0 ng/mL; heart failure goals are often 0.5-0.9 ng/mL",
      "Hypokalemia, hypomagnesemia and hypercalcemia increase toxicity risk",
      "Renally excreted; reduce doses in kidney disease and older adults",
      "Antidote: digoxin immune fab (Digifab)"
    ],
    assess: [
      "Apical pulse for one full minute before each dose",
      "Digoxin level, potassium, magnesium and creatinine",
      "Signs of toxicity: nausea, vomiting, anorexia, fatigue, visual changes (yellow-green halos), arrhythmias",
      "Heart failure symptoms"
    ],
    labs: [
      "Digoxin 0.5-2.0 ng/mL (typical adult range); toxicity can occur even within range if potassium is low",
      "Potassium 3.5-5.0 mEq/L (typical adult range); keep above 3.5",
      "Creatinine 0.6-1.2 mg/dL (typical adult range)"
    ],
    meds: [
      "Hold the dose and notify the provider if apical pulse is below 60 beats/min in adults",
      "Check potassium before giving, especially with diuretics",
      "Digoxin immune fab for life-threatening toxicity"
    ],
    care: [
      "Take the apical pulse for a full minute before every dose",
      "Review potassium and digoxin levels",
      "Observe for GI and visual symptoms of toxicity",
      "Encourage potassium-rich foods if on diuretics",
      "Give at the same time daily"
    ],
    teach: [
      "Check your pulse every day and report below 60",
      "Report nausea, vomiting, loss of appetite, vision changes or palpitations",
      "Take at the same time daily",
      "Do not take antacids at the same time"
    ],
    redFlags: [
      "Bradycardia, new arrhythmia or heart block -> hold dose and notify provider",
      "Yellow-green halos, vomiting and confusion -> suspect toxicity",
      "Potassium low -> notify before giving digoxin"
    ],
    priority: "Check apical pulse for one minute and hold digoxin if below 60; confirm potassium is normal."
  },
  "M07-B-018": {
    summary: "Vasopressors (norepinephrine, vasopressin, phenylephrine, epinephrine, dopamine) constrict vessels to raise blood pressure in shock. They are high-alert IV drugs requiring continuous monitoring.",
    key: [
      "Norepinephrine is first-line for septic shock; vasopressin is often added",
      "Goal mean arterial pressure (MAP) is usually 65 mm Hg or higher",
      "Best given through a central line; extravasation causes tissue necrosis",
      "Titrate to response; do not stop abruptly",
      "Correct volume depletion first with fluids when appropriate"
    ],
    assess: [
      "Continuous BP, MAP, heart rate and ECG",
      "Urine output at least 0.5 mL/kg/hr",
      "Skin perfusion, capillary refill and mentation",
      "IV site condition"
    ],
    meds: [
      "Extravasation: stop infusion and notify provider; phentolamine may be used as an antidote",
      "Use a dedicated line and infusion pump; avoid flushing the line",
      "High-alert drug: double check concentration and rate"
    ],
    care: [
      "Monitor BP at least every 5-15 minutes while titrating",
      "Check the IV site frequently for infiltration or blanching",
      "Titrate per protocol to MAP goal",
      "Wean gradually when ordered",
      "Assess for ischemia: cool extremities, chest pain, arrhythmias"
    ],
    teach: [
      "Explain to family the purpose and monitoring in the ICU",
      "Report chest pain or limb coldness (if conscious)",
      "Reinforce why bed rest and monitoring are required",
      "Review follow-up for the underlying cause"
    ],
    redFlags: [
      "Extravasation (blanching, pain, swelling) -> stop infusion, notify provider and treat per protocol",
      "Severe hypertension or arrhythmias -> reduce rate and call provider",
      "Cold, mottled extremities or low urine output -> ischemia; notify provider"
    ],
    priority: "Use a central line when possible and check the IV site often, because vasopressor extravasation causes tissue necrosis."
  },
  "M07-B-019": {
    summary: "Inotropes (dobutamine, milrinone, dopamine) increase the force of myocardial contraction to improve cardiac output in acute heart failure and cardiogenic shock. They require continuous ECG and BP monitoring.",
    key: [
      "Dobutamine stimulates beta-1 receptors, increasing contractility; may cause tachycardia and arrhythmias",
      "Milrinone is a phosphodiesterase inhibitor that increases contractility and vasodilates; hypotension is common",
      "Dopamine effects depend on dose",
      "Used short term for acute decompensated heart failure; high-alert drugs",
      "Digoxin is an oral inotrope for chronic use"
    ],
    assess: [
      "Heart rate, rhythm, BP and urine output",
      "Signs of improved perfusion: warm skin, better mentation, urine output",
      "Electrolytes (potassium) and renal function",
      "Chest pain or dyspnea"
    ],
    meds: [
      "Titrate per order and hold or notify for HR above the ordered limit, arrhythmia or hypotension",
      "Milrinone requires dose adjustment in kidney disease",
      "Use an infusion pump and check the IV site for infiltration"
    ],
    care: [
      "Provide continuous ECG and frequent BP checks",
      "Check potassium and magnesium and correct deficits as ordered",
      "Monitor urine output, daily weights and lung sounds",
      "Titrate per protocol and wean as ordered",
      "Report arrhythmias immediately"
    ],
    teach: [
      "Explain that monitoring is continuous because of the strength of the drug",
      "Report palpitations, chest pain or shortness of breath",
      "Review fluid and sodium restriction as ordered",
      "Understand plan for transition to oral therapy"
    ],
    redFlags: [
      "Ventricular arrhythmias or chest pain -> reduce or stop infusion and notify provider",
      "Hypotension with milrinone -> notify provider and adjust rate",
      "Worsening dyspnea or low urine output -> reassess and call provider"
    ],
    priority: "Monitor ECG, BP and urine output continuously; inotropes can trigger arrhythmias and hypotension."
  },
  "M07-B-020": {
    summary: "Antibiotics treat bacterial infections by killing or inhibiting bacteria. Key nursing priorities are obtaining cultures first, checking allergies, giving on schedule and monitoring for adverse effects such as C. difficile infection.",
    key: [
      "Obtain cultures before the first dose, but do not delay antibiotics in sepsis",
      "Bactericidal agents kill bacteria; bacteriostatic agents inhibit growth",
      "Complete the full prescribed course; overuse promotes resistance",
      "Common adverse effects: GI upset, rash, allergic reactions, C. difficile diarrhea and superinfection",
      "Antibiotics do not work against viruses"
    ],
    assess: [
      "Allergies and past reactions to antibiotics",
      "Signs of infection: fever, WBC, wound drainage, cultures",
      "Kidney and liver function for dose adjustment",
      "Diarrhea, rash and other adverse effects"
    ],
    labs: [
      "WBC 4,500-11,000/mm3 (typical adult range); elevated suggests infection",
      "Culture and sensitivity guides therapy",
      "Creatinine 0.6-1.2 mg/dL (typical adult range) for renal dosing"
    ],
    care: [
      "Verify allergy status before the first dose",
      "Collect cultures before starting therapy",
      "Give on time to maintain therapeutic levels",
      "Monitor for allergic reactions after first doses",
      "Monitor for diarrhea (C. difficile) and use contact precautions with soap and water hand hygiene"
    ],
    teach: [
      "Finish all antibiotics even if you feel better",
      "Never share or save antibiotics",
      "Report rash, severe diarrhea or breathing problems",
      "Probiotic and yeast infection symptoms: report vaginal itching or oral thrush"
    ],
    redFlags: [
      "Wheezing, hives, hypotension -> anaphylaxis; stop drug and give epinephrine",
      "Severe watery diarrhea after antibiotics -> suspect C. difficile; notify provider",
      "Worsening fever or confusion despite treatment -> possible resistance or sepsis"
    ],
    priority: "Verify allergies, collect cultures first and complete the full course; report severe diarrhea or allergic reactions at once."
  },
  "M07-B-021": {
    summary: "Penicillins (penicillin G, amoxicillin, ampicillin, piperacillin-tazobactam) are beta-lactam antibiotics that kill bacteria by blocking cell wall synthesis. Allergy and anaphylaxis are the main nursing concerns.",
    key: [
      "Penicillin allergy is common; cross-reactivity with cephalosporins is low but possible",
      "Anaphylaxis can occur within minutes; keep epinephrine available",
      "Benzathine penicillin G is for deep IM injection only; never give IV",
      "Combined with beta-lactamase inhibitors (amoxicillin-clavulanate) to broaden coverage",
      "Probenecid can raise penicillin levels"
    ],
    assess: [
      "Allergy history and type of previous reaction",
      "Rash, hives, wheezing and swelling",
      "Renal function and signs of superinfection (thrush, diarrhea)",
      "Sodium load with high-dose IV penicillins"
    ],
    meds: [
      "Never give benzathine penicillin G IV; fatal",
      "Observe the patient for 15-30 minutes after the first dose",
      "Space oral penicillin from food if directed; amoxicillin may be taken with or without food"
    ],
    care: [
      "Verify allergy status before giving",
      "Observe for reactions after administration",
      "Give at evenly spaced times",
      "Monitor for diarrhea and superinfection",
      "Have epinephrine and emergency equipment available"
    ],
    teach: [
      "Report rash, itching or breathing difficulty immediately",
      "Complete the full course",
      "Women on oral contraceptives should consider backup methods if diarrhea or vomiting occurs",
      "Wear an allergy bracelet if allergic"
    ],
    redFlags: [
      "Stridor, wheezing, hypotension, hives -> anaphylaxis; stop infusion, call rapid response and give epinephrine IM",
      "Severe diarrhea -> C. difficile; notify provider",
      "Rash with fever and mucosal sores -> notify provider urgently"
    ],
    priority: "Verify allergy before the first dose, observe for anaphylaxis and never give benzathine penicillin G intravenously."
  },
  "M07-B-022": {
    summary: "Cephalosporins are beta-lactam antibiotics grouped in five generations with progressively broader gram-negative coverage. Nurses watch for allergy and cross-reactivity with penicillin, C. difficile and bleeding with some agents.",
    key: [
      "Generations: 1st (cefazolin, surgical prophylaxis) to 5th; higher generations cover more gram-negative bacteria",
      "Cross-sensitivity with penicillin allergy is possible, mostly with severe reactions",
      "Cefotetan can cause a disulfiram-like reaction with alcohol",
      "Ceftriaxone should not be mixed with calcium-containing IV solutions in neonates",
      "Can cause C. difficile infection"
    ],
    assess: [
      "Penicillin and cephalosporin allergy history",
      "Kidney function",
      "Rash, diarrhea and signs of superinfection",
      "Bleeding signs with certain agents"
    ],
    meds: [
      "Avoid alcohol while taking certain cephalosporins (cefotetan) and for days after",
      "Verify allergy to penicillins before giving",
      "Give IM injections deeply; IV infuse as directed"
    ],
    care: [
      "Check allergy history before administering",
      "Observe for reactions during the first doses",
      "Monitor for diarrhea and use soap and water for hand hygiene if C. difficile suspected",
      "Monitor renal function",
      "Give on time"
    ],
    teach: [
      "Report rash, hives, swelling or breathing problems",
      "Complete the full course",
      "Avoid alcohol as directed",
      "Report severe diarrhea"
    ],
    redFlags: [
      "Anaphylaxis signs -> stop drug and give epinephrine",
      "Profuse watery diarrhea -> notify provider; suspect C. difficile",
      "Decreased urine output -> notify provider"
    ],
    priority: "Ask about penicillin allergy before giving a cephalosporin and monitor for anaphylaxis and C. difficile diarrhea."
  },
  "M07-B-023": {
    summary: "Macrolides (azithromycin, erythromycin, clarithromycin) inhibit bacterial protein synthesis and are used for respiratory infections and for patients allergic to penicillin. Main concerns are QT prolongation, GI upset and drug interactions.",
    key: [
      "Common uses: community-acquired pneumonia, pertussis, chlamydia and atypical organisms",
      "Can prolong the QT interval and cause arrhythmias",
      "Erythromycin and clarithromycin inhibit CYP3A4 and raise levels of many drugs (warfarin, statins, digoxin)",
      "GI side effects are common; hepatotoxicity possible",
      "Azithromycin has a long half-life allowing short courses"
    ],
    assess: [
      "QT interval and cardiac history",
      "Liver function and hearing changes",
      "Concurrent drugs that prolong QT or are metabolized by CYP3A4",
      "GI tolerance"
    ],
    meds: [
      "Check for interacting drugs such as warfarin, statins and QT-prolonging medications",
      "Erythromycin is best taken on an empty stomach but may be taken with food for GI upset",
      "IV erythromycin should be diluted and infused slowly"
    ],
    care: [
      "Review medication list for interactions",
      "Monitor ECG in patients with cardiac risk",
      "Give with food if GI upset occurs",
      "Monitor liver function if prolonged therapy",
      "Report palpitations or fainting"
    ],
    teach: [
      "Take as directed and finish the course",
      "Report palpitations, fainting or severe diarrhea",
      "Report yellow skin or dark urine",
      "Tell providers about all medications"
    ],
    redFlags: [
      "Syncope, palpitations or prolonged QT -> hold drug and notify provider",
      "Jaundice, dark urine or severe abdominal pain -> hepatotoxicity",
      "Severe diarrhea -> suspect C. difficile"
    ],
    priority: "Check for QT prolongation risk and interacting drugs before giving macrolides."
  },
  "M07-B-024": {
    summary: "Tetracyclines (doxycycline, minocycline, tetracycline) are broad-spectrum bacteriostatic antibiotics. They cause photosensitivity and tooth and bone effects, so they are avoided in pregnancy and children under 8.",
    key: [
      "Contraindicated in pregnancy and in children younger than 8 years (permanent tooth discoloration, impaired bone growth)",
      "Cause photosensitivity: sunburn easily",
      "Chelate with calcium, iron, magnesium and antacids, reducing absorption; separate by 2-3 hours",
      "Take with a full glass of water and remain upright to prevent esophagitis",
      "Used for acne, tick-borne illness, chlamydia and respiratory infections"
    ],
    assess: [
      "Pregnancy status and age",
      "Skin for photosensitivity or rash",
      "Esophageal or GI irritation",
      "Liver and kidney function"
    ],
    meds: [
      "Do not give with dairy, antacids, calcium or iron products; separate by at least 2 hours",
      "Take with a full glass of water and stay upright 30 minutes",
      "Discard outdated tetracycline (can be nephrotoxic)"
    ],
    care: [
      "Verify the patient is not pregnant and is not a young child",
      "Teach sun protection",
      "Separate from antacids, dairy and supplements",
      "Monitor for superinfection (thrush, vaginal yeast)",
      "Assess for esophageal irritation"
    ],
    teach: [
      "Use sunscreen and protective clothing; avoid tanning beds",
      "Take with a full glass of water, standing or sitting",
      "Avoid milk and antacids near doses",
      "Use backup contraception and do not use in pregnancy"
    ],
    redFlags: [
      "Severe sunburn or blistering rash -> stop drug and notify provider",
      "Chest pain or difficulty swallowing -> esophageal injury",
      "Severe diarrhea -> suspect C. difficile"
    ],
    priority: "Avoid in pregnancy and young children, separate from dairy and antacids, and teach sun protection."
  },
  "M07-B-025": {
    summary: "Aminoglycosides (gentamicin, tobramycin, amikacin) are potent IV antibiotics for serious gram-negative infections. Their major toxicities are nephrotoxicity and ototoxicity, so levels and renal function must be monitored.",
    key: [
      "Concentration-dependent killing; levels are monitored by peaks and troughs",
      "Nephrotoxicity and ototoxicity (vestibular and cochlear) can be permanent",
      "Risk rises with dehydration, kidney disease, older age and other nephrotoxic drugs (loop diuretics, vancomycin)",
      "Can cause neuromuscular blockade; caution in myasthenia gravis",
      "Not absorbed orally; given IV or IM"
    ],
    assess: [
      "Creatinine, BUN and urine output",
      "Hearing changes, tinnitus, vertigo and balance",
      "Peak and trough levels",
      "Hydration status"
    ],
    labs: [
      "Gentamicin trough usually below 1-2 mcg/mL and peak about 5-10 mcg/mL (typical adult range, depends on regimen)",
      "Creatinine 0.6-1.2 mg/dL (typical adult range); a rise suggests nephrotoxicity"
    ],
    meds: [
      "Draw trough just before the next dose and peak about 30-60 minutes after the dose per protocol",
      "Hold the dose and notify provider for rising creatinine or elevated trough",
      "Avoid giving with other nephrotoxic or ototoxic drugs when possible"
    ],
    care: [
      "Maintain good hydration and monitor intake and output",
      "Monitor kidney function and drug levels",
      "Ask about tinnitus, hearing changes and dizziness at each assessment",
      "Check serum levels at correct times",
      "Report any abnormal findings immediately"
    ],
    teach: [
      "Report ringing in ears, hearing loss, dizziness or decreased urination",
      "Drink fluids as allowed",
      "Explain the need for blood tests",
      "Fall precautions if dizzy"
    ],
    redFlags: [
      "Tinnitus, hearing loss or vertigo -> hold and notify provider (ototoxicity)",
      "Rising creatinine or oliguria -> hold dose and notify provider",
      "Muscle weakness or breathing difficulty -> neuromuscular blockade; emergency"
    ],
    priority: "Monitor renal function and drug levels, and report tinnitus or hearing changes immediately."
  },
  "M07-B-026": {
    summary: "Fluoroquinolones (ciprofloxacin, levofloxacin, moxifloxacin) are broad-spectrum antibiotics with boxed warnings for tendon rupture, neuropathy, CNS effects and worsening myasthenia gravis. They interact with divalent cations.",
    key: [
      "Boxed warning: tendinitis and tendon rupture (especially Achilles), peripheral neuropathy, CNS effects",
      "Risk of tendon rupture rises with age over 60, corticosteroids and kidney disease",
      "Can prolong QT, alter blood glucose and cause C. difficile infection",
      "Take 2 hours before or 6 hours after antacids, calcium, iron, zinc or dairy",
      "Avoid in myasthenia gravis; use caution in pregnancy and children"
    ],
    assess: [
      "Tendon or joint pain, swelling",
      "Numbness, tingling, confusion or mood changes",
      "ECG/QT risk, blood glucose in diabetes",
      "Kidney function and age"
    ],
    meds: [
      "Stop and notify provider at first sign of tendon pain; rest the affected area",
      "Separate from antacids, calcium, iron and zinc",
      "Monitor blood glucose in diabetic patients on oral agents or insulin"
    ],
    care: [
      "Assess for tendon pain, neuropathy and CNS changes",
      "Maintain hydration to prevent crystalluria",
      "Monitor blood glucose in diabetic patients",
      "Teach sun protection",
      "Review drug interactions and QT risk"
    ],
    teach: [
      "Stop the drug and call provider if tendon pain or swelling occurs; avoid exercise on the affected area",
      "Avoid antacids and dairy near doses",
      "Use sunscreen",
      "Report tingling, numbness, confusion or palpitations"
    ],
    redFlags: [
      "Sudden tendon pain, swelling or snapping sensation -> stop drug and notify provider",
      "Numbness, tingling or severe confusion -> notify provider",
      "Palpitations or fainting -> possible QT prolongation"
    ],
    priority: "Stop the drug and report at the first sign of tendon pain; separate doses from antacids and dairy."
  },
  "M07-B-027": {
    summary: "Sulfonamides (such as sulfamethoxazole-trimethoprim) are antibiotics commonly used for urinary tract infections. Main risks are hypersensitivity (including Stevens-Johnson syndrome), crystalluria and hyperkalemia.",
    key: [
      "Contraindicated with sulfa allergy and in infants under 2 months and in late pregnancy",
      "Maintain high fluid intake (about 2-3 L/day) to prevent crystalluria",
      "Rash can progress to Stevens-Johnson syndrome; stop at first sign of rash",
      "Trimethoprim can cause hyperkalemia and raise creatinine",
      "Increase warfarin effect; monitor INR"
    ],
    assess: [
      "Sulfa allergy history",
      "Rash, fever, mucosal lesions",
      "Urine output, kidney function and potassium",
      "CBC for blood dyscrasias"
    ],
    labs: [
      "Potassium 3.5-5.0 mEq/L (typical adult range); trimethoprim can raise it",
      "Creatinine 0.6-1.2 mg/dL (typical adult range)",
      "INR if on warfarin"
    ],
    meds: [
      "Stop drug and notify provider at first sign of rash",
      "Take with a full glass of water",
      "Monitor INR closely with warfarin"
    ],
    care: [
      "Verify allergy before giving",
      "Encourage fluids at least 2-3 L/day unless restricted",
      "Monitor for rash, fever and sore throat",
      "Check potassium and kidney function with prolonged therapy",
      "Teach photosensitivity precautions"
    ],
    teach: [
      "Drink plenty of fluids",
      "Stop and call provider if rash, fever, mouth sores or sore throat occur",
      "Use sunscreen",
      "Finish the course"
    ],
    redFlags: [
      "Rash with fever, blisters or mouth sores -> Stevens-Johnson syndrome; stop drug and seek emergency care",
      "Sore throat, fever, bruising -> blood dyscrasia; notify provider",
      "Decreased urine output or flank pain -> crystalluria or kidney injury"
    ],
    priority: "Push fluids to prevent crystals and stop the drug at the first sign of rash."
  },
  "M07-B-028": {
    summary: "Carbapenems (meropenem, imipenem-cilastatin, ertapenem) are broad-spectrum beta-lactams reserved for serious or resistant infections. They lower the seizure threshold and cross-react with some penicillin allergies.",
    key: [
      "Very broad coverage of gram-positive, gram-negative and anaerobic bacteria",
      "Imipenem has higher seizure risk, especially with renal impairment or CNS disease",
      "Use caution in penicillin allergy; cross-reactivity is possible",
      "Reduce doses in kidney disease",
      "Can cause C. difficile infection and superinfection; lower valproic acid levels"
    ],
    assess: [
      "Allergy history to beta-lactams",
      "Kidney function and seizure history",
      "Rash, diarrhea, signs of superinfection",
      "Response to therapy: fever, WBC, cultures"
    ],
    care: [
      "Verify allergies and renal function before giving",
      "Infuse over the recommended time and monitor for reactions",
      "Implement seizure precautions in high-risk patients",
      "Monitor for diarrhea and superinfection",
      "Review interactions, especially with valproic acid"
    ],
    teach: [
      "Report rash, swelling or trouble breathing",
      "Report severe diarrhea",
      "Tell providers about seizure disorders and medications",
      "Complete the prescribed course"
    ],
    redFlags: [
      "Seizure activity -> protect patient, notify provider",
      "Anaphylaxis signs -> stop infusion and treat",
      "Severe watery diarrhea -> suspect C. difficile"
    ],
    priority: "Check renal function and allergy history; watch for seizures, especially with imipenem."
  },
  "M07-B-029": {
    summary: "Vancomycin is a glycopeptide antibiotic used for serious gram-positive infections such as MRSA. It must be infused slowly to prevent vancomycin infusion reaction and requires monitoring for nephrotoxicity and ototoxicity.",
    key: [
      "Infuse each dose over at least 60 minutes (no faster than 10 mg/min) to prevent a flushing reaction (red man or infusion reaction)",
      "Nephrotoxicity and ototoxicity risk increases with other nephrotoxins",
      "Trough levels or AUC-based monitoring guide dosing",
      "Oral vancomycin treats C. difficile (not absorbed)",
      "Extravasation causes tissue irritation; use a patent IV"
    ],
    assess: [
      "Flushing, itching and hypotension during infusion",
      "Creatinine, urine output and hearing",
      "Vancomycin trough level",
      "IV site integrity"
    ],
    labs: [
      "Trough typically 10-20 mcg/mL (typical adult range; AUC-guided dosing may be used)",
      "Creatinine 0.6-1.2 mg/dL (typical adult range)"
    ],
    meds: [
      "If flushing occurs, slow or stop the infusion, give an antihistamine as ordered, then restart more slowly",
      "Draw trough before the 4th dose or as ordered, just before the next dose",
      "Avoid concurrent nephrotoxic drugs when possible"
    ],
    care: [
      "Infuse over at least 60 minutes using a pump",
      "Monitor kidney function and trough levels",
      "Monitor hearing and ask about tinnitus",
      "Ensure good hydration",
      "Check the IV site frequently"
    ],
    teach: [
      "Report flushing, itching or ringing in ears during or after infusion",
      "Report decreased urine output",
      "Stay hydrated",
      "Explain the need for lab monitoring"
    ],
    redFlags: [
      "Facial and upper body flushing with hypotension -> stop infusion, notify provider, give antihistamine as ordered",
      "Rising creatinine or oliguria -> hold and notify provider",
      "Tinnitus or hearing changes -> notify provider"
    ],
    priority: "Infuse over at least 60 minutes to prevent red man syndrome, and monitor kidney function and trough levels."
  },
  "M07-B-030": {
    summary: "Antitubercular drugs (isoniazid, rifampin, pyrazinamide, ethambutol, RIPE) are combined for 6-9 months or longer to treat TB and prevent resistance. Nurses emphasize adherence, directly observed therapy and monitoring for hepatotoxicity.",
    key: [
      "Multiple drugs are used together to prevent resistance; treatment lasts at least 6 months",
      "Isoniazid: hepatotoxicity and peripheral neuropathy; give pyridoxine (vitamin B6)",
      "Rifampin: turns urine, tears and sweat orange-red; stains soft contact lenses; reduces oral contraceptive effectiveness",
      "Pyrazinamide: raises uric acid; hepatotoxic. Ethambutol: optic neuritis (check visual acuity and red-green color)",
      "Directly observed therapy improves completion; report TB to the health department"
    ],
    assess: [
      "Liver enzymes, jaundice, nausea and abdominal pain",
      "Visual acuity and color discrimination",
      "Numbness or tingling in hands and feet",
      "Adherence and sputum culture results"
    ],
    labs: [
      "AST 10-40 U/L and ALT 7-56 U/L (typical adult range); report elevation more than 3 times normal with symptoms",
      "Uric acid 3.5-7.2 mg/dL (typical adult range) with pyrazinamide",
      "Sputum smear and culture to monitor response"
    ],
    meds: [
      "Isoniazid: avoid alcohol; take pyridoxine as ordered",
      "Rifampin: warn about orange body fluids; use backup contraception",
      "Ethambutol: report vision changes immediately"
    ],
    care: [
      "Practice airborne precautions until cleared; negative-pressure room and N95 respirator for staff",
      "Monitor liver function and report abnormal results",
      "Use directly observed therapy when ordered",
      "Teach adherence and the importance of finishing therapy",
      "Report to the health department and support contact tracing"
    ],
    teach: [
      "Take all medications exactly as prescribed for the full course, even if you feel better",
      "Avoid alcohol",
      "Report yellow skin, dark urine, vision changes or numbness",
      "Cover mouth when coughing and ventilate rooms"
    ],
    redFlags: [
      "Jaundice, severe nausea, dark urine -> hepatotoxicity; hold and notify provider",
      "Vision changes -> report immediately (ethambutol)",
      "Missed doses or nonadherence -> risk of drug resistance; notify provider and health department"
    ],
    priority: "Adherence for the full course prevents drug resistance; monitor liver function and report jaundice or vision changes."
  },
  "M07-B-031": {
    summary: "Antifungal drugs (amphotericin B, fluconazole, nystatin, terbinafine, caspofungin) treat superficial and systemic fungal infections. Amphotericin B is highly nephrotoxic; azoles often affect the liver and interact with other drugs.",
    key: [
      "Amphotericin B: nephrotoxic; causes fever, chills, hypokalemia and hypomagnesemia; premedicate and hydrate with saline",
      "Azoles (fluconazole, itraconazole) inhibit CYP450: many drug interactions and hepatotoxicity",
      "Nystatin: swish and swallow for oral thrush (topical, not absorbed)",
      "Terbinafine for nail infections: monitor liver function",
      "Treatment may take weeks to months"
    ],
    assess: [
      "Infection site and symptoms",
      "Kidney function, potassium and magnesium (amphotericin B)",
      "Liver enzymes (azoles, terbinafine)",
      "Infusion reactions: fever, chills, hypotension"
    ],
    labs: [
      "Creatinine 0.6-1.2 mg/dL (typical adult range); rise suggests amphotericin nephrotoxicity",
      "Potassium 3.5-5.0 mEq/L and magnesium 1.5-2.5 mg/dL (typical adult range); low values common with amphotericin B",
      "AST and ALT for azoles"
    ],
    meds: [
      "Amphotericin B: give saline load and premedicate (antipyretic, antihistamine) as ordered; infuse slowly and protect from light",
      "Fluconazole: review interacting drugs such as warfarin",
      "Do not substitute amphotericin B formulations without a new order"
    ],
    care: [
      "Monitor vital signs during amphotericin B infusion",
      "Monitor electrolytes and renal function",
      "Monitor liver function with azoles and terbinafine",
      "Teach to complete the full course",
      "Assess for improvement of infection"
    ],
    teach: [
      "Take as directed for the full duration even if symptoms improve",
      "Report yellow skin, dark urine or abdominal pain",
      "For nystatin, swish and swallow after meals and do not eat or drink for 30 minutes",
      "Keep lab appointments"
    ],
    redFlags: [
      "Rigors, high fever or hypotension during infusion -> slow or stop and notify provider",
      "Rising creatinine or low potassium -> notify provider",
      "Jaundice or severe abdominal pain -> hepatotoxicity"
    ],
    priority: "Monitor kidney function and electrolytes with amphotericin B, and liver function with azoles."
  },
  "M07-B-032": {
    summary: "Antiviral drugs (acyclovir, valacyclovir, oseltamivir, ganciclovir) treat herpes viruses, influenza, CMV and other viral infections. Early treatment is key, and renal dosing and hydration are important.",
    key: [
      "Acyclovir and valacyclovir treat herpes simplex and varicella-zoster; ensure adequate hydration to prevent crystal nephropathy",
      "Oseltamivir works best when started within 48 hours of influenza symptom onset",
      "Ganciclovir treats CMV; causes bone marrow suppression (neutropenia, thrombocytopenia)",
      "Antivirals suppress but do not cure herpes infections",
      "Doses are adjusted for renal impairment"
    ],
    assess: [
      "Infection symptoms and onset time",
      "Kidney function and hydration",
      "CBC with ganciclovir",
      "Neurologic and GI effects"
    ],
    labs: [
      "Creatinine 0.6-1.2 mg/dL (typical adult range)",
      "WBC 4,500-11,000/mm3 and platelets 150,000-400,000/mm3 (typical adult range); watch with ganciclovir",
      "Absolute neutrophil count above 1,500/mm3 is typical"
    ],
    care: [
      "Start antivirals early as ordered",
      "Encourage fluids and monitor renal function",
      "Infuse IV acyclovir slowly over at least 1 hour",
      "Monitor CBC with ganciclovir",
      "Teach about infection control measures"
    ],
    teach: [
      "Begin treatment at the first sign of symptoms for best effect",
      "Drink plenty of fluids",
      "Herpes can spread without symptoms; use condoms and avoid contact during outbreaks",
      "Annual flu vaccine is the best prevention for influenza"
    ],
    redFlags: [
      "Fever, sore throat or bleeding on ganciclovir -> suspect bone marrow suppression",
      "Confusion, tremor or decreased urine output -> acyclovir toxicity; notify provider",
      "Ocular herpes or encephalitis signs -> emergency evaluation"
    ],
    priority: "Start antivirals early, keep patients well hydrated and watch for marrow suppression with ganciclovir."
  },
  "M07-B-033": {
    summary: "Antiparasitic drugs treat protozoal and helminth infections, such as malaria, scabies, lice, pinworms and amebiasis. Key examples are metronidazole, ivermectin, albendazole, permethrin and hydroxychloroquine.",
    key: [
      "Metronidazole treats trichomoniasis, amebiasis and anaerobic infections; avoid alcohol during and for 24-72 hours after",
      "Permethrin cream treats scabies: apply to entire body from neck down, leave 8-14 hours, wash all bedding and clothing in hot water",
      "Ivermectin treats strongyloidiasis and scabies; albendazole treats many worm infections",
      "Hydroxychloroquine and other antimalarials may cause retinal toxicity with long-term use",
      "Treat household contacts when infestations are contagious"
    ],
    assess: [
      "Symptoms and exposure or travel history",
      "Skin lesions, itching or stool findings",
      "Liver and kidney function",
      "Alcohol use"
    ],
    meds: [
      "Metronidazole: metallic taste, dark urine, no alcohol",
      "Hydroxychloroquine: baseline and periodic eye exams",
      "Albendazole: take with fatty food for better absorption; monitor liver function"
    ],
    care: [
      "Apply topical agents correctly and teach linen decontamination",
      "Use contact precautions for scabies and lice",
      "Give antiparasitics as ordered and monitor for side effects",
      "Teach household members and sexual partners about treatment as needed",
      "Provide education on hygiene and prevention"
    ],
    teach: [
      "Wash clothes, linens and towels in hot water and dry on high heat",
      "Avoid alcohol with metronidazole",
      "Itching may continue for 1-2 weeks after scabies treatment",
      "Treat all household contacts at the same time"
    ],
    redFlags: [
      "Severe rash, blistering or breathing difficulty -> allergic reaction; stop and notify provider",
      "Vision changes on long-term hydroxychloroquine -> notify provider",
      "Fever and neurologic changes after tropical travel -> possible severe malaria; emergency"
    ],
    priority: "Teach full-body topical application and hot-water laundering for scabies, and no alcohol with metronidazole."
  },
  "M07-B-034": {
    summary: "Antiretroviral drugs (ART) are combination regimens that suppress HIV replication to keep the viral load undetectable. Lifelong, consistent adherence is essential to prevent resistance.",
    key: [
      "Classes: NRTIs, NNRTIs, protease inhibitors, integrase inhibitors and others; usually 3 drugs from 2 or more classes",
      "Goal: undetectable viral load and recovering CD4 count; undetectable means untransmittable (U=U) with sustained suppression",
      "Missed doses lead to resistance",
      "Abacavir can cause serious hypersensitivity in patients with HLA-B*5701; screen before starting",
      "Many drug interactions; check every new medication or supplement"
    ],
    assess: [
      "Viral load and CD4 count",
      "Adherence and barriers",
      "Liver and kidney function, lipids and glucose",
      "Hypersensitivity, rash and GI intolerance"
    ],
    labs: [
      "CD4 count about 500-1,500 cells/mm3 in healthy adults (typical adult range); below 200 indicates AIDS-defining threshold",
      "HIV viral load: goal undetectable (below lab detection limit)",
      "Liver enzymes and creatinine monitored periodically"
    ],
    meds: [
      "Abacavir: stop and do not rechallenge after a hypersensitivity reaction",
      "Some drugs require food; others need an empty stomach: follow instructions",
      "Check interactions with St. John's wort and other supplements"
    ],
    care: [
      "Assess adherence at every visit and address barriers",
      "Teach about side effects and when to call",
      "Monitor viral load, CD4 and organ function",
      "Provide nonjudgmental, confidential care",
      "Promote vaccinations and prevention of opportunistic infections"
    ],
    teach: [
      "Take every dose at the same time daily, without skipping",
      "Do not stop medications without the provider",
      "Use condoms; U=U applies only with sustained suppression",
      "Report fever, rash, severe GI symptoms or jaundice"
    ],
    redFlags: [
      "Fever, rash and GI or respiratory symptoms soon after starting abacavir -> stop and notify provider",
      "Jaundice or severe abdominal pain -> hepatotoxicity or lactic acidosis",
      "Missed doses for days -> contact provider to prevent resistance"
    ],
    priority: "Lifelong strict adherence prevents resistance and keeps the viral load undetectable."
  },
  "M07-B-035": {
    summary: "Antidiabetic drugs include insulin and non-insulin agents (metformin, sulfonylureas, SGLT2 inhibitors, DPP-4 inhibitors, GLP-1 agonists) that lower blood glucose. Nurses monitor for hypoglycemia and teach glucose management.",
    key: [
      "Metformin is usual first-line for type 2 diabetes",
      "Insulin and sulfonylureas carry the highest risk of hypoglycemia",
      "SGLT2 inhibitors lower glucose and protect heart and kidneys but raise risk of genital infections and ketoacidosis",
      "GLP-1 agonists promote weight loss and cardiovascular benefit",
      "Individualize therapy based on comorbidities, cost and patient preference"
    ],
    assess: [
      "Blood glucose and HbA1c",
      "Signs of hypoglycemia and hyperglycemia",
      "Kidney function and cardiovascular status",
      "Diet, meal timing and adherence"
    ],
    labs: [
      "Fasting glucose 70-99 mg/dL (typical adult range); 126 or higher on two occasions suggests diabetes",
      "HbA1c below 5.7% normal; 6.5% or higher diagnostic; most adults aim below 7%",
      "Hypoglycemia is blood glucose below 70 mg/dL"
    ],
    meds: [
      "Treat hypoglycemia with 15 g of fast-acting carbohydrate, recheck in 15 minutes and repeat if still below 70 mg/dL",
      "Hold metformin before iodinated contrast and in acute kidney injury per protocol",
      "Teach sick-day rules and when to call the provider"
    ],
    care: [
      "Check glucose before meals and per orders",
      "Coordinate medication timing with meals",
      "Treat hypoglycemia promptly: 15 g of fast carbohydrate, recheck in 15 minutes",
      "Teach foot care, diet and exercise",
      "Monitor kidney function and cardiovascular risk"
    ],
    teach: [
      "Know the signs and treatment of hypoglycemia: shakiness, sweating, confusion",
      "Carry a fast-acting sugar source",
      "Monitor glucose as directed and keep follow-up visits",
      "Never skip meals when taking insulin or sulfonylureas"
    ],
    redFlags: [
      "Glucose below 70 mg/dL with confusion -> give fast carbohydrate; if unconscious, IV dextrose or IM glucagon",
      "Glucose above 300 with nausea, vomiting or Kussmaul breathing -> possible DKA; notify provider",
      "Persistent vomiting while on SGLT2 inhibitor -> hold and notify provider"
    ],
    priority: "Recognize and treat hypoglycemia right away: give 15 g fast-acting carbohydrate and recheck in 15 minutes."
  },
  "M07-B-036": {
    summary: "Insulin is the main treatment for type 1 diabetes and is used in many patients with type 2 diabetes. It is a high-alert drug, and hypoglycemia is the main risk, so nurses must know onset, peak and duration.",
    key: [
      "Rapid-acting (lispro, aspart): onset 10-20 minutes, peak 1-3 hours, give with or right before meals",
      "Short-acting regular: onset 30-60 minutes, peak 2-4 hours; the only insulin given IV",
      "Intermediate NPH: onset 1-2 hours, peak 4-12 hours; cloudy, roll gently and do not mix with glargine",
      "Long-acting (glargine, detemir): little to no peak, about 24 hours; do not mix with other insulin",
      "When mixing regular and NPH: draw up clear (regular) first, then cloudy (NPH)"
    ],
    assess: [
      "Blood glucose before meals and at bedtime",
      "Signs of hypoglycemia: tremor, sweating, hunger, confusion",
      "Injection sites for lipohypertrophy",
      "Potassium and kidney function"
    ],
    labs: [
      "Hypoglycemia: glucose below 70 mg/dL (typical threshold); severe below 54 mg/dL",
      "Target pre-meal glucose often 80-130 mg/dL",
      "HbA1c goal for most adults below 7%",
      "Insulin drives potassium into cells; monitor potassium during IV insulin"
    ],
    meds: [
      "High-alert drug: independent double check; use only insulin syringes (U-100) and never abbreviate units as U",
      "Rotate injection sites; absorption fastest in the abdomen",
      "Store unopened vials in the refrigerator; in-use vial at room temperature for up to 28 days; never freeze"
    ],
    care: [
      "Verify the insulin type, dose and glucose before giving",
      "Time rapid-acting insulin with the meal and ensure the meal is available",
      "Treat hypoglycemia: 15 g fast carbohydrate, recheck in 15 minutes; IV dextrose or IM glucagon if unable to swallow",
      "Rotate sites and teach correct technique",
      "Monitor potassium during IV insulin infusions"
    ],
    teach: [
      "Never skip meals after taking mealtime insulin",
      "Carry fast-acting sugar and wear medical identification",
      "Check blood glucose regularly; adjust only as instructed",
      "Rotate injection sites and do not massage the site"
    ],
    redFlags: [
      "Glucose below 70 with symptoms -> treat immediately with 15 g carbohydrate",
      "Unresponsive patient with low glucose -> IV dextrose 50% or IM glucagon and call for help",
      "Glucose very high with ketones, vomiting and rapid breathing -> DKA; notify provider urgently"
    ],
    priority: "Know onset and peak times and treat hypoglycemia immediately; double check every insulin dose."
  },
  "M07-B-037": {
    summary: "Oral hypoglycemic agents lower glucose in type 2 diabetes through different mechanisms: metformin, sulfonylureas, SGLT2 inhibitors, DPP-4 inhibitors, thiazolidinediones and alpha-glucosidase inhibitors. Each has its own key safety risks.",
    key: [
      "Metformin: reduces liver glucose output; risk of lactic acidosis; hold before contrast and in kidney failure; GI upset; may lower vitamin B12",
      "Sulfonylureas (glipizide, glimepiride): stimulate insulin release; hypoglycemia and weight gain",
      "SGLT2 inhibitors (empagliflozin, dapagliflozin): genital yeast infection, UTI, volume depletion, euglycemic DKA",
      "DPP-4 inhibitors (sitagliptin): rare pancreatitis. Pioglitazone: fluid retention; avoid in heart failure",
      "Acarbose: take with the first bite of each meal; GI gas"
    ],
    assess: [
      "Glucose and HbA1c",
      "Kidney function (eGFR) before and during metformin",
      "Signs of hypoglycemia with sulfonylureas",
      "Signs of infection or dehydration with SGLT2 inhibitors"
    ],
    labs: [
      "eGFR below 30 mL/min/1.73 m2: metformin contraindicated (typical guidance)",
      "Fasting glucose 70-99 mg/dL (typical adult range)",
      "HbA1c goal for most adults below 7%"
    ],
    meds: [
      "Metformin: hold on the day of iodinated contrast and resume after kidney function is confirmed; take with meals",
      "Sulfonylureas: teach hypoglycemia recognition; avoid alcohol",
      "SGLT2 inhibitors: hold during acute illness with vomiting or poor intake (sick-day rule)"
    ],
    care: [
      "Check eGFR before giving metformin and before contrast studies",
      "Give sulfonylureas with meals and monitor glucose",
      "Assess for genital and urinary infections with SGLT2 inhibitors",
      "Teach hypoglycemia treatment",
      "Encourage diet and exercise"
    ],
    teach: [
      "Take metformin with food to reduce stomach upset",
      "Do not skip meals on sulfonylureas",
      "Maintain good genital hygiene and hydration with SGLT2 inhibitors",
      "Report persistent vomiting, severe abdominal pain or muscle pain and rapid breathing"
    ],
    redFlags: [
      "Rapid breathing, malaise, muscle pain with metformin -> lactic acidosis; emergency",
      "Nausea, abdominal pain, fatigue on SGLT2 inhibitor even with normal glucose -> euglycemic DKA",
      "Severe hypoglycemia -> treat and notify provider"
    ],
    priority: "Know each class's key risk: metformin and contrast or renal failure, sulfonylureas and hypoglycemia, SGLT2 inhibitors and DKA and infections."
  },
  "M07-B-038": {
    summary: "GLP-1 receptor agonists (semaglutide, liraglutide, dulaglutide, exenatide) lower glucose, slow gastric emptying and promote weight loss. Common effects are nausea and vomiting, and they carry a boxed warning for thyroid C-cell tumors.",
    key: [
      "Injected subcutaneously once daily or weekly; some have oral forms",
      "Glucose-dependent insulin release means low hypoglycemia risk alone, but higher risk with insulin or sulfonylureas",
      "Boxed warning: thyroid C-cell tumors; contraindicated with personal or family history of medullary thyroid carcinoma or MEN 2",
      "Risks: pancreatitis, gallbladder disease, GI side effects, dehydration and kidney injury",
      "Delayed gastric emptying can affect absorption of other oral drugs and anesthesia risk"
    ],
    assess: [
      "Nausea, vomiting, abdominal pain",
      "Persistent severe abdominal pain radiating to the back (pancreatitis)",
      "Glucose, HbA1c and weight",
      "Neck lump, hoarseness or trouble swallowing"
    ],
    labs: [
      "HbA1c goal for most adults below 7%",
      "Lipase above the typical range suggests pancreatitis (typical adult range varies)",
      "Creatinine 0.6-1.2 mg/dL (typical adult range); monitor in vomiting or dehydration"
    ],
    meds: [
      "Store unopened pens in the refrigerator; follow the product's in-use storage instructions",
      "Rotate injection sites (abdomen, thigh, upper arm)",
      "Stop and notify provider for suspected pancreatitis"
    ],
    care: [
      "Screen for personal or family thyroid cancer history before starting",
      "Teach correct pen technique and storage",
      "Start low and titrate per prescriber to limit nausea",
      "Monitor hydration and kidney function with vomiting",
      "Monitor glucose, especially when combined with insulin or sulfonylureas"
    ],
    teach: [
      "Eat smaller meals and stop eating when full to reduce nausea",
      "Report severe abdominal pain with or without vomiting",
      "Report a neck lump, trouble swallowing or hoarseness",
      "Never share pens"
    ],
    redFlags: [
      "Severe persistent abdominal pain -> possible pancreatitis; stop drug and call provider",
      "Neck mass, dysphagia or hoarseness -> report promptly",
      "Persistent vomiting with dehydration -> notify provider"
    ],
    priority: "Screen for thyroid C-cell tumor history, and stop the drug and report severe abdominal pain for possible pancreatitis."
  },
  "M07-B-039": {
    summary: "Thyroid medications such as levothyroxine replace missing thyroid hormone in hypothyroidism. Dosing is lifelong, taken on an empty stomach, and adjusted using TSH.",
    key: [
      "Levothyroxine is the standard replacement; take once daily, 30-60 minutes before breakfast with water",
      "Therapeutic effect takes weeks; monitor TSH about 6-8 weeks after dose changes",
      "Overdose causes signs of hyperthyroidism: tachycardia, palpitations, weight loss, tremor and insomnia",
      "Use caution in older adults and heart disease: start low",
      "Calcium, iron and antacids reduce absorption; separate by about 4 hours"
    ],
    assess: [
      "Heart rate and rhythm, blood pressure",
      "Symptoms of hypothyroidism: fatigue, cold intolerance, constipation, weight gain",
      "Signs of overreplacement: nervousness, tachycardia, heat intolerance",
      "TSH and free T4"
    ],
    labs: [
      "TSH 0.4-4.0 mIU/L (typical adult range); high means under-replacement, low means over-replacement",
      "Free T4 0.8-1.8 ng/dL (typical adult range)"
    ],
    meds: [
      "Hold and notify the provider for chest pain, palpitations or marked tachycardia",
      "Do not switch brands without informing the provider",
      "Warfarin effect may increase as thyroid hormone is restored"
    ],
    care: [
      "Check heart rate before administering",
      "Give on an empty stomach with water, 30-60 minutes before food",
      "Monitor TSH and adjust dose per provider",
      "Teach lifelong therapy and consistent timing",
      "Separate from calcium, iron and antacids"
    ],
    teach: [
      "Take every day at the same time on an empty stomach; do not stop when you feel better",
      "Separate from calcium, iron and antacids by about 4 hours",
      "Report chest pain, rapid heartbeat, sweating or weight loss",
      "Keep regular TSH checks"
    ],
    redFlags: [
      "Chest pain or palpitations -> hold and notify provider",
      "Myxedema coma signs (hypothermia, bradycardia, unresponsiveness) -> emergency",
      "Signs of thyrotoxicosis (high fever, agitation, tachycardia) -> emergency"
    ],
    priority: "Give levothyroxine on an empty stomach, check pulse first and monitor TSH; therapy is lifelong."
  },
  "M07-B-040": {
    summary: "Antithyroid drugs (methimazole, propylthiouracil) reduce thyroid hormone production in hyperthyroidism and Graves disease. The most serious risk is agranulocytosis, so patients must report sore throat or fever.",
    key: [
      "Methimazole is first-line except in the first trimester of pregnancy, when propylthiouracil (PTU) is preferred",
      "PTU carries a boxed warning for severe liver injury",
      "Agranulocytosis: report fever, sore throat or mouth sores immediately; stop the drug and check a CBC",
      "Effects take several weeks; beta blockers relieve symptoms in the meantime",
      "Other treatments: radioactive iodine and thyroidectomy"
    ],
    assess: [
      "Heart rate, temperature and weight",
      "Signs of hyperthyroidism: tremor, heat intolerance, anxiety, exophthalmos",
      "Fever, sore throat, mouth ulcers (agranulocytosis)",
      "Liver function and jaundice (PTU)"
    ],
    labs: [
      "TSH 0.4-4.0 mIU/L (typical adult range); low in hyperthyroidism",
      "Free T4 0.8-1.8 ng/dL (typical adult range); elevated in hyperthyroidism",
      "WBC 4,500-11,000/mm3 and absolute neutrophil count above 1,500/mm3 (typical adult range)"
    ],
    meds: [
      "Stop the drug and notify provider immediately for fever or sore throat; obtain CBC",
      "PTU: monitor liver function and report jaundice, dark urine",
      "Give at evenly spaced intervals"
    ],
    care: [
      "Monitor WBC and thyroid labs",
      "Educate about reporting infection symptoms at once",
      "Monitor for thyroid storm after surgery or stress",
      "Teach a high-calorie diet and rest while hyperthyroid",
      "Support patient with eye symptoms: lubricating drops and eye protection"
    ],
    teach: [
      "Report sore throat, fever, mouth sores, jaundice or rash at once",
      "Take at regular times and do not stop abruptly",
      "Avoid excess iodine unless prescribed",
      "Keep lab appointments"
    ],
    redFlags: [
      "Fever, sore throat or infection signs -> possible agranulocytosis; stop and notify provider",
      "Fever above 104 F with tachycardia and agitation -> thyroid storm; emergency",
      "Jaundice or dark urine with PTU -> liver failure; notify provider"
    ],
    priority: "Teach to report sore throat or fever immediately due to agranulocytosis risk; use PTU only in the first trimester."
  },
  "M07-B-041": {
    summary: "Corticosteroids (prednisone, hydrocortisone, dexamethasone, methylprednisolone) reduce inflammation and suppress immunity. They cause hyperglycemia, infection risk, bone loss and adrenal suppression, so they must be tapered, not stopped abruptly.",
    key: [
      "Anti-inflammatory and immunosuppressive; used for asthma, COPD, autoimmune disease, transplant and adrenal insufficiency",
      "Never stop abruptly after prolonged use: adrenal crisis can occur; taper as directed",
      "Side effects: hyperglycemia, hypertension, fluid retention, hypokalemia, osteoporosis, peptic ulcer, mood changes, Cushingoid features",
      "May mask signs of infection; avoid live vaccines in immunosuppressed patients",
      "Give in the morning with food to mimic natural cortisol rhythm and reduce GI upset"
    ],
    assess: [
      "Blood glucose, blood pressure, weight and edema",
      "Signs of infection even without fever",
      "Mood and sleep changes",
      "Signs of adrenal insufficiency when tapering"
    ],
    labs: [
      "Glucose 70-99 mg/dL fasting (typical adult range); steroids raise it",
      "Potassium 3.5-5.0 mEq/L (typical adult range); steroids can lower it",
      "Bone density with long-term use"
    ],
    meds: [
      "Give with food in the morning",
      "Taper gradually after more than a few weeks of therapy",
      "Rinse mouth after inhaled steroids to prevent thrush"
    ],
    care: [
      "Monitor glucose, BP, weight and potassium",
      "Use infection prevention and monitor for subtle infection signs",
      "Give with food and consider GI protection as ordered",
      "Teach not to stop suddenly",
      "Promote calcium, vitamin D and fall prevention"
    ],
    teach: [
      "Never stop abruptly or skip doses",
      "Wear medical identification stating steroid use",
      "Report fever, infection signs, black stools or mood changes",
      "Avoid contact with people who have infections and avoid live vaccines; follow a low-sodium, high-potassium, high-calcium diet"
    ],
    redFlags: [
      "Weakness, hypotension, vomiting, confusion after stopping or during illness -> adrenal crisis; emergency, give IV hydrocortisone per order",
      "Black stools or hematemesis -> GI bleeding",
      "Severe mood change or psychosis -> notify provider"
    ],
    priority: "Never stop corticosteroids abruptly; monitor glucose and watch for infection that steroids can mask."
  },
};
