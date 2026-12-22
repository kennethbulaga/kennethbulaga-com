---
title: "How I pitched and shipped JP Connect as a student"
date: "2026-12-22"
description: "How a rough student council tool turned into a campus-wide exam and clearance app for 7,207 profiles, and what it took to get it approved and paid."
tags: ["jp-connect", "shipping", "freelance"]
draft: false
---

While I was still a student, I pitched a web app to my own college, waited months for the president's signature, and shipped it to 7,207 profiles. It started after I joined the Supreme Student Council and kept watching the same two bottlenecks repeat every semester.

## Two problems on campus

The first problem showed up every exam week. The exam scheduler posted schedules on Facebook as screenshots of spreadsheets. Students kept squinting and zooming in on blurry images to find their rooms and times, and I kept hearing the same complaints in hallways and group chats.

![Facebook exam schedule announcement with spreadsheet screenshots](/blog/exam-schedule-before-jp-connect.webp "How exam schedules were posted before JP Connect: spreadsheet screenshots on Facebook, with revised conflicts highlighted in yellow.")

The second problem hit right after intramurals, when the Supreme Student Council started collecting sanctions. Every student had to line up just to check whether they had a balance. Inside the office, officers took each student's ID and searched through a spreadsheet manually, which slowed the whole line down. There was also no proper paper trail for receipts. Once we moved sanction tracking into a digital ledger later on, the system logged PHP 707,750 in collections across one clearance cycle.

I built a small web app for the council first and called it SSC Portal. There was no login: students just typed their student ID to see their attendance history and sanction table. After getting that working, I decided to go after the exam schedule problem too.

## Walking into the VP's office

Before writing any code for exam scheduling, I asked our SSC moderator (the OSA Dean) who I should talk to. She endorsed me to Sir Lao, the exam scheduler and assistant in the VP's office.

I still remember sitting across from Sir Lao one-on-one inside the VP's office. I asked if he used any software to build and publish exam schedules. He told me no. Everything was manual.

I proposed putting the schedules online so students could look up their exams without scrolling through Facebook screenshots. The first version was rough. There was no login at all: students typed an offer code or subject name to see their exam schedule, and proctors searched their own names to find their room assignments. It was messy, but it worked.

![SSC Portal v1 Exam Schedule Lookup](/blog/ssc-portal-v1-exam-lookup.webp "The first version under the SSC Portal name: public exam schedule lookup with no login.")

## Pitching to the AVP and renaming the app

Once that v1 exam lookup went live and proved useful on campus, Sir Lao messaged me about the school buying the web app. He and the AVP for Student Services had already talked about it. That led to my first formal meeting with the AVP, joined by Sir Lao and the OSA Dean. I brought a written proposal covering the agreement terms, my proposed fee, and the tradeoffs between serverless hosting and running an on-campus server. With serverless, it runs at $0 on normal months and the school only needs a Vercel Pro subscription during finals, when campus traffic spikes.

Before we even got into the technical parts, he interviewed me about my background and how I built the system. He wanted to know who was behind the tool before trusting it with campus operations.

Near the end of that meeting, he told me to think of a new name. Calling it "SSC Portal" no longer made sense because exam scheduling for the whole school was now part of it. That is how it became JP Connect.

## The second meeting and waiting for the signature

For our second meeting, I came back with the final proposal and turnover agreement under the JP Connect name and defended the setup properly. We walked through the agreement together. Everything looked good to him, and he said he would bring it to the school president. Before I left, he made a side comment that this would be easy to defend to the president.

After that, I waited. Months passed while it moved through the approval chain, and there were stretches where I wondered if it had stalled completely. Eventually, he met with the president, and the president signed off on the agreement. Walking out of the bank after claiming that check was surreal, knowing my own college had actually paid me to build a system for the whole campus.

## What changed from v1 to today

Even while the approval was moving, the system was already running on campus. Once everything was finalized, I rebuilt the rough no-login prototype into the version running today: institutional Google SSO, 7 role-based workspaces, the two-stage conflict validator, registrar masterlist matching, and the SSC sanctions ledger serving 7,207 profiles across 9 departments.

![JP Connect student dashboard showing SSC clearance, exam schedule, and attendance history](/blog/jp-connect-student-dashboard.webp "The rebuilt student dashboard: SSC clearance status, QR attendance pass, exam schedule, and sanction records in one place.")

## Fixing exam conflicts before publish

Remember the line in that Facebook announcement saying new conflicts from revisions could no longer be addressed? That was the biggest reason the rebuild mattered.

When the exam scheduler uploads an `.xlsx` sheet into JP Connect, the importer auto-detects the header row, parses messy time strings like `600PM-800PM`, and maps abbreviated faculty names through a reusable alias table so they only have to be resolved once. Before a schedule can be published, JP Connect blocks three hard conflicts: double-booked rooms, double-booked proctors, and instructors accidentally assigned to proctor their own class. A sweep-line check flags conflicts live in the browser while the scheduler edits, and a `FOR UPDATE`-locked PostgreSQL publish check re-verifies every row in the database so a broken schedule cannot go live.

On the student and faculty side, students save their offer codes to see their personal timetable and get warned if any of their own exams overlap. Both students and proctors can also sync their schedules straight to Google Calendar with 1-day and 30-minute reminders, updating or removing stale events automatically if a room or time changes.

Seeing it go from a rough prototype to a standing display on campus and getting feedback from faculty made the months of waiting worth it.

![JP Connect standing LED display on campus](/blog/jp-connect-campus-display.webp "JP Connect on a standing LED display on campus after rollout.")

![Commendation email from the CICT Program Head](/blog/jp-connect-commendation.webp "An email from our CICT Program Head after JP Connect launched.")
