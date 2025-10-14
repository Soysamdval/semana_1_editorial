// src/controllers/manuscripts.controller.js
let manuscripts = require('../data/manuscriptsData');

// Listar todos los manuscritos
const getAllManuscripts = (req, res) => {
  res.status(200).json(manuscripts);
};

// Obtener un manuscrito por ID
const getManuscriptById = (req, res) => {
  const id = parseInt(req.params.id);
  const manuscript = manuscripts.find(m => m.id === id);

  if (!manuscript) {
    return res.status(404).json({ message: 'Manuscrito no encontrado' });
  }

  res.status(200).json(manuscript);
};

// Crear nuevo manuscrito
const createManuscript = (req, res) => {
  const { title, authorName, genre, wordCount } = req.body;

  if (!title || !authorName || !genre || !wordCount) {
    return res.status(400).json({ message: 'Todos los campos son requeridos' });
  }

  const newManuscript = {
    id: manuscripts.length + 1,
    title,
    authorName,
    genre,
    wordCount
  };

  manuscripts.push(newManuscript);
  res.status(201).json(newManuscript);
};

// Actualizar un manuscrito existente
const updateManuscript = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, authorName, genre, wordCount } = req.body;
  const index = manuscripts.findIndex(m => m.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Manuscrito no encontrado' });
  }

  manuscripts[index] = { id, title, authorName, genre, wordCount };
  res.status(200).json(manuscripts[index]);
};

// Eliminar un manuscrito
const deleteManuscript = (req, res) => {
  const id = parseInt(req.params.id);
  const index = manuscripts.findIndex(m => m.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Manuscrito no encontrado' });
  }

  manuscripts.splice(index, 1);
  res.status(200).json({ message: 'Manuscrito eliminado correctamente' });
};

module.exports = {
  getAllManuscripts,
  getManuscriptById,
  createManuscript,
  updateManuscript,
  deleteManuscript
};
