// src/routes/authors.routes.js
const express = require('express');
const router = express.Router();
const {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
} = require('../controllers/authors.controller');

// Rutas CRUD
router.get('/api/authors', getAllAuthors);
router.get('/api/authors/:id', getAuthorById);
router.post('/api/authors', createAuthor);
router.put('/api/authors/:id', updateAuthor);
router.delete('/api/authors/:id', deleteAuthor);

module.exports = router;
