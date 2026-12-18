import { runPageAnimations } from '../ui/animations.js';
import { escapeHtml, initPublicPage } from '../ui/layout.js';

initPublicPage('experience', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const { experience, education, pageCopy } = data;

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Career Timeline</span>
        <h1 class="text-gradient" data-hero-animate>${escapeHtml(pageCopy.experiencePageTitle)}</h1>
        <p data-hero-animate>${escapeHtml(pageCopy.experiencePageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="timeline">
          ${experience
            .map(
              (exp) => `
              <article class="surface-card timeline-item" data-reveal>
                <div class="timeline-head">
                  <div>
                    <span class="pill pill-accent" style="margin-bottom: 10px;">${escapeHtml(exp.type || 'Role')}</span>
                    <h2 class="timeline-role">${escapeHtml(exp.role)}</h2>
                    <div class="timeline-org">${escapeHtml(exp.organization)}</div>
                  </div>
                  <span class="timeline-period">${escapeHtml(exp.period)}</span>
                </div>
                <p style="margin: 14px 0 0; color: var(--text-secondary);">${escapeHtml(exp.description)}</p>
                ${
                  exp.highlights?.length
                    ? `<ul style="margin: 14px 0 0; padding-left: 18px; color: var(--text-secondary); display: grid; gap: 6px;">
                        ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                      </ul>`
                    : ''
                }
              </article>`,
            )
            .join('')}
        </div>

        <div style="margin-top: 64px;">
          <div class="section-header" style="margin-bottom: 24px;" data-reveal>
            <div>
              <span class="eyebrow">Academic Foundation</span>
              <h2 class="section-title">Education</h2>
            </div>
          </div>

          <div class="timeline">
            ${education
              .map(
                (ed) => `
                <article class="surface-card timeline-item" data-reveal>
                  <div class="timeline-head">
                    <div>
                      <h3 class="timeline-role">${escapeHtml(ed.degree)}</h3>
                      <div class="timeline-org">${escapeHtml(ed.institution)} · ${escapeHtml(ed.location)}</div>
                    </div>
                    <span class="timeline-period">${escapeHtml(ed.period)}</span>
                  </div>
                  <p style="margin: 12px 0 0; color: var(--text-secondary);">${escapeHtml(ed.description)}</p>
                  <div class="tech-tags" style="margin-top: 14px;">
                    ${(ed.highlights || []).map((h) => `<span class="tech-tag">${escapeHtml(h)}</span>`).join('')}
                  </div>
                </article>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>`;

  runPageAnimations();
});
