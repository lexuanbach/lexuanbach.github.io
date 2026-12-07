/* Selection is intentionally reset on every visit. All and topic filters compose. */
(function () {
  'use strict';
  const all = document.getElementById('show-all-publications');
  const topic = document.getElementById('publication-topic');
  const entries = Array.from(document.querySelectorAll('#publication-list .publication'));
  const heading = document.getElementById('publications-heading');
  if (!all || !topic) return;

  function render() {
    let count = 0;
    entries.forEach(function (entry) {
      entry.hidden = !(all.checked || entry.dataset.selected === 'true') ||
        !(topic.value === 'all' || topic.value === entry.dataset.pillar);
      if (!entry.hidden) count++;
    });
    let number = count;
    entries.forEach(function (entry) {
      entry.querySelector('.publication-number').textContent = entry.hidden ? '' : '[' + number-- + ']';
    });
    document.querySelectorAll('.publication-year').forEach(function (group) {
      group.hidden = !group.querySelector('.publication:not([hidden])');
    });
    heading.querySelector('.t-en').textContent = all.checked ? 'All publications' : 'Selected publications';
    heading.querySelector('.t-vi').textContent = all.checked ? 'Tất cả công bố' : 'Công bố chọn lọc';
    const counter = document.getElementById('filter-count');
    counter.querySelector('.t-en').textContent = count + ' of ' + entries.length + ' entries';
    counter.querySelector('.t-vi').textContent = count + ' / ' + entries.length + ' công bố';
    document.getElementById('publication-empty').hidden = count !== 0;
  }

  function translateOptions() {
    const lang = document.documentElement.lang === 'vi' ? 'vi' : 'en';
    topic.querySelectorAll('option').forEach(function (option) { option.textContent = option.dataset[lang]; });
  }

  window.filterPillar = function (pillar, scroll) {
    topic.value = pillar;
    render();
    if (scroll) document.getElementById('publications').scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  // Native form restoration should not unexpectedly open the complete list.
  function reset() { all.checked = false; topic.value = 'all'; render(); }
  all.disabled = false;
  topic.disabled = false;
  reset();
  window.addEventListener('pageshow', reset);
  all.addEventListener('change', render);
  topic.addEventListener('change', render);
  translateOptions();
  new MutationObserver(translateOptions).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', async function () {
      const source = document.getElementById(button.dataset.copy);
      const status = button.parentElement.querySelector('.copy-status');
      const vi = document.documentElement.lang === 'vi';
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        status.textContent = vi ? 'Đã sao chép.' : 'Copied.';
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(source);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        status.textContent = vi ? 'Đã chọn nội dung. Dùng Ctrl/Cmd+C để sao chép.' : 'Text selected. Press Ctrl/Cmd+C to copy.';
      }
    });
  });
})();
