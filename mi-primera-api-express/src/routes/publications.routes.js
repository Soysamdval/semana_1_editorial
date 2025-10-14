// src/routes/publications.routes.js
const express = require('express');
const router = express.Router();
const {
  getAllPublications,
  getPublicationById,
  createPublication,
  updatePublication,
  deletePublication
} = require('../controllers/publications.controller');

// Rutas CRUD
router.get('/api/publications', getAllPublications);
router.get('/api/publications/:id', getPublicationById);
router.post('/api/publications', createPublication);
router.put('/api/publications/:id', updatePublication);
router.delete('/api/publications/:id', deletePublication);

module.exports = router;
