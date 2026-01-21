// routers/movies.js
const express = require('express');
const router = express.Router();
const db = require('../db'); // collega al db.js

// Index → lista film
router.get('/', (req, res) => {
  db.query('SELECT * FROM movies', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Errore nella query' });
    }
    res.json(results);
  });
});

// Show → dettagli film + recensioni
router.get('/:id', (req, res) => {
  const movieId = req.params.id;

  db.query('SELECT * FROM movies WHERE id = ?', [movieId], (err, movieResults) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Errore nella query' });
    }
    if (movieResults.length === 0) {
      return res.status(404).json({ message: 'Film non trovato' });
    }

    // Prendiamo le recensioni
    db.query('SELECT * FROM reviews WHERE movie_id = ?', [movieId], (err2, reviewResults) => {
      if (err2) {
        console.error(err2);
        return res.status(500).json({ error: 'Errore nella query recensioni' });
      }

      res.json({
        movie: movieResults[0],
        reviews: reviewResults
      });
    });
  });
});

module.exports = router;