import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="flex-grow flex items-center justify-center px-4 py-8 sm:py-16">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        {/* Large Heading */}
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Welcome to BloodLink !
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Connecting donors and saving lives. Find blood donors instantly or register yourself to help others.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
          <Link
            to="/find-donor"
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Find Donor
          </Link>
          
          <Link
            to="/register-donor"
            className="w-full sm:w-auto bg-white hover:bg-red-50 text-red-600 font-semibold py-4 px-8 rounded-lg border-2 border-red-600 hover:border-red-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Register Donor
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
