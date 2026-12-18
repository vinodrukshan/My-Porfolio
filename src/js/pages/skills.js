import { runPageAnimations } from '../ui/animations.js';
import { escapeHtml, initPublicPage } from '../ui/layout.js';

function renderSkillGroup(title, eyebrow, list) {
  return `
    <div class="surface-card skill-group-card" data-reveal>
      <span class="eyebrow">${eyebrow}</span>
      <h2 style="font-size: 1.7rem; margin-top: 10px;">${title}</h2>
      <div class="skill-list">
        ${list
          .map(
            (sk) => `
            <div class="skill-row">
              <div class="skill-row-top">
                <span class="skill-name">${escapeHtml(sk.name)}</span>
                <span class="skill-note">${escapeHtml(sk.note || `${sk.level}%`)}</span>
              </div>
              <div class="skill-bar-track">
                <div class="skill-bar-fill" data-skill-level="${Number(sk.level || 85)}" style="width: ${Number(sk.level || 85)}%;"></div>
              </div>
            </div>`,
          )
          .join('')}
      </div>
    </div>`;
}

initPublicPage('skills', async (data) => {
  const main = document.getElementById('page-content');
  if (!main) return;

  const { skills, pageCopy } = data;

  main.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" data-hero-animate>Skill Matrix</span>
        <h1 class="text-gradient" data-hero-animate>${escapeHtml(pageCopy.skillsPageTitle)}</h1>
        <p data-hero-animate>${escapeHtml(pageCopy.skillsPageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="skills-columns">
          ${renderSkillGroup('Technical &amp; Engineering', 'Code, Systems &amp; Hardware', skills.technical)}
          ${renderSkillGroup('Creative &amp; Product Design', 'Interfaces, Visuals &amp; Brand', skills.creative)}
        </div>
      </div>
    </section>`;

  runPageAnimations();
});
