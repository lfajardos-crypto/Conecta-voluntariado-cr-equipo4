"use strict";

const express = require("express");
const mongoose = require("mongoose");
const Actividad = require("../models/Actividad");

const router = express.Router();

function nombreActividad(actividad) {
    return actividad.nombre || actividad.Nombre || "";
}

function categoriaActividad(actividad) {
    return actividad.categoria || actividad.areaTematica || actividad["Área Temática"] || "";
}

function ubicacionActividad(actividad) {
    return actividad.ubicacion || actividad.provinciaCanton || actividad["Provincia/Cantón"] || "";
}

function actividadParaRespuesta(actividad) {
    return {
        id: actividad.ID,
        mongoId: actividad._id,
        nombre: nombreActividad(actividad),
        categoria: categoriaActividad(actividad),
        ubicacion: ubicacionActividad(actividad),
        fecha: actividad.fecha || actividad.Fecha || "",
        cupos: actividad.cupos ?? actividad.Cupos ?? 0,
        descripcion: actividad.descripcion || actividad["Descripción"] || "",
        requisitos: actividad.requisitos || actividad.Requisitos || "",
        activa: actividad.activa !== undefined
            ? actividad.activa
            : (actividad.estado || actividad.Estado || "Activa") === "Activa"
    };
}

router.get("/", async (_request, response, next) => {
    try {
        const actividades = await Actividad.find().sort({ createdAt: -1 }).lean();
        response.status(200).json(actividades.map(actividadParaRespuesta));
    } catch (error) {
        next(error);
    }
});

router.get("/:id", async (request, response, next) => {
    try {
        const id = request.params.id;
        const actividad = /^\d{1,3}$/.test(id)
            ? await Actividad.findOne({ ID: Number(id) }).lean()
            : mongoose.isValidObjectId(id)
                ? await Actividad.findById(id).lean()
                : null;

        if (!actividad) {
            return response.status(404).json({ error: "La actividad no existe." });
        }

        response.status(200).json(actividadParaRespuesta(actividad));
    } catch (error) {
        next(error);
    }
});

router.post("/", async (request, response, next) => {
    try {
        const body = request.body;
        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return response.status(400).json({ error: "Los datos de la actividad no son válidos." });
        }

        const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
        const categoria = typeof body.categoria === "string"
            ? body.categoria.trim()
            : typeof body.areaTematica === "string"
                ? body.areaTematica.trim()
                : "";
        const ubicacion = typeof body.ubicacion === "string"
            ? body.ubicacion.trim()
            : typeof body.provinciaCanton === "string"
                ? body.provinciaCanton.trim()
                : "";
        const fecha = typeof body.fecha === "string" ? body.fecha.trim() : "";
        const cupos = Number(body.cupos);
        const descripcion = typeof body.descripcion === "string" ? body.descripcion.trim() : "";
        const requisitos = typeof body.requisitos === "string" ? body.requisitos.trim() : "";

        if (nombre.length < 3 || nombre.length > 120
            || !categoria || categoria.length > 80
            || !ubicacion || ubicacion.length > 120
            || descripcion.length > 1000
            || requisitos.length > 500) {
            return response.status(400).json({ error: "Completa correctamente todos los datos de la actividad." });
        }

        const fechaParseada = new Date(`${fecha}T00:00:00.000Z`);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)
            || Number.isNaN(fechaParseada.getTime())
            || fechaParseada.toISOString().slice(0, 10) !== fecha) {
            return response.status(400).json({ error: "La fecha de la actividad no es válida." });
        }

        if (!Number.isInteger(cupos) || cupos < 1 || cupos > 10000) {
            return response.status(400).json({ error: "Los cupos deben ser un número entero entre 1 y 10000." });
        }

        const ultimaActividad = await Actividad.findOne()
            .sort({ ID: -1 })
            .select("ID")
            .lean();
        const siguienteId = (ultimaActividad?.ID || 0) + 1;
        if (siguienteId > 999) {
            return response.status(409).json({
                error: "Se alcanzó el límite de 999 actividades y no se pueden asignar más identificadores."
            });
        }

        const actividad = await Actividad.create({
            ID: siguienteId,
            nombre,
            categoria,
            ubicacion,
            fecha,
            cupos,
            descripcion,
            requisitos,
            activa: true
        });

        response.status(201).json({
            mensaje: "La actividad se agregó correctamente.",
            actividad: actividadParaRespuesta(actividad)
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
