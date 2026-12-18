import{n as b,i as y,e as t}from"./layout-DC8pYiLp.js";import{r as u}from"./animations-Y3t_YVgB.js";import"./gsap-DdEiTQuA.js";function x(s=[]){var p,e,l;let a=document.getElementById("lightbox-modal");a||(a=document.createElement("div"),a.id="lightbox-modal",a.className="lightbox-modal",a.innerHTML=`
      <div class="lightbox-content">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
          <span id="lightbox-caption" style="color:var(--text-secondary);font-size:0.95rem;text-align:left;"></span>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-ghost" id="lightbox-prev">← Prev</button>
            <button type="button" class="btn btn-ghost" id="lightbox-next">Next →</button>
            <button type="button" class="btn btn-ghost" id="lightbox-close">Close ✕</button>
          </div>
        </div>
        <img id="lightbox-img" alt="" />
      </div>`,document.body.appendChild(a));let r=0;async function o(i){if(!s.length)return;r=(i+s.length)%s.length;const c=s[r],g=document.getElementById("lightbox-img"),m=document.getElementById("lightbox-caption"),v=await b(c.url);g.src=v||c.url,g.alt=c.caption||"Project screenshot",m.textContent=c.caption||`Screenshot ${r+1} of ${s.length}`,a.classList.add("open")}function d(){a.classList.remove("open")}(p=document.getElementById("lightbox-close"))==null||p.addEventListener("click",d),(e=document.getElementById("lightbox-prev"))==null||e.addEventListener("click",()=>o(r-1)),(l=document.getElementById("lightbox-next"))==null||l.addEventListener("click",()=>o(r+1)),a.addEventListener("click",i=>{i.target===a&&d()}),document.addEventListener("keydown",i=>{a.classList.contains("open")&&(i.key==="Escape"&&d(),i.key==="ArrowLeft"&&o(r-1),i.key==="ArrowRight"&&o(r+1))}),document.querySelectorAll("[data-lightbox-index]").forEach(i=>{i.addEventListener("click",()=>{o(Number(i.getAttribute("data-lightbox-index")||0))})})}y("projects",async s=>{var m,v;const a=document.getElementById("page-content");if(!a)return;const o=new URLSearchParams(window.location.search).get("id"),d=s.projects.findIndex(n=>n.id===o),p=d>=0?d:0,e=s.projects[p];if(!e){a.innerHTML='<section class="section"><div class="container"><h1>No projects available.</h1></div></section>';return}document.title=`${e.title} — ${s.profile.name}`;const l=(m=e.screenshots)!=null&&m.length?e.screenshots:[{url:e.coverImage||"./assets/images/projects/uiux-design-cover.svg",caption:e.title}],i=e.coverImage||((v=l[0])==null?void 0:v.url)||"./assets/images/projects/uiux-design-cover.svg",c=s.projects[(p-1+s.projects.length)%s.projects.length],g=s.projects[(p+1)%s.projects.length];a.innerHTML=`
    <section class="page-hero">
      <div class="container">
        <a href="./projects.html" class="btn btn-ghost" style="margin-bottom: 20px;">← Back to All Projects</a>
        <div>
          <span class="eyebrow" data-hero-animate>${t(e.category)} · ${t(e.date)}</span>
          <h1 class="text-gradient" data-hero-animate>${t(e.title)}</h1>
          <p data-hero-animate>${t(e.summary)}</p>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px;" data-hero-animate>
          ${e.liveUrl?`<a href="${t(e.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Demo ↗</a>`:""}
          ${e.githubUrl?`<a href="${t(e.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">GitHub Repository ↗</a>`:""}
        </div>

        <div class="case-hero-media" data-reveal>
          <img
            data-media-src="${t(i)}"
            src="${i.startsWith("idb://")?"":t(i)}"
            alt="${t(e.title)}"
          />
        </div>

        <div class="surface-card case-meta-grid" data-reveal>
          <div>
            <div class="case-meta-label">Category</div>
            <strong>${t(e.category)}</strong>
          </div>
          <div>
            <div class="case-meta-label">Timeline</div>
            <strong>${t(e.date)}</strong>
          </div>
          <div>
            <div class="case-meta-label">Visuals</div>
            <strong>${l.length} Showcase Assets</strong>
          </div>
          <div>
            <div class="case-meta-label">Stack</div>
            <div class="tech-tags" style="padding-top: 0;">
              ${(e.technologies||[]).map(n=>`<span class="tech-tag">${t(n)}</span>`).join("")}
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
            ${t(e.description)}
          </p>
        </article>

        <div class="case-story-grid">
          <article class="surface-card case-story-card" data-reveal>
            <span class="eyebrow">01 · Challenge</span>
            <h3 style="font-size: 1.3rem; margin: 12px 0;">Problem Space</h3>
            <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">
              ${t(e.challenge||"Defining clear functional and visual constraints.")}
            </p>
          </article>

          <article class="surface-card case-story-card" data-reveal>
            <span class="eyebrow">02 · Architecture</span>
            <h3 style="font-size: 1.3rem; margin: 12px 0;">Design &amp; Engineering</h3>
            <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">
              ${t(e.solution||"Iterative prototyping and clean systems execution.")}
            </p>
          </article>

          <article class="surface-card case-story-card" data-reveal>
            <span class="eyebrow">03 · Outcome</span>
            <h3 style="font-size: 1.3rem; margin: 12px 0;">Impact &amp; Results</h3>
            <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">
              ${t(e.outcome||"Delivered a polished, dependable solution.")}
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
            ${l.map((n,h)=>`
                <figure class="gallery-item" data-lightbox-index="${h}" style="margin: 0;" data-reveal>
                  <img
                    data-media-src="${t(n.url||"")}"
                    src="${(n.url||"").startsWith("idb://")?"":t(n.url||"")}"
                    alt="${t(n.caption||e.title)}"
                    loading="lazy"
                  />
                  <figcaption class="gallery-caption">${t(n.caption||`View ${h+1}`)} (Click to enlarge)</figcaption>
                </figure>`).join("")}
          </div>
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--border-subtle);">
          <a href="./project-details.html?id=${encodeURIComponent(c.id)}" class="btn btn-secondary">
            ← ${t(c.title)}
          </a>
          <a href="./project-details.html?id=${encodeURIComponent(g.id)}" class="btn btn-secondary">
            ${t(g.title)} →
          </a>
        </div>
      </div>
    </section>`,x(l),u()});
