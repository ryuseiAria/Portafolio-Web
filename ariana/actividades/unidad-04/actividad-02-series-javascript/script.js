
// 1. getElementById
//    Busca UN elemento por su id. Aquí se usa para el
//    botón de modo oscuro y para el contenedor de la página.

const pagina = document.getElementById("pagina");
const btnOscuro = document.getElementById("btnOscuro");

btnOscuro.addEventListener("click", function () {
  pagina.classList.toggle("oscuro");

  if (pagina.classList.contains("oscuro")) {
    btnOscuro.textContent = "☀️ Modo claro";
  } else {
    btnOscuro.textContent = "🌙 Modo oscuro";
  }
});

// 2. getElementsByClassName
//    Busca TODOS los elementos con una clase. Aquí se usa
function filtrarSeries(categoria) {
  const tarjetas = document.getElementsByClassName("tarjeta");
  let visibles = 0;

  for (let i = 0; i < tarjetas.length; i++) {
    const coincide = categoria === "todos" || tarjetas[i].classList.contains(categoria);
    tarjetas[i].style.display = coincide ? "block" : "none";
    if (coincide) {
      visibles++;
    }
  }

  document.getElementById("cantidad").textContent = "Mostrando " + visibles + " de " + tarjetas.length + " series";
}

function marcarFiltro(botonActivo) {
  const filtros = document.getElementsByClassName("filtro");
  for (let i = 0; i < filtros.length; i++) {
    filtros[i].classList.remove("activo");
  }
  botonActivo.classList.add("activo");
}

document.getElementById("filtroTodos").addEventListener("click", function () {
  filtrarSeries("todos");
  marcarFiltro(this);
});
document.getElementById("filtroScifi").addEventListener("click", function () {
  filtrarSeries("scifi");
  marcarFiltro(this);
});
document.getElementById("filtroDrama").addEventListener("click", function () {
  filtrarSeries("drama");
  marcarFiltro(this);
});
document.getElementById("filtroTerror").addEventListener("click", function () {
  filtrarSeries("terror");
  marcarFiltro(this);
});

filtrarSeries("todos"); // Al cargar la página se muestran todas las series

// 3. getElementsByTagName
//    Busca TODAS las etiquetas de un tipo. Aquí se usa para
//    cambiar el tamaño de letra de todos los párrafos <p>.

let tamano = 16;
function cambiarTamano(cambio) {
  tamano = tamano + cambio;
  if (tamano < 12) tamano = 12;
  if (tamano > 24) tamano = 24;

  const parrafos = document.getElementsByTagName("p");
  for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].style.fontSize = tamano + "px";
  }
}

document.getElementById("btnMas").addEventListener("click", function () {
  cambiarTamano(2);
});
document.getElementById("btnMenos").addEventListener("click", function () {
  cambiarTamano(-2);
});

// 4. getElementsByName
//    Busca TODOS los elementos con un atributo name. Aquí se
//    usa para leer las opciones elegidas en el formulario.

document.getElementById("formulario").addEventListener("submit", function (evento) {
  evento.preventDefault(); 

  const nombre = document.getElementById("nombre").value.trim();


  const horarios = document.getElementsByName("horario");
  let horario = "";
  for (let i = 0; i < horarios.length; i++) {
    if (horarios[i].checked) {
      horario = horarios[i].value;
    }
  }


  const intereses = document.getElementsByName("interes");
  const elegidos = [];
  for (let i = 0; i < intereses.length; i++) {
    if (intereses[i].checked) {
      elegidos.push(intereses[i].value);
    }
  }

  const resumen = document.getElementById("resumen");
  resumen.style.display = "block";

  if (horario === "" || elegidos.length === 0) {
    resumen.textContent = "Por favor elige un horario de maratón y al menos un género de tu interés.";
    return;
  }

  resumen.textContent = "¡Listo " + (nombre || "seriéfilo") + "! Tu maratón será " + horario +
    " y tu lista incluye los géneros: " + elegidos.join(", ") + ".";
});