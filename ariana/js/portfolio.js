/* ==========================================================================
   Portafolio Académico - Ariana
   Visor de evidencias gráficas y resaltado de navegación activa
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initEvidenceModal();
  initActiveUnitNav();
});

function initEvidenceModal() {
  const modalEl = document.getElementById("evidenceModal");
  if (!modalEl || typeof bootstrap === "undefined") return;

  const modalTitle = document.getElementById("evidenceModalLabel");
  const modalImage = document.getElementById("evidenceModalImage");
  const modalLink = document.getElementById("evidenceModalLink");
  const modal = new bootstrap.Modal(modalEl);

  document.querySelectorAll("[data-preview-src]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const src = trigger.getAttribute("data-preview-src");
      const title = trigger.getAttribute("data-preview-title") || "Evidencia de actividad";

      if (modalTitle) modalTitle.textContent = title;
      if (modalImage) {
        modalImage.src = src;
        modalImage.alt = title;
      }
      if (modalLink) {
        modalLink.href = src;
      }

      modal.show();
    });
  });
}

function initActiveUnitNav() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-header .nav-link");
  if (!sections.length || !navLinks.length) return;

  function onScroll() {
    let current = sections[0].id;
    const offset = window.scrollY + 120;

    sections.forEach((section) => {
      if (offset >= section.offsetTop) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
