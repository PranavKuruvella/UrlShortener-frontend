import React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slice/authSlice';
import { logoutUser } from '../api/user.api';

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      dispatch(logout());
      navigate({ to: '/' });
    } catch (error) {
      console.error('Logout failed:', error);
      dispatch(logout());
      navigate({ to: '/' });
    }
  };

  return (
    <nav className="sticky top-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Left - App Name and Dashboard */}
          <div className="flex items-center space-x-3 sm:space-x-4 md:space-x-6">
            <Link
              to="/"
              className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-800 hover:text-blue-500 transition"
            >
              <span className="hidden sm:inline">URL Shortener</span>
              <span className="sm:hidden">URL Short</span>
            </Link>

            {isAuthenticated && (
              <Link
                to="/dashboard"
                className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-blue-500 font-medium transition"
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Right - Auth Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
            {isAuthenticated ? (
              <>
                <span className="hidden sm:inline text-gray-700 font-medium text-xs sm:text-sm">
                  Welcome, {user?.name || 'User'}
                </span>
                <span className="sm:hidden text-gray-700 font-medium text-xs">
                  {user?.name?.split(' ')[0] || 'User'}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-2 sm:px-3 md:px-4 py-1 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="bg-blue-500 hover:bg-blue-600 text-white px-2 sm:px-3 md:px-4 py-1 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
