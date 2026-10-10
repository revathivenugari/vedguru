-- =============================================================================
-- VedGuru — Seed Data
-- Migration: 004_seed_data.sql
-- Run AFTER 003_rls_policies.sql
-- All UUIDs are valid v4 format (8-4-4-4-12 hex)
-- =============================================================================

-- UUID reference map:
--   GURU  auth user  : e2a908f3-363b-41d5-9bd8-ab3d4b395298
--   SHISHYA auth user: c65d003e-1f22-47b6-af8a-f4e796de1ee5
--   guru_profiles.id : a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5
--   shishya_profiles : b2c3d4e5-f6a7-4b8c-9d0e-f1a2b3c4d5e6
--   course 1 id      : c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7
--   course 2 id      : d4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8
--   course 3 id      : e5f6a7b8-c9d0-4e1f-2a3b-c4d5e6f7a8b9
--   enrollment id    : f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0


-- =============================================================================
-- STEP 1 — ARTICLES
-- =============================================================================

insert into public.articles (id, emoji, tag, tag_color, tag_bg, title, excerpt, read_time, published_at, content)
values
(
  'a0000001-0000-4000-a000-000000000001',
  '🌅', 'Practice Guide', '#F97316', '#FFF7ED',
  'Why Sandhyavandanam Should Be Done at Sunrise — The Science & Tradition',
  'Ancient Vedic texts prescribe Sandhyavandanam at three specific times of day. Modern science is beginning to explain why these moments are uniquely significant.',
  '5 min read', '2026-08-20 00:00:00+00',
  'The three sandhya times — sunrise (pratah), noon (madhyahna), and sunset (sayam) — are not arbitrary. They correspond to exact astronomical junctions called sandhya kalas, moments when the sun transitions between states. At sunrise and sunset, the atmosphere undergoes rapid electromagnetic changes. Studies in chronobiology show that cortisol levels are lowest exactly at sunrise — making the mind naturally still and focused. The Taittiriya Aranyaka states: "One should perform Sandhyavandanam at the junction of day and night."'
),
(
  'a0000001-0000-4000-a000-000000000002',
  '🔤', 'Sanskrit', '#9B1C1C', '#FEF2F2',
  'Understanding Svaras: The Tonal Accents That Give Vedic Chanting Its Power',
  'The three svaras — udatta, anudatta, and svarita — are not just musical notation. They carry precise phonetic and spiritual meaning passed down for millennia.',
  '7 min read', '2026-08-15 00:00:00+00',
  'The three svaras: Udatta — high tone, raised pitch. Anudatta — low tone, the base. Svarita — falling tone, creates the wave quality of Vedic chanting. The Vedic oral tradition was preserved for thousands of years without writing. The svaras were the preservation mechanism. The Panini Shiksha states: A mantra recited without svaras is like a body without a soul.'
),
(
  'a0000001-0000-4000-a000-000000000003',
  '🏡', 'Daily Life', '#B45309', '#FFFBEB',
  'How to Set Up a Simple Home Puja Corner — A Beginner''s Guide',
  'You don''t need a large space or expensive items. Here''s a practical, traditional guide to creating a sacred corner in any modern home.',
  '4 min read', '2026-08-10 00:00:00+00',
  'A puja space requires only: a clean elevated surface, an idol of your ishta devata, a lamp, and fresh flowers or tulsi. The corner should face east or north. A puja corner maintained daily — even just lighting a diya for 5 minutes — carries more spiritual energy than an elaborate setup used only on festival days.'
),
(
  'a0000001-0000-4000-a000-000000000004',
  '📿', 'Mantra', '#1D4ED8', '#EFF6FF',
  'The Meaning of the Gayatri Mantra — Word by Word',
  'Most practitioners recite the Gayatri without fully understanding its meaning. Here is a complete word-by-word Sanskrit breakdown.',
  '6 min read', '2026-08-05 00:00:00+00',
  'Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat. Om = primordial sound. Bhur/Bhuvah/Svah = three planes of existence. Tat Savituh = that solar deity. Varenyam = worthy of worship. Bhargah Devasya = divine radiance. Dhimahi = we meditate. Prachodayat = may it inspire our intellect. Full meaning: We meditate upon the radiant divine light of Savita. May that light inspire and direct our intelligence.'
)
on conflict (id) do nothing;


-- =============================================================================
-- STEP 2 — PROFILES FOR TEST USERS
-- =============================================================================

insert into public.profiles (id, email, role, full_name, onboarding_complete)
values
  (
    'e2a908f3-363b-41d5-9bd8-ab3d4b395298',
    'guru@vedguru.test', 'guru', 'Pandit Venkatesh Rao', true
  ),
  (
    'c65d003e-1f22-47b6-af8a-f4e796de1ee5',
    'shishya@vedguru.test', 'shishya', 'Arjun Sharma', true
  )
on conflict (id) do nothing;


-- =============================================================================
-- STEP 3 — GURU EXTENDED PROFILE
-- =============================================================================

insert into public.guru_profiles (
  id, user_id, display_name, location, bio,
  lineage, credentials, years_experience, hourly_rate,
  languages, specializations, available_days, time_slots,
  is_verified, is_active
)
values (
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'e2a908f3-363b-41d5-9bd8-ab3d4b395298',
  'Pandit Venkatesh Rao',
  'Tirupati, Andhra Pradesh',
  'A Smarta Brahmin with over 18 years of teaching experience. Trained at the Veda Patasala, Tirupati. Specialises in Sandhyavandanam, Vedic chanting, and Gayatri Mantra with correct svaras.',
  'Smarta, Apastamba Sutra',
  'Completed Veda Patasala at Tirupati (1998-2006). Recognised by the TTD Vedic Education Board.',
  18, 500.00,
  ARRAY['Tamil', 'Telugu', 'Sanskrit'],
  ARRAY['Sandhyavandanam', 'Gayatri Mantra', 'Vedic Chanting', 'Daily Rituals', 'Rudram / Chamakam'],
  ARRAY['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ARRAY['05:00-07:00', '07:00-09:00', '18:00-20:00'],
  true, true
)
on conflict (id) do nothing;


-- =============================================================================
-- STEP 4 — SHISHYA EXTENDED PROFILE
-- =============================================================================

insert into public.shishya_profiles (
  id, user_id, display_name, age, location,
  language_preference, learning_goals, skill_level, guru_preference
)
values (
  'b2c3d4e5-f6a7-4b8c-9d0e-f1a2b3c4d5e6',
  'c65d003e-1f22-47b6-af8a-f4e796de1ee5',
  'Arjun Sharma', 28, 'Bengaluru, Karnataka', 'Tamil',
  ARRAY['sandhyavandanam', 'mantras', 'daily_rituals'],
  'beginner', 'senior'
)
on conflict (id) do nothing;


-- =============================================================================
-- STEP 5 — COURSES
-- =============================================================================

insert into public.courses (
  id, guru_id, title, description, level, language,
  max_students, price_per_session, total_sessions, status, emoji
)
values
(
  'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'Sandhyavandanam Basics',
  'A structured 12-session course covering the complete Sandhyavandanam ritual — morning, afternoon, and evening — with correct pronunciation, mudras, and meaning.',
  'beginner', 'Tamil', 5, 400.00, 12, 'active', '🌅'
),
(
  'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'Gayatri Mantra Mastery',
  'Deep-dive into the Gayatri Mantra — correct Vedic pronunciation with svaras, meaning of each word, and integration into daily practice.',
  'beginner', 'Tamil', 8, 350.00, 8, 'active', '🌟'
),
(
  'e5f6a7b8-c9d0-4e1f-2a3b-c4d5e6f7a8b9',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'Daily Home Puja',
  'Learn to set up and conduct proper daily home puja — deities, samagri, mantras, and the correct sequence of offerings.',
  'beginner', 'Telugu', 6, 450.00, 10, 'draft', '🪔'
)
on conflict (id) do nothing;


-- =============================================================================
-- STEP 6 — LESSONS
-- =============================================================================

-- Course 1 lessons (Sandhyavandanam Basics — 12 lessons)
insert into public.lessons (id, course_id, number, title, description, duration, type)
values
('10000001-0000-4000-a000-000000000001', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  1, 'Introduction to Sandhyavandanam',  'History, significance and overview of the three-time ritual',            45, 'lecture'),
('10000001-0000-4000-a000-000000000002', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  2, 'Achamanam — Ritual Sipping',        'Correct method, mantras and meaning of Achamanam',                       45, 'practice'),
('10000001-0000-4000-a000-000000000003', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  3, 'Marjanam & Pranayamam',             'Sprinkling water and breath control with Gayatri',                        50, 'practice'),
('10000001-0000-4000-a000-000000000004', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  4, 'Arghya Pradanam — Morning',         'Offering water to the sun at sunrise with proper stance',                 60, 'practice'),
('10000001-0000-4000-a000-000000000005', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  5, 'Gayatri Japa — Part 1',             'Correct svara (tonal accent) for Gayatri Mantra',                         60, 'practice'),
('10000001-0000-4000-a000-000000000006', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  6, 'Gayatri Japa — Part 2 & Count',     '108 repetitions, mala usage and concentration techniques',                60, 'practice'),
('10000001-0000-4000-a000-000000000007', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  7, 'Madhyahnika Sandhya',               'The midday ritual — differences and special mantras',                     50, 'lecture'),
('10000001-0000-4000-a000-000000000008', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  8, 'Sayam Sandhya',                     'Evening ritual, Pradosham timing and significance',                       50, 'practice'),
('10000001-0000-4000-a000-000000000009', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',  9, 'Common Mistakes & Corrections',     'Review of errors, pronunciation refinement',                              45, 'qa'),
('10000001-0000-4000-a000-000000000010', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7', 10, 'Meaning Deep Dive',                 'Sanskrit meaning of each mantra — why we say what we say',                60, 'lecture'),
('10000001-0000-4000-a000-000000000011', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7', 11, 'Full Run-Through Practice',         'Complete Sandhyavandanam from start to finish without prompts',            60, 'practice'),
('10000001-0000-4000-a000-000000000012', 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7', 12, 'Assessment & Certification',        'Final assessment, Q&A and completion certificate',                        45, 'assessment')
on conflict (id) do nothing;

-- Course 2 lessons (Gayatri Mantra Mastery — 8 lessons)
insert into public.lessons (id, course_id, number, title, description, duration, type)
values
('20000002-0000-4000-a000-000000000001', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 1, 'What is the Gayatri Mantra?',   'Origin, Vedic context, and who can chant it',             45, 'lecture'),
('20000002-0000-4000-a000-000000000002', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 2, 'Devanagari Script Reading',     'Reading the mantra character by character',               50, 'practice'),
('20000002-0000-4000-a000-000000000003', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 3, 'Udatta, Anudatta & Svarita',    'The three tonal accents — how to produce them correctly',  60, 'practice'),
('20000002-0000-4000-a000-000000000004', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 4, 'Word-by-Word Meaning',          'Complete Sanskrit breakdown of all 24 syllables',         60, 'lecture'),
('20000002-0000-4000-a000-000000000005', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 5, 'Japa Practice — Slow Speed',    'Repetition at slow pace with corrections',                60, 'practice'),
('20000002-0000-4000-a000-000000000006', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 6, 'Japa Practice — Normal Speed',  'Building fluency and muscle memory',                      60, 'practice'),
('20000002-0000-4000-a000-000000000007', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 7, 'Vyahritis & Pranava',           'Om, Bhur Bhuva Svah — correct pronunciation',             45, 'practice'),
('20000002-0000-4000-a000-000000000008', 'd4e5f6a7-b8c9-4d0e-1f2a-b3c4d5e6f7a8', 8, 'Final Assessment',              'Solo recitation, feedback and completion',                45, 'assessment')
on conflict (id) do nothing;

-- Course 3 lessons (Daily Home Puja — 2 starter lessons)
insert into public.lessons (id, course_id, number, title, description, duration, type)
values
('30000003-0000-4000-a000-000000000001', 'e5f6a7b8-c9d0-4e1f-2a3b-c4d5e6f7a8b9', 1, 'Setting Up the Puja Space',       'What you need, idol placement, cleanliness rules',                  45, 'lecture'),
('30000003-0000-4000-a000-000000000002', 'e5f6a7b8-c9d0-4e1f-2a3b-c4d5e6f7a8b9', 2, 'Panchamahayagna Introduction',    'The five daily sacrifices every householder must perform',           50, 'lecture')
on conflict (id) do nothing;


-- =============================================================================
-- STEP 7 — ENROLLMENT
-- =============================================================================

insert into public.enrollments (id, shishya_id, course_id, sessions_completed, joined_at)
values (
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  'b2c3d4e5-f6a7-4b8c-9d0e-f1a2b3c4d5e6',
  'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7',
  5,
  '2026-08-01 00:00:00+00'
)
on conflict (id) do nothing;

-- Manually sync enrolled_count (trigger won't fire for seed inserts)
update public.courses
set enrolled_count = 1
where id = 'c3d4e5f6-a7b8-4c9d-0e1f-a2b3c4d5e6f7';


-- =============================================================================
-- STEP 8 — SESSIONS
-- =============================================================================

insert into public.sessions (id, enrollment_id, lesson_id, scheduled_at, completed_at, status)
values
(
  'aa000001-0000-4000-a000-000000000001',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000001',
  '2026-08-03 06:30:00+00', '2026-08-03 07:15:00+00', 'completed'
),
(
  'aa000001-0000-4000-a000-000000000002',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000002',
  '2026-08-06 06:30:00+00', '2026-08-06 07:15:00+00', 'completed'
),
(
  'aa000001-0000-4000-a000-000000000003',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000003',
  '2026-08-10 06:30:00+00', '2026-08-10 07:20:00+00', 'completed'
),
(
  'aa000001-0000-4000-a000-000000000004',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000004',
  '2026-08-14 06:30:00+00', '2026-08-14 07:30:00+00', 'completed'
),
(
  'aa000001-0000-4000-a000-000000000005',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000005',
  '2026-08-18 06:30:00+00', '2026-08-18 07:30:00+00', 'completed'
),
(
  'aa000001-0000-4000-a000-000000000006',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000006',
  '2026-09-13 06:30:00+00', null, 'scheduled'
)
on conflict (id) do nothing;


-- =============================================================================
-- STEP 9 — SESSION NOTES
-- =============================================================================

insert into public.session_notes (id, session_id, enrollment_id, lesson_id, guru_id, content, highlights, homework)
values
(
  'bb000001-0000-4000-a000-000000000001',
  'aa000001-0000-4000-a000-000000000001',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000001',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'Arjun showed great enthusiasm in today''s introductory session. We covered the origin of Sandhyavandanam from the Taittiriya Aranyaka and its connection to the Brahma Yagna. He understood the significance of the three sandhyas and why each is performed at different times.',
  ARRAY['Understands the purpose of all 3 sandhyas (pratah, madhyahna, sayam)', 'Good grasp of the Vedic calendar concept (muhurta)', 'Asks thoughtful questions about Sanskrit meanings'],
  'Watch the sunrise tomorrow without any distractions. Observe the transition from darkness to light. Write 3 lines about what you felt.'
),
(
  'bb000001-0000-4000-a000-000000000002',
  'aa000001-0000-4000-a000-000000000002',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000002',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'Today we practiced Achamanam with water. Arjun initially struggled with the correct finger positioning for the three sips, but improved significantly by the end of the session.',
  ARRAY['Brahma Thirtha hand position now correct', 'Mantra recitation for all 3 sips memorised', 'Needs to work on speed — currently too slow between sips'],
  'Practice Achamanam 3 times every morning before breakfast for the next 3 days. Focus on smooth, continuous flow.'
),
(
  'bb000001-0000-4000-a000-000000000003',
  'aa000001-0000-4000-a000-000000000003',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000003',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'Excellent session today. Arjun''s Pranayamam breath control has improved. His ability to coordinate breath, mantra and mudra simultaneously is developing well.',
  ARRAY['Pranayamam sequence correct — good breath control', 'Marjanam mantra memorised fully', 'Coordination between mudra and mantra improving'],
  'Recite the full Pranayamam mantra 10 times daily focusing on correct pronunciation. Record yourself once and listen back.'
),
(
  'bb000001-0000-4000-a000-000000000004',
  'aa000001-0000-4000-a000-000000000004',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000004',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'We practiced the Arghya offering today. Arjun understood the astronomical significance of facing east and offering water at sunrise. We also discussed why copper vessels are traditionally used.',
  ARRAY['Understands the solar symbolism of Arghya', 'Hand position for water offering correct', 'Mantra recitation during offering is smooth'],
  'Wake up before sunrise and offer water facing east. Even a small cup at the window is fine. Send me a message after you do it.'
),
(
  'bb000001-0000-4000-a000-000000000005',
  'aa000001-0000-4000-a000-000000000005',
  'f6a7b8c9-d0e1-4f2a-3b4c-d5e6f7a8b9c0',
  '10000001-0000-4000-a000-000000000005',
  'a1b2c3d4-e5f6-4a7b-8c9d-e0f1a2b3c4d5',
  'Today was focused on the Gayatri Mantra''s three svaras. Arjun is naturally musical which is helping — he picked up the udatta and anudatta distinctions faster than most students.',
  ARRAY['Udatta tone on varenyam and bhargo correctly placed', 'Anudatta on savitur and devasya — needs more practice', 'Overall rhythm and musicality is good'],
  'Listen to the reference recording 5 times. Record yourself reciting the Gayatri once. Focus on: savitur, varenyam, dhimahi.'
)
on conflict (id) do nothing;


-- =============================================================================
-- STEP 10 — SEED MESSAGES
-- =============================================================================

insert into public.messages (id, sender_id, receiver_id, text, read_at, created_at)
values
(
  'cc000001-0000-4000-a000-000000000001',
  'e2a908f3-363b-41d5-9bd8-ab3d4b395298',
  'c65d003e-1f22-47b6-af8a-f4e796de1ee5',
  'Namaste Arjun. Our next session is scheduled for tomorrow at 6:30 AM IST. Please keep your water vessel ready and ensure you are in a quiet place.',
  '2026-09-11 18:00:00+00',
  '2026-09-11 10:00:00+00'
),
(
  'cc000001-0000-4000-a000-000000000002',
  'c65d003e-1f22-47b6-af8a-f4e796de1ee5',
  'e2a908f3-363b-41d5-9bd8-ab3d4b395298',
  'Namaste Guruji. I will be ready. I have been practising the Gayatri Japa daily as you instructed. See you tomorrow.',
  '2026-09-11 18:30:00+00',
  '2026-09-11 12:00:00+00'
),
(
  'cc000001-0000-4000-a000-000000000003',
  'e2a908f3-363b-41d5-9bd8-ab3d4b395298',
  'c65d003e-1f22-47b6-af8a-f4e796de1ee5',
  'Excellent. Also review lesson 5 notes before the session — we will build on the svara work tomorrow.',
  null,
  '2026-09-11 14:00:00+00'
)
on conflict (id) do nothing;
