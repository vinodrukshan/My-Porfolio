import{i as n,e}from"./layout-C7-gxixQ.js";import{r as o}from"./animations-Y3t_YVgB.js";import"./gsap-DdEiTQuA.js";n("services",async i=>{const s=document.getElementById("page-content");if(!s)return;const{services:c,pageCopy:t}=i;s.innerHTML=`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>What I Deliver</span>
        <h1 class="text-gradient" data-hero-animate>${e(t.servicesPageTitle)}</h1>
        <p data-hero-animate>${e(t.servicesPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="services-grid">
          ${c.map(a=>`
              <article class="surface-card service-card" data-reveal>
                <div class="service-num">${e(a.number)}</div>
                <h2 style="font-size: 1.5rem; margin-bottom: 14px;">${e(a.title)}</h2>
                <p style="margin: 0 0 20px; color: var(--text-secondary);">${e(a.description)}</p>
                <div class="tech-tags">
                  ${(a.deliverables||[]).map(r=>`<span class="tech-tag">${e(r)}</span>`).join("")}
                </div>
              </article>`).join("")}
        </div>

        <div class="surface-card" style="padding: 36px; margin-top: 36px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px;" data-reveal>
          <div>
            <h3 style="font-size: 1.5rem;">Have a project or product idea?</h3>
            <p style="margin: 6px 0 0; color: var(--text-secondary);">Let’s discuss scope, timeline, and technical architecture.</p>
          </div>
          <a href="./contact.html" class="btn btn-primary">Discuss a Project →</a>
        </div>
      </div>
    </section>`,o()});
