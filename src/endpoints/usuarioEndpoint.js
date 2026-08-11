const express = require("express");

const router = express.Router();

const usuarioHandler = require("../handlers/usuarioHandler");

const verificarToken = require("../filters/verificarToken");
const verificarRol = require("../filters/verificarRol");

// =====================================
// USUARIOS
// =====================================

// Registrar usuario
router.post(
    "/usuarios/registrar",
    usuarioHandler.registrarUsuario
);

// Obtener perfil del usuario autenticado
router.get(
    "/usuarios/perfil",
    verificarToken,
    usuarioHandler.obtenerPerfil
);

// Obtener todos los usuarios (solo administrador)
router.get(
    "/usuarios",
    verificarToken,
    verificarRol,
    usuarioHandler.obtenerUsuarios
);

// Obtener usuario por ID (solo administrador)
router.get(
    "/usuarios/:id",
    verificarToken,
    verificarRol,
    usuarioHandler.obtenerUsuario
);

// Actualizar usuario (solo administrador)
router.put(
    "/usuarios/:id",
    verificarToken,
    verificarRol,
    usuarioHandler.actualizarUsuario
);

// Eliminar usuario (solo administrador)
router.delete(
    "/usuarios/:id",
    verificarToken,
    verificarRol,
    usuarioHandler.eliminarUsuario
);

module.exports = router;