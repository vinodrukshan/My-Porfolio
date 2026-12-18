import{i as t,e as i}from"./layout-C7-gxixQ.js";import{r}from"./animations-Y3t_YVgB.js";import"./gsap-DdEiTQuA.js";function n(l,s,e){return`
    <div class="surface-card skill-group-card" data-reveal>
      <span class="eyebrow">${s}</span>
      <h2 style="font-size: 1.7rem; margin-top: 10px;">${l}</h2>
      <div class="skill-list">
        ${e.map(a=>`
            <div class="skill-row">
              <div class="skill-row-top">
                <span class="skill-name">${i(a.name)}</span>
                <span class="skill-note">${i(a.note||`${a.level}%`)}</span>
              </div>
              <div class="skill-bar-track">
                <div class="skill-bar-fill" data-skill-level="${Number(a.level||85)}" style="width: ${Number(a.level||85)}%;"></div>
              </div>
            </div>`).join("")}
      </div>
    </div>`}t("skills",async l=>{const s=document.getElementById("page-content");if(!s)return;const{skills:e,pageCopy:a}=l;s.innerHTML=`
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Skill Matrix</span>
        <h1 class="text-gradient" data-hero-animate>${i(a.skillsPageTitle)}</h1>
        <p data-hero-animate>${i(a.skillsPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="skills-columns">
          ${n("Technical &amp; Engineering","Code, Systems &amp; Hardware",e.technical)}
          ${n("Creative &amp; Product Design","Interfaces, Visuals &amp; Brand",e.creative)}
        </div>
      </div>
    </section>`,r()});
