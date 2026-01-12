export default function SecurityRoles() {
  const roles = [
    { name: 'Super Administrateur MINEDUC', level: 100, color: 'from-blue-900 to-blue-800', icon: 'ri-shield-star-line' },
    { name: 'Administrateur Régional', level: 85, color: 'from-blue-800 to-blue-700', icon: 'ri-admin-line' },
    { name: 'Chef d\'Établissement', level: 70, color: 'from-blue-700 to-blue-600', icon: 'ri-building-line' },
    { name: 'Enseignant', level: 55, color: 'from-blue-600 to-blue-500', icon: 'ri-user-star-line' },
    { name: 'Parent', level: 35, color: 'from-blue-500 to-blue-400', icon: 'ri-parent-line' },
    { name: 'Élève', level: 20, color: 'from-blue-400 to-blue-300', icon: 'ri-user-line' }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Colonne Gauche - Pyramide */}
          <div className="lg:col-span-3">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">
              Modèle de Sécurité Hiérarchique
            </h2>

            <div className="space-y-4">
              {roles.map((role, index) => {
                const width = 100 - (index * 13);
                return (
                  <div 
                    key={index}
                    className="flex justify-center"
                  >
                    <div 
                      className={`bg-gradient-to-r ${role.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer`}
                      style={{ width: `${width}%` }}
                    >
                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                            <i className={`${role.icon} text-xl`}></i>
                          </div>
                          <span className="font-semibold text-sm lg:text-base">{role.name}</span>
                        </div>
                        <i className="ri-lock-line text-xl"></i>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 bg-white rounded-2xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <i className="ri-information-line text-2xl text-blue-600"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Sécurité Renforcée</h4>
                  <p className="text-sm text-gray-600">
                    Chaque niveau d'accès dispose de permissions spécifiques garantissant la confidentialité et l'intégrité des données éducatives. Le système utilise une authentification multi-facteurs et un chiffrement de bout en bout.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne Droite - Permissions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Permissions et Accès
              </h3>

              <div className="space-y-6">
                {roles.map((role, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <i className={`${role.icon} text-blue-600`}></i>
                        <span className="text-sm font-semibold text-gray-900">{role.name}</span>
                      </div>
                      <span className="text-xs font-bold text-blue-600">{role.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-500"
                        style={{ width: `${role.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-1">256-bit</div>
                    <div className="text-xs text-gray-600">Chiffrement</div>
                  </div>
                  <div className="text-center p-4 bg-emerald-50 rounded-xl">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">2FA</div>
                    <div className="text-xs text-gray-600">Authentification</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
