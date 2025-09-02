# Explicación del Proyecto: Sistema de Registro de Contactos

Este proyecto es una aplicación web desarrollada con Node.js, Express y tecnologías frontend modernas (HTML, CSS, JavaScript y Bootstrap). Su objetivo es permitir a los usuarios registrar, visualizar y eliminar contactos de manera sencilla y rápida.

## Estructura del Proyecto

- **Backend (carpeta `uploads/`):**
  - `server.js`: Servidor Express que gestiona una API REST para operaciones CRUD sobre contactos. Los datos se almacenan en memoria.
  - `package.json`: Define las dependencias y scripts necesarios para ejecutar el servidor.

- **Frontend (carpeta `public/`):**
  - `index.html`: Página principal con formulario para agregar contactos y tabla para listarlos.
  - `action.js`: Lógica para interactuar con la API (agregar, listar y eliminar contactos).
  - `style.css`: Estilos personalizados y uso de Bootstrap para un diseño moderno.
  - `img/fondo.jpg`: Imagen de fondo para mejorar la apariencia visual.

## Funcionamiento

1. El usuario accede a la página web y puede agregar un nuevo contacto completando el formulario.
2. Los contactos se muestran en una tabla dinámica, con opción de eliminar cada uno.
3. Todas las operaciones (agregar, listar, eliminar) se comunican con el backend mediante peticiones HTTP.
4. El backend responde y gestiona los datos en memoria (no se utiliza base de datos).

## Tecnologías Utilizadas
- Node.js
- Express
- Bootstrap
- HTML, CSS y JavaScript

## Observaciones
- El almacenamiento es temporal: los contactos se pierden al reiniciar el servidor.
- El diseño es responsivo y fácil de usar.

Este sistema es ideal como ejemplo educativo o base para proyectos más avanzados que requieran gestión de contactos.
