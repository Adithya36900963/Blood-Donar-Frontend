import { Link, useNavigate } from 'react-router-dom';
import { Heart, LogOut, User } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  if (!authContext) return null;

  const { user, logout } = authContext;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-red-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
            <Heart className="fill-white" size={28} />
            <span>Blood Link</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/" className="hover:text-red-200 transition">Home</Link>
            <Link to="/about" className="hover:text-red-200 transition">About</Link>

            {user ? (
              <>
                <Link to="/profile" className="flex items-center space-x-1 hover:text-red-200 transition">
                  <User size={18} />
                  <span>Profile</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 hover:text-red-200 transition"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-red-200 transition">Login</Link>
                <Link
                  to="/register"
                  className="bg-white text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition font-semibold"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
