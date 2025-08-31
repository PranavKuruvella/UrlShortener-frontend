import React from 'react';
import { Link } from '@tanstack/react-router';
import UrlForm from '../components/UrlForm';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-3xl p-6 sm:p-8 md:p-10 border border-gray-200">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black text-center mb-4">
          Welcome to URL Shortener
        </h1>
        <p className="text-center text-gray-700 mb-6 sm:mb-8 max-w-xl mx-auto text-sm sm:text-base md:text-lg px-2">
          Quickly shorten your long URLs and manage your links efficiently. 
          No sign-up required to get started!
        </p>

        <UrlForm />

        <p className="text-center text-xs sm:text-sm text-gray-600 mt-4 sm:mt-6 px-2">
          Want to create custom URLs? <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          <Link 
            to="/auth" 
            className="font-semibold text-black hover:text-gray-700 underline transition-colors"
          >
            Login or Register
          </Link> to unlock more features.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
