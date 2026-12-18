import { runPageAnimations } from '../ui/animations.js';
import { escapeHtml, initPublicPage } from '../ui/layout.js';
import { attachLightbox } from '../ui/lightbox.js';

initPublicPage('projects', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');
  const idx = data.projects.findIndex((p) => p.id === projectId);
  const projectIndex = idx >= 0 ? idx : 0;
  const project = data.projects[projectIndex];

  if (!project) {
    main.innerHTML = `<section class="section"><div class="container"><h1>No projects available.</h1></div></section>`;
    return;
  }

  document.title = `${project.title} — ${data.profile.name}`;
  const screenshots = project.screenshots?.length
    ? project.screenshots
    : [{ url: project.coverImage || './assets/images/projects/uiux-design-cover.svg', caption: project.title }];
  const coverRef = project.coverImage || screenshots[0]?.url || './assets/images/projects/uiux-design-cover.svg';

  const prevProject = data.projects[(projectIndex - 1 + data.projects.length) % data.projects.length];
  const nextProject = data.projects[(projectIndex + 1) % data.projects.length];

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <a href="./projects.html" class="btn btn-ghost" style="margin-bottom: 20px;">← Back to All Projects</a>
        <div>
          <span class="eyebrow" data-hero-animate>${escapeHtml(project.category)} · ${escapeHtml(project.date)}</span>
          <h1 class="text-gradient" data-hero-animate>${escapeHtml(project.title)}</h1>
          <p data-hero-animate>${escapeHtml(project.summary)}</p>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px;" data-hero-animate>
          ${
            project.liveUrl
              ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Demo ↗</a>`
              : ''
          }
          ${
            project.githubUrl
              ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">GitHub Repository ↗</a>`
              : ''
          }
        </div>

        <div class="case-hero-media" data-reveal>
          <img
            data-media-src="${escapeHtml(coverRef)}"
            src="${coverRef.startsWith('idb://') ? '' : escapeHtml(coverRef)}"
            alt="${escapeHtml(project.title)}"
          />
        </div>

        <div class="surface-card case-meta-grid" data-reveal>
          <div>
            <div class="case-meta-label">Category</div>
            <strong>${escapeHtml(project.category)}</strong>
          </div>
          <div>
            <div class="case-meta-label">Timeline</div>
            <strong>${escapeHtml(project.date)}</strong>
          </div>
          <div>
            <div class="case-meta-label">Visuals</div>
            <strong>${screenshots.length} Showcase Assets</strong>
          </div>
          <div>
            <div class="case-meta-label">Stack</div>
            <div class="tech-tags" style="padding-top: 0;">
              ${(project.technologies || []).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <article class="surface-card" style="padding: clamp(28px, 4vw, 44px);" data-reveal>
          <span class="eyebrow">Project Overview</span>
          <h2 style="font-size: 1.9rem; margin: 12px 0 16px;">Case Study Narrative</h2>
          <p style="margin: 0; color: var(--text-secondary); font-size: 1.04rem; line-height: 1.8;">
            ${escapeHtml(project.description)}
          </p>
        </article>

        <div class="case-story-grid">
          <article class="surface-card case-story-card" data-reveal>
            <span class="eyebrow">01 · Challenge</span>
            <h3 style="font-size: 1.3rem; margin: 12px 0;">Problem Space</h3>
            <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">
              ${escapeHtml(project.challenge || 'Defining clear functional and visual constraints.')}
            </p>
          </article>

          <article class="surface-card case-story-card" data-reveal>
            <span class="eyebrow">02 · Architecture</span>
            <h3 style="font-size: 1.3rem; margin: 12px 0;">Design &amp; Engineering</h3>
            <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">
              ${escapeHtml(project.solution || 'Iterative prototyping and clean systems execution.')}
            </p>
          </article>

          <article class="surface-card case-story-card" data-reveal>
            <span class="eyebrow">03 · Outcome</span>
            <h3 style="font-size: 1.3rem; margin: 12px 0;">Impact &amp; Results</h3>
            <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">
              ${escapeHtml(project.outcome || 'Delivered a polished, dependable solution.')}
            </p>
          </article>
        </div>

        <div style="margin-top: 64px;">
          <div class="section-header" style="margin-bottom: 24px;" data-reveal>
            <div>
              <span class="eyebrow">Visual Gallery</span>
              <h2 class="section-title">Screenshots &amp; Artifacts</h2>
            </div>
          </div>

          <div class="gallery-grid">
            ${screenshots
              .map(
                (shot, i) => `
                <figure class="gallery-item" data-lightbox-index="${i}" style="margin: 0;" data-reveal>
                  <img
                    data-media-src="${escapeHtml(shot.url || '')}"
                    src="${(shot.url || '').startsWith('idb://') ? '' : escapeHtml(shot.url || '')}"
                    alt="${escapeHtml(shot.caption || project.title)}"
                    loading="lazy"
                  />
                  <figcaption class="gallery-caption">${escapeHtml(shot.caption || `View ${i + 1}`)} (Click to enlarge)</figcaption>
                </figure>`,
              )
              .join('')}
          </div>
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--border-subtle);">
          <a href="./project-details.html?id=${encodeURIComponent(prevProject.id)}" class="btn btn-secondary">
            ← ${escapeHtml(prevProject.title)}
          </a>
          <a href="./project-details.html?id=${encodeURIComponent(nextProject.id)}" class="btn btn-secondary">
            ${escapeHtml(nextProject.title)} →
          </a>
        </div>
      </div>
    </section>`;

  attachLightbox(screenshots);
  runPageAnimations();
});
