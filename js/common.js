/**
 * FC KHUKURI AUCKLAND - COMMON APP LOGIC
 * Navigation, Desktop Controls, Weather Sync, Session State & Notifications
 */

document.addEventListener('DOMContentLoaded', () => {
  initLiveClock();
  initNavigation();
  initDesktopControls();
  initAuthBadge();
  initLiveWeatherTicker();
  initModals();
});

// 1. Live Auckland NZST Clock
function initLiveClock() {
  const clockEl = document.getElementById('liveAucklandClock');
  if (!clockEl) return;

  const update = () => {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('en-NZ', {
      timeZone: 'Pacific/Auckland',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }) + ' NZST (Auckland)';
  };

  update();
  setInterval(update, 1000);
}

// 2. Navigation & Mobile Drawer
function initNavigation() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
      toggleBtn.innerHTML = isOpen ? '✕' : '☰';
    });
  }

  // Highlight active page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// 3. Desktop Window Actions
function initDesktopControls() {
  const minimizeBtn = document.getElementById('winMinimizeBtn');
  const maximizeBtn = document.getElementById('winMaximizeBtn');
  const closeBtn = document.getElementById('winCloseBtn');

  if (minimizeBtn) {
    minimizeBtn.addEventListener('click', () => {
      showToast('App minimized to background tray', 'info');
    });
  }

  if (maximizeBtn) {
    maximizeBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        maximizeBtn.title = "Restore Window";
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
          maximizeBtn.title = "Maximize Window";
        }
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (confirm('Exit FC Khukuri Desktop Application?')) {
        window.close();
      }
    });
  }
}

// 4. Auth Session Observer & Badge in Navbar
function initAuthBadge() {
  const authContainer = document.getElementById('navAuthContainer');
  if (!authContainer) return;

  const loggedUser = JSON.parse(localStorage.getItem('fck_logged_user') || 'null');

  if (loggedUser) {
    authContainer.innerHTML = `
      <div class="auth-widget">
        <a href="signin.html" class="user-profile-badge" title="Manage Account & Squad">
          <div class="user-avatar-mini">${loggedUser.name.charAt(0).toUpperCase()}</div>
          <span>${loggedUser.name.split(' ')[0]}</span>
        </a>
      </div>
    `;
  } else {
    authContainer.innerHTML = `
      <a href="signin.html" class="btn btn-primary btn-sm">Member Portal</a>
    `;
  }
}

// 5. Auckland Live Weather in NRF Ticker
async function initLiveWeatherTicker() {
  const weatherEl = document.getElementById('nrfLiveWeather');
  if (!weatherEl || !window.NRF_API) return;

  const weather = await window.NRF_API.getAucklandWeather();
  if (weather && weather.success) {
    weatherEl.innerHTML = `
      <span class="weather-badge">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
        ${weather.temp}°C Auckland • ${weather.condition}
      </span>
    `;
  }
}

// 6. Global Toast Notifications
function showToast(message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div style="flex:1;">${message}</div>
    <button style="background:none;border:none;color:#94A3B8;cursor:pointer;font-size:1.1rem;" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// 7. Modal System Helper
function initModals() {
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('active');
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

window.showToast = showToast;
window.openModal = openModal;
window.closeModal = closeModal;
