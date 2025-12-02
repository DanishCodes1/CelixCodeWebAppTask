const Recipe = require('../models/Recipe');

// @desc    Create a new recipe
// @route   POST /api/recipes
// @access  Private
const createRecipe = async (req, res) => {
  const { title, ingredients, instructions, category, cookingTime, difficulty, image } =
    req.body;

  try {
    const recipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      category,
      cookingTime,
      difficulty,
      image,
      user: req.user._id,
    });

    return res.status(201).json(recipe);
  } catch (error) {
    console.error('Error creating recipe:', error.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all recipes (with optional filters)
// @route   GET /api/recipes
// @access  Public
const getRecipes = async (req, res) => {
  const { category, search } = req.query;

  const filter = {};

  if (category) {
    filter.category = category;
  }

  if (search) {
    filter.title = { $regex: search, $options: 'i' };
  }

  try {
    const recipes = await Recipe.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(recipes);
  } catch (error) {
    console.error('Error fetching recipes:', error.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get a recipe by ID
// @route   GET /api/recipes/:id
// @access  Public
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    return res.status(200).json(recipe);
  } catch (error) {
    console.error('Error fetching recipe by ID:', error.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a recipe
// @route   DELETE /api/recipes/:id
// @access  Private (owner only)
const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Check if the logged-in user is the owner of the recipe
    if (recipe.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this recipe' });
    }

    await recipe.deleteOne();

    return res.status(200).json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    console.error('Error deleting recipe:', error.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createRecipe,
  getRecipes,
  getRecipeById,
  deleteRecipe,
};


