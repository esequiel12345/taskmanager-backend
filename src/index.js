require("dotenv").config();

const app = require("./app");
const conectarBaseDatos = require("./database/database");

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {

    try {

        await conectarBaseDatos();

        app.listen(PORT, () => {

            console.log("=======================================");
            console.log("Servidor iniciado correctamente");
            console.log(`http://localhost:${PORT}`);
            console.log("=======================================");

        });

    } catch (error) {

        console.error("No fue posible iniciar el servidor.");
        console.error(error);

    }

}

iniciarServidor();