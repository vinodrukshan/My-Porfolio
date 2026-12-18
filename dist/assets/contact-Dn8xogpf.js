import{i as u,e as a,a as v,l as g,q as y}from"./layout-C7-gxixQ.js";import{r as b}from"./animations-Y3t_YVgB.js";import"./gsap-DdEiTQuA.js";u("contact",async d=>{const s=document.getElementById("page-content");if(!s)return;const{contact:e,pageCopy:n}=d;s.innerHTML=`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Get in Touch</span>
        <h1 class="text-gradient" data-hero-animate>${a(n.contactPageTitle)}</h1>
        <p data-hero-animate>${a(n.contactPageSubtitle)}</p>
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
                <a href="mailto:${a(e.email)}" style="color: var(--accent-primary); font-weight: 600;">${a(e.email)}</a>
              </div>
              <div>
                <div class="case-meta-label">Phone</div>
                <span>${a(e.phone)}</span>
              </div>
              <div>
                <div class="case-meta-label">Location</div>
                <span>${a(e.location)}</span>
              </div>
              <div>
                <div class="case-meta-label">Availability</div>
                <span>${a(e.availability)}</span>
              </div>
            </div>

            <div class="social-row" style="margin-top: 24px;">
              ${v(e.socials)}
            </div>
          </article>
        </div>

        <article class="surface-card info-panel" data-reveal>
          <span class="eyebrow">Inquiry Form</span>
          <h2 style="font-size: 1.6rem; margin: 12px 0 8px;">Send a Message</h2>
          <p style="margin: 0 0 22px; color: var(--text-secondary); font-size: 0.92rem;">${a(e.responseNote)}</p>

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
    </section>`;const t=document.getElementById("contact-form"),i=document.getElementById("contact-status");t==null||t.addEventListener("submit",async m=>{m.preventDefault();const o=document.getElementById("c-name").value.trim(),c=document.getElementById("c-email").value.trim(),l=document.getElementById("c-subject").value.trim(),r=document.getElementById("c-message").value.trim();if(g()&&(i.textContent="Sending message to cloud inbox...",await y({name:o,email:c,subject:l,message:r}))){i.textContent="Thank you! Your message has been received.",t.reset();return}const p=`mailto:${encodeURIComponent(e.email)}?subject=${encodeURIComponent(l)}&body=${encodeURIComponent(`From: ${o} (${c})

${r}`)}`;i.innerHTML=`Opening your email client to send directly to <strong>${a(e.email)}</strong>...`,window.location.href=p}),b()});
