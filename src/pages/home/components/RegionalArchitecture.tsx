export default function RegionalArchitecture() {
  const regions = [
    {
      name: 'Plateaux',
      prefectures: 'Ombella M\'poko, Lobaye',
      color: 'emerald',
      icon: 'ri-plant-line'
    },
    {
      name: 'Équateur',
      prefectures: 'Nana Mambéré, Mambéré Kadéï, Sangha Mbaéré, Mambéré',
      color: 'orange',
      icon: 'ri-water-flash-line'
    },
    {
      name: 'Yadé',
      prefectures: 'Ouham, Ouham Pendé, Lim Pendé, Ouham Fafa',
      color: 'purple',
      icon: 'ri-landscape-line'
    },
    {
      name: 'Kaga',
      prefectures: 'Nana Gribizi, Kémo, Ouaka',
      color: 'red',
      icon: 'ri-mountain-line'
    },
    {
      name: 'Fertit',
      prefectures: 'Vakaga, Bamingui-Bangoran, Haute-Kotto',
      color: 'sky',
      icon: 'ri-sun-line'
    },
    {
      name: 'Haut-Oubangui',
      prefectures: 'Basse-Kotto, Mbomou, Haut-Mbomou',
      color: 'pink',
      icon: 'ri-river-line'
    }
  ];

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 leading-tight">
              Organisation Territoriale Éducative
            </h2>
          </div>
          <div className="flex items-center">
            <p className="text-lg text-gray-600 leading-relaxed">
              La plateforme EDU-RCA couvre l'ensemble du territoire national avec une structure hiérarchique adaptée à chaque région, assurant une gestion efficace et décentralisée du système éducatif.
            </p>
          </div>
        </div>

        {/* Grille des régions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Carte Spéciale Bangui */}
          <div className="lg:row-span-2 bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all cursor-pointer">
            <div className="flex flex-col h-full">
              <div className="mb-6">
                <span className="inline-block px-4 py-1 bg-yellow-400 text-yellow-900 rounded-full text-sm font-bold">
                  Région 7 - Capitale
                </span>
              </div>

              <h3 className="text-3xl font-bold text-white mb-2">
                Bas-Oubangui
              </h3>
              <p className="text-xl text-blue-100 mb-8">
                Bangui
              </p>

              <div className="flex items-center gap-3 text-white mb-8">
                <div className="flex items-center gap-2">
                  <i className="ri-building-line"></i>
                  <span className="text-sm">4 communes</span>
                </div>
                <span className="text-blue-300">•</span>
                <div className="flex items-center gap-2">
                  <i className="ri-map-2-line"></i>
                  <span className="text-sm">10 arrondissements</span>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center my-8">
                <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <i className="ri-map-pin-2-fill text-6xl text-white"></i>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-white">
                  <i className="ri-checkbox-circle-fill text-blue-300"></i>
                  <span className="text-sm">Inspection Académique de Bangui</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <i className="ri-checkbox-circle-fill text-blue-300"></i>
                  <span className="text-sm">Sous-inspections d'arrondissements</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <i className="ri-checkbox-circle-fill text-blue-300"></i>
                  <span className="text-sm">Établissements scolaires</span>
                </div>
              </div>

              <button className="w-full py-3 bg-white text-blue-900 rounded-full font-semibold hover:bg-blue-50 transition-all whitespace-nowrap cursor-pointer">
                Voir les détails
              </button>
            </div>
          </div>

          {/* Cartes des autres régions */}
          {regions.map((region, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 bg-${region.color}-100 text-${region.color}-700 rounded-full text-xs font-bold`}>
                    Région {index + 1}
                  </span>
                </div>

                <div className="flex items-start gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-${region.color}-100 flex items-center justify-center flex-shrink-0`}>
                    <i className={`${region.icon} text-2xl text-${region.color}-600`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {region.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-6 flex-1">
                  {region.prefectures}
                </p>

                <div className="flex items-center gap-2 text-gray-500 text-xs">
                  <i className="ri-map-pin-line"></i>
                  <span>Inspection Régionale • Inspections Préfectorales</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
