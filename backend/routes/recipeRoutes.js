const express = require('express');
const {
  createRecipe,
  getRecipes,
  getRecipeById,
  deleteRecipe,
} = require('../controllers/recipeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.get('/', getRecipes);
router.get('/:id', getRecipeById);

// Protected routes
router.post('/', protect, createRecipe);
router.delete('/:id', protect, deleteRecipe);

module.exports = router;


