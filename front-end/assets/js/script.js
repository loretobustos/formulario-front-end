// Arreglo principal
let usuarios = [];

/* =========================
   UTILIDADES
========================= */

// Sanitización básica
function sanitizar(texto) {
  return texto.trim().replace(/[<>]/g, "");
}

// Validaciones con regex
function validarEntrada(nombre, email, rol) {
  let valido = true;

  const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,30}$/;
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  limpiarErrores();

  if (!regexNombre.test(nombre)) {
    mostrarError("errorNombre", "Nombre inválido (3-30 letras)");
    valido = false;
  }

  if (!regexEmail.test(email)) {
    mostrarError("errorEmail", "Email inválido");
    valido = false;
  }

  if (!rol) {
    mostrarError("errorRol", "Debe seleccionar un rol");
    valido = false;
  }

  return valido;
}

function mostrarError(id, mensaje) {
  document.getElementById(id).textContent = mensaje;
}

function limpiarErrores() {
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
}

/* =========================
   CRUD
========================= */

function agregarItem(usuario) {
  usuarios.push(usuario);
  renderizarLista();
}

function eliminarItem(index) {
  usuarios.splice(index, 1);
  renderizarLista();
}

/* =========================
   DOM
========================= */

function renderizarLista() {
  const lista = document.getElementById("lista");

  // Limpiar sin usar innerHTML inseguro
  while (lista.firstChild) {
    lista.removeChild(lista.firstChild);
  }

  usuarios.forEach((usuario, index) => {
    const div = document.createElement("div");
    div.className = "item";

    const texto = document.createElement("span");
    texto.textContent = `${usuario.nombre} - ${usuario.email} (${usuario.rol})`;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.addEventListener("click", () => eliminarItem(index));

    div.appendChild(texto);
    div.appendChild(btnEliminar);
    lista.appendChild(div);
  });
}

/* =========================
   EVENTO FORM
========================= */

document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = sanitizar(document.getElementById("nombre").value);
  const email = sanitizar(document.getElementById("email").value);
  const rol = document.getElementById("rol").value;

  if (!validarEntrada(nombre, email, rol)) return;

  const nuevoUsuario = { nombre, email, rol };

  agregarItem(nuevoUsuario);

  this.reset();
});

const form = document.querySelector("form");

form.addEventListener("mousemove", (e) => {
  const rect = form.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = -(y - centerY) / 20;
  const rotateY = (x - centerX) / 20;

  form.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

form.addEventListener("mouseleave", () => {
  form.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
});