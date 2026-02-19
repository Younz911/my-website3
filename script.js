const openBtn = document.getElementById('openBtn');
const cover = document.getElementById('cover');
const main = document.getElementById('main');

openBtn.addEventListener('click', () => {
  cover.classList.add('fade-out');
  setTimeout(() => {
    cover.style.display = 'none';
    main.classList.remove('hidden');
    initCountdown();
    initScrollFade();
  }, 700);
});

function initCountdown() {
  const weddingDate = new Date('2025-06-14T08:00:00');

  function update() {
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      ['cd-days','cd-hours','cd-minutes','cd-seconds'].forEach(id => {
        document.getElementById(id).textContent = '00';
      });
      return;
    }

    const days    = Math.floor(diff / 86400000);
    const hours   = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    document.getElementById('cd-days').textContent    = pad(days);
    document.getElementById('cd-hours').textContent   = pad(hours);
    document.getElementById('cd-minutes').textContent = pad(minutes);
    document.getElementById('cd-seconds').textContent = pad(seconds);
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  update();
  setInterval(update, 1000);
}

function initScrollFade() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

const defaultWishes = [
  { name: 'Budi Santoso', msg: 'Barakallahu lakuma wa baraka alaikuma wa jama\'a bainakuma fi khair. Selamat menempuh hidup baru! Semoga menjadi keluarga sakinah, mawaddah, warahmah.' },
  { name: 'Rina Wijaya', msg: 'Selamat ya! Semoga pernikahan kalian membawa kebahagiaan yang abadi dan menjadi berkah bagi keluarga besar. Aamiin.' },
];

const wishesList = document.getElementById('wishesList');
defaultWishes.forEach(w => appendWish(w.name, w.msg));

document.getElementById('wish-submit').addEventListener('click', () => {
  const name = document.getElementById('wish-name').value.trim();
  const msg  = document.getElementById('wish-msg').value.trim();

  if (!name || !msg) {
    const fields = ['wish-name', 'wish-msg'];
    fields.forEach(id => {
      const el = document.getElementById(id);
      el.style.borderColor = '#8b1a1a';
      setTimeout(() => el.style.borderColor = '', 800);
    });
    return;
  }

  appendWish(name, msg);
  document.getElementById('wish-name').value = '';
  document.getElementById('wish-msg').value  = '';

  const btn = document.getElementById('wish-submit');
  btn.textContent = 'TERKIRIM ✓';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'KIRIM UCAPAN ▸';
    btn.disabled = false;
  }, 2500);
});

function appendWish(name, msg) {
  const item = document.createElement('div');
  item.classList.add('wish-item');
  item.innerHTML = `<strong>${escHtml(name)}</strong><p>${escHtml(msg)}</p>`;
  wishesList.prepend(item);
}

function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}