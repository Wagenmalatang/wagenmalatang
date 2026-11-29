(() => {
  const canvas = document.querySelector('.image-viewer-canvas');
  const image = canvas.querySelector('img');
  const controls = document.querySelector('.image-viewer-controls');
  const output = controls.querySelector('output');
  let scale = 1;
  function render() {
    image.style.width = `${canvas.clientWidth * scale}px`;
    output.value = `${Math.round(scale * 100)}%`;
    controls.querySelector('[data-zoom="out"]').disabled = scale <= 1;
    controls.querySelector('[data-zoom="in"]').disabled = scale >= 4;
  }
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const action = event.target.closest('[data-zoom]');
    if (!action) return;
    if (action.dataset.zoom === 'fit') { scale = 1; canvas.scrollLeft = 0; }
    else scale = Math.max(1, Math.min(4, scale + (action.dataset.zoom === 'in' ? 0.5 : -0.5)));
    render();
  });
  window.addEventListener('resize', render);
  render();
})();
