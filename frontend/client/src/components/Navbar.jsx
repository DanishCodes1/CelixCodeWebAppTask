import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Accept onSearch from parent to update global search term
const Navbar = ({ onSearch }) => {
  const { user, logout } = useAuth();

  return (
    <header className="w-full bg-slate-900 text-white shadow-lg">
      <div className="flex h-16 items-center justify-between px-4 max-w-7xl mx-auto">
        {/* Left: Logo */}
        <Link to="/" className="text-xl font-bold flex items-center gap-1">
          <span>🍳</span>
          <span>RecipeShare</span>
        </Link>

        {/* Middle: Search */}
        <div className="flex-1 mx-4 max-w-md hidden sm:block">
          <input
            type="text"
            placeholder="Search recipes..."
            onChange={(e) => onSearch && onSearch(e.target.value)}
            className="w-full rounded-md bg-slate-700 px-3 py-1 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Right: Auth actions */}
        <div className="flex items-center gap-3 text-sm">
          {!user && (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-emerald-500 px-4 py-2 font-medium text-white hover:bg-emerald-600 transition-colors"
              >
                Register
              </Link>
            </>
          )}
          {user && (
            <>
              <Link
                to="/create-recipe"
                className="rounded-md bg-emerald-500 px-4 py-2 font-medium text-white hover:bg-emerald-600 transition-colors"
              >
                Create Recipe
              </Link>
              <Link
                to="/profile"
                className="text-gray-200 hover:text-white transition-colors"
              >
                My Profile
              </Link>
              <button
                onClick={logout}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;