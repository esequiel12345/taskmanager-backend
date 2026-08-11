const mongoose = require("mongoose");

const usuarioEsquema = new mongoose.Schema({

    nombre: {
        type: String,
        required: true,
        trim: true
    },

    correo: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    contrasena: {
        type: String,
        required: true
    },

    rol: {
        type: String,
        enum: ["admin", "usuario"],
        default: "usuario"
    },

    fechaRegistro: {
        type: Date,
        default: Date.now
    }

}, {
    versionKey: false
});

module.exports = mongoose.model("Usuario", usuarioEsquema);