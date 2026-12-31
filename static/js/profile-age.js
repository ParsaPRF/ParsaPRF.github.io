// GitHub Pages serves a static export, so calculate age in the visitor's browser.
(() => {
  const field = document.querySelector('[data-profile-age]');
  if (!field) return;

  const birthday = { year: 1383, month: 8, day: 21 };
  const calendar = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', {
    timeZone: 'Asia/Tehran', year: 'numeric', month: 'numeric', day: 'numeric'
  });
  if (calendar.resolvedOptions().calendar !== 'persian') return;

  function updateAge() {
    const today = {};
    for (const { type, value } of calendar.formatToParts(new Date())) {
      if (type === 'year' || type === 'month' || type === 'day') today[type] = Number(value);
    }
    const beforeBirthday = today.month < birthday.month ||
      (today.month === birthday.month && today.day < birthday.day);
    const age = today.year - birthday.year - Number(beforeBirthday);
    field.textContent = age.toLocaleString(document.documentElement.lang === 'fa' ? 'fa-IR' : 'en');
    field.closest('li').hidden = false;
  }

  updateAge();
  window.addEventListener('pageshow', updateAge);
  document.addEventListener('visibilitychange', updateAge);
})();
