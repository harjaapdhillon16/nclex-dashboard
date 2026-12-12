# Database schema

Generated from `lib/db/schema.ts` by `npm run docs:schema` on 2026-12-12. Don't edit by hand.

36 tables in Neon Postgres. Changes to the live database are additive only (new tables, columns and indexes); see [BACKUP.md](BACKUP.md).

## Tables

- [`ai_jobs`](#ai_jobs)
- [`audit_logs`](#audit_logs)
- [`auth_tokens`](#auth_tokens)
- [`bookmarks`](#bookmarks)
- [`case_studies`](#case_studies)
- [`content_versions`](#content_versions)
- [`coupon_redemptions`](#coupon_redemptions)
- [`coupons`](#coupons)
- [`enrollments`](#enrollments)
- [`exam_categories`](#exam_categories)
- [`exam_papers`](#exam_papers)
- [`exams`](#exams)
- [`flashcard_progress`](#flashcard_progress)
- [`flashcards`](#flashcards)
- [`lab_values`](#lab_values)
- [`media_assets`](#media_assets)
- [`media_blobs`](#media_blobs)
- [`medical_images`](#medical_images)
- [`notes`](#notes)
- [`notifications`](#notifications)
- [`payments`](#payments)
- [`plans`](#plans)
- [`question_reports`](#question_reports)
- [`question_reviews`](#question_reviews)
- [`question_versions`](#question_versions)
- [`questions`](#questions)
- [`rate_limits`](#rate_limits)
- [`results`](#results)
- [`settings`](#settings)
- [`study_materials`](#study_materials)
- [`subscriptions`](#subscriptions)
- [`taxonomy`](#taxonomy)
- [`test_answers`](#test_answers)
- [`tests`](#tests)
- [`trash_items`](#trash_items)
- [`users`](#users)

## ai_jobs

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `params` | jsonb | no |  |  |
| `status` | text | no | pending |  |
| `engine` | text | yes |  |  |
| `created_count` | integer | no | 0 |  |
| `duplicate_count` | integer | no | 0 |  |
| `error` | text | yes |  |  |
| `created_by` | uuid | yes |  |  |
| `created_at` | timestamp | no | expression |  |

## audit_logs

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | yes |  |  |
| `action` | text | no |  |  |
| `entity` | text | yes |  |  |
| `entity_id` | text | yes |  |  |
| `meta` | jsonb | yes |  |  |
| `ip` | text | yes |  |  |
| `created_at` | timestamp | no | expression |  |

## auth_tokens

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `token_hash` | text | no |  |  |
| `kind` | text | no |  |  |
| `expires_at` | timestamp | no |  |  |
| `used_at` | timestamp | yes |  |  |
| `created_at` | timestamp | no | expression |  |

Indexes: `auth_tokens_hash_idx`: token_hash

## bookmarks

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `question_id` | integer | no |  | questions.id (on delete cascade) |
| `created_at` | timestamp | no | expression |  |

## case_studies

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `title` | text | no |  |  |
| `summary` | text | no |  |  |
| `category_id` | integer | yes |  |  |
| `subject_id` | integer | yes |  |  |
| `system_id` | integer | yes |  |  |
| `topic_id` | integer | yes |  |  |
| `difficulty` | text | no | moderate |  |
| `patient` | jsonb | no |  |  |
| `sections` | jsonb | no |  |  |
| `status` | text | no | draft |  |
| `created_by` | uuid | yes |  |  |
| `created_at` | timestamp | no | expression |  |
| `updated_at` | timestamp | no | expression |  |

## content_versions

Version history for content other than questions (questions use question_versions).

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `entity` | text | no |  |  |
| `entity_id` | text | no |  |  |
| `version` | integer | no |  |  |
| `snapshot` | jsonb | no |  |  |
| `edited_by` | uuid | yes |  |  |
| `note` | text | yes |  |  |
| `created_at` | timestamp | no | expression |  |

Indexes: `content_versions_entity_idx`: entity, entity_id

## coupon_redemptions

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `coupon_id` | integer | no |  | coupons.id (on delete cascade) |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `payment_id` | integer | yes |  | payments.id (on delete no action) |
| `created_at` | timestamp | no | expression |  |

Indexes: `coupon_redemptions_idx`: coupon_id, user_id

## coupons

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `code` | text | no |  |  |
| `description` | text | yes |  |  |
| `kind` | text | no | percent |  |
| `value` | integer | no |  |  |
| `currency` | text | yes |  |  |
| `starts_at` | timestamp | yes |  |  |
| `ends_at` | timestamp | yes |  |  |
| `max_uses` | integer | yes |  |  |
| `per_user_limit` | integer | no | 1 |  |
| `used_count` | integer | no | 0 |  |
| `first_order_only` | boolean | no | false |  |
| `plan_ids` | integer[] | yes |  |  |
| `exam_ids` | integer[] | yes |  |  |
| `active` | boolean | no | true |  |
| `created_at` | timestamp | no | expression |  |

Indexes: `coupons_code_idx` (unique): code

## enrollments

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `status` | text | no | active |  |
| `target_date` | date | yes |  |  |
| `daily_goal` | integer | no | 40 |  |
| `enrolled_at` | timestamp | no | expression |  |
| `last_active_at` | timestamp | yes |  |  |

Indexes: `enroll_user_exam_idx` (unique): user_id, exam_id

## exam_categories

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `slug` | text | no |  |  |
| `name` | text | no |  |  |
| `description` | text | yes |  |  |
| `icon` | text | yes |  |  |
| `display_order` | integer | no | 0 |  |
| `status` | text | no | active |  |

## exam_papers

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `title` | text | no |  |  |
| `description` | text | yes |  |  |
| `instructions` | text | yes |  |  |
| `selection` | text | no | fixed |  |
| `question_ids` | integer[] | no | expression |  |
| `rules` | jsonb | no | expression |  |
| `mode` | text | no | exam |  |
| `time_limit_min` | integer | yes |  |  |
| `shuffle_questions` | boolean | no | true |  |
| `shuffle_options` | boolean | no | true |  |
| `negative_mark` | real | no | 0 |  |
| `pass_percent` | real | yes |  |  |
| `max_attempts` | integer | yes |  |  |
| `opens_at` | timestamp | yes |  |  |
| `closes_at` | timestamp | yes |  |  |
| `show_results` | text | no | immediately |  |
| `show_rationale` | boolean | no | true |  |
| `access` | text | no | all |  |
| `status` | text | no | draft |  |
| `display_order` | integer | no | 0 |  |
| `created_by` | uuid | yes |  |  |
| `created_at` | timestamp | no | expression |  |
| `updated_at` | timestamp | no | expression |  |

Indexes: `exam_papers_exam_idx`: exam_id, status

## exams

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `category_id` | integer | no |  | exam_categories.id (on delete no action) |
| `slug` | text | no |  |  |
| `name` | text | no |  |  |
| `short_name` | text | no |  |  |
| `description` | text | yes |  |  |
| `status` | text | no | draft |  |
| `question_types` | text[] | no |  |  |
| `scoring` | jsonb | no |  |  |
| `features` | jsonb | no |  |  |
| `axes` | text[] | no |  |  |
| `duration_minutes` | integer | no | 180 |  |
| `mock_question_count` | integer | no | 100 |  |
| `blueprint` | jsonb | yes |  |  |
| `display_order` | integer | no | 0 |  |
| `created_at` | timestamp | no | expression |  |
| `updated_at` | timestamp | no | expression |  |

## flashcard_progress

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `flashcard_id` | integer | no |  | flashcards.id (on delete cascade) |
| `box` | integer | no | 0 |  |
| `due_at` | timestamp | no | expression |  |
| `updated_at` | timestamp | no | expression |  |

## flashcards

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `topic_id` | integer | yes |  |  |
| `front` | text | no |  |  |
| `back` | text | no |  |  |
| `status` | text | no | published |  |
| `created_at` | timestamp | no | expression |  |

## lab_values

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `grp` | text | no |  |  |
| `name` | text | no |  |  |
| `range` | text | no |  |  |
| `unit` | text | no |  |  |
| `note` | text | yes |  |  |

## media_assets

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `key` | text | no |  |  |
| `url` | text | no |  |  |
| `storage` | text | no |  |  |
| `kind` | text | no |  |  |
| `filename` | text | no |  |  |
| `mime` | text | no |  |  |
| `size` | integer | no |  |  |
| `width` | integer | yes |  |  |
| `height` | integer | yes |  |  |
| `folder` | text | no | general |  |
| `alt` | text | yes |  |  |
| `tags` | text[] | no | expression |  |
| `status` | text | no | active |  |
| `uploaded_by` | uuid | yes |  |  |
| `created_at` | timestamp | no | expression |  |

Indexes: `media_assets_key_idx` (unique): key; `media_assets_folder_idx`: folder, created_at

## media_blobs

Fallback file storage (base64) used until an R2 bucket is bound as MEDIA.

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `key` (PK) | text | no |  |  |
| `data` | text | no |  |  |
| `created_at` | timestamp | no | expression |  |

## medical_images

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `figure_key` | text | yes |  |  |
| `image_url` | text | yes |  |  |
| `category` | text | no |  |  |
| `title` | text | no |  |  |
| `summary` | text | yes |  |  |
| `body` | text | yes |  |  |
| `alt_text` | text | yes |  |  |
| `credit` | text | yes |  |  |
| `tags` | text[] | no | expression |  |
| `status` | text | no | published |  |
| `display_order` | integer | no | 0 |  |
| `created_at` | timestamp | no | expression |  |

Indexes: `medical_images_exam_key_idx` (unique): exam_id, figure_key; `medical_images_exam_idx`: exam_id, category

## notes

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `question_id` | integer | no |  | questions.id (on delete cascade) |
| `body` | text | no |  |  |
| `updated_at` | timestamp | no | expression |  |

## notifications

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `kind` | text | no |  |  |
| `title` | text | no |  |  |
| `body` | text | yes |  |  |
| `href` | text | yes |  |  |
| `read_at` | timestamp | yes |  |  |
| `created_at` | timestamp | no | expression |  |

Indexes: `notif_user_idx`: user_id

## payments

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | no |  | users.id (on delete restrict) |
| `plan_id` | integer | yes |  | plans.id (on delete no action) |
| `coupon_id` | integer | yes |  | coupons.id (on delete no action) |
| `provider` | text | no | razorpay |  |
| `order_id` | text | yes |  |  |
| `payment_id` | text | yes |  |  |
| `status` | text | no | created |  |
| `currency` | text | no |  |  |
| `amount_cents` | integer | no |  |  |
| `discount_cents` | integer | no | 0 |  |
| `tax_cents` | integer | no | 0 |  |
| `total_cents` | integer | no |  |  |
| `refunded_cents` | integer | no | 0 |  |
| `invoice_no` | text | yes |  |  |
| `billing_name` | text | yes |  |  |
| `billing_gstin` | text | yes |  |  |
| `billing_state` | text | yes |  |  |
| `method` | text | yes |  |  |
| `error_reason` | text | yes |  |  |
| `meta` | jsonb | yes |  |  |
| `created_at` | timestamp | no | expression |  |
| `paid_at` | timestamp | yes |  |  |

Indexes: `payments_order_idx` (unique): order_id; `payments_user_idx`: user_id; `payments_status_idx`: status, created_at

## plans

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `slug` | text | no |  |  |
| `name` | text | no |  |  |
| `kind` | text | no |  |  |
| `description` | text | yes |  |  |
| `price_cents` | integer | no | 0 |  |
| `currency` | text | no | USD |  |
| `interval` | text | no | month |  |
| `exam_ids` | integer[] | yes |  |  |
| `limits` | jsonb | yes |  |  |
| `active` | boolean | no | true |  |
| `display_order` | integer | no | 0 |  |
| `discount_price_cents` | integer | yes |  |  |
| `validity_days` | integer | yes |  |  |

## question_reports

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `question_id` | integer | no |  | questions.id (on delete cascade) |
| `reason` | text | no |  |  |
| `body` | text | yes |  |  |
| `status` | text | no | open |  |
| `created_at` | timestamp | no | expression |  |

## question_reviews

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `question_id` | integer | no |  | questions.id (on delete cascade) |
| `reviewer_id` | uuid | yes |  | users.id (on delete no action) |
| `from_status` | text | yes |  |  |
| `to_status` | text | no |  |  |
| `decision` | text | no |  |  |
| `comments` | text | yes |  |  |
| `clinical_validation` | boolean | yes |  |  |
| `editorial_validation` | boolean | yes |  |  |
| `created_at` | timestamp | no | expression |  |

## question_versions

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `question_id` | integer | no |  | questions.id (on delete cascade) |
| `version` | integer | no |  |  |
| `snapshot` | jsonb | no |  |  |
| `edited_by` | uuid | yes |  |  |
| `note` | text | yes |  |  |
| `created_at` | timestamp | no | expression |  |

Indexes: `question_versions_q_v_idx`: question_id, version

## questions

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `code` | text | no |  |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `category_id` | integer | yes |  |  |
| `subject_id` | integer | yes |  |  |
| `system_id` | integer | yes |  |  |
| `topic_id` | integer | yes |  |  |
| `subtopic_id` | integer | yes |  |  |
| `case_study_id` | integer | yes |  | case_studies.id (on delete cascade) |
| `case_step` | integer | yes |  |  |
| `ncjmm_step` | text | yes |  |  |
| `type` | text | no |  |  |
| `difficulty` | text | no | moderate |  |
| `stem` | text | no |  |  |
| `scenario` | text | yes |  |  |
| `patient` | jsonb | yes |  |  |
| `exhibit` | jsonb | yes |  |  |
| `content` | jsonb | no |  |  |
| `answer` | jsonb | no |  |  |
| `rationale` | text | no |  |  |
| `option_explanations` | jsonb | yes |  |  |
| `extras` | jsonb | yes |  |  |
| `clinical_concept` | text | yes |  |  |
| `clinical_setting` | text | yes |  |  |
| `tags` | text[] | no | expression |  |
| `references` | text | yes |  |  |
| `image_url` | text | yes |  |  |
| `image_urls` | text[] | no | expression |  |
| `status` | text | no | draft |  |
| `source` | text | no | manual |  |
| `content_hash` | text | yes |  |  |
| `version` | integer | no | 1 |  |
| `created_by` | uuid | yes |  |  |
| `reviewed_by` | uuid | yes |  |  |
| `approved_at` | timestamp | yes |  |  |
| `publish_at` | timestamp | yes |  |  |
| `created_at` | timestamp | no | expression |  |
| `updated_at` | timestamp | no | expression |  |

Indexes: `questions_exam_status_idx`: exam_id, status; `questions_topic_idx`: topic_id; `questions_case_idx`: case_study_id; `questions_hash_idx`: content_hash

## rate_limits

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `key` (PK) | text | no |  |  |
| `count` | integer | no | 0 |  |
| `window_start` | timestamp | no | expression |  |

## results

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `test_id` | integer | no |  | tests.id (on delete cascade) |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `total` | integer | no |  |  |
| `correct` | integer | no |  |  |
| `incorrect` | integer | no |  |  |
| `unanswered` | integer | no |  |  |
| `percent` | real | no |  |  |
| `points_earned` | real | no | 0 |  |
| `points_possible` | real | no | 0 |  |
| `total_time_sec` | integer | no |  |  |
| `avg_time_sec` | real | no |  |  |
| `breakdown` | jsonb | no |  |  |
| `estimate` | jsonb | yes |  |  |
| `recommendations` | jsonb | yes |  |  |
| `net_percent` | real | yes |  |  |
| `passed` | boolean | yes |  |  |
| `completed_at` | timestamp | no | expression |  |

Indexes: `results_user_exam_idx`: user_id, exam_id

## settings

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `key` (PK) | text | no |  |  |
| `value` | jsonb | no |  |  |
| `updated_at` | timestamp | no | expression |  |

## study_materials

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `topic_id` | integer | yes |  |  |
| `kind` | text | no |  |  |
| `title` | text | no |  |  |
| `summary` | text | yes |  |  |
| `body` | text | yes |  |  |
| `url` | text | yes |  |  |
| `duration_minutes` | integer | yes |  |  |
| `meta` | jsonb | yes |  |  |
| `status` | text | no | published |  |
| `created_by` | uuid | yes |  |  |
| `created_at` | timestamp | no | expression |  |

## subscriptions

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `plan_id` | integer | no |  | plans.id (on delete no action) |
| `status` | text | no | active |  |
| `source` | text | no | manual |  |
| `started_at` | timestamp | no | expression |  |
| `ends_at` | timestamp | yes |  |  |
| `payment_id` | integer | yes |  |  |
| `note` | text | yes |  |  |

## taxonomy

Generic taxonomy: categories, subjects, sections, systems, topics, subtopics — per exam.

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `parent_id` | integer | yes |  |  |
| `kind` | text | no |  |  |
| `name` | text | no |  |  |
| `description` | text | yes |  |  |
| `weight` | real | yes |  |  |
| `display_order` | integer | no | 0 |  |
| `status` | text | no | active |  |

Indexes: `taxonomy_exam_idx`: exam_id, kind; `taxonomy_parent_idx`: parent_id

## test_answers

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `test_id` | integer | no |  | tests.id (on delete cascade) |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `question_id` | integer | no |  | questions.id (on delete cascade) |
| `position` | integer | no |  |  |
| `response` | jsonb | yes |  |  |
| `submitted` | boolean | no | false |  |
| `is_correct` | boolean | yes |  |  |
| `score` | real | yes |  |  |
| `max_score` | real | yes |  |  |
| `time_spent_sec` | integer | no | 0 |  |
| `marked` | boolean | no | false |  |
| `feedback` | jsonb | yes |  |  |
| `answered_at` | timestamp | yes |  |  |
| `question_version` | integer | yes |  |  |

Indexes: `answers_test_q_idx` (unique): test_id, question_id; `answers_user_q_idx`: user_id, question_id; `answers_answered_at_idx`: answered_at

## tests

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `user_id` | uuid | no |  | users.id (on delete cascade) |
| `exam_id` | integer | no |  | exams.id (on delete cascade) |
| `name` | text | no |  |  |
| `kind` | text | no |  |  |
| `mode` | text | no |  |  |
| `config` | jsonb | no |  |  |
| `question_ids` | integer[] | no |  |  |
| `time_limit_sec` | integer | yes |  |  |
| `elapsed_sec` | integer | no | 0 |  |
| `current_index` | integer | no | 0 |  |
| `adaptive` | jsonb | yes |  |  |
| `status` | text | no | in_progress |  |
| `started_at` | timestamp | no | expression |  |
| `completed_at` | timestamp | yes |  |  |

Indexes: `tests_user_exam_idx`: user_id, exam_id

## trash_items

Recycle bin: deleted items keep their row (status "trashed") or, for hard-deleted kinds, a full snapshot.

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | serial | no | auto |  |
| `entity` | text | no |  |  |
| `entity_id` | text | no |  |  |
| `label` | text | no |  |  |
| `prev_status` | text | yes |  |  |
| `snapshot` | jsonb | yes |  |  |
| `deleted_by` | uuid | yes |  |  |
| `deleted_at` | timestamp | no | expression |  |

Indexes: `trash_entity_idx`: entity, entity_id

## users

| Column | Type | Null | Default | References |
|---|---|---|---|---|
| `id` (PK) | uuid | no | expression |  |
| `name` | text | no |  |  |
| `email` | text | no |  |  |
| `password_hash` | text | no |  |  |
| `role` | text | no | student |  |
| `photo_url` | text | yes |  |  |
| `target_exam_date` | date | yes |  |  |
| `study_level` | text | yes |  |  |
| `daily_goal` | integer | no | 50 |  |
| `preferred_subjects` | text[] | yes |  |  |
| `email_verified_at` | timestamp | yes |  |  |
| `status` | text | no | active |  |
| `subscription_status` | text | no | free |  |
| `trial_ends_at` | timestamp | yes |  |  |
| `created_at` | timestamp | no | expression |  |
| `last_login_at` | timestamp | yes |  |  |

Indexes: `users_email_idx` (unique): email
