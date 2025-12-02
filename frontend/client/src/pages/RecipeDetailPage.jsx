import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/recipes/${id}`);
        setRecipe(data);
      } catch (err) {
        const message =
          err.response?.data?.message || 'Failed to load recipe. Please try again.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRecipe();
    }
  }, [id]);

  const isOwner = useMemo(() => {
    if (!user || !recipe?.user) return false;
    if (typeof recipe.user === 'string') {
      return recipe.user === user._id;
    }
    return recipe.user._id === user._id;
  }, [user, recipe]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;

    try {
      setDeleting(true);
      await api.delete(`/recipes/${id}`);
      navigate('/');
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to delete recipe. Please try again.';
      setError(message);
    } finally {
      setDeleting(false);
    }
  };

  const ingredients = recipe?.ingredients || [];
  const instructions = recipe?.instructions || '';

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-slate-500">Loading recipe...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="rounded-md bg-slate-50 px-4 py-3 text-sm text-slate-600">
        Recipe not found.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header image */}
      {recipe.image && (
        <div className="w-full overflow-hidden rounded-xl bg-slate-100">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="h-64 w-full object-cover"
          />
        </div>
      )}

      {/* Basic info */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {recipe.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            {recipe.category && (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                {recipe.category}
              </span>
            )}
            <span>⏱ {recipe.cookingTime} min</span>
            {recipe.difficulty && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">
                {recipe.difficulty}
              </span>
            )}
          </div>
        </div>

        {isOwner && (
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {deleting ? 'Deleting...' : 'Delete Recipe'}
          </button>
        )}
      </header>

      {/* Ingredients */}
      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">
          Ingredients
        </h2>
        {ingredients.length === 0 ? (
          <p className="text-sm text-slate-500">
            No ingredients listed for this recipe.
          </p>
        ) : (
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-800">
            {ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Instructions */}
      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">
          Instructions
        </h2>
        {instructions ? (
          <p className="whitespace-pre-line text-sm text-slate-800">
            {instructions}
          </p>
        ) : (
          <p className="text-sm text-slate-500">
            No instructions provided for this recipe.
          </p>
        )}
      </section>
    </div>
  );
};

export default RecipeDetailPage;


