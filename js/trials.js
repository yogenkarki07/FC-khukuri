/**
 * FC KHUKURI AUCKLAND - TRIALS LOGIC
 * Registration Processing, Digital Pass Generator & FAQ Accordion
 */

document.addEventListener('DOMContentLoaded', () => {
  initTrialForm();
  initFaqAccordion();
  checkExistingTrialPass();
});

// 1. Trial Registration Form Handler
function initTrialForm() {
  const form = document.getElementById('trialRegistrationForm');
  const passContainer = document.getElementById('trialPassResultContainer');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('playerName').value.trim();
    const dob = document.getElementById('playerDob').value;
    const squadCategory = document.getElementById('squadCategory').value;
    const position = document.getElementById('playerPosition').value;
    const phone = document.getElementById('playerPhone').value.trim();
    const email = document.getElementById('playerEmail').value.trim();
    const emergencyContact = document.getElementById('emergencyContact').value.trim();
    const experience = document.getElementById('playerExp').value.trim() || 'Community / School Football';

    if (!fullName || !dob || !squadCategory || !position || !phone || !email || !emergencyContact) {
      showToast('Please complete all mandatory fields marked with *', 'error');
      return;
    }

    // Generate Unique Pass ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const passId = `FCK-TR-${squadCategory.slice(0, 3).toUpperCase()}-${randomNum}`;

    const registrationData = {
      passId,
      fullName,
      dob,
      squadCategory,
      position,
      phone,
      email,
      emergencyContact,
      experience,
      registeredAt: new Date().toLocaleDateString('en-NZ', { dateStyle: 'medium' })
    };

    // Save to LocalStorage
    localStorage.setItem('fck_trial_pass', JSON.stringify(registrationData));

    // Render Pass
    renderTrialPass(registrationData);

    showToast(`Trial Registration Confirmed! Pass ID: ${passId}`, 'success');

    // Scroll to pass smoothly
    if (passContainer) {
      passContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

function renderTrialPass(data) {
  const passContainer = document.getElementById('trialPassResultContainer');
  if (!passContainer) return;

  passContainer.style.display = 'block';
  passContainer.innerHTML = `
    <div class="trial-pass-card">
      <div class="pass-header">
        <div class="pass-brand">
          <img src="assets/khukuri.svg" alt="FC Khukuri Badge">
          <div>
            <h3 style="font-size:1.15rem; font-weight:900; color:#FFF; margin:0;">FC KHUKURI AUCKLAND</h3>
            <span style="font-size:0.75rem; color:var(--accent-blue); font-weight:700;">OFFICIAL 2026 TRIAL PASS</span>
          </div>
        </div>
        <div class="pass-id">${data.passId}</div>
      </div>

      <div class="pass-details-grid">
        <div class="pass-field">
          <label>Player Name</label>
          <span>${data.fullName}</span>
        </div>
        <div class="pass-field">
          <label>Target Squad</label>
          <span style="color:var(--accent-blue);">${data.squadCategory}</span>
        </div>
        <div class="pass-field">
          <label>Primary Position</label>
          <span>${data.position}</span>
        </div>
        <div class="pass-field">
          <label>Date of Birth</label>
          <span>${data.dob}</span>
        </div>
        <div class="pass-field">
          <label>Contact Phone</label>
          <span>${data.phone}</span>
        </div>
        <div class="pass-field">
          <label>Venue & Pitch</label>
          <span>Keith Hay Park Turf 1</span>
        </div>
      </div>

      <div style="background:rgba(0,0,0,0.3); padding:12px; border-radius:6px; margin-bottom:16px; font-size:0.8rem; color:var(--text-secondary);">
        ⚠️ <strong>Trial Instructions:</strong> Please present this digital pass or printed copy at the Check-In Desk 30 minutes before your age-group session. Bring moulded boots/turf shoes, shin guards, and hydration bottle.
      </div>

      <div class="pass-footer">
        <div style="font-size:0.75rem; color:var(--text-muted);">
          Issued: ${data.registeredAt} • NRF Affiliated Trial Verification
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-secondary btn-sm" onclick="window.print()">🖨️ Print Pass</button>
          <button class="btn btn-blue btn-sm" onclick="showToast('Trial Pass saved to device & member profile!','success')">💾 Save to Profile</button>
        </div>
      </div>
    </div>
  `;
}

function checkExistingTrialPass() {
  const existing = localStorage.getItem('fck_trial_pass');
  if (existing) {
    try {
      const data = JSON.parse(existing);
      renderTrialPass(data);
    } catch (e) {
      console.error(e);
    }
  }
}

// 2. FAQ Accordion Logic
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        items.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });
}
