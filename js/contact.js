/**
 * FC KHUKURI AUCKLAND - CONTACT PAGE LOGIC
 * Inquiry Form Dispatch, Reference ID Generation & Feedback System
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById('clubContactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim() || 'N/A';
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Please fill all mandatory fields.', 'error');
      return;
    }

    const ticketId = 'FCK-INQ-' + Math.floor(1000 + Math.random() * 9000);

    const inquiryRecord = {
      ticketId,
      name,
      email,
      phone,
      subject,
      message,
      submittedAt: new Date().toLocaleString('en-NZ')
    };

    // Store in LocalStorage
    const storedInquiries = JSON.parse(localStorage.getItem('fck_inquiries') || '[]');
    storedInquiries.push(inquiryRecord);
    localStorage.setItem('fck_inquiries', JSON.stringify(storedInquiries));

    // Reset Form
    form.reset();

    showToast(`Inquiry received! Reference Ticket #${ticketId}. We will reply within 24 hours.`, 'success');
  });
}
