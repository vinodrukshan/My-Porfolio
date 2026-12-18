# VINOD RUKSHAN — Personal Portfolio Website

A premium, futuristic minimalist personal portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **GSAP ScrollTrigger**, and a subtle **Three.js** decorative hero accent.

## Page Structure

- `index.html` — Editorial Hero, large Personal Portrait frame, Selected Works, Experience Snapshot, Skills & Contact CTA
- `about.html` — Personal Introduction, Profile Photograph, University of Kelaniya (`BSc (Hons) Electronics and Computer Science`), Professional Journey & Interests
- `projects.html` — Image-focused Project Portfolio with category filtering and search
- `project-details.html` — Detailed Case Study view with Challenge / Solution / Outcome & multi-screenshot Lightbox gallery
- `experience.html` — Professional Timeline (QneX Web Solution, NDB Bank, Alpha Manpower, Graphic Design) & Education
- `skills.html` — Technical & Creative Skill matrices
- `services.html` — Engineering, UI/UX, IoT & Brand Design Services
- `contact.html` — Contact details, social channels, and inquiry form
- `admin.html` — Full-featured Admin Studio for editing all text, colors, profile photo, CV, skills, experience, education, and unlimited multi-image projects

## Running Locally

```bash
cd portfolio
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Production Cloud Persistence (Multi-Device Admin & Image Storage)

Local browser storage (`IndexedDB` + `localStorage`) is included for instant offline previews on a single device, **not** as a secure multi-device production backend.

To enable authenticated multi-device administration and permanent cloud storage:

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
2. Create an Admin user in Supabase Authentication.
3. Open `admin.html` -> **8. Cloud Backend & Backup**, enter your Supabase URL and Anon Key, and sign in.
