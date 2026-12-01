
![Entrega Final](https://img.shields.io/badge/entrega-final-brightgreen?style=flat-square)

# ConectaVoluntariado CR

**Proyecto Integrador 1 · SOFT-11 · SCV1 · 2026-C3**

**Universidad CENFOTEC — Escuela de Ingeniería del Software**

**Docente:** José Pablo Monestel Gamboa

## Equipo 04

- Leidy Fajardo Sanchez — lfajardos@ucenfotec.ac.cr
- David Cordero Navarro — davidcnc22@gmail.com
- Mario Castro Chacon — mcastroch@ucenfotec.ac.cr

## Descripción del proyecto

ConectaVoluntariado CR es una plataforma web orientada a conectar personas interesadas en el voluntariado con actividades comunitarias en Costa Rica.

El proyecto permite consultar, filtrar y registrar actividades de voluntariado, así como registrar y consultar solicitudes de inscripción mediante una aplicación web integrada con una API REST y una base de datos MongoDB.

## Entrega final — Integración Frontend, Backend y MongoDB

La aplicación integra las tres páginas desarrolladas durante el Avance 2 con un servidor Express y una base de datos MongoDB.

### Funcionalidades implementadas

- Página de inicio con navegación.
- Visualización dinámica de actividades.
- Carga de datos mediante fetch() y response.json().
- Consulta de actividades desde MongoDB mediante una API REST.
- Consulta individual de actividades mediante ObjectId.
- Registro persistente de actividades e inscripciones.
- Referencia de cada inscripción a su actividad mediante Mongoose.
- Filtro de actividades por área temática.
- Mensaje cuando no existen coincidencias.
- Visualización de nombre, categoría, ubicación, fecha, cupos y estado.
- Formulario de registro de actividades.
- Formulario de inscripción.
- Selección dinámica de actividades disponibles.
- Listado de solicitudes de inscripción con estado Pendiente.
- Validaciones mediante JavaScript y expresiones regulares.
- Validaciones de datos en el backend.
- Mensajes de error y éxito utilizando SweetAlert2.
- Conversión de objetos JavaScript mediante JSON.stringify().
- Persistencia de datos después de recargar la página o reiniciar el servidor.
- Diseño adaptable a diferentes tamaños de pantalla.

## Tecnologías utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript
- JSON
- SweetAlert2
- Fetch API

### Backend

- Node.js
- Express
- Mongoose
- CORS
- Body-parser
- Dotenv
- Nodemon

### Base de datos

- MongoDB

### Herramientas de desarrollo

- Visual Studio Code
- Git y GitHub
- Postman

## Arquitectura del sistema

La aplicación utiliza una arquitectura organizada en capas que permite separar la interfaz de usuario, la lógica del servidor y el almacenamiento de datos.

```text
Usuario
   |
   v
Frontend (HTML, CSS y JavaScript)
   |
   | fetch() / HTTP / JSON
   v
API REST (Node.js y Express)
   |
   v
Rutas y validaciones del servidor
   |
   v
Modelos Mongoose
   |
   v
Base de datos MongoDB
```

El frontend realiza peticiones GET y POST mediante fetch().

Express recibe las solicitudes HTTP, procesa los datos enviados mediante req.body y ejecuta las validaciones correspondientes.

Mongoose permite definir los modelos, consultar los registros y almacenar la información en MongoDB.

Finalmente, el servidor devuelve una respuesta HTTP en formato JSON que permite actualizar la interfaz y mostrar mensajes mediante SweetAlert2.

## Estructura del proyecto

```text
Conecta-voluntariado-cr-equipo4/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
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
├── .gitignore
└── README.md
```

El archivo `frontend/data/actividades.json` se conserva como respaldo del Avance 2, pero las pantallas finales no lo utilizan como fuente de datos.

Las actividades visibles se obtienen desde MongoDB mediante la API REST.

## Requisitos previos

Antes de ejecutar el proyecto, se requiere:

- Node.js y npm instalados.
- Git instalado.
- Una instancia de MongoDB local o una cuenta de MongoDB Atlas.
- Una cadena de conexión válida a MongoDB.
- Un navegador web actualizado.
- Visual Studio Code o un editor de código equivalente.

Opcionalmente, se puede utilizar Postman o Thunder Client para realizar pruebas directas de la API.

Para comprobar la instalación de Node.js y npm:

```bash
node -v
npm -v
```

## Instalación y configuración

![Entrega Final](https://img.shields.io/badge/entrega-final-brightgreen?style=flat-square)

# ConectaVoluntariado CR

**Proyecto Integrador 1 · SOFT-11 · SCV1 · 2026-C3**

**Universidad CENFOTEC — Escuela de Ingeniería del Software**

**Docente:** José Pablo Monestel Gamboa

## Equipo 04

- Leidy Fajardo Sanchez — lfajardos@ucenfotec.ac.cr
- David Cordero Navarro — davidcnc22@gmail.com
- Mario Castro Chacon — mcastroch@ucenfotec.ac.cr

## Descripción del proyecto

ConectaVoluntariado CR es una plataforma web orientada a conectar personas interesadas en el voluntariado con actividades comunitarias en Costa Rica.

El proyecto permite consultar, filtrar y registrar actividades de voluntariado, así como registrar y consultar solicitudes de inscripción mediante una aplicación web integrada con una API REST y una base de datos MongoDB.

## Entrega final — Integración Frontend, Backend y MongoDB

La aplicación integra las tres páginas desarrolladas durante el Avance 2 con un servidor Express y una base de datos MongoDB.

### Funcionalidades implementadas

- Página de inicio con navegación.
- Visualización dinámica de actividades.
- Carga de datos mediante fetch() y response.json().
- Consulta de actividades desde MongoDB mediante una API REST.
- Consulta individual de actividades mediante ObjectId.
- Registro persistente de actividades e inscripciones.
- Referencia de cada inscripción a su actividad mediante Mongoose.
- Filtro de actividades por área temática.
- Mensaje cuando no existen coincidencias.
- Visualización de nombre, categoría, ubicación, fecha, cupos y estado.
- Formulario de registro de actividades.
- Formulario de inscripción.
- Selección dinámica de actividades disponibles.
- Listado de solicitudes de inscripción con estado Pendiente.
- Validaciones mediante JavaScript y expresiones regulares.
- Validaciones de datos en el backend.
- Mensajes de error y éxito utilizando SweetAlert2.
- Conversión de objetos JavaScript mediante JSON.stringify().
- Persistencia de datos después de recargar la página o reiniciar el servidor.
- Diseño adaptable a diferentes tamaños de pantalla.

## Tecnologías utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript
- JSON
- SweetAlert2
- Fetch API

### Backend

- Node.js
- Express
- Mongoose
- CORS
- Body-parser
- Dotenv
- Nodemon

### Base de datos

- MongoDB

### Herramientas de desarrollo

- Visual Studio Code
- Git y GitHub
- Postman

## Arquitectura del sistema

La aplicación utiliza una arquitectura organizada en capas que permite separar la interfaz de usuario, la lógica del servidor y el almacenamiento de datos.

```text
Usuario
   |
   v
Frontend (HTML, CSS y JavaScript)
   |
   | fetch() / HTTP / JSON
   v
API REST (Node.js y Express)
   |
   v
Rutas y validaciones del servidor
   |
   v
Modelos Mongoose
   |
   v
Base de datos MongoDB
```

El frontend realiza peticiones GET y POST mediante fetch().

Express recibe las solicitudes HTTP, procesa los datos enviados mediante req.body y ejecuta las validaciones correspondientes.

Mongoose permite definir los modelos, consultar los registros y almacenar la información en MongoDB.

Finalmente, el servidor devuelve una respuesta HTTP en formato JSON que permite actualizar la interfaz y mostrar mensajes mediante SweetAlert2.

## Estructura del proyecto

```text
Conecta-voluntariado-cr-equipo4/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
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
├── .gitignore
└── README.md
```

El archivo `frontend/data/actividades.json` se conserva como respaldo del Avance 2, pero las pantallas finales no lo utilizan como fuente de datos.

Las actividades visibles se obtienen desde MongoDB mediante la API REST.

## Requisitos previos

Antes de ejecutar el proyecto, se requiere:

- Node.js y npm instalados.
- Git instalado.
- Una instancia de MongoDB local o una cuenta de MongoDB Atlas.
- Una cadena de conexión válida a MongoDB.
- Un navegador web actualizado.
- Visual Studio Code o un editor de código equivalente.

Opcionalmente, se puede utilizar Postman o Thunder Client para realizar pruebas directas de la API.

Para comprobar la instalación de Node.js y npm:

```bash
node -v
npm -v
```

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd Conecta-voluntariado-cr-equipo4
```

### 3. Ingresar a la carpeta backend

```bash
cd backend
```

### 4. Instalar las dependencias

```bash
npm install
```

### 5. Configurar las variables de entorno

Crear un archivo llamado `.env` dentro de la carpeta `backend`, utilizando `.env.example` como referencia.

Agregar las siguientes variables:

```env
PORT=3000
MONGODB_URI=<cadena-de-conexion-de-MongoDB>
```

Sustituir el valor de MONGODB_URI por una cadena de conexión válida.

Si se utiliza MongoDB Atlas, verificar que el usuario de base de datos tenga los permisos necesarios y que el acceso de red esté configurado correctamente.

El archivo `.env` contiene información privada y no debe subirse al repositorio GitHub.

### 6. Iniciar el backend

Para ejecutar el servidor en modo desarrollo:

```bash
npm run dev
```

También se puede utilizar:

```bash
npm start
```

Si la conexión es exitosa, la terminal mostrará:

```text
Conectado a MongoDB
Servidor ejecutándose en http://localhost:3000
```

El servidor conecta con MongoDB antes de empezar a escuchar las solicitudes HTTP.

### 7. Acceder al frontend

Con el servidor ejecutándose, abrir las siguientes direcciones en el navegador:

| Página | Dirección |
|---|---|
| Inicio | http://localhost:3000/ |
| Actividades | http://localhost:3000/html/actividades.html |
| Inscripción | http://localhost:3000/html/inscripcion.html |

No se recomienda abrir los archivos HTML directamente mediante `file://` ni utilizar Live Server para realizar las pruebas de integración.

El frontend debe accederse desde el servidor Express.

Mantener la terminal abierta mientras se utiliza la aplicación.

## API REST

La API permite consultar y registrar actividades e inscripciones almacenadas en MongoDB.

### Endpoints principales

| Método | Endpoint | Descripción | Respuesta exitosa |
|---|---|---|---|
| GET | /api/actividades | Consultar todas las actividades | 200 OK |
| GET | /api/actividades/:id | Consultar una actividad por ObjectId | 200 OK |
| POST | /api/actividades | Registrar una actividad | 201 Created |
| GET | /api/inscripciones | Consultar las inscripciones | 200 OK |
| POST | /api/inscripciones | Registrar una inscripción | 201 Created |

### Manejo de respuestas HTTP

| Código | Significado |
|---|---|
| 200 | Consulta realizada correctamente |
| 201 | Registro creado correctamente |
| 400 | Datos incorrectos o incompletos |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

El frontend verifica las respuestas del servidor antes de mostrar una confirmación de éxito.

## Modelos de datos

### Modelo Actividad

Representa las actividades de voluntariado almacenadas en MongoDB.

| Campo | Descripción |
|---|---|
| nombre | Nombre de la actividad |
| categoria | Área temática |
| ubicacion | Lugar donde se realiza |
| fecha | Fecha de la actividad |
| cupos | Cantidad de espacios disponibles |
| descripcion | Información de la actividad |
| requisitos | Condiciones de participación |
| activa | Estado de disponibilidad |

Las actividades se almacenan en la colección `actividades`.

### Modelo Inscripcion

Representa las solicitudes de participación de los voluntarios.

La información almacenada incluye:

- Nombre del voluntario.
- Correo electrónico.
- Teléfono.
- Motivación.
- Referencia a la actividad seleccionada.
- Estado de la solicitud.
- Fecha de registro.

Las inscripciones se almacenan en la colección `inscripciones`.

Cada inscripción nueva mantiene una referencia ObjectId a la actividad correspondiente mediante Mongoose.

### Reglas de negocio

- Las inscripciones nuevas se registran con estado Pendiente.
- La actividad seleccionada debe existir.
- Registrar una solicitud pendiente no debe descontar automáticamente los cupos de la actividad.
- El listado público de inscripciones muestra nombre, actividad y estado, sin exponer correo electrónico ni teléfono.

## Datos de demostración

Para realizar la demostración, la base de datos debe contener al menos cinco actividades.

Se pueden registrar desde el formulario de actividades utilizando datos ficticios como los siguientes:

| Actividad | Categoría | Ubicación | Fecha | Cupos |
|---|---|---|---|---|
| Reforestación comunitaria | Ambiente | San José | 2026-12-15 | 20 |
| Clases de apoyo escolar | Educación | Alajuela | 2026-12-16 | 15 |
| Limpieza de playas | Ambiente | Puntarenas | 2026-12-17 | 25 |
| Taller de arte infantil | Cultura | Heredia | 2026-12-18 | 12 |
| Apoyo a refugios de animales | Bienestar Animal | Cartago | 2026-12-19 | 10 |

Completar también la descripción y los requisitos de participación cuando el formulario los solicite.

Los registros deben almacenarse en MongoDB y recuperarse mediante la API.

## Pruebas de funcionamiento

### Prueba 1 — Consulta de actividades

Abrir en el navegador o realizar una petición GET desde Postman:

```text
http://localhost:3000/api/actividades
```

Resultado esperado:

- Código HTTP 200 OK.
- Arreglo JSON con las actividades almacenadas en MongoDB.

### Prueba 2 — Consulta por ObjectId

Copiar el mongoId de una actividad obtenida en la consulta anterior.

Realizar una petición GET a:

```text
http://localhost:3000/api/actividades/<ObjectId>
```

Resultado esperado:

- Código HTTP 200 OK.
- Objeto JSON correspondiente a la actividad seleccionada.

### Prueba 3 — Registro de una actividad

Abrir Postman y configurar:

- Método: POST
- URL: http://localhost:3000/api/actividades
- Body: raw
- Formato: JSON

Ejemplo de solicitud:

```json
{
  "nombre": "Jornada de limpieza comunitaria",
  "categoria": "Ambiente",
  "ubicacion": "Jacó",
  "fecha": "2026-12-20",
  "cupos": 15,
  "descripcion": "Limpieza de espacios públicos de la comunidad.",
  "requisitos": "Ser mayor de edad y llevar ropa cómoda."
}
```

Resultado esperado:

- Código HTTP 201 Created.
- Registro almacenado en MongoDB.
- Actividad disponible al realizar una nueva consulta GET.

También se debe comprobar el registro mediante el formulario de la página web.

### Prueba 4 — Registro de inscripción

Acceder a:

```text
http://localhost:3000/html/inscripcion.html
```

Completar el formulario con datos ficticios:

- Nombre: Ana Voluntaria.
- Correo: ana@example.com.
- Teléfono: 88888888.
- Actividad: seleccionar una actividad existente.
- Motivación: Deseo contribuir al bienestar de mi comunidad.
- Confirmación: marcar la casilla correspondiente.

Resultado esperado:

- Mensaje de inscripción guardada mediante SweetAlert2.
- Registro almacenado en MongoDB.
- Inscripción visible en el listado con estado Pendiente.

### Prueba 5 — Validaciones del frontend

Comprobar las siguientes condiciones:

- Nombre con al menos tres caracteres.
- Correo electrónico válido mediante expresiones regulares.
- Teléfono de exactamente ocho dígitos.
- Selección de una actividad válida.
- Motivación con al menos veinte caracteres.
- Confirmación de la información.
- Campos obligatorios de actividades.
- Cupos enteros mayores que cero.

Ejemplos de datos incorrectos:

- Correo: anacorreo
- Teléfono: 12345

El sistema debe rechazar los datos inválidos y mostrar el mensaje de error correspondiente.

### Prueba 6 — Validaciones del backend

Desde Postman, realizar una petición POST a:

```text
http://localhost:3000/api/actividades
```

Enviar el siguiente JSON incorrecto:

```json
{
  "nombre": "",
  "categoria": "Ambiente",
  "ubicacion": "Jacó",
  "fecha": "2026-12-20",
  "cupos": -5
}
```

Resultado esperado:

```text
400 Bad Request
```

Esta prueba demuestra que el backend valida la información independientemente de las validaciones realizadas en el frontend.

### Prueba 7 — Persistencia de datos

1. Registrar una actividad desde la interfaz web.
2. Registrar una inscripción asociada a una actividad existente.
3. Comprobar que ambos registros aparecen en sus respectivos listados.
4. Recargar las páginas.
5. Detener el servidor mediante Ctrl + C.
6. Ejecutar nuevamente npm run dev.
7. Abrir las páginas de actividades e inscripción.
8. Verificar que los registros continúan disponibles.

Esta prueba permite demostrar que los datos se almacenan de forma persistente en MongoDB y no únicamente en arreglos temporales del servidor.

### Prueba 8 — Filtros de actividades

1. Acceder a la página de actividades.
2. Seleccionar una categoría.
3. Comprobar que únicamente aparecen las actividades correspondientes.
4. Restablecer el filtro para visualizar todas las actividades.
5. Verificar el mensaje correspondiente cuando no existan coincidencias.

## Seguridad y privacidad

- Las credenciales de MongoDB se almacenan en variables de entorno.
- El archivo `.env` no debe incluirse en GitHub.
- El archivo `.env.example` sirve como referencia de configuración sin credenciales reales.
- La carpeta `node_modules` debe excluirse del repositorio mediante `.gitignore`.
- Las pruebas deben realizarse exclusivamente con datos ficticios.
- El listado público de inscripciones no debe mostrar correos electrónicos ni teléfonos.
- El servidor debe validar los datos recibidos antes de almacenarlos.

## Alcance de la entrega final

La entrega se concentra en registrar y consultar actividades e inscripciones mediante la integración entre frontend, backend y MongoDB.

No forman parte del alcance mínimo:

- Autenticación y autorización de usuarios.
- Aprobación o rechazo de solicitudes.
- Edición y eliminación de registros.
- Gestión de asistencia.
- Acreditación de horas de voluntariado.
- Reseñas de actividades.
- Panel administrativo completo.

Estas funcionalidades podrán considerarse en futuras versiones del proyecto.

## Documentación

La documentación del proyecto se encuentra en la carpeta `docs/`.

### Especificación de Requisitos de Software (ERS)

Consultar la documentación de requisitos disponible en:

[Documentación del proyecto](https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4/tree/main/docs)

### Evidencia de la entrega final

El documento de evidencia del Avance 3 incluye:

- Arquitectura del sistema.
- Descripción de los endpoints.
- Modelos de datos.
- Trazabilidad con los requisitos funcionales del Avance 1.
- Capturas de las pruebas funcionales.
- Evidencia de persistencia.
- Validaciones del frontend y backend.

## Repositorio

[ConectaVoluntariado CR — Equipo 04](https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4)

La versión definitiva de la entrega será identificada mediante el tag `entrega-final`.

## Universidad CENFOTEC

Escuela de Ingeniería del Software

Proyecto Integrador 1 — Equipo 04

Período 2026-C3

### 1. Clonar el repositorio

```bash
git clone https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd Conecta-voluntariado-cr-equipo4
```

### 3. Ingresar a la carpeta backend

```bash
cd backend
```

### 4. Instalar las dependencias

```bash
npm install
```

### 5. Configurar las variables de entorno

Crear un archivo llamado `.env` dentro de la carpeta `backend`, utilizando `.env.example` como referencia.

Agregar las siguientes variables:

```env
PORT=3000
MONGODB_URI=<cadena-de-conexion-de-MongoDB>
```

Sustituir el valor de MONGODB_URI por una cadena de conexión válida.

Si se utiliza MongoDB Atlas, verificar que el usuario de base de datos tenga los permisos necesarios y que el acceso de red esté configurado correctamente.

El archivo `.env` contiene información privada y no debe subirse al repositorio GitHub.

### 6. Iniciar el backend

Para ejecutar el servidor en modo desarrollo:

```bash
npm run dev
```

También se puede utilizar:

```bash
npm start
```

Si la conexión es exitosa, la terminal mostrará:

```text
Conectado a MongoDB
Servidor ejecutándose en http://localhost:3000
```

El servidor conecta con MongoDB antes de empezar a escuchar las solicitudes HTTP.

### 7. Acceder al frontend

Con el servidor ejecutándose, abrir las siguientes direcciones en el navegador:

| Página | Dirección |
|---|---|
| Inicio | http://localhost:3000/ |
| Actividades | http://localhost:3000/html/actividades.html |
| Inscripción | http://localhost:3000/html/inscripcion.html |

No se recomienda abrir los archivos HTML directamente mediante `file://` ni utilizar Live Server para realizar las pruebas de integración.

El frontend debe accederse desde el servidor Express.

Mantener la terminal abierta mientras se utiliza la aplicación.

## API REST

La API permite consultar y registrar actividades e inscripciones almacenadas en MongoDB.

### Endpoints principales

| Método | Endpoint | Descripción | Respuesta exitosa |
|---|---|---|---|
| GET | /api/actividades | Consultar todas las actividades | 200 OK |
| GET | /api/actividades/:id | Consultar una actividad por ObjectId | 200 OK |
| POST | /api/actividades | Registrar una actividad | 201 Created |
| GET | /api/inscripciones | Consultar las inscripciones | 200 OK |
| POST | /api/inscripciones | Registrar una inscripción | 201 Created |

### Manejo de respuestas HTTP

| Código | Significado |
|---|---|
| 200 | Consulta realizada correctamente |
| 201 | Registro creado correctamente |
| 400 | Datos incorrectos o incompletos |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

El frontend verifica las respuestas del servidor antes de mostrar una confirmación de éxito.

## Modelos de datos

### Modelo Actividad

Representa las actividades de voluntariado almacenadas en MongoDB.

| Campo | Descripción |
|---|---|
| nombre | Nombre de la actividad |
| categoria | Área temática |
| ubicacion | Lugar donde se realiza |
| fecha | Fecha de la actividad |
| cupos | Cantidad de espacios disponibles |
| descripcion | Información de la actividad |
| requisitos | Condiciones de participación |
| activa | Estado de disponibilidad |

Las actividades se almacenan en la colección `actividades`.

### Modelo Inscripcion

Representa las solicitudes de participación de los voluntarios.

La información almacenada incluye:

- Nombre del voluntario.
- Correo electrónico.
- Teléfono.
- Motivación.
- Referencia a la actividad seleccionada.
- Estado de la solicitud.
- Fecha de registro.

Las inscripciones se almacenan en la colección `inscripciones`.

Cada inscripción nueva mantiene una referencia ObjectId a la actividad correspondiente mediante Mongoose.

### Reglas de negocio

- Las inscripciones nuevas se registran con estado Pendiente.
- La actividad seleccionada debe existir.
- Registrar una solicitud pendiente no debe descontar automáticamente los cupos de la actividad.
- El listado público de inscripciones muestra nombre, actividad y estado, sin exponer correo electrónico ni teléfono.

## Datos de demostración

Para realizar la demostración, la base de datos debe contener al menos cinco actividades.

Se pueden registrar desde el formulario de actividades utilizando datos ficticios como los siguientes:

| Actividad | Categoría | Ubicación | Fecha | Cupos |
|---|---|---|---|---|
| Reforestación comunitaria | Ambiente | San José | 2026-12-15 | 20 |
| Clases de apoyo escolar | Educación | Alajuela | 2026-12-16 | 15 |
| Limpieza de playas | Ambiente | Puntarenas | 2026-12-17 | 25 |
| Taller de arte infantil | Cultura | Heredia | 2026-12-18 | 12 |
| Apoyo a refugios de animales | Bienestar Animal | Cartago | 2026-12-19 | 10 |

Completar también la descripción y los requisitos de participación cuando el formulario los solicite.

Los registros deben almacenarse en MongoDB y recuperarse mediante la API.

## Pruebas de funcionamiento

### Prueba 1 — Consulta de actividades

Abrir en el navegador o realizar una petición GET desde Postman:

```text
http://localhost:3000/api/actividades
```

Resultado esperado:

- Código HTTP 200 OK.
- Arreglo JSON con las actividades almacenadas en MongoDB.

### Prueba 2 — Consulta por ObjectId

Copiar el mongoId de una actividad obtenida en la consulta anterior.

Realizar una petición GET a:

```text
http://localhost:3000/api/actividades/<ObjectId>
```

Resultado esperado:

- Código HTTP 200 OK.
- Objeto JSON correspondiente a la actividad seleccionada.

### Prueba 3 — Registro de una actividad

Abrir Postman y configurar:

- Método: POST
- URL: http://localhost:3000/api/actividades
- Body: raw
- Formato: JSON

Ejemplo de solicitud:

```json
{
  "nombre": "Jornada de limpieza comunitaria",
  "categoria": "Ambiente",
  "ubicacion": "Jacó",
  "fecha": "2026-12-20",
  "cupos": 15,
  "descripcion": "Limpieza de espacios públicos de la comunidad.",
  "requisitos": "Ser mayor de edad y llevar ropa cómoda."
}
```

Resultado esperado:

- Código HTTP 201 Created.
- Registro almacenado en MongoDB.
- Actividad disponible al realizar una nueva consulta GET.

También se debe comprobar el registro mediante el formulario de la página web.

### Prueba 4 — Registro de inscripción

Acceder a:

```text
http://localhost:3000/html/inscripcion.html
```

Completar el formulario con datos ficticios:

- Nombre: Ana Voluntaria.
- Correo: ana@example.com.
- Teléfono: 88888888.
- Actividad: seleccionar una actividad existente.
- Motivación: Deseo contribuir al bienestar de mi comunidad.
- Confirmación: marcar la casilla correspondiente.

Resultado esperado:

- Mensaje de inscripción guardada mediante SweetAlert2.
- Registro almacenado en MongoDB.
- Inscripción visible en el listado con estado Pendiente.

### Prueba 5 — Validaciones del frontend

Comprobar las siguientes condiciones:

- Nombre con al menos tres caracteres.
- Correo electrónico válido mediante expresiones regulares.
- Teléfono de exactamente ocho dígitos.
- Selección de una actividad válida.
- Motivación con al menos veinte caracteres.
- Confirmación de la información.
- Campos obligatorios de actividades.
- Cupos enteros mayores que cero.

Ejemplos de datos incorrectos:

- Correo: anacorreo
- Teléfono: 12345

El sistema debe rechazar los datos inválidos y mostrar el mensaje de error correspondiente.

### Prueba 6 — Validaciones del backend

Desde Postman, realizar una petición POST a:

```text
http://localhost:3000/api/actividades
```

Enviar el siguiente JSON incorrecto:

```json
{
  "nombre": "",
  "categoria": "Ambiente",
  "ubicacion": "Jacó",
  "fecha": "2026-12-20",
  "cupos": -5
}
```

Resultado esperado:

```text
400 Bad Request
```

Esta prueba demuestra que el backend valida la información independientemente de las validaciones realizadas en el frontend.

### Prueba 7 — Persistencia de datos

1. Registrar una actividad desde la interfaz web.
2. Registrar una inscripción asociada a una actividad existente.
3. Comprobar que ambos registros aparecen en sus respectivos listados.
4. Recargar las páginas.
5. Detener el servidor mediante Ctrl + C.
6. Ejecutar nuevamente npm run dev.
7. Abrir las páginas de actividades e inscripción.
8. Verificar que los registros continúan disponibles.

Esta prueba permite demostrar que los datos se almacenan de forma persistente en MongoDB y no únicamente en arreglos temporales del servidor.

### Prueba 8 — Filtros de actividades

1. Acceder a la página de actividades.
2. Seleccionar una categoría.
3. Comprobar que únicamente aparecen las actividades correspondientes.
4. Restablecer el filtro para visualizar todas las actividades.
5. Verificar el mensaje correspondiente cuando no existan coincidencias.

## Seguridad y privacidad

- Las credenciales de MongoDB se almacenan en variables de entorno.
- El archivo `.env` no debe incluirse en GitHub.
- El archivo `.env.example` sirve como referencia de configuración sin credenciales reales.
- La carpeta `node_modules` debe excluirse del repositorio mediante `.gitignore`.
- Las pruebas deben realizarse exclusivamente con datos ficticios.
- El listado público de inscripciones no debe mostrar correos electrónicos ni teléfonos.
- El servidor debe validar los datos recibidos antes de almacenarlos.

## Alcance de la entrega final

La entrega se concentra en registrar y consultar actividades e inscripciones mediante la integración entre frontend, backend y MongoDB.

No forman parte del alcance mínimo:

- Autenticación y autorización de usuarios.
- Aprobación o rechazo de solicitudes.
- Edición y eliminación de registros.
- Gestión de asistencia.
- Acreditación de horas de voluntariado.
- Reseñas de actividades.
- Panel administrativo completo.

Estas funcionalidades podrán considerarse en futuras versiones del proyecto.

## Documentación

La documentación del proyecto se encuentra en la carpeta `docs/`.

### Especificación de Requisitos de Software (ERS)

Consultar la documentación de requisitos disponible en:

[Documentación del proyecto](https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4/tree/main/docs)

### Evidencia de la entrega final

El documento de evidencia del Avance 3 incluye:

- Arquitectura del sistema.
- Descripción de los endpoints.
- Modelos de datos.
- Trazabilidad con los requisitos funcionales del Avance 1.
- Capturas de las pruebas funcionales.
- Evidencia de persistencia.
- Validaciones del frontend y backend.

## Repositorio

[ConectaVoluntariado CR — Equipo 04](https://github.com/lfajardos-crypto/Conecta-voluntariado-cr-equipo4)

La versión definitiva de la entrega será identificada mediante el tag `entrega-final`.

## Universidad CENFOTEC

Escuela de Ingeniería del Software

Proyecto Integrador 1 — Equipo 04

Período 2026-C3
