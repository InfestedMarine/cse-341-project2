const { ObjectId } = require('mongodb');
const { getWatchersCollection } = require('../data/database');
const watcherSchema = require('../validation/watcherValidation');

exports.getAll = async (req, res) => {
  //#swagger.tags=['Watchers']
  try {
    const watchers = await getWatchersCollection().find().toArray();
    res.status(200).json(watchers);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve watchers.' });
  }
};

exports.getById = async (req, res) => {
  //#swagger.tags=['Watchers']
  try {
    const id = new ObjectId(req.params.id);
    const watcher = await getWatchersCollection().findOne({ _id: id });
    if (!watcher) return res.status(404).json({ error: 'Watcher not found.' });
    res.status(200).json(watcher);
  } catch {
    res.status(400).json({ error: 'Invalid ID format.' });
  }
};

exports.create = async (req, res) => {
  //#swagger.tags=['Watchers']

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ error: 'Request body is missing!' });
  }
  const { name, ticketBought, totalSale, email, dateVisited } = req.body;
  const { error } = watcherSchema.validate({ name, ticketBought, totalSale, email, dateVisited });
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const result = await getWatchersCollection().insertOne({ name, ticketBought, totalSale, email, dateVisited });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create watcher.' });
  }
};

exports.update = async (req, res) => {
  //#swagger.tags=['Watchers']
  const watcherId = new ObjectId(req.params.id);
  const watcher = {
    name: req.body.name,
    ticketBought: req.body.ticketBought,
    totalSale: req.body.totalSale,
    email: req.body.email,
    dateVisited: req.body.dateVisited
  };
  const { error } = watcherSchema.validate(watcher);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const response = await getWatchersCollection().replaceOne({ _id: watcherId }, watcher);
    if (response.modifiedCount > 0) {
      res.status(200).json({ message: 'Watcher updated successfully.' });
    } else {
      res.status(404).json({ error: 'Watcher not found or nothing changed.' });
    }
  } catch {
    res.status(400).json({ error: 'Invalid ID format.' });
  }
};


exports.delete = async (req, res) => {
  //#swagger.tags=['Watchers']
  try {
    const id = new ObjectId(req.params.id);
    const result = await getWatchersCollection().deleteOne({ _id: id });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Watcher not found.' });
    res.status(200).json({ message: 'Watcher deleted successfully.' });
  } catch {
    res.status(400).json({ error: 'Invalid ID format.' });
  }
};
