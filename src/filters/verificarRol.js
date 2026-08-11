function verificarRol(req, res, next) {

    try {

        if (!req.usuario) {

            return res.status(401).json({

                success: false,
                message: "Usuario no autenticado."

            });

        }

        if (req.usuario.rol !== "admin") {

            return res.status(403).json({

                success: false,
                message: "No tienes permisos para realizar esta acción."

            });

        }

        next();

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Ocurrió un error al verificar los permisos."

        });

    }

}

module.exports = verificarRol;