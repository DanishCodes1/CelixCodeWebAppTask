import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const categories = ['Breakfast', 'Vegan', 'Dessert', 'Lunch', 'Dinner'];

const categoryColorClasses = {
  Breakfast: 'bg-amber-100 text-amber-800',
  Vegan: 'bg-emerald-100 text-emerald-800',
  Dessert: 'bg-pink-100 text-pink-800',
  Lunch: 'bg-sky-100 text-sky-800',
  Dinner: 'bg-purple-100 text-purple-800',
};

const HomePage = ({ searchTerm }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/recipes');
        setRecipes(data || []);
      } catch (err) {
        const message =
          err.response?.data?.message || 'Failed to load recipes. Please try again.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesCategory = selectedCategory
        ? recipe.category === selectedCategory
        : true;
      const matchesSearch = searchTerm
        ? recipe.title?.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
      return matchesCategory && matchesSearch;
    });
  }, [recipes, selectedCategory, searchTerm]);

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="relative mb-12 overflow-hidden rounded-xl bg-slate-800 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1543353071-087092ec393a')",
          }}
        />
        <div className="relative z-10 px-8 py-16 sm:px-12 sm:py-20 lg:px-16">
          <div className="max-w-2xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
              Welcome to RecipeShare
            </p>
            <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              Discover &amp; Share the World&apos;s Best Recipes
            </h1>
            <p className="text-sm text-slate-100 sm:text-base">
              Browse community-curated recipes from around the world, or share your
              own creations with food lovers everywhere.
            </p>
            <div className="pt-2">
              <Link
                to="/create-recipe"
                className="inline-flex items-center rounded-md bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-800"
              >
                Share Your Recipe
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-800">
          Browse by Category
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSelectedCategory('')}
            className={`rounded-full border px-4 py-1 text-sm ${
              selectedCategory === ''
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full border px-4 py-1 text-sm transition ${
                selectedCategory === cat
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Recipes Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">
            Latest Recipes
          </h2>
          <p className="text-sm text-slate-500">
            {filteredRecipes.length} recipe
            {filteredRecipes.length === 1 ? '' : 's'} found
          </p>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-10">
            <p className="text-slate-500">Loading recipes...</p>
          </div>
        )}

        {error && !loading && (
          <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && filteredRecipes.length === 0 && (
          <div className="rounded-md bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            No recipes found. Try adjusting your search or category filters.
          </div>
        )}

        {!loading && !error && filteredRecipes.length > 0 && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => (
              <article
                key={recipe._id}
                className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                {recipe.image && (
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="h-48 w-full object-cover"
                  />
                )}
                {!recipe.image && (
                  <div className="flex h-48 w-full items-center justify-center bg-slate-100 text-slate-400">
                    No image
                  </div>
                )}
                <div className="flex flex-1 flex-col space-y-3 px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900">
                      {recipe.title}
                    </h3>
                    {recipe.category && (
                      <span
                        className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          categoryColorClasses[recipe.category] ||
                          'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {recipe.category}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      ⏱ {recipe.cookingTime}
                      {' min'}
                    </span>
                    {recipe.difficulty && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium">
                        {recipe.difficulty}
                      </span>
                    )}
                  </div>
                  <div className="pt-2">
                    <Link
                      to={`/recipe/${recipe._id}`}
                      className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                    >
                      View Recipe →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;


