# QREXq

Exam-preparation platform in the style of a question bank (UWorld / Boot.camp): learn each topic, practice with exam-style
questions, then test yourself with mock exams. NCLEX-RN is the most complete course; every other course ships with starter content.

Built with Next.js 16, React 19, Tailwind CSS v4, PostgreSQL (Neon) and Drizzle ORM.

## What a learner does

1. **Today** – one clear next step, question-bank usage, performance by unit, readiness estimate.
2. **Learn** – a course is split into units; each unit has lessons, flashcards and practice questions.
3. **Practice** – build a test (tutor / timed / exam) from a pool (all, unused, incorrect, marked) and the units you choose.
4. **Mock exams** – full-length timed exams and past test history.
5. **Progress** – accuracy over time, weakest units and topics.

Staff (`admin`, `reviewer`) also get **Content admin**: content health per course, the question review queue, bulk import and AI drafts.

## The 7-day free study pass

- **START STUDY FREE** on the landing page creates a real student account with a seven-day, all-access pass (no card).
- New registrations also receive the pass. Existing student accounts were backfilled with a pass when the feature shipped.
- The shell shows the remaining days, the bell shows the trial-expiry notification, and `/plans` explains what happens next.
- After the pass, lessons and a daily practice allowance stay free; timed readiness/mock assessments need a plan. Lengths and the free allowance are editable in **Admin → Settings**.

## NCLEX-RN readiness examination (CAT)

- `/exam/nclex-rn/assessments` starts a **five-hour CAT**: 85 minimum items, 150 maximum, two opening NGN case studies, then adaptive standalone items balanced across the eight client-needs categories. The engine stops when the ability estimate is stable or at the cap, and the clock submits automatically at 300 minutes.
- The item bank rotates single-best-answer, SATA, extended multiple response, matrix, bow-tie, cloze, highlight, trend and calculation formats.
- The readiness runner uses a neutral white/grey NCLEX-style layout with a candidate header, timer, item counter, flag-for-review, read-only review list, calculator, lab values and notes. There is no feedback until the report.
- The report includes the pass-likelihood estimate, category and clinical-judgment breakdowns, strengths/weaknesses and a seven-day plan. It is clearly labelled as an educational simulation, not an official NCLEX result.
- The six fixed 50-item **checkpoints** remain for shorter practice sessions.

## Topic-complete 6,000+ question bank

- **6,999 published NCLEX-RN questions**: 819 hand-written items plus **6,180 generated from the digital study book** (`npm run db:generate-questions`).
- Every one of the 1,236 study-book topics has **five generated items** (priority action, assessment SATA, nursing intervention, patient teaching and safety/escalation), with deterministic unique stems and codes. Distractors are drawn from other topics in the same module.
- Difficulty is balanced across easy, moderate, difficult and advanced; the hand-written bank adds NGN matrix, bow-tie, cloze, highlight, ordered and calculation formats.
- Custom tests draw randomly from the full bank, never repeat an item within a test, and the readiness CAT uses the same bank with a Rasch ability estimate and difficulty-targeted item selection.

## Digital nursing study book and AI videos

- `/exam/nclex-rn/topics` is a **digital study book**: 18 parts, 1,236 chapter pages, a contents page per part, chapter search, reading time, practice-question counts and previous/next navigation.
- Every chapter covers definition, causes/risk factors, signs/symptoms, pathophysiology, diagnostics, medical management, nursing interventions, priorities, patient safety, NCLEX high-yield points, clinical considerations and patient teaching. Full guides and cheat sheets link through to the study-material reader.
- **AI animated lessons** are generated from each chapter's brief (or a video outline) and play directly in the topic, learning-path and study-material pages. They include scene-by-scene animation, progress, play/pause, previous/next, fullscreen, optional device voice narration and a replay screen. If an administrator supplies an MP4/WebM or YouTube/Vimeo URL, that real video is embedded instead. No third-party streaming is required, so playback works on mobile, tablet and desktop and cannot buffer.

## Medical figures, imaging and question attachments

- `lib/medical-figures/registry.ts` holds 58 original, code-generated figures: ECG and EEG strips, fetal monitoring, skin/burn/pressure-injury plates, cleft lip/palate, radiology plates (chest X-ray, CT head, fracture), anatomy diagrams and procedure diagrams.
- `npm run figures:build` (run automatically by `dev` and `build`) renders them to `public/figures/<key>.svg`. Questions use `/figures/<key>.svg`; the runner renders the SVG with zoom, and admins can attach a URL, upload a file, or paste a generated figure URL. A question supports multiple images via `image_urls`.
- `lib/seed/attach-images.ts` is an idempotent enrichment pass that attaches only stem-relevant figures (`image_url` stays untouched once set, so admin uploads are never overwritten).

## Admin workspace

`/admin` is the central Super Admin workspace (role-gated, with an audit log):

- **Questions** – create/edit/delete/duplicate, full answer and rationale editing, all NGN formats, status workflow, image upload/URLs.
- **Lessons & cards** – study materials, cheat sheets, video/resource links, PDF uploads and flashcards.
- **Case studies** – JSON authoring, metadata editing, publish/archive and delete.
- **Clinical images** – figure library, upload/URL, replace and delete.
- **Courses** – create/edit/hide/delete full exam modules; **Subjects & topics** for taxonomy CRUD.
- **People & access** – roles, suspend, subscriptions and trial extension, with candidate profiles and test history.
- **Settings** – trial length, free-plan allowance, CAT min/max/clock, plans and the payment toggle.
- Every mutation calls `revalidatePath` and writes to `audit_logs`.

## NCLEX-RN topic library and readiness exams

- **Topic library** (`/exam/nclex-rn/topics`): the NCLEX-RN master list in 18 modules (fundamentals, med-surg, mental health, pediatrics, maternity, gynecology, pharmacology, leadership, community, nutrition, geriatrics, emergency/critical care, labs and diagnostics, dosage calculations, ethics/legal, question categories, NGN formats, clinical judgment model). Every topic has a unique, stable Topic ID (`M02-A-005`), its own page with a study brief, a searchable index, and related guides, cheat sheets and practice.
  - Source of truth: `lib/nclex-topics/master-list.ts` (append-only: IDs come from position). Topics listed in several modules are cross-listed under one canonical ID; see `lib/nclex-topics/index.ts`.
  - Study briefs live in `lib/nclex-topics/briefs/` (keyed by Topic ID) with a review date and status shown on every topic page. Briefs are drafted against the NCSBN test plan and still need independent clinical review.
- **Readiness exams 1–6** (`/exam/nclex-rn/assessments`): six fixed 50-question exams (`lib/seed/content/nclex-readiness-N.ts`, tag `readiness-exam-N`), balanced across the eight client-needs categories and rising in difficulty. Load them with `npm run db:seed`.

## Run it

```bash
npm install
npm run db:push     # create the schema in the database from .env.local
npm run db:seed     # idempotent: courses, questions, lessons, flashcards, plans, demo accounts, topic bank
npm run db:generate-questions  # optional: rebuild the 6,180 topic-wise items (db:seed already runs it)
npm run dev         # builds figures + CSS, then http://localhost:3000
```

Demo accounts (password is `SEED_PASSWORD` in `.env.local`): `student@qrexq.test`, `reviewer@qrexq.test`, `admin@qrexq.test`.

## Where things live

| Area | Location |
|---|---|
| Learner app | `app/(app)/dashboard`, `app/(app)/exam/[slug]/*` |
| Test player and results | `app/test/[id]`, `app/(app)/test/[id]/results` |
| Admin | `app/(app)/admin/*` |
| Learning path (units, progress, next step) | `lib/learning-path.ts` |
| Test creation and analytics | `lib/tests.ts` |
| Course catalogue and seed content | `lib/seed/catalog.ts`, `lib/seed/content/*` |
| Database schema | `lib/db/schema.ts` |

All questions and lessons are original writing for practice purposes.
