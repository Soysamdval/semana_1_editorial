// src/routes/manuscripts.routes.js
const express = require('express');
const router = express.Router();
const {
  getAllManuscripts,
  getManuscriptById,
  createManuscript,
  updateManuscript,
  deleteManuscript
} = require('../controllers/manuscripts.controller');

// Rutas CRUD
router.get('/api/manuscripts', getAllManuscripts);
router.get('/api/manuscripts/:id', getManuscriptById);
router.post('/api/manuscripts', createManuscript);
router.put('/api/manuscripts/:id', updateManuscript);
router.delete('/api/manuscripts/:id', deleteManuscript);

module.exports = router;
