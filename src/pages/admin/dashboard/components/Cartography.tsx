import { useState } from 'react';

export default function Cartography() {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const regions = [
    { 
      id: 'bangui',
      name: 'Bas-Oubangui (Bangui)', 
      schools: 892, 
      students: 345678,
      teachers: 12456,
      coordinates: { lat: 4.3947, lng: 18.5582 },
      color: 'blue'
    },
    { 
      id: 'plateaux',
      name: 'Plateaux', 
      schools: 456, 
      students: 156789,
      teachers: 6789,
      coordinates: { lat: 5.5, lng: 19.5 },
      color: 'emerald'
    },
    { 
      id: 'equateur',
      name: 'Équateur', 
      schools: 398, 
      students: 134567,
      teachers: 5678,
      coordinates: { lat: 3.5, lng: 18.0 },
      color: 'orange'
    },
    { 
      id: 'yade',
      name: 'Yadé', 
      schools: 512, 
      students: 189234,
      teachers: 7890,
      coordinates: { lat: 6.5, lng: 19.0 },
      color: 'purple'
    },
    { 
      id: 'kaga',
      name: 'Kaga', 
      schools: 423, 
      students: 145678,
      teachers: 6234,
      coordinates: { lat: 8.0, lng: 19.5 },
      color: 'red'
    },
    { 
      id: 'fertit',
      name: 'Fertit', 
      schools: 367, 
      students: 123456,
      teachers: 5123,
      coordinates: { lat: 7.5, lng: 21.0 },
      color: 'teal'
    },
    { 
      id: 'haut-oubangui',
      name: 'Haut-Oubangui', 
      schools: 408, 
      students: 150276,
      teachers: 5722,
      coordinates: { lat: 5.0, lng: 22.5 },
      color: 'indigo'
    },
  ];

  const selectedRegionData = regions.find(r => r.id === selectedRegion);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Cartographie Scolaire</h2>
        <p className="text-gray-600 mt-1">Visualisation géographique des établissements éducatifs</p>
      </div>

      {/* Filtres de région */}
      <div className="bg-white rounded-2xl p-4 shadow-md">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedRegion('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
              selectedRegion === 'all'
                ? 'bg-teal-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <i className="ri-map-2-line mr-2"></i>
            Toutes les régions
          </button>
          {regions.map((region) => (
            <button
              key={region.id}
              onClick={() => setSelectedRegion(region.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedRegion === region.id
                  ? `bg-${region.color}-600 text-white`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {region.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Carte */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-md">
          <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center relative overflow-hidden">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.7891234567!2d18.5550!3d4.3947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMjMnNDEuMCJOIDE4wrAzMyczMC4wIkU!5e0!3m2!1sfr!2scf!4v1234567890`}
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carte du Ministère de l'Éducation Nationale"
            ></iframe>
          </div>
          <div className="mt-4 p-4 bg-blue-50 rounded-xl">
            <div className="flex items-start gap-3">
              <i className="ri-map-pin-line text-blue-600 text-xl mt-1"></i>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Ministère de l'Éducation Nationale</h4>
                <p className="text-sm text-gray-600">Avenue de l'Indépendance, Bangui, République Centrafricaine</p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques de la région sélectionnée */}
        <div className="space-y-4">
          {selectedRegion === 'all' ? (
            <>
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Vue d'ensemble</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                        <i className="ri-user-line text-white text-lg"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Total Élèves</p>
                        <p className="text-lg font-bold text-gray-900">
                          {regions.reduce((sum, r) => sum + r.students, 0).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
                        <i className="ri-building-line text-white text-lg"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Total Établissements</p>
                        <p className="text-lg font-bold text-gray-900">
                          {regions.reduce((sum, r) => sum + r.schools, 0).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
                        <i className="ri-user-star-line text-white text-lg"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Total Enseignants</p>
                        <p className="text-lg font-bold text-gray-900">
                          {regions.reduce((sum, r) => sum + r.teachers, 0).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Régions</h3>
                <div className="space-y-2">
                  {regions.map((region) => (
                    <div 
                      key={region.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => setSelectedRegion(region.id)}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full bg-${region.color}-500`}></div>
                        <span className="text-sm font-medium text-gray-900">{region.name}</span>
                      </div>
                      <i className="ri-arrow-right-s-line text-gray-400"></i>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : selectedRegionData && (
            <>
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{selectedRegionData.name}</h3>
                  <button
                    onClick={() => setSelectedRegion('all')}
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <i className="ri-close-line text-gray-700"></i>
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                        <i className="ri-user-line text-white text-lg"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Élèves</p>
                        <p className="text-xl font-bold text-gray-900">
                          {selectedRegionData.students.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
                        <i className="ri-building-line text-white text-lg"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Établissements</p>
                        <p className="text-xl font-bold text-gray-900">
                          {selectedRegionData.schools.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
                        <i className="ri-user-star-line text-white text-lg"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Enseignants</p>
                        <p className="text-xl font-bold text-gray-900">
                          {selectedRegionData.teachers.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h4 className="text-sm font-bold text-gray-900 mb-3">Établissements par type</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-600">Écoles primaires</span>
                      <span className="text-xs font-semibold text-gray-900">65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-600">Collèges</span>
                      <span className="text-xs font-semibold text-gray-900">25%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-600">Lycées</span>
                      <span className="text-xs font-semibold text-gray-900">10%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
