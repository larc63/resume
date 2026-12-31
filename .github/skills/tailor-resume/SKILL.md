---
name: tailor-resume
description: Generate or revise a job-specific resume from the career record and a job posting.
---

# Tailor resume

1. Obtain the job posting and inspect its requirements and constraints. If
   focus, length, format, or scope materially affects the result and is unclear,
   use `grill-resume-brief` or ask concise questions with recommended defaults.
2. Read `resume_data.md` for relevant evidence, including employer, dates,
   ownership, and outcomes. Search broadly enough to consider relevant
   experience beyond obvious keyword matches. Investigate its migration warning
   before using affected records; resolve conflicts with the user, and leave
   unverified claims out.
3. Create a separate Markdown resume in `output/`, unless the user specifies
   another location. Use a descriptive company-and-role filename; if that file
   exists, ask before overwriting. Preserve the career record. Default to a
   chronological, single-column layout with standard ATS-friendly headings.
4. Align the summary, skills, and bullets to the brief. Establish individual
   contribution, technologies in context, and supported outcomes without
   inflating ownership, proficiency, dates, or scope. State missing qualifications
   separately, not as claims in the resume. Follow the repository's disclaimer
   instruction; if its wording is unavailable, ask rather than invent it.
5. Apply `verify-resume-claims` and `review-recruiter-clarity` to the draft.
   Resolve unsupported claims or flag blockers before presenting it; summarize
   meaningful gaps and any unresolved questions.
