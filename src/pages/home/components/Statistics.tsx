export default function Statistics() {
  const stats = [
    {
      value: '2,847',
      label: 'Établissements Connectés',
      icon: 'ri-school-line',
      color: 'blue',
      trend: '+12%'
    },
    {
      value: '156,432',
      label: 'Enseignants Actifs',
      icon: 'ri-user-star-line',
      color: 'emerald',
      trend: '+8%'
    },
    {
      value: '98.5%',
      label: 'Taux de Réussite',
      icon: 'ri-trophy-line',
      color: 'orange',
      trend: '+3.2%'
    },
    {
      value: '1.2M',
      label: 'Inscriptions en Ligne',
      icon: 'ri-file-list-3-line',
      color: 'purple',
      trend: '+25%'
    },
    {
      value: '847',
      label: 'Examens Planifiés',
      icon: 'ri-calendar-check-line',
      color: 'red',
      trend: '+15%'
    },
    {
      value: '7',
      label: 'Régions Couvertes',
      icon: 'ri-map-pin-2-line',
      color: 'yellow',
      trend: '100%'
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-16">
          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold mb-6">
            Impact National
          </span>
          <h2 className="text-5xl font-bold text-gray-900 leading-tight max-w-3xl">
            Déjà Adoptée par des Milliers d'Établissements
          </h2>
        </div>

        {/* Grille de statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all cursor-pointer border border-gray-100"
            >
              <div className={`w-16 h-16 rounded-2xl bg-${stat.color}-100 flex items-center justify-center mb-6`}>
                <i className={`${stat.icon} text-3xl text-${stat.color}-600`}></i>
              </div>

              <div className="mb-4">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.label}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className={`text-sm font-semibold text-${stat.color}-600`}>
                  {stat.trend}
                </span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i}
                      className={`w-1 rounded-full ${i < 3 ? `bg-${stat.color}-600` : 'bg-gray-200'}`}
                      style={{ height: `${(i + 1) * 4}px` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section témoignages */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100">
            <div className="flex items-center gap-4 mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20African%20school%20principal%20headshot%20portrait%2C%20confident%20educator%20from%20Central%20African%20Republic%2C%20formal%20attire%2C%20warm%20smile%2C%20professional%20photography%2C%20neutral%20background&width=80&height=80&seq=testimonial-1&orientation=squarish"
                alt="Directeur"
                className="w-16 h-16 rounded-full object-cover object-top"
              />
              <div>
                <div className="font-bold text-gray-900">Marie Koyara</div>
                <div className="text-sm text-gray-600">Directrice, Lycée Boganda</div>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              "EDU-RCA a transformé notre gestion administrative. Les inscriptions sont maintenant fluides et les parents sont ravis de pouvoir suivre les résultats en temps réel."
            </p>
            <div className="flex gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="ri-star-fill text-yellow-400"></i>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 border border-emerald-100">
            <div className="flex items-center gap-4 mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20African%20male%20teacher%20portrait%2C%20experienced%20educator%20from%20Central%20African%20Republic%2C%20glasses%2C%20professional%20attire%2C%20confident%20expression%2C%20educational%20setting%20background&width=80&height=80&seq=testimonial-2&orientation=squarish"
                alt="Enseignant"
                className="w-16 h-16 rounded-full object-cover object-top"
              />
              <div>
                <div className="font-bold text-gray-900">Jean-Paul Ngbandi</div>
                <div className="text-sm text-gray-600">Enseignant, Collège Barthélémy</div>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              "La saisie des notes est devenue si simple ! Plus besoin de paperasse, tout est numérique et sécurisé. Je peux me concentrer sur l'enseignement."
            </p>
            <div className="flex gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="ri-star-fill text-yellow-400"></i>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 border border-orange-100">
            <div className="flex items-center gap-4 mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20African%20female%20education%20administrator%20portrait%2C%20regional%20education%20director%20from%20Central%20African%20Republic%2C%20formal%20business%20attire%2C%20authoritative%20presence%2C%20office%20background&width=80&height=80&seq=testimonial-3&orientation=squarish"
                alt="Administratrice"
                className="w-16 h-16 rounded-full object-cover object-top"
              />
              <div>
                <div className="font-bold text-gray-900">Sylvie Mandaba</div>
                <div className="text-sm text-gray-600">Inspectrice Régionale, Ombella M'poko</div>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              "La cartographie scolaire nous permet enfin d'identifier les zones sous-scolarisées et de planifier efficacement l'implantation de nouveaux établissements."
            </p>
            <div className="flex gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="ri-star-fill text-yellow-400"></i>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
