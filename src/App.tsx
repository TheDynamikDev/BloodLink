import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SignInPage from './pages/SignInPage';
import RegisterDonorPage from './pages/RegisterDonorPage';
import FindDonorPage from './pages/FindDonorPage';
import DonorProfilePage from './pages/DonorProfilePage';
import AboutPage from './pages/AboutPage';
import EligibilityPage from './pages/EligibilityPage';
import CompatibilityPage from './pages/CompatibilityPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/register-donor" element={<RegisterDonorPage />} />
            <Route path="/find-donor" element={<FindDonorPage />} />
            <Route path="/profile" element={<DonorProfilePage />} />
            <Route path="/eligibility" element={<EligibilityPage />} />
            <Route path="/compatibility" element={<CompatibilityPage />} />
            <Route path="*" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Page Not Found</h1></div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
