const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public')); // para servir index.html

const repertorioPath = path.join(__dirname, 'repertorio.json');

// GET /canciones
app.get('/canciones', (req, res) => {
  const canciones = JSON.parse(fs.readFileSync(repertorioPath, 'utf-8'));
  res.json(canciones);
});

// POST /canciones
app.post('/canciones', (req, res) => {
  const nuevaCancion = req.body;
  const canciones = JSON.parse(fs.readFileSync(repertorioPath, 'utf-8'));
  canciones.push(nuevaCancion);
  fs.writeFileSync(repertorioPath, JSON.stringify(canciones, null, 2));
  res.sendStatus(201);
});

// PUT /canciones/:id
app.put('/canciones/:id', (req, res) => {
  const { id } = req.params;
  const datosEditados = req.body;
  let canciones = JSON.parse(fs.readFileSync(repertorioPath, 'utf-8'));

  const index = canciones.findIndex(c => c.id == id);
  if (index !== -1) {
    canciones[index] = datosEditados;
    fs.writeFileSync(repertorioPath, JSON.stringify(canciones, null, 2));
    res.sendStatus(200);
  } else {
    res.status(404).send('Canción no encontrada');
  }
});

// DELETE /canciones/:id
app.delete('/canciones/:id', (req, res) => {
  const { id } = req.params;
  let canciones = JSON.parse(fs.readFileSync(repertorioPath, 'utf-8'));
  canciones = canciones.filter(c => c.id != id);
  fs.writeFileSync(repertorioPath, JSON.stringify(canciones, null, 2));
  res.sendStatus(200);
});

// Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
