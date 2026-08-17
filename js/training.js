/**
 * FC KHUKURI AUCKLAND - TRAINING SESSIONS LOGIC
 * Comprehensive Schedules across Senior, Reserve, & Youth Teams (Men & Women)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTrainingSchedule();
  initAttendanceCheckIn();
});

const trainingSessions = [
  // Senior Men's First Team
  {
    id: "TRN-M-01",
    squadCategory: "senior_men",
    squadLabel: "Senior Men's First Team (NRF Conf)",
    day: "Tuesday",
    dayCode: 2,
    time: "18:45 – 20:45 NZST",
    venue: "Keith Hay Park Turf 1",
    coach: "Coach Roshan Gurung",
    focus: "Match Strategy & Tactical Transition 4-3-3",
    description: "High-tempo phase-of-play drills focusing on defensive compactness, pressing triggers, and quick counter-attack ball progression into the final third.",
    gear: "Crimson Training Jersey, Shinguards, Turf/Stud Boots"
  },
  {
    id: "TRN-M-02",
    squadCategory: "senior_men",
    squadLabel: "Senior Men's First Team (NRF Conf)",
    day: "Thursday",
    dayCode: 4,
    time: "19:00 – 21:00 NZST",
    venue: "Ngahue Reserve Turf 1",
    coach: "Coach Roshan Gurung & Anish Gurung",
    focus: "Set Pieces, Corner Routines & Small-Sided Game",
    description: "Dead-ball mastery: attacking corners, defensive zonal marking, direct free-kick variations, followed by a high-intensity 8v8 conditioned match.",
    gear: "Royal Blue Away Kit, Shinguards, Hydration Flask"
  },

  // Senior Women's First Team
  {
    id: "TRN-W-01",
    squadCategory: "senior_women",
    squadLabel: "Senior Women's First Team (NRF Alliance)",
    day: "Wednesday",
    dayCode: 3,
    time: "18:00 – 19:45 NZST",
    venue: "Ngahue Reserve Field 1",
    coach: "Coach Sabina Thapa",
    focus: "Positional Play & Overload Combinations",
    description: "Rondos with directional outlets, wide channel crossing drills, and 3v2 overload simulations in the attacking third.",
    gear: "Crimson Training Top, Turf Footwear"
  },
  {
    id: "TRN-W-02",
    squadCategory: "senior_women",
    squadLabel: "Senior Women's First Team (NRF Alliance)",
    day: "Friday",
    dayCode: 5,
    time: "18:30 – 20:00 NZST",
    venue: "Keith Hay Park Turf 2",
    coach: "Coach Sabina Thapa",
    focus: "Match-Eve Activation & Precision Finishing",
    description: "Light neuromuscular activation, sprint speed drills, shooting circuit from edge of box, and tactical review of upcoming weekend opponent.",
    gear: "Full Club Tracksuit, Boots"
  },

  // Reserve Teams (Men & Women)
  {
    id: "TRN-RES-01",
    squadCategory: "reserves",
    squadLabel: "Men's Reserve Squad",
    day: "Monday",
    dayCode: 1,
    time: "18:30 – 20:15 NZST",
    venue: "Keith Hay Park Field 2",
    coach: "Coach Sunil Poudel",
    focus: "Aerobic Conditioning & Ball Circulation",
    description: "Pre-season fitness foundation, beep-test intervals, and 4v4 possession boxes emphasizing 2-touch maximum speed.",
    gear: "Training Bibs Provided, Running/Stud Shoes"
  },
  {
    id: "TRN-RES-02",
    squadCategory: "reserves",
    squadLabel: "Women's Reserve Squad",
    day: "Thursday",
    dayCode: 4,
    time: "18:00 – 19:30 NZST",
    venue: "Keith Hay Park Turf 2",
    coach: "Coach Rita KC",
    focus: "Defensive Shape & 1v1 Tackling Technique",
    description: "Channel defending, intercepting passing lanes, recovery runs, and goalkeeper distribution practice.",
    gear: "Club Training Kit, Shinguards"
  },

  // Youth Academy Teams (U13, U15, U17, U19 - Boys & Girls)
  {
    id: "TRN-Y-01",
    squadCategory: "youth",
    squadLabel: "Youth Academy U17 & U19 Development",
    day: "Tuesday",
    dayCode: 2,
    time: "17:00 – 18:30 NZST",
    venue: "Keith Hay Park Turf 1",
    coach: "Academy Lead Bikash Shrestha",
    focus: "Speed of Thought & High-Press Organization",
    description: "Advanced tactical clinic for aspiring senior players. Focus on scanning under pressure, switching play, and creating central overloads.",
    gear: "Youth Academy Kit, Boots, Shinguards"
  },
  {
    id: "TRN-Y-02",
    squadCategory: "youth",
    squadLabel: "Junior Academy U13 & U15 (Boys & Girls)",
    day: "Saturday",
    dayCode: 6,
    time: "09:00 – 10:45 NZST",
    venue: "Ngahue Reserve Turf 1",
    coach: "Youth Coaches & Senior Mentor Players",
    focus: "Ball Mastery, 1v1 Skills & Fun Matchplay",
    description: "Fundamental skill development using Coerver coaching methods: Cruyff turns, stepovers, dribbling mazes, and mini 5v5 tournaments.",
    gear: "Junior Khukuri Shirt, Studs or Turf Shoes"
  },
  {
    id: "TRN-Y-03",
    squadCategory: "youth",
    squadLabel: "Youth Academy All-Grades Tactical Lab",
    day: "Thursday",
    dayCode: 4,
    time: "17:15 – 18:45 NZST",
    venue: "Mt Roskill Indoor Sports Hub",
    coach: "Coach Bikash Shrestha",
    focus: "Futsal Technique & Quick-Foot Reflexes",
    description: "Fast-paced indoor futsal session designed to maximize touches per minute and elevate close-control instincts in restricted spaces.",
    gear: "Non-marking Indoor Futsal Shoes"
  }
];

let selectedCategory = 'all';
let selectedDay = 'all';

function initTrainingSchedule() {
  const container = document.getElementById('sessionsGridContainer');
  const catPills = document.querySelectorAll('.squad-filter-pill');
  const dayButtons = document.querySelectorAll('.day-btn');

  function render() {
    if (!container) return;

    let filtered = trainingSessions;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(s => s.squadCategory === selectedCategory);
    }

    if (selectedDay !== 'all') {
      filtered = filtered.filter(s => s.day.toLowerCase() === selectedDay.toLowerCase());
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:48px 20px; background:var(--bg-card); border-radius:var(--radius-lg); border:1px solid var(--border-subtle);">
          <div style="font-size:2rem; margin-bottom:8px;">⚽</div>
          <h3 style="color:#FFF; font-size:1.1rem; margin-bottom:6px;">No Scheduled Training Sessions Found</h3>
          <p style="color:var(--text-secondary); font-size:0.88rem;">Try selecting "All Days" or changing your squad category filter.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(s => `
      <div class="session-card">
        <div class="session-badge-strip">
          <span class="squad-target-tag">🛡️ ${s.squadLabel}</span>
          <span class="session-time-tag">⏰ ${s.day} • ${s.time}</span>
        </div>

        <div class="session-card-body">
          <h3 class="session-title">${s.focus}</h3>
          <span class="session-focus-pill">${s.squadCategory.toUpperCase()}</span>
          <p class="session-desc">${s.description}</p>

          <div class="session-meta-grid">
            <div>📍 <strong>Ground:</strong> ${s.venue}</div>
            <div>👤 <strong>Lead:</strong> ${s.coach}</div>
            <div style="grid-column:1/-1; font-size:0.78rem; color:var(--accent-blue);">
              👟 <strong>Required Kit:</strong> ${s.gear}
            </div>
          </div>
        </div>

        <div class="session-card-footer">
          <span style="font-size:0.75rem; color:var(--status-green); font-weight:700;">✓ Turf Session Confirmed</span>
          <button class="btn btn-primary btn-sm" onclick="quickCheckIn('${s.id}', '${s.squadLabel}')">Player Check-In</button>
        </div>
      </div>
    `).join('');
  }

  // Category Pill events
  catPills.forEach(pill => {
    pill.addEventListener('click', () => {
      catPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedCategory = pill.dataset.category;
      render();
    });
  });

  // Day Button events
  dayButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      dayButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDay = btn.dataset.day;
      render();
    });
  });

  render();
}

// 2. Attendance Check-in Handler
function initAttendanceCheckIn() {
  const form = document.getElementById('attendanceCheckInForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('attPlayerName').value.trim();
    const squad = document.getElementById('attSquadSelect').value;
    const session = document.getElementById('attSessionSelect').value;

    if (!name || !squad || !session) {
      showToast('Please fill all attendance check-in fields', 'error');
      return;
    }

    const checkInRecord = {
      id: 'ATT-' + Date.now(),
      name,
      squad,
      session,
      timestamp: new Date().toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' })
    };

    const stored = JSON.parse(localStorage.getItem('fck_attendance') || '[]');
    stored.push(checkInRecord);
    localStorage.setItem('fck_attendance', JSON.stringify(stored));

    form.reset();
    showToast(`✓ Check-In Recorded for ${name} (${squad})! Coach notified.`, 'success');
  });
}

window.quickCheckIn = function(sessionId, squadLabel) {
  const nameInput = document.getElementById('attPlayerName');
  const squadSelect = document.getElementById('attSquadSelect');
  const sessionSelect = document.getElementById('attSessionSelect');

  if (squadSelect) {
    for (let opt of squadSelect.options) {
      if (squadLabel.includes(opt.value) || opt.text.includes(squadLabel.slice(0, 10))) {
        opt.selected = true;
        break;
      }
    }
  }

  const checkInBox = document.getElementById('attendanceSection');
  if (checkInBox) {
    checkInBox.scrollIntoView({ behavior: 'smooth' });
    showToast(`Ready to check-in for ${squadLabel}. Enter your name below.`, 'info');
  }
};
