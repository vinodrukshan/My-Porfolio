import{g as $,b as x,s as y,D as C,c as B,d as L,f as A,h as q,j as N,k as P,l as D,m as T,n as F,e as o,o as M,p as U}from"./layout-C7-gxixQ.js";let a=$();x(a);function d(e){const l=document.getElementById("admin-toast");l&&(l.textContent=e,l.classList.add("visible"),clearTimeout(l._timer),l._timer=setTimeout(()=>l.classList.remove("visible"),3e3))}function g(){const e=document.getElementById("admin-mode-banner"),l=document.getElementById("admin-status-pill"),t=D(),i=T();t&&i?(e.className="mode-banner cloud",e.innerHTML=`
      <div>
        <strong>Cloud Sync Connected:</strong> Authenticated Supabase session active. Edits &amp; uploads persist across all devices.
      </div>
      <span class="pill pill-accent">Production Cloud Mode</span>`,l.textContent="Cloud Sync Active",l.className="pill pill-accent"):t?(e.className="mode-banner warning",e.innerHTML=`
      <div>
        <strong>Supabase Configured — Sign In Required:</strong> Edits currently stay in local browser storage until you sign in under <em>8. Cloud Backend &amp; Backup</em>.
      </div>
      <button type="button" class="btn btn-ghost" data-jump-tab="cloud">Sign In →</button>`,l.textContent="Local Preview (Signed Out)",l.className="pill"):(e.className="mode-banner warning",e.innerHTML=`
      <div>
        <strong>Local Browser Preview Mode (IndexedDB + localStorage):</strong> Great for editing and previewing on this device, but browser storage is <em>not</em> a secure multi-device production backend. Configure Supabase under <em>8. Cloud Backend &amp; Backup</em> for multi-device publishing.
      </div>
      <button type="button" class="btn btn-ghost" data-jump-tab="cloud">Configure Cloud →</button>`,l.textContent="Local Preview Mode",l.className="pill")}function I(e){document.querySelectorAll(".admin-tab-btn").forEach(l=>{l.classList.toggle("active",l.getAttribute("data-tab")===e)}),document.querySelectorAll(".admin-panel").forEach(l=>{l.classList.toggle("active",l.getAttribute("data-panel")===e)})}async function p(){const e=a.profile;document.getElementById("f-name").value=e.name||"",document.getElementById("f-badge").value=e.availabilityBadge||"",document.getElementById("f-title").value=e.title||"",document.getElementById("f-hero-intro").value=e.heroIntro||"",document.getElementById("f-about-lead").value=e.aboutLead||"",document.getElementById("f-about-body").value=e.aboutBody||"",document.getElementById("f-journey-title").value=e.journeyTitle||"",document.getElementById("f-journey-body").value=e.journeyBody||"",document.getElementById("f-interests").value=(e.interests||[]).join(", "),document.getElementById("admin-cv-name").textContent=e.cvDataUrl?`${e.cvFileName||"Uploaded CV"} (Custom File Active)`:"Auto-Generated HTML CV Fallback (Upload your PDF to replace)";const l=document.getElementById("admin-photo-preview-box");if(e.profileImage){const t=await F(e.profileImage);l.innerHTML=`<img class="admin-thumb-preview" src="${o(t||e.profileImage)}" alt="Profile preview" />`}else l.innerHTML='<div class="admin-thumb-preview" style="display:grid;place-items:center;color:var(--accent-primary);font-family:var(--font-display);font-weight:700;">NO PHOTO</div>'}function H(){a.profile.name=document.getElementById("f-name").value.trim(),a.profile.availabilityBadge=document.getElementById("f-badge").value.trim(),a.profile.title=document.getElementById("f-title").value.trim(),a.profile.heroIntro=document.getElementById("f-hero-intro").value.trim(),a.profile.aboutLead=document.getElementById("f-about-lead").value.trim(),a.profile.aboutBody=document.getElementById("f-about-body").value.trim(),a.profile.journeyTitle=document.getElementById("f-journey-title").value.trim(),a.profile.journeyBody=document.getElementById("f-journey-body").value.trim(),a.profile.interests=document.getElementById("f-interests").value.split(",").map(e=>e.trim()).filter(Boolean)}async function u(){const e=document.getElementById("admin-projects-list");e.innerHTML=a.projects.map((l,t)=>{var i;return`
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
              src="${(i=l.coverImage)!=null&&i.startsWith("idb://")?"":o(l.coverImage||"")}"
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
            ${(l.screenshots||[]).map((n,r)=>{var s;return`
                <div class="screenshot-chip" data-shot-idx="${r}">
                  <img data-media-src="${o(n.url)}" src="${(s=n.url)!=null&&s.startsWith("idb://")?"":o(n.url)}" alt="" />
                  <div style="padding: 6px 8px;">
                    <input class="form-input shot-caption" style="padding:5px 8px;font-size:0.78rem;" type="text" value="${o(n.caption||"")}" placeholder="Caption" />
                  </div>
                  <div class="screenshot-chip-actions">
                    <span>#${r+1}</span>
                    <button type="button" class="shot-remove" style="background:none;border:none;color:#f87171;cursor:pointer;">Remove</button>
                  </div>
                </div>`}).join("")}
          </div>
        </div>
      </div>`}).join(""),await M(e),e.querySelectorAll("[data-proj-idx]").forEach(l=>{const t=Number(l.getAttribute("data-proj-idx")),i=a.projects[t];l.querySelector(".proj-delete").addEventListener("click",()=>{a.projects.splice(t,1),u()}),l.querySelector(".proj-cover-upload").addEventListener("change",async n=>{var c;const r=(c=n.target.files)==null?void 0:c[0];if(!r)return;const s=await y(r,"projects");i.coverImage=s.ref,await u(),d('Cover image updated. Click "Save All Changes" to publish.')}),l.querySelector(".proj-multi-upload").addEventListener("change",async n=>{const r=Array.from(n.target.files||[]);if(r.length){i.screenshots=i.screenshots||[];for(const s of r){const c=await y(s,"projects");i.screenshots.push({url:c.ref,caption:s.name.replace(/\.[^.]+$/,"")})}await u(),d(`Added ${r.length} screenshot(s). Click "Save All Changes" to publish.`)}}),l.querySelectorAll(".shot-remove").forEach(n=>{n.addEventListener("click",()=>{const r=Number(n.closest("[data-shot-idx]").getAttribute("data-shot-idx"));i.screenshots.splice(r,1),u()})})})}function k(){document.querySelectorAll("[data-proj-idx]").forEach(e=>{const l=Number(e.getAttribute("data-proj-idx")),t=a.projects[l];t&&(t.title=e.querySelector(".proj-title").value.trim(),t.category=e.querySelector(".proj-category").value.trim(),t.date=e.querySelector(".proj-date").value.trim(),t.featured=e.querySelector(".proj-featured").checked,t.technologies=e.querySelector(".proj-tech").value.split(",").map(i=>i.trim()).filter(Boolean),t.liveUrl=e.querySelector(".proj-live").value.trim(),t.githubUrl=e.querySelector(".proj-github").value.trim(),t.summary=e.querySelector(".proj-summary").value.trim(),t.description=e.querySelector(".proj-desc").value.trim(),t.challenge=e.querySelector(".proj-challenge").value.trim(),t.solution=e.querySelector(".proj-solution").value.trim(),t.outcome=e.querySelector(".proj-outcome").value.trim(),e.querySelectorAll("[data-shot-idx]").forEach(i=>{var r;const n=Number(i.getAttribute("data-shot-idx"));(r=t.screenshots)!=null&&r[n]&&(t.screenshots[n].caption=i.querySelector(".shot-caption").value.trim())}))})}function v(){const e=document.getElementById("admin-experience-list");e.innerHTML=a.experience.map((t,i)=>`
      <div class="admin-card" data-exp-idx="${i}">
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
      </div>`).join(""),e.querySelectorAll(".exp-del").forEach(t=>{t.addEventListener("click",()=>{const i=Number(t.closest("[data-exp-idx]").getAttribute("data-exp-idx"));a.experience.splice(i,1),v()})});const l=document.getElementById("admin-education-list");l.innerHTML=a.education.map((t,i)=>`
      <div class="admin-card" data-edu-idx="${i}">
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
      </div>`).join(""),l.querySelectorAll(".edu-del").forEach(t=>{t.addEventListener("click",()=>{const i=Number(t.closest("[data-edu-idx]").getAttribute("data-edu-idx"));a.education.splice(i,1),v()})})}function h(){document.querySelectorAll("[data-exp-idx]").forEach(e=>{const l=Number(e.getAttribute("data-exp-idx")),t=a.experience[l];t&&(t.role=e.querySelector(".exp-role").value.trim(),t.organization=e.querySelector(".exp-org").value.trim(),t.period=e.querySelector(".exp-period").value.trim(),t.type=e.querySelector(".exp-type").value.trim(),t.description=e.querySelector(".exp-desc").value.trim(),t.highlights=e.querySelector(".exp-hi").value.split(`
`).map(i=>i.trim()).filter(Boolean))}),document.querySelectorAll("[data-edu-idx]").forEach(e=>{const l=Number(e.getAttribute("data-edu-idx")),t=a.education[l];t&&(t.degree=e.querySelector(".edu-deg").value.trim(),t.institution=e.querySelector(".edu-inst").value.trim(),t.period=e.querySelector(".edu-period").value.trim(),t.location=e.querySelector(".edu-loc").value.trim(),t.description=e.querySelector(".edu-desc").value.trim(),t.highlights=e.querySelector(".edu-hi").value.split(",").map(i=>i.trim()).filter(Boolean))})}function m(){const e=(t,i,n)=>{const r=document.getElementById(t);r.innerHTML=i.map((s,c)=>`
        <div class="admin-grid-2" data-skill-key="${n}" data-skill-idx="${c}" style="align-items:end;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--border-subtle);">
          <div class="form-field" style="margin:0;"><label>Skill Name</label><input class="form-input sk-name" value="${o(s.name)}" /></div>
          <div style="display:flex;gap:10px;align-items:end;">
            <div class="form-field" style="margin:0;flex:1;"><label>Note</label><input class="form-input sk-note" value="${o(s.note||"")}" /></div>
            <div class="form-field" style="margin:0;width:84px;"><label>%</label><input class="form-input sk-lvl" type="number" min="10" max="100" value="${Number(s.level||85)}" /></div>
            <button type="button" class="btn btn-ghost sk-del" style="color:#f87171;">✕</button>
          </div>
        </div>`).join(""),r.querySelectorAll(".sk-del").forEach(s=>{s.addEventListener("click",()=>{const c=s.closest("[data-skill-idx]");a.skills[n].splice(Number(c.getAttribute("data-skill-idx")),1),m()})})};e("admin-tech-skills-list",a.skills.technical,"technical"),e("admin-creative-skills-list",a.skills.creative,"creative");const l=document.getElementById("admin-services-list");l.innerHTML=a.services.map((t,i)=>`
      <div class="admin-card" data-srv-idx="${i}">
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
      </div>`).join(""),l.querySelectorAll(".srv-del").forEach(t=>{t.addEventListener("click",()=>{a.services.splice(Number(t.closest("[data-srv-idx]").getAttribute("data-srv-idx")),1),m()})})}function b(){document.querySelectorAll("[data-skill-idx]").forEach(e=>{var n;const l=e.getAttribute("data-skill-key"),t=Number(e.getAttribute("data-skill-idx")),i=(n=a.skills[l])==null?void 0:n[t];i&&(i.name=e.querySelector(".sk-name").value.trim(),i.note=e.querySelector(".sk-note").value.trim(),i.level=Number(e.querySelector(".sk-lvl").value||85))}),document.querySelectorAll("[data-srv-idx]").forEach(e=>{const l=Number(e.getAttribute("data-srv-idx")),t=a.services[l];t&&(t.number=e.querySelector(".srv-num").value.trim(),t.title=e.querySelector(".srv-title").value.trim(),t.description=e.querySelector(".srv-desc").value.trim(),t.deliverables=e.querySelector(".srv-deliv").value.split(",").map(i=>i.trim()).filter(Boolean))})}function O(){const e=document.getElementById("admin-pagecopy-fields");e.innerHTML=Object.entries(a.pageCopy).map(([l,t])=>`
      <div class="form-field">
        <label for="pc-${l}">${o(l)}</label>
        <input id="pc-${l}" data-pagecopy-key="${l}" class="form-input" value="${o(t)}" />
      </div>`).join("")}function R(){document.querySelectorAll("[data-pagecopy-key]").forEach(e=>{a.pageCopy[e.getAttribute("data-pagecopy-key")]=e.value.trim()})}function w(){const e=a.branding;document.getElementById("b-mark").value=e.brandMark||"",document.getElementById("b-full").value=e.brandFull||"",document.getElementById("b-tagline").value=e.siteTagline||"",document.getElementById("c-bg").value=e.bgColor||"#070A11",document.getElementById("c-sec").value=e.secondaryColor||"#101827",document.getElementById("c-acc").value=e.accentColor||"#00D9FF",document.getElementById("c-acc2").value=e.secondaryAccentColor||"#3478F6",document.getElementById("c-txt").value=e.primaryTextColor||"#FFFFFF",document.getElementById("c-txt2").value=e.secondaryTextColor||"#A0AAB9"}function z(){a.branding.brandMark=document.getElementById("b-mark").value.trim(),a.branding.brandFull=document.getElementById("b-full").value.trim(),a.branding.siteTagline=document.getElementById("b-tagline").value.trim(),a.branding.bgColor=document.getElementById("c-bg").value,a.branding.secondaryColor=document.getElementById("c-sec").value,a.branding.accentColor=document.getElementById("c-acc").value,a.branding.secondaryAccentColor=document.getElementById("c-acc2").value,a.branding.primaryTextColor=document.getElementById("c-txt").value,a.branding.secondaryTextColor=document.getElementById("c-txt2").value,x(a)}function E(){const e=a.contact;document.getElementById("ct-email").value=e.email||"",document.getElementById("ct-phone").value=e.phone||"",document.getElementById("ct-location").value=e.location||"",document.getElementById("ct-avail").value=e.availability||"",document.getElementById("ct-note").value=e.responseNote||"";const l=document.getElementById("admin-socials-list");l.innerHTML=e.socials.map((t,i)=>`
      <div class="admin-grid-2" data-soc-idx="${i}" style="align-items:end;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
        <div class="form-field" style="margin:0;"><label>Platform Label</label><input class="form-input soc-label" value="${o(t.label)}" /></div>
        <div style="display:flex;gap:10px;align-items:end;">
          <div class="form-field" style="margin:0;flex:1;"><label>URL</label><input class="form-input soc-url" value="${o(t.url)}" /></div>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:5px;padding-bottom:10px;">
            <input type="checkbox" class="soc-enabled" ${t.enabled!==!1?"checked":""} /> Show
          </label>
          <button type="button" class="btn btn-ghost soc-del" style="color:#f87171;">✕</button>
        </div>
      </div>`).join(""),l.querySelectorAll(".soc-del").forEach(t=>{t.addEventListener("click",()=>{a.contact.socials.splice(Number(t.closest("[data-soc-idx]").getAttribute("data-soc-idx")),1),E()})})}function j(){a.contact.email=document.getElementById("ct-email").value.trim(),a.contact.phone=document.getElementById("ct-phone").value.trim(),a.contact.location=document.getElementById("ct-location").value.trim(),a.contact.availability=document.getElementById("ct-avail").value.trim(),a.contact.responseNote=document.getElementById("ct-note").value.trim(),document.querySelectorAll("[data-soc-idx]").forEach(e=>{const l=Number(e.getAttribute("data-soc-idx")),t=a.contact.socials[l];t&&(t.label=e.querySelector(".soc-label").value.trim(),t.url=e.querySelector(".soc-url").value.trim(),t.enabled=e.querySelector(".soc-enabled").checked)})}function V(){const e=U();document.getElementById("sb-url").value=e.url||"",document.getElementById("sb-key").value=e.anonKey||"",document.getElementById("sb-bucket").value=e.bucket||"portfolio-media"}function S(){H(),k(),h(),b(),R(),z(),j()}async function f(){g(),await p(),await u(),v(),m(),O(),w(),E(),V(),document.getElementById("admin-brand-mark").textContent=a.branding.brandMark||"VR."}function W(){document.getElementById("admin-nav").addEventListener("click",i=>{const n=i.target.closest("[data-tab]");n&&I(n.getAttribute("data-tab"))}),document.getElementById("admin-mode-banner").addEventListener("click",i=>{const n=i.target.closest("[data-jump-tab]");n&&I(n.getAttribute("data-jump-tab"))}),document.getElementById("profile-photo-input").addEventListener("change",async i=>{var s;const n=(s=i.target.files)==null?void 0:s[0];if(!n)return;const r=await y(n,"profile");a.profile.profileImage=r.ref,await p(),d('Profile photograph uploaded! Click "Save All Changes".')}),document.getElementById("profile-photo-clear").addEventListener("click",async()=>{a.profile.profileImage="",await p(),d("Reverted to editable portrait placeholder.")}),document.getElementById("cv-file-input").addEventListener("change",async i=>{var s;const n=(s=i.target.files)==null?void 0:s[0];if(!n)return;const r=await y(n,"cv");a.profile.cvDataUrl=r.ref,a.profile.cvFileName=n.name,await p(),d('CV file uploaded! Click "Save All Changes".')}),document.getElementById("cv-file-clear").addEventListener("click",async()=>{a.profile.cvDataUrl="",a.profile.cvFileName="Vinod_Rukshan_CV.html",await p(),d("Reverted to auto-generated CV.")}),document.getElementById("add-project-btn").addEventListener("click",async()=>{k(),a.projects.unshift({id:`project-${Date.now()}`,title:"New Portfolio Project",category:"Software & Web",date:String(new Date().getFullYear()),featured:!0,summary:"Brief overview of the project problem and solution.",description:"Detailed case study description.",challenge:"",solution:"",outcome:"",technologies:["HTML5","CSS3","JavaScript"],coverImage:"./assets/images/projects/uiux-design-cover.svg",screenshots:[{url:"./assets/images/projects/uiux-design-cover.svg",caption:"Initial Preview"}],liveUrl:"",githubUrl:""}),await u(),d("New project added at top of list.")}),document.getElementById("add-exp-btn").addEventListener("click",()=>{h(),a.experience.unshift({id:`exp-${Date.now()}`,role:"New Role",organization:"Organization Name",period:"2026 – Present",type:"Experience",description:"Summary of responsibilities and achievements.",highlights:[]}),v()}),document.getElementById("add-edu-btn").addEventListener("click",()=>{h(),a.education.push({id:`edu-${Date.now()}`,degree:"Degree / Certification",institution:"Institution Name",period:"2026",location:"Sri Lanka",description:"Overview of studies.",highlights:[]}),v()}),document.getElementById("add-tech-skill-btn").addEventListener("click",()=>{b(),a.skills.technical.push({id:`sk-${Date.now()}`,name:"New Skill",level:85,note:"Core competency"}),m()}),document.getElementById("add-creative-skill-btn").addEventListener("click",()=>{b(),a.skills.creative.push({id:`sk-${Date.now()}`,name:"New Design Skill",level:85,note:"Creative workflow"}),m()}),document.getElementById("add-service-btn").addEventListener("click",()=>{b(),a.services.push({id:`srv-${Date.now()}`,number:`0${a.services.length+1}`,title:"New Service",description:"Service overview.",deliverables:["Deliverable 1"]}),m()}),document.getElementById("add-social-btn").addEventListener("click",()=>{j(),a.contact.socials.push({id:`soc-${Date.now()}`,label:"Website",url:"https://",enabled:!0}),E()}),document.getElementById("reset-colors-btn").addEventListener("click",()=>{a.branding={...C.branding},w(),x(a),d("Default futuristic palette restored.")}),document.getElementById("admin-save-all").addEventListener("click",async()=>{var i;try{S();const n=await B(a);document.getElementById("admin-brand-mark").textContent=a.branding.brandMark||"VR.";const r=document.getElementById("admin-preview-iframe");r&&document.getElementById("admin-preview-box").style.display!=="none"&&((i=r.contentWindow)==null||i.location.reload()),d(n.mode==="cloud"?"Published to Supabase Cloud & Local!":"Saved to Local Browser Storage!")}catch(n){d(`Save error: ${n.message}`)}});const e=document.getElementById("admin-preview-box"),l=document.getElementById("admin-preview-iframe"),t=document.getElementById("preview-page-select");document.getElementById("admin-preview-toggle").addEventListener("click",()=>{const i=e.style.display!=="none";e.style.display=i?"none":"block",i||(l.src=t.value,e.scrollIntoView({behavior:"smooth"}))}),t.addEventListener("change",()=>{l.src=t.value}),document.getElementById("preview-refresh-btn").addEventListener("click",()=>{l.src=t.value}),document.getElementById("sb-save-cfg").addEventListener("click",()=>{L({url:document.getElementById("sb-url").value,anonKey:document.getElementById("sb-key").value,bucket:document.getElementById("sb-bucket").value}),g(),d("Supabase connection settings saved.")}),document.getElementById("sb-signin-btn").addEventListener("click",async()=>{try{const i=document.getElementById("sb-email").value.trim(),n=document.getElementById("sb-pass").value;await A(i,n),g(),d("Signed in to Supabase Admin!")}catch(i){d(`Sign in failed: ${i.message}`)}}),document.getElementById("sb-signout-btn").addEventListener("click",async()=>{await q(),g(),d("Signed out of Supabase.")}),document.getElementById("sb-pull-btn").addEventListener("click",async()=>{a=await N(),await f(),d("Pulled latest portfolio data from cloud.")}),document.getElementById("export-json-btn").addEventListener("click",()=>{S();const i=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),n=URL.createObjectURL(i),r=document.createElement("a");r.href=n,r.download=`vinod-rukshan-portfolio-backup-${new Date().toISOString().slice(0,10)}.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}),document.getElementById("import-json-input").addEventListener("change",async i=>{var r;const n=(r=i.target.files)==null?void 0:r[0];if(n)try{a=JSON.parse(await n.text()),await B(a),await f(),d("Portfolio JSON imported and saved!")}catch{d("Invalid JSON backup file.")}}),document.getElementById("reset-all-btn").addEventListener("click",async()=>{confirm("Reset all portfolio text, images, and theme settings back to defaults?")&&(a=await P(),await f(),d("All portfolio data reset to defaults."))})}(async function(){await f(),W()})();
