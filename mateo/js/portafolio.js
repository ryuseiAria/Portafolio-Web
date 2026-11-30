const unitAccordion = document.getElementById('lista-unidades');

function setActiveUnit(unitId) {
  document.querySelectorAll('[data-unit-link]').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.unitLink === unitId);
  });
}

function closeOtherUnits(activePanel) {
  if (!unitAccordion) return;

  unitAccordion.querySelectorAll('.accordion-collapse.show').forEach((panel) => {
    if (panel === activePanel) return;

    panel.classList.remove('show');
    const button = unitAccordion.querySelector(`[data-bs-target="#${panel.id}"]`);
    if (button) {
      button.classList.add('collapsed');
      button.setAttribute('aria-expanded', 'false');
    }
  });
}

function openUnit(unitId, scroll = true) {
  const unit = document.getElementById(unitId);
  const panel = document.getElementById(`panel-${unitId}`);
  const button = unit?.querySelector('[data-bs-target]');
  if (!unit || !panel || !button) return;

  if (window.bootstrap?.Collapse) {
    window.bootstrap.Collapse.getOrCreateInstance(panel, { toggle: false }).show();
  } else {
    closeOtherUnits(panel);
    panel.classList.add('show');
    button.classList.remove('collapsed');
    button.setAttribute('aria-expanded', 'true');
  }

  setActiveUnit(unitId);
  if (scroll) unit.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('button[data-bs-toggle="collapse"]').forEach((button) => {
  button.addEventListener('click', () => {
    if (window.bootstrap?.Collapse) return;

    const panel = document.querySelector(button.dataset.bsTarget);
    const unit = button.closest('.unit-item');
    if (!panel || !unit) return;

    const isOpen = button.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      panel.classList.remove('show');
      button.classList.add('collapsed');
      button.setAttribute('aria-expanded', 'false');
    } else {
      openUnit(unit.id, false);
    }
  });
});

document.querySelectorAll('[data-unit-link]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    openUnit(link.dataset.unitLink);
  });
});

if (unitAccordion) {
  unitAccordion.addEventListener('shown.bs.collapse', (event) => {
    const unit = event.target.closest('.unit-item');
    if (unit) setActiveUnit(unit.id);
  });
}
// Eleva cada trabajo mientras el cursor está encima.
document.querySelectorAll('.capture-card, .activity-card').forEach((workCard) => {
  workCard.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') workCard.classList.add('work-is-hovered');
  });
  workCard.addEventListener('pointerleave', () => workCard.classList.remove('work-is-hovered'));
});

// Muestra una miniatura de cada página HTML local dentro de su tarjeta.
function isLocalHtmlPage(link) {
  try {
    const pageUrl = new URL(link.getAttribute('href'), window.location.href);
    return pageUrl.origin === window.location.origin && /\.html?$/i.test(pageUrl.pathname);
  } catch {
    return false;
  }
}

const previewViewports = [];
const previewByViewport = new Map();

document.querySelectorAll('.activity-card').forEach((card) => {
  const pageLinks = [...card.querySelectorAll('a.activity-link[href]')].filter(isLocalHtmlPage);
  if (!pageLinks.length) return;

  const previewGrid = document.createElement('div');
  previewGrid.className = 'activity-preview-grid';

  pageLinks.forEach((pageLink) => {
    const pageUrl = new URL(pageLink.getAttribute('href'), window.location.href);
    const pageLabel = pageLink.textContent.replace('↗', '').trim();
    const figure = document.createElement('figure');
    const viewport = document.createElement('div');
    const frame = document.createElement('iframe');
    const caption = document.createElement('figcaption');
    const preview = { viewport, frame };

    figure.className = 'activity-page-preview';
    viewport.className = 'activity-preview-viewport';
    frame.src = 'about:blank';
    frame.dataset.src = pageUrl.href;
    frame.title = `Miniatura de ${pageLabel}`;
    frame.loading = 'lazy';
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden', 'true');
    caption.textContent = pageLinks.length > 1 ? `Vista de ${pageLabel.toLowerCase()}` : 'Vista previa de la página';

    viewport.append(frame);
    figure.append(viewport, caption);
    previewGrid.append(figure);
    previewViewports.push(preview);
    previewByViewport.set(viewport, preview);
  });

  card.insertBefore(previewGrid, card.querySelector('h5'));
});

function scalePreview({ viewport, frame }) {
  frame.style.transform = `scale(${viewport.clientWidth / 1280})`;
}

function loadPreview(preview) {
  if (preview.frame.src === 'about:blank') preview.frame.src = preview.frame.dataset.src;
  scalePreview(preview);
}

if ('IntersectionObserver' in window) {
  const previewObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const preview = previewByViewport.get(entry.target);
      if (preview) loadPreview(preview);
      previewObserver.unobserve(entry.target);
    });
  }, { rootMargin: '180px 0px' });
  previewViewports.forEach(({ viewport }) => previewObserver.observe(viewport));
} else {
  previewViewports.forEach(loadPreview);
}

if ('ResizeObserver' in window) {
  const previewResizeObserver = new ResizeObserver(() => previewViewports.forEach(scalePreview));
  previewViewports.forEach(({ viewport }) => previewResizeObserver.observe(viewport));
} else {
  window.addEventListener('resize', () => previewViewports.forEach(scalePreview));
}