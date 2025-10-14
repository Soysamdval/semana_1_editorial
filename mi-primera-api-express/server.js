// server.js
const express = require('express');
const app = express();
const port = 3000;

// Middleware para leer JSON
app.use(express.json());

// Importar las rutas
const manuscriptsRoutes = require('./src/routes/manuscripts.routes');
const authorsRoutes = require('./src/routes/authors.routes');
const publicationsRoutes = require('./src/routes/publications.routes');

// Usar las rutas
app.use(manuscriptsRoutes);
app.use(authorsRoutes);
app.use(publicationsRoutes);

// Ruta base
app.get('/', (req, res) => {
  res.send('📚 API Editorial funcionando correctamente');
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
