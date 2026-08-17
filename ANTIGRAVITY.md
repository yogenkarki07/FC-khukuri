# Antigravity Tracking Document
**Project:** Football Club Khukuri Auckland Desktop Application  
**Version:** 2.4.0  
**Timestamp:** 2026-08-17  
**Status:** Complete & Validated  

---

## 1. Project Overview & Architecture
Football Club Khukuri (FC Khukuri Auckland) is a premier Nepalese football club based in Auckland, New Zealand, affiliated with Northern Region Football (NRF). This desktop application provides an integrated digital portal for players, coaches, supporters, and youth academy families.

### Technology Stack:
- **Core Runtime:** Semantic HTML5, Vanilla ES6+ JavaScript, CSS3 Design Tokens.
- **Desktop Window Runtime:** Windows Native Application Frame via MS Edge / Chrome App Mode (`launch-desktop.bat` / `launch-desktop.ps1`) with custom interactive titlebar controls (Minimize, Maximize/Fullscreen, Close, NZST Live Clock).
- **Styling Architecture:** Modular CSS per page + centralized design token engine (`css/global.css`) using custom HSL and Rhododendron Crimson (`#C8102E`), Himalayan Gold (`#F3C623`), and Auckland Deep Navy (`#0A192F`).
- **Data & API Engine (`js/api.js`):**
  - **NRF Auckland Live Match Center:** Real-time league standings, match scores, goalscorers, disciplinary records, and official referee allocations across NRF Men's Championship, NRF Women's Conference, and NRF Youth U17 League.
  - **Auckland Pitch Inspections & Ground Status:** Live turf/grass playability statuses for Keith Hay Park, Ngahue Reserve, Bill McKinlay Park, and Colin Maiden Park.
  - **Open-Meteo Auckland Live Weather API:** Direct sync for Auckland coordinates (`-36.8485, 174.7633`) providing real-time game-day pitch temperature, precipitation risk, and wind speed.
  - **LocalStorage Offline Persistence:** Seamless state management for user authentication, player trial passes, RSVP tickets, and training attendance check-ins.

---

## 2. File & Page Mapping Breakdown

| Page File | Specific CSS File | Specific JS File | Key Capabilities & Features |
| :--- | :--- | :--- | :--- |
| [`index.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/index.html) | [`css/home.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/home.css) | [`js/home.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/home.js) | Hero with dynamic countdown timer to next NRF match vs Eastern Suburbs Red; Live NRF mini standings switcher (Men/Women/Youth); recent match highlight scorecard (Takapuna 1 - 3 FCK); club statistics ribbon; community partner strip. |
| [`matches.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/matches.html) | [`css/matches.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/matches.css) | [`js/matches.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/matches.js) | Complete NRF Auckland league table with form badges and promotion/relegation zones; interactive match filters (Men, Women, Tournaments, Results); interactive match detail modal; Auckland Nepalese Gold Cup 2026 knockout bracket visualizer; ground pitch inspection tracker. |
| [`trials.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/trials.html) | [`css/trials.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/trials.css) | [`js/trials.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/trials.js) | 2026/2027 season trial schedules for Senior Men/Women, Reserves, and Youth (U13-U19); 4-pillar scouting criteria; interactive registration form with instant **Digital Trial Pass Generator** (`FCK-TR-XXX`) and print support; FAQ accordion. |
| [`events.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/events.html) | [`css/events.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/events.css) | [`js/events.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/events.js) | Featured Dashain & Tihar Football Cup 2026 showcase; Teej Women's Gala; Annual Awards Night; category filters (Cultural, Competitive, Youth, Social); interactive RSVP modal with instant pass generation; `.ics` iCalendar file exporter. |
| [`training.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/training.html) | [`css/training.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/training.css) | [`js/training.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/training.js) | Comprehensive schedules for Youth Academy (U13, U15, U17, U19), Reserve Teams (Men & Women), and Senior Teams (Men & Women); day-of-the-week selector (Mon-Sat); animated Tactical Drill of the Week pitch diagram; player attendance check-in form. |
| [`contact.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/contact.html) | [`css/contact.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/contact.css) | [`js/contact.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/contact.js) | Multi-department contact form generating reference ticket IDs (`FCK-INQ-XXXX`); Executive Committee & Coaching staff directory; Keith Hay Park & Ngahue Reserve venue directions with Auckland bus/train routes and parking details. |
| [`signin.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/signin.html) | [`css/signin.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/signin.css) | [`js/signin.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/signin.js) | Multi-tab auth system (Sign-in, Register, Forgot Password); 1-click demo logins for Player (Sujan), Coach (Roshan), and Parent (Sita); dynamic Member Profile Dashboard showing NRF stats, kit status, active passes, and session controls. |

---

## 3. Shared Library Files
- [`css/global.css`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/css/global.css): Global design system, titlebar, navbar, mega-footer, toasts, modal base, buttons, form controls.
- [`js/common.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/common.js): Live Auckland NZST clock, desktop window controls, navbar state observer, active page detector, toast notification generator.
- [`js/api.js`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/js/api.js): Northern Region Football (NRF) API integration & Open-Meteo Auckland weather client.
- [`assets/khukuri.svg`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/assets/khukuri.svg): Official FC Khukuri Auckland club badge vector.
- [`launch-desktop.bat`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/launch-desktop.bat) & [`launch-desktop.ps1`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/launch-desktop.ps1): Native Windows Desktop Launchers.

---

## 4. Change Tracking & Audit Log
- **2026-08-17:**
  - Initial scaffolding of desktop app architecture.
  - Created vector assets for FC Khukuri Auckland, Eastern Suburbs, Central United, and Everest FC.
  - Built 7 standalone HTML pages with 7 unique CSS files and 7 unique JS files.
  - Integrated NRF live standings, fixtures, pitch inspections, and Open-Meteo Auckland live weather.
  - Implemented custom titlebar desktop controls and batch/PowerShell launchers for Windows.
  - Generated comprehensive `ANTIGRAVITY.md` and `README.md`.
  - Converted `khukuri.png` into `assets/khukuri.svg` and replaced `crest.svg` across all 7 HTML pages, JavaScript files, and documentation.
  - Replaced the yellow/gold accent color palette with the official Khukuri Royal Blue (`#38BDF8` / `#2563EB` / `#2C3E92`) across all CSS stylesheets, HTML templates, and JS components to match the club's official crest.


