import{i as T,e,a as B,r as G,u as H,t as L}from"./layout-C7-gxixQ.js";import{r as W}from"./animations-Y3t_YVgB.js";import{W as A,S as I,P as F,G as R,T as V,M as S,a as E,b as D,B as K,c as X,d as Y,e as q,C as U}from"./three-CbdL_LGm.js";import"./gsap-DdEiTQuA.js";function J(m="hero-three-canvas"){const a=document.getElementById(m);if(!a||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return null;let s;try{s=new A({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return null}const n=new I,r=new F(42,a.clientWidth/Math.max(1,a.clientHeight),.1,100);r.position.set(0,0,8.5),s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),s.setSize(a.clientWidth,a.clientHeight),a.appendChild(s.domElement);const c=new R;c.position.set(2.3,.2,0),n.add(c);const d=new V(1.55,.38,120,20,2,3),l=new S({color:55807,wireframe:!0,transparent:!0,opacity:.08}),p=new E(d,l);c.add(p);const h=new D(2.35,.012,12,96),u=new S({color:3438838,transparent:!0,opacity:.24}),o=new E(h,u);o.rotation.x=Math.PI*.35,c.add(o);const v=70,t=new Float32Array(v*3);for(let i=0;i<v;i++)t[i*3]=(Math.random()-.5)*14,t[i*3+1]=(Math.random()-.5)*8,t[i*3+2]=(Math.random()-.5)*5;const g=new K;g.setAttribute("position",new X(t,3));const y=new Y({color:10529465,size:.032,transparent:!0,opacity:.38}),f=new q(g,y);n.add(f);let b=0,x=0;const $=i=>{b=(i.clientX/window.innerWidth-.5)*2,x=(i.clientY/window.innerHeight-.5)*2};window.addEventListener("pointermove",$,{passive:!0});const M=()=>{!a.clientWidth||!a.clientHeight||(r.aspect=a.clientWidth/a.clientHeight,r.updateProjectionMatrix(),s.setSize(a.clientWidth,a.clientHeight),c.position.x=window.innerWidth<960?0:2.3)};window.addEventListener("resize",M);let k=0,P=!1;const z=new U,j=()=>{P=document.hidden};document.addEventListener("visibilitychange",j);const C=()=>{if(k=requestAnimationFrame(C),P)return;const i=z.getElapsedTime();p.rotation.y=i*.14+b*.25,p.rotation.x=i*.08-x*.18,o.rotation.z=i*.1,c.position.y=Math.sin(i*.8)*.16,f.rotation.y=i*.015,s.render(n,r)};return C(),()=>{cancelAnimationFrame(k),window.removeEventListener("pointermove",$),window.removeEventListener("resize",M),document.removeEventListener("visibilitychange",j),d.dispose(),l.dispose(),h.dispose(),u.dispose(),g.dispose(),y.dispose(),s.dispose()}}let w=null;T("home",async m=>{var v;const a=document.getElementById("page-content");if(!a)return;const{profile:s,pageCopy:n,projects:r,experience:c,skills:d,contact:l,education:p}=m,h=r.filter(t=>t.featured).slice(0,4),u=h.length?h:r.slice(0,4),o=p[0];a.innerHTML=`
    <section class="hero-section">
      <div class="hero-canvas-wrap" id="hero-three-canvas" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div>
          <div class="availability-pill" data-hero-animate>
            <span class="status-dot"></span>
            <span>${e(s.availabilityBadge)}</span>
          </div>

          <h1 class="hero-name text-gradient" data-hero-animate>${e(s.name)}</h1>

          <p class="hero-role" data-hero-animate>${e(s.title)}</p>

          <p class="hero-intro" data-hero-animate>${e(s.heroIntro)}</p>

          <div class="hero-cta-group" data-hero-animate>
            <a href="./projects.html" class="btn btn-primary">View My Work →</a>
            <button type="button" id="download-cv-btn" class="btn btn-secondary">Download CV</button>
            <a href="./contact.html" class="btn btn-ghost">Get in Touch</a>
          </div>

          <div class="social-row" data-hero-animate>
            ${B(l.socials)}
          </div>

          <div class="hero-metrics" data-hero-animate>
            <div class="metric-item">
              <strong>${r.length}+</strong>
              <span>Featured Works</span>
            </div>
            <div class="metric-item">
              <strong>${e(o!=null&&o.institution?"BSc (Hons)":"ECS")}</strong>
              <span>${e((o==null?void 0:o.institution)||"University of Kelaniya")}</span>
            </div>
            <div class="metric-item">
              <strong>${c.length}</strong>
              <span>Career Roles</span>
            </div>
          </div>
        </div>

        <div data-hero-animate>
          ${G(s,!0)}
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
          <a href="./projects.html" class="btn btn-secondary">All ${r.length} Projects →</a>
        </div>

        <div class="projects-grid">
          ${u.map(H).join("")}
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
          ${c.slice(0,4).map(t=>`
              <article class="surface-card" style="padding: 28px;" data-reveal>
                <div class="timeline-head">
                  <span class="pill pill-accent">${e(t.type||"Experience")}</span>
                  <span class="timeline-period">${e(t.period)}</span>
                </div>
                <h3 style="font-size: 1.32rem; margin-top: 12px;">${e(t.role)}</h3>
                <div class="timeline-org" style="margin: 4px 0 12px;">${e(t.organization)}</div>
                <p style="margin: 0; color: var(--text-secondary); font-size: 0.94rem;">${e(t.description)}</p>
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
              ${d.technical.map(t=>`<span class="tech-tag">${e(t.name)}</span>`).join("")}
            </div>
          </div>

          <div class="surface-card skill-group-card" data-reveal>
            <span class="eyebrow">Design &amp; Brand</span>
            <h3 style="font-size: 1.4rem; margin-top: 10px;">Creative Stack</h3>
            <div class="tech-tags" style="margin-top: 20px;">
              ${d.creative.map(t=>`<span class="tech-tag">${e(t.name)}</span>`).join("")}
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
    </section>`,(v=document.getElementById("download-cv-btn"))==null||v.addEventListener("click",()=>L(m)),w&&w(),w=J("hero-three-canvas"),W()});
