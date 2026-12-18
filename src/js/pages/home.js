import { triggerCvDownload } from '../core/store.js';
import { runPageAnimations } from '../ui/animations.js';
import {
  escapeHtml,
  initPublicPage,
  renderPortraitMarkup,
  renderProjectCardMarkup,
  renderSocialLinksMarkup,
} from '../ui/layout.js';
import { mountHeroThreeAccent } from '../ui/three-accent.js';

let threeCleanup = null;

initPublicPage('home', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const { profile, pageCopy, projects, experience, skills, contact, education } = data;
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const displayProjects = featuredProjects.length ? featuredProjects : projects.slice(0, 4);
  const primaryEdu = education[0];

  main.innerHTML = `
    <section class="hero-section">
      <div class="hero-canvas-wrap" id="hero-three-canvas" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div>
          <div class="availability-pill" data-hero-animate>
            <span class="status-dot"></span>
            <span>${escapeHtml(profile.availabilityBadge)}</span>
          </div>

          <h1 class="hero-name text-gradient" data-hero-animate>${escapeHtml(profile.name)}</h1>

          <p class="hero-role" data-hero-animate>${escapeHtml(profile.title)}</p>

          <p class="hero-intro" data-hero-animate>${escapeHtml(profile.heroIntro)}</p>

          <div class="hero-cta-group" data-hero-animate>
            <a href="./projects.html" class="btn btn-primary">View My Work →</a>
            <button type="button" id="download-cv-btn" class="btn btn-secondary">Download CV</button>
            <a href="./contact.html" class="btn btn-ghost">Get in Touch</a>
          </div>

          <div class="social-row" data-hero-animate>
            ${renderSocialLinksMarkup(contact.socials)}
          </div>

          <div class="hero-metrics" data-hero-animate>
            <div class="metric-item">
              <strong>${projects.length}+</strong>
              <span>Featured Works</span>
            </div>
            <div class="metric-item">
              <strong>${escapeHtml(primaryEdu?.institution ? 'BSc (Hons)' : 'ECS')}</strong>
              <span>${escapeHtml(primaryEdu?.institution || 'University of Kelaniya')}</span>
            </div>
            <div class="metric-item">
              <strong>${experience.length}</strong>
              <span>Career Roles</span>
            </div>
          </div>
        </div>

        <div data-hero-animate>
          ${renderPortraitMarkup(profile, true)}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow">Portfolio</span>
            <h2 class="section-title">${escapeHtml(pageCopy.homeProjectsTitle)}</h2>
            <p class="section-subtitle">${escapeHtml(pageCopy.homeProjectsSubtitle)}</p>
          </div>
          <a href="./projects.html" class="btn btn-secondary">All ${projects.length} Projects →</a>
        </div>

        <div class="projects-grid">
          ${displayProjects.map(renderProjectCardMarkup).join('')}
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow">Background</span>
            <h2 class="section-title">${escapeHtml(pageCopy.homeExperienceTitle)}</h2>
            <p class="section-subtitle">${escapeHtml(pageCopy.homeExperienceSubtitle)}</p>
          </div>
          <a href="./experience.html" class="btn btn-ghost">Full Timeline →</a>
        </div>

        <div class="projects-grid">
          ${experience
            .slice(0, 4)
            .map(
              (exp) => `
              <article class="surface-card" style="padding: 28px;" data-reveal>
                <div class="timeline-head">
                  <span class="pill pill-accent">${escapeHtml(exp.type || 'Experience')}</span>
                  <span class="timeline-period">${escapeHtml(exp.period)}</span>
                </div>
                <h3 style="font-size: 1.32rem; margin-top: 12px;">${escapeHtml(exp.role)}</h3>
                <div class="timeline-org" style="margin: 4px 0 12px;">${escapeHtml(exp.organization)}</div>
                <p style="margin: 0; color: var(--text-secondary); font-size: 0.94rem;">${escapeHtml(exp.description)}</p>
              </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow">Capabilities</span>
            <h2 class="section-title">${escapeHtml(pageCopy.homeSkillsTitle)}</h2>
            <p class="section-subtitle">${escapeHtml(pageCopy.homeSkillsSubtitle)}</p>
          </div>
          <a href="./skills.html" class="btn btn-ghost">Explore All Skills →</a>
        </div>

        <div class="skills-columns">
          <div class="surface-card skill-group-card" data-reveal>
            <span class="eyebrow">Engineering &amp; Hardware</span>
            <h3 style="font-size: 1.4rem; margin-top: 10px;">Technical Stack</h3>
            <div class="tech-tags" style="margin-top: 20px;">
              ${skills.technical.map((s) => `<span class="tech-tag">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </div>

          <div class="surface-card skill-group-card" data-reveal>
            <span class="eyebrow">Design &amp; Brand</span>
            <h3 style="font-size: 1.4rem; margin-top: 10px;">Creative Stack</h3>
            <div class="tech-tags" style="margin-top: 20px;">
              ${skills.creative.map((s) => `<span class="tech-tag">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="surface-card" style="padding: clamp(32px, 5vw, 56px); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px;" data-reveal>
          <div style="max-width: 620px;">
            <span class="eyebrow">Collaborate</span>
            <h2 class="section-title" style="margin-top: 10px;">Let’s build something refined and purposeful.</h2>
            <p class="section-subtitle">${escapeHtml(contact.availability)} — ${escapeHtml(contact.location)}</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 12px;">
            <a href="./contact.html" class="btn btn-primary">Contact Me →</a>
            <a href="./services.html" class="btn btn-secondary">View Services</a>
          </div>
        </div>
      </div>
    </section>`;

  document.getElementById('download-cv-btn')?.addEventListener('click', () => triggerCvDownload(data));

  if (threeCleanup) threeCleanup();
  threeCleanup = mountHeroThreeAccent('hero-three-canvas');
  runPageAnimations();
});
