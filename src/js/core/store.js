/**
 * Centralized Portfolio State Store
 * - Merges defaults cleanly with saved edits
 * - Persists structured content in localStorage for instant rendering
 * - Syncs with Supabase Cloud when configured
 * - Handles local IndexedDB or Cloud Storage uploads for profile photos, screenshots & CVs
 */

import { DEFAULT_PORTFOLIO_DATA } from '../../data/default-content.js';
import {
  clearAllLocalMedia,
  getLocalMediaRecord,
  isIdbRef,
  resolveMediaUrl,
  saveLocalMedia,
} from './media-db.js';
import {
  fetchPortfolioStateFromCloud,
  getCloudSession,
  isCloudConfigured,
  pushPortfolioStateToCloud,
  uploadFileToCloudStorage,
} from './supabase-client.js';

const STATE_STORAGE_KEY = 'vr_portfolio_state_v1';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function mergeDeep(base, override) {
  if (!override || typeof override !== 'object') return clone(base);
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const key of Object.keys(override)) {
    const val = override[key];
    if (
      val &&
      typeof val === 'object' &&
      !Array.isArray(val) &&
      base[key] &&
      typeof base[key] === 'object' &&
      !Array.isArray(base[key])
    ) {
      out[key] = mergeDeep(base[key], val);
    } else if (val !== undefined) {
      out[key] = val;
    }
  }
  return out;
}

export function getPortfolioData() {
  try {
    const raw = localStorage.getItem(STATE_STORAGE_KEY);
    if (!raw) return clone(DEFAULT_PORTFOLIO_DATA);
    const parsed = JSON.parse(raw);
    return mergeDeep(DEFAULT_PORTFOLIO_DATA, parsed);
  } catch {
    return clone(DEFAULT_PORTFOLIO_DATA);
  }
}

export function savePortfolioDataLocally(nextData) {
  const merged = mergeDeep(DEFAULT_PORTFOLIO_DATA, nextData);
  localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(merged));
  window.dispatchEvent(new CustomEvent('vr:portfolio-updated', { detail: merged }));
  return merged;
}

export async function savePortfolioData(nextData) {
  const saved = savePortfolioDataLocally(nextData);
  if (isCloudConfigured() && getCloudSession()) {
    await pushPortfolioStateToCloud(saved);
    return { data: saved, mode: 'cloud' };
  }
  return { data: saved, mode: 'local' };
}

export async function syncPortfolioFromCloud() {
  if (!isCloudConfigured()) return getPortfolioData();
  try {
    const cloudData = await fetchPortfolioStateFromCloud();
    if (cloudData) {
      return savePortfolioDataLocally(cloudData);
    }
  } catch (err) {
    console.warn('Cloud sync skipped:', err.message);
  }
  return getPortfolioData();
}

export async function resetPortfolioToDefaults() {
  localStorage.removeItem(STATE_STORAGE_KEY);
  await clearAllLocalMedia();
  const fresh = clone(DEFAULT_PORTFOLIO_DATA);
  window.dispatchEvent(new CustomEvent('vr:portfolio-updated', { detail: fresh }));
  return fresh;
}

/**
 * Uploads an image or CV file:
 * - Uses Supabase Storage when authenticated in Cloud Mode
 * - Falls back cleanly to IndexedDB local storage in Local Preview Mode
 */
export async function storeUploadedFile(file, folder = 'media') {
  if (isCloudConfigured() && getCloudSession()) {
    const publicUrl = await uploadFileToCloudStorage(file, folder);
    return { ref: publicUrl, previewUrl: publicUrl, mode: 'cloud', name: file.name };
  }
  const local = await saveLocalMedia(file, folder);
  return { ref: local.ref, previewUrl: local.url, mode: 'local', name: local.name };
}

/**
 * Downloads the uploaded CV (if present) or generates a clean, printable HTML resume
 * populated directly from Vinod Rukshan's centralized portfolio data.
 */
export async function triggerCvDownload(data) {
  const profile = data.profile;
  const ref = profile.cvDataUrl;

  if (ref) {
    if (isIdbRef(ref)) {
      const record = await getLocalMediaRecord(ref);
      if (record?.blob) {
        const url = URL.createObjectURL(record.blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = profile.cvFileName || record.name || 'Vinod_Rukshan_CV';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return;
      }
    } else {
      const url = await resolveMediaUrl(ref);
      if (url) {
        const a = document.createElement('a');
        a.href = url;
        a.download = profile.cvFileName || 'Vinod_Rukshan_CV';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
    }
  }

  // Fallback: generate a clean, structured HTML CV document from live portfolio data
  const resumeHtml = buildPrintableCvHtml(data);
  const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, '_')}_CV.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPrintableCvHtml(data) {
  const { profile, education, experience, skills, projects, contact } = data;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(profile.name)} — Curriculum Vitae</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #111827; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0; font-size: 28px; letter-spacing: 0.04em; }
  .title { color: #0284c7; font-weight: 600; margin: 4px 0 12px; }
  .meta { font-size: 13px; color: #4b5563; border-bottom: 2px solid #e5e7eb; padding-bottom: 14px; margin-bottom: 22px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.12em; color: #0284c7; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; margin-top: 24px; }
  .item { margin-bottom: 14px; }
  .item-head { display: flex; justify-content: space-between; font-weight: 600; }
  .sub { font-size: 13px; color: #4b5563; }
  ul { margin: 6px 0 0 18px; padding: 0; font-size: 14px; }
  .tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .tag { font-size: 12px; background: #f3f4f6; padding: 3px 9px; border-radius: 4px; }
</style>
</head>
<body>
  <h1>${escapeHtml(profile.name)}</h1>
  <div class="title">${escapeHtml(profile.title)}</div>
  <div class="meta">${escapeHtml(contact.email)} · ${escapeHtml(contact.phone)} · ${escapeHtml(contact.location)}</div>
  <p>${escapeHtml(profile.aboutLead)} ${escapeHtml(profile.aboutBody)}</p>

  <h2>Education</h2>
  ${education
    .map(
      (ed) => `<div class="item">
        <div class="item-head"><span>${escapeHtml(ed.degree)}</span><span>${escapeHtml(ed.period)}</span></div>
        <div class="sub">${escapeHtml(ed.institution)} — ${escapeHtml(ed.location)}</div>
        <p>${escapeHtml(ed.description)}</p>
      </div>`,
    )
    .join('')}

  <h2>Experience</h2>
  ${experience
    .map(
      (exp) => `<div class="item">
        <div class="item-head"><span>${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)}</span><span>${escapeHtml(exp.period)}</span></div>
        <p>${escapeHtml(exp.description)}</p>
        ${exp.highlights?.length ? `<ul>${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>` : ''}
      </div>`,
    )
    .join('')}

  <h2>Selected Projects</h2>
  ${projects
    .map(
      (p) => `<div class="item">
        <div class="item-head"><span>${escapeHtml(p.title)} (${escapeHtml(p.category)})</span><span>${escapeHtml(p.date)}</span></div>
        <div>${escapeHtml(p.summary)}</div>
      </div>`,
    )
    .join('')}

  <h2>Skills</h2>
  <div class="tags">
    ${[...skills.technical, ...skills.creative]
      .map((s) => `<span class="tag">${escapeHtml(s.name)}</span>`)
      .join('')}
  </div>
</body>
</html>`;
}
