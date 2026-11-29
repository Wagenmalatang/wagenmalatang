(() => {
  function updateCampaigns() {
    const now = Date.now();
    document.querySelectorAll('[data-campaign-start]').forEach(card => {
      const start = Date.parse(card.dataset.campaignStart);
      const end = Date.parse(card.dataset.campaignEnd);
      card.hidden = !(Number.isFinite(start) && Number.isFinite(end) && now >= start && now <= end);
    });
  }
  updateCampaigns();
  window.setInterval(updateCampaigns, 30000);
  document.addEventListener('visibilitychange', updateCampaigns);
})();
