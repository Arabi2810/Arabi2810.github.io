/* ============================================================
   PORTFOLIO — script.js
   Tanjina Arabi Tina
   ============================================================ */

// ── ACTIVE NAV HIGHLIGHT ON SCROLL ──
// Watches each section and marks the matching nav item as active
// when that section is at least 40% visible in the viewport.

const navLinks = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Remove active from all nav items
      navLinks.forEach(link => link.classList.remove('active'));

      // Add active to the matching nav item
      const match = document.querySelector(
        `.nav-item[data-sec="${entry.target.id}"]`
      );
      if (match) match.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => navObserver.observe(section));


// ── SCROLL REVEAL ──
// Adds the `.shown` class to elements with `.reveal` once they
// enter the viewport, triggering the CSS fade-in animation.

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('shown');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));


// ── PHOTO UPLOAD ──
// Lets the user upload a local photo; displays it inside the
// photo slot and hides the placeholder text.

document.getElementById('photoInput').addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    const img = document.getElementById('photoImg');
    img.src = e.target.result;
    img.classList.add('loaded');
    document.getElementById('photoPlaceholder').style.display = 'none';
  };

  reader.readAsDataURL(file);
});


// ── CONTACT FORM SUBMIT ──
// Validates all fields, then opens the user's mail client with
// the message pre-filled. Shows a success message in the UI.

async function handleSubmit() {
  const name  = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const msg   = document.getElementById('f-msg').value.trim();

  if (!name || !email || !msg) {
    alert('Please fill in all fields.');
    return;
  }

  const btn = document.querySelector('.form-submit');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {
    const response = await fetch('https://formspree.io/f/xzdqeqqk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message: msg })
    });

    if (response.ok) {
      document.getElementById('formOk').style.display = 'block';
      document.getElementById('f-name').value  = '';
      document.getElementById('f-email').value = '';
      document.getElementById('f-msg').value   = '';
      btn.textContent = 'Send Message';
      btn.disabled = false;
    } else {
      alert('Something went wrong. Please try again.');
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }
  } catch (err) {
    alert('Something went wrong. Please try again.');
    btn.textContent = 'Send Message';
    btn.disabled = false;
  }
}