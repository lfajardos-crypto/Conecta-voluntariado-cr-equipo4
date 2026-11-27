"use strict";

const path = require("node:path");
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const projectRoot = path.join(__dirname, "..");
const port = Number(process.env.PORT || 3000);
const frontendRoot = path.join(projectRoot, "frontend");

const actividadesRoutes = require("./routes/actividadesRoutes");
const inscripcionesRoutes = require("./routes/inscripcionesRoutes");

app.use(express.json({ limit: "10kb" }));
app.use(cors({
    origin(origin, callback) {
        if (!origin) return callback(null, true);
        try {
            const hostname = new URL(origin).hostname;
            return callback(null, ["localhost", "127.0.0.1", "[::1]"].includes(hostname));
        } catch {
            return callback(null, false);
        }
    },
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use("/css", express.static(path.join(frontendRoot, "css")));
app.use("/data", express.static(path.join(frontendRoot, "data")));
app.use("/html", express.static(path.join(frontendRoot, "html")));
app.use("/js", express.static(path.join(frontendRoot, "js")));
app.use(express.static(frontendRoot));

app.use("/api/actividades", actividadesRoutes);
app.use("/api/inscripciones", inscripcionesRoutes);

app.get("/", (_request, response) => {
    response.sendFile(path.join(projectRoot, "frontend", "html", "index.html"));
});

app.use((error, _request, response, _next) => {
    console.error("Error al procesar la solicitud:", error);
    const status = error.code === 11000
        ? 409
        : error.status || (error.name === "ValidationError" ? 400 : 500);
    const message = status < 500
        ? status === 409
            ? "No se pudo completar el registro por un conflicto de datos."
            : "La solicitud no es válida."
        : "No se pudo procesar la solicitud. Intenta nuevamente más tarde.";
    response.status(status).json({ error: message });
});

async function startServer() {
    if (!process.env.MONGODB_URI) {
        throw new Error("Falta configurar MONGODB_URI en backend/.env");
    }
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error("PORT debe ser un número entre 1 y 65535");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Conectado a MongoDB");
    app.listen(port, () => {
        console.log(`Servidor ejecutándose en http://localhost:${port}`);
    });
}

startServer().catch(async (error) => {
    console.error("No se pudo iniciar el servidor:", error);
    await mongoose.disconnect();
    process.exitCode = 1;
});
