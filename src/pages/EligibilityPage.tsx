import React from 'react';
import { Link } from 'react-router-dom';

const EligibilityPage: React.FC = () => {
  return (
    <div className="flex-grow bg-gray-50 py-8 sm:py-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-8 min-h-[600px]">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Donor Eligibility</h1>
          
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Basic Requirements</h2>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  Age: 17-65 years old
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  Weight: At least 50 kg (110 lbs)
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  Good general health
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  Valid identification
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Health Conditions</h2>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                <p className="text-red-700 font-medium">You cannot donate if you have:</p>
                <ul className="mt-2 space-y-1 text-red-600">
                  <li>• HIV or AIDS</li>
                  <li>• Hepatitis B or C</li>
                  <li>• Certain types of cancer</li>
                  <li>• Recent major surgery</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Lifestyle Factors</h2>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  No alcohol consumption 24 hours before donation
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  No tattoos or piercings in the last 6 months
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  No travel to certain countries in the past year
                </li>
              </ul>
            </section>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-700">
                <strong>Note:</strong> These are general guidelines. Final eligibility is determined at the donation center after a health screening.
              </p>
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
    </div>
  );
};

export default EligibilityPage;
