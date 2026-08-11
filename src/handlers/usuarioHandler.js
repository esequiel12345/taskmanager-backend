const bcrypt = require("bcrypt");

const Usuario = require("../entities/Usuario");

async function registrarUsuario(req, res) {

    try {

        const { nombre, correo, contrasena } = req.body;

        if (!nombre || !correo || !contrasena) {

            return res.status(400).json({

                success: false,
                message: "Todos los campos son obligatorios."

            });

        }

        const usuarioExistente = await Usuario.findOne({ correo });

        if (usuarioExistente) {

            return res.status(400).json({

                success: false,
                message: "El correo ya está registrado."

            });

        }

        const contrasenaEncriptada = await bcrypt.hash(contrasena, 10);

        const nuevoUsuario = new Usuario({

            nombre,
            correo,
            contrasena: contrasenaEncriptada,
            rol: "usuario"

        });

        await nuevoUsuario.save();

        return res.status(201).json({

            success: true,
            message: "Usuario registrado correctamente.",

            usuario: {

                id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                correo: nuevoUsuario.correo,
                rol: nuevoUsuario.rol

            }

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Ocurrió un error al registrar el usuario."

        });

    }

}

async function obtenerPerfil(req, res) {

    try {

        const usuario = await Usuario.findById(req.usuario.id)
            .select("-contrasena");

        if (!usuario) {

            return res.status(404).json({

                success: false,
                message: "Usuario no encontrado."

            });

        }

        return res.status(200).json({

            success: true,
            message: "Perfil obtenido correctamente.",
            usuario

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Ocurrió un error."

        });

    }

}

async function obtenerUsuarios(req, res) {

    try {

        const usuarios = await Usuario.find().select("-contrasena");

        return res.status(200).json({

            success: true,
            message: "Usuarios obtenidos correctamente.",
            usuarios

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "No se pudieron obtener los usuarios."

        });

    }

}

async function obtenerUsuario(req, res) {

    try {

        const usuario = await Usuario.findById(req.params.id)
            .select("-contrasena");

        if (!usuario) {

            return res.status(404).json({

                success: false,
                message: "Usuario no encontrado."

            });

        }

        return res.status(200).json({

            success: true,
            message: "Usuario obtenido correctamente.",
            usuario

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Ocurrió un error."

        });

    }

}

async function actualizarUsuario(req, res) {

    try {

        const datos = { ...req.body };

        delete datos.contrasena;

        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            datos,
            {
                returnDocument: "after",
                runValidators: true
            }
        ).select("-contrasena");

        if (!usuario) {

            return res.status(404).json({

                success: false,
                message: "Usuario no encontrado."

            });

        }

        return res.status(200).json({

            success: true,
            message: "Usuario actualizado correctamente.",
            usuario

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "No se pudo actualizar."

        });

    }

}

async function eliminarUsuario(req, res) {

    try {

        const usuario = await Usuario.findByIdAndDelete(req.params.id);

        if (!usuario) {

            return res.status(404).json({

            success: false,
            message: "Usuario no encontrado."

            });

        }

        return res.status(200).json({

            success: true,
            message: "Usuario eliminado correctamente."

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "No se pudo eliminar."

        });

    }

}

module.exports = {

    registrarUsuario,
    obtenerPerfil,
    obtenerUsuarios,
    obtenerUsuario,
    actualizarUsuario,
    eliminarUsuario

};