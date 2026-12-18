/**
 * Shared Public Shell & Reusable Component Renderers
 */

import { hydrateMediaElements } from '../core/media-db.js';
import { getPortfolioData, syncPortfolioFromCloud } from '../core/store.js';
import { applyPortfolioTheme } from '../core/theme.js';

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SOCIAL_ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  behance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h6.5a3 3 0 0 1 0 6H3V7z"/><path d="M3 13h7a3 3 0 0 1 0 6H3v-6z"/><path d="M14.5 14.5h6.5a3.25 3.25 0 1 0-1 2.4"/><line x1="15.5" y1="8.5" x2="20" y2="8.5"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l16 16"/><path d="M20 4L4 20"/></svg>`,
  default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
};

export function getSocialIcon(label = '') {
  const key = label.toLowerCase();
  if (key.includes('github')) return SOCIAL_ICONS.github;
  if (key.includes('linkedin')) return SOCIAL_ICONS.linkedin;
  if (key.includes('behance')) return SOCIAL_ICONS.behance;
  if (key.includes('instagram')) return SOCIAL_ICONS.instagram;
  if (key.includes('x') || key.includes('twitter')) return SOCIAL_ICONS.x;
  return SOCIAL_ICONS.default;
}

export function renderSocialLinksMarkup(socials = []) {
  const active = socials.filter((s) => s.enabled !== false && s.url);
  return active
    .map(
      (s) => `
      <a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label)}">
        ${getSocialIcon(s.label)}
        <span>${escapeHtml(s.label)}</span>
      </a>`,
    )
    .join('');
}

export function renderPortraitMarkup(profile, showTag = true) {
  const hasPhoto = Boolean(profile.profileImage);
  const tagHtml = showTag
    ? `<div class="portrait-floating-tag">
        <strong>${escapeHtml(profile.name)}</strong>
        <span>Kelaniya · ECS Undergraduate</span>
      </div>`
    : '';

  if (hasPhoto) {
    return `
      <div class="portrait-stage" data-reveal>
        <div class="portrait-frame">
          <div class="portrait-inner reveal-curtain">
            <img
              class="portrait-img"
              data-media-src="${escapeHtml(profile.profileImage)}"
              src="${profile.profileImage.startsWith('idb://') ? '' : escapeHtml(profile.profileImage)}"
              alt="${escapeHtml(profile.profileImageAlt || profile.name)}"
            />
          </div>
        </div>
        ${tagHtml}
      </div>`;
  }

  // Clean editable studio placeholder (never a fake/AI person)
  return `
    <div class="portrait-stage" data-reveal>
      <div class="portrait-frame">
        <div class="portrait-inner">
          <div class="portrait-placeholder">
            <div class="portrait-placeholder-badge">VR</div>
            <h3>Personal Portrait Frame</h3>
            <p>Upload your real professional photograph in the Admin Dashboard to feature it here.</p>
            <a class="btn btn-ghost" href="./admin.html#profile">Upload Photo in Admin →</a>
          </div>
        </div>
      </div>
      ${tagHtml}
    </div>`;
}

export function renderProjectCardMarkup(project) {
  const detailHref = `./project-details.html?id=${encodeURIComponent(project.id)}`;
  const techs = (project.technologies || []).slice(0, 5);
  const coverRef = project.coverImage || project.screenshots?.[0]?.url || './assets/images/projects/uiux-design-cover.svg';

  return `
    <article class="project-card" data-reveal>
      <a href="${detailHref}" class="project-card-media" aria-label="Open ${escapeHtml(project.title)} case study">
        <img
          data-media-src="${escapeHtml(coverRef)}"
          src="${coverRef.startsWith('idb://') ? '' : escapeHtml(coverRef)}"
          alt="${escapeHtml(project.title)}"
          loading="lazy"
        />
        <div class="project-card-meta-bar">
          <span class="pill pill-accent">${escapeHtml(project.category)}</span>
          <span class="pill">${escapeHtml(project.date)}</span>
        </div>
      </a>
      <div class="project-card-body">
        <h3 class="project-card-title">
          <a href="${detailHref}">${escapeHtml(project.title)}</a>
        </h3>
        <p class="project-card-summary">${escapeHtml(project.summary)}</p>
        <div class="tech-tags">
          ${techs.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-card-footer">
          <a class="card-link-primary" href="${detailHref}">View Case Study →</a>
          <div class="card-external-links">
            ${project.liveUrl ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ''}
            ${project.githubUrl ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
          </div>
        </div>
      </div>
    </article>`;
}

const NAV_ITEMS = [
  { href: './index.html', label: 'Home', id: 'home' },
  { href: './about.html', label: 'About', id: 'about' },
  { href: './projects.html', label: 'Projects', id: 'projects' },
  { href: './experience.html', label: 'Experience', id: 'experience' },
  { href: './skills.html', label: 'Skills', id: 'skills' },
  { href: './services.html', label: 'Services', id: 'services' },
  { href: './contact.html', label: 'Contact', id: 'contact' },
];

export function renderHeader(data, activePage) {
  const header = document.getElementById('site-header');
  if (!header) return;
  const b = data.branding;

  header.className = 'site-header';
  header.innerHTML = `
    <div class="container nav-inner">
      <a href="./index.html" class="brand-link">
        <span class="brand-mark">${escapeHtml(b.brandMark || 'VR.')}</span>
        <span>
          ${escapeHtml(b.brandFull || data.profile.name)}
          <span class="brand-name-sub">${escapeHtml(b.siteTagline || 'Portfolio')}</span>
        </span>
      </a>

      <ul class="nav-links" id="nav-links">
        ${NAV_ITEMS.map(
          (item) =>
            `<li><a href="${item.href}" class="${activePage === item.id ? 'active' : ''}">${item.label}</a></li>`,
        ).join('')}
      </ul>

      <div class="nav-actions">
        <a href="./admin.html" class="nav-admin-link" title="Open Portfolio Admin Dashboard">Admin</a>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="7" x2="21" y2="7"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="17" x2="21" y2="17"/>
          </svg>
        </button>
      </div>
    </div>`;

  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    navLinks.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) closeMenu();
    });
  }
}

export function renderFooter(data) {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  const year = new Date().getFullYear();

  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="./index.html" class="brand-link">
            <span class="brand-mark">${escapeHtml(data.branding.brandMark || 'VR.')}</span>
            <span>${escapeHtml(data.profile.name)}</span>
          </a>
          <p class="section-subtitle" style="margin-top: 14px; font-size: 0.92rem;">
            ${escapeHtml(data.profile.title)}
          </p>
          <div class="social-row" style="margin-top: 20px;">
            ${renderSocialLinksMarkup(data.contact.socials)}
          </div>
        </div>

        <div>
          <span class="eyebrow">Navigation</span>
          <ul class="footer-links">
            ${NAV_ITEMS.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join('')}
          </ul>
        </div>

        <div>
          <span class="eyebrow">Connect</span>
          <ul class="footer-links">
            <li><a href="mailto:${escapeHtml(data.contact.email)}">${escapeHtml(data.contact.email)}</a></li>
            <li><span>${escapeHtml(data.contact.phone)}</span></li>
            <li><span>${escapeHtml(data.contact.location)}</span></li>
            <li><a href="./admin.html">Admin Dashboard →</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${year} ${escapeHtml(data.profile.name)}. Built with precision &amp; minimalism.</span>
        <span>${escapeHtml(data.contact.availability)}</span>
      </div>
    </div>`;
}

function setupShellInteractions() {
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Page transition overlay
  if (!document.querySelector('.page-transition')) {
    const overlay = document.createElement('div');
    overlay.className = 'page-transition';
    document.body.appendChild(overlay);
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      link.target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return;
    }
    if (href.endsWith('.html') || href.includes('.html?')) {
      e.preventDefault();
      document.body.classList.add('is-transitioning');
      setTimeout(() => {
        window.location.href = href;
      }, 210);
    }
  });

  // Subtle desktop cursor glow
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !document.querySelector('.cursor-glow')) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    window.addEventListener(
      'mousemove',
      (e) => {
        glow.classList.add('active');
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      },
      { passive: true },
    );
  }
}

export async function initPublicPage(activePage, renderFn) {
  let data = getPortfolioData();
  applyPortfolioTheme(data);
  renderHeader(data, activePage);
  renderFooter(data);
  setupShellInteractions();

  await renderFn(data);
  await hydrateMediaElements(document);

  // Background cloud sync if Supabase is configured
  const synced = await syncPortfolioFromCloud();
  if (JSON.stringify(synced) !== JSON.stringify(data)) {
    data = synced;
    applyPortfolioTheme(data);
    renderHeader(data, activePage);
    renderFooter(data);
    await renderFn(data);
    await hydrateMediaElements(document);
  }
}
