import { hydrateMediaElements } from '../core/media-db.js';
import { runPageAnimations } from '../ui/animations.js';
import { escapeHtml, initPublicPage, renderProjectCardMarkup } from '../ui/layout.js';

initPublicPage('projects', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const { projects, pageCopy } = data;
  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  let activeCategory = 'All';
  let searchQuery = '';

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Selected Archive</span>
        <h1 class="text-gradient" data-hero-animate>${escapeHtml(pageCopy.projectsPageTitle)}</h1>
        <p data-hero-animate>${escapeHtml(pageCopy.projectsPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 32px;">
          <div class="filter-bar" id="project-filters" style="margin-bottom: 0;">
            ${categories
              .map(
                (cat) =>
                  `<button type="button" class="filter-btn ${cat === activeCategory ? 'active' : ''}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`,
              )
              .join('')}
          </div>
          <input
            type="search"
            id="project-search"
            class="form-input"
            placeholder="Search projects or tech..."
            style="max-width: 280px;"
            aria-label="Search projects"
          />
        </div>

        <div class="projects-grid" id="projects-grid"></div>
      </div>
    </section>`;

  const gridEl = document.getElementById('projects-grid');

  async function renderGrid() {
    const filtered = projects.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      gridEl.innerHTML = `
        <div class="surface-card" style="padding: 40px; grid-column: 1 / -1; text-align: center;">
          <h3>No matching projects found</h3>
          <p style="color: var(--text-secondary);">Try clearing your search or selecting another category.</p>
        </div>`;
      return;
    }

    gridEl.innerHTML = filtered.map(renderProjectCardMarkup).join('');
    await hydrateMediaElements(gridEl);
  }

  document.getElementById('project-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-category');
    document.querySelectorAll('#project-filters .filter-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    renderGrid();
  });

  document.getElementById('project-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderGrid();
  });

  await renderGrid();
  runPageAnimations();
});
