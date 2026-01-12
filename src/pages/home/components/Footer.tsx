export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-t-[32px] mt-24">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Colonne 1 - Logo et Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://static.readdy.ai/image/2cc1fd764c88cec0ebc40aa19f048a3c/53d9d030c545ea85f551d223210ca347.png" 
                alt="EDU-RCA Logo" 
                className="h-12 w-auto object-contain"
              />
              <span className="text-xl font-bold text-white">EDU-RCA</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Ministère de l'Éducation Nationale et de l'Alphabétisation
            </p>
            <div className="text-gray-400 text-sm space-y-2">
              <p>Avenue de l'Indépendance</p>
              <p>Bangui, République Centrafricaine</p>
              <p className="mt-4">
                <i className="ri-phone-line mr-2"></i>
                +236 72 90 33 59
              </p>
              <p>
                <i className="ri-mail-line mr-2"></i>
                plateform@edu-rca.com
              </p>
            </div>
          </div>

          {/* Colonne 2 - Navigation */}
          <div>
            <h4 className="text-white font-bold mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <a href="#accueil" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#inscriptions" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Inscriptions
                </a>
              </li>
              <li>
                <a href="#gestion" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Gestion
                </a>
              </li>
              <li>
                <a href="#examens" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Examens
                </a>
              </li>
              <li>
                <a href="#cartographie" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Cartographie
                </a>
              </li>
              <li>
                <a href="#support" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 3 - Ressources */}
          <div>
            <h4 className="text-white font-bold mb-6">Ressources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#documentation" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#tutoriels" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Tutoriels
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#guides" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Guides
                </a>
              </li>
              <li>
                <a href="#api" className="text-gray-400 hover:text-white transition-colors text-sm cursor-pointer">
                  API
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 4 - Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Restez Informé</h4>
            <p className="text-gray-400 text-sm mb-4">
              Recevez les actualités éducatives et les mises à jour de la plateforme
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Votre email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-full text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-blue-50 transition-all flex-shrink-0 cursor-pointer">
                <i className="ri-arrow-right-line text-gray-900 text-xl"></i>
              </button>
            </div>

            {/* Réseaux sociaux */}
            <div className="mt-8">
              <h5 className="text-white font-semibold mb-4 text-sm">Suivez-nous</h5>
              <div className="flex gap-3">
                <a href="#facebook" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">
                  <i className="ri-facebook-fill text-gray-400 hover:text-white"></i>
                </a>
                <a href="#twitter" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-400 transition-all cursor-pointer">
                  <i className="ri-twitter-x-line text-gray-400 hover:text-white"></i>
                </a>
                <a href="#linkedin" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 transition-all cursor-pointer">
                  <i className="ri-linkedin-fill text-gray-400 hover:text-white"></i>
                </a>
                <a href="#youtube" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-all cursor-pointer">
                  <i className="ri-youtube-fill text-gray-400 hover:text-white"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 EDU-RCA. Tous droits réservés. Ministère de l'Éducation Nationale de la République Centrafricaine.
            </p>
            <div className="flex gap-6">
              <a href="#confidentialite" className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">
                Confidentialité
              </a>
              <a href="#conditions" className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">
                Conditions
              </a>
              <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">
                Powered by Signey-Dev
              </a>
            </div>
          </div>
        </div>

        {/* Filigrane décoratif */}
        <div className="mt-8 text-center">
          <div className="text-6xl font-bold text-gray-800/30 select-none">
            EDU-RCA
          </div>
        </div>
      </div>
    </footer>
  );
}