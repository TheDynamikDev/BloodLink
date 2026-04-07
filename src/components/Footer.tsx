import React from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon } from '@heroicons/react/24/outline';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo - Left Side */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-red-500 hover:text-red-400 transition-colors mb-4 md:mb-0"
          >
            <HeartIcon className="h-6 w-6" />
            <span className="text-lg font-bold">BloodLink</span>
          </Link>

          {/* Copyright - Right Side */}
          <div className="text-gray-400 text-sm">
            @2026 Asterisk* InfoTech. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
