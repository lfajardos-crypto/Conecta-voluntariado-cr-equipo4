"use strict";

const cuerpoTablaActividades = document.getElementById("cuerpo-tabla-actividades");
const filtroAreaTematica = document.getElementById("filtro-area-tematica");
const formularioActividad = document.getElementById("formulario-actividad");
const botonGuardarActividad = document.getElementById("guardar-actividad");
const mensajeActividad = document.getElementById("mensaje-actividad");
const mensajeFiltro = document.getElementById("mensaje-filtro");
const apiBaseUrl = window.location.port === "3000" ? "" : "http://localhost:3000";

let actividades = [];

async function cargarActividades() {
    try {
        const respuesta = await fetch(`${apiBaseUrl}/api/actividades`);

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar las actividades.");
        }

        actividades = await respuesta.json();

        const categoriasActuales = actividades
            .map((actividad) => actividad.categoria?.trim())
            .filter(Boolean);
        const areasTematicas = [...new Set(["Salud", ...categoriasActuales])].sort();

        filtroAreaTematica.replaceChildren(new Option("Todas las áreas", ""));
        areasTematicas.forEach((area) => {
            const opcion = document.createElement("option");
            opcion.value = area;
            opcion.textContent = area;
            filtroAreaTematica.appendChild(opcion);
        });

        mostrarActividades();

    } catch (error) {
        console.error("Error al cargar actividades:", error);
        mostrarMensajeTabla(cuerpoTablaActividades, 9, "No se pudieron cargar las actividades.");
    }
}

function mostrarMensajeTabla(cuerpo, columnas, mensaje) {
    const fila = document.createElement("tr");
    fila.className = "fila-mensaje";
    const celda = document.createElement("td");
    celda.colSpan = columnas;
    celda.textContent = mensaje;
    fila.appendChild(celda);
    cuerpo.replaceChildren(fila);
}

function mostrarActividades() {
    const areaSeleccionada = filtroAreaTematica.value;
    const actividadesFiltradas = actividades.filter((actividad) =>
        !areaSeleccionada
        || actividad.categoria?.trim().toLocaleLowerCase("es")
            === areaSeleccionada.trim().toLocaleLowerCase("es")
    );

    cuerpoTablaActividades.replaceChildren();
    mensajeFiltro.textContent = "";

    if (actividadesFiltradas.length === 0) {
        const mensaje = areaSeleccionada
            ? `No se encontraron resultados para la categoría "${areaSeleccionada}".`
            : "No se encontraron actividades registradas.";
        mensajeFiltro.textContent = mensaje;
        mostrarMensajeTabla(
            cuerpoTablaActividades,
            9,
            mensaje
        );
        return;
    }

    actividadesFiltradas.forEach((actividad) => {
        const fila = document.createElement("tr");
        const valores = [
            ["ID", String(actividad.id).padStart(3, "0")],
            ["Nombre de la actividad", actividad.nombre],
            ["Descripción", actividad.descripcion],
            ["Área temática", actividad.categoria],
            ["Provincia/Cantón", actividad.ubicacion],
            ["Requisitos", actividad.requisitos],
            ["Fecha", actividad.fecha],
            ["Cupos", actividad.cupos],
            ["Estado", actividad.activa ? "Activa" : "Inactiva"]
        ];

        valores.forEach(([etiqueta, valor]) => {
            const celda = document.createElement("td");
            celda.dataset.label = etiqueta;
            celda.textContent = valor;
            fila.appendChild(celda);
        });

        cuerpoTablaActividades.appendChild(fila);
    });
}

formularioActividad.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const datos = Object.fromEntries(new FormData(formularioActividad));
    datos.cupos = Number(datos.cupos);
    datos.descripcion = datos.descripcion?.trim() || "";
    datos.requisitos = datos.requisitos?.trim() || "";

    if (!datos.nombre?.trim() || datos.nombre.trim().length < 3) {
        await Swal.fire("Datos incompletos", "El nombre debe tener al menos 3 caracteres.", "warning");
        return;
    }
    if (!datos.categoria?.trim()) {
        await Swal.fire("Datos incompletos", "Ingresa una categoría.", "warning");
        return;
    }
    if (!datos.ubicacion?.trim()) {
        await Swal.fire("Datos incompletos", "Ingresa una ubicación.", "warning");
        return;
    }
    if (!datos.fecha) {
        await Swal.fire("Datos incompletos", "Selecciona una fecha.", "warning");
        return;
    }
    if (!Number.isInteger(datos.cupos) || datos.cupos < 1) {
        await Swal.fire("Datos inválidos", "Los cupos deben ser un número entero mayor que cero.", "warning");
        return;
    }

    botonGuardarActividad.disabled = true;
    mensajeActividad.textContent = "Guardando actividad...";

    try {
        const respuesta = await fetch(`${apiBaseUrl}/api/actividades`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        const contenido = await respuesta.text();
        let resultado;
        try {
            resultado = JSON.parse(contenido);
        } catch {
            if (!respuesta.ok) {
                throw new Error(`El servidor respondió con el error ${respuesta.status}.`);
            }
            throw new Error(
                "El servidor no confirmó el resultado. Reinicia el backend e intenta nuevamente."
            );
        }
        if (!respuesta.ok) {
            if (respuesta.status === 405) {
                throw new Error(
                    "El formulario se abrió desde Live Server u otro servidor. Abre http://localhost:3000/html/actividades.html para guardar actividades."
                );
            }
            if (respuesta.status === 404) {
                throw new Error(
                    "El backend no tiene la ruta para guardar actividades. Detén el servidor y vuelve a iniciarlo desde la carpeta backend."
                );
            }
            throw new Error(resultado.error || "No se pudo guardar la actividad.");
        }

        mensajeActividad.textContent = resultado.mensaje;
        await Swal.fire("Actividad registrada", resultado.mensaje, "success");
        formularioActividad.reset();
        await cargarActividades();
    } catch (error) {
        console.error("Error al guardar actividad:", error);
        mensajeActividad.textContent = error instanceof TypeError
            ? "No se pudo conectar con el servidor."
            : error.message;
        await Swal.fire("No se pudo guardar", mensajeActividad.textContent, "error");
    } finally {
        botonGuardarActividad.disabled = false;
    }
});

filtroAreaTematica.addEventListener("change", mostrarActividades);
cargarActividades();
