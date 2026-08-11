const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const autenticacionEndpoint = require("./endpoints/autenticacionEndpoint");
const usuarioEndpoint = require("./endpoints/usuarioEndpoint");
const tareaEndpoint = require("./endpoints/tareaEndpoint");

const app = express();

// ===============================
// MIDDLEWARES
// ===============================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// ===============================
// RUTA PRINCIPAL
// ===============================

app.get("/", (req, res) => {

    return res.status(200).json({

        success: true,
        message: "API TaskManager funcionando correctamente."

    });

});

// ===============================
// ENDPOINTS
// ===============================

app.use("/api", autenticacionEndpoint);
app.use("/api", usuarioEndpoint);
app.use("/api", tareaEndpoint);

// ===============================
// RUTA NO ENCONTRADA
// ===============================

app.use((req, res) => {

    return res.status(404).json({

        success: false,
        message: "Ruta no encontrada."

    });

});

module.exports = app;