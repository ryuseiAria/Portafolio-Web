// 1. getElementById: Alternar entre modo oscuro y claro
function alternarModoColor() {
    const cuerpo = document.getElementById('cuerpo-web');
    const botonTema = document.getElementById('btn-modo');

    cuerpo.classList.toggle('modo-oscuro');
    cuerpo.classList.toggle('modo-claro');

    if (cuerpo.classList.contains('modo-claro')) {
        botonTema.textContent = "🌙 Cambiar a Modo Oscuro";
    } else {
        botonTema.textContent = "💡 Cambiar a Modo Claro";
    }
}

// 2. getElementsByName: Gestionar la selección de la línea de tiempo histórica
function gestionarCambioEra() {
    const opcionesEras = document.getElementsByName('era-cine');
    let seleccionID = "";

    for (let i = 0; i < opcionesEras.length; i++) {
        if (opcionesEras[i].checked) {
            seleccionID = opcionesEras[i].value;
            break;
        }
    }

    const visor = document.getElementById('visor-era');
    const titulo = document.getElementById('info-titulo');
    const texto = document.getElementById('info-texto');
    const listaDetalles = document.getElementById('info-detalles');

    visor.classList.add('visor-activo');
    listaDetalles.innerHTML = "";

    if (seleccionID === "origenes") {
        titulo.textContent = "🎬 Los Orígenes y Cine Mudo (1895-1927)";
        texto.textContent = "La etapa fundacional donde la imagen en movimiento asombró al mundo sin necesidad de palabras.";
        agregarDetalle(listaDetalles, "Hito principal: Proyección de los hermanos Lumière en París (1895).");
        agregarDetalle(listaDetalles, "Innovación: Uso masivo de la música en vivo y tarjetas de diálogo (intertítulos).");
    } 
    else if (seleccionID === "dorada") {
        titulo.textContent = "🌟 La Época Dorada de Hollywood (1928-1959)";
        texto.textContent = "El apogeo de los grandes estudios comerciales y la consolidación de la industria cinematográfica masiva.";
        agregarDetalle(listaDetalles, "Hito principal: Estreno de la primera película sonora coordinada ('El cantor de jazz').");
        agregarDetalle(listaDetalles, "Innovación: Implementación industrial del Technicolor y el 'Star System'.");
    } 
    else if (seleccionID === "moderno") {
        titulo.textContent = "🚀 El Cine Contemporáneo y Digital (1960-Presente)";
        texto.textContent = "La ruptura de esquemas tradicionales, la llegada de los blockbusters y la revolución informática.";
        agregarDetalle(listaDetalles, "Hito principal: El nacimiento del concepto de 'Blockbuster' moderno con Steven Spielberg.");
        agregarDetalle(listaDetalles, "Innovación: Introducción de efectos especiales por ordenador (CGI) y plataformas de streaming.");
    }
}

// Función auxiliar para crear elementos en la lista de la era
function agregarDetalle(contenedor, textoItem) {
    const li = document.createElement('li');
    li.textContent = textoItem;
    contenedor.appendChild(li);
}

// 3. getElementsByClassName: Interactuar con las tarjetas de directores
function expandirDirector(elementoTarjeta) {
    const tarjetas = document.getElementsByClassName('tarjeta-director');

    for (let i = 0; i < tarjetas.length; i++) {
        if (tarjetas[i] !== elementoTarjeta) {
            tarjetas[i].classList.remove('tarjeta-activa');
        }
    }

    elementoTarjeta.classList.toggle('tarjeta-activa');
}

// 4. getElementsByTagName: Modificar globalmente todas las etiquetas H2
function agrandarSubtitulos() {
    const subtitulos = document.getElementsByTagName('h2');

    for (let i = 0; i < subtitulos.length; i++) {
        subtitulos[i].style.letterSpacing = "1.5px";
        subtitulos[i].style.textTransform = "uppercase";
    }
}