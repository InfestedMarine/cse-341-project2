const { MongoClient } = require("mongodb");
require("dotenv").config();

let db;

async function connectToDatabase() {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db("film_library");
    console.log("Connected to MongoDB");
}

function getDb() {
    return db;
}

function getMoviesCollection() {
    return db.collection("movies");
}

function getWatchersCollection() {
    return db.collection("watchers");
}

module.exports = { connectToDatabase, getDb, getMoviesCollection, getWatchersCollection };