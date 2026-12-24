/**
 * Real exam layouts: sections, question counts and times. Checked against the exam owners' published
 * specifications in December 2026. `match` picks the course units a section draws from; without it a
 * section draws from the whole bank.
 */
export type FormatSection = { name: string; count: number; minutes: number; match?: RegExp };
export type ExamFormat = { key: string; title: string; note: string; sections: FormatSection[] };

const blocks = (n: number, name: string, count: number, minutes: number): FormatSection[] =>
  Array.from({ length: n }, (_, i) => ({ name: n === 1 ? name : `${name} ${i + 1}`, count, minutes }));
const one = (title: string, note: string, sections: FormatSection[], key = "full"): ExamFormat[] => [{ key, title, note, sections }];

const LISTEN = /listening/i, READ = /reading/i, WRITE = /writing/i, SPEAK = /speaking/i;
const ielts = (kind: string) =>
  one(`IELTS ${kind}`, "Listening, Reading and Writing are sat together; Speaking is a separate interview of 11 to 14 minutes.", [
    { name: "Listening", count: 40, minutes: 30, match: LISTEN },
    { name: "Reading", count: 40, minutes: 60, match: READ },
    { name: "Writing", count: 2, minutes: 60, match: WRITE },
    { name: "Speaking", count: 3, minutes: 14, match: SPEAK },
  ]);
const oet = (kind: string) =>
  one(`OET ${kind}`, "Four sub-tests. Listening and Reading have 42 questions each.", [
    { name: "Listening", count: 42, minutes: 40, match: LISTEN },
    { name: "Reading", count: 42, minutes: 60, match: READ },
    { name: "Writing", count: 1, minutes: 45, match: WRITE },
    { name: "Speaking", count: 2, minutes: 20, match: SPEAK },
  ]);
const mpje = (name: string) => one(name, "120 questions (100 scored) in 2.5 hours, with no scheduled break.", blocks(1, "Exam", 120, 150));
const comlex = (name: string) => one(name, "320 questions in two 4-hour sessions of four sections. Sections have no official time limit; 60 minutes is the average.", blocks(8, "Section", 40, 60));

export const EXAM_FORMATS: Record<string, ExamFormat[]> = {
  "usmle-step-1": one("USMLE Step 1", "Up to 280 questions in 14 blocks of 30 minutes, the layout used since May 2026.", blocks(14, "Block", 20, 30)),
  "usmle-step-2-ck": one("USMLE Step 2 CK", "Up to 318 questions in 16 blocks of 30 minutes, the layout used since May 2026.", blocks(16, "Block", 20, 30)),
  "usmle-step-3": [
    { key: "day1", title: "USMLE Step 3, Day 1", note: "232 questions in 12 blocks of 30 minutes.", sections: blocks(12, "Block", 20, 30) },
    { key: "day2", title: "USMLE Step 3, Day 2", note: "180 questions in 9 blocks. The real day also has 13 to 14 computer case simulations, which are not included here.", sections: blocks(9, "Block", 20, 30) },
  ],
  "comlex-level-1": comlex("COMLEX-USA Level 1"),
  "comlex-level-2": comlex("COMLEX-USA Level 2-CE"),
  abim: one("ABIM Internal Medicine", "Up to 240 questions in four sessions of up to 2 hours.", blocks(4, "Session", 60, 120)),
  abfm: one("ABFM Family Medicine (one-day exam)", "300 questions in four 95-minute sections.", blocks(4, "Section", 75, 95)),
  plab: one("PLAB 1", "One paper: 180 questions in 3 hours.", blocks(1, "Paper", 180, 180)),
  ukmla: one("UKMLA AKT", "Two papers of 100 questions, sat on consecutive days.", blocks(2, "Paper", 100, 120)),
  pance: one("PANCE", "300 questions in five 60-minute blocks, with 45 minutes of break time in total.", blocks(5, "Block", 60, 60)),
  panre: one("PANRE", "240 questions in four 60-minute blocks, with 45 minutes of break time in total.", blocks(4, "Block", 60, 60)),
  naplex: one("NAPLEX", "225 questions (200 scored) in 6 hours, with two optional 10-minute breaks.", blocks(1, "Exam", 225, 360)),
  mpje: mpje("MPJE"),
  umpje: mpje("UMPJE"),
  cpje: one("CPJE", "90 questions (75 scored) in 2 hours.", blocks(1, "Exam", 90, 120)),
  fnp: [
    { key: "aanpcb", title: "FNP certification (AANPCB)", note: "150 questions (135 scored) in 3 hours.", sections: blocks(1, "Exam", 150, 180) },
    { key: "ancc", title: "FNP certification (ANCC)", note: "175 questions (150 scored) in 3.5 hours. Check ANCC's current outline before you book.", sections: blocks(1, "Exam", 175, 210) },
  ],
  dat: one("DAT", "Four tests, with an optional 30-minute break after Perceptual Ability.", [
    { name: "Survey of Natural Sciences", count: 100, minutes: 90, match: /natural sciences/i },
    { name: "Perceptual Ability", count: 90, minutes: 60, match: /perceptual/i },
    { name: "Reading Comprehension", count: 50, minutes: 60, match: READ },
    { name: "Quantitative Reasoning", count: 40, minutes: 45, match: /quantitative/i },
  ]),
  inbde: [
    { key: "day1", title: "INBDE, Day 1", note: "360 items in four 105-minute sections.", sections: [100, 100, 100, 60].map((count, i) => ({ name: `Section ${i + 1}`, count, minutes: 105 })) },
    { key: "day2", title: "INBDE, Day 2", note: "140 case-based items in two 105-minute sections.", sections: blocks(2, "Section", 70, 105) },
  ],
  "ielts-academic": ielts("Academic"),
  "ielts-general": ielts("General Training"),
  "oet-nursing": oet("Nursing"),
  "oet-medicine": oet("Medicine"),
  "pte-academic": one("PTE Academic", "65 to 75 questions in about 2 hours 15 minutes. Counts and times vary a little between test forms.", [
    { name: "Speaking and Writing", count: 39, minutes: 80, match: /speaking and writing/i },
    { name: "Reading", count: 18, minutes: 27, match: READ },
    { name: "Listening", count: 19, minutes: 35, match: LISTEN },
  ]),
  "toefl-ibt": one("TOEFL iBT", "The 2026 test adapts to the candidate, so real counts and times vary slightly.", [
    { name: "Reading", count: 50, minutes: 30, match: READ },
    { name: "Listening", count: 47, minutes: 29, match: LISTEN },
    { name: "Writing", count: 12, minutes: 23, match: WRITE },
    { name: "Speaking", count: 11, minutes: 8, match: SPEAK },
  ]),
  sat: one("Digital SAT", "Two modules per section, with a 10-minute break before Math.", [
    { name: "Reading and Writing, Module 1", count: 27, minutes: 32, match: /reading and writing/i },
    { name: "Reading and Writing, Module 2", count: 27, minutes: 32, match: /reading and writing/i },
    { name: "Math, Module 1", count: 22, minutes: 35, match: /math/i },
    { name: "Math, Module 2", count: 22, minutes: 35, match: /math/i },
  ]),
  act: one("ACT", "Science and Writing are optional on the real test; Writing is not included here.", [
    { name: "English", count: 50, minutes: 35, match: /english/i },
    { name: "Mathematics", count: 45, minutes: 50, match: /math/i },
    { name: "Reading", count: 36, minutes: 40, match: READ },
    { name: "Science (optional)", count: 40, minutes: 40, match: /science/i },
  ]),
  mcat: one("MCAT", "230 questions in four sections.", [
    { name: "Chemical and Physical Foundations", count: 59, minutes: 95, match: /^(?!bio).*(chemi|physic)/i },
    { name: "Critical Analysis and Reasoning Skills", count: 53, minutes: 90, match: /critical analysis|^cars$/i },
    { name: "Biological and Biochemical Foundations", count: 59, minutes: 95, match: /^(college )?bio/i },
    { name: "Psychological, Social and Biological Foundations", count: 59, minutes: 95, match: /^(professional )?psych|^sociology/i },
  ]),
  gre: one("GRE General Test", "Analytical Writing always comes first.", [
    { name: "Analytical Writing", count: 1, minutes: 30, match: /analytical writing/i },
    { name: "Verbal Reasoning 1", count: 12, minutes: 18, match: /verbal/i },
    { name: "Verbal Reasoning 2", count: 15, minutes: 23, match: /verbal/i },
    { name: "Quantitative Reasoning 1", count: 12, minutes: 21, match: /quantitative/i },
    { name: "Quantitative Reasoning 2", count: 15, minutes: 26, match: /quantitative/i },
  ]),
  gmat: one("GMAT", "Three 45-minute sections. On the real exam you choose the order.", [
    { name: "Quantitative Reasoning", count: 21, minutes: 45, match: /quantitative/i },
    { name: "Verbal Reasoning", count: 23, minutes: 45, match: /verbal/i },
    { name: "Data Insights", count: 20, minutes: 45, match: /data insights/i },
  ]),
  lsat: one("LSAT", "The three scored sections. The real test adds one unscored section, and a separate 50-minute writing task.", [
    { name: "Logical Reasoning 1", count: 25, minutes: 35, match: /logical/i },
    { name: "Logical Reasoning 2", count: 25, minutes: 35, match: /logical/i },
    { name: "Reading Comprehension", count: 27, minutes: 35, match: READ },
  ]),
  cfa: one("CFA Level I", "180 questions in two sessions.", blocks(2, "Session", 90, 135)),
  cma: one("CMA (one part)", "The multiple-choice section. The real exam then has two case-based question sets in 1 hour, which are not included here.", blocks(1, "Multiple choice", 100, 180)),
  mbe: one("MBE", "200 questions (175 scored) in two 3-hour sessions.", blocks(2, "Session", 100, 180)),
};

/** A section needs at least this share of its real question count before it can be taken. */
export const MIN_SECTION_SHARE = 0.1;
