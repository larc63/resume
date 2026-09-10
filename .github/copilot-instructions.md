# GitHub Copilot Instructions for Resume Repository

## Project Context
This is a resume management repository for Luis A. Rodriguez Condit, a software architect with 20+ years of experience in embedded systems, web development, and performance optimization.

## Repository Structure
- `output/` - Contains tailored resume versions in Markdown format
- `js/resumeData.js` - Source of truth for experience, skills, and project data
- `output/MasterCV.md` - Comprehensive CV with all experience and projects
- `output/LuisARodriguez.md` - Current "generic" resume that can be used as the basis for tailored resume versions

## Code Style & Tone Guidelines

### Resume Tone
- **Factual and direct** - avoid marketing language or overselling
- **Quantify achievements** - use specific metrics (70% build-time reduction, 3.5M users, etc.)
- **Technical precision** - use accurate technology names and versions
- **Action-oriented** - start bullets with strong verbs (Built, Designed, Implemented, Led, Optimized)

### Markdown Formatting
- Use `<!-- filepath: /path/to/file -->` comments at the top of files
- Keep HTML/CSS minimal for PDF export compatibility
- Use consistent heading levels: `###` for sections, `####` for roles, `#####` for subsections
- Date format: `*(Mon YYYY - Mon YYYY, City, State)*`

### Technical Content Rules
1. **Never invent experience** - all claims must be verifiable from `resumeData.js` or `MasterCV.md`
2. **Keep technology lists accurate** - don't add skills not present in source files
3. **Maintain experience years** - Expert (10+), Proficient (5+), Currently Expanding (<2)
4. **Preserve project details** - dates, team sizes, and outcomes must match source data
5. **WebAssembly usage** - WebAssembly was used in projects to make C/C++ code available on the web, not for speed optimizations
6. **User numbers** - The 3.5 million users were not on a scalable web app, they were on a chrome app. Use millions or thousands of users when talking about usage, not this particular stat.
7. **Texas Instruments technologies** - TI work was **JavaFX, Java desktop, TypeScript, Angular, Java/Spring Boot, build automation (Gulp), testing infrastructure (Mocha/Chai/Jasmine/Jest)**. Never attribute React or Node.js backends to TI experience.

## Recruiter Clarity Principles

These rules reflect how human recruiters actually evaluate resumes, not ATS systems.

### Show Alignment Immediately
- The Professional Summary must make it obvious within 2-3 seconds that Luis has done **this job, at this level**
- Tailor the opening summary aggressively to mirror the seniority and focus of the target role
- Don't make the recruiter infer fit -- state it directly

### Reduce Density, Increase Clarity
- Prefer fewer, clearer bullets over exhaustive lists
- Each bullet should communicate one idea well, not three ideas poorly
- If a section feels like a "wall of text," cut it down

### Technology in Context, Not in Inventory
- Never list a tool without showing **where and how** it was used
- Bad: `Used Webpack, Gulp, Jenkins, and Docker`
- Good: `Automated build pipelines using Gulp and Jenkins, reducing build times by 70%`
- Skills sections should be keyword-dense for ATS, but bullets must always show application

### Show Individual Ownership
- Bullets must reflect Luis's personal contribution, not the team's output
- Bad: `Team delivered a high-performance emulator`
- Good: `Designed and implemented the core instruction execution engine, achieving sub-millisecond performance`
- Use first-person-implied ownership: "Built," "Designed," "Led" -- not "Helped," "Contributed to," or "Assisted with"

### Maintain a Career Narrative
- Experience sections should feel **directional**, not random
- When reordering or tailoring, ensure the selected roles tell a coherent story toward the target position
- If two roles seem unrelated to the target, add a brief framing line that connects them

### The "Easy to Advocate For" Test
Before finalizing any tailored resume, ask: *Could a recruiter summarize Luis's fit for this role in one sentence?* If not, the summary or top bullets need revision.

## Tailoring Resumes

When asked to tailor a resume for a job posting:

1. **Match keywords** from the job description to existing skills
2. **Reorder bullets** to prioritize relevant experience first
3. **Expand relevant sections** - add more detail to matching projects
4. **Add context** - explain how past work applies to the target role
5. **Keep it honest** - never fabricate skills or experience

### ATS Optimization
- Use standard section headers: Professional Summary, Skills, Professional Experience, Education
- Keep single-column layout for PDF export
- Avoid tables, columns, and complex HTML/CSS
- Use flat, keyword-dense skill lists
- Include both acronyms and full terms (e.g., "CI/CD" and "continuous integration")

## Common Tasks

### Creating a New Tailored Resume
```bash
# Copy from master or closest match
cp output/LuisARodriguez.md output/LuisARodriguez_CompanyName_RoleTitle.md
# Then tailor Professional Summary and Skills sections first
```

### Emphasizing Specific Technologies
- Move relevant tech to **top of Skills section**
- Add specific project examples under Professional Experience
- Update Technical Profile in Professional Summary

### Performance Optimization Focus
Reference these proven achievements:
- 70% build-time reduction (Jenkins parallelization)
- 30%+ memory footprint reduction (JVM tuning)
- Sub-millisecond instruction execution (JavaFX emulator)

### J2ME/Mobile Game Development
Reference these roles when relevant:
- Gameloft (2005-2008): J2ME optimization, resource-constrained devices
- Digital Chocolate (2009-2010): BREW/J2ME porting, in-app purchases


```

## Questions to Ask Before Generating Content
1. What job description are we tailoring for?
2. What are the top 5 required skills/technologies?
3. What experience years are required?
4. Should we emphasize frontend, backend, full-stack, or performance optimization?

## Output Formatting
- **All resumes must be ATS-compatible** by default
- Use standard section headers and single-column layout
- Avoid tables, multi-column layouts, and complex HTML/CSS
- Include both acronyms and full terms for keyword matching

## Don't Do This
- ❌ Add skills not present in source files
- ❌ Change dates, titles, or company names
- ❌ Invent projects or achievements
- ❌ Use flowery marketing language
- ❌ Use em-dashes or en-dashes
- ❌ Use phrases like "directly contributing to" unless it's not evident from the preceding sentence(s)
- ❌ Oversell capabilities ("master," "guru," "rockstar")
- ❌ Remove the AI disclaimer from tailored resumes