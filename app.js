// app.js
const express = require('express');
const cors = require('cors');  //
require('dotenv').config();

const app = express();
const port = 3000;

// Middleware per leggere JSON dal body
app.use(express.json());
app.use(cors());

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