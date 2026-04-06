import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CompatibilityPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('');

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  
  const compatibility: { [key: string]: string[] } = {
    'A+': ['A+', 'AB+'],
    'A-': ['A+', 'A-', 'AB+', 'AB-'],
    'B+': ['B+', 'AB+'],
    'B-': ['B+', 'B-', 'AB+', 'AB-'],
    'AB+': ['AB+'],
    'AB-': ['AB+', 'AB-'],
    'O+': ['A+', 'B+', 'AB+', 'O+'],
    'O-': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  };

  const canReceiveFrom: { [key: string]: string[] } = {
    'A+': ['A+', 'A-', 'O+', 'O-'],
    'A-': ['A-', 'O-'],
    'B+': ['B+', 'B-', 'O+', 'O-'],
    'B-': ['B-', 'O-'],
    'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    'AB-': ['A-', 'B-', 'AB-', 'O-'],
    'O+': ['O+', 'O-'],
    'O-': ['O-'],
  };

  return (
    <div className="flex-grow bg-gray-50 py-8 sm:py-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Blood Type Compatibility</h1>
          <p className="text-gray-600 mb-4">Select your blood type to see donation and receiving compatibility</p>
        </div>

        {/* Blood Type Selector */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Can Receive From</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {bloodTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                  selectedType === type
                    ? 'bg-red-600 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {selectedType && (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Can Donate To */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-red-600">↓</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Can Donate To</h3>
              </div>
              <div className="space-y-2">
                {compatibility[selectedType].map((type) => (
                  <div key={type} className="bg-red-50 border-l-4 border-red-500 p-3">
                    <span className="font-medium text-red-700">{type}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Can Receive From */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600">↑</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Can Receive From</h3>
              </div>
              <div className="space-y-2">
                {canReceiveFrom[selectedType].map((type) => (
                  <div key={type} className="bg-blue-50 border-l-4 border-blue-500 p-3">
                    <span className="font-medium text-blue-700">{type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Universal Donor/Recipient Info */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Universal Donor</h3>
            <p className="text-red-700">O- is the universal donor - can give blood to any blood type</p>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Universal Recipient</h3>
            <p className="text-blue-700">AB+ is the universal recipient - can receive blood from any blood type</p>
          </div>
        </div>
        
        {/* Go to Home Link */}
        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center text-red-600 hover:text-red-700 font-medium transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompatibilityPage;
