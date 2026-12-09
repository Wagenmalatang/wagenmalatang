(() => {
  const header = document.querySelector('.site-header');

  function updateCampaigns() {
    const now = Date.now();
    document.querySelectorAll('[data-campaign-start]').forEach(card => {
      const start = Date.parse(card.dataset.campaignStart);
      const end = Date.parse(card.dataset.campaignEnd);
      card.hidden = !(Number.isFinite(start) && Number.isFinite(end) && now >= start && now <= end);
    });
  }
  updateCampaigns();

  if (header && 'ResizeObserver' in window) {
    function updateHeaderHeight() {
      document.documentElement.style.setProperty('--site-header-height', `${header.offsetHeight}px`);
    }
    updateHeaderHeight();
    new ResizeObserver(updateHeaderHeight).observe(header);
  }

  // The campaign card starts hidden, so the browser can miss its initial fragment.
  if (/^#campaign-\d+$/.test(location.hash)) {
    const card = document.getElementById(location.hash.slice(1));
    if (card && !card.hidden) card.scrollIntoView();
  }

  window.setInterval(updateCampaigns, 30000);
  document.addEventListener('visibilitychange', updateCampaigns);
})();
