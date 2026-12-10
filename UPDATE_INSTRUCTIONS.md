# December 2026 portfolio update

## What changed

- Added recent GitHub projects, StudyFlow and C++ coursework. Kept the existing visual identity.
- Added technical experience and simulations separately from employment; HPE confirmation pending.
- Updated skills, education, credentials and availability.
- Kept six existing certificate images; no fabricated certificate images or demo links.
- Updated general downloadable CV using the same verified information.

## Push to GitHub

The supplied archive's Git remote is `https://github.com/joshojabs/portfolio-website.git`. Check that this repository is the one connected to the intended Vercel project (another portfolio repository exists).

1. Extract this ZIP. In your existing local repository, copy the supplied files over their matching paths. Keep the existing `.git` folder.
2. Review the website and the PDF, then run:

```bash
git status
git add index.html styles.css script.js README.md UPDATE_INSTRUCTIONS.md assets/Joshua_Ojabo_Software_Engineering_Intern_CV.pdf
git diff --cached --stat
git commit -m "Refresh portfolio for December 2026"
git push origin main
```

If Vercel is linked to this branch, it should redeploy after the push.

## Review before publishing

Confirm approximate CGPA, simulation certificate details and contact links. The new project repository links were confirmed; live demo links for new projects were not available, so none were invented. Older demo links are retained from the original portfolio. Verify Vercel's connected repository and canonical URL before publishing.
