import { triggerCvDownload } from '../core/store.js';
import { runPageAnimations } from '../ui/animations.js';
import { escapeHtml, initPublicPage, renderPortraitMarkup, renderSocialLinksMarkup } from '../ui/layout.js';

initPublicPage('about', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const { profile, pageCopy, education, contact } = data;

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>About Me</span>
        <h1 class="text-gradient" data-hero-animate>${escapeHtml(pageCopy.aboutPageTitle)}</h1>
        <p data-hero-animate>${escapeHtml(pageCopy.aboutPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container about-grid">
        <div>
          ${renderPortraitMarkup(profile, true)}
          <div style="margin-top: 22px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: center;">
            <button type="button" id="about-cv-btn" class="btn btn-primary">Download CV</button>
            <a href="./contact.html" class="btn btn-secondary">Contact Me</a>
          </div>
        </div>

        <div style="display: grid; gap: 24px;">
          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Introduction</span>
            <h2 style="font-size: 1.9rem; margin: 12px 0 16px;">${escapeHtml(profile.name)}</h2>
            <p style="color: var(--accent-primary); font-weight: 500; margin: 0 0 14px;">${escapeHtml(profile.title)}</p>
            <p style="margin: 0 0 14px; font-size: 1.04rem;">${escapeHtml(profile.aboutLead)}</p>
            <p style="margin: 0; color: var(--text-secondary);">${escapeHtml(profile.aboutBody)}</p>
            <div class="social-row" style="margin-top: 22px;">
              ${renderSocialLinksMarkup(contact.socials)}
            </div>
          </article>

          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Education</span>
            <div style="display: grid; gap: 20px; margin-top: 16px;">
              ${education
                .map(
                  (ed) => `
                  <div style="padding-bottom: 18px; border-bottom: 1px solid var(--border-subtle);">
                    <div class="timeline-head">
                      <h3 style="font-size: 1.3rem;">${escapeHtml(ed.degree)}</h3>
                      <span class="timeline-period">${escapeHtml(ed.period)}</span>
                    </div>
                    <div class="timeline-org" style="margin-bottom: 10px;">${escapeHtml(ed.institution)} · ${escapeHtml(ed.location)}</div>
                    <p style="margin: 0 0 14px; color: var(--text-secondary); font-size: 0.94rem;">${escapeHtml(ed.description)}</p>
                    <div class="tech-tags">
                      ${(ed.highlights || []).map((h) => `<span class="tech-tag">${escapeHtml(h)}</span>`).join('')}
                    </div>
                  </div>`,
                )
                .join('')}
            </div>
          </article>

          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Professional Journey</span>
            <h3 style="font-size: 1.5rem; margin: 12px 0 12px;">${escapeHtml(profile.journeyTitle)}</h3>
            <p style="margin: 0; color: var(--text-secondary);">${escapeHtml(profile.journeyBody)}</p>
          </article>

          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Creative &amp; Technical Interests</span>
            <div class="interest-grid">
              ${(profile.interests || []).map((item) => `<div class="interest-item">${escapeHtml(item)}</div>`).join('')}
            </div>
          </article>
        </div>
      </div>
    </section>`;

  document.getElementById('about-cv-btn')?.addEventListener('click', () => triggerCvDownload(data));
  runPageAnimations();
});
