const { ObjectId } = require('mongodb');
const { getMoviesCollection } = require('../data/database');
const movieSchema = require('../validation/movieValidation');

exports.getAll = async (req, res) => {
    //#swagger.tags=['Movies']
  try {
    const movies = await getMoviesCollection().find().toArray();
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve movies.' });
  }
};

exports.getById = async (req, res) => {
    //#swagger.tags=['Movies']
  try {
    const id = new ObjectId(req.params.id);
    const movie = await getMoviesCollection().findOne({ _id: id });
    if (!movie) return res.status(404).json({ error: 'Movie not found.' });
    res.status(200).json(movie);
  } catch {
    res.status(400).json({ error: 'Invalid ID format.' });
  }
};

exports.create = async (req, res) => {
    //#swagger.tags=['Movies']
    const movie = {
        name: req.body.name,
        date: req.body.date,
        director: req.body.director,
        ticketPrice: req.body.ticketPrice
    };

    const { error } = movieSchema.validate(movie);
    if (error) return res.status(400).json({ error: error.details[0].message });

    try {
        const result = await getMoviesCollection().insertOne(movie);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create movie.' });
    }
};

exports.update = async (req, res) => {
  //#swagger.tags=['Movies']
  const movieId = new ObjectId(req.params.id);
  const movie = {
    name: req.body.name,
    date: req.body.date,
    director: req.body.director,
    ticketPrice: req.body.ticketPrice
  };
  const { error } = movieSchema.validate(movie);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const response = await getMoviesCollection().replaceOne({ _id: movieId }, movie);
    if (response.modifiedCount > 0) {
      res.status(200).json({ message: 'Movie updated successfully.' });
    } else {
      res.status(404).json({ error: 'Movie not found or nothing changed.' });
    }
  } catch {
    res.status(400).json({ error: 'Invalid ID format.' });
  }
};

exports.delete = async (req, res) => {
    //#swagger.tags=['Movies']
  try {
    const id = new ObjectId(req.params.id);
    const result = await getMoviesCollection().deleteOne({ _id: id });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Movie not found.' });
    res.status(200).json({ message: 'Movie deleted successfully.' });
  } catch {
    res.status(400).json({ error: 'Invalid ID format.' });
  }
};
