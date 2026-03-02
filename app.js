const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/test', (req, res) => {
  res.send('Test route working');
});
app.use('/students', studentRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start Server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});