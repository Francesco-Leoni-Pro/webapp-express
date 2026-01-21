// app.js
const express = require('express');
require('dotenv').config();

const app = express();
const port = 3000;

// Middleware per leggere JSON dal body
app.use(express.json());

// Router movies
const moviesRouter = require('./routers/Movies');
app.use('/movies', moviesRouter);

// Rotta di prova
app.get('/', (req, res) => {
  res.send('Server Express attivo!');
});

// Avvio server
app.listen(port, () => {
  console.log(`Server avviato su http://localhost:${port}`);
});