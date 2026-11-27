"use strict";

const express = require("express");
const mongoose = require("mongoose");
const Inscripcion = require("../models/Inscripcion");
const Actividad = require("../models/Actividad");

const router = express.Router();

router.get("/", async (_request, response, next) => {
    try {
        const inscripciones = await Inscripcion.find()
            .select("nombre actividad actividadNombre estado createdAt")
            .sort({ createdAt: -1 })
            .limit(100)
            .lean();

        response.status(200).json(inscripciones.map((inscripcion) => ({
            nombre: inscripcion.nombre,
            actividad: inscripcion.actividadNombre
                || (typeof inscripcion.actividad === "string" ? inscripcion.actividad : ""),
            estado: inscripcion.estado || "Pendiente"
        })));
    } catch (error) {
        next(error);
    }
});

router.post("/", async (request, response, next) => {
    try {
        const body = request.body;
        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return response.status(400).json({ error: "Los datos de inscripción no son válidos." });
        }

        const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
        const correo = typeof body.correo === "string" ? body.correo.trim() : "";
        const telefono = typeof body.telefono === "string" ? body.telefono.trim() : "";
        const motivacion = typeof body.motivacion === "string" ? body.motivacion.trim() : "";
        const actividadId = body.actividadId || body.actividad;

        if (nombre.length < 3 || nombre.length > 120) {
            return response.status(400).json({ error: "El nombre debe tener entre 3 y 120 caracteres." });
        }
        if (correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            return response.status(400).json({ error: "Ingresa un correo electrónico válido." });
        }
        if (!/^\d{8}$/.test(telefono)) {
            return response.status(400).json({ error: "El teléfono debe tener exactamente 8 dígitos." });
        }
        if (motivacion.length < 20 || motivacion.length > 2000) {
            return response.status(400).json({ error: "La motivación debe tener entre 20 y 2000 caracteres." });
        }
        if (body.informacionConfirmada !== true) {
            return response.status(400).json({ error: "Debes confirmar que la información es correcta." });
        }
        if (!mongoose.isValidObjectId(actividadId)) {
            return response.status(400).json({ error: "La actividad seleccionada no es válida." });
        }

        const actividad = await Actividad.findOne({
            _id: actividadId,
            $or: [
                { activa: true },
                { activa: { $exists: false }, $or: [{ estado: "Activa" }, { Estado: "Activa" }] }
            ]
        }).lean();

        if (!actividad) {
            return response.status(404).json({ error: "La actividad seleccionada no existe o no está disponible." });
        }

        const cupos = actividad.cupos ?? actividad.Cupos;
        if (!Number.isInteger(cupos) || cupos < 1) {
            return response.status(400).json({ error: "La actividad seleccionada no tiene cupos disponibles." });
        }

        const inscripcion = await Inscripcion.create({
            nombre,
            correo,
            telefono,
            actividad: actividad._id,
            actividadNombre: actividad.nombre || actividad.Nombre,
            motivacion,
            informacionConfirmada: true,
            estado: "Pendiente"
        });

        response.status(201).json({
            mensaje: "La inscripción se guardó correctamente.",
            inscripcion: {
                id: inscripcion._id,
                nombre: inscripcion.nombre,
                actividad: inscripcion.actividadNombre,
                estado: inscripcion.estado
            }
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
