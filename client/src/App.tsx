import React, { useState } from 'react';
import ShortenForm from './components/ShortenForm';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [view, setView] = useState<'home' | 'admin'>('home');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-sky-300 p-4">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-6 md:p-8">
        <h1 className="text-3xl font-bold text-center text-sky-700 mb-6">
          🚀 URL Shortener (MERN)
        </h1>

        <div className="flex justify-center mb-6">
          <button
            className={`px-5 py-2 rounded-l-md font-medium transition-all duration-200 
              ${view === 'home'
                ? 'bg-sky-600 text-white shadow-md'
                : 'bg-gray-100 hover:bg-gray-200'
              }`}
            onClick={() => setView('home')}
          >
            Home
          </button>
          <button
            className={`px-5 py-2 rounded-r-md font-medium transition-all duration-200 
              ${view === 'admin'
                ? 'bg-sky-600 text-white shadow-md'
                : 'bg-gray-100 hover:bg-gray-200'
              }`}
            onClick={() => setView('admin')}
          >
            Admin
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
          {view === 'home' ? <ShortenForm /> : <AdminPanel />}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Made for LC Corporate using MERN Stack
        </p>
      </div>
    </div>
  );
}
