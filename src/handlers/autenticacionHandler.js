const bcrypt = require("bcrypt");

const Usuario = require("../entities/Usuario");
const generarToken = require("../helpers/tokenHelper");

async function iniciarSesion(req, res) {

    try {

        const { correo, contrasena } = req.body;

        if (!correo || !contrasena) {

            return res.status(400).json({

                success: false,
                message: "Correo y contraseña son obligatorios."

            });

        }

        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {

            return res.status(404).json({

                success: false,
                message: "Usuario no encontrado."

            });

        }

        const coincide = await bcrypt.compare(
            contrasena,
            usuario.contrasena
        );

        if (!coincide) {

            return res.status(401).json({

                success: false,
                message: "Contraseña incorrecta."

            });

        }

        const token = generarToken(usuario);

        return res.status(200).json({

            success: true,
            message: "Inicio de sesión correcto.",

            token,

            usuario: {

                id: usuario._id,
                nombre: usuario.nombre,
                correo: usuario.correo,
                rol: usuario.rol

            }

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Ocurrió un error al iniciar sesión."

        });

    }

}

module.exports = {

    iniciarSesion

};