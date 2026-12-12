/**
 * CAT Readiness Exams (NCLEX-RN). There are at most six. Every exam is a computerized
 * adaptive test with 85–150 items and a fixed five-hour clock; each one draws from its
 * own slice of the question bank (question id mod 6) so the six exams do not overlap.
 */
export const CAT_EXAM_COUNT = 6;
export const CAT_EXAM_NUMBERS = Array.from({ length: CAT_EXAM_COUNT }, (_, i) => i + 1);
export const catExamTitle = (n: number) => `CAT Readiness Exam ${n}`;
export const isCatExamNumber = (n: number) => Number.isInteger(n) && n >= 1 && n <= CAT_EXAM_COUNT;

/** The first three CAT Readiness Exams are open to every account, free plan included. */
export const FREE_CAT_EXAMS = 3;
export const isFreeCatExam = (n: number | undefined | null) => isCatExamNumber(Number(n)) && Number(n) <= FREE_CAT_EXAMS;
