# Admin guide

Everything here is under **Admin** in the left menu. You only see the parts your role allows.

## 1. Roles and permissions

Roles: **Super Admin**, Content Manager, Question Editor, Translator, Reviewer, Finance Manager, Support (plus the older Instructor role). Each role has, for each area (question bank, lessons, media, translations, exams, plans, finance, people, settings, audit…), any of: view, add, edit, delete, approve, publish.

- Change what a role can do: **Roles & permissions** (`/admin/roles`). Super Admin always has everything and can't be restricted.
- Give someone a role: open them under **People & access** and change their role.
- Every change by staff is recorded in **Audit log** (who, what, when).

## 2. Question workflow

A question moves through: **Draft → Initial review → Clinical review → Editorial review → Approved → Published**. Reviewers can send it back (**Revision requested**) or **Reject** it; **Archived** takes it out of use without deleting it.

- Only **Published** questions reach students.
- Every save creates a new **version**. Open a question to see its history and restore an older version.
- Students who started a test before a question was edited keep seeing, and are marked on, the version they started with. Fixing a typo or an answer key never changes a test in progress or the review of a finished one; new tests get the new version.
- **Needs attention** lists items waiting for your step, and questions students have reported.
- Deleting moves items to the **Recycle bin**, where they can be restored.

### Editing safely
The question, video, exam settings and translation editors keep a **draft on your device** as you type. If the tab closes or the browser crashes, reopening the page offers **Restore** or **Discard**. **Undo / Redo** step through your changes in the whole form (Ctrl/Cmd+Z outside a text box; inside a text box the browser's own undo works as usual). **Reset** puts the form back as it was when you opened it. The browser warns you before leaving a page with unsaved changes. The draft is cleared when you save.

## 3. Bulk import

**Import & export → Import questions.**

1. **Download a template.** "All formats (Excel)" has one example row per question format, an Instructions sheet and a "Valid names" sheet with the exact unit, subject, system and topic names for NCLEX-RN. You can also download a single-format template, or CSV / JSON.
2. **Fill it in.** One question per row on the *Questions* sheet. Leave or delete the example rows (they're marked `example = yes` and skipped).
   - `type`: `mcq`, `sata`, `multiple_response`, `true_false`, `numeric`, `ordered`, `matrix`, `cloze`, `bowtie`, `hotspot`, `drag_drop`.
   - `difficulty`: `easy`, `moderate`, `difficult`, `advanced`, `challenge`.
   - Options in `optA`…`optH`; optional per-option explanations in `explanationA`…`explanationH`.
   - `correct`: a letter (`c`); several letters for select-all (`a,c,d`); `true`/`false`; a number for calculations (with `tolerance` and `unit`); or the right order (`b,a,c,d`).
   - Matrix, cloze, bow-tie, hotspot and drag-and-drop use `contentJson` + `answerJson`: copy the example row and change the text.
   - `tags` are comma-separated. `imageUrl` can be a link copied from the Media library.
3. **Check first.** Leave **Check only** ticked and press Run. You get the number ready to import, duplicates, and every problem by row number. Nothing is saved.
4. **Import.** Untick Check only and run again. Everything arrives as a **Draft** and goes through the normal workflow. Questions identical to ones already in the course are skipped. Up to 2,000 rows per file.

**Export** gives you all questions, published questions, case studies or learner results as CSV, Excel or JSON.

## 4. Lessons, media, video, translations

- **Media library:** upload images, PDFs and audio; crop, rotate and resize images before upload; copy a file's link to use anywhere. Shows where each file is used.
- **Video studio:** add YouTube, Vimeo or direct video links to lessons, with chapters (one `mm:ss Title` per line) and a transcript.
- **Translations:** shows coverage per language. Tick questions and "Translate ticked" to machine-translate, then open one to correct it side by side with the English and mark it reviewed. A translation is flagged **Outdated** when the English question changes afterwards.

> Video uploads and files over 4 MB need Cloudflare R2 to be enabled (see [BACKUP.md](BACKUP.md#file-storage)). YouTube and Vimeo links work now.

## 5. Exam builder

**Exam builder → New exam**, choose the course.

**Questions**, either:
- **Hand-picked list:** search published questions, tick and add them, reorder or remove them. Every student gets the same questions.
- **Blueprint:** rules like "10 from Pharmacology, difficult" or "5 hotspot from Cardiac". Each student gets a fresh random draw. Each rule shows how many questions are available, in red if there aren't enough.

**Settings:**
- Mode: Exam (no feedback until the end), Timed, or Tutor (feedback after each question). Time limit in minutes.
- Shuffle questions / shuffle answer options.
- **Negative marking:** none, ¼, ⅓, ½ or a full mark taken off per wrong answer. Blank answers never lose marks. Scores can't go below 0%.
- **Pass mark** (%). Students see "Passed" or "Not passed".
- **Attempts allowed** (blank = unlimited). An unfinished attempt is resumed, not counted twice.
- **Opens / closes** date and time. Outside the window students can see the exam but not start it.
- **Who can take it:** everyone, or paid plans only.
- **Results shown to students:** straight away, after the exam closes, or never; and whether rationales are shown. If results are held back, tutor mode is switched to exam mode and students only see "Exam submitted".

**Publish** makes it visible to students under **Exams** in their course menu. **Duplicate** copies it as a draft.

**Results** (button on the exam): attempts, average, median, pass rate, score chart, each student's best attempt, and a **question analysis**:
- *Correct* = share of students who got it right. Under 30% is very hard; over 90% very easy.
- *Separates* = how much better the top quarter of students did than the bottom quarter. Under 0.10 means the question doesn't tell strong and weak students apart; **negative usually means a wrong answer key or a confusing stem**: check it first.
- **Release results now** shows held-back results to everyone who has taken it.
- CSV downloads for attempts and for the question analysis.

## 6. Analytics

**Analytics** shows: students, paid students, sign-ups, students active today / this week / this month (active = answered at least one question), answers and tests per week for 12 weeks, each course's enrolment and average score, the weakest topics across all students, and **Questions that need attention** across the whole bank (last 90 days, at least 20 answers), with open student reports. Download the full list as CSV.

## 7. Plans, coupons and payments

- **Plans:** price, optional discounted price, validity in days, and which courses each plan unlocks. Prices are in the currency set under Finance → Razorpay & GST.
- **Coupons:** percentage or fixed amount, start/end dates, total and per-student limits, first-order-only, and which plans or courses they apply to.
- **Finance:** every payment with status, filters and CSV; reports by month and plan; refunds (full or partial, sent through Razorpay); GST settings and invoice numbering.
- On a student's page under **People**, the subscriptions panel lets you grant, extend or end access by hand (recorded with a note).
- Students see their invoices under **Billing** and can print or save them as PDF.

Razorpay keys are set as secrets by whoever runs the deployment, never typed into the admin pages (see [BACKUP.md](BACKUP.md#secrets)).

## 8. Settings

Free study pass length, readiness exam rules and question order, exam instructions shown before tests, and the payments configuration.
