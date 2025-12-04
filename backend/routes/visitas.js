// Definimos los endpoints /visitas para crear y listar las visitas.
const express = require('express');
const router = express.Router();

// Importamos el modelo Visita para interactuar con la base de datos
const Visita = require('../models/Visita');

// POST /api/visitas
// Crea una nueva visita
router.post('/', async (req, res) => {
  try {
    // Extrae los campos enviados desde el frontend
    const { nombre, motivo } = req.body;

    // Validación del backend: campos requeridos
    if (!nombre || !motivo) {
      return res.status(400).json({
        mensaje: 'Los campos nombre y motivo son obligatorios'
      });
    }

    // Creamos una nueva instancia de Visita con los datos recibidos
    const nuevaVisita = new Visita({ nombre, motivo });

    // Guardamos la visita en la base de datos
    const visitaGuardada = await nuevaVisita.save();

    // Retorna la visita creada y un mensaje de éxito
    res.status(201).json({
      mensaje: 'Visita registrada correctamente',
      visita: visitaGuardada
    });
  } catch (error) {
    console.error('Error al crear visita:', error);
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
});

// GET /api/visitas
// Devolvemos todas las visitas almacenadas
router.get('/', async (req, res) => {
  try {
    // Buscamos todas las visitas en nuestra base de datos
    const visitas = await Visita.find().sort({ createdAt: -1 }); // Ordena de la actual a la más antigua

    // Retornamos al listado de visitas
    res.json(visitas);
  } catch (error) {
    console.error('Error al obtener visitas:', error);
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
});

// Exporta el router para usarlo en server.js
module.exports = router;
