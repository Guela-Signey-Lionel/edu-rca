import { useState } from 'react';

export default function Settings() {
  const [activeSection, setActiveSection] = useState<'security' | 'users' | 'system' | 'backup'>('security');
  const [settings, setSettings] = useState({
    twoFactorAuth: true,
    emailNotifications: true,
    smsNotifications: false,
    autoBackup: true,
    maintenanceMode: false,
    publicRegistration: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    // Sauvegarder dans localStorage
    const newSettings = { ...settings, [key]: !settings[key] };
    localStorage.setItem('edu_rca_settings', JSON.stringify(newSettings));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Paramètres du Système</h2>
        <p className="text-gray-600 mt-1">Configuration et sécurité de la plateforme</p>
      </div>

      {/* Tabs de navigation */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-4">
        <button
          onClick={() => setActiveSection('security')}
          className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
            activeSection === 'security'
              ? 'bg-blue-100 text-blue-700'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <i className="ri-shield-check-line mr-2"></i>
          Sécurité
        </button>
        <button
          onClick={() => setActiveSection('users')}
          className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
            activeSection === 'users'
              ? 'bg-emerald-100 text-emerald-700'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <i className="ri-user-settings-line mr-2"></i>
          Utilisateurs
        </button>
        <button
          onClick={() => setActiveSection('system')}
          className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
            activeSection === 'system'
              ? 'bg-orange-100 text-orange-700'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <i className="ri-settings-3-line mr-2"></i>
          Système
        </button>
        <button
          onClick={() => setActiveSection('backup')}
          className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
            activeSection === 'backup'
              ? 'bg-red-100 text-red-700'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <i className="ri-database-2-line mr-2"></i>
          Sauvegarde
        </button>
      </div>

      {/* Section Sécurité */}
      {activeSection === 'security' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <i className="ri-shield-check-line text-2xl text-blue-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Sécurité et Permissions</h3>
                <p className="text-sm text-gray-600">Gestion des rôles et accès</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">Chiffrement AES-256</span>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">Actif</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">Authentification JWT</span>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">Actif</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Authentification à 2 facteurs</p>
                  <p className="text-xs text-gray-500">Sécurité renforcée</p>
                </div>
                <button
                  onClick={() => handleToggle('twoFactorAuth')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    settings.twoFactorAuth ? 'bg-emerald-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <i className="ri-notification-3-line text-2xl text-orange-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Notifications</h3>
                <p className="text-sm text-gray-600">Alertes et communications</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Notifications Email</p>
                  <p className="text-xs text-gray-500">Recevoir les alertes par email</p>
                </div>
                <button
                  onClick={() => handleToggle('emailNotifications')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    settings.emailNotifications ? 'bg-emerald-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Notifications SMS</p>
                  <p className="text-xs text-gray-500">Recevoir les alertes par SMS</p>
                </div>
                <button
                  onClick={() => handleToggle('smsNotifications')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    settings.smsNotifications ? 'bg-emerald-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.smsNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section Utilisateurs */}
      {activeSection === 'users' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                <i className="ri-user-settings-line text-2xl text-emerald-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Rôles Utilisateurs</h3>
                <p className="text-sm text-gray-600">Hiérarchie des permissions</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Super Administrateur</p>
                <p className="text-xs text-gray-600">Accès complet au système</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Administrateur Régional</p>
                <p className="text-xs text-gray-600">Gestion par région</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Chef d'Établissement</p>
                <p className="text-xs text-gray-600">Gestion d'établissement</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Enseignant</p>
                <p className="text-xs text-gray-600">Accès limité aux classes</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center">
                <i className="ri-user-add-line text-2xl text-teal-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Gestion des Accès</h3>
                <p className="text-sm text-gray-600">Contrôle des inscriptions</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Inscription publique</p>
                  <p className="text-xs text-gray-500">Permettre les nouvelles inscriptions</p>
                </div>
                <button
                  onClick={() => handleToggle('publicRegistration')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    settings.publicRegistration ? 'bg-emerald-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.publicRegistration ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <button className="w-full px-4 py-3 bg-teal-50 text-teal-600 rounded-xl hover:bg-teal-100 transition-all whitespace-nowrap cursor-pointer font-medium">
                <i className="ri-user-add-line mr-2"></i>
                Ajouter un utilisateur
              </button>
              <button className="w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-xl hover:bg-gray-100 transition-all whitespace-nowrap cursor-pointer font-medium">
                <i className="ri-team-line mr-2"></i>
                Gérer les utilisateurs
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section Système */}
      {activeSection === 'system' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <i className="ri-settings-3-line text-2xl text-orange-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Configuration Système</h3>
                <p className="text-sm text-gray-600">Paramètres généraux</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Mode maintenance</p>
                  <p className="text-xs text-gray-500">Désactiver l'accès temporairement</p>
                </div>
                <button
                  onClick={() => handleToggle('maintenanceMode')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    settings.maintenanceMode ? 'bg-red-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.maintenanceMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">Version du système</p>
                <p className="text-xs text-gray-500 mt-1">v2.5.0 (Dernière mise à jour: 15/01/2024)</p>
              </div>
              <button className="w-full px-4 py-3 bg-orange-50 text-orange-600 rounded-xl hover:bg-orange-100 transition-all whitespace-nowrap cursor-pointer font-medium">
                <i className="ri-refresh-line mr-2"></i>
                Vérifier les mises à jour
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                <i className="ri-file-list-line text-2xl text-red-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Journaux d'Audit</h3>
                <p className="text-sm text-gray-600">Traçabilité des actions</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">Dernière connexion admin</p>
                <p className="text-xs text-gray-500 mt-1">Aujourd'hui à 14:32</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">Dernière modification</p>
                <p className="text-xs text-gray-500 mt-1">Hier à 16:45</p>
              </div>
              <button className="w-full px-4 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all whitespace-nowrap cursor-pointer font-medium">
                <i className="ri-file-list-line mr-2"></i>
                Consulter les logs complets
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section Sauvegarde */}
      {activeSection === 'backup' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <i className="ri-database-2-line text-2xl text-blue-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Sauvegarde Automatique</h3>
                <p className="text-sm text-gray-600">Protection des données</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Sauvegarde automatique</p>
                  <p className="text-xs text-gray-500">Quotidienne à 2h00</p>
                </div>
                <button
                  onClick={() => handleToggle('autoBackup')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    settings.autoBackup ? 'bg-emerald-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.autoBackup ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">Dernière sauvegarde</p>
                <p className="text-xs text-gray-500 mt-1">Aujourd'hui à 02:00 (Réussie)</p>
              </div>
              <button className="w-full px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all whitespace-nowrap cursor-pointer font-medium">
                <i className="ri-save-line mr-2"></i>
                Créer une sauvegarde maintenant
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                <i className="ri-history-line text-2xl text-emerald-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Restauration</h3>
                <p className="text-sm text-gray-600">Récupération des données</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">Sauvegardes disponibles</p>
                <p className="text-xs text-gray-500 mt-1">7 sauvegardes des 7 derniers jours</p>
              </div>
              <button className="w-full px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-all whitespace-nowrap cursor-pointer font-medium">
                <i className="ri-download-cloud-line mr-2"></i>
                Télécharger une sauvegarde
              </button>
              <button className="w-full px-4 py-3 bg-orange-50 text-orange-600 rounded-xl hover:bg-orange-100 transition-all whitespace-nowrap cursor-pointer font-medium">
                <i className="ri-upload-cloud-line mr-2"></i>
                Restaurer depuis un fichier
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                <i className="ri-lock-line text-2xl text-gray-600"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Protection des Données</h3>
                <p className="text-sm text-gray-600">Conformité et confidentialité</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 rounded-lg text-center">
                <p className="text-sm font-medium text-gray-700">Conformité loi nationale</p>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 inline-block mt-2">Conforme</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg text-center">
                <p className="text-sm font-medium text-gray-700">Normes UNESCO</p>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 inline-block mt-2">Certifié</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg text-center">
                <p className="text-sm font-medium text-gray-700">Accessibilité WCAG 2.1</p>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 inline-block mt-2">Niveau AA</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
