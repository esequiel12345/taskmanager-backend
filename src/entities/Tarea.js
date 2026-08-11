const mongoose = require("mongoose");

const tareaEsquema = new mongoose.Schema({

    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario"
    },

    titulo: {
        type: String,
        required: true,
        trim: true
    },

    descripcion: {
        type: String,
        required: true,
        trim: true
    },

    estado: {
        type: String,
        enum: [
            "pendiente",
            "en_progreso",
            "completada",
            "cancelada"
        ],
        default: "pendiente"
    },

    prioridad: {
        type: String,
        enum: [
            "baja",
            "media",
            "alta",
            "urgente"
        ],
        default: "media"
    },

    fecha: {
        type: String,
        trim: true,
        default: ""
    },

    hora: {
        type: String,
        trim: true,
        default: ""
    },

    recordatorio: {
        type: Boolean,
        default: false
    }

}, {

    versionKey: false

});

module.exports = mongoose.model("Tarea", tareaEsquema);