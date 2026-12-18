import{i as T,e,a as W,r as B,u as G,t as H}from"./layout-DC8pYiLp.js";import{r as A}from"./animations-Y3t_YVgB.js";import{W as I,S as R,P as F,G as V,T as D,M as E,a as z,b as K,B as X,c as Y,d as q,e as U,C as J}from"./three-CbdL_LGm.js";import"./gsap-DdEiTQuA.js";function N(v="hero-three-canvas"){const i=document.getElementById(v);if(!i||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return null;let a;try{a=new I({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return null}const n=new R,o=new F(42,i.clientWidth/Math.max(1,i.clientHeight),.1,100);o.position.set(0,0,8.5),a.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),a.setSize(i.clientWidth,i.clientHeight),i.appendChild(a.domElement);const r=new V,h=()=>{const t=window.innerWidth<960;r.position.x=t?0:2.3,o.position.z=window.innerWidth<520?10.2:8.5};h(),r.position.y=.2,n.add(r);const l=new D(1.55,.38,120,20,2,3),m=new E({color:55807,wireframe:!0,transparent:!0,opacity:.08}),d=new z(l,m);r.add(d);const u=new K(2.35,.012,12,96),c=new E({color:3438838,transparent:!0,opacity:.24}),p=new z(u,c);p.rotation.x=Math.PI*.35,r.add(p);const s=70,g=new Float32Array(s*3);for(let t=0;t<s;t++)g[t*3]=(Math.random()-.5)*14,g[t*3+1]=(Math.random()-.5)*8,g[t*3+2]=(Math.random()-.5)*5;const w=new X;w.setAttribute("position",new Y(g,3));const f=new q({color:10529465,size:.032,transparent:!0,opacity:.38}),b=new U(w,f);n.add(b);let x=0,$=0;const M=t=>{x=(t.clientX/window.innerWidth-.5)*2,$=(t.clientY/window.innerHeight-.5)*2};window.addEventListener("pointermove",M,{passive:!0});const k=()=>{!i.clientWidth||!i.clientHeight||(o.aspect=i.clientWidth/i.clientHeight,h(),o.updateProjectionMatrix(),a.setSize(i.clientWidth,i.clientHeight))};window.addEventListener("resize",k);let P=0,j=!1;const L=new J,S=()=>{j=document.hidden};document.addEventListener("visibilitychange",S);const C=()=>{if(P=requestAnimationFrame(C),j)return;const t=L.getElapsedTime();d.rotation.y=t*.14+x*.25,d.rotation.x=t*.08-$*.18,p.rotation.z=t*.1,r.position.y=Math.sin(t*.8)*.16,b.rotation.y=t*.015,a.render(n,o)};return C(),()=>{cancelAnimationFrame(P),window.removeEventListener("pointermove",M),window.removeEventListener("resize",k),document.removeEventListener("visibilitychange",S),l.dispose(),m.dispose(),u.dispose(),c.dispose(),w.dispose(),f.dispose(),a.dispose()}}let y=null;T("home",async v=>{var p;const i=document.getElementById("page-content");if(!i)return;const{profile:a,pageCopy:n,projects:o,experience:r,skills:h,contact:l,education:m}=v,d=o.filter(s=>s.featured).slice(0,4),u=d.length?d:o.slice(0,4),c=m[0];i.innerHTML=`
    <section class="hero-section">
      <div class="hero-canvas-wrap" id="hero-three-canvas" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div>
          <div class="availability-pill" data-hero-animate>
            <span class="status-dot"></span>
            <span>${e(a.availabilityBadge)}</span>
          </div>

          <h1 class="hero-name text-gradient" data-hero-animate>${e(a.name)}</h1>

          <p class="hero-role" data-hero-animate>${e(a.title)}</p>

          <p class="hero-intro" data-hero-animate>${e(a.heroIntro)}</p>

          <div class="hero-cta-group" data-hero-animate>
            <a href="./projects.html" class="btn btn-primary">View My Work →</a>
            <button type="button" id="download-cv-btn" class="btn btn-secondary">Download CV</button>
            <a href="./contact.html" class="btn btn-ghost">Get in Touch</a>
          </div>

          <div class="social-row" data-hero-animate>
            ${W(l.socials)}
          </div>

          <div class="hero-metrics" data-hero-animate>
            <div class="metric-item">
              <strong>${o.length}+</strong>
              <span>Featured Works</span>
            </div>
            <div class="metric-item">
              <strong>${e(c!=null&&c.institution?"BSc (Hons)":"ECS")}</strong>
              <span>${e((c==null?void 0:c.institution)||"University of Kelaniya")}</span>
            </div>
            <div class="metric-item">
              <strong>${r.length}</strong>
              <span>Career Roles</span>
            </div>
          </div>
        </div>

        <div data-hero-animate>
          ${B(a,!0)}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow">Portfolio</span>
            <h2 class="section-title">${e(n.homeProjectsTitle)}</h2>
            <p class="section-subtitle">${e(n.homeProjectsSubtitle)}</p>
          </div>
          <a href="./projects.html" class="btn btn-secondary">All ${o.length} Projects →</a>
        </div>

        <div class="projects-grid">
          ${u.map(G).join("")}
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow">Background</span>
            <h2 class="section-title">${e(n.homeExperienceTitle)}</h2>
            <p class="section-subtitle">${e(n.homeExperienceSubtitle)}</p>
          </div>
          <a href="./experience.html" class="btn btn-ghost">Full Timeline →</a>
        </div>

        <div class="projects-grid">
          ${r.slice(0,4).map(s=>`
              <article class="surface-card" style="padding: 28px;" data-reveal>
                <div class="timeline-head">
                  <span class="pill pill-accent">${e(s.type||"Experience")}</span>
                  <span class="timeline-period">${e(s.period)}</span>
                </div>
                <h3 style="font-size: 1.32rem; margin-top: 12px;">${e(s.role)}</h3>
                <div class="timeline-org" style="margin: 4px 0 12px;">${e(s.organization)}</div>
                <p style="margin: 0; color: var(--text-secondary); font-size: 0.94rem;">${e(s.description)}</p>
              </article>`).join("")}
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow">Capabilities</span>
            <h2 class="section-title">${e(n.homeSkillsTitle)}</h2>
            <p class="section-subtitle">${e(n.homeSkillsSubtitle)}</p>
          </div>
          <a href="./skills.html" class="btn btn-ghost">Explore All Skills →</a>
        </div>

        <div class="skills-columns">
          <div class="surface-card skill-group-card" data-reveal>
            <span class="eyebrow">Engineering &amp; Hardware</span>
            <h3 style="font-size: 1.4rem; margin-top: 10px;">Technical Stack</h3>
            <div class="tech-tags" style="margin-top: 20px;">
              ${h.technical.map(s=>`<span class="tech-tag">${e(s.name)}</span>`).join("")}
            </div>
          </div>

          <div class="surface-card skill-group-card" data-reveal>
            <span class="eyebrow">Design &amp; Brand</span>
            <h3 style="font-size: 1.4rem; margin-top: 10px;">Creative Stack</h3>
            <div class="tech-tags" style="margin-top: 20px;">
              ${h.creative.map(s=>`<span class="tech-tag">${e(s.name)}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="surface-card" style="padding: clamp(32px, 5vw, 56px); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px;" data-reveal>
          <div style="max-width: 620px;">
            <span class="eyebrow">Collaborate</span>
            <h2 class="section-title" style="margin-top: 10px;">Let’s build something refined and purposeful.</h2>
            <p class="section-subtitle">${e(l.availability)} — ${e(l.location)}</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 12px;">
            <a href="./contact.html" class="btn btn-primary">Contact Me →</a>
            <a href="./services.html" class="btn btn-secondary">View Services</a>
          </div>
        </div>
      </div>
    </section>`,(p=document.getElementById("download-cv-btn"))==null||p.addEventListener("click",()=>H(v)),y&&y(),y=N("hero-three-canvas"),A()});
