# #062 Education Platform — Intermediate

An offline learning platform with real course content: 4 courses, 16 lessons, quizzes, persistent progress, and printable certificates.

## Courses included
- **JavaScript Foundations** (Beginner) — variables/types, functions, arrays, DOM & events
- **Python Essentials** (Beginner) — syntax, data structures, functions/modules, files & errors
- **Everyday Maths for Coders** (Intermediate) — percentages, ratios, binary, averages
- **How the Web Works** (Intermediate) — DNS, HTTP, HTML/CSS/JS layers, APIs & JSON

Each lesson has a written explanation plus a code/example block, and each course ends with a 3-question quiz.

## Features
- Course catalogue with search and level filter, per-course progress bars and best quiz scores
- Lesson completion toggles; overall progress, lessons done, and certificates earned in the stats header
- Quizzes with validation (all questions required), instant right/wrong highlighting after submission, pass mark 2/3, best score kept across retakes
- Certificates view: earn one by completing all lessons in a course **and** passing its quiz; personalised with your saved name, printable / save-as-PDF via the browser
- All progress (lessons, quiz scores, name) persists in `localStorage`; one-click progress reset
- Empty states for no matching courses and no certificates yet; responsive layout

## How to run
Open `index.html` in any modern browser. Works from `file://`, no internet needed.

## Tech
Single self-contained HTML file: inline CSS, vanilla JavaScript, embedded course dataset, `localStorage`, print stylesheet for certificates. No CDN, no accounts, no network calls.

## Honest limits
- Certificates are personal-motivation records from an offline demo — they are **not** accredited qualifications and carry no verification.
- Content is introductory and fixed (4 courses); there is no instructor, discussion, video, or server-side tracking.
- Progress lives only in this browser; clearing site data or resetting removes it.

Built by MITHAIGHAR TOUFIQ
