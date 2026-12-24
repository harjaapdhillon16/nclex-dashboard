# Removed features log

Every feature, section or setting taken out of the product is recorded here: when, where it was, what it did and how to bring it back.
Newest entries go at the top. To restore anything, check out the files from the "Last version with it" commit.

---

## 2026-12-24 11:16 IST: "Study groups are coming soon" panel

**Requested by:** client (from the `qrexq-multi-exam.html` prototype)  
**Where:** `/exam/<course>/study-group`, `app/(app)/exam/[slug]/study-group/page.tsx`  
**Last version with it:** commit `2bc0786` (`git show 2bc0786:"app/(app)/exam/[slug]/study-group/page.tsx"`)

The placeholder panel and its two shortcuts (**Study schedule**, **Ask the AI tutor**) are replaced by a working study group: join, post and delete messages. Both shortcuts are still in the sidebar.

## 2026-12-19 16:26 IST: Course home redesigned for every course except NCLEX-RN and NCLEX-PN

**Requested by:** client (from the `qrexq-landing.html` prototype)  
**Where:** course home `/exam/<course>`, `app/(app)/exam/[slug]/page.tsx` (new layout in `app/(app)/exam/[slug]/_course-dashboard.tsx`, styles under `.xd` in `app/tailwind.src.css`)  
**Last version with it:** commit `a4c09ed` (`git show a4c09ed:"app/(app)/exam/[slug]/page.tsx"`)

NCLEX-RN and NCLEX-PN keep the old home page unchanged. Every other course now shows the prototype's course dashboard: a greeting, six quick-action cards, four stat cards, Study Schedule, Subjects and the course's tests. These parts of the old home page are no longer on those courses' home pages; every page they linked to still works and is in the sidebar:

| # | What was removed | Now |
|---|---|---|
| 1 | **Tiles: Create test, Readiness exam, Flashcards, Lessons & videos** | Sidebar: **Create Custom Test**, **Readiness Exam** (licensing only), **Flashcards**, **Videos / Study Books / Notes**. |
| 2 | **"Your next step" banner** | No replacement on the page; the learning path is still at `/exam/<course>/learn`. |
| 3 | **Question bank donut, readiness estimate and "Today" panels** | Replaced by the four stat cards (average score, questions done, readiness, days to exam). Full detail on **Performance**. |
| 4 | **"Study by question type" rows (standalone questions, case studies, readiness exam, timed mocks, institute exams)** | The **{course} tests** list starts practice, timed and full-length tests directly; institute exams are listed there too. Case studies stay in the sidebar where the course has them. |
| 5 | **"Resources" rows (lessons, cheat sheets, flashcards, review my answers)** | Sidebar **Resources** and **Question Bank**. |

## 2026-12-19 11:16 IST: Learner sidebar rebuilt per course type (prototype layout)

**Requested by:** client (from the `qrexq-exam-dashboards.html` prototype)  
**Where:** learner sidebar, `components/app-shell.tsx` (menu now built in `components/exam-menu.ts`)  
**Last version with it:** commit `d7753ea` (`git show d7753ea:components/app-shell.tsx`, the `navGroups` block)

The sidebar groups are now **Practice, Review, Resources, Help**, and the items depend on the course type: licensing exams, coursework banks (Clinical Math, Nursing School, Preclinical, Clinical, Dental Anatomy, Dental Sciences, EBM, Legal) or English tests (by skill). Every page that existed is still there; these sidebar links were removed or moved:

| # | What changed | Where it was | Now |
|---|---|---|---|
| 1 | **"Readiness exam" link for coursework and English courses** | Study group, all courses | Shown only for licensing exams. The page still works at `/exam/<course>/assessments`. |
| 2 | **"Cheat sheets" link for coursework courses** | Study group, when the course had sheets | Not in the coursework menu (the prototype has none). English courses reach the same page as **Vocabulary**; licensing exams keep **Cheat Sheets**. |
| 3 | **"Exams" link (institute exam papers)** | Study group, when papers were published | Listed on **Full-Length Tests** / **Mock Tests** (`/exam/<course>/practice?full=1`), which links to `/papers`. |
| 4 | **"Lessons & videos" (all materials in one list)** | Study group | Split into **Videos**, **Study Books / Study Guides / Notes** (filtered views of the same page). The unfiltered list is still at `/exam/<course>/study`. |
| 5 | **"Home", "Question bank", "Review my answers", "Ask the AI tutor" renamed** | Study / Review / Resources | Now **Dashboard**, **Create Custom Test** (same `/create` page), **Question Bank** (same `/review` page) and **AI Tutor**. |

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
