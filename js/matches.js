/**
 * FC KHUKURI AUCKLAND - MATCHES & TOURNAMENTS LOGIC
 * Dynamic NRF Fixture Rendering, Table Sync & Auckland Pitch Inspections
 */

document.addEventListener('DOMContentLoaded', () => {
  initMatchesPage();
});

let allFixtures = [];
let currentFilter = 'all';

async function initMatchesPage() {
  await loadFixtures();
  await loadPitchInspections();
  await loadFullStandings('senior_mens_conf');
  initFilterButtons();
  initStandingsSelector();
}

// 1. Fetch and render fixtures
async function loadFixtures() {
  const container = document.getElementById('matchesListContainer');
  if (!container || !window.NRF_API) return;

  container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:#94A3B8;">Connecting to NRF Auckland live match server...</div>`;

  allFixtures = await window.NRF_API.getNRFFixtures();
  renderFixtures();
}

function renderFixtures() {
  const container = document.getElementById('matchesListContainer');
  if (!container) return;

  let filtered = allFixtures;

  if (currentFilter === 'mens') {
    filtered = allFixtures.filter(m => m.competition.includes("Men's"));
  } else if (currentFilter === 'womens') {
    filtered = allFixtures.filter(m => m.competition.includes("Women's"));
  } else if (currentFilter === 'tournaments') {
    filtered = allFixtures.filter(m => m.matchType === 'Tournament' || m.competition.includes('Cup'));
  } else if (currentFilter === 'results') {
    filtered = allFixtures.filter(m => m.status === 'FT');
  } else if (currentFilter === 'upcoming') {
    filtered = allFixtures.filter(m => m.status === 'UPCOMING');
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:#94A3B8;">No fixtures found matching this filter category.</div>`;
    return;
  }

  container.innerHTML = filtered.map(m => {
    const isUpcoming = m.status === 'UPCOMING';
    const isHome = m.isHome;

    return `
      <div class="match-card">
        <div class="match-card-header">
          <span class="match-comp-title">${m.competition} • ${m.round}</span>
          <span class="match-status-badge ${isUpcoming ? 'upcoming' : 'completed'}">
            ${isUpcoming ? 'UPCOMING' : 'FULL TIME'}
          </span>
        </div>

        <div class="match-card-body">
          <div class="team-display ${m.homeTeam.includes('Khukuri') ? 'is-khukuri' : ''}">
            <img src="${m.homeBadge || 'assets/khukuri.svg'}" alt="${m.homeTeam}">
            <span class="name">${m.homeTeam}</span>
          </div>

          <div class="score-or-time">
            ${isUpcoming ? `
              <span class="time">${m.time}</span>
              <span style="font-size:0.75rem; color:var(--text-secondary);">${m.date}</span>
            ` : `
              <span class="score">${m.homeScore} - ${m.awayScore}</span>
              <span style="font-size:0.72rem; color:var(--status-green); font-weight:700;">FINAL</span>
            `}
          </div>

          <div class="team-display ${m.awayTeam.includes('Khukuri') ? 'is-khukuri' : ''}">
            <img src="${m.awayBadge || 'assets/khukuri.svg'}" alt="${m.awayTeam}">
            <span class="name">${m.awayTeam}</span>
          </div>
        </div>

        <div class="match-card-footer">
          <div class="match-venue" title="${m.venue}">
            📍 ${m.venue}
          </div>
          <button class="btn btn-secondary btn-sm" onclick="viewMatchDetails('${m.id}')">Details</button>
        </div>
      </div>
    `;
  }).join('');
}

// 2. Filter Button Events
function initFilterButtons() {
  const buttons = document.querySelectorAll('.match-filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderFixtures();
    });
  });
}

// 3. Auckland Pitch Inspections List
async function loadPitchInspections() {
  const container = document.getElementById('pitchStatusContainer');
  if (!container || !window.NRF_API) return;

  const pitches = await window.NRF_API.getAucklandPitchStatus();
  container.innerHTML = pitches.map(p => `
    <div class="pitch-item">
      <div>
        <strong style="color:var(--text-primary); font-size:0.9rem;">${p.ground}</strong>
        <div style="font-size:0.75rem; color:var(--text-secondary);">${p.area} • ${p.surface}</div>
      </div>
      <div>
        <span class="${p.status === 'OPEN' ? 'pitch-open' : 'pitch-pending'}">
          ${p.status === 'OPEN' ? '✓ OPEN' : '⏳ PENDING'}
        </span>
      </div>
    </div>
  `).join('');
}

// 4. Full NRF Standings Table
async function loadFullStandings(compKey) {
  const tbody = document.getElementById('fullStandingsBody');
  const title = document.getElementById('fullStandingsTitle');
  if (!tbody || !window.NRF_API) return;

  tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:30px;color:#94A3B8;">Loading official NRF League database...</td></tr>`;

  const res = await window.NRF_API.getNRFStandings(compKey);
  if (!res || !res.success) return;

  if (title) title.textContent = res.data.leagueName + ` (Season ${res.data.season})`;

  tbody.innerHTML = res.data.table.map(team => {
    const isFCK = team.team.includes('Khukuri');
    const formHtml = team.form.map(f => {
      const bg = f === 'W' ? '#10B981' : f === 'D' ? '#F59E0B' : '#EF4444';
      return `<span style="display:inline-block;width:18px;height:18px;line-height:18px;text-align:center;font-size:0.7rem;font-weight:800;background:${bg};color:#FFF;border-radius:3px;margin:0 1px;">${f}</span>`;
    }).join('');

    return `
      <tr class="${isFCK ? 'highlight-khukuri' : ''}">
        <td style="font-weight:800; color:${isFCK ? 'var(--accent-blue)' : 'inherit'};">#${team.pos}</td>
        <td>
          <strong>${team.team}</strong>
          ${team.status ? `<span style="font-size:0.68rem; margin-left:6px; color:var(--accent-blue);">(${team.status})</span>` : ''}
        </td>
        <td style="text-align:center;">${team.played}</td>
        <td style="text-align:center;">${team.won}</td>
        <td style="text-align:center;">${team.drawn}</td>
        <td style="text-align:center;">${team.lost}</td>
        <td style="text-align:center; color:var(--text-secondary);">${team.gf}</td>
        <td style="text-align:center; color:var(--text-secondary);">${team.ga}</td>
        <td style="text-align:center; font-weight:700;">${team.gd}</td>
        <td style="text-align:center; font-weight:900; color:var(--accent-blue); font-size:1rem;">${team.pts}</td>
        <td style="text-align:center;">${formHtml}</td>
      </tr>
    `;
  }).join('');
}

function initStandingsSelector() {
  const select = document.getElementById('standingsDivisionSelect');
  if (select) {
    select.addEventListener('change', (e) => {
      loadFullStandings(e.target.value);
    });
  }
}

// 5. Match Details Modal View
window.viewMatchDetails = function(matchId) {
  const match = allFixtures.find(m => m.id === matchId);
  if (!match) return;

  const contentEl = document.getElementById('matchDetailsModalBody');
  if (!contentEl) return;

  contentEl.innerHTML = `
    <div style="text-align:center; margin-bottom:20px;">
      <span style="font-size:0.8rem; color:var(--accent-blue); font-weight:700; text-transform:uppercase;">${match.competition} • ${match.round}</span>
      <h3 style="font-size:1.3rem; color:#FFF; margin:6px 0;">${match.homeTeam} vs ${match.awayTeam}</h3>
      <p style="color:var(--text-secondary); font-size:0.85rem;">📍 ${match.venue}</p>
    </div>

    <div style="background:rgba(0,0,0,0.3); padding:16px; border-radius:8px; margin-bottom:16px; border:1px solid var(--border-subtle);">
      <div style="display:flex; justify-content:space-between; font-size:0.88rem; margin-bottom:8px;">
        <span style="color:var(--text-secondary);">Match Date & Time:</span>
        <strong style="color:#FFF;">${match.date} • ${match.time || 'Completed'}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:0.88rem; margin-bottom:8px;">
        <span style="color:var(--text-secondary);">Ground Status:</span>
        <strong style="color:var(--status-green);">${match.pitchStatus || 'NRF Certified'}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:0.88rem;">
        <span style="color:var(--text-secondary);">Appointed Referee:</span>
        <strong style="color:var(--accent-blue);">${match.referee || 'NRF Official Panel'}</strong>
      </div>
      ${match.scorers ? `
        <div style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border-subtle); font-size:0.84rem; color:var(--text-secondary);">
          ⚽ <strong>Goal Scorers:</strong> ${match.scorers}
        </div>
      ` : ''}
    </div>

    <h4 style="color:#FFF; font-size:0.95rem; margin-bottom:8px;">FC Khukuri Squad Protocol</h4>
    <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.5; margin-bottom:16px;">
      Players must report to Keith Hay Park Pavilion 75 minutes prior to kickoff with full home kit (Crimson & Royal Blue), shin guards, and warm-up tracksuits.
    </p>

    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-secondary btn-sm" onclick="closeModal('matchDetailsModal')">Close</button>
      <a href="contact.html" class="btn btn-primary btn-sm">Venue Map & Directions</a>
    </div>
  `;

  openModal('matchDetailsModal');
};
