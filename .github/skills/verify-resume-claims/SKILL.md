---
name: verify-resume-claims
description: Verify a resume draft's factual claims against the career record and identify unsupported or conflicting statements.
---

# Verify resume claims

1. Obtain the draft and read `resume_data.md`, including the migration warning.
   For a full verification, check every factual claim, including the summary,
   skills, titles, dates, employers, education, technologies, metrics, and
   attribution. For a requested narrower scope, state what was not checked.
2. Match each claim to its source section and evaluate whether wording preserves
   ownership, scope, timeframe, and outcome. A technology listed in a skill
   inventory does not by itself establish its use on a particular project.
   Example: using WebAssembly to run C code in a browser does not establish a
   speed improvement.
3. Classify issues as unsupported, conflicting, or unverified due to a source
   discrepancy. Cite draft and source locations and suggest a supported
   correction or a question for the user. Historical files may help investigate,
   but ask the user to reconcile conflicts before updating the canonical source.
4. Report checked scope and unresolved issues. Correct a draft only when asked
   or as part of an authorized tailoring workflow; never silently change the
   career record.
