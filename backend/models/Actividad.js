const mongoose = require("mongoose");

const actividadSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true, minlength: 3, maxlength: 120 },
    categoria: { type: String, trim: true, maxlength: 80, default: "" },
    ubicacion: { type: String, trim: true, maxlength: 120, default: "" },
    fecha: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    cupos: { type: Number, required: true, min: 1, max: 10000, validate: Number.isInteger },
    descripcion: { type: String, trim: true, maxlength: 1000, default: "" },
    requisitos: { type: String, trim: true, maxlength: 500, default: "" },
    activa: { type: Boolean, default: true },

    // Compatibilidad temporal con registros creados en el Avance 2.
    ID: { type: Number, required: true, unique: true, min: 1, max: 999, validate: Number.isInteger },
    areaTematica: { type: String, trim: true, maxlength: 80 },
    provinciaCanton: { type: String, trim: true, maxlength: 120 },
    estado: { type: String, enum: ["Activa", "Inactiva"] }
}, { timestamps: true, collection: "actividades" });

module.exports = mongoose.model("Actividad", actividadSchema);
