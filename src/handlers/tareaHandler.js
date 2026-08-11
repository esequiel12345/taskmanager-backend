const Tarea = require("../entities/tarea");

// ===============================
// MAPEOS DE ESTADO Y PRIORIDAD
// ===============================

// Mapeo de estados internos (BD) a display (frontend)
const estadosDisplay = {
    "pendiente": "Pendiente",
    "en_progreso": "En progreso",
    "completada": "Completada",
    "cancelada": "Cancelada"
};

// Mapeo de prioridades internas (BD) a display (frontend)
const prioridadesDisplay = {
    "baja": "Baja",
    "media": "Media",
    "alta": "Alta",
    "urgente": "Urgente"
};

// Mapeo de display (frontend) a internos (BD)
const estadosInternos = {
    "Pendiente": "pendiente",
    "En progreso": "en_progreso",
    "Completada": "completada",
    "Cancelada": "cancelada"
};

const prioridadesInternas = {
    "Baja": "baja",
    "Media": "media",
    "Alta": "alta",
    "Urgente": "urgente"
};

// ===============================
// FUNCIONES AUXILIARES
// ===============================

// Convierte una tarea de Mongoose al formato que espera el frontend
function tareaParaRespuesta(tarea) {

    const t = tarea.toObject();

    t.estado = estadosDisplay[t.estado] || t.estado;
    t.prioridad = prioridadesDisplay[t.prioridad] || t.prioridad;

    return t;

}

// Convierte una fecha "d/M/yyyy" a un objeto Date para ordenar
function parsearFecha(fechaStr) {

    if (!fechaStr) return new Date(0);

    const partes = fechaStr.split("/");

    if (partes.length !== 3) return new Date(0);

    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10) - 1;
    const anio = parseInt(partes[2], 10);

    return new Date(anio, mes, dia);

}

// ===============================
// HANDLERS
// ===============================

async function crearTarea(req, res) {

    try {

        let {

            titulo,
            descripcion,
            estado,
            prioridad,
            fecha,
            hora,
            recordatorio

        } = req.body;

        if (!titulo || !descripcion) {

            return res.status(400).json({

                success: false,
                message: "El título y la descripción son obligatorios."

            });

        }

        // Compatibilidad con Android: convertir display a interno
        if (estado) {

            estado = estadosInternos[estado] || estado.toLowerCase();

        }

        if (prioridad) {

            prioridad = prioridadesInternas[prioridad] || prioridad.toLowerCase();

        }

        const nuevaTarea = new Tarea({

            usuario: req.usuario.id,
            titulo,
            descripcion,
            estado: estado || "pendiente",
            prioridad: prioridad || "media",
            fecha: fecha || "",
            hora: hora || "",
            recordatorio: recordatorio === true

        });

        await nuevaTarea.save();

        return res.status(201).json({

            success: true,
            message: "Tarea creada correctamente.",
            tarea: tareaParaRespuesta(nuevaTarea)

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Ocurrió un error al crear la tarea."

        });

    }

}

async function obtenerTareas(req, res) {

    try {

        // Solo devolver las tareas del usuario autenticado
        const tareas = await Tarea.find({ usuario: req.usuario.id });

        // Ordenar por fecha de forma correcta (d/M/yyyy)
        tareas.sort((a, b) => {

            const fechaA = parsearFecha(a.fecha);
            const fechaB = parsearFecha(b.fecha);

            return fechaB - fechaA;

        });

        return res.status(200).json({

            success: true,
            message: "Tareas obtenidas correctamente.",
            tareas: tareas.map(tareaParaRespuesta)

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "No se pudieron obtener las tareas."

        });

    }

}

async function obtenerTarea(req, res) {

    try {

        const tarea = await Tarea.findOne({
            _id: req.params.id,
            usuario: req.usuario.id
        });

        if (!tarea) {

            return res.status(404).json({

                success: false,
                message: "Tarea no encontrada."

            });

        }

        return res.status(200).json({

            success: true,
            message: "Tarea obtenida correctamente.",
            tarea: tareaParaRespuesta(tarea)

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Ocurrió un error."

        });

    }

}

async function actualizarTarea(req, res) {

    try {

        const datos = { ...req.body };

        // Eliminar campos que no deben actualizarse
        delete datos._id;
        delete datos.id;
        delete datos.success;
        delete datos.message;

        // Compatibilidad con Android: convertir display a interno
        if (datos.estado) {

            datos.estado = estadosInternos[datos.estado] || datos.estado.toLowerCase();

        }

        if (datos.prioridad) {

            datos.prioridad = prioridadesInternas[datos.prioridad] || datos.prioridad.toLowerCase();

        }

        // Asegurar que recordatorio sea boolean
        if (datos.recordatorio !== undefined) {

            datos.recordatorio = datos.recordatorio === true || datos.recordatorio === "true";

        }

        const tarea = await Tarea.findOneAndUpdate(

            {
                _id: req.params.id,
                usuario: req.usuario.id
            },
            datos,
            {

                returnDocument: "after",
                runValidators: true

            }

        );

        if (!tarea) {

            return res.status(404).json({

                success: false,
                message: "Tarea no encontrada."

            });

        }

        return res.status(200).json({

            success: true,
            message: "Tarea actualizada correctamente.",
            tarea: tareaParaRespuesta(tarea)

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "No se pudo actualizar la tarea."

        });

    }

}

async function eliminarTarea(req, res) {

    try {

        const tarea = await Tarea.findOneAndDelete({
            _id: req.params.id,
            usuario: req.usuario.id
        });

        if (!tarea) {

            return res.status(404).json({

                success: false,
                message: "Tarea no encontrada."

            });

        }

        return res.status(200).json({

            success: true,
            message: "Tarea eliminada correctamente."

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "No se pudo eliminar la tarea."

        });

    }

}

module.exports = {

    crearTarea,
    obtenerTareas,
    obtenerTarea,
    actualizarTarea,
    eliminarTarea

};