import { runPageAnimations } from '../ui/animations.js';
import { escapeHtml, initPublicPage } from '../ui/layout.js';

initPublicPage('services', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const { services, pageCopy } = data;

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>What I Deliver</span>
        <h1 class="text-gradient" data-hero-animate>${escapeHtml(pageCopy.servicesPageTitle)}</h1>
        <p data-hero-animate>${escapeHtml(pageCopy.servicesPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="services-grid">
          ${services
            .map(
              (srv) => `
              <article class="surface-card service-card" data-reveal>
                <div class="service-num">${escapeHtml(srv.number)}</div>
                <h2 style="font-size: 1.5rem; margin-bottom: 14px;">${escapeHtml(srv.title)}</h2>
                <p style="margin: 0 0 20px; color: var(--text-secondary);">${escapeHtml(srv.description)}</p>
                <div class="tech-tags">
                  ${(srv.deliverables || []).map((d) => `<span class="tech-tag">${escapeHtml(d)}</span>`).join('')}
                </div>
              </article>`,
            )
            .join('')}
        </div>

        <div class="surface-card" style="padding: 36px; margin-top: 36px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px;" data-reveal>
          <div>
            <h3 style="font-size: 1.5rem;">Have a project or product idea?</h3>
            <p style="margin: 6px 0 0; color: var(--text-secondary);">Let’s discuss scope, timeline, and technical architecture.</p>
          </div>
          <a href="./contact.html" class="btn btn-primary">Discuss a Project →</a>
        </div>
      </div>
    </section>`;

  runPageAnimations();
});
