/**
 * Dedicated Admin Studio Controller (admin.html)
 * Full CRUD over Profile, Photo, CV, Projects (+ multi-screenshot uploads),
 * Experience, Education, Skills, Services, Page Copy, Branding Colors,
 * Contact & Socials, and Supabase Cloud Sync / JSON Backup.
 */

import { DEFAULT_PORTFOLIO_DATA } from '../../data/default-content.js';
import { hydrateMediaElements, resolveMediaUrl } from '../core/media-db.js';
import {
  getPortfolioData,
  resetPortfolioToDefaults,
  savePortfolioData,
  storeUploadedFile,
  syncPortfolioFromCloud,
} from '../core/store.js';
import {
  getCloudConfig,
  getCloudSession,
  isCloudConfigured,
  saveCloudConfig,
  signInWithPassword,
  signOutCloud,
  verifyAdminSession,
} from '../core/supabase-client.js';
import { applyPortfolioTheme } from '../core/theme.js';
import { escapeHtml } from '../ui/layout.js';

let draft = getPortfolioData();
let verifiedAdminUser = null;
applyPortfolioTheme(draft);

function showToast(msg) {
  const el = document.getElementById('admin-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('visible'), 3000);
}

function updateCloudBanner() {
  const banner = document.getElementById('admin-mode-banner');
  const pill = document.getElementById('admin-status-pill');
  const configured = isCloudConfigured();
  const session = getCloudSession();

  if (configured && session && verifiedAdminUser) {
    banner.className = 'mode-banner cloud';
    banner.innerHTML = `
      <div>
        <strong>Authorized Admin Session (${escapeHtml(verifiedAdminUser.email || 'Admin')}):</strong> Supabase Auth &amp; Row Level Security active. Edits &amp; uploads persist across all devices.
      </div>
      <span class="pill pill-accent">Protected Cloud Mode</span>`;
    pill.textContent = verifiedAdminUser.email || 'Authorized Admin';
    pill.className = 'pill pill-accent';
  } else if (configured) {
    banner.className = 'mode-banner warning';
    banner.innerHTML = `
      <div>
        <strong>Supabase Configured — Sign In Required:</strong> Edits currently stay in local browser storage until you sign in under <em>8. Cloud Backend &amp; Backup</em>.
      </div>
      <button type="button" class="btn btn-ghost" data-jump-tab="cloud">Sign In →</button>`;
    pill.textContent = 'Local Preview (Signed Out)';
    pill.className = 'pill';
  } else {
    banner.className = 'mode-banner warning';
    banner.innerHTML = `
      <div>
        <strong>Local Browser Preview Mode (IndexedDB + localStorage):</strong> Great for editing and previewing on this device, but browser storage is <em>not</em> a secure multi-device production backend. Configure Supabase under <em>8. Cloud Backend &amp; Backup</em> for multi-device publishing.
      </div>
      <button type="button" class="btn btn-ghost" data-jump-tab="cloud">Configure Cloud →</button>`;
    pill.textContent = 'Local Preview Mode';
    pill.className = 'pill';
  }
}

function switchTab(tabId) {
  document.querySelectorAll('.admin-tab-btn').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
  });
  document.querySelectorAll('.admin-panel').forEach((p) => {
    p.classList.toggle('active', p.getAttribute('data-panel') === tabId);
  });
}

async function renderProfilePanel() {
  const p = draft.profile;
  document.getElementById('f-name').value = p.name || '';
  document.getElementById('f-badge').value = p.availabilityBadge || '';
  document.getElementById('f-title').value = p.title || '';
  document.getElementById('f-hero-intro').value = p.heroIntro || '';
  document.getElementById('f-about-lead').value = p.aboutLead || '';
  document.getElementById('f-about-body').value = p.aboutBody || '';
  document.getElementById('f-journey-title').value = p.journeyTitle || '';
  document.getElementById('f-journey-body').value = p.journeyBody || '';
  document.getElementById('f-interests').value = (p.interests || []).join(', ');
  document.getElementById('admin-cv-name').textContent = p.cvDataUrl
    ? `${p.cvFileName || 'Uploaded CV'} (Custom File Active)`
    : 'Auto-Generated HTML CV Fallback (Upload your PDF to replace)';

  const previewBox = document.getElementById('admin-photo-preview-box');
  if (p.profileImage) {
    const resolved = await resolveMediaUrl(p.profileImage);
    previewBox.innerHTML = `<img class="admin-thumb-preview" src="${escapeHtml(resolved || p.profileImage)}" alt="Profile preview" />`;
  } else {
    previewBox.innerHTML = `<div class="admin-thumb-preview" style="display:grid;place-items:center;color:var(--accent-primary);font-family:var(--font-display);font-weight:700;">NO PHOTO</div>`;
  }
}

function collectProfileInputs() {
  draft.profile.name = document.getElementById('f-name').value.trim();
  draft.profile.availabilityBadge = document.getElementById('f-badge').value.trim();
  draft.profile.title = document.getElementById('f-title').value.trim();
  draft.profile.heroIntro = document.getElementById('f-hero-intro').value.trim();
  draft.profile.aboutLead = document.getElementById('f-about-lead').value.trim();
  draft.profile.aboutBody = document.getElementById('f-about-body').value.trim();
  draft.profile.journeyTitle = document.getElementById('f-journey-title').value.trim();
  draft.profile.journeyBody = document.getElementById('f-journey-body').value.trim();
  draft.profile.interests = document
    .getElementById('f-interests')
    .value.split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

async function renderProjectsPanel() {
  const container = document.getElementById('admin-projects-list');
  container.innerHTML = draft.projects
    .map(
      (proj, idx) => `
      <div class="admin-card" data-proj-idx="${idx}">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <h3 style="font-size:1.18rem;">#${idx + 1} · ${escapeHtml(proj.title || 'Untitled Project')}</h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <label style="font-size:0.85rem;color:var(--text-secondary);display:flex;align-items:center;gap:6px;">
              <input type="checkbox" class="proj-featured" ${proj.featured ? 'checked' : ''} /> Featured on Home
            </label>
            <button type="button" class="btn btn-ghost proj-delete" style="color:#f87171;">Delete</button>
          </div>
        </div>

        <div class="admin-grid-2">
          <div class="form-field">
            <label>Project Title</label>
            <input class="form-input proj-title" type="text" value="${escapeHtml(proj.title)}" />
          </div>
          <div class="form-field">
            <label>Category</label>
            <input class="form-input proj-category" type="text" value="${escapeHtml(proj.category)}" />
          </div>
          <div class="form-field">
            <label>Date / Year</label>
            <input class="form-input proj-date" type="text" value="${escapeHtml(proj.date)}" />
          </div>
          <div class="form-field">
            <label>Technologies (comma-separated)</label>
            <input class="form-input proj-tech" type="text" value="${escapeHtml((proj.technologies || []).join(', '))}" />
          </div>
          <div class="form-field">
            <label>Live Demo URL</label>
            <input class="form-input proj-live" type="url" value="${escapeHtml(proj.liveUrl || '')}" />
          </div>
          <div class="form-field">
            <label>GitHub URL</label>
            <input class="form-input proj-github" type="url" value="${escapeHtml(proj.githubUrl || '')}" />
          </div>
        </div>

        <div class="form-field">
          <label>Card Summary</label>
          <textarea class="form-input proj-summary" rows="2">${escapeHtml(proj.summary)}</textarea>
        </div>
        <div class="form-field">
          <label>Full Description</label>
          <textarea class="form-input proj-desc" rows="3">${escapeHtml(proj.description)}</textarea>
        </div>

        <div class="admin-grid-2">
          <div class="form-field">
            <label>Case Study: Challenge</label>
            <textarea class="form-input proj-challenge" rows="2">${escapeHtml(proj.challenge || '')}</textarea>
          </div>
          <div class="form-field">
            <label>Case Study: Solution</label>
            <textarea class="form-input proj-solution" rows="2">${escapeHtml(proj.solution || '')}</textarea>
          </div>
        </div>
        <div class="form-field">
          <label>Case Study: Outcome</label>
          <textarea class="form-input proj-outcome" rows="2">${escapeHtml(proj.outcome || '')}</textarea>
        </div>

        <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border-subtle);">
          <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-bottom:14px;">
            <img
              class="admin-thumb-preview"
              style="width:160px;height:100px;"
              data-media-src="${escapeHtml(proj.coverImage)}"
              src="${proj.coverImage?.startsWith('idb://') ? '' : escapeHtml(proj.coverImage || '')}"
              alt=""
            />
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <label class="btn btn-secondary" style="cursor:pointer;">
                Upload Cover Image
                <input type="file" class="proj-cover-upload" accept="image/*" hidden />
              </label>
              <label class="btn btn-primary" style="cursor:pointer;">
                + Upload Multiple Screenshots
                <input type="file" class="proj-multi-upload" accept="image/*" multiple hidden />
              </label>
            </div>
          </div>

          <div class="screenshot-chip-grid">
            ${(proj.screenshots || [])
              .map(
                (shot, sIdx) => `
                <div class="screenshot-chip" data-shot-idx="${sIdx}">
                  <img data-media-src="${escapeHtml(shot.url)}" src="${shot.url?.startsWith('idb://') ? '' : escapeHtml(shot.url)}" alt="" />
                  <div style="padding: 6px 8px;">
                    <input class="form-input shot-caption" style="padding:5px 8px;font-size:0.78rem;" type="text" value="${escapeHtml(shot.caption || '')}" placeholder="Caption" />
                  </div>
                  <div class="screenshot-chip-actions">
                    <span>#${sIdx + 1}</span>
                    <button type="button" class="shot-remove" style="background:none;border:none;color:#f87171;cursor:pointer;">Remove</button>
                  </div>
                </div>`,
              )
              .join('')}
          </div>
        </div>
      </div>`,
    )
    .join('');

  await hydrateMediaElements(container);

  container.querySelectorAll('[data-proj-idx]').forEach((card) => {
    const idx = Number(card.getAttribute('data-proj-idx'));
    const proj = draft.projects[idx];

    card.querySelector('.proj-delete').addEventListener('click', () => {
      draft.projects.splice(idx, 1);
      renderProjectsPanel();
    });

    card.querySelector('.proj-cover-upload').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const uploaded = await storeUploadedFile(file, 'projects');
      proj.coverImage = uploaded.ref;
      await renderProjectsPanel();
      showToast('Cover image updated. Click "Save All Changes" to publish.');
    });

    card.querySelector('.proj-multi-upload').addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      proj.screenshots = proj.screenshots || [];
      for (const file of files) {
        const uploaded = await storeUploadedFile(file, 'projects');
        proj.screenshots.push({ url: uploaded.ref, caption: file.name.replace(/\.[^.]+$/, '') });
      }
      await renderProjectsPanel();
      showToast(`Added ${files.length} screenshot(s). Click "Save All Changes" to publish.`);
    });

    card.querySelectorAll('.shot-remove').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sIdx = Number(btn.closest('[data-shot-idx]').getAttribute('data-shot-idx'));
        proj.screenshots.splice(sIdx, 1);
        renderProjectsPanel();
      });
    });
  });
}

function collectProjectsInputs() {
  document.querySelectorAll('[data-proj-idx]').forEach((card) => {
    const idx = Number(card.getAttribute('data-proj-idx'));
    const proj = draft.projects[idx];
    if (!proj) return;
    proj.title = card.querySelector('.proj-title').value.trim();
    proj.category = card.querySelector('.proj-category').value.trim();
    proj.date = card.querySelector('.proj-date').value.trim();
    proj.featured = card.querySelector('.proj-featured').checked;
    proj.technologies = card
      .querySelector('.proj-tech')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    proj.liveUrl = card.querySelector('.proj-live').value.trim();
    proj.githubUrl = card.querySelector('.proj-github').value.trim();
    proj.summary = card.querySelector('.proj-summary').value.trim();
    proj.description = card.querySelector('.proj-desc').value.trim();
    proj.challenge = card.querySelector('.proj-challenge').value.trim();
    proj.solution = card.querySelector('.proj-solution').value.trim();
    proj.outcome = card.querySelector('.proj-outcome').value.trim();
    card.querySelectorAll('[data-shot-idx]').forEach((chip) => {
      const sIdx = Number(chip.getAttribute('data-shot-idx'));
      if (proj.screenshots?.[sIdx]) {
        proj.screenshots[sIdx].caption = chip.querySelector('.shot-caption').value.trim();
      }
    });
  });
}

function renderExperienceAndEducation() {
  const expEl = document.getElementById('admin-experience-list');
  expEl.innerHTML = draft.experience
    .map(
      (exp, idx) => `
      <div class="admin-card" data-exp-idx="${idx}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong>${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)}</strong>
          <button type="button" class="btn btn-ghost exp-del" style="color:#f87171;">Delete</button>
        </div>
        <div class="admin-grid-2">
          <div class="form-field"><label>Role</label><input class="form-input exp-role" value="${escapeHtml(exp.role)}" /></div>
          <div class="form-field"><label>Organization</label><input class="form-input exp-org" value="${escapeHtml(exp.organization)}" /></div>
          <div class="form-field"><label>Period</label><input class="form-input exp-period" value="${escapeHtml(exp.period)}" /></div>
          <div class="form-field"><label>Type</label><input class="form-input exp-type" value="${escapeHtml(exp.type || '')}" /></div>
        </div>
        <div class="form-field"><label>Description</label><textarea class="form-input exp-desc" rows="2">${escapeHtml(exp.description)}</textarea></div>
        <div class="form-field"><label>Highlights (one per line)</label><textarea class="form-input exp-hi" rows="3">${escapeHtml((exp.highlights || []).join('\n'))}</textarea></div>
      </div>`,
    )
    .join('');

  expEl.querySelectorAll('.exp-del').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.closest('[data-exp-idx]').getAttribute('data-exp-idx'));
      draft.experience.splice(idx, 1);
      renderExperienceAndEducation();
    });
  });

  const eduEl = document.getElementById('admin-education-list');
  eduEl.innerHTML = draft.education
    .map(
      (ed, idx) => `
      <div class="admin-card" data-edu-idx="${idx}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong>${escapeHtml(ed.degree)}</strong>
          <button type="button" class="btn btn-ghost edu-del" style="color:#f87171;">Delete</button>
        </div>
        <div class="admin-grid-2">
          <div class="form-field"><label>Degree</label><input class="form-input edu-deg" value="${escapeHtml(ed.degree)}" /></div>
          <div class="form-field"><label>Institution</label><input class="form-input edu-inst" value="${escapeHtml(ed.institution)}" /></div>
          <div class="form-field"><label>Period</label><input class="form-input edu-period" value="${escapeHtml(ed.period)}" /></div>
          <div class="form-field"><label>Location</label><input class="form-input edu-loc" value="${escapeHtml(ed.location)}" /></div>
        </div>
        <div class="form-field"><label>Description</label><textarea class="form-input edu-desc" rows="2">${escapeHtml(ed.description)}</textarea></div>
        <div class="form-field"><label>Coursework Highlights (comma-separated)</label><input class="form-input edu-hi" value="${escapeHtml((ed.highlights || []).join(', '))}" /></div>
      </div>`,
    )
    .join('');

  eduEl.querySelectorAll('.edu-del').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.closest('[data-edu-idx]').getAttribute('data-edu-idx'));
      draft.education.splice(idx, 1);
      renderExperienceAndEducation();
    });
  });
}

function collectExperienceAndEducation() {
  document.querySelectorAll('[data-exp-idx]').forEach((card) => {
    const idx = Number(card.getAttribute('data-exp-idx'));
    const exp = draft.experience[idx];
    if (!exp) return;
    exp.role = card.querySelector('.exp-role').value.trim();
    exp.organization = card.querySelector('.exp-org').value.trim();
    exp.period = card.querySelector('.exp-period').value.trim();
    exp.type = card.querySelector('.exp-type').value.trim();
    exp.description = card.querySelector('.exp-desc').value.trim();
    exp.highlights = card
      .querySelector('.exp-hi')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  });

  document.querySelectorAll('[data-edu-idx]').forEach((card) => {
    const idx = Number(card.getAttribute('data-edu-idx'));
    const ed = draft.education[idx];
    if (!ed) return;
    ed.degree = card.querySelector('.edu-deg').value.trim();
    ed.institution = card.querySelector('.edu-inst').value.trim();
    ed.period = card.querySelector('.edu-period').value.trim();
    ed.location = card.querySelector('.edu-loc').value.trim();
    ed.description = card.querySelector('.edu-desc').value.trim();
    ed.highlights = card
      .querySelector('.edu-hi')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  });
}

function renderSkillsAndServices() {
  const renderSkillBucket = (elId, arr, key) => {
    const el = document.getElementById(elId);
    el.innerHTML = arr
      .map(
        (sk, idx) => `
        <div class="admin-grid-2" data-skill-key="${key}" data-skill-idx="${idx}" style="align-items:end;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--border-subtle);">
          <div class="form-field" style="margin:0;"><label>Skill Name</label><input class="form-input sk-name" value="${escapeHtml(sk.name)}" /></div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end;">
            <div class="form-field" style="margin:0;flex:1;min-width:140px;"><label>Note</label><input class="form-input sk-note" value="${escapeHtml(sk.note || '')}" /></div>
            <div class="form-field" style="margin:0;width:84px;"><label>%</label><input class="form-input sk-lvl" type="number" min="10" max="100" value="${Number(sk.level || 85)}" /></div>
            <button type="button" class="btn btn-ghost sk-del" style="color:#f87171;">✕</button>
          </div>
        </div>`,
      )
      .join('');

    el.querySelectorAll('.sk-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('[data-skill-idx]');
        draft.skills[key].splice(Number(row.getAttribute('data-skill-idx')), 1);
        renderSkillsAndServices();
      });
    });
  };

  renderSkillBucket('admin-tech-skills-list', draft.skills.technical, 'technical');
  renderSkillBucket('admin-creative-skills-list', draft.skills.creative, 'creative');

  const srvEl = document.getElementById('admin-services-list');
  srvEl.innerHTML = draft.services
    .map(
      (srv, idx) => `
      <div class="admin-card" data-srv-idx="${idx}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong>${escapeHtml(srv.number)} · ${escapeHtml(srv.title)}</strong>
          <button type="button" class="btn btn-ghost srv-del" style="color:#f87171;">Delete</button>
        </div>
        <div class="admin-grid-2">
          <div class="form-field"><label>Number</label><input class="form-input srv-num" value="${escapeHtml(srv.number)}" /></div>
          <div class="form-field"><label>Service Title</label><input class="form-input srv-title" value="${escapeHtml(srv.title)}" /></div>
        </div>
        <div class="form-field"><label>Description</label><textarea class="form-input srv-desc" rows="2">${escapeHtml(srv.description)}</textarea></div>
        <div class="form-field"><label>Deliverables (comma-separated)</label><input class="form-input srv-deliv" value="${escapeHtml((srv.deliverables || []).join(', '))}" /></div>
      </div>`,
    )
    .join('');

  srvEl.querySelectorAll('.srv-del').forEach((btn) => {
    btn.addEventListener('click', () => {
      draft.services.splice(Number(btn.closest('[data-srv-idx]').getAttribute('data-srv-idx')), 1);
      renderSkillsAndServices();
    });
  });
}

function collectSkillsAndServices() {
  document.querySelectorAll('[data-skill-idx]').forEach((row) => {
    const key = row.getAttribute('data-skill-key');
    const idx = Number(row.getAttribute('data-skill-idx'));
    const sk = draft.skills[key]?.[idx];
    if (!sk) return;
    sk.name = row.querySelector('.sk-name').value.trim();
    sk.note = row.querySelector('.sk-note').value.trim();
    sk.level = Number(row.querySelector('.sk-lvl').value || 85);
  });

  document.querySelectorAll('[data-srv-idx]').forEach((card) => {
    const idx = Number(card.getAttribute('data-srv-idx'));
    const srv = draft.services[idx];
    if (!srv) return;
    srv.number = card.querySelector('.srv-num').value.trim();
    srv.title = card.querySelector('.srv-title').value.trim();
    srv.description = card.querySelector('.srv-desc').value.trim();
    srv.deliverables = card
      .querySelector('.srv-deliv')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  });
}

function renderPageCopyPanel() {
  const container = document.getElementById('admin-pagecopy-fields');
  container.innerHTML = Object.entries(draft.pageCopy)
    .map(
      ([key, val]) => `
      <div class="form-field">
        <label for="pc-${key}">${escapeHtml(key)}</label>
        <input id="pc-${key}" data-pagecopy-key="${key}" class="form-input" value="${escapeHtml(val)}" />
      </div>`,
    )
    .join('');
}

function collectPageCopy() {
  document.querySelectorAll('[data-pagecopy-key]').forEach((input) => {
    draft.pageCopy[input.getAttribute('data-pagecopy-key')] = input.value.trim();
  });
}

function renderBrandingPanel() {
  const b = draft.branding;
  document.getElementById('b-mark').value = b.brandMark || '';
  document.getElementById('b-full').value = b.brandFull || '';
  document.getElementById('b-tagline').value = b.siteTagline || '';
  document.getElementById('c-bg').value = b.bgColor || '#070A11';
  document.getElementById('c-sec').value = b.secondaryColor || '#101827';
  document.getElementById('c-acc').value = b.accentColor || '#00D9FF';
  document.getElementById('c-acc2').value = b.secondaryAccentColor || '#3478F6';
  document.getElementById('c-txt').value = b.primaryTextColor || '#FFFFFF';
  document.getElementById('c-txt2').value = b.secondaryTextColor || '#A0AAB9';
}

function collectBranding() {
  draft.branding.brandMark = document.getElementById('b-mark').value.trim();
  draft.branding.brandFull = document.getElementById('b-full').value.trim();
  draft.branding.siteTagline = document.getElementById('b-tagline').value.trim();
  draft.branding.bgColor = document.getElementById('c-bg').value;
  draft.branding.secondaryColor = document.getElementById('c-sec').value;
  draft.branding.accentColor = document.getElementById('c-acc').value;
  draft.branding.secondaryAccentColor = document.getElementById('c-acc2').value;
  draft.branding.primaryTextColor = document.getElementById('c-txt').value;
  draft.branding.secondaryTextColor = document.getElementById('c-txt2').value;
  applyPortfolioTheme(draft);
}

function renderContactPanel() {
  const c = draft.contact;
  document.getElementById('ct-email').value = c.email || '';
  document.getElementById('ct-phone').value = c.phone || '';
  document.getElementById('ct-location').value = c.location || '';
  document.getElementById('ct-avail').value = c.availability || '';
  document.getElementById('ct-note').value = c.responseNote || '';

  const list = document.getElementById('admin-socials-list');
  list.innerHTML = c.socials
    .map(
      (soc, idx) => `
      <div class="admin-grid-2" data-soc-idx="${idx}" style="align-items:end;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
        <div class="form-field" style="margin:0;"><label>Platform Label</label><input class="form-input soc-label" value="${escapeHtml(soc.label)}" /></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end;">
          <div class="form-field" style="margin:0;flex:1;min-width:160px;"><label>URL</label><input class="form-input soc-url" value="${escapeHtml(soc.url)}" /></div>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:5px;padding-bottom:10px;">
            <input type="checkbox" class="soc-enabled" ${soc.enabled !== false ? 'checked' : ''} /> Show
          </label>
          <button type="button" class="btn btn-ghost soc-del" style="color:#f87171;">✕</button>
        </div>
      </div>`,
    )
    .join('');

  list.querySelectorAll('.soc-del').forEach((btn) => {
    btn.addEventListener('click', () => {
      draft.contact.socials.splice(Number(btn.closest('[data-soc-idx]').getAttribute('data-soc-idx')), 1);
      renderContactPanel();
    });
  });
}

function collectContact() {
  draft.contact.email = document.getElementById('ct-email').value.trim();
  draft.contact.phone = document.getElementById('ct-phone').value.trim();
  draft.contact.location = document.getElementById('ct-location').value.trim();
  draft.contact.availability = document.getElementById('ct-avail').value.trim();
  draft.contact.responseNote = document.getElementById('ct-note').value.trim();
  document.querySelectorAll('[data-soc-idx]').forEach((row) => {
    const idx = Number(row.getAttribute('data-soc-idx'));
    const soc = draft.contact.socials[idx];
    if (!soc) return;
    soc.label = row.querySelector('.soc-label').value.trim();
    soc.url = row.querySelector('.soc-url').value.trim();
    soc.enabled = row.querySelector('.soc-enabled').checked;
  });
}

function renderCloudPanel() {
  const cfg = getCloudConfig();
  document.getElementById('sb-url').value = cfg.url || '';
  document.getElementById('sb-key').value = cfg.anonKey || '';
  document.getElementById('sb-bucket').value = cfg.bucket || 'portfolio-media';
}

function collectAllInputs() {
  collectProfileInputs();
  collectProjectsInputs();
  collectExperienceAndEducation();
  collectSkillsAndServices();
  collectPageCopy();
  collectBranding();
  collectContact();
}

async function renderAll() {
  updateCloudBanner();
  await renderProfilePanel();
  await renderProjectsPanel();
  renderExperienceAndEducation();
  renderSkillsAndServices();
  renderPageCopyPanel();
  renderBrandingPanel();
  renderContactPanel();
  renderCloudPanel();
  document.getElementById('admin-brand-mark').textContent = draft.branding.brandMark || 'VR.';
}

function bindEvents() {
  document.getElementById('admin-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (btn) switchTab(btn.getAttribute('data-tab'));
  });

  document.getElementById('admin-mode-banner').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump-tab]');
    if (btn) switchTab(btn.getAttribute('data-jump-tab'));
  });

  document.getElementById('profile-photo-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const uploaded = await storeUploadedFile(file, 'profile');
    draft.profile.profileImage = uploaded.ref;
    await renderProfilePanel();
    showToast('Profile photograph uploaded! Click "Save All Changes".');
  });

  document.getElementById('profile-photo-clear').addEventListener('click', async () => {
    draft.profile.profileImage = '';
    await renderProfilePanel();
    showToast('Reverted to editable portrait placeholder.');
  });

  document.getElementById('cv-file-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const uploaded = await storeUploadedFile(file, 'cv');
    draft.profile.cvDataUrl = uploaded.ref;
    draft.profile.cvFileName = file.name;
    await renderProfilePanel();
    showToast('CV file uploaded! Click "Save All Changes".');
  });

  document.getElementById('cv-file-clear').addEventListener('click', async () => {
    draft.profile.cvDataUrl = '';
    draft.profile.cvFileName = 'Vinod_Rukshan_CV.html';
    await renderProfilePanel();
    showToast('Reverted to auto-generated CV.');
  });

  document.getElementById('add-project-btn').addEventListener('click', async () => {
    collectProjectsInputs();
    draft.projects.unshift({
      id: `project-${Date.now()}`,
      title: 'New Portfolio Project',
      category: 'Software & Web',
      date: String(new Date().getFullYear()),
      featured: true,
      summary: 'Brief overview of the project problem and solution.',
      description: 'Detailed case study description.',
      challenge: '',
      solution: '',
      outcome: '',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      coverImage: './assets/images/projects/uiux-design-cover.svg',
      screenshots: [{ url: './assets/images/projects/uiux-design-cover.svg', caption: 'Initial Preview' }],
      liveUrl: '',
      githubUrl: '',
    });
    await renderProjectsPanel();
    showToast('New project added at top of list.');
  });

  document.getElementById('add-exp-btn').addEventListener('click', () => {
    collectExperienceAndEducation();
    draft.experience.unshift({
      id: `exp-${Date.now()}`,
      role: 'New Role',
      organization: 'Organization Name',
      period: '2026 – Present',
      type: 'Experience',
      description: 'Summary of responsibilities and achievements.',
      highlights: [],
    });
    renderExperienceAndEducation();
  });

  document.getElementById('add-edu-btn').addEventListener('click', () => {
    collectExperienceAndEducation();
    draft.education.push({
      id: `edu-${Date.now()}`,
      degree: 'Degree / Certification',
      institution: 'Institution Name',
      period: '2026',
      location: 'Sri Lanka',
      description: 'Overview of studies.',
      highlights: [],
    });
    renderExperienceAndEducation();
  });

  document.getElementById('add-tech-skill-btn').addEventListener('click', () => {
    collectSkillsAndServices();
    draft.skills.technical.push({ id: `sk-${Date.now()}`, name: 'New Skill', level: 85, note: 'Core competency' });
    renderSkillsAndServices();
  });

  document.getElementById('add-creative-skill-btn').addEventListener('click', () => {
    collectSkillsAndServices();
    draft.skills.creative.push({ id: `sk-${Date.now()}`, name: 'New Design Skill', level: 85, note: 'Creative workflow' });
    renderSkillsAndServices();
  });

  document.getElementById('add-service-btn').addEventListener('click', () => {
    collectSkillsAndServices();
    draft.services.push({
      id: `srv-${Date.now()}`,
      number: `0${draft.services.length + 1}`,
      title: 'New Service',
      description: 'Service overview.',
      deliverables: ['Deliverable 1'],
    });
    renderSkillsAndServices();
  });

  document.getElementById('add-social-btn').addEventListener('click', () => {
    collectContact();
    draft.contact.socials.push({ id: `soc-${Date.now()}`, label: 'Website', url: 'https://', enabled: true });
    renderContactPanel();
  });

  document.getElementById('reset-colors-btn').addEventListener('click', () => {
    draft.branding = { ...DEFAULT_PORTFOLIO_DATA.branding };
    renderBrandingPanel();
    applyPortfolioTheme(draft);
    showToast('Default futuristic palette restored.');
  });

  document.getElementById('admin-save-all').addEventListener('click', async () => {
    try {
      collectAllInputs();
      const result = await savePortfolioData(draft);
      document.getElementById('admin-brand-mark').textContent = draft.branding.brandMark || 'VR.';
      const iframe = document.getElementById('admin-preview-iframe');
      if (iframe && document.getElementById('admin-preview-box').style.display !== 'none') {
        iframe.contentWindow?.location.reload();
      }
      showToast(result.mode === 'cloud' ? 'Published to Supabase Cloud & Local!' : 'Saved to Local Browser Storage!');
    } catch (err) {
      showToast(`Save error: ${err.message}`);
    }
  });

  // Preview Drawer
  const previewBox = document.getElementById('admin-preview-box');
  const previewFrame = document.getElementById('admin-preview-iframe');
  const previewSelect = document.getElementById('preview-page-select');

  document.getElementById('admin-preview-toggle').addEventListener('click', () => {
    const visible = previewBox.style.display !== 'none';
    previewBox.style.display = visible ? 'none' : 'block';
    if (!visible) {
      previewFrame.src = previewSelect.value;
      previewBox.scrollIntoView({ behavior: 'smooth' });
    }
  });

  previewSelect.addEventListener('change', () => {
    previewFrame.src = previewSelect.value;
  });

  document.getElementById('preview-refresh-btn').addEventListener('click', () => {
    previewFrame.src = previewSelect.value;
  });

  // Cloud Config & Auth
  document.getElementById('sb-save-cfg').addEventListener('click', () => {
    saveCloudConfig({
      url: document.getElementById('sb-url').value,
      anonKey: document.getElementById('sb-key').value,
      bucket: document.getElementById('sb-bucket').value,
    });
    updateCloudBanner();
    showToast('Supabase connection settings saved.');
  });

  document.getElementById('sb-signin-btn').addEventListener('click', async () => {
    try {
      const email = document.getElementById('sb-email').value.trim();
      const pass = document.getElementById('sb-pass').value;
      await signInWithPassword(email, pass);
      updateCloudBanner();
      showToast('Signed in to Supabase Admin!');
    } catch (err) {
      showToast(`Sign in failed: ${err.message}`);
    }
  });

  async function handleSecureLogout() {
    await signOutCloud();
    verifiedAdminUser = null;
    document.getElementById('admin-shell')?.setAttribute('hidden', '');
    window.location.replace('./admin.html?auth=login');
  }

  document.getElementById('admin-logout-btn')?.addEventListener('click', handleSecureLogout);
  document.getElementById('sb-signout-btn').addEventListener('click', handleSecureLogout);

  document.getElementById('sb-pull-btn').addEventListener('click', async () => {
    draft = await syncPortfolioFromCloud();
    await renderAll();
    showToast('Pulled latest portfolio data from cloud.');
  });

  // Export / Import / Reset
  document.getElementById('export-json-btn').addEventListener('click', () => {
    collectAllInputs();
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vinod-rukshan-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  document.getElementById('import-json-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      draft = parsed;
      await savePortfolioData(draft);
      await renderAll();
      showToast('Portfolio JSON imported and saved!');
    } catch {
      showToast('Invalid JSON backup file.');
    }
  });

  document.getElementById('reset-all-btn').addEventListener('click', async () => {
    if (!confirm('Reset all portfolio text, images, and theme settings back to defaults?')) return;
    draft = await resetPortfolioToDefaults();
    await renderAll();
    showToast('All portfolio data reset to defaults.');
  });
}

function showAdminLoginScreen(reason, errorDetail = '') {
  const gate = document.getElementById('admin-auth-gate');
  const shell = document.getElementById('admin-shell');
  const checking = document.getElementById('auth-checking-state');
  const form = document.getElementById('admin-login-form');
  const errorBox = document.getElementById('gate-error');
  const cloudDetails = document.getElementById('gate-cloud-details');

  shell.setAttribute('hidden', '');
  gate.removeAttribute('hidden');
  checking.setAttribute('hidden', '');
  form.removeAttribute('hidden');

  const cfg = getCloudConfig();
  document.getElementById('gate-sb-url').value = cfg.url || '';
  document.getElementById('gate-sb-key').value = cfg.anonKey || '';
  document.getElementById('gate-sb-bucket').value = cfg.bucket || 'portfolio-media';

  if (cfg.fromEnv) {
    cloudDetails.setAttribute('hidden', '');
  } else if (!isCloudConfigured()) {
    cloudDetails.open = true;
    errorBox.textContent =
      'Supabase connection is not configured yet. Enter your Supabase Project URL and Anon Key below, or set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.';
    errorBox.removeAttribute('hidden');
  } else if (reason === 'not_admin') {
    errorBox.textContent =
      'Access denied: your account is not registered as an authorized administrator.';
    errorBox.removeAttribute('hidden');
  } else if (reason === 'invalid_session') {
    errorBox.textContent = 'Your administrator session expired. Please sign in again.';
    errorBox.removeAttribute('hidden');
  } else if (reason === 'verification_error' && errorDetail) {
    errorBox.textContent = errorDetail;
    errorBox.removeAttribute('hidden');
  }

  document.getElementById('gate-save-cfg-btn').addEventListener('click', () => {
    saveCloudConfig({
      url: document.getElementById('gate-sb-url').value,
      anonKey: document.getElementById('gate-sb-key').value,
      bucket: document.getElementById('gate-sb-bucket').value,
    });
    errorBox.setAttribute('hidden', '');
    showToast('Supabase connection settings saved. Sign in below.');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('gate-submit-btn');
    const email = document.getElementById('gate-email').value.trim();
    const pass = document.getElementById('gate-password').value;

    errorBox.setAttribute('hidden', '');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing In…';

    try {
      await signInWithPassword(email, pass);
      window.location.replace('./admin.html');
    } catch (err) {
      errorBox.textContent = err.message || 'Authentication failed.';
      errorBox.removeAttribute('hidden');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  });
}

(async function init() {
  const params = new URLSearchParams(window.location.search);
  const authResult = await verifyAdminSession();

  if (!authResult.authorized) {
    if (params.get('auth') !== 'login') {
      const target = new URL('./admin.html', window.location.href);
      target.searchParams.set('auth', 'login');
      window.location.replace(target.toString());
      return;
    }
    showAdminLoginScreen(authResult.reason, authResult.error);
    return;
  }

  if (params.get('auth') === 'login') {
    window.history.replaceState({}, '', './admin.html');
  }

  verifiedAdminUser = authResult.user;
  document.getElementById('admin-auth-gate')?.setAttribute('hidden', '');
  document.getElementById('admin-shell')?.removeAttribute('hidden');

  draft = await syncPortfolioFromCloud();
  applyPortfolioTheme(draft);
  await renderAll();
  bindEvents();
})();
