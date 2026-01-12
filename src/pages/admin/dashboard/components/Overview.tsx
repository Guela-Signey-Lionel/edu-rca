import { useState, useEffect } from 'react';

export default function Overview() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const stats = [
    { label: 'Élèves inscrits', value: '1,245,678', icon: 'ri-user-line', color: 'blue', change: '+12.5%' },
    { label: 'Enseignants actifs', value: '45,892', icon: 'ri-user-star-line', color: 'emerald', change: '+5.2%' },
    { label: 'Établissements', value: '3,456', icon: 'ri-building-line', color: 'orange', change: '+2.8%' },
    { label: 'Examens planifiés', value: '156', icon: 'ri-file-list-3-line', color: 'red', change: '+8.3%' },
  ];

  const regions = [
    { name: 'Bas-Oubangui (Bangui)', students: 345678, schools: 892, teachers: 12456 },
    { name: 'Plateaux', students: 156789, schools: 456, teachers: 6789 },
    { name: 'Équateur', students: 134567, schools: 398, teachers: 5678 },
    { name: 'Yadé', students: 189234, schools: 512, teachers: 7890 },
    { name: 'Kaga', students: 145678, schools: 423, teachers: 6234 },
    { name: 'Fertit', students: 123456, schools: 367, teachers: 5123 },
    { name: 'Haut-Oubangui', students: 150276, schools: 408, teachers: 5722 },
  ];

  // Calculer les pourcentages pour les graphiques
  const totalStudents = regions.reduce((sum, r) => sum + r.students, 0);
  const totalSchools = regions.reduce((sum, r) => sum + r.schools, 0);
  const totalTeachers = regions.reduce((sum, r) => sum + r.teachers, 0);

  return (
    <div className="space-y-8">
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 flex items-center justify-center`}>
                <i className={`${stat.icon} text-2xl text-${stat.color}-600`}></i>
              </div>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full bg-${stat.color}-50 text-${stat.color}-600`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Graphiques de répartition */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique Élèves par région */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Répartition des Élèves par Région</h3>
          <div className="space-y-4">
            {regions.map((region, index) => {
              const percentage = ((region.students / totalStudents) * 100).toFixed(1);
              return (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{region.name}</span>
                    <span className="text-sm font-semibold text-blue-600">{percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Graphique Établissements par région */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Répartition des Établissements par Région</h3>
          <div className="space-y-4">
            {regions.map((region, index) => {
              const percentage = ((region.schools / totalSchools) * 100).toFixed(1);
              return (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{region.name}</span>
                    <span className="text-sm font-semibold text-orange-600">{percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Répartition par région */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Répartition par Région</h2>
          <button className="px-4 py-2 bg-blue-50 text-blue-900 rounded-lg hover:bg-blue-100 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer">
            <i className="ri-download-line"></i>
            Exporter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Région</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Élèves</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Établissements</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Enseignants</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="font-medium text-gray-900">{region.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-gray-700">{region.students.toLocaleString()}</td>
                  <td className="py-4 px-4 text-right text-gray-700">{region.schools.toLocaleString()}</td>
                  <td className="py-4 px-4 text-right text-gray-700">{region.teachers.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => setSelectedRegion(region.name)}
                        className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all flex items-center justify-center cursor-pointer"
                      >
                        <i className="ri-eye-line"></i>
                      </button>
                      <button className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-all flex items-center justify-center cursor-pointer">
                        <i className="ri-edit-line"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-all">
          <i className="ri-user-add-line text-4xl mb-4"></i>
          <h3 className="text-xl font-bold mb-2">Nouvel Élève</h3>
          <p className="text-blue-100 text-sm mb-4">Inscrire un nouvel élève dans le système</p>
          <button className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all whitespace-nowrap">
            Commencer
          </button>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-all">
          <i className="ri-building-line text-4xl mb-4"></i>
          <h3 className="text-xl font-bold mb-2">Nouvel Établissement</h3>
          <p className="text-emerald-100 text-sm mb-4">Ajouter un établissement scolaire</p>
          <button className="px-4 py-2 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-all whitespace-nowrap">
            Créer
          </button>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-all">
          <i className="ri-file-list-3-line text-4xl mb-4"></i>
          <h3 className="text-xl font-bold mb-2">Planifier Examen</h3>
          <p className="text-orange-100 text-sm mb-4">Organiser une session d'examen</p>
          <button className="px-4 py-2 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-all whitespace-nowrap">
            Planifier
          </button>
        </div>
      </div>

      {/* Modal de détails de région */}
      {selectedRegion && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">{selectedRegion}</h2>
              <button 
                onClick={() => setSelectedRegion(null)}
                className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-xl text-gray-700"></i>
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">Détails complets de la région disponibles prochainement avec la connexion à la base de données.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {regions.find(r => r.name === selectedRegion) && (
                  <>
                    <div className="bg-blue-50 rounded-xl p-4">
                      <i className="ri-user-line text-2xl text-blue-600 mb-2"></i>
                      <p className="text-sm text-gray-600">Élèves</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {regions.find(r => r.name === selectedRegion)?.students.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4">
                      <i className="ri-building-line text-2xl text-orange-600 mb-2"></i>
                      <p className="text-sm text-gray-600">Établissements</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {regions.find(r => r.name === selectedRegion)?.schools.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-4">
                      <i className="ri-user-star-line text-2xl text-emerald-600 mb-2"></i>
                      <p className="text-sm text-gray-600">Enseignants</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {regions.find(r => r.name === selectedRegion)?.teachers.toLocaleString()}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
