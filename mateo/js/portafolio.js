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