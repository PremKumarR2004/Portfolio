# Prem Kumar R — Glassmorphism Developer Portfolio

A multi-page developer portfolio built with pure **HTML5, CSS3, and Vanilla JavaScript** featuring a **Dark Purple + Blue Neon Glassmorphism** theme, **3D perspective tilt cards**, and an interactive **3D particle constellation canvas**.

## Pages Included

1. `index.html` — **Home**: Name, stylized developer portrait (`assets/profile.svg`), animated typing roles, introduction, stats, and portfolio navigator.
2. `about.html` — **About Me**: Career objective, engineering background, core strengths, and developer timeline.
3. `skills.html` — **Skills**: Filterable 3D skill cards with animated proficiency bars for **HTML, CSS, JavaScript, Python, Java, Django, and SQL**.
4. `projects.html` — **Projects**: Filterable project showcase with **GitHub** and **Live Demo** links plus an interactive details modal.
5. `certifications.html` — **Certifications**: Filterable credentials across **Courses**, **Internships**, and **Achievements**.
6. `education.html` — **Education**: College, degree, CGPA, coursework, and academic milestones.
7. `resume.html` — **Resume**: Interactive online resume preview + **Download PDF Resume** (`assets/resume.pdf`) and Print support.
8. `contact.html` — **Contact**: Direct **Email** (with clipboard copy), **LinkedIn**, **GitHub**, and a validated **Contact Form**.

## How to Run Locally

You can open `index.html` directly in your browser, or serve the folder over HTTP:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Customizing Your Details

- **Profile Photo**: Replace `assets/profile.svg` with your own photo (or update the `<img src="assets/profile.svg">` path in `index.html`).
- **Resume PDF**: Replace `assets/resume.pdf` with your personal PDF resume.
- **Personal Info & Links**: Update your name, email (`alex.rivera.dev@example.com`), GitHub, LinkedIn, projects, and education details directly in the HTML pages and `js/main.js`.
