import React, { useState } from 'react';
import { registerUser } from '../api/user.api';
import { useNavigate } from '@tanstack/react-router';
import { useDispatch } from 'react-redux';
import { login } from "../store/slice/authSlice";

const RegisterForm = ({ state }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await registerUser(name, email, password);
      setLoading(false);
      dispatch(login(data.user));
      navigate({ to: "/dashboard" });
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl sm:rounded-3xl shadow-lg border border-gray-200 px-4 sm:px-6 md:px-8 lg:px-10 pt-6 sm:pt-8 pb-6 sm:pb-10 mb-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-center mb-6 sm:mb-8 text-black">Create an Account</h2>

        {error && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-100 text-red-700 rounded-md border border-red-300 text-center font-medium text-sm sm:text-base">
            {error}
          </div>
        )}

        <div className="mb-4 sm:mb-5">
          <label
            className="block text-gray-700 text-sm sm:text-base md:text-lg font-semibold mb-2"
            htmlFor="name"
          >
            Full Name
          </label>
          <input
            className="w-full px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-gray-800 placeholder-gray-400 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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
            placeholder="Enter your password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>

        <button
          className="w-full bg-[#0064FF] hover:bg-[#0050cc] text-white font-semibold text-sm sm:text-base md:text-lg py-2 sm:py-3 rounded-lg sm:rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Account'}
          {!loading && <span className="text-lg sm:text-xl">→</span>}
        </button>

        <div className="text-center mt-4 sm:mt-6">
          <p className="text-xs sm:text-sm text-gray-600">
            Already have an account?{' '}
            <span
              onClick={() => state(true)}
              className="text-black hover:text-gray-700 cursor-pointer font-semibold underline transition-colors"
            >
              Sign In
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
