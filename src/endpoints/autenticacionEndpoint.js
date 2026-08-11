const express = require("express");

const router = express.Router();

const autenticacionHandler = require("../handlers/autenticacionHandler");

// ===============================
// AUTENTICACIÓN
// ===============================

// Iniciar sesión
router.post(
    "/usuarios/login",
    autenticacionHandler.iniciarSesion
);

module.exports = router;