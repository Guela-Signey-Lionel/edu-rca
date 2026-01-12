import { Link } from 'react-router-dom';
import { useState } from 'react';
import HeroSection from './components/HeroSection';
import Statistics from './components/Statistics';
import FunctionalModules from './components/FunctionalModules';
import RegionalArchitecture from './components/RegionalArchitecture';
import SecurityRoles from './components/SecurityRoles';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
              <img 
                src="https://static.readdy.ai/image/2cc1fd764c88cec0ebc40aa19f048a3c/53d9d030c545ea85f551d223210ca347.png" 
                alt="EDU-RCA Logo" 
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
              />
              <span className="text-lg sm:text-xl font-bold text-gray-900 hidden sm:inline">EDU-RCA</span>
              <span className="text-base font-bold text-gray-900 sm:hidden">EDU</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              <Link
                to="/"
                className="text-gray-700 hover:text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
              >
                Accueil
              </Link>
              <Link
                to="/resources"
                className="text-gray-700 hover:text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
              >
                Ressources
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
              >
                Contact
              </Link>
              <Link
                to="/login"
                className="text-gray-700 hover:text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              >
                S'inscrire
              </Link>
              <Link
                to="/admin/login"
                className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Admin
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <div 
              className="fixed inset-0 bg-black/50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            ></div>
            
            {/* Menu Panel */}
            <div className="fixed top-16 sm:top-20 right-0 w-64 bg-white shadow-xl lg:hidden border-l border-gray-200 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] overflow-y-auto">
              <div className="flex flex-col p-4 space-y-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg text-base font-medium transition-colors"
                >
                  <i className="ri-home-line mr-3"></i>
                  Accueil
                </Link>
                <Link
                  to="/resources"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg text-base font-medium transition-colors"
                >
                  <i className="ri-book-line mr-3"></i>
                  Ressources
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg text-base font-medium transition-colors"
                >
                  <i className="ri-mail-line mr-3"></i>
                  Contact
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg text-base font-medium transition-colors"
                >
                  <i className="ri-login-box-line mr-3"></i>
                  Connexion
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-3 rounded-lg text-base font-semibold transition-colors text-center"
                >
                  <i className="ri-user-add-line mr-2"></i>
                  S'inscrire
                </Link>
                <Link
                  to="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-3 rounded-lg text-base font-semibold transition-colors text-center"
                >
                  <i className="ri-admin-line mr-2"></i>
                  Admin
                </Link>
              </div>
            </div>
          </>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-16 sm:pt-20">
        <HeroSection />
        <Statistics />
        <FunctionalModules />
        <RegionalArchitecture />
        <SecurityRoles />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}