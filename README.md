# AI-assisted resume workflow

Maintain career evidence in `resume_data.md`, then use the workspace skills to
produce and review tailored Markdown resumes. The source combines YAML
frontmatter for profile data with Markdown sections for career history.

## Before using the source

`resume_data.md` is the intended source of truth. Its earlier migration was
incomplete and introduced inaccuracies; a partial review has corrected known
Lennox and employer-attribution issues, but other omissions may remain.
Reconcile uncertain records with the user before using them; `js/resumeData.js` and
`output/MasterCV.md`, if available, are historical references, not competing
sources of truth. They may predate edits in `resume_data.md`.

## Workflow

1. **Maintain:** Edit `resume_data.md` directly or use `maintain-career-data`
   to capture verified experience.
2. **Brief:** Provide a job posting and use `grill-resume-brief` to decide
   focus, length, and format when those choices are unclear.
3. **Compare:** Use `compare-resume-posting` to identify supported matches and
   gaps without inventing evidence.
4. **Tailor:** Use `tailor-resume` to create a separate Markdown resume in
   `output/`. The source stays unchanged.
5. **Review:** Use `verify-resume-claims` and `review-recruiter-clarity`, then
   resolve any flagged claims before sharing.

The skills live in `.github/skills/`. Invoke them by name in a compatible
agent, or open their `SKILL.md` files as instructions if your agent does not
automatically discover workspace skills. For another person's workflow, replace
the career data and adapt `.github/copilot-instructions.md` to that person.
Keep sensitive career information and job postings within services you trust.

## Context usage

Keep the source in one file for now. Agents can inspect its headings, search
for relevant terms, and read matching sections with surrounding employer and
date context. Read the complete source when completeness matters, such as a
full inventory or migration audit. File size, search overhead, and model
tokenization all affect cost; measure actual usage before splitting the file.
If it becomes difficult to navigate or routinely exceeds context limits,
consider per-employer files plus a maintained index, with one canonical home
for each fact.

## Legacy tools

The existing JavaScript, build scripts, and web pages remain available as legacy
tools. They have not been adapted to consume `resume_data.md`; editing the
Markdown source does not update the old site. No publishing or PDF conversion
pipeline is implied by these skills.
