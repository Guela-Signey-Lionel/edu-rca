
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://readdy.ai/api/search-image?query=Modern%20educational%20technology%20classroom%20with%20students%20using%20tablets%20and%20interactive%20displays%20bright%20natural%20lighting%20contemporary%20school%20environment%20with%20collaborative%20learning%20spaces%20clean%20minimalist%20design%20soft%20blue%20and%20white%20tones%20professional%20photography%20style&width=1920&height=1080&seq=hero-education-bg&orientation=landscape)'
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 leading-tight">
          Système de Gestion Éducative
          <br />
          <span className="text-teal-400">Centrafricaine</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-10 lg:mb-12 max-w-4xl mx-auto px-4 leading-relaxed">
          Plateforme numérique unifiée pour la gestion des établissements scolaires, 
          des examens nationaux et du suivi des élèves à travers tout le territoire
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
          <Link
            to="/register"
            className="w-full sm:w-auto bg-teal-500 hover:bg-teal-600 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            Commencer Maintenant
          </Link>
          <Link
            to="/resources"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all duration-300 whitespace-nowrap"
          >
            En Savoir Plus
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 sm:p-6 border border-white/20">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-teal-400 mb-1 sm:mb-2">7</div>
            <div className="text-xs sm:text-sm lg:text-base text-white/80">Régions</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 sm:p-6 border border-white/20">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-teal-400 mb-1 sm:mb-2">20</div>
            <div className="text-xs sm:text-sm lg:text-base text-white/80">Préfectures</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 sm:p-6 border border-white/20">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-teal-400 mb-1 sm:mb-2">5000</div>
            <div className="text-xs sm:text-sm lg:text-base text-white/80">Établissements</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 sm:p-6 border border-white/20 col-span-2 lg:col-span-1">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-teal-400 mb-1 sm:mb-2">300000</div>
            <div className="text-xs sm:text-sm lg:text-base text-white/80">Élèves</div>
          </div>
        </div>
      </div>
    </section>
  );
}