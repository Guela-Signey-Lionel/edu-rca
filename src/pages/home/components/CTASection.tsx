export default function CTASection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          {/* Image de fond */}
          <div className="absolute inset-0">
            <img 
              src="https://readdy.ai/api/search-image?query=Modern%20African%20students%20in%20Central%20African%20Republic%20classroom%20using%20laptops%20and%20digital%20devices%20for%20education%2C%20collaborative%20learning%20environment%2C%20bright%20natural%20lighting%2C%20diverse%20group%20of%20students%20engaged%20with%20technology%2C%20contemporary%20educational%20setting%20with%20digital%20screens%20and%20modern%20furniture&width=1200&height=600&seq=cta-background&orientation=landscape"
              alt="Étudiants avec technologie"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/85 to-blue-900/90"></div>
          </div>

          {/* Contenu */}
          <div className="relative z-10 py-20 px-8 lg:px-16 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Rejoignez la Révolution<br />Éducative Numérique
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
              Plateforme gratuite pour tous les établissements de la République Centrafricaine
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-10 py-5 bg-white text-blue-900 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 whitespace-nowrap cursor-pointer">
                Demander une Démonstration
                <i className="ri-arrow-right-line text-xl"></i>
              </button>
              <button className="px-10 py-5 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-3 whitespace-nowrap cursor-pointer">
                <i className="ri-play-circle-line text-xl"></i>
                Voir la Vidéo
              </button>
            </div>

            {/* Statistiques rapides */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">100%</div>
                <div className="text-sm text-blue-200">Gratuit</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-sm text-blue-200">Support Technique</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">7</div>
                <div className="text-sm text-blue-200">Régions Couvertes</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
