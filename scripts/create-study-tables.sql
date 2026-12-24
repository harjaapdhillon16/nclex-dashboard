-- Additive only: creates the syllabus, study-note, schedule and study-group tables. Safe to run twice.
CREATE TABLE IF NOT EXISTS study_notes (id serial PRIMARY KEY, content_hash text NOT NULL CONSTRAINT study_notes_content_hash_unique UNIQUE, title text NOT NULL, html text NOT NULL, read_minutes integer, source_verified boolean NOT NULL DEFAULT true, status text NOT NULL DEFAULT 'draft', created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS study_notes_status_idx ON study_notes (status);
CREATE TABLE IF NOT EXISTS syllabus_topics (id serial PRIMARY KEY, exam_id integer NOT NULL REFERENCES exams(id) ON DELETE CASCADE, subject text NOT NULL, subject_order integer NOT NULL DEFAULT 0, name text NOT NULL, topic_order integer NOT NULL DEFAULT 0, note_id integer REFERENCES study_notes(id) ON DELETE SET NULL);
CREATE UNIQUE INDEX IF NOT EXISTS syllabus_exam_subject_name_idx ON syllabus_topics (exam_id, subject, name);
CREATE INDEX IF NOT EXISTS syllabus_order_idx ON syllabus_topics (exam_id, subject_order, topic_order);
CREATE INDEX IF NOT EXISTS syllabus_note_idx ON syllabus_topics (note_id);
CREATE TABLE IF NOT EXISTS syllabus_progress (user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE, topic_id integer NOT NULL REFERENCES syllabus_topics(id) ON DELETE CASCADE, studied_at timestamp NOT NULL DEFAULT now(), PRIMARY KEY (user_id, topic_id));
CREATE TABLE IF NOT EXISTS schedule_checks (user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE, exam_id integer NOT NULL REFERENCES exams(id) ON DELETE CASCADE, day date NOT NULL, created_at timestamp NOT NULL DEFAULT now(), PRIMARY KEY (user_id, exam_id, day));
CREATE TABLE IF NOT EXISTS study_group_members (exam_id integer NOT NULL REFERENCES exams(id) ON DELETE CASCADE, user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE, joined_at timestamp NOT NULL DEFAULT now(), PRIMARY KEY (exam_id, user_id));
CREATE TABLE IF NOT EXISTS study_group_posts (id serial PRIMARY KEY, exam_id integer NOT NULL REFERENCES exams(id) ON DELETE CASCADE, user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE, body text NOT NULL, created_at timestamp NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS study_group_posts_exam_idx ON study_group_posts (exam_id, created_at);
