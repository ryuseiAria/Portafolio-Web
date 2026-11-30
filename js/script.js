// Página principal del equipo
document.addEventListener("DOMContentLoaded", () => {
  const anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Animación corta al elegir un integrante (tarjeta o enlace del índice)
  document.querySelectorAll("a[data-ir]").forEach((enlace) => {
    enlace.addEventListener("click", (e) => {
      if (sinMovimiento || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      const tarjeta = document.querySelector(`.fade-target[data-persona="${enlace.dataset.ir}"]`);
      if (tarjeta) tarjeta.classList.add("elegido");
      document.body.classList.add("saliendo");
      setTimeout(() => { window.location.href = enlace.href; }, 650);
    });
  });

  // Al volver con "atrás" se restablece la página
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      document.body.classList.remove("saliendo");
      document.querySelectorAll(".elegido").forEach((el) => el.classList.remove("elegido"));
    }
  });
});