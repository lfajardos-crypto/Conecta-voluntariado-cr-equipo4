"use strict";

const formulario = document.querySelector("#formulario-inscripcion");
const campoNombre = document.querySelector("#nombre");
const campoCorreo = document.querySelector("#correo");
const campoTelefono = document.querySelector("#telefono");
const selectorActividad = document.querySelector("#actividad");
const campoMotivacion = document.querySelector("#motivacion");
const checkboxConfirmacion = document.querySelector("#confirmacion");
const botonEnviar = document.querySelector("#enviar-inscripcion");
const mensajeInscripcion = document.querySelector("#mensaje-inscripcion");
const cuerpoTablaInscripciones = document.querySelector("#cuerpo-tabla-inscripciones");
const apiBaseUrl = window.location.port === "3000" ? "" : "http://localhost:3000";

let actividadesDisponibles = [];

function mostrarAlerta(icono, titulo, texto) {
    return Swal.fire({
        icon: icono,
        title: titulo,
        text: texto,
        background: "#f5faf6",
        color: "#23352c",
        confirmButtonColor: "#4f8d68"
    });
}

async function cargarInscripciones() {
    try {
        const respuesta = await fetch(`${apiBaseUrl}/api/inscripciones`);
        const inscripciones = await respuesta.json();
        if (!respuesta.ok) {
            throw new Error(inscripciones.error || "No se pudieron cargar las inscripciones.");
        }

        if (inscripciones.length === 0) {
            cuerpoTablaInscripciones.replaceChildren();
            return;
        }

        const filas = inscripciones.map((inscripcion) => {
            const fila = document.createElement("tr");
            [inscripcion.nombre, inscripcion.actividad, inscripcion.estado].forEach((valor) => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });
            return fila;
        });
        if (filas.length === 0) {
            const fila = document.createElement("tr");
            const celda = document.createElement("td");
            celda.colSpan = 3;
            celda.textContent = "Todavía no hay inscripciones registradas.";
            fila.appendChild(celda);
            cuerpoTablaInscripciones.replaceChildren(fila);
        } else {
            cuerpoTablaInscripciones.replaceChildren(...filas);
        }
    } catch (error) {
        console.error("No se pudieron cargar las inscripciones:", error);
        cuerpoTablaInscripciones.replaceChildren();
    }
}

async function cargarActividades() {
    try {
        const respuesta = await fetch(`${apiBaseUrl}/api/actividades`);

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar las actividades desde el servidor.");
        }

        const datos = await respuesta.json();
        if (!Array.isArray(datos) || datos.length === 0) {
            throw new Error("No hay actividades disponibles.");
        }
        if (datos.some((actividad) => !actividad.id || !actividad.mongoId || !actividad.nombre)) {
            throw new Error("El servidor devolvió actividades incompletas.");
        }

        actividadesDisponibles = datos.filter((actividad) =>
            actividad.activa && Number(actividad.cupos) > 0
);

        if (actividadesDisponibles.length === 0) {
         throw new Error("No hay actividades activas con cupos disponibles.");
}
        selectorActividad.replaceChildren(new Option("Selecciona una actividad", ""));
        actividadesDisponibles.forEach((actividad) => {
            selectorActividad.add(new Option(actividad.nombre, actividad.mongoId));
        });

        selectorActividad.disabled = false;
        botonEnviar.disabled = false;
    } catch (error) {
        console.error("No se pudieron cargar las actividades:", error);
        selectorActividad.replaceChildren(new Option("No se pudieron cargar las actividades", ""));
        mensajeInscripcion.textContent =
            "No fue posible cargar las actividades. Intenta nuevamente más tarde.";
        await mostrarAlerta(
            "error",
            "No se pudieron cargar las actividades",
            "Intenta nuevamente más tarde."
        );
    }
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim();
    const telefono = campoTelefono.value.trim();
    const actividadId = selectorActividad.value;
    const motivacion = campoMotivacion.value.trim();

    if (nombre.length < 3) {
        campoNombre.focus();
        await mostrarAlerta("warning", "Nombre inválido", "Ingresa al menos 3 caracteres en el nombre.");
        return;
    }

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoCorreo.test(correo)) {
        campoCorreo.focus();
        await mostrarAlerta("warning", "Correo inválido", "Ingresa un correo electrónico válido.");
        return;
    }

    if (!/^\d{8}$/.test(telefono)) {
        campoTelefono.focus();
        await mostrarAlerta("warning", "Teléfono inválido", "Ingresa exactamente 8 dígitos numéricos.");
        return;
    }

    const actividadSeleccionada = actividadesDisponibles.find(
        (actividad) => actividad.mongoId === actividadId
    );
    if (!actividadSeleccionada) {
        selectorActividad.focus();
        await mostrarAlerta("warning", "Selecciona una actividad", "Elige una actividad válida de la lista.");
        return;
    }

    if (motivacion.length < 20) {
        campoMotivacion.focus();
        await mostrarAlerta(
            "warning",
            "Motivación insuficiente",
            "Describe tu motivación con al menos 20 caracteres útiles."
        );
        return;
    }

    if (!checkboxConfirmacion.checked) {
        checkboxConfirmacion.focus();
        await mostrarAlerta(
            "warning",
            "Falta la confirmación",
            "Confirma que la información ingresada es correcta."
        );
        return;
    }

    const inscripcion = {
        nombre,
        correo,
        telefono,
        actividadId: actividadSeleccionada.mongoId,
        motivacion,
        informacionConfirmada: checkboxConfirmacion.checked
    };

    botonEnviar.disabled = true;
    mensajeInscripcion.textContent = "Guardando inscripción...";
    try {
        const respuesta = await fetch(`${apiBaseUrl}/api/inscripciones`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(inscripcion)
        });
        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || "No se pudo guardar la inscripción.");
        }

        mensajeInscripcion.textContent = resultado.mensaje;
        await mostrarAlerta("success", "Inscripción guardada", resultado.mensaje);
        formulario.reset();
        await cargarInscripciones();
    } catch (error) {
        console.error("No se pudo guardar la inscripción:", error);
        const mensaje = error instanceof TypeError
            ? "No se pudo conectar con el servidor. Verifica que el backend esté ejecutándose."
            : error.message;
        mensajeInscripcion.textContent = mensaje;
        await mostrarAlerta("error", "No se pudo guardar la inscripción", mensaje);
    } finally {
        botonEnviar.disabled = false;
    }
});

cargarActividades();
cargarInscripciones();