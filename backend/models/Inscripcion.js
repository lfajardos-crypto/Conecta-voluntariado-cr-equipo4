const mongoose = require("mongoose");

const inscripcionSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true, minlength: 3, maxlength: 120 },
    correo: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 254,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    telefono: { type: String, required: true, match: /^\d{8}$/ },
    actividad: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Actividad",
        required: true
    },
    actividadNombre: { type: String, trim: true, required: true, maxlength: 120 },
    motivacion: { type: String, required: true, trim: true, minlength: 20, maxlength: 2000 },
    informacionConfirmada: {
        type: Boolean,
        required: true,
        validate: {
            validator: (valor) => valor === true,
            message: "La información debe estar confirmada"
        }
    },
    estado: { type: String, enum: ["Pendiente"], default: "Pendiente" },

    // Campos legados de inscripciones anteriores.
    actividadId: { type: mongoose.Schema.Types.Mixed }
}, { timestamps: true, collection: "inscripciones" });

module.exports = mongoose.model("Inscripcion", inscripcionSchema);
