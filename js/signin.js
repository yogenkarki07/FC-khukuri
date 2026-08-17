/**
 * FC KHUKURI AUCKLAND - SIGN-IN & MEMBER PORTAL LOGIC
 * Authentication State, Player Profile Dashboard & Demo Accounts
 */

document.addEventListener('DOMContentLoaded', () => {
  initAuthFlow();
  checkAuthSession();
});

// Demo account presets
const demoAccounts = {
  player: {
    name: "Sujan Magar",
    email: "sujan.m@fckhukuri.co.nz",
    role: "Senior Player (#10 Midfield)",
    squad: "Senior Men's First Team (NRF Conf)",
    matchesPlayed: 14,
    goals: 7,
    assists: 9,
    attendanceRate: "96%",
    duesStatus: "Active & Paid (Kit Issued)"
  },
  coach: {
    name: "Roshan Gurung",
    email: "roshan.g@fckhukuri.co.nz",
    role: "Head Coach (Senior Men)",
    squad: "NRF Men's Championship",
    matchesPlayed: 14,
    goals: 38,
    assists: 35,
    attendanceRate: "100%",
    duesStatus: "Coach License Verified"
  },
  parent: {
    name: "Sita Sharma",
    email: "sita.sharma@gmail.com",
    role: "Youth Academy Parent / Guardian",
    squad: "Youth U15 Academy",
    matchesPlayed: 10,
    goals: 4,
    assists: 3,
    attendanceRate: "92%",
    duesStatus: "Junior Season Pass Active"
  }
};

function initAuthFlow() {
  const tabButtons = document.querySelectorAll('.auth-tab-btn');
  const signinForm = document.getElementById('signinForm');
  const signupForm = document.getElementById('signupForm');
  const forgotForm = document.getElementById('forgotForm');

  // Tab switching
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetTab = btn.dataset.tab;
      document.getElementById('signinFormWrapper').style.display = targetTab === 'signin' ? 'block' : 'none';
      document.getElementById('signupFormWrapper').style.display = targetTab === 'signup' ? 'block' : 'none';
      document.getElementById('forgotFormWrapper').style.display = targetTab === 'forgot' ? 'block' : 'none';
    });
  });

  // Demo auto-fill buttons
  document.querySelectorAll('.demo-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const type = pill.dataset.demo;
      const acc = demoAccounts[type];
      if (acc) {
        document.getElementById('loginEmail').value = acc.email;
        document.getElementById('loginPassword').value = 'khukuri2026';
        showToast(`Filled demo credentials for ${acc.name} (${type})`, 'info');
      }
    });
  });

  // Signin Submit
  if (signinForm) {
    signinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const pass = document.getElementById('loginPassword').value;

      if (!email || !pass) {
        showToast('Please enter your email and password', 'error');
        return;
      }

      // Check if matches demo or custom
      let user = Object.values(demoAccounts).find(a => a.email.toLowerCase() === email.toLowerCase());
      if (!user) {
        // Create standard member session
        user = {
          name: email.split('@')[0].toUpperCase(),
          email: email,
          role: "Club Member",
          squad: "Senior Men's Division",
          matchesPlayed: 12,
          goals: 3,
          assists: 4,
          attendanceRate: "88%",
          duesStatus: "Active Member"
        };
      }

      localStorage.setItem('fck_logged_user', JSON.stringify(user));
      showToast(`Welcome back, ${user.name}!`, 'success');
      renderDashboard(user);
      if (typeof initAuthBadge === 'function') initAuthBadge();
    });
  }

  // Signup Submit
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const role = document.getElementById('regRole').value;
      const squad = document.getElementById('regSquad').value;

      const newUser = {
        name,
        email,
        role,
        squad,
        matchesPlayed: 0,
        goals: 0,
        assists: 0,
        attendanceRate: "100%",
        duesStatus: "New Registration (Pending Kit)"
      };

      localStorage.setItem('fck_logged_user', JSON.stringify(newUser));
      showToast(`Account created successfully! Welcome to FC Khukuri.`, 'success');
      renderDashboard(newUser);
      if (typeof initAuthBadge === 'function') initAuthBadge();
    });
  }

  // Forgot Password Submit
  if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('forgotEmail').value.trim();
      showToast(`Password reset link has been dispatched to ${email}!`, 'info');
      forgotForm.reset();
    });
  }
}

function checkAuthSession() {
  const logged = JSON.parse(localStorage.getItem('fck_logged_user') || 'null');
  if (logged) {
    renderDashboard(logged);
  } else {
    showAuthForms();
  }
}

function showAuthForms() {
  const authSection = document.getElementById('authFormSection');
  const dashSection = document.getElementById('dashboardSection');
  if (authSection) authSection.style.display = 'block';
  if (dashSection) dashSection.style.display = 'none';
}

function renderDashboard(user) {
  const authSection = document.getElementById('authFormSection');
  const dashSection = document.getElementById('dashboardSection');

  if (authSection) authSection.style.display = 'none';
  if (!dashSection) return;

  dashSection.style.display = 'block';

  // Load trial pass if any
  const trialPass = JSON.parse(localStorage.getItem('fck_trial_pass') || 'null');
  const rsvps = JSON.parse(localStorage.getItem('fck_rsvps') || '[]');
  const attendances = JSON.parse(localStorage.getItem('fck_attendance') || '[]');

  dashSection.innerHTML = `
    <div class="member-dashboard">
      
      <!-- Profile Header Hero -->
      <div class="dashboard-hero-card">
        <div class="user-profile-header">
          <div class="profile-avatar-large">${user.name.charAt(0)}</div>
          <div class="user-info-text">
            <span class="user-role-badge">${user.role}</span>
            <h2>${user.name}</h2>
            <p style="color:var(--text-secondary); font-size:0.88rem;">
              📧 ${user.email} • 🛡️ <strong>${user.squad}</strong>
            </p>
          </div>
        </div>

        <div>
          <button class="btn btn-secondary btn-sm" onclick="logoutUser()">Sign Out ✕</button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="dash-stats-grid">
        <div class="dash-stat-card">
          <div class="val">${user.matchesPlayed}</div>
          <div class="lbl">NRF Matches Played</div>
        </div>
        <div class="dash-stat-card">
          <div class="val">${user.goals}</div>
          <div class="lbl">Goals Scored</div>
        </div>
        <div class="dash-stat-card">
          <div class="val">${user.assists}</div>
          <div class="lbl">Assists Made</div>
        </div>
        <div class="dash-stat-card">
          <div class="val" style="color:var(--status-green);">${user.attendanceRate}</div>
          <div class="lbl">Training Attendance</div>
        </div>
      </div>

      <!-- 2-Col Activity -->
      <div class="dash-2col">
        
        <!-- Left: Membership & Next Duties -->
        <div class="card">
          <h3 style="font-size:1.1rem; font-weight:800; color:#FFF; margin-bottom:16px;">Club Registration &amp; Kit Status</h3>
          
          <div style="background:rgba(0,0,0,0.3); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-subtle); margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.88rem;">
              <span style="color:var(--text-secondary);">NRF Player Status:</span>
              <span style="color:var(--status-green); font-weight:800;">✓ REGISTERED &amp; ACTIVE</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.88rem;">
              <span style="color:var(--text-secondary);">Season Dues &amp; Kit:</span>
              <span style="color:var(--accent-blue); font-weight:700;">${user.duesStatus}</span>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.88rem;">
              <span style="color:var(--text-secondary);">Next Matchday:</span>
              <span style="color:#FFF;">Sat vs Eastern Suburbs Red</span>
            </div>
          </div>

          <h4 style="font-size:0.95rem; color:#FFF; margin-bottom:10px;">Quick Player Actions</h4>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="training.html" class="btn btn-primary btn-sm">Log Training Presence</a>
            <a href="matches.html" class="btn btn-secondary btn-sm">Match Briefing</a>
            <a href="trials.html" class="btn btn-secondary btn-sm">Trial Pass</a>
          </div>
        </div>

        <!-- Right: Linked Passes & Activities -->
        <div class="card">
          <h3 style="font-size:1.1rem; font-weight:800; color:#FFF; margin-bottom:16px;">Active Passes &amp; RSVPs</h3>
          
          ${trialPass ? `
            <div style="padding:12px; background:rgba(56,189,248,0.08); border:1px solid var(--accent-blue); border-radius:6px; margin-bottom:12px;">
              <div style="font-size:0.8rem; font-weight:800; color:var(--accent-blue);">🎫 TRIAL PASS ATTACHED</div>
              <div style="font-size:0.9rem; font-weight:700; color:#FFF;">${trialPass.passId} (${trialPass.squadCategory})</div>
              <div style="font-size:0.75rem; color:var(--text-secondary);">Issued for: ${trialPass.fullName}</div>
            </div>
          ` : `
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:12px;">No trial pass active. <a href="trials.html" style="color:var(--accent-blue);">Register for trials here.</a></p>
          `}

          ${rsvps.length > 0 ? `
            <div style="padding:12px; background:rgba(0,0,0,0.3); border:1px solid var(--border-subtle); border-radius:6px;">
              <div style="font-size:0.78rem; font-weight:800; color:var(--status-green);">🎉 EVENT RSVPs (${rsvps.length})</div>
              <div style="font-size:0.85rem; color:#FFF; margin-top:4px;">${rsvps[rsvps.length - 1].eventTitle}</div>
              <div style="font-size:0.75rem; color:var(--text-secondary);">Pass #${rsvps[rsvps.length - 1].rsvpId} • ${rsvps[rsvps.length - 1].count} guest(s)</div>
            </div>
          ` : ''}
        </div>

      </div>

    </div>
  `;
}

window.logoutUser = function() {
  localStorage.removeItem('fck_logged_user');
  showToast('You have signed out from FC Khukuri Portal.', 'info');
  showAuthForms();
  if (typeof initAuthBadge === 'function') initAuthBadge();
};
