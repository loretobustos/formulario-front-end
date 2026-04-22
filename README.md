# 📋 Formulario Web Interactivo con Validaciones Avanzadas y UI 3D

## 🚀 Descripción

Este proyecto consiste en una aplicación web desarrollada con **HTML, CSS y JavaScript puro**, que implementa un formulario interactivo con validaciones avanzadas, manipulación dinámica del DOM y una interfaz moderna con efectos visuales en 3D.

El sistema permite registrar usuarios, validarlos, visualizarlos en una lista y eliminarlos dinámicamente.

---

## ✨ Características principales

* ✅ Formulario con múltiples campos:

  * Texto (nombre)
  * Email
  * Select (rol)

* ✅ Validaciones avanzadas:

  * Expresiones regulares (regex)
  * Campos obligatorios
  * Sanitización de datos

* ✅ Manipulación del DOM:

  * Renderizado dinámico de lista
  * Eliminación de elementos
  * Actualización automática

* ✅ Código modular y reutilizable:

  * `validarEntrada()`
  * `agregarItem()`
  * `renderizarLista()`
  * `sanitizar()`

* ✅ Buenas prácticas de seguridad:

  * Uso de `textContent` en lugar de `innerHTML`
  * Creación de elementos con `createElement`
  * Prevención básica de inyección

* ✅ Interfaz moderna:

  * Estilos tipo glassmorphism
  * Efectos 3D con `perspective` y `transform`
  * Animaciones suaves (hover y active)

---

## 🧱 Estructura del proyecto

```
/proyecto-formulario
│
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## 🛠️ Tecnologías utilizadas

* HTML5
* CSS3 (Flexbox, animaciones, efectos 3D)
* JavaScript (ES6)

---

## 🔐 Validaciones implementadas

### Nombre

* Solo letras y espacios
* Entre 3 y 30 caracteres

### Email

* Formato válido usando regex

### Rol

* Selección obligatoria

---

## 🧠 Uso de Inteligencia Artificial

### 📌 Prompt utilizado

```
Genera un formulario HTML con validaciones avanzadas en JavaScript.
Incluye sanitización, uso de regex, manipulación segura del DOM sin innerHTML,
y funciones modulares reutilizables.
```

### 📌 Mejoras aplicadas manualmente

* Refactorización del código en funciones modulares
* Reemplazo de `innerHTML` por métodos seguros del DOM
* Implementación de sanitización de entradas
* Mejora de diseño con efectos 3D y animaciones

---

## 🌐 Despliegue

El proyecto puede visualizarse en GitHub Pages:

```
https://tuusuario.github.io/proyecto-formulario/
```

---

## 🎥 Video demostrativo (opcional)

Se recomienda incluir un video mostrando:

* Uso del formulario
* Validaciones en acción
* Agregar y eliminar elementos
* Explicación breve del código

---

## 💡 Posibles mejoras futuras

* ✏️ Edición de usuarios
* 💾 Persistencia con localStorage
* 🔍 Búsqueda y filtrado
* 📱 Diseño responsive
* 🎨 Uso de frameworks CSS (Bootstrap / Tailwind)

---

## 📄 Licencia

Este proyecto es de uso educativo.

---

## 👨‍💻 Autor

* Loreto


---
