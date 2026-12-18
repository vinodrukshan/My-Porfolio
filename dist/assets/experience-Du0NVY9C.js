import{i as o,e}from"./layout-Rn9hFIae.js";import{r as d}from"./animations-Y3t_YVgB.js";import"./gsap-DdEiTQuA.js";o("experience",async n=>{const t=document.getElementById("page-content");if(!t)return;const{experience:l,education:c,pageCopy:s}=n;t.innerHTML=`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Career Timeline</span>
        <h1 class="text-gradient" data-hero-animate>${e(s.experiencePageTitle)}</h1>
        <p data-hero-animate>${e(s.experiencePageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="timeline">
          ${l.map(i=>{var a;return`
              <article class="surface-card timeline-item" data-reveal>
                <div class="timeline-head">
                  <div>
                    <span class="pill pill-accent" style="margin-bottom: 10px;">${e(i.type||"Role")}</span>
                    <h2 class="timeline-role">${e(i.role)}</h2>
                    <div class="timeline-org">${e(i.organization)}</div>
                  </div>
                  <span class="timeline-period">${e(i.period)}</span>
                </div>
                <p style="margin: 14px 0 0; color: var(--text-secondary);">${e(i.description)}</p>
                ${(a=i.highlights)!=null&&a.length?`<ul style="margin: 14px 0 0; padding-left: 18px; color: var(--text-secondary); display: grid; gap: 6px;">
                        ${i.highlights.map(r=>`<li>${e(r)}</li>`).join("")}
                      </ul>`:""}
              </article>`}).join("")}
        </div>

        <div style="margin-top: 64px;">
          <div class="section-header" style="margin-bottom: 24px;" data-reveal>
            <div>
              <span class="eyebrow">Academic Foundation</span>
              <h2 class="section-title">Education</h2>
            </div>
          </div>

          <div class="timeline">
            ${c.map(i=>`
                <article class="surface-card timeline-item" data-reveal>
                  <div class="timeline-head">
                    <div>
                      <h3 class="timeline-role">${e(i.degree)}</h3>
                      <div class="timeline-org">${e(i.institution)} · ${e(i.location)}</div>
                    </div>
                    <span class="timeline-period">${e(i.period)}</span>
                  </div>
                  <p style="margin: 12px 0 0; color: var(--text-secondary);">${e(i.description)}</p>
                  <div class="tech-tags" style="margin-top: 14px;">
                    ${(i.highlights||[]).map(a=>`<span class="tech-tag">${e(a)}</span>`).join("")}
                  </div>
                </article>`).join("")}
          </div>
        </div>
      </div>
    </section>`,d()});
