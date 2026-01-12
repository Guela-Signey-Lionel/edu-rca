export default function Teachers() {
  const teachers = [
    { id: 'ENS001', name: 'Konate Amadou', subject: 'Mathématiques', school: 'Lycée Technique', region: 'Bangui', status: 'Actif' },
    { id: 'ENS002', name: 'Mbongo Élisabeth', subject: 'Français', school: 'Collège Barthélémy Boganda', region: 'Bangui', status: 'Actif' },
    { id: 'ENS003', name: 'Yakoma Pierre', subject: 'Sciences Physiques', school: 'Lycée Moderne', region: 'Plateaux', status: 'Actif' },
    { id: 'ENS004', name: 'Nzapali Marie', subject: 'Histoire-Géographie', school: 'Collège Liberté', region: 'Équateur', status: 'Congé' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Enseignants</h2>
          <p className="text-gray-600 mt-1">Gérer les profils et affectations des enseignants</p>
        </div>
        <button className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-lg whitespace-nowrap cursor-pointer">
          <i className="ri-user-star-line text-xl"></i>
          Ajouter un enseignant
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Nom Complet</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Matière</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Établissement</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Région</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Statut</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher, index) => (
                <tr key={index} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm font-semibold text-emerald-600">{teacher.id}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                        <i className="ri-user-star-line text-emerald-600"></i>
                      </div>
                      <span className="font-medium text-gray-900">{teacher.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{teacher.subject}</td>
                  <td className="py-4 px-6 text-gray-700">{teacher.school}</td>
                  <td className="py-4 px-6 text-gray-700">{teacher.region}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      teacher.status === 'Actif' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {teacher.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all flex items-center justify-center cursor-pointer">
                        <i className="ri-eye-line"></i>
                      </button>
                      <button className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-all flex items-center justify-center cursor-pointer">
                        <i className="ri-edit-line"></i>
                      </button>
                      <button className="w-9 h-9 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-all flex items-center justify-center cursor-pointer">
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
