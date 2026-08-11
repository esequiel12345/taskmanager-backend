const jwt = require("jsonwebtoken");

function verificarToken(req, res, next) {

    try {

        const authorization = req.headers.authorization;

        if (!authorization) {

            return res.status(401).json({

                success: false,
                message: "No se proporcionó un token."

            });

        }

        if (!authorization.startsWith("Bearer ")) {

            return res.status(401).json({

                success: false,
                message: "Formato de token inválido."

            });

        }

        const token = authorization.split(" ")[1];

        const datos = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = {

            id: datos.id,
            nombre: datos.nombre,
            correo: datos.correo,
            rol: datos.rol

        };

        next();

    } catch (error) {

        return res.status(401).json({

            success: false,
            message: "Token inválido o expirado."

        });

    }

}

module.exports = verificarToken;