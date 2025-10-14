// src/controllers/publications.controller.js
let publications = require('../data/publicationsData');

// Listar todas las publicaciones
const getAllPublications = (req, res) => {
  res.status(200).json(publications);
};

// Obtener publicación por ID
const getPublicationById = (req, res) => {
  const id = parseInt(req.params.id);
  const publication = publications.find(p => p.id === id);

  if (!publication) {
    return res.status(404).json({ message: 'Publicación no encontrada' });
  }

  res.status(200).json(publication);
};

// Crear nueva publicación
const createPublication = (req, res) => {
  const { manuscriptId, publishDate, isbn, copies } = req.body;

  if (!manuscriptId || !publishDate || !isbn || !copies) {
    return res.status(400).json({ message: 'Todos los campos son requeridos' });
  }

  const newPublication = {
    id: publications.length + 1,
    manuscriptId,
    publishDate,
    isbn,
    copies
  };

  publications.push(newPublication);
  res.status(201).json(newPublication);
};

// Actualizar publicación
const updatePublication = (req, res) => {
  const id = parseInt(req.params.id);
  const { manuscriptId, publishDate, isbn, copies } = req.body;
  const index = publications.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Publicación no encontrada' });
  }

  publications[index] = { id, manuscriptId, publishDate, isbn, copies };
  res.status(200).json(publications[index]);
};

// Eliminar publicación
const deletePublication = (req, res) => {
  const id = parseInt(req.params.id);
  const index = publications.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Publicación no encontrada' });
  }

  publications.splice(index, 1);
  res.status(200).json({ message: 'Publicación eliminada correctamente' });
};

module.exports = {
  getAllPublications,
  getPublicationById,
  createPublication,
  updatePublication,
  deletePublication
};
