import{g as M,b as x,v as R,s as L,c as j,d as C,f as $,h as q,j as E,D as O,k as S,l as H,m as z,e as o,n as _,o as V,p as K}from"./layout-Rn9hFIae.js";let i=M(),g=null;x(i);function c(e){const l=document.getElementById("admin-toast");l&&(l.textContent=e,l.classList.add("visible"),clearTimeout(l._timer),l._timer=setTimeout(()=>l.classList.remove("visible"),3e3))}function B(){const e=document.getElementById("admin-mode-banner"),l=document.getElementById("admin-status-pill"),t=C(),a=z();t&&a&&g?(e.className="mode-banner cloud",e.innerHTML=`
      <div>
        <strong>Authorized Admin Session (${o(g.email||"Admin")}):</strong> Supabase Auth &amp; Row Level Security active. Edits &amp; uploads persist across all devices.
      </div>
      <span class="pill pill-accent">Protected Cloud Mode</span>`,l.textContent=g.email||"Authorized Admin",l.className="pill pill-accent"):t?(e.className="mode-banner warning",e.innerHTML=`
      <div>
        <strong>Supabase Configured — Sign In Required:</strong> Edits currently stay in local browser storage until you sign in under <em>8. Cloud Backend &amp; Backup</em>.
      </div>
      <button type="button" class="btn btn-ghost" data-jump-tab="cloud">Sign In →</button>`,l.textContent="Local Preview (Signed Out)",l.className="pill"):(e.className="mode-banner warning",e.innerHTML=`
      <div>
        <strong>Local Browser Preview Mode (IndexedDB + localStorage):</strong> Great for editing and previewing on this device, but browser storage is <em>not</em> a secure multi-device production backend. Configure Supabase under <em>8. Cloud Backend &amp; Backup</em> for multi-device publishing.
      </div>
      <button type="button" class="btn btn-ghost" data-jump-tab="cloud">Configure Cloud →</button>`,l.textContent="Local Preview Mode",l.className="pill")}function k(e){document.querySelectorAll(".admin-tab-btn").forEach(l=>{l.classList.toggle("active",l.getAttribute("data-tab")===e)}),document.querySelectorAll(".admin-panel").forEach(l=>{l.classList.toggle("active",l.getAttribute("data-panel")===e)})}async function v(){const e=i.profile;document.getElementById("f-name").value=e.name||"",document.getElementById("f-badge").value=e.availabilityBadge||"",document.getElementById("f-title").value=e.title||"",document.getElementById("f-hero-intro").value=e.heroIntro||"",document.getElementById("f-about-lead").value=e.aboutLead||"",document.getElementById("f-about-body").value=e.aboutBody||"",document.getElementById("f-journey-title").value=e.journeyTitle||"",document.getElementById("f-journey-body").value=e.journeyBody||"",document.getElementById("f-interests").value=(e.interests||[]).join(", "),document.getElementById("admin-cv-name").textContent=e.cvDataUrl?`${e.cvFileName||"Uploaded CV"} (Custom File Active)`:"Auto-Generated HTML CV Fallback (Upload your PDF to replace)";const l=document.getElementById("admin-photo-preview-box");if(e.profileImage){const t=await _(e.profileImage);l.innerHTML=`<img class="admin-thumb-preview" src="${o(t||e.profileImage)}" alt="Profile preview" />`}else l.innerHTML='<div class="admin-thumb-preview" style="display:grid;place-items:center;color:var(--accent-primary);font-family:var(--font-display);font-weight:700;">NO PHOTO</div>'}function W(){i.profile.name=document.getElementById("f-name").value.trim(),i.profile.availabilityBadge=document.getElementById("f-badge").value.trim(),i.profile.title=document.getElementById("f-title").value.trim(),i.profile.heroIntro=document.getElementById("f-hero-intro").value.trim(),i.profile.aboutLead=document.getElementById("f-about-lead").value.trim(),i.profile.aboutBody=document.getElementById("f-about-body").value.trim(),i.profile.journeyTitle=document.getElementById("f-journey-title").value.trim(),i.profile.journeyBody=document.getElementById("f-journey-body").value.trim(),i.profile.interests=document.getElementById("f-interests").value.split(",").map(e=>e.trim()).filter(Boolean)}async function m(){const e=document.getElementById("admin-projects-list");e.innerHTML=i.projects.map((l,t)=>{var a;return`
      <div class="admin-card" data-proj-idx="${t}">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <h3 style="font-size:1.18rem;">#${t+1} · ${o(l.title||"Untitled Project")}</h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <label style="font-size:0.85rem;color:var(--text-secondary);display:flex;align-items:center;gap:6px;">
              <input type="checkbox" class="proj-featured" ${l.featured?"checked":""} /> Featured on Home
            </label>
            <button type="button" class="btn btn-ghost proj-delete" style="color:#f87171;">Delete</button>
          </div>
        </div>

        <div class="admin-grid-2">
          <div class="form-field">
            <label>Project Title</label>
            <input class="form-input proj-title" type="text" value="${o(l.title)}" />
          </div>
          <div class="form-field">
            <label>Category</label>
            <input class="form-input proj-category" type="text" value="${o(l.category)}" />
          </div>
          <div class="form-field">
            <label>Date / Year</label>
            <input class="form-input proj-date" type="text" value="${o(l.date)}" />
          </div>
          <div class="form-field">
            <label>Technologies (comma-separated)</label>
            <input class="form-input proj-tech" type="text" value="${o((l.technologies||[]).join(", "))}" />
          </div>
          <div class="form-field">
            <label>Live Demo URL</label>
            <input class="form-input proj-live" type="url" value="${o(l.liveUrl||"")}" />
          </div>
          <div class="form-field">
            <label>GitHub URL</label>
            <input class="form-input proj-github" type="url" value="${o(l.githubUrl||"")}" />
          </div>
        </div>

        <div class="form-field">
          <label>Card Summary</label>
          <textarea class="form-input proj-summary" rows="2">${o(l.summary)}</textarea>
        </div>
        <div class="form-field">
          <label>Full Description</label>
          <textarea class="form-input proj-desc" rows="3">${o(l.description)}</textarea>
        </div>

        <div class="admin-grid-2">
          <div class="form-field">
            <label>Case Study: Challenge</label>
            <textarea class="form-input proj-challenge" rows="2">${o(l.challenge||"")}</textarea>
          </div>
          <div class="form-field">
            <label>Case Study: Solution</label>
            <textarea class="form-input proj-solution" rows="2">${o(l.solution||"")}</textarea>
          </div>
        </div>
        <div class="form-field">
          <label>Case Study: Outcome</label>
          <textarea class="form-input proj-outcome" rows="2">${o(l.outcome||"")}</textarea>
        </div>

        <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border-subtle);">
          <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-bottom:14px;">
            <img
              class="admin-thumb-preview"
              style="width:160px;height:100px;"
              data-media-src="${o(l.coverImage)}"
              src="${(a=l.coverImage)!=null&&a.startsWith("idb://")?"":o(l.coverImage||"")}"
              alt=""
            />
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <label class="btn btn-secondary" style="cursor:pointer;">
                Upload Cover Image
                <input type="file" class="proj-cover-upload" accept="image/*" hidden />
              </label>
              <label class="btn btn-primary" style="cursor:pointer;">
                + Upload Multiple Screenshots
                <input type="file" class="proj-multi-upload" accept="image/*" multiple hidden />
              </label>
            </div>
          </div>

          <div class="screenshot-chip-grid">
            ${(l.screenshots||[]).map((d,n)=>{var r;return`
                <div class="screenshot-chip" data-shot-idx="${n}">
                  <img data-media-src="${o(d.url)}" src="${(r=d.url)!=null&&r.startsWith("idb://")?"":o(d.url)}" alt="" />
                  <div style="padding: 6px 8px;">
                    <input class="form-input shot-caption" style="padding:5px 8px;font-size:0.78rem;" type="text" value="${o(d.caption||"")}" placeholder="Caption" />
                  </div>
                  <div class="screenshot-chip-actions">
                    <span>#${n+1}</span>
                    <button type="button" class="shot-remove" style="background:none;border:none;color:#f87171;cursor:pointer;">Remove</button>
                  </div>
                </div>`}).join("")}
          </div>
        </div>
      </div>`}).join(""),await V(e),e.querySelectorAll("[data-proj-idx]").forEach(l=>{const t=Number(l.getAttribute("data-proj-idx")),a=i.projects[t];l.querySelector(".proj-delete").addEventListener("click",()=>{i.projects.splice(t,1),m()}),l.querySelector(".proj-cover-upload").addEventListener("change",async d=>{var s;const n=(s=d.target.files)==null?void 0:s[0];if(!n)return;const r=await E(n,"projects");a.coverImage=r.ref,await m(),c('Cover image updated. Click "Save All Changes" to publish.')}),l.querySelector(".proj-multi-upload").addEventListener("change",async d=>{const n=Array.from(d.target.files||[]);if(n.length){a.screenshots=a.screenshots||[];for(const r of n){const s=await E(r,"projects");a.screenshots.push({url:s.ref,caption:r.name.replace(/\.[^.]+$/,"")})}await m(),c(`Added ${n.length} screenshot(s). Click "Save All Changes" to publish.`)}}),l.querySelectorAll(".shot-remove").forEach(d=>{d.addEventListener("click",()=>{const n=Number(d.closest("[data-shot-idx]").getAttribute("data-shot-idx"));a.screenshots.splice(n,1),m()})})})}function N(){document.querySelectorAll("[data-proj-idx]").forEach(e=>{const l=Number(e.getAttribute("data-proj-idx")),t=i.projects[l];t&&(t.title=e.querySelector(".proj-title").value.trim(),t.category=e.querySelector(".proj-category").value.trim(),t.date=e.querySelector(".proj-date").value.trim(),t.featured=e.querySelector(".proj-featured").checked,t.technologies=e.querySelector(".proj-tech").value.split(",").map(a=>a.trim()).filter(Boolean),t.liveUrl=e.querySelector(".proj-live").value.trim(),t.githubUrl=e.querySelector(".proj-github").value.trim(),t.summary=e.querySelector(".proj-summary").value.trim(),t.description=e.querySelector(".proj-desc").value.trim(),t.challenge=e.querySelector(".proj-challenge").value.trim(),t.solution=e.querySelector(".proj-solution").value.trim(),t.outcome=e.querySelector(".proj-outcome").value.trim(),e.querySelectorAll("[data-shot-idx]").forEach(a=>{var n;const d=Number(a.getAttribute("data-shot-idx"));(n=t.screenshots)!=null&&n[d]&&(t.screenshots[d].caption=a.querySelector(".shot-caption").value.trim())}))})}function b(){const e=document.getElementById("admin-experience-list");e.innerHTML=i.experience.map((t,a)=>`
      <div class="admin-card" data-exp-idx="${a}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong>${o(t.role)} — ${o(t.organization)}</strong>
          <button type="button" class="btn btn-ghost exp-del" style="color:#f87171;">Delete</button>
        </div>
        <div class="admin-grid-2">
          <div class="form-field"><label>Role</label><input class="form-input exp-role" value="${o(t.role)}" /></div>
          <div class="form-field"><label>Organization</label><input class="form-input exp-org" value="${o(t.organization)}" /></div>
          <div class="form-field"><label>Period</label><input class="form-input exp-period" value="${o(t.period)}" /></div>
          <div class="form-field"><label>Type</label><input class="form-input exp-type" value="${o(t.type||"")}" /></div>
        </div>
        <div class="form-field"><label>Description</label><textarea class="form-input exp-desc" rows="2">${o(t.description)}</textarea></div>
        <div class="form-field"><label>Highlights (one per line)</label><textarea class="form-input exp-hi" rows="3">${o((t.highlights||[]).join(`
`))}</textarea></div>
      </div>`).join(""),e.querySelectorAll(".exp-del").forEach(t=>{t.addEventListener("click",()=>{const a=Number(t.closest("[data-exp-idx]").getAttribute("data-exp-idx"));i.experience.splice(a,1),b()})});const l=document.getElementById("admin-education-list");l.innerHTML=i.education.map((t,a)=>`
      <div class="admin-card" data-edu-idx="${a}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong>${o(t.degree)}</strong>
          <button type="button" class="btn btn-ghost edu-del" style="color:#f87171;">Delete</button>
        </div>
        <div class="admin-grid-2">
          <div class="form-field"><label>Degree</label><input class="form-input edu-deg" value="${o(t.degree)}" /></div>
          <div class="form-field"><label>Institution</label><input class="form-input edu-inst" value="${o(t.institution)}" /></div>
          <div class="form-field"><label>Period</label><input class="form-input edu-period" value="${o(t.period)}" /></div>
          <div class="form-field"><label>Location</label><input class="form-input edu-loc" value="${o(t.location)}" /></div>
        </div>
        <div class="form-field"><label>Description</label><textarea class="form-input edu-desc" rows="2">${o(t.description)}</textarea></div>
        <div class="form-field"><label>Coursework Highlights (comma-separated)</label><input class="form-input edu-hi" value="${o((t.highlights||[]).join(", "))}" /></div>
      </div>`).join(""),l.querySelectorAll(".edu-del").forEach(t=>{t.addEventListener("click",()=>{const a=Number(t.closest("[data-edu-idx]").getAttribute("data-edu-idx"));i.education.splice(a,1),b()})})}function I(){document.querySelectorAll("[data-exp-idx]").forEach(e=>{const l=Number(e.getAttribute("data-exp-idx")),t=i.experience[l];t&&(t.role=e.querySelector(".exp-role").value.trim(),t.organization=e.querySelector(".exp-org").value.trim(),t.period=e.querySelector(".exp-period").value.trim(),t.type=e.querySelector(".exp-type").value.trim(),t.description=e.querySelector(".exp-desc").value.trim(),t.highlights=e.querySelector(".exp-hi").value.split(`
`).map(a=>a.trim()).filter(Boolean))}),document.querySelectorAll("[data-edu-idx]").forEach(e=>{const l=Number(e.getAttribute("data-edu-idx")),t=i.education[l];t&&(t.degree=e.querySelector(".edu-deg").value.trim(),t.institution=e.querySelector(".edu-inst").value.trim(),t.period=e.querySelector(".edu-period").value.trim(),t.location=e.querySelector(".edu-loc").value.trim(),t.description=e.querySelector(".edu-desc").value.trim(),t.highlights=e.querySelector(".edu-hi").value.split(",").map(a=>a.trim()).filter(Boolean))})}function p(){const e=(t,a,d)=>{const n=document.getElementById(t);n.innerHTML=a.map((r,s)=>`
        <div class="admin-grid-2" data-skill-key="${d}" data-skill-idx="${s}" style="align-items:end;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--border-subtle);">
          <div class="form-field" style="margin:0;"><label>Skill Name</label><input class="form-input sk-name" value="${o(r.name)}" /></div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end;">
            <div class="form-field" style="margin:0;flex:1;min-width:140px;"><label>Note</label><input class="form-input sk-note" value="${o(r.note||"")}" /></div>
            <div class="form-field" style="margin:0;width:84px;"><label>%</label><input class="form-input sk-lvl" type="number" min="10" max="100" value="${Number(r.level||85)}" /></div>
            <button type="button" class="btn btn-ghost sk-del" style="color:#f87171;">✕</button>
          </div>
        </div>`).join(""),n.querySelectorAll(".sk-del").forEach(r=>{r.addEventListener("click",()=>{const s=r.closest("[data-skill-idx]");i.skills[d].splice(Number(s.getAttribute("data-skill-idx")),1),p()})})};e("admin-tech-skills-list",i.skills.technical,"technical"),e("admin-creative-skills-list",i.skills.creative,"creative");const l=document.getElementById("admin-services-list");l.innerHTML=i.services.map((t,a)=>`
      <div class="admin-card" data-srv-idx="${a}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong>${o(t.number)} · ${o(t.title)}</strong>
          <button type="button" class="btn btn-ghost srv-del" style="color:#f87171;">Delete</button>
        </div>
        <div class="admin-grid-2">
          <div class="form-field"><label>Number</label><input class="form-input srv-num" value="${o(t.number)}" /></div>
          <div class="form-field"><label>Service Title</label><input class="form-input srv-title" value="${o(t.title)}" /></div>
        </div>
        <div class="form-field"><label>Description</label><textarea class="form-input srv-desc" rows="2">${o(t.description)}</textarea></div>
        <div class="form-field"><label>Deliverables (comma-separated)</label><input class="form-input srv-deliv" value="${o((t.deliverables||[]).join(", "))}" /></div>
      </div>`).join(""),l.querySelectorAll(".srv-del").forEach(t=>{t.addEventListener("click",()=>{i.services.splice(Number(t.closest("[data-srv-idx]").getAttribute("data-srv-idx")),1),p()})})}function f(){document.querySelectorAll("[data-skill-idx]").forEach(e=>{var d;const l=e.getAttribute("data-skill-key"),t=Number(e.getAttribute("data-skill-idx")),a=(d=i.skills[l])==null?void 0:d[t];a&&(a.name=e.querySelector(".sk-name").value.trim(),a.note=e.querySelector(".sk-note").value.trim(),a.level=Number(e.querySelector(".sk-lvl").value||85))}),document.querySelectorAll("[data-srv-idx]").forEach(e=>{const l=Number(e.getAttribute("data-srv-idx")),t=i.services[l];t&&(t.number=e.querySelector(".srv-num").value.trim(),t.title=e.querySelector(".srv-title").value.trim(),t.description=e.querySelector(".srv-desc").value.trim(),t.deliverables=e.querySelector(".srv-deliv").value.split(",").map(a=>a.trim()).filter(Boolean))})}function J(){const e=document.getElementById("admin-pagecopy-fields");e.innerHTML=Object.entries(i.pageCopy).map(([l,t])=>`
      <div class="form-field">
        <label for="pc-${l}">${o(l)}</label>
        <input id="pc-${l}" data-pagecopy-key="${l}" class="form-input" value="${o(t)}" />
      </div>`).join("")}function Y(){document.querySelectorAll("[data-pagecopy-key]").forEach(e=>{i.pageCopy[e.getAttribute("data-pagecopy-key")]=e.value.trim()})}function P(){const e=i.branding;document.getElementById("b-mark").value=e.brandMark||"",document.getElementById("b-full").value=e.brandFull||"",document.getElementById("b-tagline").value=e.siteTagline||"",document.getElementById("c-bg").value=e.bgColor||"#070A11",document.getElementById("c-sec").value=e.secondaryColor||"#101827",document.getElementById("c-acc").value=e.accentColor||"#00D9FF",document.getElementById("c-acc2").value=e.secondaryAccentColor||"#3478F6",document.getElementById("c-txt").value=e.primaryTextColor||"#FFFFFF",document.getElementById("c-txt2").value=e.secondaryTextColor||"#A0AAB9"}function G(){i.branding.brandMark=document.getElementById("b-mark").value.trim(),i.branding.brandFull=document.getElementById("b-full").value.trim(),i.branding.siteTagline=document.getElementById("b-tagline").value.trim(),i.branding.bgColor=document.getElementById("c-bg").value,i.branding.secondaryColor=document.getElementById("c-sec").value,i.branding.accentColor=document.getElementById("c-acc").value,i.branding.secondaryAccentColor=document.getElementById("c-acc2").value,i.branding.primaryTextColor=document.getElementById("c-txt").value,i.branding.secondaryTextColor=document.getElementById("c-txt2").value,x(i)}function w(){const e=i.contact;document.getElementById("ct-email").value=e.email||"",document.getElementById("ct-phone").value=e.phone||"",document.getElementById("ct-location").value=e.location||"",document.getElementById("ct-avail").value=e.availability||"",document.getElementById("ct-note").value=e.responseNote||"";const l=document.getElementById("admin-socials-list");l.innerHTML=e.socials.map((t,a)=>`
      <div class="admin-grid-2" data-soc-idx="${a}" style="align-items:end;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
        <div class="form-field" style="margin:0;"><label>Platform Label</label><input class="form-input soc-label" value="${o(t.label)}" /></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end;">
          <div class="form-field" style="margin:0;flex:1;min-width:160px;"><label>URL</label><input class="form-input soc-url" value="${o(t.url)}" /></div>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:5px;padding-bottom:10px;">
            <input type="checkbox" class="soc-enabled" ${t.enabled!==!1?"checked":""} /> Show
          </label>
          <button type="button" class="btn btn-ghost soc-del" style="color:#f87171;">✕</button>
        </div>
      </div>`).join(""),l.querySelectorAll(".soc-del").forEach(t=>{t.addEventListener("click",()=>{i.contact.socials.splice(Number(t.closest("[data-soc-idx]").getAttribute("data-soc-idx")),1),w()})})}function D(){i.contact.email=document.getElementById("ct-email").value.trim(),i.contact.phone=document.getElementById("ct-phone").value.trim(),i.contact.location=document.getElementById("ct-location").value.trim(),i.contact.availability=document.getElementById("ct-avail").value.trim(),i.contact.responseNote=document.getElementById("ct-note").value.trim(),document.querySelectorAll("[data-soc-idx]").forEach(e=>{const l=Number(e.getAttribute("data-soc-idx")),t=i.contact.socials[l];t&&(t.label=e.querySelector(".soc-label").value.trim(),t.url=e.querySelector(".soc-url").value.trim(),t.enabled=e.querySelector(".soc-enabled").checked)})}function Q(){const e=j();document.getElementById("sb-url").value=e.url||"",document.getElementById("sb-key").value=e.anonKey||"",document.getElementById("sb-bucket").value=e.bucket||"portfolio-media"}function A(){W(),N(),I(),f(),Y(),G(),D()}async function h(){B(),await v(),await m(),b(),p(),J(),P(),w(),Q(),document.getElementById("admin-brand-mark").textContent=i.branding.brandMark||"VR."}function X(){var d;document.getElementById("admin-nav").addEventListener("click",n=>{const r=n.target.closest("[data-tab]");r&&k(r.getAttribute("data-tab"))}),document.getElementById("admin-mode-banner").addEventListener("click",n=>{const r=n.target.closest("[data-jump-tab]");r&&k(r.getAttribute("data-jump-tab"))}),document.getElementById("profile-photo-input").addEventListener("change",async n=>{var u;const r=(u=n.target.files)==null?void 0:u[0];if(!r)return;const s=await E(r,"profile");i.profile.profileImage=s.ref,await v(),c('Profile photograph uploaded! Click "Save All Changes".')}),document.getElementById("profile-photo-clear").addEventListener("click",async()=>{i.profile.profileImage="",await v(),c("Reverted to editable portrait placeholder.")}),document.getElementById("cv-file-input").addEventListener("change",async n=>{var u;const r=(u=n.target.files)==null?void 0:u[0];if(!r)return;const s=await E(r,"cv");i.profile.cvDataUrl=s.ref,i.profile.cvFileName=r.name,await v(),c('CV file uploaded! Click "Save All Changes".')}),document.getElementById("cv-file-clear").addEventListener("click",async()=>{i.profile.cvDataUrl="",i.profile.cvFileName="Vinod_Rukshan_CV.html",await v(),c("Reverted to auto-generated CV.")}),document.getElementById("add-project-btn").addEventListener("click",async()=>{N(),i.projects.unshift({id:`project-${Date.now()}`,title:"New Portfolio Project",category:"Software & Web",date:String(new Date().getFullYear()),featured:!0,summary:"Brief overview of the project problem and solution.",description:"Detailed case study description.",challenge:"",solution:"",outcome:"",technologies:["HTML5","CSS3","JavaScript"],coverImage:"./assets/images/projects/uiux-design-cover.svg",screenshots:[{url:"./assets/images/projects/uiux-design-cover.svg",caption:"Initial Preview"}],liveUrl:"",githubUrl:""}),await m(),c("New project added at top of list.")}),document.getElementById("add-exp-btn").addEventListener("click",()=>{I(),i.experience.unshift({id:`exp-${Date.now()}`,role:"New Role",organization:"Organization Name",period:"2026 – Present",type:"Experience",description:"Summary of responsibilities and achievements.",highlights:[]}),b()}),document.getElementById("add-edu-btn").addEventListener("click",()=>{I(),i.education.push({id:`edu-${Date.now()}`,degree:"Degree / Certification",institution:"Institution Name",period:"2026",location:"Sri Lanka",description:"Overview of studies.",highlights:[]}),b()}),document.getElementById("add-tech-skill-btn").addEventListener("click",()=>{f(),i.skills.technical.push({id:`sk-${Date.now()}`,name:"New Skill",level:85,note:"Core competency"}),p()}),document.getElementById("add-creative-skill-btn").addEventListener("click",()=>{f(),i.skills.creative.push({id:`sk-${Date.now()}`,name:"New Design Skill",level:85,note:"Creative workflow"}),p()}),document.getElementById("add-service-btn").addEventListener("click",()=>{f(),i.services.push({id:`srv-${Date.now()}`,number:`0${i.services.length+1}`,title:"New Service",description:"Service overview.",deliverables:["Deliverable 1"]}),p()}),document.getElementById("add-social-btn").addEventListener("click",()=>{D(),i.contact.socials.push({id:`soc-${Date.now()}`,label:"Website",url:"https://",enabled:!0}),w()}),document.getElementById("reset-colors-btn").addEventListener("click",()=>{i.branding={...O.branding},P(),x(i),c("Default futuristic palette restored.")}),document.getElementById("admin-save-all").addEventListener("click",async()=>{var n;try{A();const r=await S(i);document.getElementById("admin-brand-mark").textContent=i.branding.brandMark||"VR.";const s=document.getElementById("admin-preview-iframe");s&&document.getElementById("admin-preview-box").style.display!=="none"&&((n=s.contentWindow)==null||n.location.reload()),c(r.mode==="cloud"?"Published to Supabase Cloud & Local!":"Saved to Local Browser Storage!")}catch(r){c(`Save error: ${r.message}`)}});const e=document.getElementById("admin-preview-box"),l=document.getElementById("admin-preview-iframe"),t=document.getElementById("preview-page-select");document.getElementById("admin-preview-toggle").addEventListener("click",()=>{const n=e.style.display!=="none";e.style.display=n?"none":"block",n||(l.src=t.value,e.scrollIntoView({behavior:"smooth"}))}),t.addEventListener("change",()=>{l.src=t.value}),document.getElementById("preview-refresh-btn").addEventListener("click",()=>{l.src=t.value}),document.getElementById("sb-save-cfg").addEventListener("click",()=>{$({url:document.getElementById("sb-url").value,anonKey:document.getElementById("sb-key").value,bucket:document.getElementById("sb-bucket").value}),B(),c("Supabase connection settings saved.")}),document.getElementById("sb-signin-btn").addEventListener("click",async()=>{try{const n=document.getElementById("sb-email").value.trim(),r=document.getElementById("sb-pass").value;await q(n,r),B(),c("Signed in to Supabase Admin!")}catch(n){c(`Sign in failed: ${n.message}`)}});async function a(){var n;await K(),g=null,(n=document.getElementById("admin-shell"))==null||n.setAttribute("hidden",""),window.location.replace("./admin.html?auth=login")}(d=document.getElementById("admin-logout-btn"))==null||d.addEventListener("click",a),document.getElementById("sb-signout-btn").addEventListener("click",a),document.getElementById("sb-pull-btn").addEventListener("click",async()=>{i=await L(),await h(),c("Pulled latest portfolio data from cloud.")}),document.getElementById("export-json-btn").addEventListener("click",()=>{A();const n=new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),s=document.createElement("a");s.href=r,s.download=`vinod-rukshan-portfolio-backup-${new Date().toISOString().slice(0,10)}.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}),document.getElementById("import-json-input").addEventListener("change",async n=>{var s;const r=(s=n.target.files)==null?void 0:s[0];if(r)try{i=JSON.parse(await r.text()),await S(i),await h(),c("Portfolio JSON imported and saved!")}catch{c("Invalid JSON backup file.")}}),document.getElementById("reset-all-btn").addEventListener("click",async()=>{confirm("Reset all portfolio text, images, and theme settings back to defaults?")&&(i=await H(),await h(),c("All portfolio data reset to defaults."))})}function Z(e){const l=document.getElementById("admin-auth-gate"),t=document.getElementById("admin-shell"),a=document.getElementById("auth-checking-state"),d=document.getElementById("admin-login-form"),n=document.getElementById("gate-error"),r=document.getElementById("gate-cloud-details");t.setAttribute("hidden",""),l.removeAttribute("hidden"),a.setAttribute("hidden",""),d.removeAttribute("hidden");const s=j();document.getElementById("gate-sb-url").value=s.url||"",document.getElementById("gate-sb-key").value=s.anonKey||"",document.getElementById("gate-sb-bucket").value=s.bucket||"portfolio-media",s.fromEnv?r.setAttribute("hidden",""):C()?e==="not_admin"?(n.textContent="Access denied: your account is not registered as an authorized administrator.",n.removeAttribute("hidden")):e==="invalid_session"&&(n.textContent="Your administrator session expired. Please sign in again.",n.removeAttribute("hidden")):(r.open=!0,n.textContent="Supabase connection is not configured yet. Enter your Supabase Project URL and Anon Key below, or set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",n.removeAttribute("hidden")),document.getElementById("gate-save-cfg-btn").addEventListener("click",()=>{$({url:document.getElementById("gate-sb-url").value,anonKey:document.getElementById("gate-sb-key").value,bucket:document.getElementById("gate-sb-bucket").value}),n.setAttribute("hidden",""),c("Supabase connection settings saved. Sign in below.")}),d.addEventListener("submit",async u=>{u.preventDefault();const y=document.getElementById("gate-submit-btn"),T=document.getElementById("gate-email").value.trim(),U=document.getElementById("gate-password").value;n.setAttribute("hidden",""),y.disabled=!0,y.textContent="Signing In…";try{await q(T,U),window.location.replace("./admin.html")}catch(F){n.textContent=F.message||"Authentication failed.",n.removeAttribute("hidden"),y.disabled=!1,y.textContent="Sign In"}})}(async function(){var a,d;const l=new URLSearchParams(window.location.search),t=await R();if(!t.authorized){if(l.get("auth")!=="login"){const n=new URL("./admin.html",window.location.href);n.searchParams.set("auth","login"),window.location.replace(n.toString());return}Z(t.reason);return}l.get("auth")==="login"&&window.history.replaceState({},"","./admin.html"),g=t.user,(a=document.getElementById("admin-auth-gate"))==null||a.setAttribute("hidden",""),(d=document.getElementById("admin-shell"))==null||d.removeAttribute("hidden"),i=await L(),x(i),await h(),X()})();
