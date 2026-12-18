import{i as p,e as a,r as d,a as m,t as v}from"./layout-DC8pYiLp.js";import{r as y}from"./animations-Y3t_YVgB.js";import"./gsap-DdEiTQuA.js";p("about",async i=>{var r;const s=document.getElementById("page-content");if(!s)return;const{profile:e,pageCopy:n,education:o,contact:c}=i;s.innerHTML=`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>About Me</span>
        <h1 class="text-gradient" data-hero-animate>${a(n.aboutPageTitle)}</h1>
        <p data-hero-animate>${a(n.aboutPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container about-grid">
        <div>
          ${d(e,!0)}
          <div style="margin-top: 22px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: center;">
            <button type="button" id="about-cv-btn" class="btn btn-primary">Download CV</button>
            <a href="./contact.html" class="btn btn-secondary">Contact Me</a>
          </div>
        </div>

        <div style="display: grid; gap: 24px;">
          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Introduction</span>
            <h2 style="font-size: 1.9rem; margin: 12px 0 16px;">${a(e.name)}</h2>
            <p style="color: var(--accent-primary); font-weight: 500; margin: 0 0 14px;">${a(e.title)}</p>
            <p style="margin: 0 0 14px; font-size: 1.04rem;">${a(e.aboutLead)}</p>
            <p style="margin: 0; color: var(--text-secondary);">${a(e.aboutBody)}</p>
            <div class="social-row" style="margin-top: 22px;">
              ${m(c.socials)}
            </div>
          </article>

          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Education</span>
            <div style="display: grid; gap: 20px; margin-top: 16px;">
              ${o.map(t=>`
                  <div style="padding-bottom: 18px; border-bottom: 1px solid var(--border-subtle);">
                    <div class="timeline-head">
                      <h3 style="font-size: 1.3rem;">${a(t.degree)}</h3>
                      <span class="timeline-period">${a(t.period)}</span>
                    </div>
                    <div class="timeline-org" style="margin-bottom: 10px;">${a(t.institution)} · ${a(t.location)}</div>
                    <p style="margin: 0 0 14px; color: var(--text-secondary); font-size: 0.94rem;">${a(t.description)}</p>
                    <div class="tech-tags">
                      ${(t.highlights||[]).map(l=>`<span class="tech-tag">${a(l)}</span>`).join("")}
                    </div>
                  </div>`).join("")}
            </div>
          </article>

          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Professional Journey</span>
            <h3 style="font-size: 1.5rem; margin: 12px 0 12px;">${a(e.journeyTitle)}</h3>
            <p style="margin: 0; color: var(--text-secondary);">${a(e.journeyBody)}</p>
          </article>

          <article class="surface-card info-panel" data-reveal>
            <span class="eyebrow">Creative &amp; Technical Interests</span>
            <div class="interest-grid">
              ${(e.interests||[]).map(t=>`<div class="interest-item">${a(t)}</div>`).join("")}
            </div>
          </article>
        </div>
      </div>
    </section>`,(r=document.getElementById("about-cv-btn"))==null||r.addEventListener("click",()=>v(i)),y()});
