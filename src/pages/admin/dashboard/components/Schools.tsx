import { useState } from 'react';

export default function Schools() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: '',
    level: '',
    region: '',
    prefecture: '',
    address: '',
    phone: '',
    email: '',
    director: '',
    capacity: '',
    currentStudents: '',
    teachers: '',
    classrooms: '',
    hasLibrary: false,
    hasLab: false,
    hasCanteen: false,
    hasSportsField: false,
    hasInternet: false,
    latitude: '',
    longitude: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Nouvel établissement:', formData);
    setShowAddModal(false);
    // Reset form
    setFormData({
      name: '',
      code: '',
      type: '',
      level: '',
      region: '',
      prefecture: '',
      address: '',
      phone: '',
      email: '',
      director: '',
      capacity: '',
      currentStudents: '',
      teachers: '',
      classrooms: '',
      hasLibrary: false,
      hasLab: false,
      hasCanteen: false,
      hasSportsField: false,
      hasInternet: false,
      latitude: '',
      longitude: ''
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Établissements</h2>
          <p className="text-gray-600 mt-1">Gérer les établissements scolaires</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-6 py-3 bg-blue-900 text-white rounded-xl hover:bg-blue-800 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <i className="ri-building-line"></i>
          Ajouter un établissement
        </button>
      </div>

      {/* Modal Ajout Établissement */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">Ajouter un nouvel établissement</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center cursor-pointer"
              >
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Informations générales */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="ri-building-line text-blue-900"></i>
                  Informations générales
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom de l'établissement <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Code établissement
                    </label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      placeholder="Généré automatiquement"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      required
                    >
                      <option value="">Sélectionner</option>
                      <option value="Public">Public</option>
                      <option value="Privé">Privé</option>
                      <option value="Confessionnel">Confessionnel</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Niveau d'enseignement <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      required
                    >
                      <option value="">Sélectionner</option>
                      <option value="Primaire">Primaire</option>
                      <option value="Secondaire">Secondaire Général</option>
                      <option value="Technique">Technique et Professionnel</option>
                      <option value="Primaire-Secondaire">Primaire et Secondaire</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom du directeur <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.director}
                      onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Localisation */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="ri-map-pin-line text-blue-900"></i>
                  Localisation
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Région <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      required
                    >
                      <option value="">Sélectionner</option>
                      <option value="Bangui">Bangui</option>
                      <option value="Ombella M'poko">Ombella M'poko</option>
                      <option value="Lobaye">Lobaye</option>
                      <option value="Ouham">Ouham</option>
                      <option value="Nana Gribizi">Nana Gribizi</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Préfecture
                    </label>
                    <input
                      type="text"
                      value={formData.prefecture}
                      onChange={(e) => setFormData({ ...formData, prefecture: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Adresse complète <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      rows={2}
                      required
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Latitude
                    </label>
                    <input
                      type="text"
                      value={formData.latitude}
                      onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      placeholder="Ex: 4.3947"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Longitude
                    </label>
                    <input
                      type="text"
                      value={formData.longitude}
                      onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      placeholder="Ex: 18.5582"
                    />
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="ri-phone-line text-blue-900"></i>
                  Contact
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                      placeholder="+236"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Capacités */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="ri-bar-chart-box-line text-blue-900"></i>
                  Capacités et effectifs
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Capacité totale
                    </label>
                    <input
                      type="number"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Élèves actuels
                    </label>
                    <input
                      type="number"
                      value={formData.currentStudents}
                      onChange={(e) => setFormData({ ...formData, currentStudents: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Enseignants
                    </label>
                    <input
                      type="number"
                      value={formData.teachers}
                      onChange={(e) => setFormData({ ...formData, teachers: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Salles de classe
                    </label>
                    <input
                      type="number"
                      value={formData.classrooms}
                      onChange={(e) => setFormData({ ...formData, classrooms: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Infrastructures */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i className="ri-building-2-line text-blue-900"></i>
                  Infrastructures disponibles
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { key: 'hasLibrary', label: 'Bibliothèque', icon: 'ri-book-line' },
                    { key: 'hasLab', label: 'Laboratoire', icon: 'ri-flask-line' },
                    { key: 'hasCanteen', label: 'Cantine', icon: 'ri-restaurant-line' },
                    { key: 'hasSportsField', label: 'Terrain de sport', icon: 'ri-football-line' },
                    { key: 'hasInternet', label: 'Internet', icon: 'ri-wifi-line' }
                  ].map((item) => (
                    <label key={item.key} className="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-xl hover:border-blue-300 cursor-pointer transition-all">
                      <input
                        type="checkbox"
                        checked={formData[item.key as keyof typeof formData] as boolean}
                        onChange={(e) => setFormData({ ...formData, [item.key]: e.target.checked })}
                        className="w-5 h-5 text-blue-900 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <i className={`${item.icon} text-xl text-gray-600`}></i>
                      <span className="text-sm font-medium text-gray-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Boutons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-semibold whitespace-nowrap cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-900 text-white rounded-xl hover:bg-blue-800 transition-all font-semibold whitespace-nowrap cursor-pointer"
                >
                  Enregistrer l'établissement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Existing schools content */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        {/* ... existing code ... */}
      </div>
    </div>
  );
}
