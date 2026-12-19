// ---------- Mobile menu ----------
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// ---------- Back-to-top button ----------
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---------- Scroll reveal ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- Gallery filter ----------
const chips = document.querySelectorAll('.chip');
const tiles = document.querySelectorAll('.tile');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  tiles.forEach(t => t.classList.toggle('hide', f !== 'all' && t.dataset.cat !== f));
}));

// ---------- Enquiry form -> copy + open Instagram ----------
// TODO: put Padiyar's real Instagram username here
const INSTAGRAM_USERNAME = 'your_instagram_username';

const form = document.getElementById('enquiryForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  let ok = true;
  ['name', 'phone'].forEach(n => {
    const el = form.elements[n];
    const bad = !el.value.trim();
    el.classList.toggle('error', bad);
    if (bad) ok = false;
  });
  if (!ok) { msg.textContent = 'Please add your name and phone number so we can get back to you.'; return; }

  const text =
`Hello Padiyar Caterers & Events Co.,
I'd like to enquire about an event.

Name: ${d.name}
Phone: ${d.phone}
Event: ${d.event}
Date: ${d.date || 'Not decided yet'}
Guests: ${d.guests || 'Not sure yet'}
Location: ${d.location || '-'}
Notes: ${d.notes || '-'}`;

  try { await navigator.clipboard.writeText(text); } catch (_) {}
  msg.textContent = 'Enquiry copied! Opening Instagram, just paste it into the message.';
  setTimeout(() => window.open(`https://ig.me/m/${ananth_padiyar}`, '_blank', 'noopener'), 900);
});

// Keep the Instagram link in the gallery in sync
document.getElementById('igLink').href = `https://www.instagram.com/${ananth_padiyar}/`;