export default function FunctionalModules() {
  return (
    <section id="inscriptions" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gray-800 text-white rounded-full text-sm font-bold mb-6">
            5 Modules Principaux
          </span>
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Fonctionnalités de la Plateforme
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Solutions numériques intégrées pour l'éducation nationale
          </p>
        </div>

        {/* Grille de modules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Module 1 - Inscriptions */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
              <i className="ri-file-list-line text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Inscriptions Scolaires en Ligne
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-sm">Pré-inscription en ligne</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-sm">Validation automatique des documents</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-sm">Affectation automatique</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-sm">Codes élèves uniques</span>
              </li>
            </ul>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              <i className="ri-check-line"></i>
              Workflow automatisé
            </span>
          </div>

          {/* Module 2 - Gestion */}
          <div id="gestion" className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 hover:shadow-xl transition-all cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
              <i className="ri-group-line text-3xl text-emerald-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Gestion Enseignants & Élèves
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-user-line text-emerald-600"></i>
                  Élèves
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Dossier scolaire électronique</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Historique académique</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Suivi de l'absentéisme</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Orientation scolaire</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-user-star-line text-emerald-600"></i>
                  Enseignants
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Profil professionnel détaillé</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Affectation aux classes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Formation continue</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>Évaluations de performance</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-emerald-100">
              <img 
                src="https://readdy.ai/api/search-image?query=Minimalist%20illustration%20of%20teacher%20and%20students%20management%20system%20with%20digital%20profiles%20and%20organizational%20charts%2C%20clean%20modern%20design%20with%20emerald%20green%20accents%2C%20simple%20geometric%20shapes%20representing%20people%20and%20connections%2C%20professional%20educational%20technology%20concept&width=300&height=150&seq=gestion-illustration&orientation=landscape"
                alt="Gestion"
                className="w-full h-24 object-cover object-top rounded-lg"
              />
            </div>
          </div>

          {/* Module 3 - Bulletins */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-6">
              <i className="ri-bar-chart-box-line text-3xl text-orange-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Bulletin de Notes Électronique
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-orange-600 mt-1"></i>
                <span className="text-sm">Système de notation configurable</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-orange-600 mt-1"></i>
                <span className="text-sm">Calcul automatique des moyennes</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-orange-600 mt-1"></i>
                <span className="text-sm">Historique des résultats</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-orange-600 mt-1"></i>
                <span className="text-sm">Alertes automatiques</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <i className="ri-checkbox-circle-fill text-orange-600 mt-1"></i>
                <span className="text-sm">Statistiques de performance</span>
              </li>
            </ul>

            <div className="bg-orange-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-orange-900">Performance Moyenne</span>
                <span className="text-lg font-bold text-orange-600">14.5/20</span>
              </div>
              <div className="w-full h-2 bg-orange-200 rounded-full overflow-hidden">
                <div className="h-full bg-orange-600 rounded-full" style={{ width: '72.5%' }}></div>
              </div>
            </div>
          </div>

          {/* Module 4 - Examens */}
          <div id="examens" className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 hover:shadow-xl transition-all cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-6">
              <i className="ri-medal-line text-3xl text-purple-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Planification des Examens Nationaux
            </h3>

            <div className="space-y-4">
              {/* Timeline */}
              <div className="relative pl-8 border-l-2 border-purple-200">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-purple-600"></div>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">Configuration</h4>
                  <p className="text-xs text-gray-600">Sessions et centres d'examen</p>
                </div>
              </div>

              <div className="relative pl-8 border-l-2 border-purple-200">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-purple-600"></div>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">Inscription</h4>
                  <p className="text-xs text-gray-600">Inscription automatique des élèves</p>
                </div>
              </div>

              <div className="relative pl-8 border-l-2 border-purple-200">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-purple-600"></div>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">Surveillance</h4>
                  <p className="text-xs text-gray-600">Affectation des surveillants</p>
                </div>
              </div>

              <div className="relative pl-8 border-l-2 border-purple-200">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-purple-600"></div>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">Correction</h4>
                  <p className="text-xs text-gray-600">Saisie sécurisée des notes</p>
                </div>
              </div>

              <div className="relative pl-8">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-purple-600"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">Résultats</h4>
                  <p className="text-xs text-gray-600">Publication et diplômes numériques</p>
                </div>
              </div>
            </div>
          </div>

          {/* Module 5 - Cartographie (Double largeur) */}
          <div id="cartographie" className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
              <img 
                src="https://readdy.ai/api/search-image?query=Simplified%20map%20outline%20of%20Central%20African%20Republic%20with%20minimal%20geographic%20features%2C%20clean%20lines%2C%20monochromatic%20style%2C%20suitable%20for%20background%20watermark%2C%20abstract%20cartographic%20design&width=600&height=400&seq=map-watermark&orientation=landscape"
                alt="Carte RCA"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-6">
                <i className="ri-map-pin-2-line text-3xl text-red-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Cartographie Scolaire Interactive
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Base Cartographique */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="ri-map-line text-red-600"></i>
                    Base Cartographique
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Carte interactive des établissements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Données géoréférencées</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Couches thématiques</span>
                    </li>
                  </ul>
                </div>

                {/* Analyses Spatiales */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="ri-focus-3-line text-red-600"></i>
                    Analyses Spatiales
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Zones de recrutement scolaire</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Déserts éducatifs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Optimisation des implantations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Analyse des distances</span>
                    </li>
                  </ul>
                </div>

                {/* Indicateurs */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="ri-pie-chart-line text-red-600"></i>
                    Indicateurs
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Taux de scolarisation par région</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Densité d'établissements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600">•</span>
                      <span>Accessibilité géographique</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 bg-red-50 rounded-xl p-4 flex items-center gap-4">
                <div className="w-24 h-24 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-map-2-fill text-4xl text-red-600"></i>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Carte Interactive Disponible</p>
                  <p className="text-xs text-gray-600">Visualisez tous les établissements scolaires de la RCA en temps réel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
