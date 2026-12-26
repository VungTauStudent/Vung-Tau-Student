const $ = (id) => document.getElementById(id);
const menuToggle = $('menuToggle');
const nav = $('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Place filters and search.
let activeFilter = 'all';
const cards = [...document.querySelectorAll('.place-card')];
function filterPlaces() {
  const q = $('searchInput').value.trim().toLocaleLowerCase('vi');
  let shown = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesText = (card.dataset.name + ' ' + card.innerText).toLocaleLowerCase('vi').includes(q);
    card.hidden = !(matchesCategory && matchesText);
    if (!card.hidden) shown++;
  });
  $('emptyState').hidden = shown !== 0;
}
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  filterPlaces();
}));
$('searchInput').addEventListener('input', filterPlaces);
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault(); $('searchInput').focus();
  }
});

// Small calculators.
const money = n => new Intl.NumberFormat('vi-VN').format(Math.round(n)) + ' ₫';
$('salaryBtn').addEventListener('click', () => {
  const hours = Number($('hours').value), wage = Number($('wage').value);
  if (!Number.isFinite(hours) || !Number.isFinite(wage) || hours < 0 || wage < 0 || hours > 500) {
    $('salaryResult').textContent = 'Vui lòng nhập số hợp lệ'; return;
  }
  $('salaryResult').textContent = money(hours * wage);
});
$('splitBtn').addEventListener('click', () => {
  const bill = Number($('bill').value), people = Number($('people').value);
  if (!Number.isFinite(bill) || !Number.isInteger(people) || bill < 0 || people < 1 || people > 100) {
    $('splitResult').textContent = 'Vui lòng nhập số hợp lệ'; return;
  }
  $('splitResult').textContent = money(bill / people) + ' / người';
});

// Contribution opens the visitor's email app; no data is silently collected.
$('suggestionForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('suggestionName').value.trim();
  const type = $('suggestionType').value.trim();
  const detail = $('suggestionDetail').value.trim();
  const subject = encodeURIComponent('[VT Student] Gợi ý địa điểm: ' + name);
  const body = encodeURIComponent('Tên gợi ý: ' + name + '\nLoại: ' + type + '\nChi tiết: ' + detail + '\n\nVui lòng kiểm tra thông tin trước khi đăng.');
  $('formHint').textContent = 'Đang mở ứng dụng email. Bạn cần tự kiểm tra và gửi thư.';
  window.location.href = 'mailto:hello@example.com?subject=' + subject + '&body=' + body;
});

// Friendly toast for external email fallback and initial calculator values.
const toast = $('toast');
function showToast(message) {
  toast.textContent = message; toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}
