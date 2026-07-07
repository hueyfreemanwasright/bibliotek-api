const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Built-in middleware to parse incoming JSON payloads from POST requests
app.use(express.json());

// Application state held in memory (database integration comes next week)
const inventory = [
  { id: 1, title: "The Pragmatic Programmer", author: "Andrew Hunt", isAvailable: true },
  { id: 2, title: "Clean Code", author: "Robert C. Martin", isAvailable: false },
  { id: 3, title: "You Don't Know JS", author: "Kyle Simpson", isAvailable: true }
];

// GET route (Read) - return the entire catalog
app.get('/api/books', (req, res) => {
  res.status(200).json(inventory);
});

// POST route (Create) - add a new book to the catalog
app.post('/api/books', (req, res) => {
  // Extract the incoming book data from the request body
  const newBook = req.body;

  // Dynamically generate a new id based on the current length of the array
  newBook.id = inventory.length + 1;

  // Push the newly formatted book object into the inventory array
  inventory.push(newBook);

  // Return a 201 Created status and the newly created book
  res.status(201).json(newBook);
});

app.listen(PORT, () => {
  console.log(`Bibliotek API is live on port ${PORT}`);
});
