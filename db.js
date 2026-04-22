const sqlite3 = require('sqlite3').verbose();

// Initialize database
function initializeDatabase() {
  const db = new sqlite3.Database('./mydatabase.db', (err) => {
    if (err) {
      console.error('Database error:', err.message);
    } else {
      console.log('Connected to the SQLite database.');
      createStudentsTable(db);
    }
  });

  return db; // ✅ very important
}

// Create table if not exists
function createStudentsTable(db) {
  const sql = `
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      age INTEGER,
      grade TEXT
    )
  `;

  db.run(sql, (err) => {
    if (err) {
      console.error('Table error:', err.message);
    } else {
      console.log('Students table ready.');
    }
  });
}

// ✅ export function properly
module.exports = { initializeDatabase };