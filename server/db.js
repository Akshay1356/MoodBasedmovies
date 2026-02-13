const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/app.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS favourites(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      poster TEXT,
      tmdbId INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS history(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mood TEXT,
      genres TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;
