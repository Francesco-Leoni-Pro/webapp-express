// db.js
const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'movies_db'
});

db.connect(err => {
  if (err) console.error('Errore di connessione:', err);
  else console.log('Connesso al database MySQL!');
});

module.exports = db;