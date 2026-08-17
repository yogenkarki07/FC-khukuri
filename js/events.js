/**
 * FC KHUKURI AUCKLAND - EVENTS LOGIC
 * Dynamic Event Filtering, RSVP System & Ticket Pass Issuance
 */

document.addEventListener('DOMContentLoaded', () => {
  initEventsFilter();
  initRsvpForm();
});

const clubEvents = [
  {
    id: "EVT-2026-01",
    title: "Dashain & Tihar Football Cup & Cultural Gala 2026",
    category: "cultural",
    date: "10 Oct – 12 Oct 2026",
    time: "09:00 – 20:00 NZST Daily",
    venue: "Keith Hay Park Turf & Grounds, Mt Roskill",
    description: "The biggest Nepalese sports & cultural festival in New Zealand. 16 tournament teams, traditional live folk performances, authentic Nepalese Momo stalls, and family fun zone.",
    entry: "Free Entry / Team Registration Open",
    capacity: "2,000+ Attendees"
  },
  {
    id: "EVT-2026-02",
    title: "Teej Festival Women's Football Gala & Fundraiser",
    category: "cultural",
    date: "04 Sep 2026",
    time: "17:30 – 21:00 NZST",
    venue: "Ngahue Reserve Turf 1, St Johns",
    description: "Celebrating Haritalika Teej with women's exhibition 7-a-side matches, red-sari penalty shootout contest, cultural singing, and youth girl clinic.",
    entry: "$10 Donation (Proceeds to Youth Girls Football)",
    capacity: "350 Attendees"
  },
  {
    id: "EVT-2026-03",
    title: "Auckland Nepalese Gold Cup: Semi-Final Double-Header",
    category: "competitive",
    date: "Saturday, 29 Aug 2026",
    time: "16:00 & 18:30 NZST",
    venue: "Ngahue Reserve Turf 1, Auckland",
    description: "High-voltage clash! FC Khukuri Auckland vs Mount Everest FC Christchurch, followed by Himalayan Tigers vs Southern Stars Otago under stadium floodlights.",
    entry: "Free Community Entry",
    capacity: "800 Attendees"
  },
  {
    id: "EVT-2026-04",
    title: "Youth Player Development Clinic with NRF Pro Coaches",
    category: "youth",
    date: "Sunday, 06 Sep 2026",
    time: "10:00 – 13:00 NZST",
    venue: "Keith Hay Park Field 2",
    description: "Specialized 3-hour coaching masterclass for boys and girls aged 9-16. Advanced ball mastery drills, 1v1 attacking patterns, and goalkeeper clinic.",
    entry: "Free for Registered Youth Academy Players",
    capacity: "60 Youth Spots"
  },
  {
    id: "EVT-2026-05",
    title: "FC Khukuri Annual Awards Gala & Champions Dinner",
    category: "social",
    date: "Saturday, 21 Nov 2026",
    time: "18:30 – 23:00 NZST",
    venue: "Auckland Central Town Hall / Banquet Pavilion",
    description: "Formal dinner celebrating club achievements across the 2026 NRF campaign. Presentation of Player of the Year, Golden Boot, Best Academy Prospect, and Volunteer of the Year.",
    entry: "$45 per ticket (Includes 3-course Nepalese Banquet)",
    capacity: "300 Guests"
  }
];

function initEventsFilter() {
  const container = document.getElementById('eventsGridContainer');
  const filterButtons = document.querySelectorAll('.event-filter-btn');

  function render(cat = 'all') {
    if (!container) return;
    const filtered = cat === 'all' ? clubEvents : clubEvents.filter(e => e.category === cat);

    container.innerHTML = filtered.map(ev => `
      <div class="event-card">
        <div class="event-card-header">
          <span class="event-cat-badge ${ev.category}">${ev.category}</span>
          <span class="event-date-chip">📅 ${ev.date}</span>
        </div>

        <div class="event-card-body">
          <h3>${ev.title}</h3>
          <p>${ev.description}</p>
          
          <div class="event-meta-info">
            <div>📍 <strong>Venue:</strong> ${ev.venue}</div>
            <div>⏰ <strong>Time:</strong> ${ev.time}</div>
            <div>🎟️ <strong>Admission:</strong> ${ev.entry}</div>
          </div>
        </div>

        <div class="event-card-footer">
          <button class="btn btn-secondary btn-sm" onclick="exportToCalendar('${ev.id}')">📅 Add to Cal</button>
          <button class="btn btn-primary btn-sm" onclick="openRsvpModal('${ev.id}')">Reserve Pass / RSVP</button>
        </div>
      </div>
    `).join('');
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.category);
    });
  });

  render('all');
}

// RSVP Modal Trigger
window.openRsvpModal = function(eventId) {
  const ev = clubEvents.find(e => e.id === eventId);
  if (!ev) return;

  const titleEl = document.getElementById('rsvpEventTitle');
  const idInput = document.getElementById('rsvpEventIdInput');

  if (titleEl) titleEl.textContent = ev.title;
  if (idInput) idInput.value = ev.id;

  openModal('eventRsvpModal');
};

function initRsvpForm() {
  const form = document.getElementById('eventRsvpForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('rsvpName').value.trim();
    const email = document.getElementById('rsvpEmail').value.trim();
    const count = document.getElementById('rsvpCount').value;
    const eventId = document.getElementById('rsvpEventIdInput').value;

    const ev = clubEvents.find(x => x.id === eventId);
    const eventTitle = ev ? ev.title : 'FC Khukuri Event';

    const rsvpData = {
      rsvpId: 'RSVP-' + Math.floor(10000 + Math.random() * 90000),
      name,
      email,
      count,
      eventTitle,
      createdAt: new Date().toLocaleDateString('en-NZ')
    };

    // Save
    const stored = JSON.parse(localStorage.getItem('fck_rsvps') || '[]');
    stored.push(rsvpData);
    localStorage.setItem('fck_rsvps', JSON.stringify(stored));

    closeModal('eventRsvpModal');
    form.reset();

    showToast(`RSVP Confirmed for ${count} guest(s)! Pass ID: ${rsvpData.rsvpId}`, 'success');
  });
}

// iCalendar export generator
window.exportToCalendar = function(eventId) {
  const ev = clubEvents.find(e => e.id === eventId);
  if (!ev) return;

  const icsData = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//FC Khukuri Auckland//Desktop App//EN
BEGIN:VEVENT
SUMMARY:${ev.title}
DESCRIPTION:${ev.description}
LOCATION:${ev.venue}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', `${ev.id}-khukuri.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast(`Calendar event exported for "${ev.title}"!`, 'info');
};
