const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '../../database/stockmanagement.db');

const db = new Database(dbPath);

// Enable foreign keys
db.prepare('PRAGMA foreign_keys = ON').run();

module.exports = db;
