
import React from 'react';
import { Bell, X, Sun, Moon } from "lucide-react";

const DashboardHeader = ({ darkMode, setDarkMode }) => {

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className={`sticky top-0 z-10 ${darkMode ? 'bg-gray-800 border-gray-700' : ' bg-gray-100 border-gray-200'} border-b px-4 py-4 md:px-6`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
            Corium Shoe
          </h1>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-700'} mt-1`}>
            {currentDate}
          </p>
        </div>

        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <button className="relative p-2">
            <span className="text-xl"><Bell className="w-6 h-6 text-gray-600" /></span>
            <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors ${darkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
          >
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              AD
            </div>
            <div>
              <p className={`font-medium ${darkMode ? 'text-white' : 'text-black'}`}>
                Admin
              </p>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                Administrator
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;