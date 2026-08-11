const express = require("express");

const router = express.Router();

const tareaHandler = require("../handlers/tareaHandler");

const verificarToken = require("../filters/verificarToken");

// =====================================
// TAREAS
// =====================================

// Crear tarea
router.post(
    "/tareas",
    verificarToken,
    tareaHandler.crearTarea
);

// Obtener todas las tareas
router.get(
    "/tareas",
    verificarToken,
    tareaHandler.obtenerTareas
);

// Obtener una tarea por ID
router.get(
    "/tareas/:id",
    verificarToken,
    tareaHandler.obtenerTarea
);

// Actualizar una tarea
router.put(
    "/tareas/:id",
    verificarToken,
    tareaHandler.actualizarTarea
);

// Eliminar una tarea
router.delete(
    "/tareas/:id",
    verificarToken,
    tareaHandler.eliminarTarea
);

module.exports = router;