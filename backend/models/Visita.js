// Definimos la estructura de los documentos "Visita" en MongoDB.
const mongoose = require('mongoose');

// Se define la estructura de la colección "visitas"
const VisitaSchema = new mongoose.Schema(
  {
    nombre: {
      type: String, // Tipo de dato String
      required: true, // Campo obligatorio (validación en backend)
      trim: true // Elimina espacios en blanco al inicio y final
    },
    motivo: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true // Agrega campos createdAt y updatedAt automáticamente
  }
);

// creamos el modelo a partir de la estructura definida
const Visita = mongoose.model('Visita', VisitaSchema);

// Exportamos el modelo para usarlo en las rutas
module.exports = Visita;
