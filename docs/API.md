# HTTP API

Most of the app talks to the server through **Next.js server actions** (form posts handled by functions in `app/**/actions.ts`), not public endpoints. Those are internal: their URLs change on every build and they are not meant to be called by other systems. This file lists the stable HTTP endpoints.

**Authentication.** Every endpoint except the Razorpay webhook and media files needs the session cookie `qrexq_session`, which is set when you sign in at `/login`. There are no API keys or tokens for third parties. Admin endpoints additionally check the caller's role permissions (module and action are given below); Super Admin passes every check.

**Errors.** JSON endpoints answer `{ "error": "message" }` with 400 (bad input), 401 (not signed in or not allowed), 403 (signed in but missing the permission), 429 (rate limit) or 500.

---

## Student endpoints

### `POST /api/tests/{testId}/answer`
Saves progress on one question of the signed-in student's own test, and optionally submits it for marking.

Request body (JSON), all fields optional except `questionId`:

| Field | Type | Meaning |
|---|---|---|
| `questionId` | number | Question in this test. |
| `response` | object or null | The answer; `null` clears it. One of: `{ "kind": "single", "value": "c" }`, `{ "kind": "multi", "values": ["a","c"] }`, `{ "kind": "order", "order": ["b","a","c"] }`, `{ "kind": "matrix", "map": { "r1": "c2" } }`, `{ "kind": "bowtie", "condition": "c1", "actions": [...], "parameters": [...] }`, `{ "kind": "cloze", "blanks": { "b1": "x" } }`, `{ "kind": "numeric", "value": "125" }`, `{ "kind": "text", "text": "…" }`, `{ "kind": "points", "points": [{ "x": 55, "y": 60, "region": "r1" }] }`. See `QuestionResponse` in `lib/questions/types.ts`. |
| `timeSpentSec` | number | Time on this question (capped at 3 h). |
| `marked` | boolean | Flag for review. |
| `submit` | boolean | Mark it now. In tutor mode the answer is then locked and the rationale returned. |
| `currentIndex` | number | Where the student is in the test, for resuming. |
| `elapsedSec` | number | Total test time. |

Response: `{ reveal, appended, nextPosition, finished, caseUpdate }`. When `finished` is true (an adaptive test reached its stopping rule) the test has already been closed and scored. `reveal` (tutor mode only) holds correctness, the answer key and rationale; it is `null` when the exam holds back results. `appended` is the next question in an adaptive (CAT) test; `caseUpdate` carries newly revealed case-study tabs.

Fails with 400 if the test isn't the caller's, isn't in progress, or the question isn't in it.

### `PUT /api/tests/{testId}/answer`
Finishes the test and records the result. Body: `{ "elapsedSec"?: number }`. Response: `{ "ok": true, "testId": n }`. For exams from the exam builder, the result includes negative marking and pass/fail.

### `POST /api/tests/tools`
Per-question tools for the signed-in student. Body is one of:
- `{ "action": "bookmark", "questionId": n }` → `{ "bookmarked": boolean }` (toggles)
- `{ "action": "note", "questionId": n, "body": "text" }` → `{ "note": "text" }` (empty text deletes the note)
- `{ "action": "report", "questionId": n, "reason": "…", "body"?: "…" }` → `{ "reported": true }` (sends the question to the admin review queue)

### `POST /api/assistant`
The study assistant chat. Body: `{ "examName"?: string, "messages": [{ "role": "user"|"assistant", "content": string }] }`. Response: `{ "reply": string, "engine": string }`. Rate-limited per user (429). Without `ANTHROPIC_API_KEY` it answers from a built-in offline tutor.

### `GET /api/media/{folder}/{yyyy-mm}/{file}`
Serves an uploaded file (images, PDFs, audio, video). Public, so links work in questions and lessons; file names are random UUIDs. Supports `Range` requests for video. SVGs are served with a sandboxing Content-Security-Policy. 404 if the file doesn't exist.

---

## Admin endpoints

### `POST /api/admin/upload` (media · add)
Uploads one file to the media library. `multipart/form-data` with `file` and optional `folder` (default `general`), `alt`, `width`, `height`. Response: `{ id, url, kind, filename }`. Limit 4 MB while R2 is not connected (video needs R2).

### `POST /api/admin/import` (import · add)
Bulk-imports questions as drafts. `multipart/form-data`:

| Field | Meaning |
|---|---|
| `examSlug` | Course, e.g. `nclex-rn`. |
| `file` | `.xlsx` (sheet "Questions", else the first sheet), `.csv` or `.json`. Up to 2,000 rows. |
| `rawJson` | Instead of a file: a JSON array of questions. |
| `dryRun` | `on` / `true` to check only: nothing is saved. |

Columns are described in the template (below) and in [ADMIN-GUIDE.md](ADMIN-GUIDE.md#bulk-import). Rows with `example = yes` are skipped. Response: `{ totalRows, created, duplicates, invalid: [{ index, reason }], dryRun?, types? }`. With `dryRun`, `created` means "would be created".

### `GET /api/admin/import/template` (import · view)
Downloads an import template. Query: `type` = `all` or one format code (`mcq`, `sata`, `multiple_response`, `true_false`, `numeric`, `ordered`, `matrix`, `cloze`, `bowtie`, `hotspot`, `drag_drop`); `format` = `xlsx` (default), `csv` or `json`; `exam` = course slug (Excel only: adds a "Valid names" sheet with that course's units, subjects, systems and topics).

### `GET /api/admin/export` (import · view)
Exports data. Query: `entity` = `questions`, `approved` (published only), `cases`, `results` or `template`; `format` = `csv`, `xlsx` or `json`.

### `GET /admin/finance/export` (finance · view)
CSV of payments for the filters shown on the Finance page (same query string).

### `GET /admin/papers/{paperId}/export` (exams · view)
CSV for one exam from the exam builder. Default: one row per attempt (score after negative marking, raw score, passed, right/wrong/blank, time). `?report=items`: one row per question (share correct, discrimination, skipped, average time).

### `GET /admin/analytics/export` (dashboard · view)
CSV of every question flagged by item analysis over the last 90 days (20+ answers).

---

## Webhooks

### `POST /api/razorpay/webhook`
Called by Razorpay. Verified with the `X-Razorpay-Signature` header and `RAZORPAY_WEBHOOK_SECRET`; anything unsigned gets 400. Handles `payment.captured` / `order.paid` (grants the plan and issues the invoice, safely repeatable), `payment.failed` and `refund.processed`. Configure it in the Razorpay dashboard with URL `https://<your-domain>/api/razorpay/webhook` and those events.
