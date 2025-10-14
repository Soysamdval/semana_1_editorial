// src/controllers/authors.controller.js
let authors = require('../data/authorsData');

// Listar todos los autores
const getAllAuthors = (req, res) => {
  res.status(200).json(authors);
};

// Obtener autor por ID
const getAuthorById = (req, res) => {
  const id = parseInt(req.params.id);
  const author = authors.find(a => a.id === id);

  if (!author) {
    return res.status(404).json({ message: 'Autor no encontrado' });
  }

  res.status(200).json(author);
};

// Crear nuevo autor
const createAuthor = (req, res) => {
  const { name, email, phone, publishedBooks } = req.body;

  if (!name || !email || !phone || !publishedBooks) {
    return res.status(400).json({ message: 'Todos los campos son requeridos' });
  }

  const newAuthor = {
    id: authors.length + 1,
    name,
    email,
    phone,
    publishedBooks
  };

  authors.push(newAuthor);
  res.status(201).json(newAuthor);
};

// Actualizar autor
const updateAuthor = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, phone, publishedBooks } = req.body;
  const index = authors.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Autor no encontrado' });
  }

  authors[index] = { id, name, email, phone, publishedBooks };
  res.status(200).json(authors[index]);
};

// Eliminar autor
const deleteAuthor = (req, res) => {
  const id = parseInt(req.params.id);
  const index = authors.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Autor no encontrado' });
  }

  authors.splice(index, 1);
  res.status(200).json({ message: 'Autor eliminado correctamente' });
};

module.exports = {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};
