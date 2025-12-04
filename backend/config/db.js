const mongoose = require('mongoose');

// Función que realiza la conexión a la base de datos
const connectDB = async () => {
  try {
    // Lee la cadena de conexión desde las variables de entorno (.env)
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado a MongoDB');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error.message);
    // Finaliza la app si no se puede conectar
    process.exit(1);
  }
};

// Exporta la función para usarla en otros archivos
module.exports = connectDB;
