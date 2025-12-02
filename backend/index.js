require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Recipe Share API Running' });
});

// Routes
app.use('/api/users', authRoutes);
app.use('/api/recipes', recipeRoutes);

// Start server
const PORT = process.env.PORT || process.env.port || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
