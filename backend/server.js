// Punto de entrada del servidor Express.
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Cargamos las variables del entorno desde el archivo .env
dotenv.config();

// Importamos la función para conectar a la base de datos
const connectDB = require('./config/db');

// Importamos las rutas de visitas
const visitasRoutes = require('./routes/visitas');

// Creamos la aplicación Express
const app = express();

// Nos conectamos a MongoDB
connectDB();

// Un middleware para permitir solicitudes desde el frontend con CORS
app.use(cors());

// Un middleware para poder leer JSON en las peticiones
app.use(express.json());

// Un prefijo para las rutas de visitas: /api/visitas
app.use('/api/visitas', visitasRoutes);

// Los puertos donde escuchará el servidor (toma de .env o 3000 por defecto)
const PORT = process.env.PORT || 3000;

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
