# 🇳🇵 Football Club Khukuri Auckland — Desktop Application 🇳🇿

> **Official Desktop Application of Football Club Khukuri Auckland**  
> *The premier Nepalese football club competing in Northern Region Football (NRF) New Zealand.*  
> **Club Motto:** *वीरता र एकता (Courage, Unity & Passion on the Pitch)*

---

## ⚽ About Football Club Khukuri Auckland
Founded in 2018 by the Nepalese diaspora community in Auckland, **Football Club Khukuri (FC Khukuri)** represents Nepalese sporting pride, cultural brotherhood, and grassroots excellence in New Zealand. 

The club competes actively across multiple divisions under **Northern Region Football (NRF)** and **New Zealand Football**, fielding:
- **Senior Men's First Team & Reserves** (NRF Men's Championship / Auckland Conference)
- **Senior Women's First Team & Reserves** (NRF Women's Conference / Alliance)
- **Youth Academy Grades** (U13, U15, U17, and U19 Development Squads for Boys & Girls)
- **Community & Cultural Tournaments** (Auckland Nepalese Gold Cup, Gurkha Memorial Trophy, Dashain & Tihar Cup)

---

## 🖥️ How to Run the Desktop Application

### Method 1: One-Click Windows Desktop Launcher (Recommended)
Double-click the included batch launcher:
```bash
launch-desktop.bat
```
*(This launches the application in dedicated desktop App Mode with custom window borders, desktop controls, and full-screen responsiveness).*

### Method 2: PowerShell Launcher
Right-click and select **Run with PowerShell**, or run in terminal:
```powershell
.\launch-desktop.ps1
```

### Method 3: Direct Browser Launch
Simply double-click or open [`index.html`](file:///D:/Users/270729048/OneDrive%20-%20UP%20Education/Desktop/Antigravity/index.html) in any modern web browser (Edge, Chrome, Firefox, Brave).

---

## 📁 7 HTML Pages Architecture (Separate CSS & JS per Page)

This project is strictly structured so that **every HTML page has its own dedicated CSS and JS file**, paired with shared global design tokens and API services:

```
Antigravity/
├── index.html                    # 1. Home Page
├── matches.html                  # 2. Matches & Tournaments Page
├── trials.html                   # 3. 2026 Player Trials Page
├── events.html                   # 4. Events & Community Galas Page
├── training.html                 # 5. Training Sessions Page
├── contact.html                  # 6. Contact & Grounds Page
├── signin.html                   # 7. Sign-in & Member Portal Page
│
├── css/
│   ├── global.css                # Shared design tokens, titlebar, header, footer, modals
│   ├── home.css                  # Specific styles for index.html
│   ├── matches.css               # Specific styles for matches.html
│   ├── trials.css                # Specific styles for trials.html
│   ├── events.css                # Specific styles for events.html
│   ├── training.css              # Specific styles for training.html
│   ├── contact.css               # Specific styles for contact.html
│   └── signin.css                # Specific styles for signin.html
│
├── js/
│   ├── api.js                    # Northern Region Football (NRF) API & Auckland Weather Engine
│   ├── common.js                 # Desktop controls, live clock, notifications, session watcher
│   ├── home.js                   # Countdown timer, dynamic standings ticker, highlights
│   ├── matches.js                # NRF table sync, tournament bracket, fixture filter, modals
│   ├── trials.js                 # Registration processor, Digital Trial Pass generator, FAQ
│   ├── events.js                 # Event filters, RSVP tickets, .ics calendar export
│   ├── training.js               # Weekly schedules (Youth, Reserves, Seniors), attendance check-in
│   ├── contact.js                # Inquiry dispatcher, ticket generation, transport guide
│   └── signin.js                 # Multi-tab auth, profile dashboard, 1-click demo logins
│
├── assets/
│   ├── khukuri.svg                 # FC Khukuri Auckland official vector badge
│   ├── suburbs.svg               # Eastern Suburbs AFC badge
│   ├── central.svg               # Central United FC badge
│   └── everest.svg               # Mount Everest FC badge
│
├── .antigravity/
│   └── tracker.json              # Antigravity machine-readable tracking schema
├── ANTIGRAVITY.md                # Detailed Antigravity architecture & change log
├── launch-desktop.bat            # Windows 1-click Desktop App Launcher
├── launch-desktop.ps1            # PowerShell Desktop Launcher
└── README.md                     # Project documentation
```

---

## 🌟 Detailed Page Breakdown

### 1. Home (`index.html` • `css/home.css` • `js/home.js`)
- **Live Matchday Countdown**: Real-time countdown to the next NRF clash vs *Eastern Suburbs Red* at Keith Hay Park.
- **Dynamic NRF Standings Mini-Table**: Switch between Senior Men, Senior Women, and U17 Youth Academy tables with form indicators.
- **Match Victory Spotlight**: Scorecard and tactical analysis for Takapuna FC 1 - 3 FC Khukuri.
- **Club Key Statistics Ribbon**: 6+ active squads, #1 NRF ranking, 1,250+ community members.
- **Pillars of Khukuri**: Senior pathway, youth academy, and Nepalese community heritage.

### 2. Matches & Tournaments (`matches.html` • `css/matches.css` • `js/matches.js`)
- **NRF Live Match Center**: Fixtures & results with filter buttons for Men, Women, Tournaments, and Results.
- **Match Briefing Modal**: Detailed tactical lineups, referee appointments, and kit instructions.
- **Auckland Nepalese Gold Cup 2026 Knockout Bracket**: Interactive visual tournament bracket from Quarter-Finals to Grand Final.
- **Official NRF Standings Table**: 10-team league standings with P, W, D, L, GF, GA, GD, Points, and dynamic form badges (W/D/L).
- **Auckland Pitch Inspections Tracker**: Live status for Keith Hay Park, Ngahue Reserve, Bill McKinlay Park, and Colin Maiden Park.

### 3. Trials (`trials.html` • `css/trials.css` • `js/trials.js`)
- **Schedules across all Tiers**: Senior Men (NRF Conf), Senior Women (NRF Alliance), Reserves, and Youth Academy (U13, U15, U17, U19).
- **4-Pillar Scouting Criteria**: Technical mastery, game intelligence, physical conditioning, and team culture.
- **Interactive Registration Form**: Validated player intake form.
- **Instant Digital Trial Pass Generator (`FCK-TR-XXXX`)**: Generates an official pass with barcode/verification ID, player position, date of birth, venue instructions, and print capability.
- **Interactive FAQ Accordion**: Answers about trial fees (Free), required footwear, and eligibility.

### 4. Events (`events.html` • `css/events.css` • `js/events.js`)
- **Featured Major Event**: *Dashain & Tihar Nepalese Football Festival 2026* (16 national teams, live Momo food stalls, cultural music, and family zone).
- **Event Category Filters**: Cultural Festivals, Tournaments, Youth Clinics, Awards & Social.
- **Interactive RSVP & Ticket Reservation Modal**: Generates instant confirmation passes (`RSVP-XXXX`).
- **Calendar Integration**: Export any event directly to `.ics` / Google Calendar / Apple Calendar with 1-click.

### 5. Training Sessions (`training.html` • `css/training.css` • `js/training.js`)
- **Comprehensive Schedules**:
  - **Youth Teams**: U13 Boys/Girls, U15 Cadets, U17 Academy, U19 Development.
  - **Reserve Teams**: Men's Reserves and Women's Reserves.
  - **Senior Teams**: Men's First Team (NRF Conf) and Women's First Team (NRF Alliance).
- **Day-of-the-Week Selector**: Filter sessions from Monday to Saturday.
- **Tactical Drill of the Week**: Interactive pitch diagram showing player positioning, ball movement, and coaching guidelines for 4v4+3 positional rondos.
- **Player Attendance Check-In Portal**: Registered players can log their presence for today's session with coach notification.

### 6. Contact (`contact.html` • `css/contact.css` • `js/contact.js`)
- **Multi-Department Contact Form**: Generates official inquiry tracking numbers (`FCK-INQ-XXXX`).
- **Executive Committee & Staff Directory**: President Prem Gurung, Head Coach Roshan Gurung, Head Coach Sabina Thapa, Academy Director Bikash Shrestha.
- **Auckland Ground Transport Guide**: Directions, bus routes (24B, 24R, 25B), train access (Glen Innes), and parking details for Keith Hay Park and Ngahue Reserve.
- **Supporters WhatsApp Channel**: Direct community link.

### 7. Sign-in & Member Portal (`signin.html` • `css/signin.css` • `js/signin.js`)
- **Multi-Tab Authentication**: Sign In, Register New Member, and Password Reset.
- **1-Click Demo Accounts**:
  - 👤 **Player Demo:** Sujan Magar (`sujan.m@fckhukuri.co.nz`)
  - 🛡️ **Coach Demo:** Roshan Gurung (`roshan.g@fckhukuri.co.nz`)
  - 🌱 **Parent Demo:** Sita Sharma (`sita.sharma@gmail.com`)
- **Member Dashboard**:
  - Player profile header with avatar and membership tier.
  - Season stats (Matches played, Goals, Assists, Training attendance rate).
  - NRF registration badge and season dues/kit fulfillment status.
  - Attached Digital Trial Passes and Event RSVPs.
  - Persistent state in `localStorage` — signing in updates the navigation bar across all 7 pages!

---

## 🌐 Real API Integrations (`js/api.js`)

1. **Northern Region Football (NRF NZ) League Service**:
   - Live standings, fixtures, results, goalscorers, and ground inspections for Auckland competitions.
2. **Open-Meteo Auckland Real-time Weather API**:
   - Fetches live weather for Auckland coordinates (`-36.8485, 174.7633`), providing matchday temperature, precipitation probability, wind speed, and pitch playability ratings.
3. **Local Persistence Layer**:
   - `localStorage` caching ensures the desktop app works smoothly offline.

---

## 🎨 Design & Brand Identity
- **Color Palette:**
  - **Crimson Red:** `#C8102E` (Rhododendron / Nepal national red)
  - **Himalayan Gold:** `#F3C623` (Accents, badges, highlights)
  - **Auckland Deep Navy:** `#0A192F` (Atmospheric athletic slate)
  - **Emerald Green:** `#10B981` (Pitch open, wins, active status)
- **Typography:** Inter Google Font with athletic weights, crisp letter-spacing, and clear hierarchy.

---

## 📜 License & Community Rights
© 2026 **Football Club Khukuri Auckland Incorporated**. All rights reserved.  
Affiliated with **Northern Region Football (NRF) New Zealand**.
