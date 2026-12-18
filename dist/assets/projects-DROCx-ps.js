import{i as j,e as o,u as v,o as b}from"./layout-DC8pYiLp.js";import{r as w}from"./animations-Y3t_YVgB.js";import"./gsap-DdEiTQuA.js";j("projects",async u=>{var g,m;const s=document.getElementById("page-content");if(!s)return;const{projects:l,pageCopy:d}=u,y=["All",...new Set(l.map(e=>e.category).filter(Boolean))];let r="All",p="";s.innerHTML=`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Selected Archive</span>
        <h1 class="text-gradient" data-hero-animate>${o(d.projectsPageTitle)}</h1>
        <p data-hero-animate>${o(d.projectsPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 32px;">
          <div class="filter-bar" id="project-filters" style="margin-bottom: 0;">
            ${y.map(e=>`<button type="button" class="filter-btn ${e===r?"active":""}" data-category="${o(e)}">${o(e)}</button>`).join("")}
          </div>
          <input
            type="search"
            id="project-search"
            class="form-input project-search-input"
            placeholder="Search projects or tech..."
            aria-label="Search projects"
          />
        </div>

        <div class="projects-grid" id="projects-grid"></div>
      </div>
    </section>`;const i=document.getElementById("projects-grid");async function n(){const e=l.filter(t=>{const a=r==="All"||t.category===r,c=p.trim().toLowerCase(),h=!c||t.title.toLowerCase().includes(c)||t.summary.toLowerCase().includes(c)||(t.technologies||[]).some(f=>f.toLowerCase().includes(c));return a&&h});if(!e.length){i.innerHTML=`
        <div class="surface-card" style="padding: 40px; grid-column: 1 / -1; text-align: center;">
          <h3>No matching projects found</h3>
          <p style="color: var(--text-secondary);">Try clearing your search or selecting another category.</p>
        </div>`;return}i.innerHTML=e.map(v).join(""),await b(i)}(g=document.getElementById("project-filters"))==null||g.addEventListener("click",e=>{const t=e.target.closest("[data-category]");t&&(r=t.getAttribute("data-category"),document.querySelectorAll("#project-filters .filter-btn").forEach(a=>{a.classList.toggle("active",a===t)}),n())}),(m=document.getElementById("project-search"))==null||m.addEventListener("input",e=>{p=e.target.value,n()}),await n(),w()});
