const mongoose = require("mongoose");

async function conectarBaseDatos() {

    try {

        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Conexión a MongoDB establecida correctamente.");

    } catch (error) {

        console.error("No fue posible conectar a MongoDB.");
        console.error(error);

    }

}

module.exports = conectarBaseDatos ;