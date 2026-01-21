const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
const port = 3000;

// Middleware per leggere JSON dal body
app.use(express.json());

// Connessione al DB
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'movies_db'
});

db.connect(err => {
  if (err) {
    console.error('Errore di connessione:', err);
  } else {
    console.log('Connesso al database MySQL!');
  }
});

// Esportiamo la connessione per usarla in altri file
module.exports = db;

// Rotta di prova
app.get('/', (req, res) => {
  res.send('Server Express attivo!');
});

app.listen(port, () => {
  console.log(`Server avviato su http://localhost:${port}`);
});