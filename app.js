const express = require('express');
const { initializeDatabase } = require('./db');

const app = express();
const port = 3000;

// Debug log
console.log("Starting server...");

// Initialize database
const db = initializeDatabase();

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to the Student API');
});

// Get all students
app.get('/students', (req, res) => {
  db.all('SELECT * FROM students', [], (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.status(500).send('Error fetching students');
    }
    res.json(rows);
  });
});

// Get student by ID
app.get('/students/:id', (req, res) => {
  const id = req.params.id;

  db.get('SELECT * FROM students WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error(err.message);
      return res.status(500).send('Error fetching student');
    }
    res.json(row);
  });
});

// Create student
app.post('/students', (req, res) => {
  const { name, age, grade } = req.body;

  db.run(
    'INSERT INTO students (name, age, grade) VALUES (?, ?, ?)',
    [name, age, grade],
    function (err) {
      if (err) {
        console.error(err.message);
        return res.status(500).send('Error adding student');
      }
      res.status(201).json({ id: this.lastID });
    }
  );
});

// Update student
app.put('/students/:id', (req, res) => {
  const id = req.params.id;
  const { name, age, grade } = req.body;

  db.run(
    'UPDATE students SET name = ?, age = ?, grade = ? WHERE id = ?',
    [name, age, grade, id],
    function (err) {
      if (err) {
        console.error(err.message);
        return res.status(500).send('Error updating student');
      }
      res.json({ updatedID: id });
    }
  );
});

// Delete student
app.delete('/students/:id', (req, res) => {
  const id = req.params.id;

  db.run(
    'DELETE FROM students WHERE id = ?',
    [id],
    function (err) {
      if (err) {
        console.error(err.message);
        return res.status(500).send('Error deleting student');
      }
      res.json({ deletedID: id });
    }
  );
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});