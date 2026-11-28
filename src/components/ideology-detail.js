import { createDetailDialog } from './detail-dialog.js';

export function createIdeologyDetail({ href, label }) {
  const detailContent = document.getElementById('detailContent');
  const detailDialog = createDetailDialog({
    overlay: document.getElementById('detailOverlay'),
    panel: document.getElementById('detailPanel'),
    content: detailContent,
    closeButton: document.getElementById('detailClose'),
  });

  return function openDetail(ideo, trigger) {
    detailContent.innerHTML = `
      <div class="dp-header" style="--accent-color:${ideo.color}">
        <div class="dp-accent-bar"></div>
        <div class="dp-header-body">
          <span class="dp-era">${ideo.era}</span>
          <h2>${ideo.label}</h2>
          <p class="dp-tagline">${ideo.tagline}</p>
        </div>
      </div>
      <div class="dp-body">
        <div class="dp-section">
          <h3>Grundprinciper</h3>
          <ul class="dp-list">
            ${ideo.core.map(c => `<li>${c}</li>`).join('')}
          </ul>
        </div>
        <div class="dp-section">
          <h3>Syn på staten</h3>
          <p>${ideo.stateSyn}</p>
        </div>
        <div class="dp-section">
          <h3>Ekonomiskt system</h3>
          <p>${ideo.ekonomi}</p>
        </div>
        <div class="dp-section">
          <h3>Centrala tänkare</h3>
          <div class="dp-thinkers">
            ${ideo.tänkare.map(t => `<span class="dp-thinker">${t}</span>`).join('')}
          </div>
        </div>
        <div class="dp-section dp-tension">
          <h3>Intern spänning</h3>
          <p>${ideo.spänningar}</p>
        </div>
        <div class="dp-action">
          <a href="${href}" class="btn btn-dark">${label}</a>
        </div>
      </div>
    `;
    detailDialog.open(trigger);
  };
}
