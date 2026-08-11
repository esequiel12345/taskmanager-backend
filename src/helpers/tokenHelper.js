const jwt = require("jsonwebtoken");

function generarToken(usuario) {

    return jwt.sign(

        {

            id: usuario._id,
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol

        },

        process.env.JWT_SECRET,

        {

            expiresIn: "24h"

        }

    );

}

module.exports = generarToken;