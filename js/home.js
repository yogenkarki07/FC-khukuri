/**
 * FC KHUKURI AUCKLAND - HOME PAGE LOGIC
 * Match Countdown, Dynamic NRF League Ticker, and Interactive Widgets
 */

document.addEventListener('DOMContentLoaded', () => {
  initMatchCountdown();
  initHomeLeagueStandings();
});

// 1. Matchday Countdown Timer
function initMatchCountdown() {
  // Target: Next match Saturday at 14:30 NZST
  const now = new Date();
  const targetDate = new Date();
  // Calculate next Saturday
  const dayOffset = (6 - now.getDay() + 7) % 7 || 7;
  targetDate.setDate(now.getDate() + dayOffset);
  targetDate.setHours(14, 30, 0, 0);

  const daysEl = document.getElementById('countDays');
  const hoursEl = document.getElementById('countHours');
  const minsEl = document.getElementById('countMins');
  const secsEl = document.getElementById('countSecs');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  function updateTimer() {
    const currentTime = new Date().getTime();
    const distance = targetDate.getTime() - currentTime;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// 2. NRF Home Standings Table Loader & Tab Switching
async function initHomeLeagueStandings() {
  const container = document.getElementById('homeStandingsBody');
  const titleEl = document.getElementById('currentLeagueTitle');
  const tabButtons = document.querySelectorAll('.league-tab-btn');

  if (!container || !window.NRF_API) return;

  async function loadStandings(competitionKey) {
    container.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:#94A3B8;">Fetching live NRF Auckland table...</td></tr>`;

    const res = await window.NRF_API.getNRFStandings(competitionKey);
    if (!res || !res.success) {
      container.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#EF4444;">Failed to sync with NRF database.</td></tr>`;
      return;
    }

    if (titleEl) titleEl.textContent = res.data.leagueName + ` (${res.data.season})`;

    const rows = res.data.table.slice(0, 5).map(item => {
      const isKhukuri = item.team.includes('Khukuri');
      const formBadges = item.form.map(f => {
        const color = f === 'W' ? '#10B981' : f === 'D' ? '#F59E0B' : '#EF4444';
        return `<span style="display:inline-block;width:16px;height:16px;line-height:16px;text-align:center;font-size:0.65rem;border-radius:3px;background:${color};color:#FFF;margin-right:2px;font-weight:700;">${f}</span>`;
      }).join('');

      return `
        <tr class="${isKhukuri ? 'highlight-khukuri' : ''}">
          <td style="font-weight:800;color:${isKhukuri ? 'var(--accent-blue)' : 'inherit'}">#${item.pos}</td>
          <td><strong>${item.team}</strong></td>
          <td style="text-align:center;">${item.played}</td>
          <td style="text-align:center;">${item.won}</td>
          <td style="text-align:center;color:var(--text-secondary);">${item.gd}</td>
          <td style="text-align:center;font-weight:800;color:var(--accent-blue);">${item.pts}</td>
          <td style="text-align:center;">${formBadges}</td>
        </tr>
      `;
    }).join('');

    container.innerHTML = rows;
  }

  // Bind tab buttons
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.comp;
      loadStandings(key);
    });
  });

  // Initial load
  loadStandings('senior_mens_conf');

  // Sync button listener
  const refreshBtn = document.getElementById('refreshNrfBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', async () => {
      refreshBtn.disabled = true;
      refreshBtn.textContent = 'Syncing...';
      const activeTab = document.querySelector('.league-tab-btn.active');
      const key = activeTab ? activeTab.dataset.comp : 'senior_mens_conf';
      await loadStandings(key);
      refreshBtn.disabled = false;
      refreshBtn.textContent = '⚡ Re-sync NRF Data';
      showToast('Northern Region Football tables synced successfully!', 'success');
    });
  }
}
