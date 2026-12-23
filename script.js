/* =========================================================
   VIDA SANA - SCRIPT PRINCIPAL (fusionado)
   - Calculadora IMC (peso kg + estatura cm)
   - Modo oscuro / claro con localStorage
   - Menú móvil
   - Formulario de contacto (simulado)
   - Botón "volver arriba"
   - FAQ con <details> nativo (sin JS)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Calculadora de IMC ---------- */
  const formularioIMC   = document.querySelector("#formularioIMC");
  const resultadoNumero = document.querySelector("#resultadoNumero");
  const resultadoCategoria = document.querySelector("#resultadoCategoria");
  const mensajeError    = document.querySelector("#mensajeError");

  formularioIMC.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const peso       = Number(document.querySelector("#peso").value);
    const estaturaCm = Number(document.querySelector("#estatura").value);

    if (peso <= 0 || estaturaCm <= 0) {
      mensajeError.textContent = "Ingresa valores mayores que cero.";
      resultadoNumero.textContent = "--";
      resultadoCategoria.textContent = "Tu resultado aparecerá aquí";
      return;
    }

    mensajeError.textContent = "";
    const estaturaMetros = estaturaCm / 100;
    const imc = peso / (estaturaMetros ** 2);

    let categoria = "Obesidad 🚨 Consulta a un profesional";
    if (imc < 18.5) {
      categoria = "Bajo peso 🍎";
    } else if (imc < 25) {
      categoria = "Peso saludable ✅";
    } else if (imc < 30) {
      categoria = "Sobrepeso ⚠️";
    }

    resultadoNumero.textContent    = imc.toFixed(1);
    resultadoCategoria.textContent = categoria;
  });

  formularioIMC.addEventListener("reset", () => {
    resultadoNumero.textContent    = "--";
    resultadoCategoria.textContent = "Tu resultado aparecerá aquí";
    mensajeError.textContent       = "";
  });

  /* ---------- 2. Modo oscuro / claro ---------- */
  const botonTema = document.querySelector("#botonTema");

  if (localStorage.getItem("temaVidaSana") === "oscuro") {
    document.body.classList.add("oscuro");
  }

  const actualizarTextoTema = () => {
    const estaOscuro = document.body.classList.contains("oscuro");
    botonTema.textContent = estaOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
  };

  actualizarTextoTema();

  botonTema.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");
    const estaOscuro = document.body.classList.contains("oscuro");
    localStorage.setItem("temaVidaSana", estaOscuro ? "oscuro" : "claro");
    actualizarTextoTema();
  });

  /* ---------- 3. Menú móvil ---------- */
  const botonMenu = document.querySelector("#botonMenu");
  const menu      = document.querySelector("#menu");

  botonMenu.addEventListener("click", () => {
    const estaAbierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(estaAbierto));
  });

  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menu.classList.remove("abierto");
      botonMenu.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 4. Formulario de contacto ---------- */
  const formularioContacto = document.querySelector("#formularioContacto");
  const mensajeExito       = document.querySelector("#mensajeExito");

  formularioContacto.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nombre  = document.querySelector("#nombre").value.trim();
    const email   = document.querySelector("#email").value.trim();
    const mensaje = document.querySelector("#mensaje").value.trim();

    if (nombre === "" || email === "" || mensaje === "") {
      mensajeExito.textContent = "Completa todos los campos antes de enviar.";
      mensajeExito.style.color = "#d64545";
      return;
    }

    mensajeExito.style.color = "";
    mensajeExito.textContent = `¡Gracias, ${nombre}! Hemos recibido tu mensaje.`;
    formularioContacto.reset();
  });

  /* ---------- 5. Botón "volver arriba" ---------- */
  const botonArriba = document.querySelector("#botonArriba");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      botonArriba.classList.add("visible");
    } else {
      botonArriba.classList.remove("visible");
    }
  });

  botonArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

});
