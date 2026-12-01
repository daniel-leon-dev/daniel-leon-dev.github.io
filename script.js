// ===== 1. Efecto de escribir en la "terminal" de la portada =====
const frases = [
  "python bot_moto.py",
  "arduino-cli upload --fqbn esp32s3 deck",
  "./tecnosim --simular averias",
  "cleansheet --limpiar ventas.xlsx",
];

const zona = document.getElementById("escribiendo");
const sinAnimaciones = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let frase = 0;
let letra = 0;
let borrando = false;

function escribir() {
  const texto = frases[frase];
  zona.textContent = texto.slice(0, letra);

  if (!borrando && letra < texto.length) {
    letra++;
    setTimeout(escribir, 60);           // velocidad al escribir
  } else if (!borrando) {
    borrando = true;
    setTimeout(escribir, 1800);         // pausa con la frase entera
  } else if (letra > 0) {
    letra--;
    setTimeout(escribir, 25);           // velocidad al borrar
  } else {
    borrando = false;
    frase = (frase + 1) % frases.length;
    setTimeout(escribir, 400);
  }
}

if (sinAnimaciones) {
  zona.textContent = frases[0];
} else {
  escribir();
}

// ===== 2. Filtros de proyectos =====
const filtros = document.querySelectorAll(".filtro");
const tarjetas = document.querySelectorAll(".tarjeta");

filtros.forEach((boton) => {
  boton.addEventListener("click", () => {
    filtros.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");

    const elegido = boton.dataset.filtro;
    tarjetas.forEach((tarjeta) => {
      const etiquetas = tarjeta.dataset.etiquetas.split(" ");
      const mostrar = elegido === "todos" || etiquetas.includes(elegido);
      tarjeta.classList.toggle("oculta", !mostrar);
    });
  });
});

// ===== 3. Las tarjetas aparecen suavemente al bajar con el scroll =====
const animables = document.querySelectorAll(".tarjeta, .area, .hito, .datos li, .sobre-mi .texto");
animables.forEach((el) => el.classList.add("aparece"));

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

animables.forEach((el) => observador.observe(el));

// ===== 4. Año del pie, siempre actualizado =====
document.getElementById("anio").textContent = new Date().getFullYear();
