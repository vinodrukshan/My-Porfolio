import { isCloudConfigured, submitContactMessageToCloud } from '../core/supabase-client.js';
import { runPageAnimations } from '../ui/animations.js';
import { escapeHtml, initPublicPage, renderSocialLinksMarkup } from '../ui/layout.js';

initPublicPage('contact', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const { contact, pageCopy } = data;

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Get in Touch</span>
        <h1 class="text-gradient" data-hero-animate>${escapeHtml(pageCopy.contactPageTitle)}</h1>
        <p data-hero-animate>${escapeHtml(pageCopy.contactPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <div style="display: grid; gap: 20px;">
          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Direct Details</span>
            <h2 style="font-size: 1.6rem; margin: 12px 0 18px;">Reach Out Directly</h2>

            <div style="display: grid; gap: 16px;">
              <div>
                <div class="case-meta-label">Email</div>
                <a href="mailto:${escapeHtml(contact.email)}" style="color: var(--accent-primary); font-weight: 600;">${escapeHtml(contact.email)}</a>
              </div>
              <div>
                <div class="case-meta-label">Phone</div>
                <span>${escapeHtml(contact.phone)}</span>
              </div>
              <div>
                <div class="case-meta-label">Location</div>
                <span>${escapeHtml(contact.location)}</span>
              </div>
              <div>
                <div class="case-meta-label">Availability</div>
                <span>${escapeHtml(contact.availability)}</span>
              </div>
            </div>

            <div class="social-row" style="margin-top: 24px;">
              ${renderSocialLinksMarkup(contact.socials)}
            </div>
          </article>
        </div>

        <article class="surface-card info-panel" data-reveal>
          <span class="eyebrow">Inquiry Form</span>
          <h2 style="font-size: 1.6rem; margin: 12px 0 8px;">Send a Message</h2>
          <p style="margin: 0 0 22px; color: var(--text-secondary); font-size: 0.92rem;">${escapeHtml(contact.responseNote)}</p>

          <form id="contact-form">
            <div class="form-field">
              <label for="c-name">Your Name</label>
              <input id="c-name" class="form-input" type="text" required placeholder="e.g. Nimal Silva" />
            </div>
            <div class="form-field">
              <label for="c-email">Email Address</label>
              <input id="c-email" class="form-input" type="email" required placeholder="you@company.com" />
            </div>
            <div class="form-field">
              <label for="c-subject">Subject</label>
              <input id="c-subject" class="form-input" type="text" required placeholder="Web / UI-UX / IoT Collaboration" />
            </div>
            <div class="form-field">
              <label for="c-message">Project Brief or Message</label>
              <textarea id="c-message" class="form-input" rows="5" required placeholder="Share your timeline, goals, or inquiry..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary" id="contact-submit-btn">Send Message →</button>
            <p id="contact-status" style="margin: 14px 0 0; font-size: 0.9rem; color: var(--accent-primary);"></p>
          </form>
        </article>
      </div>
    </section>`;

  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const subject = document.getElementById('c-subject').value.trim();
    const message = document.getElementById('c-message').value.trim();

    if (isCloudConfigured()) {
      statusEl.textContent = 'Sending message to cloud inbox...';
      const ok = await submitContactMessageToCloud({ name, email, subject, message });
      if (ok) {
        statusEl.textContent = 'Thank you! Your message has been received.';
        form.reset();
        return;
      }
    }

    // Fallback to clean mailto draft when no cloud backend is configured
    const mailto = `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    statusEl.innerHTML = `Opening your email client to send directly to <strong>${escapeHtml(contact.email)}</strong>...`;
    window.location.href = mailto;
  });

  runPageAnimations();
});
