import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="flex-grow bg-gray-50 py-8 sm:py-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">About BloodLink</h1>
          
          <div className="space-y-6">
            {/* Mission Section */}
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                BloodLink is dedicated to saving lives by connecting blood donors with patients in need. 
                We believe that every blood donation is a gift of life, and our platform makes it 
                easier for donors to register and for patients to find compatible blood donors quickly and efficiently.
              </p>
            </section>

            {/* Vision Section */}
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To create a world where no life is lost due to lack of blood availability. 
                We envision a community where blood donation is a regular practice and finding 
                compatible blood donors is as simple as a few clicks.
              </p>
            </section>

            {/* What We Do Section */}
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">What We Do</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-red-50 rounded-lg p-4">
                  <h3 className="font-semibold text-red-700 mb-2">Connect Donors</h3>
                  <p className="text-gray-600 text-sm">
                    We provide a platform for blood donors to register their information and make themselves 
                    available to those in need of blood.
                  </p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-700 mb-2">Find Matches</h3>
                  <p className="text-gray-600 text-sm">
                    Our advanced search system helps patients find compatible blood donors in their local area 
                    based on blood type, location, and availability.
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="font-semibold text-green-700 mb-2">Ensure Safety</h3>
                  <p className="text-gray-600 text-sm">
                    We maintain strict privacy and safety standards to protect both donors and recipients, 
                    ensuring secure and reliable connections.
                  </p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <h3 className="font-semibold text-purple-700 mb-2">Save Lives</h3>
                  <p className="text-gray-600 text-sm">
                    Every successful connection through our platform represents a life potentially saved, 
                    making a real difference in emergency situations.
                  </p>
                </div>
              </div>
            </section>

            {/* Key Features Section */}
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Key Features</h2>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  <span>Easy donor registration with comprehensive health information</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  <span>Advanced search filters for blood type, location, and availability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  <span>Blood type compatibility checker for informed decisions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  <span>Secure contact system for donor-recipient communication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✓</span>
                  <span>Eligibility guidelines and educational resources</span>
                </li>
              </ul>
            </section>

            {/* Statistics Section */}
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Our Impact</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-red-600 mb-1">1000+</div>
                  <div className="text-sm text-gray-600">Donors Registered</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-red-600 mb-1">500+</div>
                  <div className="text-sm text-gray-600">Lives Saved</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-red-600 mb-1">50+</div>
                  <div className="text-sm text-gray-600">Cities Covered</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-red-600 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">Support Available</div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Get in Touch</h2>
              <p className="text-gray-600 mb-4">
                Have questions or want to contribute to our mission? We'd love to hear from you!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register-donor"
                  className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-lg transition-colors text-center"
                >
                  Become a Donor
                </Link>
                <Link
                  to="/find-donor"
                  className="bg-white hover:bg-gray-50 text-red-600 font-medium py-2 px-6 rounded-lg border-2 border-red-600 hover:border-red-700 transition-colors text-center"
                >
                  Find Donors
                </Link>
              </div>
            </section>
          </div>

          {/* Back to Home Link */}
          <div className="mt-8 text-center">
            <Link
              to="/"
              className="inline-flex items-center text-red-600 hover:text-red-700 font-medium transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
