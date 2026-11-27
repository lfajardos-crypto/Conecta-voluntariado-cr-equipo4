
![Entrega Final](https://img.shields.io/badge/entrega-final-brightgreen?style=flat-square)

# ConectaVoluntariado CR

**Proyecto Integrador 1 · SOFT-11C1 · 2026-C3**

## Equipo 04

- Leidy Fajardo Sanchez — lfajardos@ucenfotec.ac.cr
- David Cordero Navarro — davidcnc22@gmail.com
- Mario Castro Chacon — mcastroch@ucenfotec.ac.cr

## Descripción del proyecto

ConectaVoluntariado CR es una plataforma web orientada a
conectar personas interesadas en el voluntariado con
actividades comunitarias en Costa Rica.

El proyecto permite consultar actividades, filtrarlas
por área temática y completar un formulario de
inscripción con validaciones mediante JavaScript.

## Entrega final - Integración Frontend, Backend y MongoDB

La aplicación integra las tres páginas del proyecto con Express y MongoDB:

- Página de inicio con navegación.
- Visualización dinámica de actividades.
- Carga de datos mediante fetch() y response.json().
- Consulta de actividades desde MongoDB mediante una API REST.
- Registro persistente de actividades e inscripciones.
- Referencia de cada inscripción a su actividad mediante Mongoose.
- Filtro de actividades por área temática.
- Visualización de fecha, cupos y estado.
- Formulario de inscripción.
- Selección dinámica de actividades disponibles.
- Validaciones mediante JavaScript y expresiones regulares.
- Mensajes de error y éxito utilizando SweetAlert2.
- Creación de un objeto JavaScript de inscripción.
- Conversión del objeto mediante JSON.stringify().
- Diseño adaptable a diferentes tamaños de pantalla.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- JSON
- SweetAlert2
- Node.js y Express
- MongoDB y Mongoose
- Visual Studio Code
- Git y GitHub

## Estructura del proyecto

```text
Conecta-voluntariado-cr-equipo4/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── models/
│   │   ├── Actividad.js
│   │   └── Inscripcion.js
│   └── routes/
│       ├── actividadesRoutes.js
│       └── inscripcionesRoutes.js
├── frontend/
│   ├── css/
│   │   └── estilos.css
│   ├── data/
│   │   └── actividades.json
│   ├── html/
│   │   ├── index.html
│   │   ├── actividades.html
│   │   └── inscripcion.html
│   └── js/
│       ├── actividades.js
│       └── inscripcion.js
├── docs/
│   ├── requerimientos/
│   └── requirements/
└── README.md
```

El contenido de `frontend/data/actividades.json` se conserva como respaldo
del Avance 2, pero las pantallas finales no lo utilizan como fuente
de datos. Las actividades visibles se obtienen desde MongoDB.

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio desde GitHub.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Configurar `backend/.env` con `PORT` y `MONGODB_URI`
   (ver "Ejecutar el backend").
4. Iniciar el backend y abrir `http://localhost:3000`.
5. Utilizar el menú de navegación para acceder
   a las páginas Actividades e Inscripción.

No se recomienda abrir los archivos HTML directamente
con `file://` ni con Live Server para enviar inscripciones:
el formulario debe servirse desde el backend para poder usar
la API de guardado.

### Ejecutar el backend

1. Abrir una terminal en la carpeta `backend`.
2. Instalar las dependencias con `npm install`.
3. Configurar `backend/.env` con `PORT=3000` y
   `MONGODB_URI=<cadena-de-conexion-de-MongoDB>`.
4. Ejecutar `npm run dev` para desarrollo o `npm start` para iniciar el servidor.
5. Abrir `http://localhost:3000` (o el puerto configurado).

El servidor conecta con MongoDB antes de empezar a escuchar.
Las actividades se guardan en la colección `actividades`.
Las inscripciones se guardan en la colección `inscripciones`.
Las inscripciones nuevas guardan una referencia `ObjectId` a la actividad.

### Endpoints principales

- `GET /api/actividades`: lista las actividades almacenadas.
- `GET /api/actividades/:id`: consulta una actividad por su ObjectId.
- `POST /api/actividades`: registra una actividad.
- `GET /api/inscripciones`: lista las solicitudes Pendientes.
- `POST /api/inscripciones`: registra una solicitud vinculada a una actividad.

## Pruebas de funcionamiento

### Actividades

- Cargar las actividades existentes desde MongoDB.
- Filtrar actividades por área temática.
- Mostrar un mensaje cuando no existan resultados.
- Visualizar fecha, cupos y estado.
- Agregar actividades nuevas y guardarlas en MongoDB.

### Inscripción

- Validar que el nombre tenga al menos 3 caracteres.
- Validar el formato del correo mediante RegExp.
- Validar que el teléfono tenga exactamente 8 dígitos.
- Exigir la selección de una actividad válida.
- Validar que la motivación tenga al menos 20 caracteres.
- Exigir la confirmación de la información.
- Mostrar mensajes mediante SweetAlert2.
- Enviar los datos al backend para guardarlos en MongoDB y mostrar
  un mensaje de error si el backend o la base de datos no están disponibles.
- Mostrar nombre, actividad y estado de las 100 inscripciones más recientes.

Para que el guardado funcione, inicia el backend con una conexión
válida en `backend/.env` y abre el sitio desde ese servidor.

## Documentación

La documentación del proyecto se encuentra en docs/.

### Especificación de Requisitos de Software (ERS)

[Consultar ERS del Avance 1](https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4/blob/63f4800b8a72aba293f2d53696f639d44fb412b7/docs/requirements/ERS-ConectaVoluntariado-Equipo04-v1.0..docx)

La ERS se actualizará con las correcciones
solicitadas por el docente.

## Repositorio

https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4

```
