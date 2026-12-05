# Portfolio update instructions

This folder is a ready-to-push copy of the portfolio repository.

## Files changed

- `index.html` — corrected and strengthened portfolio content
- `styles.css` — layouts for experience and the new project previews
- `assets/Joshua_Ojabo_Software_Engineering_Intern_CV.pdf` — downloadable CV
- `assets/certificates/` — five certificate images used by the credential gallery

`script.js` and `assets/gluca-showcase.png` remain in place and do not need manual editing.

## Push from VS Code

1. Open your existing `joshua-ojabo-portfolio` repository in VS Code.
2. Replace its `index.html` and `styles.css` with the versions in this folder.
3. Copy `assets/Joshua_Ojabo_Software_Engineering_Intern_CV.pdf` into the repository's `assets` folder.
4. Copy the complete `assets/certificates` folder into the repository's `assets` folder.
5. Run the site locally and check the links and wording.
6. In the VS Code terminal, run:

```bash
git add index.html styles.css assets/Joshua_Ojabo_Software_Engineering_Intern_CV.pdf assets/certificates
git commit -m "Add verified certificates to portfolio"
git push origin main
```

Vercel should redeploy automatically if the repository is connected to the current project.

## Before pushing

- Each Sovrano certificate links to its individual verification page.
- The Educative card links to the uploaded certificate image and shows its credential ID.
- The secure signup and IPv6 projects are labelled as coursework because no public repositories were available. Add code links only after those projects are published.
