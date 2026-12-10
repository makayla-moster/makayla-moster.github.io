# Academic website: maintenance and deployment

Run `npm ci`, `npm run dev`, then `npm run build` and `npm run preview`. Use Node 24 LTS (the lockfile includes a dependency requiring at least Node 22.19).

## Update content
- `src/data/site.json`: office hours, email, profiles, CV path and CV last-updated date. Replace `public/Moster_Makayla_CV.pdf` when updating the CV.
- `src/data/teaching.json`: currentSemester, currentCourses (catalog IDs), courseCatalog, previousSemesters and upcomingSemesters. Move upcoming entries to the appropriate current/history fields when the semester changes. Semester course objects use `id` and `details`. Fall 2026 is currently in both current and history; decide when to roll over. Teaching philosophy is retained in data but not displayed, as in the uploaded site.
- `src/data/researchinterests.json`: research interests (lowercase filename).
- `src/data/researchStudents.json`: projects, students, and posters (title and URL).
- `src/content/publications/*.md`: one publication per file. Use `links.pre_print`, `links.paper`, `links.slides`, `links.poster`, optional `pdf`, `doi`, `abstract`, and `type` (conference, journal, workshop, dissertation, doctoral, other). Put local PDFs in public/papers or public/slides and use matching root-relative URLs. No abstract is invented.

## Deployment
The included workflow targets a NEW branch named `astro-site`. Keep the old master and websiteCode branches intact. First run a local production build and preview all pages. Commit this project to astro-site, push it, then set Settings > Pages > Build and deployment > Source to GitHub Actions. Run the workflow manually if needed. Changing the Pages source and deploying replaces the live site; do so only when ready. To roll back, restore the previous Pages source/branch. External links and publisher embedding permissions need manual review. No production build was possible in the audit environment because npm dependencies could not be downloaded.
