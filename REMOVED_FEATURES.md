# Removed features log

Every feature, section or setting taken out of the product is recorded here: when, where it was, what it did and how to bring it back.
Newest entries go at the top. To restore anything, check out the files from the "Last version with it" commit.

---

## 2026-12-10 18:57 IST: Readiness page replaced by "CAT Readiness Exams"

**Requested by:** client  
**Page:** `/exam/nclex-rn/assessments` (sidebar: **Readiness exam**)  
**Last version with it:** commit `254383c` (`git show 254383c:"app/(app)/exam/[slug]/assessments/page.tsx"`)

The page is now one list of **6 CAT Readiness Exams**. Each exam is a computerized adaptive test with **85–150 questions** and a **fixed 5-hour clock**, followed by FAQs. Each exam has Start, Resume/Restart, or Report/Retake buttons, and an Upgrade button for users without full access.

### Removed from the page

| # | What was removed | Where it was (file) | What it did |
|---|---|---|---|
| 1 | **"Readiness assessments" heading and intro** | `app/(app)/exam/[slug]/assessments/page.tsx` | Page title and description. Replaced by "CAT Readiness Exams". |
| 2 | **Dark-blue "NCLEX-RN Readiness Examination" hero card** | same file | A single CAT with stat tiles (85–150 items, 5 hours, 8 client-needs areas, 3 NGN case studies) and a "Review rules & start the 5-hour exam" button. |
| 3 | **"How the adaptive engine works" panel** (steps 01–04) | same file (inside the hero) | Explained item selection, stopping rules, case studies and the report. The key points now live in the FAQs. |
| 4 | **"Readiness examination instructions" expandable box** | same file (uses `components/exam-instructions.tsx`) | Showed the admin-editable readiness instructions. The component is still used on the Tests page. |
| 5 | **"How an NCLEX-RN appointment works" timeline** (5 steps) | same file | Tutorial → case studies → adaptive items → decision → report. |
| 6 | **"Real exam vs. this simulation" comparison table** | same file | Length, pretest, case studies, time limit, changing answers, stopping rules, scoring engine. |
| 7 | **"Start here: Find out where you stand" banner** | same file | Prompted the user to take the diagnostic first. |
| 8 | **"Your preparation level / Needs the most work / Strongest areas" panels** | same file | Shown after an assessment: level, change vs. previous attempt, 3 weakest and 3 strongest areas. |
| 9 | **"Choose an assessment" – 3 cards** | same file; definitions were `ASSESSMENTS` in `lib/assessments.ts` | **Diagnostic check** (30 q · 45 min), **Readiness assessment** (60 q · 90 min), **100-question assessment** (100 q · 150 min), each with Start timed / Untimed practice. |
| 10 | **"Focused readiness checkpoints" – Checkpoints 1–6** | same file; definitions were `READINESS_EXAMS` in `lib/assessments.ts` | Six fixed 50-question, 75-minute exams (Foundation → Final), each with Start timed / Tutor mode. |
| 11 | **"Your assessment history" table and score-trend chart** | same file (`ScoreTrend` component) | Past assessments with date, score, level and a Report link. Past results are still in **Previous tests** and **Performance**. Each CAT exam row now shows its last result. |

### Removed code

| What | File |
|---|---|
| `ASSESSMENTS`, `AssessmentDef`, `ASSESSMENT_BY_KIND` | `lib/assessments.ts` |
| `READINESS_CAT_EXAM` (single CAT title/description) | `lib/assessments.ts` |
| `READINESS_EXAMS`, `ReadinessExamDef`, `READINESS_TAG` (Checkpoints 1–6) | `lib/assessments.ts` |

### Changed settings

| What | Where | Before | Now |
|---|---|---|---|
| CAT minimum items, maximum items, exam clock | **Admin → Settings → Readiness CAT rules** (`app/(app)/admin/settings/page.tsx`, `lib/access.ts` `getReadinessConfig`) | Editable (min 85–150, max 85–150, clock 60–480 min) | **Fixed** at 85 / 150 / 300 min. The fields are shown read-only. |
| "Readiness CAT instructions" text | Admin → Settings | Shown in the instructions box on the readiness page | Still saved, but no longer shown anywhere (the box was removed, see #4). |

### Kept, but no longer reachable from the UI

These still work in the backend, so the features can come back without data loss:

- Test kinds `diagnostic`, `assessment` and non-adaptive `readiness` in `createTest` (`lib/tests.ts`).
- The `readinessSet` option for Checkpoints 1–6 (`lib/tests.ts`, `app/(app)/actions.ts`), and the checkpoint questions in the database (tag `readiness-exam-1` … `readiness-exam-6`, seeded from `lib/seed/content/nclex-readiness-N.ts`).
- Old results from any of the removed assessments: still visible under **Previous tests**, **Performance** and their result reports.

### Added in the same change (for reference)

- `lib/cat-exams.ts`: the 6 exams (`CAT_EXAM_COUNT`, `catExamTitle`).
- Each exam N draws its standalone questions and case studies from its own slice of the bank (`id % 6 = N − 1`), so the six exams don't share questions (`lib/tests.ts` `baseConds` / `pickCaseQuestionIds`).
- The rules page `/exam/nclex-rn/assessments/cat?n=N` starts exam N. Restart abandons the unfinished attempt of that exam (`app/(app)/actions.ts`).
