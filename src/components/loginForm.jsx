import React, { useState } from 'react';
import { loginUser } from '../api/user.api.js';
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../store/slice/authSlice.js';
import { useNavigate } from '@tanstack/react-router';

const LoginForm = ({ state }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await loginUser(email, password);
      dispatch(login(data.user));
      navigate({ to: "/dashboard" });

      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg border border-gray-200 px-4 sm:px-6 md:px-8 lg:px-10 pt-6 sm:pt-8 pb-6 sm:pb-10 mb-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center mb-6 sm:mb-8 text-black">Login</h2>

        {error && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-100 text-red-700 rounded-md border border-red-300 text-center font-medium text-sm sm:text-base">
            {error}
          </div>
        )}

        <div className="mb-4 sm:mb-5">
          <label
            className="block text-gray-700 text-sm sm:text-base md:text-lg font-semibold mb-2"
            htmlFor="email"
          >
            Email
          </label>
          <input
            className="w-full px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-gray-800 placeholder-gray-400 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6 sm:mb-7">
          <label
            className="block text-gray-700 text-sm sm:text-base md:text-lg font-semibold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className="w-full px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-gray-800 placeholder-gray-400 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          className="w-full bg-[#0064FF] hover:bg-[#0050cc] text-white font-semibold text-sm sm:text-base md:text-lg py-2 sm:py-3 rounded-lg sm:rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50"
          type="submit"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
          {!loading && <span className="text-lg sm:text-xl">→</span>}
        </button>

        <div className="text-center mt-4 sm:mt-6">
          <p className="text-xs sm:text-sm text-gray-600">
            Don't have an account?{' '}
            <span
              onClick={() => state(false)}
              className="text-black hover:text-gray-700 cursor-pointer font-semibold underline transition-colors"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
