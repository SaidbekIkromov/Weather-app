import React, { useState } from 'react';

// API Configuration
const API_KEY = 'YOUR_KEY_HERE';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Dummy weather data for demonstration
const DUMMY_DATA = {
  Tashkent: {
    city: 'Tashkent',
    temperature: 12,
    condition: 'Partly Cloudy',
    humidity: 65,
    description: 'Partly cloudy with mild winds'
  },
  London: {
    city: 'London',
    temperature: 8,
    condition: 'Rainy',
    humidity: 78,
    description: 'Rainy with occasional showers'
  },
  Tokyo: {
    city: 'Tokyo',
    temperature: 15,
    condition: 'Sunny',
    humidity: 55,
    description: 'Clear skies with sunshine'
  },
  NewYork: {
    city: 'New York',
    temperature: 5,
    condition: 'Cloudy',
    humidity: 72,
    description: 'Overcast throughout the day'
  },
  Dubai: {
    city: 'Dubai',
    temperature: 28,
    condition: 'Sunny',
    humidity: 35,
    description: 'Clear and hot desert weather'
  }
};

export default function App() {
  const [searchInput, setSearchInput] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!searchInput.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API delay
    setTimeout(() => {
      // Check dummy data (case-insensitive)
      const normalizedInput = searchInput
        .trim()
        .replace(/\s+/g, '')
        .toLowerCase();
      
      const matchedCity = Object.keys(DUMMY_DATA).find(
        city => city.toLowerCase() === normalizedInput
      );

      if (matchedCity) {
        setWeather(DUMMY_DATA[matchedCity]);
        setError('');
      } else {
        setWeather(null);
        setError(`"${searchInput}" not found in our demo data. Try: Tashkent, London, Tokyo, New York, or Dubai`);
      }
      setLoading(false);
    }, 600);
  };

  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      {/* Main Container */}
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Weather Dashboard</h1>
          <p className="text-white text-opacity-80">Check the weather anywhere</p>
        </div>

        {/* Search Card - Glassmorphism */}
        <div className="backdrop-blur-md bg-white bg-opacity-10 rounded-2xl p-6 mb-6 border border-white border-opacity-20 shadow-lg">
          <form onSubmit={handleSearch} className="flex flex-col gap-4">
            <div className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={handleInputChange}
                placeholder="Enter city name..."
                className="w-full px-4 py-3 rounded-lg backdrop-blur-md bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-40 transition-all duration-300"
              />
              <svg
                className="absolute right-3 top-3 w-6 h-6 text-white text-opacity-60"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="backdrop-blur-md bg-red-500 bg-opacity-10 rounded-2xl p-4 mb-6 border border-red-400 border-opacity-30 shadow-lg">
            <p className="text-red-200 text-center font-medium flex items-center gap-2 justify-center">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </p>
          </div>
        )}

        {/* Weather Card */}
        {weather && (
          <div className="backdrop-blur-md bg-white bg-opacity-10 rounded-2xl p-8 border border-white border-opacity-20 shadow-2xl animate-fadeIn">
            {/* City Name */}
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              {weather.city}
            </h2>

            {/* Temperature */}
            <div className="flex items-center justify-center mb-6">
              <div className="text-7xl font-bold text-white">
                {weather.temperature}°
              </div>
              <div className="ml-4 text-lg text-white text-opacity-80">
                <p>Celsius</p>
              </div>
            </div>

            {/* Condition */}
            <div className="mb-6 text-center">
              <p className="text-xl font-semibold text-white mb-2">
                {weather.condition}
              </p>
              <p className="text-white text-opacity-70">
                {weather.description}
              </p>
            </div>

            {/* Humidity */}
            <div className="backdrop-blur-sm bg-white bg-opacity-5 rounded-xl p-4 border border-white border-opacity-10">
              <div className="flex items-center justify-between">
                <span className="text-white text-opacity-80 font-medium">
                  Humidity
                </span>
                <span className="text-2xl font-bold text-white">
                  {weather.humidity}%
                </span>
              </div>
              <div className="mt-3 w-full bg-white bg-opacity-10 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-400 to-purple-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${weather.humidity}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* Welcome Message */}
        {!weather && !error && (
          <div className="backdrop-blur-md bg-white bg-opacity-10 rounded-2xl p-8 border border-white border-opacity-20 shadow-lg text-center">
            <div className="text-5xl mb-4">🌤️</div>
            <p className="text-white text-lg mb-2 font-medium">
              Welcome to Weather Dashboard
            </p>
            <p className="text-white text-opacity-70">
              Search for a city to get started. Try searching for Tashkent, London, Tokyo, New York, or Dubai to see the demo!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
